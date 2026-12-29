# Mask Email Privacy Utility

**Level:** Beginner · **Topics:** Strings, Security

## Task

Mask email usernames while keeping first/last character and domain visible. Implement `maskEmail(email)` and export `{ maskEmail }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
maskEmail('mohit@gmail.com');
```
Expected output:

```text
"m***t@gmail.com"
```

## Start

1. Open [starter code](../starter/mask-email-privacy-utility.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs mask-email-privacy-utility starter` from the repository root.
4. Review the [sample solution](../solution/mask-email-privacy-utility.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return maskEmail('mohit@gmail.com');
  ```

  Expected: `"m***t@gmail.com"`

- **Handles alternate/edge case**

  ```js
  return maskEmail('ab@x.io');
  ```

  Expected: `"a*@x.io"`

- **Handles minimal/empty case**

  ```js
  return maskEmail('alex@site.in');
  ```

  Expected: `"a**x@site.in"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
