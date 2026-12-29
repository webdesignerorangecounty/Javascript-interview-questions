# Classic FizzBuzz Sequence

**Level:** Beginner · **Topics:** Strings, Math

## Task

Return array from `1..n` replacing multiples of 3 (`Fizz`), 5 (`Buzz`), 15 (`FizzBuzz`). Implement `fizzBuzz(n)` and export `{ fizzBuzz }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
fizzBuzz(5);
```
Expected output:

```text
["1","2","Fizz","4","Buzz"]
```

## Start

1. Open [starter code](../starter/classic-fizzbuzz-sequence.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs classic-fizzbuzz-sequence starter` from the repository root.
4. Review the [sample solution](../solution/classic-fizzbuzz-sequence.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return fizzBuzz(5);
  ```

  Expected: `["1","2","Fizz","4","Buzz"]`

- **Alternate test case**

  ```js
  return fizzBuzz(3);
  ```

  Expected: `["1","2","Fizz"]`

- **Edge/boundary case**

  ```js
  return fizzBuzz(15)[14];
  ```

  Expected: `"FizzBuzz"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
