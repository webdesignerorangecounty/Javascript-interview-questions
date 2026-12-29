# Date Intl Json

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q264 · What does a JavaScript Date represent internally?](#q264)
- [Q265 · Why can parsing date strings cause cross-environment bugs?](#q265)
- [Q266 · What is the difference between getFullYear and getUTCFullYear?](#q266)
- [Q267 · Why is adding 24 hours not always adding a calendar day?](#q267)
- [Q268 · How do you detect an invalid Date?](#q268)
- [Q269 · What is Temporal intended to improve?](#q269)
- [Q270 · What does Intl.DateTimeFormat control?](#q270)
- [Q271 · How should a currency amount be formatted for display?](#q271)
- [Q272 · What does Intl.PluralRules provide?](#q272)
- [Q273 · How does Intl.RelativeTimeFormat help localization?](#q273)
- [Q274 · Why won't JSON.stringify preserve BigInt by default?](#q274)
- [Q275 · How does JSON.stringify treat undefined values?](#q275)
- [Q276 · What is a JSON replacer function?](#q276)
- [Q277 · What is a JSON.parse reviver?](#q277)
- [Q278 · Why should you validate JSON.parse output?](#q278)
- [Q279 · What happens to cyclic object graphs in JSON.stringify?](#q279)

## Q264

**What does a JavaScript Date represent internally?**

Level: Intermediate

<details><summary>Interview answer</summary>

A time value representing milliseconds relative to the Unix epoch, or an invalid value. Local display methods interpret the value using host time-zone rules.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q265

**Why can parsing date strings cause cross-environment bugs?**

Level: Intermediate

<details><summary>Interview answer</summary>

Standard date-time forms have specified behavior; nonstandard inputs may be interpreted differently. Explicit timezone offsets and known formats avoid ambiguity.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q266

**What is the difference between getFullYear and getUTCFullYear?**

Level: Intermediate

<details><summary>Interview answer</summary>

They extract year using local and UTC time respectively. The same instant may fall in different calendar years in different zones.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q267

**Why is adding 24 hours not always adding a calendar day?**

Level: Advanced

<details><summary>Interview answer</summary>

Daylight-saving transitions can make a local day 23 or 25 hours. Choose instant duration versus calendar arithmetic deliberately, ideally using explicit zone-aware APIs.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q268

**How do you detect an invalid Date?**

Level: Intermediate

<details><summary>Interview answer</summary>

Test Number.isNaN(date.getTime()) after verifying it is an appropriate Date. Invalid date formatting methods may throw or return special strings.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q269

**What is Temporal intended to improve?**

Level: Intermediate

<details><summary>Interview answer</summary>

It separates plain calendar dates, instant values, timezone-aware times and durations. Check current standard and runtime support; use a tested polyfill where needed.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q270

**What does Intl.DateTimeFormat control?**

Level: Intermediate

<details><summary>Interview answer</summary>

Locale-sensitive date/time rendering, including time zone and display fields. It formats a supplied date rather than changing the instant.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q271

**How should a currency amount be formatted for display?**

Level: Intermediate

<details><summary>Interview answer</summary>

Use Intl.NumberFormat with the applicable locale, currency and style. Formatting doesn't change how the underlying quantity should be calculated.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q272

**What does Intl.PluralRules provide?**

Level: Intermediate

<details><summary>Interview answer</summary>

Locale-specific plural category selection, such as one, few or other. It does not supply the translated phrase itself.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q273

**How does Intl.RelativeTimeFormat help localization?**

Level: Intermediate

<details><summary>Interview answer</summary>

It formats values like elapsed days or hours relative to a reference in the chosen locale. Supply the numeric difference and unit rather than building English grammar.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q274

**Why won't JSON.stringify preserve BigInt by default?**

Level: Intermediate

<details><summary>Interview answer</summary>

The JSON serialization algorithm throws for BigInt unless customized conversion handles it. Agree on a string-based representation or another protocol with consumers.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q275

**How does JSON.stringify treat undefined values?**

Level: Intermediate

<details><summary>Interview answer</summary>

Undefined properties in objects are omitted and undefined array entries become null under ordinary serialization. A top-level undefined yields undefined rather than a JSON string.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q276

**What is a JSON replacer function?**

Level: Intermediate

<details><summary>Interview answer</summary>

It lets the serializer transform or omit values as the traversal proceeds. Use it deliberately for supported data representations and never assume it makes all object graphs safe.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q277

**What is a JSON.parse reviver?**

Level: Intermediate

<details><summary>Interview answer</summary>

It transforms parsed values in a bottom-up traversal. Returning undefined deletes the property or possibly the top-level result.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q278

**Why should you validate JSON.parse output?**

Level: Advanced

<details><summary>Interview answer</summary>

Parsing only verifies JSON syntax. It provides no domain schema, type guarantees, trustworthy keys or business rules; validate before using external content.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q279

**What happens to cyclic object graphs in JSON.stringify?**

Level: Advanced

<details><summary>Interview answer</summary>

Ordinary serialization throws for cycles. Use domain-specific references or structured cloning for compatible in-memory graphs, not ad hoc cycle stripping without documenting the information loss.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)
