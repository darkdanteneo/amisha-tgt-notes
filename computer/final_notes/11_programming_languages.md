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
- **Event-driven graphical user interface (GUI)**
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
- Minimal pointer trace: `int x=12; int *p=&x; *p=8;` leaves `x==8`. `p` stores the address; `*p` designates the pointed-to object. Do not dereference a null, dangling or out-of-bounds pointer.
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

Runnable overload and virtual-dispatch check (C++11 or later):

```cpp
#include <iostream>
int score(int x) { return x; }
int score(int x, int bonus) { return x + bonus; }
struct Base {
    virtual const char* kind() const { return "Base"; }
    virtual ~Base() = default;
};
struct Derived : Base {
    const char* kind() const override { return "Derived"; }
};
int main() {
    Derived object;
    Base& view = object;
    std::cout << score(4) << ' ' << score(4, 3) << ' ' << view.kind() << '\n';
}
```

Expected output: `4 7 Derived`. Overload selection follows the argument list; the virtual call is selected at runtime from the referenced object's dynamic type. `override` asks the compiler to reject a mismatched signature.

~~~mermaid
classDiagram
  Shape <|-- Square
  Shape : +area() virtual
  Square : +side
  Square : +area() override
  Shape ..> Square : base reference dispatches to
~~~

- Text fallback: Square derives from Shape; a Shape reference pointing to a Square invokes Square's overridden area method at runtime.


## Python trace and Java bridge (paper additions)

- **Slice, alias, tuple, dictionary trace:**

```python
values = [10, 20, 30, 40]
part = values[1:3]       # [20, 30]; stop index 3 is excluded
alias = values
alias[1] = 99
record = ("marks", values)
try:
    record[0] = "scores"   # TypeError: tuple slot cannot be assigned
except TypeError:
    print("tuple slot assignment rejected")
record[1].append(50)    # allowed: the referenced list is mutable
counts = {"A": 2}
print(counts.get("B", 0), values, part)
# tuple slot assignment rejected
# 0 [10, 99, 30, 40, 50] [20, 30]
```

  `alias` and `values` refer to the same list; `part` is a new shallow list. A tuple's own slots cannot be rebound, but a mutable object inside it can still change.
- Scope/default trace: a function's local assignment does not rebind a caller's name; mutating a passed list can be observed by caller. Avoid `def add(x, items=[]): ...`: the same default object is reused across calls. Use `None` and create a fresh list inside.

Runnable default-argument contrast (Python 3):

```python
def unsafe_add(item, items=[]):
    items.append(item)
    return items

def safe_add(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(unsafe_add("a"))  # ['a']
print(unsafe_add("b"))  # ['a', 'b']: same default list
print(safe_add("a"))    # ['a']
print(safe_add("b"))    # ['b']: fresh list for each call
```

The default expression is evaluated once when the function is defined. Supplying an explicit list to `safe_add` still mutates that supplied list; the `None` pattern ensures a fresh default list.
- **C file and aggregate reminders:** `fopen(path,"r")` may return `NULL`; check before reading, check read/write results and close with `fclose`. A `struct` reserves storage for each member; a `union` overlays members, so only the most recently stored member is reliably meaningful. Never dereference an out-of-bounds array position.

```c
#include <stdio.h>
#include <stdlib.h>
int main(void) {
    char s[] = "HELLO";              /* six chars including terminating '\0' */
    FILE *in = fopen("input.txt", "r");
    if (in == NULL) { perror("input.txt"); return EXIT_FAILURE; }
    char line[128];
    if (fgets(line, sizeof line, in) == NULL) {
        if (ferror(in)) perror("read");
        if (fclose(in) == EOF) perror("close input");
        return EXIT_FAILURE;
    }
    if (fclose(in) == EOF) { perror("close input"); return EXIT_FAILURE; }
    FILE *out = fopen("output.txt", "w");
    if (out == NULL) { perror("output.txt"); return EXIT_FAILURE; }
    if (fputs(line, out) == EOF) { perror("write"); fclose(out); return EXIT_FAILURE; }
    if (fclose(out) == EOF) { perror("close output"); return EXIT_FAILURE; }
    return s[5] == '\0' ? EXIT_SUCCESS : EXIT_FAILURE;
}
```

  A C string initializer creates an array with a terminating NUL. In the paper's Q68 form `char s[] = "HELLO";` is valid; `char s = "HELLO";` is not a character-array declaration.

## C++ quick traces and Java paper bridge

- `if (false) { ... }` skips its body; an `else` body runs if present. A `switch` is suitable for one value among discrete cases; include `break` or use deliberate fall-through.
- For `double data[10]`, there are 10 elements indexed 0–9; `sizeof(data)` where it remains an array is `10*sizeof(double)` bytes. The byte width of `double` is implementation-defined. When passed to a function, an array parameter adjusts to a pointer, so `sizeof(parameter)` is pointer size, not the original array extent.
- `int compute(int a, int b=2){return a*b;}`; `compute(3)` binds `a=3`, default `b=2`, returns `6`. A function packages repeated calculations for reuse and simpler maintenance; it does not inherently reduce compilation time.
- Encapsulation protects object invariants by restricting direct state access and providing methods; abstraction exposes a useful interface while hiding implementation. These ideas support data security but do not themselves replace authentication/access controls.
- **Java bridge (paper-driven, beyond the listed C/C++ syllabus):**

