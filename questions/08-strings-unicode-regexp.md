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

**English:** String values are immutable; methods return new values. Assigning to a character index doesn't rewrite the original primitive.

**Why it matters / practical detail:** Changing a character at a string index does not alter the original string. Construct a replacement string or split into an editable representation when editing text.

**Hinglish:** String immutable primitive hai. s[0] change karne se original string update nahi; replace ya slice se new string banti hai.

**Example se samjho:** String index assign karne se original text modify nahi hota. Replacement string banaao ya editing ke liye suitable array use karo.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q168

**Why can string.length count more than visible characters?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Length measures UTF-16 code units. Supplementary code points occupy two units and a displayed grapheme may contain multiple code points.

**Why it matters / practical detail:** A supplementary Unicode code point can be represented by two UTF-16 code units, and multiple code points can form one displayed grapheme. Character-count limits must specify the unit.

**Runnable illustration — UTF-16 versus code points**

```js
const s = 'A😀';
return [s.length, [...s].length, s.codePointAt(1)];
```

**Expected JSON:**

```json
[3,2,128512]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o058)

**Hinglish:** length UTF-16 code units count karta hai, visual glyphs nahi. Emoji multiple units aur combining characters multiple code points ho sakte hain.

**Example se samjho:** String.length UTF-16 units count karta hai, visible emoji/grapheme count nahi. User-facing character limit mein counting unit clear rakho.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q169

**What does for-of over a string iterate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** String iteration yields Unicode code points as strings, not necessarily complete grapheme clusters. Use Intl.Segmenter for user-perceived grapheme segmentation when supported.

**Why it matters / practical detail:** For-of iterates Unicode code points rather than individual UTF-16 units, but complex graphemes such as emoji sequences can still contain multiple iterations. Use grapheme segmentation where display characters matter.

**Runnable illustration — UTF-16 versus code points**

```js
const s = 'A😀';
return [s.length, [...s].length, s.codePointAt(1)];
```

**Expected JSON:**

```json
[3,2,128512]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o058)

**Hinglish:** for-of string ke Unicode code points iterate karta hai, har visible grapheme nahi. Grapheme segmentation ke liye Intl.Segmenter useful hai.

**Example se samjho:** for-of supplementary code point ko ek item maan sakta hai, combined emoji sequence ko multiple. Visible characters ke liye grapheme segmentation use karo.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q170

**What is the difference between charCodeAt and codePointAt?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** CharCodeAt returns the code unit at an index. CodePointAt may combine a valid surrogate pair beginning at that index into a full code point.

**Why it matters / practical detail:** At the start of a surrogate pair, codePointAt can decode the full supplementary code point while charCodeAt returns the first code unit. Indexing the second unit still requires care.

**Hinglish:** charCodeAt ek UTF-16 code unit return karta hai; codePointAt valid surrogate pair se full code point read kar sakta hai.

**Example se samjho:** Surrogate pair ke start par codePointAt complete code point deta hai, charCodeAt sirf unit. Wrong index par pair split ho sakta hai.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q171

**Why should an app normalize Unicode when comparing input?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Different code point sequences can display equivalent text, such as a letter with a combining mark. String.normalize can canonicalize forms, but choose normalization based on domain and avoid corrupting opaque tokens.

**Why it matters / practical detail:** Visually identical accented strings can use composed or decomposed Unicode sequences. Normalize to an agreed form before equality or indexing, while retaining original text when exact user input matters.

**Runnable illustration — Canonical Unicode forms**

```js
const a = 'e\u0301',
  b = '\u00e9';
return [a === b, a.normalize() === b.normalize()];
```

**Expected JSON:**

