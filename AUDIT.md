# Second-pass review · 29 December 2026

## Coverage compared with established resources

| Reference (public repository) | Public scope | What this repo does |
|---|---|---|
| [Sudheer J — JavaScript interview questions](https://github.com/sudheerj/javascript-interview-questions) | Advertises 1,000 questions and includes coding exercises | Topic-organized theory, independent answers, runnable output traces and separate implementation tasks |
| [Lydia Hallie — JavaScript questions](https://github.com/lydiahallie/javascript-questions) | 155 numbered questions, with explanations; repository notes original 2019-era syntax | 125 independently authored output cases with executable expected results; modern API discussion is separate |
| [Front End Interview Handbook — JavaScript](https://github.com/yangshun/front-end-interview-handbook/blob/main/website/contents/javascript-questions.md) | 50+ JavaScript quiz/coding topics with explanatory answers | Browser event flow, host APIs, architecture, testing, performance and security scenarios |
| [H5BP Front-end Developer Interview Questions](https://github.com/h5bp/Front-end-Developer-Interview-Questions/blob/main/src/questions/javascript-questions.md) | Broad open-ended JavaScript prompts | Answers, practical follow-ups and runnable fixtures |

This mixed-format collection now has 448 theory questions, 125 output predictions and 470 coding tasks, totaling 1,043. It is not a claim of 1,043 distinct theory questions, comprehensive parity with every other list, or an interview outcome guarantee. External repositories were consulted for scope only; their expression and solution code were not copied.

## Standard and runtime compatibility

The latest published annual language specification is [ECMAScript 2026 (17th edition)](https://ecma-international.org/publications-and-standards/standards/ecma-262/). The [rolling draft](https://tc39.es/ecma262/) is labeled 2027 and is not an annual published edition. The latest supported Node LTS branch at the audit is 26 (official latest patch 26.15.1); Node 24 is also LTS and Node 27 is alpha, per [the release table](https://nodejs.org/en/about/previous-releases).

Feature availability differs by engine and patch, and publication in ECMA-262 does not mean a feature is available in each runtime. Run the actual feature probes locally:

```bash
npm run test:modern
```

| Probe | Node 24.15.0 | Node 26.13.0 |
|---|---|---|
| Math.sumPrecise | unavailable | unavailable |
| Iterator.concat | unavailable | passed |
| Error.isError | passed | passed |
| Map.getOrInsert / getOrInsertComputed | unavailable | passed |
| WeakMap.getOrInsertComputed | unavailable | passed |
| JSON.parse reviver source | passed | passed |
| JSON.rawJSON | passed | passed |
| Float16Array / Math.f16round | passed | passed |
| RegExp inline modifiers | passed | passed |
| Temporal.PlainDate | unavailable | passed |
| Array.fromAsync | passed | passed |
| Uint8Array hex + base64 helpers | unavailable | passed |

In browsers, [MDN Math.sumPrecise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sumPrecise) and [Map.getOrInsertComputed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsertComputed) describe these as Baseline 2026, [JSON.rawJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/rawJSON) as Baseline 2025, and [Temporal.Now](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Now) as limited availability. Those are published compatibility indications rather than locally executed browser results. Browser-specific questions are reasoning exercises; no full browser or OS/device matrix is claimed.

## Implementation review

18 coding tasks received additional independent edge-case regressions: prototype-like dictionary keys, cyclic cloning, sparse arrays, initial array-length snapshot, callbacks mutating the current value, empty reductions without an initial value, full key property creation, safe-integer bitwise checks, unreachable jumps, zero concurrency, malformed CSV and cookie encoding, larger byte units, prerelease version precedence and sparse/cyclic deep comparisons. Sample contracts explicitly distinguish educational scope from standardized/native behavior.

All 470 coding tasks (1,428 fixture assertions) and 125 output cases pass on Node 24.15.0 and 26.13.0. The compatibility checks pass 6 supported probes on Node 24 and 12 on Node 26; missing features are explicitly reported, not treated as either passing or failing supported methods. These are finite tests; they cannot establish correctness for all possible inputs, every runtime, or production use. The README generator structurally verifies that each visible answer has a unique navigation anchor and stays under its conservative 500 KiB source limit.
