---
title: Arrays, Slices & Value Semantics
description: Fixed arrays, dynamic slices, and how Copy-on-Write value semantics work in Chord.
sidebar:
  order: 5
---

## Fixed Arrays

Chord has classic fixed-size arrays using the `Type[N]` syntax, where `N` is a compile-time constant `int` or literal. These arrays cannot grow or shrink at runtime.

Using `Type[N] a = [];` or `Type[N] a;` will zero-initialize all `N` elements:

```chord
int[5] nums = [];         // All elements in "nums" are 0
int[2] set_nums = [1, 2]; // Array contains 1, 2
```

Non-empty array literals must match the `N` size value exactly, otherwise it's a compile-time error. Out-of-bounds indexing results in a runtime `panic`!

Below is an example of using fixed-size arrays:

```chord
const int SIZE = 3;

func main() {
	int[SIZE] fixed = [10, 20, 30];
	int[SIZE] zeros = [];
	println(len(fixed), zeros[0]);
}
```

## Dynamic Slices & Methods

Dynamic slices allow you to create arrays that can grow and shrink, similar to Swift's `Array` or Java's `ArrayList`. You can create a slice using `Type[]` without `N`. These slices start empty with `len == 0` when uninitialized or set to `[]`.

Slices feature the following built-in methods:
- `append(val)`: Adds to the end; compile-time error if not the same type.
- `extend(other)`: Appends all elements of another slice.
- `insert(idx, val)`: Inserts at `idx` and panics if out of bounds.
- `remove(idx)`: Removes and returns the element at `idx`.
- `pop()`: Removes and returns the last element and panics if empty.
- `clear()`: Empties the slice and returns nothing.

Mutating methods require an assignable target, meaning the following is invalid:

```chord
[1, 2].append(3);
```

Below is an example of using slices and slice methods:

```chord
func main() {
	int[] nums = [1, 2];
	nums.append(3);
	nums.insert(0, 99);           // [99, 1, 2, 3]
	int removed = nums.remove(1); // removes 1 -> [99, 2, 3]
	int last = nums.pop();        // removes 3 -> [99, 2]
	nums.extend([4, 5]);          // [99, 2, 4, 5]
	println(removed, last, len(nums));
	nums.clear();
	println(len(nums));           // 0
}
```

## Sub-Slicing

You can sub-slice existing slices using the following syntax:

```chord
s[start:end]
s[:end]
s[start:]
s[:]
```

`start` is inclusive, while `end` is exclusive, like other languages. These work on fixed-size arrays, slices, and strings. The following list shows what is returned when sub-slicing each type:
- slice -> slice
- array -> slice
- string -> substring

Out-of-bounds or inverted `start > end` bounds panic at runtime.

Here's an example of sub-slicing in action:

```chord
func main() {
	int[] nums = [10, 20, 30, 40];
	int[] mid = nums[1:3];     // [20, 30]
	int[] head = nums[:2];     // [10, 20]
	int[] tail = nums[2:];     // [30, 40]
	string sub = "Chord"[0:2]; // "Ch"
	println(len(mid), head[0], tail[1], sub);
}
```

## Value Semantics & Copy-on-Write

Chord utilizes value semantics instead of reference semantics like most other languages, meaning that only an object's value counts, not its identity. Assigning one variable to another behaves like an independent copy.

Assigning `b = a` or passing a slice, array, `note`, or `chord` into a function behaves like a copy rather than a mutable reference to the original object. Mutating `b` never mutates `a`, even in a 2D slice like `int[][]`.

Inside a `note` or `chord` method, `self` mutates in place, which is an exception to the rule. Inside a free function, modifying a parameter only affects the local copy.

Under the hood, Chord avoids a tracing garbage collector and uses deterministic reference counting with Copy-on-Write for array and slice buffers. Strings do not use this system because they are **immutable** and can't be modified anyway. Read-only copies share the buffer, and a private copy is only made when a shared buffer is mutated. There are no reference cycles or manual `free()`.

By utilizing value semantics, Chord avoids cyclic references entirely, because mutating a shared buffer always forks a private copy rather than letting two variables mutate each other's state. Below is an example of value semantics and Copy-on-Write:

```chord
func main() {
	int[] a = [1, 2, 3];
	int[] b = a;   // shared buffer
	b.append(99);  // creates a private copy for `b` after mutation

	println(len(a), len(b)); // prints: 3 4
}
```

And that's the **Tour of Chord**! Next, check out the [Standard Library](/stdlib/math/) to get familiar with the tools built into the language, or for more information on Chord, check out the [Reference](/reference/spec/).