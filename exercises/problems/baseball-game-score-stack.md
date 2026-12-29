# Baseball Game Score Stack

**Level:** Beginner · **Topics:** Stacks

## Task

Simulate score ops (`+` sum prev two, `D` double prev, `C` invalidate prev, number add). Implement `calPoints(ops)` and export `{ calPoints }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/baseball-game-score-stack.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs baseball-game-score-stack starter` from the repository root.
4. Review the [sample solution](../solution/baseball-game-score-stack.cjs) and compare approaches.

## Solution explained

**English:** Simulate score operations: numeric push, plus last two sum, double last, cancel last; sum stack.

## Example

```js
calPoints(['5', '2', 'C', 'D', '+']);
```

Expected output:

```text
30
```

## Full sample solution

```js
function calPoints(ops) {
  const st = [];
  for (const o of ops) {
    if (o === '+') st.push(st[st.length - 1] + st[st.length - 2]);
    else if (o === 'D') st.push(st[st.length - 1] * 2);
    else if (o === 'C') st.pop();
    else st.push(Number(o));
  }
  return st.reduce((a, b) => a + b, 0);
}

module.exports = { calPoints };
```

## Fixture contract

- **Standard example case**

  ```js
  return calPoints(['5', '2', 'C', 'D', '+']);
  ```

  Expected: `30`

- **Alternate test case**

  ```js
  return calPoints(['5', '-2', '4', 'C', 'D', '9', '+', '+']);
  ```

  Expected: `27`

- **Edge/boundary case**

  ```js
  return calPoints(['1']);
  ```

  Expected: `1`

**Hinglish:** Baseball record history stack use karo. C pop, D top double, '+' last two add, final valid scores sum.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
