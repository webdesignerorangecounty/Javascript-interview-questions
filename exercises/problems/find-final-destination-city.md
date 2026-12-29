# Find Final Destination City

**Level:** Beginner · **Topics:** Graphs, Hashing

## Task

Given `[from, to]` path pairs with no loops, return destination city with no outgoing path. Implement `destCity(paths)` and export `{ destCity }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
destCity([['London','New York'],['New York','Lima'],['Lima','Sao Paulo']]);
```
Expected output:

```text
"Sao Paulo"
```

## Start

1. Open [starter code](../starter/find-final-destination-city.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-final-destination-city starter` from the repository root.
4. Review the [sample solution](../solution/find-final-destination-city.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return destCity([['London','New York'],['New York','Lima'],['Lima','Sao Paulo']]);
  ```

  Expected: `"Sao Paulo"`

- **Alternate test case**

  ```js
  return destCity([['B','C'],['D','B'],['C','A']]);
  ```

  Expected: `"A"`

- **Edge/boundary case**

  ```js
  return destCity([['A','Z']]);
  ```

  Expected: `"Z"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
