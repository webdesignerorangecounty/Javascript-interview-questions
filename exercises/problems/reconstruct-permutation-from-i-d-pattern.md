# Reconstruct Permutation From I/D Pattern

**Level:** Intermediate · **Topics:** Greedy, Two Pointers

## Task

Given `I` (increase) and `D` (decrease) pattern of length `n`, return valid `0..n` permutation. Implement `diStringMatch(s)` and export `{ diStringMatch }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/reconstruct-permutation-from-i-d-pattern.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reconstruct-permutation-from-i-d-pattern starter` from the repository root.
4. Review the [sample solution](../solution/reconstruct-permutation-from-i-d-pattern.cjs) and compare approaches.

## Solution explained

**English:** Consume smallest available value for I and largest for D; append the remaining number.

## Example

```js
diStringMatch('IDID');
```

Expected output:

```text
[0,4,1,3,2]
```

## Full sample solution

```js
function diStringMatch(s) {
  let l = 0,
    r = s.length,
    out = [];
  for (const c of s) out.push(c === 'I' ? l++ : r--);
  out.push(l);
  return out;
}

module.exports = { diStringMatch };
```

## Fixture contract

- **Standard example case**

  ```js
  return diStringMatch('IDID');
  ```

  Expected: `[0,4,1,3,2]`

- **Alternate test case**

  ```js
  return diStringMatch('III');
  ```

  Expected: `[0,1,2,3]`

- **Edge/boundary case**

  ```js
  return diStringMatch('DDI');
  ```

  Expected: `[3,2,0,1]`

**Hinglish:** Low=0, high=s.length. 'I' par low++, 'D' par high--. End final unused value append.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