```json
[false,true]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o059)

**Hinglish:** Visually same accented text different code point sequences mein ho sakta hai. normalize('NFC') comparison consistent bana sakta hai, case folding alag hai.

**Example se samjho:** Accented text visually same par code sequence different ho sakta hai. Compare/index karne se pehle agreed normalization form use karo, raw input jahan needed preserve karo.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q172

**What is localeCompare designed for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Locale-sensitive string comparison with optional locale and collation options. Do not assume the result is exactly -1 or 1; only its sign matters.

**Why it matters / practical detail:** Locale-aware comparison can order accented letters and digits differently from raw code-unit comparison, making it suitable for user-facing names. Check only the sign of the comparison result.

**Hinglish:** localeCompare locale-specific ordering ke liye hai. Result ka sign relevant hai, exact -1 ya 1 assume nahi.

**Example se samjho:** User names sort karne mein localeCompare locale-specific accents aur ordering handle karta hai. Result ka sign check karo, exact -1/1 assume mat karo.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q173

**When would Intl.Collator be preferable to repeated localeCompare?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A reusable collator avoids repeating configuration and supports consistent locale-sensitive sort comparisons. Use the compare method as a comparator.

**Why it matters / practical detail:** When sorting thousands of names, reuse a collator configured once instead of repeatedly creating locale-sensitive comparison machinery. Choose its sensitivity and numeric options for the application.

**Hinglish:** Intl.Collator ek reusable comparator banata hai, jo large repeated sorting mein locale/options consistently apply karne ke liye convenient hai.

**Example se samjho:** Large name list sort karte waqt ek Intl.Collator reuse karo aur sensitivity/numeric options requirement ke hisab se set karo.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q174

**How do startsWith, endsWith and includes treat case?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They compare exact string code-unit sequences and are case-sensitive. Normalize case or use locale-appropriate logic when case-insensitivity is a requirement.

**Why it matters / practical detail:** These searches are case-sensitive and perform literal matching rather than locale-aware case folding. Normalize case deliberately if the intended search should ignore case.

**Hinglish:** startsWith, endsWith aur includes ordinarily case-sensitive string comparisons karte hain. Case-insensitive search ke liye appropriate normalization choose karo.

**Example se samjho:** startsWith/endsWith/includes literal case-sensitive search hain. Case-insensitive behavior ke liye deliberate normalization policy lagao.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q175

**How does replaceAll differ from replace with a string search?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Replace changes the first matching occurrence when given a string; replaceAll changes every nonoverlapping occurrence. A regex argument to replaceAll must have the global flag.

**Why it matters / practical detail:** Replace with a plain string search changes the first occurrence; replaceAll changes every non-overlapping occurrence. Choose based on whether one match or all matches should be replaced.

**Hinglish:** String search ke saath replace sirf pehla match replace karta hai, replaceAll har match. Regex replaceAll ke liye global flag required hai.

**Example se samjho:** String search ke saath replace sirf first match change karta hai, replaceAll sab non-overlapping matches. Requirement ke hisab se method choose karo.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q176

**What role does a replacement callback play?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It receives match data and returns text for that match, allowing replacement logic rather than substitution string patterns. It can avoid accidental special dollar-token interpretation in user data.

**Why it matters / practical detail:** A replacement function receives match context and can calculate the new text, such as formatting captured dates. Its returned string is used literally rather than interpreting replacement token syntax.

**Runnable illustration — String replacement callback**

```js
return 'x2 y9'.replace(/\d/g, (d) => String(Number(d) + 1));
```

**Expected JSON:**

```json
"x3 y10"
```

[Trace and bilingual reasoning](../output-prediction/README.md#o064)

**Hinglish:** Replacement function match ke details le kar dynamic replacement string calculate karta hai. Dollar substitution syntax ki jagah actual callback result insert hota hai.

**Example se samjho:** Replacement callback match/captures receive karke dynamic value bana sakta hai. Returned string ko replacement pattern tokens ki tarah interpret nahi kiya jaata.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q177

**What distinguishes split with limit from slicing the result?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Split's limit caps the number of returned pieces during the operation. It does not necessarily preserve the unprocessed remainder as the last piece.

**Why it matters / practical detail:** Split's limit restricts the number of returned pieces as part of splitting; slicing later constructs the complete split array first. It does not mean the remainder becomes one unsplit final part.

**Runnable illustration — String split limit**

```js
return 'a:b:c:d'.split(':', 2);
```

**Expected JSON:**

```json
["a","b"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o065)

**Hinglish:** split limit output pieces ki count cap karta hai aur leftover necessarily preserve nahi. Puri split karke slice ka allocation aur semantics differ kar sakte hain.

**Example se samjho:** split limit output pieces limit karta hai, remainder automatically last piece mein merge nahi hota. Slice baad mein full split array banne ke baad trim karta hai.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q178

