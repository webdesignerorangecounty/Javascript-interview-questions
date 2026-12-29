# Contributing to Mohit Decodes

Corrections, original explanations, useful diagrams, new distinct questions and additional boundary tests are welcome. New contributors can start with the [good first issues](https://github.com/mohitdjcet/Javascript-interview-questions/labels/good%20first%20issue).

## 1. Find a meaningful improvement

- Search the [question index](README.md#question-index) before proposing a topic. Avoid cosmetic duplicates and changing only numeric inputs.
- For an existing item, cite the exact Q, O or C identifier (for example, Q077 or C468) and link to the affected question; include a minimal reproducer if applicable.
- For a new item, state the unique learning goal and why it is not already covered. Discuss large additions first.

## 2. Work in the source files

Markdown is generated. Update the source rather than manually editing generated READMEs.

| Content | Source |
|---|---|
| Theory question/English answer | `content/core.tsv` |
| Theory Hinglish answer | `content/bilingual/theory.tsv` |
| Detailed original theory examples and output reasoning (English and Hinglish) | `content/deep-dive/theory.tsv`, `content/deep-dive/outputs.tsv` |
| Output case, code, expected JSON and English reasoning | `content/outputs.txt` |
| Output Hinglish explanation | `content/bilingual/outputs.tsv` |
| Coding prompt, starter/solution, fixtures | `exercises/catalog.json` |
| Coding English and Hinglish explanation | `content/bilingual/coding.tsv` |
| Theory's runnable illustration mapping | `scripts/sample-ids.mjs` |

Preserve existing ID order. For a genuinely new theory or output item, append the matching bilingual row using the next numeric ID; never renumber existing items. Theory fields use the pipe delimiter; output fields use `~!~`. The output case function-body field is a JSON-encoded string so it can contain multiline JavaScript with preserved indentation. Avoid introducing delimiters into field text. Format JavaScript readably with 2-space indentation (Prettier 3.8.x, Babel parser, 84-column target); do not minify examples to fit the README.

The student-facing order is **English question → complete English answer → relevant actual code/example, output or diagram → separate Roman-script Hinglish explanation**. Theory without a meaningful runnable example does not need one. Use friendly, precise Hinglish, explain why the code works, and do not merely repeat the English with a few Hindi words. Cite official documentation/specifications in the PR. For browser behavior, state the browser version rather than extrapolating from Node.

The root README has a size budget. Keep source code in the canonical generated section READMEs; the generator selects which complete coding solutions also fit in the root. Do not omit answers or shorten examples solely to fit the root. A change that increases size may require adjusting the selection budget.

## 3. Validate and submit

Use Node.js 24 or 26; no npm dependencies are required.

```sh
npm run qa
# For a specific coding task:
node scripts/check.mjs check-if-undirected-graph-is-bipartite
```

- Add meaningful expected-value fixtures for changed solutions; only claim coverage you tested.
- Confirm regenerated Markdown, full code and question IDs match. Commit source changes **and** all regenerated files.
- Report commands, runtime versions and test results in your PR. If a platform/API is unavailable, say so.
- For new coding exercises, specify the contract, starter export, solution, relevant constraints and independently calculated test cases, and seek editorial review before modifying the curated snapshot.

Contribute your own explanations and implementations, or material with documented permission compatible with the scoped repository licenses. Do not copy another repository, paid resources, private student data, tokens, employer question claims or copyrighted content. Be respectful and keep discussion focused on the technical content.
