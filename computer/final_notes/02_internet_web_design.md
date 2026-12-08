# 2. Internet Technology and Web Page Design


## 2.1 Internet, WWW and web services

- **Internet:** global network of interconnected IP networks.
- **World Wide Web (WWW):** linked resources accessed over the Internet, commonly with Hypertext Transfer Protocol (HTTP) or its secure version, HTTPS.
- Web content:
  - **Web page:** a resource/document.
  - **Website:** a related collection of pages/resources.
  - **Web application:** provides interactive functionality.
- Web roles:
  - **Browser/client:** sends requests and renders responses.
  - **Web server:** receives requests and returns resources or generated output.
  - **Web host:** supplies server/storage/connectivity for publishing.
- A **domain name** is a human-readable name resolved to an address by the Domain Name System (DNS). A **Uniform Resource Locator (URL)** identifies a resource and how to reach it.
- URL pattern: `scheme://host:port/path?query#fragment`.
  - Example: `https://example.org:443/course/page.html?unit=2#forms`.
  - Scheme = protocol; host = domain/IP; path = resource; query = parameters; fragment = in-document target.
- Page types:
  - **Static:** same stored content is returned until edited.
  - **Dynamic:** server-side code/data or client-side script changes the response/view.
- **Web service:** machine-to-machine interface exposed over a network (commonly HTTP APIs); distinct from a human-facing page.
- **Request cycle:** browser resolves DNS → opens transport/security connection → sends HTTP request → server processes route/code/data → returns status, headers and body → browser builds/render page.

```mermaid
sequenceDiagram
  participant B as Browser
  participant D as DNS
  participant W as Web server / PHP
  participant DB as Database
  B->>D: resolve example.org
  D-->>B: IP address
  B->>W: HTTPS request + form data
  W->>DB: parameterized query
  DB-->>W: rows / status
  W-->>B: HTTP response (HTML)
  B->>B: parse HTML, apply CSS, run JavaScript
```

```text
Browser → DNS → IP → HTTPS request → web server/PHP ↔ database → HTML response → browser render
```

## 2.2 HTML: structure and common elements

- HyperText Markup Language (HTML) describes **document structure and meaning**; it is markup, not a programming language.
- A well-formed HTML document uses a doctype, root `<html>`, metadata `<head>` and visible `<body>`.
- **Heading hierarchy:** `<h1>`–`<h6>` reflects structure; do not select a heading only for its visual size.
- **Text:** paragraphs `<p>`, meaningful emphasis `<strong>/<em>`, line break `<br>` only when semantically needed; use semantic elements before styling.
- **Lists:** `<ul>` unordered, `<ol>` ordered; each item `<li>`. Nested lists go inside an `<li>`.
- **Images:** `<img src="..." alt="...">`; `alt` conveys purpose/content for nonvisual or failed-image contexts. Use CSS or width/height attributes to size.
- **Tables:**
  - `<table>` contains rows `<tr>`, header/data cells `<th>/<td>`
  - use `<caption>`, `<thead>`, `<tbody>` and `scope` for accessible headings. Tables are for tabular data, not page layout.
- **Hyperlinks:**
  - `<a href="URL">label</a>`
  - absolute/external URL includes scheme+host
  - relative/internal URL resolves from the current site/path. Use descriptive link text.
- **Forms:**
  - `<form action="/submit" method="get">` or `method="post"` groups controls
  - label inputs using matching `for`/`id`
  - choose appropriate `type`, `name`, `required`, `min/max` etc.
  - GET places name/value pairs in the URL (bookmarkable; unsuitable for secrets or large payloads).
  - POST sends form data in the request body; HTTPS is still required for transport protection.
  - Browser-side validation improves usability; server must independently validate every field.

