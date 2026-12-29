# Jump Game Reachability

**Level:** Intermediate · **Topics:** Greedy, Arrays

## Task

Determine if you can reach the last index from index 0. Implement `canJump(nums)` and export `{ canJump }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/jump-game-reachability.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs jump-game-reachability starter` from the repository root.
4. Review the [sample solution](../solution/jump-game-reachability.cjs) and compare approaches.

## Solution explained

**English:** Maintain farthest reachable index; fail if a position exceeds it.

## Example

```js
canJump([2, 3, 1, 1, 4]);
```

Expected output:

```text
true
```

## Full sample solution

```js
function canJump(nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}

module.exports = { canJump };
```

## Fixture contract

- **Standard example case**

  ```js
  return canJump([2, 3, 1, 1, 4]);
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return canJump([3, 2, 1, 0, 4]);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return canJump([0]);
  ```

  Expected: `true`

**Hinglish:** Har reachable i se i+nums[i] max update karo. i reach se aage hua toh gap cross nahi kar sakte.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
