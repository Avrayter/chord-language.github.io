---
title: Notes & Chords
description: Pure composition with note, chord, init, and self.
sidebar:
  order: 3
---

## Notes and Chords

Chord's main selling point is `note`s and `chord`s, a system inspired by musical composition. `note`s are leaf building blocks that can contain fields and methods, while `chord`s represent composite containers that can hold `note`s, other `chord`s, and their own fields and methods through composition.

The metaphor comes directly from music: just like individual notes are played together to form a chord (whether on a guitar fretboard or piano keys), a `chord` combines individual `note` building blocks into a unified structure.

`note`s and `chord`s follow these rules:
- A `note` may not contain a `chord`.
- Direct value cycles (`A -> A` or `A -> B -> A` by value) are banned, though slice cycles (like `Node[] children`) are allowed.

`note`s and `chord`s represent composition, or a `has-a` relationship, rather than classic inheritance, which uses an `is-a` relationship. This means a `chord` **has a** `note`, rather than *being* the note itself, preventing the deep inheritance hierarchies typical in languages like Java.

## Initialization and `self`

`note`s and `chord`s can have an optional `init` method, acting like a constructor. This is not required, but it allows you to set `muted` fields during initialization (see [Visibility & Modules](/tour/visibility/)).

- When a type defines an `init` method, you construct it using `Type(args...)`.
- When a type has no `init` method, you construct it with struct literal syntax `Type { field: val }`. Callers can set visible fields (such as `audible` fields), but not `muted` ones. Any omitted fields keep their declared defaults or zero values.

Inside `init` and methods, `self` refers to the current instance. You only need to write `self.field` explicitly when a parameter or local variable shadows the field name.

Below is an example of using `note`s:

```chord
note Tempo {
	audible int bpm = 120;
	muted int min_bpm = 20;
}

note Tone {
	audible float freq;
	harmonize float gain = 1.0;

	init(float freq, float gain) {
		self.freq = freq;   // `self.` required when shadowed by param name
		self.gain = gain;
	}

	audible func effective_freq() float {
		return freq * gain; // `self.` optional when not shadowed
	}
}

func main() {
	Tempo t = Tempo { bpm: 95 };
	Tone a4 = Tone(440.0, 0.8);
	println(t.bpm, a4.effective_freq());
}
```

## Chords

`chord`s are composite types built using `note`s, other `chord`s, and their own fields and methods. Unlike `note`s, `chord`s can include an optional `notes { ... }` grouping block, which can strictly only hold `note` and `chord` fields (or arrays/slices of them). Any primitive or other fields must be placed outside the `notes` grouping block.

Other than holding `note`s and `chord`s (and having `harmonize` access to them), `chord`s behave similarly to regular `note`s.

Here is an example of using `chord`s with `note`s:

```chord
chord PowerChord {
	notes {
		audible Tone root;
		muted Tone fifth;
	}

	audible string label;

	init(Tone root, Tone fifth, string label) {
		self.root = root;
		self.fifth = fifth;
		self.label = label;
	}

	audible func root_power() float {
		return root.effective_freq() * root.gain;
	}
}
```