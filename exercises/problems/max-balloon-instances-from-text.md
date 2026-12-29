# Max 'balloon' Instances From Text

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Count max times word `'balloon'` can be formed using letters of `text`. Implement `maxNumberOfBalloons(text)` and export `{ maxNumberOfBalloons }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[maxNumberOfBalloons('nlaebolko'), maxNumberOfBalloons('loonbalxballpoon')];
```
Expected output:

```text
[1,2]
```

## Start

1. Open [starter code](../starter/max-balloon-instances-from-text.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-balloon-instances-from-text starter` from the repository root.
4. Review the [sample solution](../solution/max-balloon-instances-from-text.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [maxNumberOfBalloons('nlaebolko'), maxNumberOfBalloons('loonbalxballpoon')];
  ```

  Expected: `[1,2]`

- **Alternate test case**

  ```js
  return maxNumberOfBalloons('leetcode');
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maxNumberOfBalloons('');
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