```html
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Course form</title></head>
<body>
  <h1>Course registration</h1>
  <p>Choose a <strong>course</strong>.</p>
  <ol><li>Networks</li><li>Databases</li></ol>
  <img src="network.png" alt="Client, switch and server network">
  <p><a href="lessons/week1.html">Week 1 lesson</a></p>
  <table><caption>Exam marks</caption><tr><th scope="col">Unit</th><th scope="col">Marks</th></tr>
    <tr><td>Networks</td><td>10</td></tr></table>
  <form action="/register.php" method="post">
    <label for="email">Email</label><input id="email" name="email" type="email" required>
    <fieldset><legend>Study mode</legend>
      <label><input type="radio" name="mode" value="online" checked>Online</label>
      <label><input type="radio" name="mode" value="classroom">Classroom</label>
    </fieldset>
    <label><input type="checkbox" name="updates" value="yes">Email updates</label>
    <label for="term">Term</label>
    <select id="term" name="term"><option value="spring">Spring</option><option value="fall">Fall</option></select>
    <label for="note">Note</label><textarea id="note" name="note" rows="3"></textarea>
    <button type="submit">Register</button>
  </form>
</body></html>
```

## 2.3 CSS: style and presentation

- Cascading Style Sheets (CSS) control presentation. A **rule** has a selector and a declaration block; a declaration has the form `property: value;`.
- **Three ways to apply CSS:**
  - **Inline:** `style="..."` on one element; strongest local coupling, difficult to reuse.
  - **Internal/embedded:** `<style>` in document `<head>`; applies to that page.
  - **External:** `<link rel="stylesheet" href="site.css">`; reusable and preferred for multi-page sites.
- **Selectors:** element (`p`), class (`.note`), ID (`#main`), grouping (`h1, h2`), descendant (`nav a`). Class is reusable; IDs should be unique in a document.
- **Common syllabus properties:**
  - Border: `border: 1px solid #333;` = width + style + color; also `border-width/style/color`, `border-radius`.
  - Background: `background-color`, `background-image`, `background-repeat`, `background-position`, `background-size`.
  - Font: `font-family`, `font-size`, `font-style`, `font-weight`, `line-height`; shorthand `font`.
  - Text: `color`, `text-align`, `text-decoration`, `text-transform`, `letter-spacing`, `word-spacing`.
- **Cascade:** browser resolves importance, origin, specificity and source order; inherited properties can flow from parent to child.
- **Example:**

```css
body { font-family: Arial, sans-serif; color: #222; background-color: #f5f7fa; }
h1 { font-size: 2rem; text-align: center; }
.card { border: 1px solid #555; background: white; padding: 1rem; }
.card a { text-decoration: underline; }
```

## 2.4 JavaScript: language and control flow

- JavaScript adds behavior to web pages; it can also run outside a browser. Browser JavaScript interacts with Web APIs such as `window`, `document`, events and storage.
- **Variables:**
  - `const` for non-reassigned binding
  - `let` for reassignable block-scoped binding
  - `var` is function-scoped/legacy. A `const` object/array can still have its contents changed.
- **Core types:**
  - number, string, boolean, `null`, `undefined`, `bigint`, symbol
  - arrays and ordinary objects are objects. Use `===` for strict equality unless conversion is intentional.
- **Input/output:**
  - `prompt()` returns text or `null`
  - convert/validate before numeric arithmetic. Use form controls for user-facing input
  - `console.log()` is developer output.
- **Operators:**
  - arithmetic `+ - * / % **`
  - comparison `< <= > >= === !==`
  - logical `&& || !`
  - assignment `= +=`
  - conditional `condition ? a : b`. Parentheses clarify precedence.
- **Selection:** `if / else if / else`, `switch / case / break`, conditional operator.
- **Loops:** `for`, `while`, `do ... while`; `break` exits nearest loop/switch; `continue` skips to next iteration.
- **Function:** reusable named/anonymous operation; parameters receive inputs; `return` sends a value. Arrow functions are a concise syntax.
- **Recursion vs iteration:**
  - Recursion calls the function on a smaller case. It needs a base case and call-stack space.
  - Iteration repeats with a loop and usually avoids deep-call-stack overflow.
