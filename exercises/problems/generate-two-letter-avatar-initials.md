# Generate Two-Letter Avatar Initials

**Level:** Beginner · **Topics:** Strings

## Task

Implement `getInitials(name)` and export `{ getInitials }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
[getInitials('Mohit Kumar'), getInitials('Mohit'), getInitials('')];
```
Expected output:

```text
["MK","MO",""]
```

## Start

1. Open [starter code](../starter/generate-two-letter-avatar-initials.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs generate-two-letter-avatar-initials starter` from the repository root.
4. Review the [sample solution](../solution/generate-two-letter-avatar-initials.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return [getInitials('Mohit Kumar'), getInitials('Mohit'), getInitials('')];
  ```

  Expected: `["MK","MO",""]`

- **Handles alternate/edge case**

  ```js
  return getInitials('  Aarav   Dev  Sharma ');
  ```

  Expected: `"AS"`

- **Handles minimal/empty case**

  ```js
  return getInitials('a');
  ```

  Expected: `"A"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
