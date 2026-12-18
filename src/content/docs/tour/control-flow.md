---
title: Control Flow & Functions
description: Conditionals, loops, switch statements, and functions in Chord.
sidebar:
  order: 2
---

Chord features the control flow that most C-style programming languages use, such as `if`, `for`, `while`, and `switch`, as well as some quality of life improvements from other languages, such as the `in` keyword.

## If Statements

`if`, `else if`, and `else` work like C, with two strict rules:
- Conditions must be wrapped in parentheses `(...)`.
- Conditions must evaluate strictly to `bool`.

Assignment (`=`) is a statement, not an expression, so `if (flag = true)` is a compile error, while `if (flag == true)` is a valid `bool` check.

Below is an example of an `if` statement used to calculate rank in a game:

```chord
if (score >= 90) {
	println("S rank");
} else if (score >= 70) {
	println("Pass");
} else {
	println("Try again");
}
```

## While & For Loops

`while` loops work like other languages: they take a `bool` condition in parentheses and repeatedly execute until the condition evaluates to `false`. Chord also has C-style `for` loops with an initializer, condition, and step.

:::caution[Caution]
Chord does not have post-increment or pre-increment operators (`i++` / `i--`). Use compound assignment like `i += 1` or `i -= 1` to update loop counters.
:::

Below is an example of `while` and `for` loops:

```chord
int n = 3;
while (n > 0) {
	println(n);
	n -= 1;
}

for (int i = 0; i < 4; i += 1) {
	if (i == 2) {
		continue;
	}
	println(i);
}
```

## For-In Loops

Chord also supports `for-in` loops, letting you iterate through elements in arrays, slices, and `string`s. On arrays and slices it yields each element (and optionally its index), while on `string`s it iterates and yields `char`s rather than substrings.

Here are examples of using `for-in` on a slice and a `string`:

```chord
int[] notes = [60, 64, 67];
for (int midi in notes) {
	println(midi);
}

for (int i, char ch in "ABC") {
	println(i, ch);
}
```

## Switch

`switch` statements accept `int`, `string`, `bool`, `char`, and `byte` primitive types and support comma-separated values (for example `case 2, 3:`) as well as a `default:` branch. Unlike C, Chord's `switch` auto-breaks at the end of each branch and has no fallthrough, so no `break;` is needed.

Below is an example of a `switch` statement:

```chord
switch (ch) {
case 'a', 'e', 'i', 'o', 'u':
	println("vowel");
default:
	println("consonant");
}
```

## Functions

Top-level functions are order-independent and can be called before or after they are declared in the file. Functions inside `note`s and `chord`s act as methods, which are covered on the next page.

Functions may specify a return type or `void`. You can omit the return type to implicitly create a `void` function, such as `main()`. Non-void functions **must** return along every execution path, otherwise it is a compile error.

Function signatures put the return type at the end:

```text
audible func is_prime(int n) bool {
─────── ──── ──────── ─────── ────
   │     │       │      │     └─ return type (omit or write void)
   │     │       │      └─────── typed parameters
   │     │       └────────────── function name
   │     └────────────────────── func keyword
   └──────────────────────────── visibility (optional, defaults to muted)
```

Below is an example of a non-void function:

```chord
func clamp_positive(int x) int {
	if (x < 0) {
		return 0;
	}
	return x;
}
```