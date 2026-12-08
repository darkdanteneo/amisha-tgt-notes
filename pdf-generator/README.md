# Generate the study PDFs

Install Node.js 18 or newer, then run from this folder:

```sh
npm install
npm run build
```

The script writes Organic.pdf, Inorganic.pdf, Physical.pdf, BEd.pdf and GK.pdf to `output/pdf` in the repository. It includes numbered Markdown chapters in order. To use a different output folder, run `node generate.js path/to/output`.

On Windows the script uses Microsoft Edge if installed. Otherwise install the Playwright Chromium browser with `npx playwright install chromium`. Set `PDF_BROWSER` to a browser executable to choose another Chromium-based browser. Local images must exist; missing images and invalid LaTeX stop the build with an error.