- **Arrays:**
  - ordered, zero-based indexed collections
  - `length` counts elements. Declaration: `const marks = [70, 82, 91]`
  - `marks[0] === 70`. JS arrays are dynamic object-like values, not guaranteed fixed-size contiguous memory as in C.
- **Memory allocation cue:**
  - variables hold primitive values or object references
  - arrays/objects are dynamically managed (garbage collected). Assignment of an object copies the reference, not a deep clone.

```js
const values = [4, 7, 9];
function sum(list) {
  let total = 0;
  for (let i = 0; i < list.length; i++) total += list[i];
  return total;
}
function factorial(n) {            // recursion: base case is essential
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(sum(values), factorial(5)); // 20, 120
```

## 2.5 Browser objects, DOM, events and cookies

| Object / concept | Meaning / use | Example |
|---|---|---|
| `Date` | Date and time values | `new Date().getFullYear()` |
| `String` | Text and string methods | `"HPU".toUpperCase()` |
| `Boolean` | Logical true/false; avoid accidental truthiness tests | `Boolean(0) === false` |
| `window` | Browser window/global environment and browser APIs | `window.alert("Saved")` |
| `document` | Current HTML document; entry point to DOM | `document.title` |
| Document Object Model (DOM) | Tree representation of the parsed document | Find/update elements with DOM APIs |
| Event | User/browser action (click, input, submit, load, keydown) | `button.addEventListener("click", handler)` |
| Cookie | Small name/value state sent under browser/server rules | `document.cookie` (restricted by flags/policy) |
- **DOM update:** select → read/modify node → browser reflects change.
- **DOM tree sketch:**

```text
Document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1
        ├── p
        └── form
            ├── label
            ├── input
            └── button
```

- **Form event:** `submit` handler can prevent default for immediate client checks; repeat validation on server.
- **Client-side example:**

```js
const form = document.querySelector("#profile");
form.addEventListener("submit", (event) => {
  const name = document.querySelector("#name").value.trim();
  if (name === "") event.preventDefault();
});
```

- Client validation improves feedback only; users can bypass JavaScript, so the server must validate too.
- **Cookies:**
  - `Secure` limits to HTTPS
  - `HttpOnly` blocks JavaScript access
  - `SameSite` limits cross-site sending. A cookie is not a safe place for an unprotected secret.
- **Example:**

```js
const button = document.querySelector("#check");
button.addEventListener("click", () => {
  document.querySelector("#status").textContent = "Checked";
});
```

## 2.6 PHP: server-side fundamentals

- **Execution path:**
  - browser submits HTTP request → web server routes `.php` to PHP runtime → PHP validates input/queries DB → server sends HTML/JSON response. PHP source is executed server-side
  - the browser receives output, not source code.
- **Typical tools:**
  - PHP interpreter/runtime, web server (e.g., Apache/Nginx or PHP development server), editor
  - database server/driver when using DB. Configure and deploy using supported versions.
- PHP script uses `<?php ... ?>`; statements end with `;`; `echo` writes response content.
- Variables start with `$`; names are case-sensitive. Constants use `const` or `define()` and have no `$`.
- **Types:** bool, int, float, string, array, object, null; PHP is dynamically typed, with optional type declarations and coercion rules.
- **Expressions/operators:** arithmetic, comparison, logical, assignment, string concatenation (`.`), null-coalescing (`??`); use parentheses to make precedence clear.
- **Precedence / associativity:**
  - precedence determines which operator binds first
  - associativity resolves equal-precedence groups (e.g., `a-b-c` is `(a-b)-c`; assignment groups right-to-left). Parentheses make intended grouping explicit.
- **Scope:** local (function), global (`global $x` or `$GLOBALS`), static local (retains value between calls), parameter/function scope.
  - Prefer explicit parameters/returns over globals.
