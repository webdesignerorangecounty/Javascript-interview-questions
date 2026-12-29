# Compare Semantic Versions

**Level:** Intermediate · **Topics:** Strings, Sorting

## Task

Compare `v1` and `v2` (`1.10.0` vs `1.2.0`), returning `-1`, `0`, or `1`. Implement `compareSemver(a, b)` and export `{ compareSemver }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- SemVer precedence with optional one/two-component core shorthand normalized to zero; build metadata ignored; invalid input throws SyntaxError.

## Start

1. Open [starter code](../starter/compare-semantic-versions.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs compare-semantic-versions starter` from the repository root.
4. Review the [sample solution](../solution/compare-semantic-versions.cjs) and compare approaches.

## Solution explained

**English:** Parse numeric core and prerelease identifiers; compare precedence using integer-safe comparison, ignore build metadata.

## Example

```js
[compareSemver('1.10.0', '1.2.0'), compareSemver('1.0', '1.0.0')];
```

Expected output:

```text
[1,0]
```

## Full sample solution

```js
function compareSemver(a, b) {
  function parse(s) {
    const m =
      /^(0|[1-9]\d*)(?:\.(0|[1-9]\d*))?(?:\.(0|[1-9]\d*))?(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/.exec(
        s
      );
    if (!m) throw new SyntaxError('Invalid version');
    const pre = m[4]?.split('.') ?? [];
    if (pre.some((v) => /^\d+$/.test(v) && v.length > 1 && v[0] === '0'))
      throw new SyntaxError('Invalid numeric prerelease identifier');
    return { core: [BigInt(m[1]), BigInt(m[2] ?? 0), BigInt(m[3] ?? 0)], pre };
  }
  const x = parse(a),
    y = parse(b);
  const cmp = (u, v) => (u === v ? 0 : u > v ? 1 : -1);
  for (let i = 0; i < 3; i++) {
    const d = cmp(x.core[i], y.core[i]);
    if (d) return d;
  }
  if (!x.pre.length || !y.pre.length) return cmp(!x.pre.length, !y.pre.length);
  for (let i = 0; i < Math.min(x.pre.length, y.pre.length); i++) {
    const u = x.pre[i],
      v = y.pre[i],
      un = /^\d+$/.test(u),
      vn = /^\d+$/.test(v);
    const d =
      un && vn ? cmp(BigInt(u), BigInt(v)) : un !== vn ? (un ? -1 : 1) : cmp(u, v);
    if (d) return d;
  }
  return cmp(x.pre.length, y.pre.length);
}

module.exports = { compareSemver };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [compareSemver('1.10.0', '1.2.0'), compareSemver('1.0', '1.0.0')];
  ```

  Expected: `[1,0]`

- **Handles alternate/edge case**

  ```js
  return compareSemver('0.9.1', '1.0.0');
  ```

  Expected: `-1`

- **Handles minimal/empty case**

  ```js
  return compareSemver('2.1.3', '2.1.2');
  ```

  Expected: `1`

- **Additional boundary regression**

  ```js
  return [
    compareSemver('1.0.0-rc.10', '1.0.0-rc.2'),
    compareSemver('1.0.0-alpha', '1.0.0'),
    compareSemver('1.0.0+a', '1.0.0+b'),
    compareSemver('9007199254740993.0.0', '9007199254740992.0.0'),
  ];
  ```

  Expected: `[1,-1,0,1]`

**Hinglish:** Version ke main numbers BigInt se compare, prerelease release se lower aur numeric identifiers lexicographic nahi numeric. Build metadata precedence affect nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
