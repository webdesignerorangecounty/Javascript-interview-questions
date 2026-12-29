# Asteroid Collision Simulation

**Level:** Intermediate · **Topics:** Stacks, Arrays

## Task

Simulate positive (right) and negative (left) asteroids colliding by magnitude. Implement `asteroidCollision(asts)` and export `{ asteroidCollision }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/asteroid-collision-simulation.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs asteroid-collision-simulation starter` from the repository root.
4. Review the [sample solution](../solution/asteroid-collision-simulation.cjs) and compare approaches.

## Solution explained

**English:** Use a stack; only positive previous asteroid and negative current asteroid can collide, cancel smaller magnitudes.

## Example

```js
asteroidCollision([5, 10, -5]);
```

Expected output:

```text
[5,10]
```

## Full sample solution

```js
function asteroidCollision(asts) {
  const st = [];
  for (const a of asts) {
    let alive = true;
    while (alive && a < 0 && st.length && st[st.length - 1] > 0) {
      if (st[st.length - 1] < -a) st.pop();
      else if (st[st.length - 1] === -a) {
        st.pop();
        alive = false;
      } else alive = false;
    }
    if (alive) st.push(a);
  }
  return st;
}

module.exports = { asteroidCollision };
```

## Fixture contract

- **Standard example case**

  ```js
  return asteroidCollision([5, 10, -5]);
  ```

  Expected: `[5,10]`

- **Alternate test case**

  ```js
  return asteroidCollision([8, -8]);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return asteroidCollision([10, 2, -5]);
  ```

  Expected: `[10]`

**Hinglish:** Right-moving positive aur incoming left-moving negative face-to-face collide. Smaller destroy, equal dono, surviving stack answer.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
