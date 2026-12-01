# 2. Internet Technology and Web Page Design

> Syllabus anchor: WWW services and URLs; HTML structure, text, lists, images, tables, links and forms; CSS types and properties; JavaScript language, arrays, objects, DOM and events; PHP fundamentals, functions, arrays, regex and database operations.

## 2.1 Internet, WWW and web services

- **Internet:** global network of interconnected IP networks.
- **World Wide Web:** linked resources accessed over the Internet, commonly with HTTP/HTTPS.
- Web content:
  - **Web page:** a resource/document.
  - **Website:** a related collection of pages/resources.
  - **Web application:** provides interactive functionality.
- Web roles:
  - **Browser/client:** sends requests and renders responses.
  - **Web server:** receives requests and returns resources or generated output.
  - **Web host:** supplies server/storage/connectivity for publishing.
- **Domain name** is a human-readable name resolved by DNS; **URL** identifies a resource.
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

- HTML describes **document structure/meaning**; it is markup, not a programming language.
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

- CSS controls presentation; a **rule** = selector + declaration block; a declaration = `property: value;`.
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
| DOM | Tree representation of the parsed document | Find/update elements with DOM APIs |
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

## Coverage check and PYQ practice

- Explicitly covers WWW, domain/URL, browser/server/hosting, HTML tags named in the syllabus, CSS types/properties, all listed JavaScript constructs/objects/DOM/events/cookies, and PHP setup/language/scope/functions/arrays/regex/form and DB operations.
- **Practice:**
  - predict loop output
  - evaluate strict comparisons
  - trace recursion
  - identify DOM event target
  - write a form + CSS rule
  - classify regex functions
  - map a form submission to safe `INSERT`/`SELECT`/`UPDATE`/`DELETE`.
- PYQ tags: web terminology/URL, HTML/CSS, JavaScript fundamentals, PHP variables/arrays/regex/DB. See [source map](../raw_data/source_notes_01-05.md#pyq-evidence-and-limits):
  - no unsupported frequency claims are made.
- The memory-based 2026 topic index labels web services (5), JavaScript fundamentals (4) and JS objects/DOM/events (1); its unverified counts are practice cues only.

## Sources

- [HPRCA Computer Teacher syllabus](../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf) (heading 1(b)).
- [WHATWG HTML Living Standard](https://html.spec.whatwg.org/multipage/); [MDN HTML guide](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content); [MDN CSS guide](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics); [MDN JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide); [MDN DOM guide](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction).
- [PHP Manual: language basics](https://www.php.net/manual/en/language.basic-syntax.php), [functions](https://www.php.net/manual/en/language.functions.php), [arrays](https://www.php.net/manual/en/language.types.array.php), [strings](https://www.php.net/manual/en/book.strings.php), [PCRE regex](https://www.php.net/manual/en/book.pcre.php), [PDO](https://www.php.net/manual/en/book.pdo.php).
- [HPU B.Sc. Computer Science syllabus](https://hpuniv.ac.in/upload/syllabus/5b86416b64a6bB.Sc.WithComputerScience.pdf): COMP203TH PHP Programming and COMP304TH Web Technologies (2018–19 comparator).
- [HPRCA PYQ source/limits](../raw_data/source_notes_01-05.md#pyq-evidence-and-limits).
