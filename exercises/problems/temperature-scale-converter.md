# Temperature Scale Converter

**Level:** Beginner · **Topics:** Math

## Task

Implement `cToF(c)` and export `{ cToF }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/temperature-scale-converter.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs temperature-scale-converter starter` from the repository root.
4. Review the [sample solution](../solution/temperature-scale-converter.cjs) and compare approaches.

## Solution explained

**English:** Convert Celsius to Fahrenheit using c*9/5+32, rounded to two decimal places.

## Example

```js
[cToF(0), cToF(100)];
```

Expected output:

```text
[32,212]
```

## Full sample solution

```js
function cToF(c) {
  return Number(((c * 9) / 5 + 32).toFixed(2));
}

module.exports = { cToF };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [cToF(0), cToF(100)];
  ```

  Expected: `[32,212]`

- **Handles alternate/edge case**

  ```js
  return cToF(-40);
  ```

  Expected: `-40`

- **Handles minimal/empty case**

  ```js
  return cToF(37);
  ```

  Expected: `98.6`

**Hinglish:** Celsius ko 9/5 se multiply aur 32 add karo. Result ko two decimal round karke Number return.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