```java
interface Printable { void print(); }
abstract class Report implements Printable { abstract int pages(); }
class Outer {
  class Inner { int value() { return 1; } }
}
class AnotherClass {
  Outer.Inner item = new Outer().new Inner();
}
```

  Interface/abstract types specify behavior and cannot be directly instantiated. A non-static member class is tied to an enclosing object: create `Outer` first, then `outer.new Inner()`. Its qualified type is `Outer.Inner`.

**July 2026 paper practice (Q2, Q14, Q17–18, Q37, Q42, Q47–48, Q50, Q68, Q78).** Trace false `if` branch, identify encapsulation, count array elements vs bytes, describe function reuse, select `switch` for discrete alternatives, apply the default argument to get 6, distinguish abstraction from inheritance, write a C string array initializer, and qualify/instantiate the non-static Java inner class. Q37 asks data abstraction in Java; Q78 asks the only valid instantiation from another class.

**Syllabus check:** Python syntax/control/containers/functions/classes/regex/GUI; C procedural control/pointers/arrays/strings/struct/union/files; C++ functions/types/control/OOP and binding are covered above. Java is clearly labeled as a paper-driven bridge.

### Java abstraction and nested-class forms

- **Abstraction** exposes the operations a client needs and hides implementation details. In Java, interfaces and abstract classes can describe that contract; concrete classes implement it. Abstraction is a design property, not a Java keyword and not the same as `private` access (encapsulation is one way to protect implementation details).
- An **abstract class** may contain instance state, constructors, concrete methods, and abstract methods. It cannot be instantiated directly. A concrete subclass must implement inherited abstract methods unless it too is abstract. A class has one direct superclass (`extends`) but can implement multiple interfaces (`implements`).
- An **interface** declares a contract. A class can implement several interfaces. Modern Java interfaces may also have `default`, `static`, and private methods, so “interface methods are always abstract” is an outdated simplification; the exam-level distinction is that an interface is not an ordinary stateful class and cannot be instantiated with `new InterfaceName()`.
- **Nested class** means a class declared inside another class. A non-static member class (often called an inner class) has an enclosing instance and can access its private members. A static nested class has no enclosing-instance association. Local classes are declared in a block; anonymous classes provide a one-off implementation/extension expression.
- Instantiation is a frequent discriminator:

```java
interface Printable { void print(); }
abstract class Report implements Printable {
    private final String title;
    Report(String title) { this.title = title; }
    String title() { return title; }
}
class AnnualReport extends Report {
    AnnualReport(String title) { super(title); }
    @Override public void print() { System.out.println(title()); }
}
class Outer {
    private int value = 7;
    class Inner { int read() { return value; } }
    static class Nested { int read() { return 9; } }
}
class Demo {
    public static void main(String[] args) {
        Printable p = new AnnualReport("Annual"); // interface reference, concrete object
        p.print();
        Outer outer = new Outer();
        Outer.Inner inner = outer.new Inner();    // needs enclosing object
        Outer.Nested nested = new Outer.Nested(); // no enclosing object
        System.out.println(inner.read() + nested.read()); // 16
    }
}
```

- **Exam checks:** `new Report(...)` is illegal because `Report` is abstract; `new Printable()` is illegal because it is an interface; `new Outer.Inner()` is illegal without an enclosing `Outer` instance. The valid form is `outer.new Inner()`. For a static nested class use `new Outer.Nested()`.
- **Worked question A:** Which type may a variable of interface type `Printable` refer to? Answer: an instance of a concrete class that implements `Printable`, such as `new AnnualReport("Annual")`; the variable's declared type controls accessible members, while the object's runtime class supplies the implementation of an overridden instance method.
- **Worked question B:** Given `class Shell { class Cell {} }`, create `Cell c` in an unrelated class. Answer: `Shell shell = new Shell(); Shell.Cell c = shell.new Cell();`. The type is qualified `Shell.Cell`, but construction uses the enclosing object expression `shell.new Cell()`.

The examples target Java SE 21 syntax and remain valid in later Java releases. The non-static member-class construction rule is specified by JLS §15.9.2; abstract-class/interface semantics are in JLS §§8.1.1.1, 9.1.1.1 and 8.4.3.1. See the expanded [Java evidence note](../final_notes_support/evidence/C11.md).

**Recall:** What does `a[1:3]` include? What does the tuple prohibit? **Scenario:** Correct a C out-of-bounds access and instantiate a nested Java class safely.

**Sources:** [Python Tutorial](https://docs.python.org/3/tutorial/); [C11 draft N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf); [C++ working draft](https://eel.is/c++draft/); [Java SE 21 JLS §§8.1.3, 15.9.2](https://docs.oracle.com/javase/specs/jls/se21/html/); evidence [C11](../final_notes_support/evidence/C11.md).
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
