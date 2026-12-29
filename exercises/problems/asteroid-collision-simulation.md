# Asteroid Collision Simulation

**Level:** Intermediate · **Topics:** Stacks, Arrays

## Task

Simulate positive (right) and negative (left) asteroids colliding by magnitude. Implement `asteroidCollision(asts)` and export `{ asteroidCollision }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
asteroidCollision([5,10,-5]);
```
Expected output:

```text
[5,10]
```

## Start

1. Open [starter code](../starter/asteroid-collision-simulation.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs asteroid-collision-simulation starter` from the repository root.
4. Review the [sample solution](../solution/asteroid-collision-simulation.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return asteroidCollision([5,10,-5]);
  ```

  Expected: `[5,10]`

- **Alternate test case**

  ```js
  return asteroidCollision([8,-8]);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return asteroidCollision([10,2,-5]);
  ```

  Expected: `[10]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
