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

**English:** A time value representing milliseconds relative to the Unix epoch, or an invalid value. Local display methods interpret the value using host time-zone rules.

**Why it matters / practical detail:** Date stores an epoch-millisecond time value rather than a time-zone identity. Local and UTC getters interpret that instant differently; preserve the intended calendar context separately.

**Runnable illustration — JSON date conversion**

```js
const x = new Date('2027-01-01T00:00:00Z');
return [JSON.stringify(x), typeof JSON.parse(JSON.stringify(x))];
```

**Expected JSON:**

```json
["\"2027-01-01T00:00:00.000Z\"","string"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o070)

**Hinglish:** Date internally UTC epoch se milliseconds timestamp number store karta hai, timezone label nahi. Local getters runtime timezone apply karte hain.

**Example se samjho:** Date epoch milliseconds instant store karta hai, specific time-zone identity nahi. Local aur UTC getters same instant ko alag calendar context mein interpret karte hain.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q265

**Why can parsing date strings cause cross-environment bugs?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Standard date-time forms have specified behavior; nonstandard inputs may be interpreted differently. Explicit timezone offsets and known formats avoid ambiguity.

**Why it matters / practical detail:** Nonstandard date formats may be interpreted differently or rejected across environments, and missing offsets can imply local time. Prefer a specified interchange format and explicit time-zone intent.

**Hinglish:** Nonstandard date strings engine/locale dependent parse ho sakti hain. Explicit ISO timestamps with offset ya calendar-only parser use karo.

**Example se samjho:** Ambiguous date string environments mein alag parse ho sakti hai. ISO-style format aur explicit offset/timezone intent specify karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q266

**What is the difference between getFullYear and getUTCFullYear?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They extract year using local and UTC time respectively. The same instant may fall in different calendar years in different zones.

**Why it matters / practical detail:** Near midnight in a local zone, the UTC date may belong to a different day or year. Choose getters according to whether the business rule is local calendar or UTC-based reporting.

**Runnable illustration — UTC calendar rollover**

```js
const d = new Date('2026-12-31T23:30:00-02:00');
return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()];
```

**Expected JSON:**

```json
[2027,0,1]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o071)

**Hinglish:** getFullYear local timezone ka year return karta hai; getUTCFullYear UTC interpretation. Midnight boundary ke aas-paas results differ ho sakte hain.

**Example se samjho:** Local midnight aur UTC day/year boundary alag ho sakti hai. Report ka business context local hai ya UTC, uske hisab se getter choose karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q267

**Why is adding 24 hours not always adding a calendar day?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Daylight-saving transitions can make a local day 23 or 25 hours. Choose instant duration versus calendar arithmetic deliberately, ideally using explicit zone-aware APIs.

**Why it matters / practical detail:** A local calendar day can span 23 or 25 hours across daylight-saving transitions. Add calendar days using time-zone-aware operations rather than fixed milliseconds when scheduling recurring local events.

**Hinglish:** DST transition par local calendar day 23 ya 25 hours ho sakta hai. Date-time API mein calendar addition aur fixed duration addition separate rakho.

**Example se samjho:** DST transition par local day 24 hours ka hona guaranteed nahi. Calendar appointment shift karna hai toh time-zone-aware day addition use karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q268

**How do you detect an invalid Date?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Test Number.isNaN(date.getTime()) after verifying it is an appropriate Date. Invalid date formatting methods may throw or return special strings.

**Why it matters / practical detail:** An invalid Date remains an object and passes instanceof Date, but its numeric time value is NaN. Validate that time before formatting or doing date arithmetic.

**Runnable illustration — Invalid Date detection**

```js
return Number.isNaN(new Date('not-a-date').getTime());
```

**Expected JSON:**

```json
true
```

