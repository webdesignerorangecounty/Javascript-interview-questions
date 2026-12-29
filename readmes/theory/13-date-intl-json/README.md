# Date Intl Json

[All questions](../../../README.md#question-index) · [Original detailed chapter](../../../questions/13-date-intl-json.md)

## Questions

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

## Answers

### Q264

**What does a JavaScript Date represent internally?**

Level: Intermediate

**English:** A time value representing milliseconds relative to the Unix epoch, or an invalid value. Local display methods interpret the value using host time-zone rules.

**Illustration:** JSON date conversion

```js
const x = new Date('2027-01-01T00:00:00Z');
return [JSON.stringify(x), typeof JSON.parse(JSON.stringify(x))];
```

**Expected JSON:** ["\"2027-01-01T00:00:00.000Z\"","string"]

**Hinglish:** Date internally UTC epoch se milliseconds timestamp number store karta hai, timezone label nahi. Local getters runtime timezone apply karte hain.

### Q265

**Why can parsing date strings cause cross-environment bugs?**

Level: Intermediate

**English:** Standard date-time forms have specified behavior; nonstandard inputs may be interpreted differently. Explicit timezone offsets and known formats avoid ambiguity.

**Hinglish:** Nonstandard date strings engine/locale dependent parse ho sakti hain. Explicit ISO timestamps with offset ya calendar-only parser use karo.

### Q266

**What is the difference between getFullYear and getUTCFullYear?**

Level: Intermediate

**English:** They extract year using local and UTC time respectively. The same instant may fall in different calendar years in different zones.

**Illustration:** UTC calendar rollover

```js
const d = new Date('2026-12-31T23:30:00-02:00');
return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()];
```

**Expected JSON:** [2027,0,1]

**Hinglish:** getFullYear local timezone ka year return karta hai; getUTCFullYear UTC interpretation. Midnight boundary ke aas-paas results differ ho sakte hain.

### Q267

**Why is adding 24 hours not always adding a calendar day?**

Level: Advanced

**English:** Daylight-saving transitions can make a local day 23 or 25 hours. Choose instant duration versus calendar arithmetic deliberately, ideally using explicit zone-aware APIs.

**Hinglish:** DST transition par local calendar day 23 ya 25 hours ho sakta hai. Date-time API mein calendar addition aur fixed duration addition separate rakho.

### Q268

**How do you detect an invalid Date?**

Level: Intermediate

**English:** Test Number.isNaN(date.getTime()) after verifying it is an appropriate Date. Invalid date formatting methods may throw or return special strings.

**Illustration:** Invalid Date detection

```js
return Number.isNaN(new Date('not-a-date').getTime());
```

**Expected JSON:** true

**Hinglish:** Invalid Date object bhi object hai, so instance check enough nahi. Number.isNaN(date.getTime()) use karke invalid timestamp detect karo.

### Q269

**What is Temporal intended to improve?**

Level: Intermediate

**English:** It separates plain calendar dates, instant values, timezone-aware times and durations. Check current standard and runtime support; use a tested polyfill where needed.

**Hinglish:** Temporal instant, calendar date, duration aur zoned date-time ko alag types se model karta hai. Date ki timezone ambiguity kam hoti hai; support check karo.

### Q270

**What does Intl.DateTimeFormat control?**

Level: Intermediate

**English:** Locale-sensitive date/time rendering, including time zone and display fields. It formats a supplied date rather than changing the instant.

**Hinglish:** Intl.DateTimeFormat locale, calendar, timezone aur requested date/time fields ke according display format create karta hai.

### Q271

**How should a currency amount be formatted for display?**

Level: Intermediate

**English:** Use Intl.NumberFormat with the applicable locale, currency and style. Formatting doesn't change how the underlying quantity should be calculated.

**Hinglish:** Currency code, locale aur amount ke saath Intl.NumberFormat currency style use karo. Storage precision aur display rounding ko separate rakho.

### Q272

**What does Intl.PluralRules provide?**

Level: Intermediate

**English:** Locale-specific plural category selection, such as one, few or other. It does not supply the translated phrase itself.

**Hinglish:** Intl.PluralRules numeric value ke locale-specific plural category return karta hai; translated sentence template select karne mein utility hai.

### Q273

**How does Intl.RelativeTimeFormat help localization?**

Level: Intermediate

**English:** It formats values like elapsed days or hours relative to a reference in the chosen locale. Supply the numeric difference and unit rather than building English grammar.

**Hinglish:** RelativeTimeFormat localized phrasing deta hai jaise 'yesterday' ya 'in 3 days'. Caller time difference aur desired unit calculate karta hai.

### Q274

**Why won't JSON.stringify preserve BigInt by default?**

Level: Intermediate

**English:** The JSON serialization algorithm throws for BigInt unless customized conversion handles it. Agree on a string-based representation or another protocol with consumers.

**Hinglish:** JSON mein BigInt type standard nahi, default JSON.stringify throws. Explicit conversion to decimal string ya supported raw JSON plus agreed schema use karo.

### Q275

**How does JSON.stringify treat undefined values?**

Level: Intermediate

**English:** Undefined properties in objects are omitted and undefined array entries become null under ordinary serialization. A top-level undefined yields undefined rather than a JSON string.

**Illustration:** JSON omission and array nulls

```js
return [
  JSON.stringify({ a: undefined, b: NaN, c: 5 }),
  JSON.stringify([undefined, NaN, 5]),
];
```

**Expected JSON:** ["{\"b\":null,\"c\":5}","[null,null,5]"]

**Hinglish:** Object mein undefined property omit hoti hai; array mein undefined null ban jata hai; standalone undefined ka stringify undefined return kar sakta hai.

### Q276

**What is a JSON replacer function?**

Level: Intermediate

**English:** It lets the serializer transform or omit values as the traversal proceeds. Use it deliberately for supported data representations and never assume it makes all object graphs safe.

**Illustration:** JSON replacer omit key

```js
return JSON.stringify({ id: 7, token: 'demo', active: true }, (key, v) =>
  key === 'token' ? undefined : v
);
```

**Expected JSON:** "{\"id\":7,\"active\":true}"

**Hinglish:** Replacer stringify ke dauran key/value transform ya omit karne deta hai. Root key empty string hoti hai; output valid JSON representable values hona chahiye.

### Q277

**What is a JSON.parse reviver?**

Level: Intermediate

**English:** It transforms parsed values in a bottom-up traversal. Returning undefined deletes the property or possibly the top-level result.

**Illustration:** JSON reviver removes field

```js
return JSON.parse('{"x":2,"y":4}', (k, v) => (k === 'x' ? undefined : v));
```

**Expected JSON:** {"y":4}

**Hinglish:** Reviver parsed JSON values ko bottom-up transform karta hai. undefined return property delete kar sakta hai; use schema-based restoration mein carefully karo.

### Q278

**Why should you validate JSON.parse output?**

Level: Advanced

**English:** Parsing only verifies JSON syntax. It provides no domain schema, type guarantees, trustworthy keys or business rules; validate before using external content.

**Hinglish:** JSON.parse valid syntax check karta hai, application schema nahi. Fields, types, lengths aur allowed keys validate karke hi downstream logic use karo.

### Q279

**What happens to cyclic object graphs in JSON.stringify?**

Level: Advanced

**English:** Ordinary serialization throws for cycles. Use domain-specific references or structured cloning for compatible in-memory graphs, not ad hoc cycle stripping without documenting the information loss.

**Illustration:** JSON circular throw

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

**Expected JSON:** "TypeError"

**Hinglish:** JSON.stringify cyclic reference graph par TypeError throw karta hai, kyunki JSON tree representation mein reference cycles express nahi hote.
