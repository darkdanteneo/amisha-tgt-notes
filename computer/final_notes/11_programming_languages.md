# 11. Programming Languages

## Python: structure and core syntax

- **Interpreter:** executes Python source; interactive shell runs statements immediately, script is saved as a .py file.
- Typical script:

~~~python
import math
def circle_area(radius):
    return math.pi * radius ** 2
if __name__ == "__main__":
    r = float(input("radius: "))
    print(circle_area(r))
~~~

- **Tokens:** keywords, identifiers, literals (fixed values written in source), operators and delimiters.
  - Identifiers are case-sensitive; begin with a letter or underscore; cannot be keywords.
  - Indentation marks blocks; a colon introduces an indented suite. Comments begin with #.
- **Built-in types:** int, float, complex, bool, str, list, tuple, dict, set, None.
  - input() returns text; convert before arithmetic, e.g. int(input(...)).
  - Arithmetic: +, -, *, /, //, %, **; // floors. == compares values; is compares object identity.
- **Containers**

| Type | Ordered? | Mutable? | Example/use |
|---|---|---|---|
| str | yes | no | text |
| list | yes | yes | changeable sequence |
| tuple | yes | no | fixed record |
| dict | insertion-ordered | yes | key → value |
| set | no positional order | yes | unique elements |

- Indexes start at 0; negative indexes count from end; slices exclude stop: a[1:4].
- List methods: append, extend, insert, pop, remove, sort; dictionary methods: keys, values, items, get, update.
- **Control flow:** if/elif/else; for x in iterable; while condition.
  - break exits nearest loop; continue skips to next iteration; pass is a no-op placeholder.
  - range(start, stop, step) excludes stop.
- **Functions / arguments**
  - User-defined functions divide a program into named tasks; they support reuse, modularity, testing and easier debugging.
  - def defines; return sends a result; omitted return gives None.
  - Positional, keyword and default arguments; *args collects extra positional values; **kwargs collects extra named values.
  - Python passes object references by assignment: mutation of a passed list can be visible; rebinding a local name is not.
  - Recursion requires a base case and progress toward it; iteration uses loops. Recursion uses call-stack space proportional to depth.
- **Modules / date-time**
  - A module is a .py file; import math; from datetime import date; import re.
  - if __name__ == "__main__" separates importable definitions from script execution.
  - datetime/date/time/timedelta represent dates and intervals; timezone-aware values are safer for real instants.

### Worked example: count words

~~~python
def word_counts(words):
    result = {}
    for word in words:
        key = word.lower()
        result[key] = result.get(key, 0) + 1
    return result
print(word_counts(["HP", "CS", "hp"]))
# {'hp': 2, 'cs': 1}
~~~

- Trace: first HP sets hp:1; CS sets cs:1; final hp increments hp to 2.

## Python objects, inheritance, regex and event-driven GUI

- **Object:** has identity, type and value. A class defines data and methods; an instance is created from a class.
- __init__ initializes an instance; self refers to that instance. Class attributes are shared; instance attributes belong to each instance.
- **Inheritance:** child class reuses/extends parent; super() invokes parent behavior; overriding supplies a specialized method.
- **Encapsulation:** underscore-prefixed names are internal by convention; double underscore triggers name mangling, not a security boundary.
- **Regular expressions (re)**
  - `.` any character (normally except newline).
  - `\d` digit; `\w` word character; `\s` whitespace.
  - `*` zero or more; `+` one or more; `?` optional; `{m,n}` bounded count.
  - `[]` character set; `^/$` anchors.
  - re.search finds anywhere; re.match starts at beginning; re.fullmatch requires all input; findall returns matches; sub replaces.
  - Raw strings reduce escaping: r"\d{3}". Example: re.fullmatch(r"[A-Z]{2}\d{4}", "HP2026").
  - Regex can check format, not truth or ownership; validate on server too.
- **Event-driven GUI**
  - Event loop waits → dispatches registered callback → updates interface.
  - Tkinter: Button(root, text="Go", command=handler); pass handler, do not call handler().

