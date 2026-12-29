# Count Occurrences (countBy)

**Level:** Beginner · **Topics:** Arrays, Objects

## Task

Count frequencies grouped by property or callback. Implement `countBy(arr, by)` and export `{ countBy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Returns a null-prototype dictionary.

## Example

```js
countBy(['js','react','js'], (x)=>x);
```
Expected output:

```text
{"js":2,"react":1}
```

## Start

1. Open [starter code](../starter/count-occurrences-countby.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-occurrences-countby starter` from the repository root.
4. Review the [sample solution](../solution/count-occurrences-countby.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return countBy(['js','react','js'], (x)=>x);
  ```

  Expected: `{"js":2,"react":1}`

- **Handles alternate/edge case**

  ```js
  return countBy([6.1, 4.2, 6.3], Math.floor);
  ```

  Expected: `{"4":1,"6":2}`

- **Handles minimal/empty case**

  ```js
  return countBy([], (x)=>x);
  ```

  Expected: `{}`

- **Additional boundary regression**

  ```js
  const result=countBy(['constructor','__proto__','constructor'],x=>x); return [result.constructor,result.__proto__];
  ```

  Expected: `[2,1]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
