---
title: Visibility & Modules
description: Control access with audible, muted, harmonize, and imports.
sidebar:
  order: 4
---

## Member Visibility

In Chord, `note`s and `chord`s can have different visibility modifiers to support encapsulation. Unlike other languages like Java, Chord does not have a `protected` visibility type, because there is no inheritance. Instead, Chord features 3 visibility modifiers:

### Audible

When a field or method is marked as `audible`, it allows any part of your program where the instance is in scope (including other files that import it) to read and write to that field. This is good for fields or methods that any part of your program needs to use, but it does not encapsulate anything, so you need to be careful not to accidentally access fields you shouldn't.

You can also set `audible` fields during object creation using struct literal syntax `{...}` without the need for an `init()` method.

You can access `audible` fields using this syntax:

```chord
print(identifier.field);
```

Think of `audible` as singing out loud: others can hear you, and within the rules of the piece, join in or adjust what is sung.

### Muted

When a field or method is marked as `muted`, it disallows outside parts of the program from reading or writing to it. This is your classic `private` visibility type from other programming languages. All methods and fields default to `muted` unless specified otherwise.

You must use an `init()` method if you want callers to set a `muted` field during object creation. Passing a `muted` field in struct literal syntax (`Type { ... }`) will throw a compile error, while omitting it keeps its declared default or zero value.

Think of `muted` as wearing headphones while listening to music: only you can hear it and change it.

### Harmonize

When a field or method is `harmonize`, the **enclosing chord** may read and write to it, while it behaves like `muted` everywhere else. This is useful for composition where you want specific `note` fields to be accessible by their parent `chord`.

:::tip[Note]
`harmonize` fields and methods may only be accessed by the **directly enclosing chord**. Grandparent chords (more than one level out) may **NOT** access them, so you should either write a getter/setter or make them `audible`.
:::

Below is an example of using all 3 visibility levels in a `note` and `chord`:

```chord
note Tone {
	audible float freq;
	harmonize float gain = 1.0;
	muted float phase = 0.0;
}

chord Synth {
	notes {
		audible Tone osc;
	}

	audible func tuned() float {
		return osc.freq * osc.gain; // OK: gain is harmonize on direct constituent osc
		// return osc.phase;        // ERROR: phase is muted
	}
}

func main() {
	Tone t = Tone { freq: 440.0 };
	Synth s = Synth { osc: t };
	println(s.tuned());
	// println(t.gain); // ERROR: gain is harmonize, not visible outside Synth
}
```

## Top-Level Visibility

Top-level `func`, `note`, `chord`, and `const` default to `muted`, just like member visibility.

`muted` at the top level means it's visible **everywhere inside the same `.chr` file**, but hidden from other files that import it. `audible` exports the declaration so importing files may use it.

Local variables may not have any visibility modifiers, as they are block-scoped, and the `harmonize` visibility modifier is not allowed at the top level because there is no enclosing `chord`.

Below is an example of helper functions using `audible` visibility:

```chord title="helpers.chr"
audible func double(int x) int {
	return x * 2;
}

func secret() int {
	return 42; // hidden from files that import helpers.chr
}
```

## Imports

Chord supports 2 types of imports in the `v0.1` specification, with imports from the `tabs` (tablature) package manager planned for `v0.2`:
1. Standard Library modules baked into the `chord` binary (`import "math";`)
2. Local `.chr` files with a **relative** path (`import "./helpers.chr";`)

Bare names like `"math"` **always** resolve to the stdlib, never a local `math.chr`.

You can use optional `as` aliasing to resolve name collisions, for example:

```chord
import "./helpers.chr" as h;
```

Circular imports are compile-time errors and are not allowed, unlike some other languages.

Below is an example of imports in action, using `helpers.chr` from above:

```chord title="main.chr"
import "math";
import "./helpers.chr" as h;

func main() {
	println(math.sin(math.PI / 2.0), h.double(4));
}
```