**What does padStart do with a multicharacter padding string?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It repeats and truncates the padding string so the result reaches the target code-unit length, unless the original is already long enough.

**Why it matters / practical detail:** A multi-character pad is repeated and truncated to fill only the missing target length. Padding is based on code units, so use caution with emoji-oriented display alignment.

**Hinglish:** padStart needed length tak padding repeat karta hai aur extra characters truncate karta hai. Original string immutable rehti hai.

**Example se samjho:** padStart padding string repeat/truncate karke target length achieve karta hai. Emoji display width ke liye code-unit based padding exact alignment na de.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q179

**Why can RegExp.test alternate between true and false?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A global or sticky regex updates lastIndex during matching. Reusing that stateful object without resetting lastIndex can surprise subsequent calls.

**Why it matters / practical detail:** Global and sticky regexes mutate lastIndex after test, so a reused instance can produce alternating results for the same string. Reset lastIndex or avoid stateful flags for stateless validation.

**Runnable illustration — Global regex state**

```js
const r = /a/g;
return [r.test('a'), r.lastIndex, r.test('a'), r.lastIndex];
```

**Expected JSON:**

```json
[true,1,false,0]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o061)

**Hinglish:** Global ya sticky RegExp test lastIndex update karta hai. Same string repeatedly test karne par matching starting position badalti hai.

**Example se samjho:** Global/sticky regex test ke baad lastIndex update hota hai. Same input repeat karne par different result aa sakta hai; validation mein reset ya non-global regex use karo.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q180

**What makes the sticky regex flag different from the global flag?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Sticky matching must start exactly at lastIndex. Global matching can scan forward to a later match; both track lastIndex.

**Why it matters / practical detail:** Sticky matching must begin at lastIndex, which is useful for parsers consuming successive tokens. Global matching may search forward and skip unexpected text instead.

**Runnable illustration — Sticky regex position**

```js
const r = /x/y;
r.lastIndex = 1;
const a = r.test('abx');
r.lastIndex = 2;
return [a, r.test('abx')];
```

**Expected JSON:**

```json
[false,true]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o062)

**Hinglish:** Sticky y flag exactly lastIndex position se match demand karta hai. Global g flag wahan se aage bhi valid match dhoondh sakta hai.

**Example se samjho:** Sticky y flag exact lastIndex se match karta hai, tokenizer mein useful. Global g aage match dhoondh sakta hai aur invalid beech ka text skip ho sakta hai.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q181

**What does the u flag change in regex?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It enables Unicode-aware parsing and matching semantics, including code point handling for many escapes. It does not automatically normalize text or match grapheme clusters.

**Why it matters / practical detail:** Unicode-aware regex interprets supplementary code points more consistently and enables syntax such as Unicode property escapes. It also applies stricter validation to certain legacy escapes.

**Hinglish:** u regex flag Unicode code-point semantics aur stricter escaping enable karta hai. Surrogate pairs ko ek code point maana ja sakta hai.

**Example se samjho:** u mode Unicode code points aur property escapes handle karne mein helpful hai. Kuch old regex escape syntax stricter ho jaata hai.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q182

**What is the purpose of the v regex flag?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Unicode sets mode adds set operations and additional string-oriented Unicode properties. It is mutually exclusive with u and requires a compatible engine.

**Why it matters / practical detail:** Unicode sets mode enables richer character class set operations and properties of strings beyond older u mode. Verify target runtime support instead of assuming flags are interchangeable.

**Hinglish:** v flag Unicode sets aur intersection/subtraction jaise richer character-class operations support karta hai. u aur v mutually exclusive hain.

**Example se samjho:** v mode advanced Unicode set operations aur string properties deta hai. u aur v interchangeable nahi, actual engine support check karo.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q183

**How does a named capture group improve a pattern?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It associates a name with a captured substring, making consumers less reliant on numeric group positions. Use the groups property of match results when groups exist.

**Why it matters / practical detail:** Named groups let consumers access year, month or day by a meaningful name rather than a fragile numeric position. Renumbering an unrelated capture need not break that access.

**Hinglish:** Named group match data ko readable label se access karne deta hai, jaise groups.year, instead numeric group positions ya fragile ordering.