- **Control:** `if/elseif/else`, `switch`, `for`, `while`, `do/while`, `foreach`, `break`, `continue`; PHP also has `goto label` (rarely advisable in structured code).
- **Functions:** `function name($x) { ... return ...; }`; optional/default and typed parameters/returns. Default argument values follow required parameters.
- **Parameter passing:**
  - PHP passes values by value by default (copy-on-write implementation details do not change the language model)
  - `&$x` explicitly allows a function to modify the caller's variable.
- Example: `function setFlag(&$flag) { $flag = true; }` changes the caller's variable; without `&`, a scalar parameter is local to the call.

```php
<?php
const TAX_RATE = 0.05;
function total(float $price, int $count = 1): float {
    return $price * $count * (1 + TAX_RATE);
}
echo total(100.0, 2); // 210
?>
```

## 2.7 PHP arrays, strings and regular expressions

- **Indexed array:** integer keys (often consecutive); `$a = ["red", "blue"];`.
- **Associative array:** named keys; `$student = ["name" => "Asha", "marks" => 84];`.
- Both can be traversed using `foreach ($array as $value)` or `foreach ($array as $key => $value)`.
- `each()` is a legacy array-pointer function named in older course texts; it was removed in PHP 8. For current code use `foreach()`.
- Useful standard-library examples: `count()`, `sort()/asort()/ksort()`, `array_map()`, `array_filter()`, `explode()/implode()`, `strlen()`, `substr()`, `strpos()`, `str_replace()`, `trim()`, `htmlspecialchars()`.
- String formatting/join/split examples: `printf()`/`sprintf()`, `implode()` and `explode()`; use `str_replace()` for literal substitutions.
- **Regex:**
  - pattern typically delimited (e.g. `/.../i`)
  - `i` = case-insensitive
  - anchors `^/$`, character classes `[...]`, quantifiers `* + ? {m,n}`, grouping `(...)`. Regex handles flexible patterns
  - simple built-ins such as `strpos()` are clearer for literal substrings.
  - `preg_match(pattern, subject, matches)` → `1` if matched, `0` if not, `false` on error.
  - `preg_replace(pattern, replacement, subject)` → replaced string (or array); `preg_split(pattern, subject)` → parts split at matches.
  - Escape regex metacharacters when a literal is wanted; use `preg_quote()` for user-provided literal text.

```php
<?php
$scores = ["Asha" => 84, "Ravi" => 76];
foreach ($scores as $name => $mark) {
    echo htmlspecialchars($name) . ": " . $mark . "<br>";
}
$email = "student@example.org";
if (preg_match('/^[^@\s]+@[^@\s]+\.[^@\s]+$/', $email)) echo "shape looks valid";
$words = preg_split('/\s+/', trim("web   design"));
?>
```

## 2.8 PHP form handling and database operations

- Read submitted values by **name** from `$_GET` or `$_POST`; check existence and type; validate server-side; escape output for its context.
- Use `filter_input()` or explicit validation; HTML `required`/`type=email` are usability aids, not security boundaries.
- **Database CRUD:** Create/insert (`INSERT`), Read/select (`SELECT`), Update (`UPDATE`), Delete (`DELETE`). SQL operations should be parameterized.
- Use PDO/MySQLi and prepared statements; never concatenate untrusted form text into SQL.
- **Minimal PDO pattern:**

```php
<?php
$name = trim($_POST['name'] ?? '');
if ($name === '') { http_response_code(400); exit('Name required'); }
$pdo = new PDO($dsn, $user, $password, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
$stmt = $pdo->prepare('INSERT INTO student(name) VALUES (:name)');
$stmt->execute(['name' => $name]);
echo htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
?>
```

- `SELECT`: `SELECT name FROM student WHERE id = :id`; `UPDATE student SET name=:name WHERE id=:id`; `DELETE FROM student WHERE id=:id`.
- **Send query results into HTML:**

```php
<?php
$rows = $pdo->query('SELECT name FROM student')->fetchAll(PDO::FETCH_ASSOC);
foreach ($rows as $row) {
    echo '<p>' . htmlspecialchars($row['name'], ENT_QUOTES, 'UTF-8') . '</p>';
}
?>
```