[Trace and bilingual reasoning](../output-prediction/README.md#o072)

**Hinglish:** Invalid Date object bhi object hai, so instance check enough nahi. Number.isNaN(date.getTime()) use karke invalid timestamp detect karo.

**Example se samjho:** Invalid Date object instanceof check pass kar sakta hai, par getTime NaN deta hai. Formatting/calculation se pehle validity check karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q269

**What is Temporal intended to improve?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It separates plain calendar dates, instant values, timezone-aware times and durations. Check current standard and runtime support; use a tested polyfill where needed.

**Why it matters / practical detail:** Temporal separates plain calendar values, instants and zoned times, reducing ambiguity caused by Date's mixed interfaces. Runtime support should still be verified before using it in browser-facing code.

**Hinglish:** Temporal instant, calendar date, duration aur zoned date-time ko alag types se model karta hai. Date ki timezone ambiguity kam hoti hai; support check karo.

**Example se samjho:** Temporal plain date, instant aur zoned time ko distinct representations deta hai. Deploy karne se pehle target engine feature support check karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q270

**What does Intl.DateTimeFormat control?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Locale-sensitive date/time rendering, including time zone and display fields. It formats a supplied date rather than changing the instant.

**Why it matters / practical detail:** DateTimeFormat controls locale, calendar, time-zone and displayed parts, allowing presentation without changing the underlying instant. Reuse formatters when formatting many rows.

**Hinglish:** Intl.DateTimeFormat locale, calendar, timezone aur requested date/time fields ke according display format create karta hai.

**Example se samjho:** Formatter display locale/timezone choose karta hai, actual stored instant change nahi. Large table mein formatter reuse karna useful hai.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q271

**How should a currency amount be formatted for display?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Use Intl.NumberFormat with the applicable locale, currency and style. Formatting doesn't change how the underlying quantity should be calculated.

**Why it matters / practical detail:** NumberFormat can display the same amount with locale-specific separators and currency symbols, but formatting does not perform currency exchange or exact financial arithmetic.

**Hinglish:** Currency code, locale aur amount ke saath Intl.NumberFormat currency style use karo. Storage precision aur display rounding ko separate rakho.

**Example se samjho:** Intl.NumberFormat currency symbol/separators display karta hai, conversion rate ya financial precision calculate nahi. Actual amount separate handle karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q272

**What does Intl.PluralRules provide?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Locale-specific plural category selection, such as one, few or other. It does not supply the translated phrase itself.

**Why it matters / practical detail:** Plural categories differ across languages and may include more than singular and plural. Use PluralRules to select the appropriate localized message form rather than hard-coding count equals one.

**Hinglish:** Intl.PluralRules numeric value ke locale-specific plural category return karta hai; translated sentence template select karne mein utility hai.

**Example se samjho:** Languages mein plural categories alag ho sakti hain. count===1 se sab localization solve nahi hoti, Intl.PluralRules use karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q273

**How does Intl.RelativeTimeFormat help localization?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It formats values like elapsed days or hours relative to a reference in the chosen locale. Supply the numeric difference and unit rather than building English grammar.

**Why it matters / practical detail:** RelativeTimeFormat handles expressions such as yesterday or in three days according to locale options. The application still calculates the signed amount and unit from appropriate date arithmetic.

**Hinglish:** RelativeTimeFormat localized phrasing deta hai jaise 'yesterday' ya 'in 3 days'. Caller time difference aur desired unit calculate karta hai.

**Example se samjho:** RelativeTimeFormat localized phrase banata hai, time difference khud correctly calculate karna padta hai. Signed amount aur unit sahi do.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q274

**Why won't JSON.stringify preserve BigInt by default?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The JSON serialization algorithm throws for BigInt unless customized conversion handles it. Agree on a string-based representation or another protocol with consumers.

**Why it matters / practical detail:** JSON has no built-in representation for BigInt values, so the default serializer throws. Use a documented string encoding when round-tripping exact large integers between systems.

**Hinglish:** JSON mein BigInt type standard nahi, default JSON.stringify throws. Explicit conversion to decimal string ya supported raw JSON plus agreed schema use karo.

**Example se samjho:** JSON default BigInt serialize nahi karta. Exact large integer exchange ke liye agreed string encoding use karo aur parse contract document karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q275

**How does JSON.stringify treat undefined values?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Undefined properties in objects are omitted and undefined array entries become null under ordinary serialization. A top-level undefined yields undefined rather than a JSON string.

**Why it matters / practical detail:** Undefined values in objects are omitted, while undefined array positions serialize as null to preserve the positional structure. Decide whether omission and explicit null are semantically distinct for your API.

**Runnable illustration — JSON omission and array nulls**

```js
return [
  JSON.stringify({ a: undefined, b: NaN, c: 5 }),
  JSON.stringify([undefined, NaN, 5]),
];
```

**Expected JSON:**

```json
["{\"b\":null,\"c\":5}","[null,null,5]"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o067)

**Hinglish:** Object mein undefined property omit hoti hai; array mein undefined null ban jata hai; standalone undefined ka stringify undefined return kar sakta hai.

**Example se samjho:** Object undefined field omit hoti hai, array position null ban sakti hai. API mein omitted aur null ke meaning alag hon toh consciously handle karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q276

**What is a JSON replacer function?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It lets the serializer transform or omit values as the traversal proceeds. Use it deliberately for supported data representations and never assume it makes all object graphs safe.

**Why it matters / practical detail:** A replacer can remove private fields or transform unsupported values before JSON serialization. It must follow a deliberate schema rather than silently discarding important information.

**Runnable illustration — JSON replacer omit key**

```js
return JSON.stringify({ id: 7, token: 'demo', active: true }, (key, v) =>
  key === 'token' ? undefined : v
);
```

**Expected JSON:**

```json
"{\"id\":7,\"active\":true}"
```

[Trace and bilingual reasoning](../output-prediction/README.md#o068)

**Hinglish:** Replacer stringify ke dauran key/value transform ya omit karne deta hai. Root key empty string hoti hai; output valid JSON representable values hona chahiye.

**Example se samjho:** Replacer private fields omit ya unsupported values transform kar sakta hai. Important data accidentally omit na ho, schema policy clear rakho.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q277

**What is a JSON.parse reviver?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It transforms parsed values in a bottom-up traversal. Returning undefined deletes the property or possibly the top-level result.

**Why it matters / practical detail:** A reviver processes parsed properties and can revive explicitly tagged values, such as encoded dates. Do not infer types from every string because ordinary values may look similar.

**Runnable illustration — JSON reviver removes field**

```js
return JSON.parse('{"x":2,"y":4}', (k, v) => (k === 'x' ? undefined : v));
```

**Expected JSON:**

```json
{"y":4}
```

[Trace and bilingual reasoning](../output-prediction/README.md#o069)

**Hinglish:** Reviver parsed JSON values ko bottom-up transform karta hai. undefined return property delete kar sakta hai; use schema-based restoration mein carefully karo.

**Example se samjho:** Reviver tagged date ya custom encoded types restore kar sakta hai. Har date-jaisi string ko automatically convert mat karo, explicit convention better hai.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q278

**Why should you validate JSON.parse output?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Parsing only verifies JSON syntax. It provides no domain schema, type guarantees, trustworthy keys or business rules; validate before using external content.

**Why it matters / practical detail:** JSON.parse validates syntax, not whether required fields, types or limits satisfy a business contract. Apply schema validation before using parsed input in sensitive operations.

**Hinglish:** JSON.parse valid syntax check karta hai, application schema nahi. Fields, types, lengths aur allowed keys validate karke hi downstream logic use karo.

**Example se samjho:** JSON parse valid syntax confirm karta hai, business schema nahi. Required fields/types/size validate karke hi downstream operation mein use karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)

---

## Q279

**What happens to cyclic object graphs in JSON.stringify?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Ordinary serialization throws for cycles. Use domain-specific references or structured cloning for compatible in-memory graphs, not ad hoc cycle stripping without documenting the information loss.

**Why it matters / practical detail:** JSON represents a tree rather than arbitrary cyclic references, so serializing an object referring to itself throws. Choose an explicit reference encoding or a supported structured cloning operation.

**Runnable illustration — JSON circular throw**

```js
const obj = {};
obj.self = obj;
let n;
try {
  JSON.stringify(obj);
} catch (e) {
  n = e.name;
}
return n;
```

**Expected JSON:**

```json
"TypeError"
```

[Trace and bilingual reasoning](../output-prediction/README.md#o124)

**Hinglish:** JSON.stringify cyclic reference graph par TypeError throw karta hai, kyunki JSON tree representation mein reference cycles express nahi hote.

**Example se samjho:** JSON cyclic reference preserve nahi karta, self-reference throw karega. Reference encoding scheme ya supported structured clone choose karo.

</details>

[Back to chapter](#date-intl-json) · [All topics](../README.md#interview-theory)