**Example se samjho:** Year/month/day ko named capture se readable access milta hai. Unrelated group insert ho toh numeric capture indexes shift ho sakte hain, name stable reh sakta hai.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q184

**What makes catastrophic regex backtracking risky?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Certain nested or ambiguous quantifiers cause search work to grow explosively for malicious input. Bound input length, simplify the expression, or use a nonbacktracking parser.

**Why it matters / practical detail:** Nested ambiguous repetition can consume disproportionate CPU on nearly matching inputs. Limit untrusted input length and choose patterns with predictable matching behavior.

**Hinglish:** Nested ambiguous repetition regex engine ko bahut saare alternatives try karwa sakti hai. Long adversarial strings UI/server CPU block kar sakti hain.

**Example se samjho:** Ambiguous nested quantifiers near-match input par excessive CPU use kar sakte hain. Input length bound aur predictable regex design rakho.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q185

**When does RegExp.escape help?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It escapes arbitrary text for literal embedding into a dynamic pattern, including cases manual backslash replacement misses. Check engine support and never escape a pattern intended as regex syntax.

**Why it matters / practical detail:** When a user-provided word must be searched literally inside a constructed regex, escaping prevents symbols such as a dot from becoming pattern operators. Check feature support or use a vetted equivalent.

**Hinglish:** RegExp.escape user string ko pattern mein literal match ke liye escape karta hai. Har runtime mein available nahi, feature-detect karo.

**Example se samjho:** User text ko literal regex search mein insert karte waqt regex metacharacters escape karna zaroori hai. RegExp.escape availability runtime mein verify karo.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q186

**What is the benefit of matching indices via the d flag?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Match results include start and end offsets for captured groups. They support highlighting and parsing without separately searching captured text.

**Why it matters / practical detail:** Match indices expose start/end offsets for captures, permitting precise highlighting or diagnostics without attempting to find the same substring again. Offsets refer to the underlying string indexes.

**Runnable illustration — Regex match indices**

```js
const m = /(?<item>tea)/d.exec('iced tea');
return m.indices.groups.item;
```

**Expected JSON:**

```json
[5,8]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o063)

**Hinglish:** d flag match/capture ke start aur end offsets indices result mein provide karta hai, useful highlighting aur parsing without manually offset calculation.

**Example se samjho:** d flag se capture ke start/end offsets milte hain, exact highlighting possible. Same substring ko dobara search karne ki ambiguity kam hoti hai.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q187

**How can you tell whether a string contains unpaired surrogates?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Modern String.prototype.isWellFormed checks for lone surrogate code units; toWellFormed replaces such units with the replacement character.

**Why it matters / practical detail:** Malformed UTF-16 can create problems when passing text to encoders or protocols requiring valid scalar values. Detect or repair lone surrogates when that boundary demands well-formed text.

**Runnable illustration — Well-formed string repair**

```js
const s = '\ud800x';
return [s.isWellFormed(), s.toWellFormed()];
```

**Expected JSON:**

```json
[false,"�x"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o060)

**Hinglish:** isWellFormed unpaired UTF-16 surrogates detect karne mein help karta hai; toWellFormed invalid units ko replacement character deta hai.

**Example se samjho:** Unpaired surrogate encoding/protocol mein problem de sakta hai. Well-formed Unicode required ho toh detect/repair karo, original data policy clear rakho.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)

---

## Q188

**Why is encoding user text different from escaping HTML?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** URL encoding protects delimiters in a URL component; HTML escaping protects markup interpretation. Choose context-specific mechanisms and prefer DOM textContent for plain text.

**Why it matters / practical detail:** A URL parameter encoding rule does not make text safe as markup, and HTML text escaping is not the correct operation for every attribute or script context. Use the output-context-specific mechanism.

**Hinglish:** URL encoding, JSON escaping aur HTML escaping contexts alag hain. HTML text display ke liye textContent prefer karo; encoding alone safe DOM injection nahi banata.

**Example se samjho:** URL encoding ko HTML escaping mat samjho. HTML text, attribute, URL aur script context ke safety rules alag hote hain.

</details>

[Back to chapter](#strings-unicode-regexp) · [All topics](../README.md#interview-theory)