- **Do not confuse:** validation checks acceptable data; SQL parameterization prevents SQL injection; HTML escaping prevents markup/script injection in output.

## 2.9 Search workflow and JavaScript binding practice

- **Search engine stages:** discovery/crawling fetches known or linked URLs subject to access rules; indexing analyzes eligible content and may store it; serving ranks and returns results for a query. Crawling does not guarantee indexing, and indexing does not guarantee a particular rank.
- **Discovery and crawl:** a crawler learns URLs from links, submitted sitemaps, prior knowledge and other discovery mechanisms, then schedules requests subject to crawl capacity and site/server responses. A sitemap is a discovery hint, not a command to crawl or index every listed URL. `robots.txt` (Robots Exclusion Protocol) can request that compliant crawlers not fetch paths; it is public and is not access control. Blocking crawl may also prevent a crawler from seeing a page-level `noindex` directive, so robots blocking and de-indexing are different controls.
- **Indexing:** the engine may render and interpret content, consolidate duplicate/alternate URLs, select a canonical URL, and decide whether a crawled page is useful and eligible to appear. `noindex` is an indexing directive when the crawler can fetch and read it; it is not a guaranteed instant removal mechanism. Login restrictions, HTTP status, directives, duplicates, low-value content and resource limits can affect eligibility. Implementation details and signals are provider-specific and change over time.
- **Serving/query time:** for a query, a search system retrieves candidate documents from its index and orders results using its own relevance, quality, freshness, location, language and other signals; it may show snippets or specialized results. Exact ranking formulas, weights, personalization and UI are proprietary and change. The instructional three-stage model (crawl → index → serve) is a useful abstraction, not a literal universal architecture; providers can use additional retrieval and ranking stages.
- **Worked diagnosis.** A school publishes `/notices/exam.html` and adds it to a sitemap. If the URL is missing from results, check in order: (1) can the crawler discover and fetch it (valid URL, server response, robots rules); (2) does the returned page or header allow indexing (`noindex`, authentication, canonical/duplicate handling); (3) has enough time passed for recrawl and processing; and (4) is it indexed but simply not prominent for the tested query. A sitemap entry alone proves none of these. Use the search provider's current webmaster inspection tools for that provider; they report observations, not guaranteed indexing or ranking.
- **Robust publishing scenario.** A temporary staging site should be access-controlled; `robots.txt` alone does not keep private material secret. For a public production page with an alternate URL, use a consistent canonical strategy and internal links, and verify the rendered page and status. When retiring a public page, choose an appropriate response such as a redirect or a meaningful not-found/gone status; do not expect a blocked crawl path to erase an existing result promptly.
- **Caveat:** Google Search Central describes Google's systems and terminology; other engines can differ. Search features and indexing behavior evolve, so use current provider documentation for operational troubleshooting. Exam questions generally test the stable conceptual distinction among discovery/crawling, indexing and serving rather than vendor-specific ranking details.
- **Dynamic page trace:** HTML supplies semantic structure; CSS changes presentation; JavaScript responds to events and updates the DOM. Server code can generate HTML/data and persists or retrieves records. Browser validation is feedback; server validation remains authoritative.
- **Dynamic HTML (DHTML):** an older umbrella term for using HTML, CSS, the DOM and JavaScript together to change page content or presentation in response to events without fetching a whole new document. It is not a separate language or a single technology; modern notes usually describe the underlying DOM and browser APIs directly.
- **`const` and shallow freezing:** `const` prevents assigning a new value to the variable binding, but does not freeze an object's contents. `Object.freeze()` is shallow: it prevents adding/removing/changing own properties of that object, but nested referenced objects remain mutable. In strict mode, assigning to a frozen property throws `TypeError`; in non-strict mode, the assignment is silently ignored.

