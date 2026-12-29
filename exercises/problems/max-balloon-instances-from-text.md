# Max 'balloon' Instances From Text

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Count max times word `'balloon'` can be formed using letters of `text`. Implement `maxNumberOfBalloons(text)` and export `{ maxNumberOfBalloons }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/max-balloon-instances-from-text.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-balloon-instances-from-text starter` from the repository root.
4. Review the [sample solution](../solution/max-balloon-instances-from-text.cjs) and compare approaches.

## Solution explained

**English:** Count text letters and calculate minimum available quotient for required balloon character counts.

## Example

```js
[maxNumberOfBalloons('nlaebolko'), maxNumberOfBalloons('loonbalxballpoon')];
```

Expected output:

```text
[1,2]
```

## Full sample solution

```js
function maxNumberOfBalloons(text) {
  const c = {};
  for (const ch of text) c[ch] = (c[ch] || 0) + 1;
  return Math.min(
    c.b || 0,
    c.a || 0,
    Math.floor((c.l || 0) / 2),
    Math.floor((c.o || 0) / 2),
    c.n || 0
  );
}

module.exports = { maxNumberOfBalloons };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    maxNumberOfBalloons('nlaebolko'),
    maxNumberOfBalloons('loonbalxballpoon'),
  ];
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

**Hinglish:** b,a,n single; l,o double required. Frequencies se min(b,a,n,floor(l/2),floor(o/2)) word count.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
