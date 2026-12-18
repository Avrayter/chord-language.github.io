---
title: Variables, Types & Constants
description: Primitive types, zero-initialization, constants, and strict type conversions in Chord.
sidebar:
  order: 1
---
## Primitive Types

Chord features 6 primitive data types, which can be assigned to `variables` and `constants`.

These data types include:
- `int`: A `64-bit signed` integer whole number
- `float`: A `64-bit` floating point
- `bool`: A `true` / `false` boolean value
- `char`: An `8-bit` single character wrapped in `''`
- `byte`: An `8-bit` unsigned `0..255` integer
- `string`: An immutable sequence of `char`s

## Variables & Zero-Initialization

You can declare variables in Chord using a 3-part syntax. First, declare the `type` of the variable, such as `int`, then pick an `identifier`, which is the name you'll use to reference that variable throughout your code. Next, use an `=` sign to assign an expression. The value on the right side must be the **same type** as the declared type. Once a variable is declared, **its type cannot change**.

```text
int num = 0;
─── ───   ─
 │   │    └─ initial value
 │   └────── identifier (variable name)
 └────────── type
```

You can also declare variables without passing any values. If you do it this way, they will be **zero-initialized** with their base zero value (`0`, `0.0`, `false`, `'\0'`, `byte(0)`, `""`). Chord does not feature the `null` value that some other languages use. Instead, all variables must hold a valid value, with their default being zero.

Here are some examples of declaring variables and using zero-initialization:

```chord
func main() {
	int count;             // 0
	float gain = 0.75;
	bool active = true;
	char letter = 'A';
	byte raw = 0xFF;       // integer literals 0..255 fit byte directly
	string name = "Chord";

	println(count, gain, active, letter, raw, name);
}
```

Integers may hold a variety of formats other than plain whole numbers, including decimal underscores such as `1_000`, hex such as `0xFF`, and binary such as `0b1010`.

Strings are immutable sequences of `char`s, meaning you cannot modify a character in place (`hello[0] = 'J'` is an error), though you can read any `char` using indexing:

```chord
string hello = "Hello World";
char part = hello[0]; // 'H'
```

```text
"Hello World"
 ^  Index 0 ('H')
```

## Constants

Constants are variables that **cannot be modified** after declaration. They must be a primitive type (not a `note` or `chord`), are immutable, and are order-independent at the top level, making them usable as fixed array sizes:

```chord
const int MAX_VOICES = 8;
const float DEFAULT_HZ = 440.0;
```

## Strict Typing & Casts

Chord uses **strict static typing** and **explicit casts**. This means types won't suddenly change on you, and you can't pass incorrect data types to functions. Mismatches are caught at compile time rather than causing surprises at runtime.

There is no implicit coercion: using `+` on `int` and `float`, or `==` on `char` and `byte`, is a compile error. Instead, use the built-in conversion functions: `int()`, `float()`, `bool()`, `str()`, `char()`, and `byte()`.

The `bool()` conversion is also strict. It only accepts `bool`, `int`, and `byte`, not `string` or `float`. Also, `int('5')` gives you the ASCII value `53`, so use `strings.parse_int("5")` from the standard library when you want to parse text or `read_line()` input.

:::tip[Tip]
The `println()` built-in function takes one or more primitive arguments separated by `,` (commas), with no `str()` casting required!
:::

```chord
func main() {
	int n = 5;
	float f = float(n) * 1.5;
	int truncated = int(f);
	char c = char(65);       // 'A'
	byte b = byte(c);        // 65
	bool flag = bool(n);     // true
	string text = str(f);    // "7.5"

	println(f, truncated, c, b, flag, text);
}
```