```js
const profile = { name: "Asha", settings: { theme: "light" } };
Object.freeze(profile);
profile.name = "Ravi";              // ignored outside strict mode; TypeError in strict mode
profile.settings.theme = "dark";    // nested object is not frozen
// profile = {};                    // TypeError: const binding cannot be reassigned
```

| Operation | Binding | Object's own properties | Nested object |
|---|---|---|---|
| `const x = object` | Cannot reassign `x` | Mutable normally | Mutable normally |
| `Object.freeze(x)` | Unchanged | Shallowly non-writable/non-extensible | Still mutable unless separately frozen |

## July 2026 paper practice

- **Q25:** identify whether a statement reassigns a `const` binding, changes a frozen own property, or mutates a nested object. Those are different operations; strict mode changes a failed frozen-property assignment from silent failure to `TypeError`.
- **Q10/Q16/Q41/Q43/Q52:** follow URL → DNS → HTTP(S) request → server response → browser parse/render, and separate crawling, indexing and result serving.
- **Q41:** DHTML's advantage is an interactive page whose content/style can change dynamically in the browser; HTML structures, CSS styles and JavaScript/DOM manipulates the rendered document.
- **Q67:** In JavaScript, `// this is a comment` starts a single-line comment. A block comment uses `/* ... */`.
- **Q57:** trace declaration scope, coercion and event-driven DOM updates. Validate again on the server because a client can bypass script checks. The local paper is a candidate-response copy; marked options are not treated as verified answers.

## 2.10 Worked form, PHP CRUD, regex and JavaScript cases

### Multi-field form: GET versus POST

```html
<form action="search.php" method="get">
  <label>Query <input name="q" required></label>
  <label>Category
    <select name="category"><option value="all">All</option><option value="books">Books</option></select>
  </label>
  <label><input type="checkbox" name="available" value="1"> Available only</label>
  <button type="submit">Search</button>
</form>
```

Submitting `q=network`, `category=books`, and a checked `available` generates a URL like `search.php?q=network&category=books&available=1`. Unchecked checkboxes are omitted; repeated names can produce multiple values, whose parsing is framework/server-specific. GET places parameters in the URL, is suitable for safe/repeatable retrieval and can be bookmarked/cached; do not put secrets in it. POST sends form data in the request body and is generally used for state changes, but POST alone does not encrypt data—HTTPS does. Both methods require server-side validation and output escaping.

### PHP request handling and CRUD with prepared statements

This compact PDO pattern shows create/read/update/delete. In an actual application, initialize `$pdo` using credentials from protected configuration, handle exceptions, add authorization/CSRF protections for state changes, and use redirects after successful POST.

```php
<?php
// CREATE: validate then insert; names come from form controls.
$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400); exit('Invalid name or email');
}
$stmt = $pdo->prepare('INSERT INTO student(name, email) VALUES (:name, :email)');
$stmt->execute(['name' => $name, 'email' => $email]);
$id = (int)$pdo->lastInsertId();

// READ: bind request value; render data with HTML-context escaping.
$stmt = $pdo->prepare('SELECT id, name, email FROM student WHERE id = :id');
$stmt->execute(['id' => $id]);
$row = $stmt->fetch(PDO::FETCH_ASSOC);
if ($row) {
    echo htmlspecialchars($row['name'], ENT_QUOTES, 'UTF-8');
}

// UPDATE / DELETE: include a key predicate; inspect rowCount as appropriate.
$stmt = $pdo->prepare('UPDATE student SET email = :email WHERE id = :id');
$stmt->execute(['email' => $email, 'id' => $id]);
$stmt = $pdo->prepare('DELETE FROM student WHERE id = :id');
$stmt->execute(['id' => $id]);
?>
```

Prepared-statement parameters represent values, not table/column identifiers; dynamic sort-column names need an allow-list. Validation rejects unsuitable data, placeholders keep data separate from SQL syntax, and `htmlspecialchars` encodes text for HTML output. These solve different problems.

