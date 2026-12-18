---
title: The Chord Programming Language Specification
---
Language version: `v0.1` (December 13th, 2026)

## Introduction 
This is the reference and specification for the Chord programming language. It is currently a work in progress and subject to change over time. You can check the original specification at commit [02d92f6](https://github.com/chord-language/chord/commit/02d92f634d4d8308beb8a3cfc11afa38d8e1cdbb). 

Chord is a general purpose programming language inspired by musical composition elements. It is strongly typed and avoids a tracing garbage collector, using deterministic reference counting with Copy-on-Write value semantics instead. Programs are constructed from `note`s, which act as building blocks which can contain fields and methods, and `chord`s, whose properties can contain other `note`s, as well as their own fields and methods. 

The syntax is inspired by the `C` family of programming languages, making it simple for developers already familiar with those languages. 

## Lexical Elements
### Comments
Comments serve as documentation for programs. There are two forms:
1. Single Line comments that start with the character sequence `//` and stop at the end of the line
2. Block comments start with the character sequence `/*` and stop with the first subsequent character sequence `*/`.
A comment cannot start inside a string literal, a `char` literal, or inside another comment. A block comment containing no newlines acts as a space. Any other comments act like a new line
```chord
// This is a single line comment 

/*
This is a block comment 
*/ 
```

### Semicolons 
Chord programs use semicolons ";" as terminators for simple statements. Compound constructs ending in a block `{ ... }`, such as `func`, `note`, and `chord` definitions and control-flow blocks, do not require a trailing semicolon after `}`

### Identifiers
Identifiers name program entities such as variables, notes, and chords. An identifier is a non-empty sequence of letters (`a-z`, `A-Z`) digits (`0-9`), and underscores (`_`), and must not begin with a digit. 
```chord 
int num = 0;
float _gain_scale = 1.0; 
```

### Keywords
The following keywords are reserved and may not be used as identifiers
```plaintext
  break       return        import        void        func
  case        note          as            self        init
  const       chord         in            muted       for
  default     notes         if            harmonize   switch
  continue    audible       else          while       true
  false       int           float         bool        string
  char        byte
```
### Operators and punctuation
The following character sequences represent operators and punctuation 
```plaintext
  +     &&      <     !=      +=      .     (     )
  -     ^       <=    &       -=      ,     [     ]
  *     !       >     |       *=      :     {     }
  /     <<      >=    ||      /=      ;
  %     >>      ==    =       %=      ~
```
There is no type coercion, instead, you must explicitly pass conversions, such as `str(x)`, `int(x)`, `float(x)`, `bool(x)`, `char(x)`, and `byte(x)`. 

### Operator Precedence
1. Member access, indexing, slicing & calls: `.` `[]` `[:]` `()`
2. Unary: `!` `-` `~`
3. Multiplicative: `*` `/` `%`
4. Additive & string concatenation: `+` `-` (`+` concatenates `string + string`)
5. Bitwise shift: `<<` `>>`
6. Relational: `<` `<=` `>` `>=`
7. Equality: `==` `!=`
8. Bitwise AND: `&`
9. Bitwise XOR: `^`
10. Bitwise OR: `|`
11. Logical AND: `&&`
12. Logical OR: `||`
13. Assignment & compound assignment: `=` `+=` `-=` `*=` `/=` `%=`

### Integer Literals
An integer literal is a sequence of digits representing an integer constant. A prefix selects a non-decimal base: `0b` or `0B` for binary (`0`–`1`), and `0x` or `0X` for hexadecimal (`0`–`9`, `a`–`f`, `A`–`F` for values 10–15). A standalone `0` is decimal zero.
  
Underscores (`_`) may be placed between digits for readability and do not affect the value.
```chord
42
1_000 
0b1010
0xFF
```
### Floating-Point Literals
Floating-point literals represent `float` values in base 10. They consist of digits with a decimal point; underscores (`_`) may separate digits for readability, and do not affect the value.
```chord
3.14
0.5
1_000.25
```
### Character Literals
A `char` literal is a single character or escape sequence enclosed in a single quote (`'..'`). Unescaped newlines and unescaped single quotes are not allowed inside a `char` literal. 

Supported escape sequences:
```plaintext
  \n      \r      \'
  \\      \t      
  \xHH    \0
```
Example Usage:
```chord
'a'
'\n'
'\t'
'\\'
'\''
'\x41'
```
### String Literals
String literals are sequences of characters enclosed in double quotes (`"..."`), supporting the same escape sequences as `char` literals plus `\"` (and excluding unescaped newlines)
```chord
"hello"
"line 1\nline 2"
"say \"hi\""
```
### Constants 
There are `bool` constants, `char` constants, `integer` constants, `float` constants, and `string` constants. 

A constant value is represented by a `bool`, `char`, `integer`, `float`, or `string` literal, an identifier denoting a constant, or a constant expression. 

Constants must be typed, and cannot be modified once they are declared. 

```chord
const string HELLO_WORLD = "Hello World";
const int MAX_VOICES = 8;
``` 
### Variables
A variable is a named storage location holding a value of a specific type. Variables are created by declarations, function parameters, or return values.

Elements of `array`s and `slice`s, and fields of `note`s and `chord`s, also act as individual storage locations.

A variable declaration, or for function parameters, reserves storage for a named variable.

Reading a variable yields the most recent value assigned to it. If a variable is not explicitly initialized, it starts with the zero value for its type.

```chord
int count;
string label = "root";
```

## Types

A type defines a set of values and the operations allowed on them. Types may be named (such as `int` or a user-defined `note` or `chord`) or composite
(such as arrays and slices).

### Boolean Type
A boolean type represents a set of boolean truth values denoted by `true` or `false`.
```chord
bool door_locked = true;
bool compiler_error = false;
```

### Numeric Types
An `int` or `float` type represents 64-bit signed integers or 64-bit floating-point numbers respectively, along with `byte` (0–255) and `char` for 8-bit values.
```chord
int count;
float frequency;
``` 

### String Types
A string is an immutable sequence of `char`s with non-negative length. `len(s)` returns the length, and `s[i]` accesses the `char` at index `i` from `0` to `len(s) - 1`.
```chord
string name = "Chord";
```

### Array Type
An array is a numbered sequence of elements of a single type, called the element type. The number of elements is called the length of the array and is never negative. Arrays have a fixed size that may not be changed. Out of bounds access causes a runtime panic. 
```chord
string[5] names = [];
int[5] numbers = [1, 2, 3, 4, 5];
```

### Slice Type
A slice is a dynamically sized sequence of elements of a single type. Unlike an array, a slice can grow or shrink at runtime and starts empty (`len == 0`) when uninitialized or initialized with `[]`.
```chord
int[] scores = [];
scores.append(10);
``` 

### Note Type
A note is a building block which holds typed fields, methods, and an optional `init(...)` block. Notes may contain primitives, arrays, slices, and other `note`s (non-cyclically by value), but cannot contain `chord`s. 

A note's fields may be declared as `audible`, `harmonize`, or `muted`. `muted` fields may only be accessed by the note, while `audible` fields may be accessed by any note, method, or function in the program. `harmonize` fields may only be accessed by the note itself, or the enclosing `chord`. 

A note's methods may also be declared as `audible`, `harmonize`, or `muted`, and the same rules apply. 
```chord
note Stats {
  audible int health = 0;
  harmonize int strength = 0;
  harmonize int speed = 0;
  audible int level = 0;
  muted string creationDate = "N/A";

  audible func print_health() {
    println("Health " + str(health));
  }
}
```
### Chord Type
A chord is a composite type which may combine `note`s, `chord`s, and its own fields and methods via composition. A chord may also include an optional `init(...)`, similar to `note`s. 

A chord may be composed of notes via direct fields or an optional `notes {...}` grouping block. Only `note`s and `chord`s may be placed inside a `notes` grouping block; all other fields in a grouping block are compile-time errors. Other fields for a `chord` must be defined outside a `notes` grouping block as direct fields. 

A chord may access `audible` and `harmonize` members of its direct constituent `note`s and `chord`s only, but not `muted` members. Chords may not contain themselves by value (except through slices).

Chord does not support inheritance and relies on pure composition instead. Chords represent a `has-a` relationship, rather than an `is-a` relationship.
```chord
chord Player {
  notes {
    audible Stats stats; 
  }

  audible string name;
}
```
### Function Type
A function (`func`) defines a callable procedure with typed parameters and an optional return type.

Functions may specify a return type, or be `void`. A void function may explicitly write `void` in its signature, or omit the return type. A function that specifies a non-void return type must have a `return` statement for all paths. 

Function parameters must be typed, and it is a compile-time error if the wrong type is passed. 

```chord
func greet(string name) string {
  string greeting = "Hello " + name; 
  println(greeting);
  return greeting; 
}
```
## Control Flow
Control flow is defined using statements. Chord defines `if`, `else`, `while`, `for`, and `switch` statements. Boolean expressions (`&&`, `||`) use short-circuit evaluation.

### If statement 
`if` statements specify the conditional execution of two branches according to the value of a `bool` expression. If the evaluation is `true`, the `if` branch is executed; otherwise, if present, the `else` branch is executed. 

You can also chain `else if` branches before a final `else` branch. The top condition is evaluated first, moving down the chain only if prior conditions were `false`.

If the condition in an `if` statement is not a `bool`, it is a compile-time error. 
```chord
int value = 2;

if (value == 2) {
  println("success");
} else if (value == 1) {
  println("neutral");
} else {
  println("failure");
}
```
### Switch Statements
`switch` statements provide multi-way execution. An expression is compared to the `case`s inside the `switch` to determine which branch to execute, with the `default` case acting similarly to `else`. Switch statements auto-break and do not have fallthrough. 
```chord
switch (value) {
  case 1:
    println("one");
  case 2, 3:
    println("two or three");
  default:
    println("other");
}
```

### For Loop
A `for` loop repeatedly executes a block according to a loop header—either a three-clause loop (`init; condition; step`) with a `bool` condition, or an `in` loop over elements of an array, slice, or `string`.

```chord
for (int i = 0; i < 4; i += 1) {
  println(str(i));
}

for (int i, int interval in intervals) {
  println(str(i) + ": " + str(interval));
}
```

### While Loop
A while loop repeatedly executes a block while a `bool` condition evaluates to `true`. The condition is checked before each iteration, and a non-`bool` condition is a compile-time error.
```chord
while (remaining > 0) {
  remaining -= 1;
}
```
### Break
The `break` keyword immediately exits the innermost enclosing `for`, `while`, or `switch`. Using `break` outside a loop or `switch` is a compile-time error.

```chord
while (true) {
  if (done) {
    break;
  }
}
```
### Continue
The `continue` keyword stops the current iteration of the innermost enclosing `for` or `while` loop and moves to the next iteration. Using `continue` outside a loop is a compile-time error.
```chord
for (int i = 0; i < 6; i += 1) {
  if (i % 2 == 0) {
    continue;
  }
  println(str(i));
}
```

### Return
The `return` keyword exits the current function and optionally supplies a return value. A function with a return type must return a matching value, while a void function returns without a value (using `return;` or reaching the end of the body).
```chord
func clamp_gain(float g) float {
  if (g < 0.0) {
    return 0.0;
  }
  return g;
}
```

## Visibility
Visibility controls where functions, methods, constants, and fields can be
read or written.

### Audible
`audible` allows read and write access anywhere the enclosing `note`, `chord`, or imported module is in scope (except `const` values, which cannot be reassigned). Inside a `note` or `chord`, `audible` members can be accessed by other functions, methods, `note`s, and `chord`s; at top level, `audible` items can be accessed by files that import the module.

Think of `audible` as singing out loud: others can hear you, and within the rules of the piece, join in or adjust what is sung.

### Muted
`muted` restricts access to the enclosing scope only. Inside a `note` or `chord`, only that `note` or `chord` may access its `muted` members—not enclosing `chord`s or sibling `note`s. At top level, `muted` declarations stay local to their file even when another file imports it.

Think of `muted` as wearing headphones while listening to music: only you can hear it and change it.

### Harmonize
`harmonize` lets an enclosing `chord` read and write a `note`'s member while acting like `muted` everywhere else. Top-level functions and constants cannot use `harmonize`.

Think of `harmonize` as a friend coming over to your house: you can hear them and shape the music together inside the house, but it stays there and no one else can hear it. 

## Imports and Modules
Chord files can import other Chord files to organize code into modules. Identifier visibility controls what an importing file can access.

### Import
Imports support two forms in `v0.1`:
1. Standard library modules baked into the Chord binary, such as `import "math";`.
2. Local Chord source files by path, such as `import "./utils.chr";`.

External third-party packages are not supported in `v0.1`. Circular imports are a compile-time error.

Importing a module exposes its `audible` declarations (subject to `const` immutability, so reading `math.PI` is allowed, while reassigning it is not).

```chord
import "math";
import "./utils.chr";
```
## Value Semantics
Chord uses value semantics without a tracing garbage collector. Assigning a variable or passing a value to a function behaves like a copy rather than aliasing mutable storage; under the hood, arrays and slices use deterministic automatic reference counting with Copy-on-Write (COW) so read-only copies stay O(1) and reference cycles remain impossible.

Inside a `note` or `chord` method, `self` refers to the current instance and methods mutate `self` (and slice methods mutate the slice) in place. Reassigning `self = ...` is a compile-time error.

### Initialization 
Every variable holds a valid value at all times; there is no `null`. When a variable is declared without an explicit initializer, it receives the zero value for its type.

For `note` and `chord` types, `init(...)` acts as an optional constructor with access to `muted` fields:
- Types without `init(...)` are instantiated via `Type { ... }` (initializing only visible fields; omitted fields keep their declared defaults or zero values).
- Types defining `init(...)` must be instantiated by calling `Type(...)`.

```chord
note Tempo {
  audible int bpm = 120;
  muted int min_bpm = 20;
}

note CustomTempo {
  audible int bpm;
  muted int min_bpm;

  init(int bpm, int min_bpm) {
    self.bpm = bpm;
    self.min_bpm = min_bpm;
  }
}

Tempo default_tempo = Tempo { bpm: 90 };
CustomTempo custom_tempo = CustomTempo(140, 40);
```

## Entrypoint 
Top-level statements are not supported in Chord. All programs must start with a `func main()`. If a `main()` function is not defined, it is a compile-time error. Top-level constant (`const`) definitions are allowed, however; mutable top-level variables are not.

## Built-ins
Chord includes a small set of core built-in functions for basic I/O, length queries, byte/string conversion, and runtime panics. For more specialized functionality, use the standard library (`stdlib`).

- `print(x, ...)` / `println(...)`: Writes one or more primitive values (space-separated) to standard output (`println` appends a newline and may be called with no arguments).
- `read_line()`: Reads a line from standard input and returns it as a `string`.
- `len(x)`: Returns the length of a `string` (byte/`char` length), fixed array (`Type[N]`), or slice (`Type[]`) as an `int`.
- `bytes(s)`: Converts a `string` into a `byte[]` slice of its underlying bytes.
- `str_from_bytes(b)`: Converts a `byte[]` slice into a `string`.
- `panic(msg)`: Prints `msg` along with the source location and exits the program with a non-zero status code.

## CLI 
The chord CLI contains the following commands. 

- `chord play <filename>` (shortcut: `chord <filename>`): Runs a `.chr` file.
- `chord check <filename>`: Checks a `.chr` file against the compiler, without running it.

The chord CLI in `v0.1` is an interpreter, so for now, you can't compile binaries.