~~~python
import tkinter as tk
root = tk.Tk()
label = tk.Label(root, text="Ready")
label.pack()
def greet():
    label.config(text="Hello")
tk.Button(root, text="Go", command=greet).pack()
root.mainloop()
~~~

- mainloop runs the event loop; clicking Go dispatches greet, which updates the label.

~~~mermaid
flowchart LR
  U[User action] --> E[Event queue]
  E --> L[GUI event loop]
  L --> C[Registered callback]
  C --> W[Widget / state updates]
  W --> L
~~~

- Text fallback: action → queued event → event loop selects callback → callback changes widget/state → loop waits again.

## C: procedural programming and memory

- **Build path:** preprocess (#include/macros) → compile → assemble → link → load/run.
- **Tokens:** smallest lexical units: keywords, identifiers, constants/literals, string literals, operators and punctuators.
  - Identifier: user-chosen name; starts with a letter or `_`, then letters/digits/`_`; case-sensitive; cannot be a keyword.
- **Variables/constants:**
  - a declaration gives a name and type, e.g. `int count = 3;`
  - `const int limit = 10;` prevents modification through that name
  - `#define` creates a preprocessing macro.
- Common types: char, int, float, double, _Bool; modifiers short/long/signed/unsigned; void means no value/type.
- **Operators:** arithmetic (`+ - * / %`), relational (`< == >=`), logical (`&& || !`), assignment (`= +=`), increment/decrement, bitwise (`& | ^ ~ << >>`), conditional (`?:`), pointer/address (`*`, `&`) and `sizeof`.
- Sequence runs in order; if/switch select; for/while/do-while repeat.
- `break` exits the nearest loop/switch; `continue` starts the next loop iteration; a function call transfers control to a subprogram and returns to its caller.
- Arrays have fixed contiguous elements; valid indexes 0..n−1; C does not automatically bounds-check raw arrays.
- **C string:** char array terminated by '\0'; reserve space for the terminator.
- **Pointer:** stores an address; &x obtains address; *p dereferences.
  - Dereference only a valid pointer; a null pointer cannot be dereferenced.
  - Array name often converts to pointer to first element, but an array is not itself a pointer.
- **Parameter passing:** C passes every argument by value. Pass an address/pointer to let a function modify caller's object.
- **Structures:** struct members occupy separate storage; union members overlap; enum names integer constants.
- Function prototype declares interface; definition supplies body.
- Files: fopen returns FILE pointer or NULL:
  - test it
  - close with fclose. r reads existing, w creates/truncates, a appends
  - b selects binary mode. Check return values
  - use bounded input such as fgets.

~~~mermaid
flowchart LR
  PY[Python source] --> PI[Interpreter / runtime]
  PI --> PR[Program runs]
  CC[C or C++ source] --> CP[Compiler]
  CP --> OB[Object code]
  OB --> LK[Linker]
  LK --> EX[Executable]
  EX --> PR
~~~

- Text fallback: Python source runs through an interpreter/runtime; C/C++ source is compiled, assembled/linked to an executable, then run.

~~~c
#include <stdio.h>
void add_one(int *value) { (*value)++; }
int main(void) {
    int a[3] = {2, 4, 6};
    int x = a[1];
    add_one(&x);
    printf("%d\n", x);  /* 5 */
    return 0;
}
~~~

- a[1] is 4; it is copied into x; &x lets add_one change x to 5.
- **Pointer memory sketch:** p stores x's address; dereferencing p accesses x.

~~~text
name   stored value      memory location
x      12                0x1000
p      0x1000            0x2000  ───────► x at 0x1000
~~~

## C++: classes, overloading and polymorphism

- C++ adds classes, constructors/destructors, references, function/operator overloading, inheritance and runtime polymorphism to procedural features.
- **Language basics:**
  - tokens include keywords, identifiers, literals, operators and punctuators
  - identifiers start with a letter or `_`, continue with letters/digits/`_`, are case-sensitive and cannot be keywords.
  - Declare variables with a type (`int count = 3;`) and constants with `const` (`const int limit = 4;`).
    - Common types include `bool`, `char`, integer types, `float`/`double`, strings and user-defined types.
  - Operators include arithmetic, comparison, logical, assignment, bitwise, increment/decrement and conditional.
  - Control flow uses sequence, `if/else`, `switch`, `for`, `while` and `do/while`.
  - Functions package reusable operations:
    - Pass-by-value copies an argument.
    - Pass-by-reference (`T&`) aliases the caller's object.
    - `const T&` aliases without allowing changes through that parameter.

~~~cpp
#include <iostream>
int square(int n) { return n * n; }       // n is passed by value
int main() {
    const int limit = 4;
    int total = 0;
    for (int i = 0; i < limit; ++i)       // loop + comparison + increment
        if (i % 2 == 0) total += square(i); // selection + function call
    std::cout << total;                   // prints 4 = 0² + 2²
    return 0;
}
~~~

- The example uses identifiers, literals, a constant, arithmetic/relational operators, a loop, selection, a function and return.
- **Class/object:** class is a user-defined type; object is an instance. Constructor initializes; destructor runs at end of lifetime.
- **Access:** public for clients; private within class/friends; protected also visible to derived classes. Encapsulation hides representation behind an interface.
- **Overloading:** same function/operator name with different parameter lists; return type alone cannot distinguish overloads.
- **Inheritance:** derived class extends base; public inheritance models “is-a” when substitutability is valid.
- **Polymorphism:**
  - virtual function called through base pointer/reference dispatches to runtime object's override. Use override
  - polymorphic base generally needs virtual destructor.
- **Parameter passing:** value copies; reference aliases an object; pointer is an address. const T& avoids copying while forbidding mutation through that parameter.

~~~cpp
#include <iostream>
struct Shape {
    virtual double area() const = 0;
    virtual ~Shape() = default;
};
struct Square : Shape {
    double side;
    explicit Square(double s) : side(s) {}
    double area() const override { return side * side; }
};
int main() {
    Square s(3);
    Shape& shape = s;
    std::cout << shape.area();  // 9: runtime dispatch
}
~~~

- Square supplies the virtual operation; the Shape reference dispatches to Square::area.

~~~mermaid
classDiagram
  Shape <|-- Square
  Shape : +area() virtual
  Square : +side
  Square : +area() override
  Shape ..> Square : base reference dispatches to
~~~

- Text fallback: Square derives from Shape; a Shape reference pointing to a Square invokes Square's overridden area method at runtime.

## High-yield contrasts and check

| Feature | Python | C | C++ |
|---|---|---|---|
| Types | dynamic at runtime | static declarations | static, richer type system |
| Memory | automatic reference management | manual allocation/lifetime | RAII plus manual options |
| Raw-array bounds | sequences check indexes | unchecked | raw arrays unchecked; containers may check |
| Parameters | object reference assigned to local name | pass by value; pointer for caller mutation | value, reference or pointer |
| OOP | classes/inheritance | no built-in classes | classes/inheritance/virtual dispatch |

- range(2,5) yields 2,3,4; break exits a loop, continue skips one iteration.
- In C, p=&x; *p=8 changes x. In C++, virtual call through a base reference selects derived override.
- Avoid mutable Python default arguments; use None then create a fresh container inside.

## Sources

- [Python Tutorial](https://docs.python.org/3/tutorial/), [classes](https://docs.python.org/3/tutorial/classes.html), [regex](https://docs.python.org/3/library/re.html), [date/time](https://docs.python.org/3/library/datetime.html), [Tkinter](https://docs.python.org/3/library/tkinter.html).
- [WG14 C11 public committee draft N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf).
- [C++ working draft](https://eel.is/c++draft/), cppreference [classes](https://en.cppreference.com/w/cpp/language/classes) and [virtual functions](https://en.cppreference.com/w/cpp/language/virtual).

