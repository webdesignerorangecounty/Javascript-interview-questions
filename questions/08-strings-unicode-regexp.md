# Strings Unicode RegExp

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q167 · How do strings behave under mutation?](#q167)
- [Q168 · Why can string.length count more than visible characters?](#q168)
- [Q169 · What does for-of over a string iterate?](#q169)
- [Q170 · What is the difference between charCodeAt and codePointAt?](#q170)
- [Q171 · Why should an app normalize Unicode when comparing input?](#q171)
- [Q172 · What is localeCompare designed for?](#q172)
- [Q173 · When would Intl.Collator be preferable to repeated localeCompare?](#q173)
- [Q174 · How do startsWith, endsWith and includes treat case?](#q174)
- [Q175 · How does replaceAll differ from replace with a string search?](#q175)
- [Q176 · What role does a replacement callback play?](#q176)
- [Q177 · What distinguishes split with limit from slicing the result?](#q177)
- [Q178 · What does padStart do with a multicharacter padding string?](#q178)
- [Q179 · Why can RegExp.test alternate between true and false?](#q179)
- [Q180 · What makes the sticky regex flag different from the global flag?](#q180)
- [Q181 · What does the u flag change in regex?](#q181)
- [Q182 · What is the purpose of the v regex flag?](#q182)
- [Q183 · How does a named capture group improve a pattern?](#q183)
- [Q184 · What makes catastrophic regex backtracking risky?](#q184)
- [Q185 · When does RegExp.escape help?](#q185)
- [Q186 · What is the benefit of matching indices via the d flag?](#q186)
- [Q187 · How can you tell whether a string contains unpaired surrogates?](#q187)
- [Q188 · Why is encoding user text different from escaping HTML?](#q188)

## Q167

**How do strings behave under mutation?**

Level: Beginner

<details><summary>Interview answer</summary>

String values are immutable; methods return new values. Assigning to a character index doesn't rewrite the original primitive.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q168

**Why can string.length count more than visible characters?**

Level: Intermediate

<details><summary>Interview answer</summary>

Length measures UTF-16 code units. Supplementary code points occupy two units and a displayed grapheme may contain multiple code points.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q169

**What does for-of over a string iterate?**

Level: Intermediate

<details><summary>Interview answer</summary>

String iteration yields Unicode code points as strings, not necessarily complete grapheme clusters. Use Intl.Segmenter for user-perceived grapheme segmentation when supported.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q170

**What is the difference between charCodeAt and codePointAt?**

Level: Intermediate

<details><summary>Interview answer</summary>

CharCodeAt returns the code unit at an index. CodePointAt may combine a valid surrogate pair beginning at that index into a full code point.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q171

**Why should an app normalize Unicode when comparing input?**

Level: Advanced

<details><summary>Interview answer</summary>

Different code point sequences can display equivalent text, such as a letter with a combining mark. String.normalize can canonicalize forms, but choose normalization based on domain and avoid corrupting opaque tokens.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q172

**What is localeCompare designed for?**

Level: Intermediate

<details><summary>Interview answer</summary>

Locale-sensitive string comparison with optional locale and collation options. Do not assume the result is exactly -1 or 1; only its sign matters.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q173

**When would Intl.Collator be preferable to repeated localeCompare?**

Level: Intermediate

<details><summary>Interview answer</summary>

A reusable collator avoids repeating configuration and supports consistent locale-sensitive sort comparisons. Use the compare method as a comparator.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q174

**How do startsWith, endsWith and includes treat case?**

Level: Intermediate

<details><summary>Interview answer</summary>

They compare exact string code-unit sequences and are case-sensitive. Normalize case or use locale-appropriate logic when case-insensitivity is a requirement.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q175

**How does replaceAll differ from replace with a string search?**

Level: Intermediate

<details><summary>Interview answer</summary>

Replace changes the first matching occurrence when given a string; replaceAll changes every nonoverlapping occurrence. A regex argument to replaceAll must have the global flag.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q176

**What role does a replacement callback play?**

Level: Intermediate

<details><summary>Interview answer</summary>

It receives match data and returns text for that match, allowing replacement logic rather than substitution string patterns. It can avoid accidental special dollar-token interpretation in user data.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q177

**What distinguishes split with limit from slicing the result?**

Level: Intermediate

<details><summary>Interview answer</summary>

Split's limit caps the number of returned pieces during the operation. It does not necessarily preserve the unprocessed remainder as the last piece.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q178

**What does padStart do with a multicharacter padding string?**

Level: Intermediate

<details><summary>Interview answer</summary>

It repeats and truncates the padding string so the result reaches the target code-unit length, unless the original is already long enough.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q179

**Why can RegExp.test alternate between true and false?**

Level: Intermediate

<details><summary>Interview answer</summary>

A global or sticky regex updates lastIndex during matching. Reusing that stateful object without resetting lastIndex can surprise subsequent calls.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q180

**What makes the sticky regex flag different from the global flag?**

Level: Intermediate

<details><summary>Interview answer</summary>

Sticky matching must start exactly at lastIndex. Global matching can scan forward to a later match; both track lastIndex.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q181

**What does the u flag change in regex?**

Level: Intermediate

<details><summary>Interview answer</summary>

It enables Unicode-aware parsing and matching semantics, including code point handling for many escapes. It does not automatically normalize text or match grapheme clusters.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q182

**What is the purpose of the v regex flag?**

Level: Advanced

<details><summary>Interview answer</summary>

Unicode sets mode adds set operations and additional string-oriented Unicode properties. It is mutually exclusive with u and requires a compatible engine.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q183

**How does a named capture group improve a pattern?**

Level: Intermediate

<details><summary>Interview answer</summary>

It associates a name with a captured substring, making consumers less reliant on numeric group positions. Use the groups property of match results when groups exist.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q184

**What makes catastrophic regex backtracking risky?**

Level: Advanced

<details><summary>Interview answer</summary>

Certain nested or ambiguous quantifiers cause search work to grow explosively for malicious input. Bound input length, simplify the expression, or use a nonbacktracking parser.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q185

**When does RegExp.escape help?**

Level: Intermediate

<details><summary>Interview answer</summary>

It escapes arbitrary text for literal embedding into a dynamic pattern, including cases manual backslash replacement misses. Check engine support and never escape a pattern intended as regex syntax.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q186

**What is the benefit of matching indices via the d flag?**

Level: Advanced

<details><summary>Interview answer</summary>

Match results include start and end offsets for captured groups. They support highlighting and parsing without separately searching captured text.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q187

**How can you tell whether a string contains unpaired surrogates?**

Level: Intermediate

<details><summary>Interview answer</summary>

Modern String.prototype.isWellFormed checks for lone surrogate code units; toWellFormed replaces such units with the replacement character.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q188

**Why is encoding user text different from escaping HTML?**

Level: Intermediate

<details><summary>Interview answer</summary>

URL encoding protects delimiters in a URL component; HTML escaping protects markup interpretation. Choose context-specific mechanisms and prefer DOM textContent for plain text.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)