### Regex matching and replacement trace (PHP PCRE)

Use a pattern delimited by `/`. For a simple date shape `2026-12-05`, `^\d{4}-\d{2}-\d{2}$` checks four digits, hyphen, two digits, hyphen, two digits, and anchors the whole string. It checks the shape only, not whether the date is a real calendar date.

```php
<?php
$date = '2026-12-05';
$shapeOK = preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) === 1; // true
$collapsed = preg_replace('/\s+/', ' ', 'web   page\tdesign'); // "web page design"
$parts = preg_split('/\s*,\s*/', 'red, green ,blue'); // ["red", "green", "blue"]
?>
```

In PHP single-quoted strings, backslash is generally preserved except for `\\` and `\'`; the regex engine receives `\d` and `\s`. Test whether `preg_match` returned 1 (match), 0 (no match), or `false` (pattern error) when diagnostics matter. Use `preg_quote` for untrusted text that should be matched literally.

### JavaScript coercion trace

```js
console.log("5" + 2);   // "52": + concatenates when a string operand is present
console.log("5" - 2);   // 3: subtraction converts numeric string to number
console.log(0 == false); // true: loose equality coerces
console.log(0 === false); // false: strict equality checks type and value
console.log(Boolean("0")); // true: nonempty strings are truthy
console.log(Boolean(0));   // false
```

Prefer `===`/`!==` unless coercion is intended. `+` can mean numeric addition or string concatenation; inspect operand types before tracing an expression. `Number("x")` yields `NaN`, which is not equal to itself; use `Number.isNaN` to test it.

### DOM event propagation and submit validation

```html
<div id="panel"><button id="save" type="button">Save</button></div>
```

```js
const panel = document.querySelector("#panel");
const save = document.querySelector("#save");
panel.addEventListener("click", () => console.log("panel bubble"));
save.addEventListener("click", (event) => {
  console.log("button target");
  // event.stopPropagation(); // uncomment to prevent bubbling to panel
});
```

On a normal click, capture listeners run from ancestors toward the target; target listeners run at the button; bubbling listeners then run from button toward ancestors. With the listeners above, output is `button target` then `panel bubble`. `stopPropagation()` stops travel to other nodes but does not cancel the default action; `preventDefault()` cancels a cancelable browser action such as form submission but does not stop propagation. For a form, validate fields in a `submit` listener and call `preventDefault()` on failure, then repeat checks on the server because browser code is user-controlled.

## Syllabus check

- §1(b) is covered in §§2.1–2.9: Internet/Web roles, HTML, CSS, JavaScript/browser objects and events, PHP/forms/database operations, and search stages.

## Sources

- [WHATWG HTML Living Standard](https://html.spec.whatwg.org/multipage/); [MDN Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development); [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide); [MDN Object.freeze](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze); [PHP Manual](https://www.php.net/manual/en/); [Google Search: How Search Works](https://developers.google.com/search/docs/fundamentals/how-search-works).
- Search-specific references: [Google: how search works](https://developers.google.com/search/docs/fundamentals/how-search-works), [Google: robots.txt introduction](https://developers.google.com/search/docs/crawling-indexing/robots/intro), [Google: block indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing), and [RFC 9309, Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html). Google docs describe Google's current documented behavior, which can change; RFC 9309 standardizes robots.txt protocol semantics, not indexing or ranking.
- Primary references for §2.10: [WHATWG form submission](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#form-submission); [PHP PDO prepared statements](https://www.php.net/manual/en/pdo.prepared-statements.php), [PHP PCRE functions](https://www.php.net/manual/en/ref.pcre.php), and [PHP filter validation](https://www.php.net/manual/en/filter.examples.validation.php); [MDN event bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) and [Event.stopPropagation](https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation).
- Local syllabus §1(b), pp. 1–2; July 2026 paper Q10, Q16, Q25, Q41, Q43, Q52, Q57 and Q67. See [C02 evidence](../final_notes_support/evidence/C02.md).
