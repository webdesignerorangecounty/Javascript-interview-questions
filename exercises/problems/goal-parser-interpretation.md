# Goal Parser Interpretation

**Level:** Beginner · **Topics:** Strings

## Task

Interpret `G`->`G`, `()`->`o`, `(al)`->`al`. Implement `interpretGoal(cmd)` and export `{ interpretGoal }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/goal-parser-interpretation.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs goal-parser-interpretation starter` from the repository root.
4. Review the [sample solution](../solution/goal-parser-interpretation.cjs) and compare approaches.

## Solution explained

**English:** Replace '()' with o and '(al)' with al, leaving G tokens untouched.

## Example

```js
interpretGoal('G()(al)');
```

Expected output:

```text
"Goal"
```

## Full sample solution

```js
function interpretGoal(cmd) {
  return cmd.replace(/\(\)/g, 'o').replace(/\(al\)/g, 'al');
}

module.exports = { interpretGoal };
```

## Fixture contract

- **Standard example case**

  ```js
  return interpretGoal('G()(al)');
  ```

  Expected: `"Goal"`

- **Alternate test case**

  ```js
  return interpretGoal('G()()()()(al)');
  ```

  Expected: `"Gooooal"`

- **Edge/boundary case**

  ```js
  return interpretGoal('(al)G(al)()()G');
  ```

  Expected: `"alGalooG"`

**Hinglish:** Goal command encoded forms fixed replacements se decode: G same, ()->o, (al)->al.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
