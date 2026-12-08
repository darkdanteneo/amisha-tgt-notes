const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { marked } = require('marked');
const katex = require('katex');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const output = path.resolve(process.argv[2] || path.join(root, 'output', 'pdf'));
const subjects = { Organic: 'organic', Inorganic: 'inorganic', Physical: 'physical', BEd: 'bed', GK: 'hpgk' };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderMarkdown(source, dir) {
  const saved = [];
  const save = html => `@@PDFTOKEN${saved.push(html) - 1}TOKEN@@`;
  // Protect fenced code before interpreting mathematical dollar signs.
  source = source.replace(/^```([^\n]*)\n([\s\S]*?)^```\s*$/gm, (_, lang, code) => {
    if (lang.trim().toLowerCase() === 'mermaid') return save(`<pre class="mermaid">${esc(code.replace(/\s{2,}>(?=\s|\|)/g, ' -->'))}</pre>`);
    return save(`<pre><code>${esc(code)}</code></pre>`);
  });
  source = source.replace(/!\[([^\n]*?)\]\(([^)]+)\)/g, (_, alt, target) => {
    if (/^(https?:|data:)/i.test(target)) return `![${alt}](${target})`;
    const full = path.resolve(dir, decodeURIComponent(target.split('#')[0]));
    if (!fs.existsSync(full)) throw new Error(`Missing image: ${full}`);
    return save(`<img src="${pathToFileURL(full).href}" alt="${esc(alt)}">`);
  });
  const math = (expr, displayMode) => {
    try { return katex.renderToString(expr, { displayMode, throwOnError: true, strict: 'ignore', trust: false }); }
    catch (e) { throw new Error(`Invalid math in ${dir}: ${expr.slice(0, 120)}: ${e.message}`); }
  };
  source = source.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => save(math(expr, true)));
  source = source.replace(/(?<!\\)\$([^\n$]+?)(?<!\\)\$/g, (_, expr) => save(math(expr, false)));
  let html = marked.parse(source);
  return html.replace(/@@PDFTOKEN(\d+)TOKEN@@/g, (_, n) => saved[Number(n)]);
}

async function main() {
  fs.mkdirSync(output, { recursive: true });
  const edge = process.env.PDF_BROWSER || (process.platform === 'win32' ? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe' : '');
  const launch = edge && fs.existsSync(edge) ? { executablePath: edge } : {};
  const browser = await chromium.launch({ headless: true, ...launch });
  try {
    for (const [name, folder] of Object.entries(subjects)) {
      const dir = path.join(root, 'chemistry', 'final_notes', folder);
      const files = fs.readdirSync(dir).filter(f => /^\d+_.*\.md$/i.test(f)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
      if (!files.length) throw new Error(`No chapters found in ${dir}`);
      const chapters = files.map(f => `<section class="chapter">${renderMarkdown(fs.readFileSync(path.join(dir, f), 'utf8'), dir)}</section>`).join('\n');
      const page = await browser.newPage();
      await page.goto(pathToFileURL(path.join(__dirname, 'template.html')).href);
      await page.evaluate(({ title, chapters }) => { document.title = title; document.querySelector('main').innerHTML = chapters; }, { title: name, chapters });
      await page.evaluate(async () => {
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'neutral' });
        try { await mermaid.run({ querySelector: '.mermaid' }); } catch (e) { throw new Error(`Mermaid: ${e.message || e}`); }
        await document.fonts.ready;
        await Promise.all([...document.images].map(img => img.decode().catch(() => { throw new Error(`Image failed: ${img.src}`); })));
      });
      const target = path.join(output, `${name}.pdf`);
      await page.pdf({ path: target, format: 'A4', printBackground: true, margin: { top: '16mm', bottom: '16mm', left: '15mm', right: '15mm' }, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#555"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
      await page.close();
      console.log(`${name}: ${files.length} chapters → ${target}`);
    }
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
