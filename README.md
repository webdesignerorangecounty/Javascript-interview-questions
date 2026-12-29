# JavaScript Interview Questions & Coding Practice — 2027 Edition

<p align="center">
  <strong>Mohit Decodes · Free Coding for All</strong><br>
  Beginner to Advanced · JavaScript · Browser APIs · Async · DSA
</p>

**1,019 interview preparation items**: 424 original theory answers + 125 executable output-prediction questions + 470 selected, tested coding exercises. No repeated numeric variants counted as separate questions by the exercise importer.

Use this repository as a searchable reference and a practical study companion. These are educational interview-style questions, not verified questions from any specific employer.

## Learning resources

- [Theory — 424 questions](#interview-theory)
- [Output prediction — 125 exercises](output-prediction/README.md)
- [Coding — 470 challenges](exercises/README.md)
- [30-day interview plan](STUDY-PLAN.md)
- [Coverage, provenance and limitations](SOURCES.md)
- [Contribution guidelines](CONTRIBUTING.md)

## Interview theory

All answers are hidden in expandable sections; try answering first. Use GitHub's file search or Ctrl/Cmd+F on a chapter. Level is a study suggestion, not a formal assessment.

| Chapter | Questions |
|---|---:|
| [Language Fundamentals](questions/01-language-fundamentals.md) | 30 |
| [Type Conversion](questions/02-type-conversion.md) | 18 |
| [Functions Closures](questions/03-functions-closures.md) | 27 |
| [Objects Prototypes](questions/04-objects-prototypes.md) | 25 |
| [Classes Inheritance](questions/05-classes-inheritance.md) | 15 |
| [Arrays Collections](questions/06-arrays-collections.md) | 35 |
| [Numbers Bigint Math](questions/07-numbers-bigint-math.md) | 16 |
| [Strings Unicode RegExp](questions/08-strings-unicode-regexp.md) | 22 |
| [Promises Async](questions/09-promises-async.md) | 25 |
| [Event Loop Concurrency](questions/10-event-loop-concurrency.md) | 18 |
| [Modules Build Tooling](questions/11-modules-build-tooling.md) | 18 |
| [Iterators Generators](questions/12-iterators-generators.md) | 14 |
| [Date Intl Json](questions/13-date-intl-json.md) | 16 |
| [DOM Events](questions/14-dom-events.md) | 29 |
| [Network Browser Storage](questions/15-network-browser-storage.md) | 26 |
| [Security](questions/16-security.md) | 20 |
| [Performance Memory](questions/17-performance-memory.md) | 18 |
| [Testing Debugging](questions/18-testing-debugging.md) | 19 |
| [System Design Practices](questions/19-system-design-practices.md) | 20 |
| [Modern Ecmascript](questions/20-modern-ecmascript.md) | 13 |

Theory + output difficulty: 65 beginner, 389 intermediate, 95 advanced. Coding tasks have their own source difficulty labels and executable fixtures.

## What is current in this edition?

The annual standard checked on **29 December 2026** is [ECMAScript 2026 / ECMA-262 17th edition](https://ecma-international.org/publications-and-standards/standards/ecma-262/), published June 2026. [TC39's rolling draft](https://tc39.es/ecma262/) is a different, evolving document currently labeled ECMAScript 2027. A standard's publication does not imply universal runtime support. New methods and syntax are discussed with support caveats. See [official specification archive](https://tc39.es/ecma262/2026/) and [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide).

## Run and test locally

Use Node.js 26 (locally verified v26.13.0); no external npm dependencies. CI is configured to also assess Node 24 compatibility on push.

```bash
git clone https://github.com/mohitdjcet/Javascript-interview-questions.git
cd Javascript-interview-questions
npm test
```

- The QA command checks uniqueness of IDs/questions, the authored output expectations and each selected coding solution against its fixture cases.
- Try a coding problem by editing its starter file; use the individual command documented on that problem.
- `npm run build` regenerates the Markdown from source content.
- Educational exercises have limited stated contracts; passing fixtures is not proof of exhaustive correctness or production security.

## Learn with Mohit

- [Mohit Decodes website](https://mohitdecodes.in/)
- [Free Practice Lab](https://practice.mohitdecodes.in/)
- [YouTube tutorials](https://www.youtube.com/@mohitdecodes)
- [Report a content correction](https://github.com/mohitdjcet/Javascript-interview-questions/issues/new)

## Licensing and attribution

See [LICENSE.md](LICENSE.md) and [SOURCES.md](SOURCES.md). Original educational explanations are offered under CC BY 4.0 and original authored example/tooling code under MIT. Adapted Practice Lab items are separately marked. No text, code or media from the benchmark README is reproduced.

Made for learners preparing for real development interviews. If you find a factual error, open a reproducible issue with an official reference and runtime version.
