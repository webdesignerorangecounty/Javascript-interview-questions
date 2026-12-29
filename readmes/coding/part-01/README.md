# Coding solutions · C001–C100

[All questions](../../../README.md#question-index) · [Exercise index](../../../exercises/README.md)

## Questions

- [C001 · Implement Debounce Utility](#c001)

- [C002 · Two Sum (Indices)](#c002)

- [C003 · Implement Throttle Utility](#c003)

- [C004 · Maximum Subarray (Kadane's)](#c004)

- [C005 · Flatten Deeply Nested Array](#c005)

- [C006 · Valid Parentheses](#c006)

- [C007 · Implement Promise.all Practice implementation of](#c007)

- [C008 · Best Time to Buy and Sell Stock](#c008)

- [C009 · Implement Deep Clone Object](#c009)

- [C010 · Contains Duplicate Element](#c010)

- [C011 · Implement Infinite/Fixed Currying](#c011)

- [C012 · Product of Array Except Self](#c012)

- [C013 · Implement Function Memoization](#c013)

- [C014 · Move Zeroes to End In-Place](#c014)

- [C015 · Implement Once Wrapper](#c015)

- [C016 · Longest Substring Without Repeating Characters](#c016)

- [C017 · Implement Pub/Sub EventEmitter](#c017)

- [C018 · Container With Most Water](#c018)

- [C019 · Implement LRU Cache (O(1))](#c019)

- [C020 · Trapping Rain Water](#c020)

- [C021 · Implement GroupBy Utility](#c021)

- [C022 · Merge Overlapping Intervals](#c022)

- [C023 · Chunk Array Into Sizes](#c023)

- [C024 · Three Sum Unique Triplets](#c024)

- [C025 · Implement Left-to-Right Pipe](#c025)

- [C026 · Climbing Stairs Ways](#c026)

- [C027 · Implement Right-to-Left Compose](#c027)

- [C028 · Coin Change (Minimum Coins)](#c028)

- [C029 · Deep Equal Comparison](#c029)

- [C030 · House Robber Maximum Loot](#c030)

- [C031 · Flatten Object to Dot Keys](#c031)

- [C032 · Search in Rotated Sorted Array](#c032)

- [C033 · Find Minimum in Rotated Sorted Array](#c033)

- [C034 · Daily Temperatures Wait Days](#c034)

- [C035 · Implement Pick Object Utility](#c035)

- [C036 · Group Anagrams Together](#c036)

- [C037 · Implement Omit Object Utility](#c037)

- [C038 · Top K Frequent Elements](#c038)

- [C039 · Array Intersection (Unique)](#c039)

- [C040 · Subarray Sum Equals K Count](#c040)

- [C041 · Array Difference](#c041)

- [C042 · Longest Common Prefix](#c042)

- [C043 · Unique Array Elements By Key](#c043)

- [C044 · Find Missing Number in 0..N](#c044)

- [C045 · Practice implementation of Array Map Function](#c045)

- [C046 · Find Single Unique Element (XOR)](#c046)

- [C047 · Practice implementation of Array Filter Function](#c047)

- [C048 · Majority Element (> n/2 Times)](#c048)

- [C049 · Practice implementation of Array Reduce Function](#c049)

- [C050 · Remove Duplicates From Sorted Array Length](#c050)

- [C051 · Two Sum II (1-Indexed Sorted Array)](#c051)

- [C052 · Build URL Query String](#c052)

- [C053 · Squares of a Sorted Array](#c053)

- [C054 · Convert camelCase to snake_case](#c054)

- [C055 · Evaluate Reverse Polish Notation](#c055)

- [C056 · Convert snake_case to camelCase](#c056)

- [C057 · Jump Game Reachability](#c057)

- [C058 · Compact Array (Strip Falsy)](#c058)

- [C059 · Spiral Matrix Traversal](#c059)

- [C060 · Implement Array Zip](#c060)

- [C061 · Rotate Square Matrix 90° Clockwise](#c061)

- [C062 · Partition Array by Predicate](#c062)

- [C063 · Set Matrix Zeroes In-Place](#c063)

- [C064 · Clamp Number Within Bounds](#c064)

- [C065 · Count Number of Islands (Grid DFS)](#c065)

- [C066 · Count Occurrences (countBy)](#c066)

- [C067 · Longest Consecutive Sequence](#c067)

- [C068 · Invert Object Keys and Values](#c068)

- [C069 · Convert Roman Numeral to Integer](#c069)

- [C070 · Map Over Object Values](#c070)

- [C071 · Convert Integer to Roman Numeral](#c071)

- [C072 · Transform Object Keys](#c072)

- [C073 · Find Kth Largest Element](#c073)

- [C074 · Escape HTML Special Characters](#c074)

- [C075 · Binary Search Insert Position](#c075)

- [C076 · Format Bytes to Human Size](#c076)

- [C077 · Find Peak Element Index](#c077)

- [C078 · Mask Email Privacy Utility](#c078)

- [C079 · Longest Palindromic Substring](#c079)

- [C080 · Compare Semantic Versions](#c080)

- [C081 · Word Break Dictionary Segmentation](#c081)

- [C082 · Parse Hex Color to RGB](#c082)

- [C083 · Unique Paths in M×N Grid](#c083)

- [C084 · Convert RGB to Hex Color](#c084)

- [C085 · Minimum Path Sum in Grid](#c085)

- [C086 · Implement Array Paginator](#c086)

- [C087 · Edit Distance (Levenshtein)](#c087)

- [C088 · Count Leaf Values in Nested Object](#c088)

- [C089 · Generate Valid Parentheses Combinations](#c089)

- [C090 · Diff Changed Keys Between Objects](#c090)

- [C091 · All Subsets (Power Set)](#c091)

- [C092 · Run Async Tasks Sequentially](#c092)

- [C093 · All Permutations of Distinct Array](#c093)

- [C094 · Practice implementation of Promise.race](#c094)

- [C095 · Combination Sum (Reuse Allowed)](#c095)

- [C096 · Practice implementation of Promise.any](#c096)

- [C097 · Maximum Product Subarray](#c097)

- [C098 · Practice implementation of Promise.allSettled](#c098)

- [C099 · House Robber II (Circular Street)](#c099)

- [C100 · Wrap Promise With Timeout](#c100)

## Answers

### C001

**Implement Debounce Utility**

Write a `debounce(fn, delay)` function that returns a wrapped version of `fn`. Calling it repeatedly resets the timer so `fn` executes only once after `delay` milliseconds of inactivity, preserving `this` context and latest arguments.

Level: Intermediate

**English:** Reset the timer on every call; capture the last receiver and arguments and invoke after inactivity.

**Sample solution**

```js
function debounce(fn, delay = 100) {
  let timerId = null;
  return function (...args) {
    const context = this;
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}

module.exports = { debounce };
```

**Contract constraints:**

- Do not invoke fn before delay elapses
- Preserve latest arguments and `this` binding

**Worked test cases (actual verified input and result)**

**Case 1 — Collapses rapid calls and keeps latest args**

```js
let calls = [];
const d = debounce((x) => calls.push(x), 30);
d(1);
d(2);
d(3);
await new Promise((r) => setTimeout(r, 70));
return calls;
```

**Expected JSON:**

```json
[
  3
]
```

**Case 2 — Preserves `this` context when called as a method**

```js
const obj = {
  val: 42,
  hit: 0,
  run: debounce(function (n) {
    this.hit = this.val + n;
  }, 20),
};
obj.run(8);
await new Promise((r) => setTimeout(r, 60));
return obj.hit;
```

**Expected JSON:**

```json
50
```

**Case 3 — Allows a second invocation after delay completes**

```js
let count = 0;
const d = debounce(() => {
  count++;
}, 20);
d();
await new Promise((r) => setTimeout(r, 45));
d();
await new Promise((r) => setTimeout(r, 45));
return count;
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-debounce-utility.md)

**Hinglish:** Har call purana timer cancel karti hai. Latest args aur this save karke delay ke baad fn call karo, jaise search typing rukne par.

### C002

**Two Sum (Indices)**

Return indices of two numbers adding up to `target`. Implement `twoSum(nums, target)` and export `{ twoSum }`.

Level: Beginner

**English:** Store previous values and indices in a Map; find target minus current value before inserting it.

**Sample solution**

```js
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}

module.exports = { twoSum };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return twoSum([2, 7, 11, 15], 9);
```

**Expected JSON:**

```json
[
  0,
  1
]
```

**Case 2 — Alternate test case**

```js
return twoSum([3, 2, 4], 6);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

**Case 3 — Edge/boundary case**

```js
return twoSum([3, 3], 6);
```

**Expected JSON:**

```json
[
  0,
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/two-sum-indices.md)

**Hinglish:** Har number ke liye target-current Map mein dhoondho. Pehle mila index aur current index answer hain, same element reuse nahi.

### C003

**Implement Throttle Utility**

Implement `throttle(fn, limit)` so `fn` executes immediately on the first call and then ignores subsequent calls until `limit` ms have passed.

Level: Intermediate

**English:** Run the first call, set a throttle flag, and reopen the gate after the interval.

**Sample solution**

```js
function throttle(fn, limit = 100) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

module.exports = { throttle };
```

**Contract constraints:**

- Execute leading call immediately
- Ignore intermediate calls inside cooldown window

**Worked test cases (actual verified input and result)**

**Case 1 — Executes leading call immediately and drops bursts**

```js
const res = [];
const t = throttle((v) => res.push(v), 40);
t(1);
t(2);
t(3);
await new Promise((r) => setTimeout(r, 20));
return res;
```

**Expected JSON:**

```json
[
  1
]
```

**Case 2 — Runs again once limit elapses**

```js
const res = [];
const t = throttle((v) => res.push(v), 30);
t('a');
await new Promise((r) => setTimeout(r, 50));
t('b');
return res;
```

**Expected JSON:**

```json
[
  "a",
  "b"
]
```

**Case 3 — Preserves `this` context**

```js
const o = {
  k: 7,
  out: 0,
  fn: throttle(function (m) {
    this.out = this.k * m;
  }, 30),
};
o.fn(3);
return o.out;
```

**Expected JSON:**

```json
21
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-throttle-utility.md)

**Hinglish:** Pehli call immediately chalao, flag laga do. Timer khatam hone tak calls ignore karo; ye leading-only throttle hai.

### C004

**Maximum Subarray (Kadane's)**

Find the contiguous subarray with the largest sum. Implement `maxSubArray(nums)` and export `{ maxSubArray }`.

Level: Intermediate

**English:** Track best subarray ending here as max(current, previous plus current); track global maximum.

**Sample solution**

```js
function maxSubArray(nums) {
  let cur = nums[0],
    best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}

module.exports = { maxSubArray };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
```

**Expected JSON:**

```json
6
```

**Case 2 — Alternate test case**

```js
return maxSubArray([1]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return maxSubArray([-3, -1, -2]);
```

**Expected JSON:**

```json
-1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-subarray-kadane-s.md)

**Hinglish:** Har index par decide karo naya subarray shuru ya existing continue. Sabse bada running sum answer hai, negative-only input bhi handle.

### C005

**Flatten Deeply Nested Array**

Write `flattenArray(arr, depth = Infinity)` that flattens nested arrays up to `depth` levels deep without calling `.flat()`.

Level: Beginner

**English:** Recursively expand nested arrays until the requested depth is exhausted; preserve other elements.

**Sample solution**

```js
function flattenArray(arr, depth = Infinity) {
  if (!Array.isArray(arr) || depth <= 0)
    return Array.isArray(arr) ? arr.slice() : [arr];
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}

module.exports = { flattenArray };
```

**Contract constraints:**

- Do not use `Array.prototype.flat`
- Support custom `depth` including 0 and Infinity

**Worked test cases (actual verified input and result)**

**Case 1 — Deeply flattens arbitrary nesting**

```js
return flattenArray([1, [2, [3, [4]], 5]]);
```

**Expected JSON:**

```json
[
  1,
  2,
  3,
  4,
  5
]
```

**Case 2 — Respects finite depth=1**

```js
return flattenArray([1, [2, [3]]], 1);
```

**Expected JSON:**

```json
[
  1,
  2,
  [
    3
  ]
]
```

**Case 3 — Handles empty and zero depth**

```js
return flattenArray([1, [2]], 0);
```

**Expected JSON:**

```json
[
  1,
  [
    2
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/flatten-deeply-nested-array.md)

**Hinglish:** Array item nested ho toh depth decrement karke recursively flatten karo; depth zero par remaining nesting preserve.

### C006

**Valid Parentheses**

Determine if `()[]{}` brackets close in valid nested order. Implement `isValidBrackets(s)` and export `{ isValidBrackets }`.

Level: Beginner

**English:** Push opening brackets; pop and match the expected opening for each closer, then ensure stack empty.

**Sample solution**

```js
function isValidBrackets(s) {
  const st = [],
    m = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    if (c === '(' || c === '[' || c === '{') st.push(c);
    else if (st.pop() !== m[c]) return false;
  }
  return st.length === 0;
}

module.exports = { isValidBrackets };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return isValidBrackets('()[]{}');
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return isValidBrackets('(]');
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return isValidBrackets('{[]}');
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/valid-parentheses.md)

**Hinglish:** Opening brackets stack mein push; closing bracket top se match hona chahiye. Aakhir mein stack empty ho toh balanced.

### C007

**Implement Promise.all Practice implementation of**

Implement `myPromiseAll(promises)` that accepts an iterable of promises or plain values, resolves with an array in the **exact input order**, and rejects immediately if any promise rejects.

Level: Intermediate

**English:** Resolve each input, write its result at original index, count completions, and reject on failure.

**Sample solution**

```js
function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const items = Array.from(promises);
    if (items.length === 0) return resolve([]);
    const results = new Array(items.length);
    let completed = 0;
    items.forEach((p, index) => {
      Promise.resolve(p)
        .then((val) => {
          results[index] = val;
          completed += 1;
          if (completed === items.length) resolve(results);
        })
        .catch(reject);
    });
  });
}

module.exports = { myPromiseAll };
```

**Contract constraints:**

- Preserve output index order regardless of resolution timing

**Worked test cases (actual verified input and result)**

**Case 1 — Resolves in input order even when delayed**

```js
const p1 = new Promise((r) => setTimeout(() => r('slow'), 25));
const p2 = Promise.resolve('fast');
return await myPromiseAll([p1, 42, p2]);
```

**Expected JSON:**

```json
[
  "slow",
  42,
  "fast"
]
```

**Case 2 — Resolves empty array immediately**

```js
return await myPromiseAll([]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Rejects immediately on first failure**

```js
try {
  await myPromiseAll([Promise.resolve(1), Promise.reject('boom')]);
  return 'ok';
} catch (e) {
  return e;
}
```

**Expected JSON:**

```json
"boom"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-promise-all-practice-implementation-of.md)

**Hinglish:** Completion order alag ho sakti hai; index ke hisab se result rakho. Sab resolve par array return, ek reject par overall reject.

### C008

**Best Time to Buy and Sell Stock**

Maximize single buy-sell stock profit from daily price array. Implement `maxProfit(prices)` and export `{ maxProfit }`.

Level: Beginner

**English:** Scan prices once, retaining the lowest prior purchase price and best profit so far.

**Sample solution**

```js
function maxProfit(prices) {
  let min = Infinity,
    best = 0;
  for (const p of prices) {
    min = Math.min(min, p);
    best = Math.max(best, p - min);
  }
  return best;
}

module.exports = { maxProfit };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxProfit([7, 1, 5, 3, 6, 4]);
```

**Expected JSON:**

```json
5
```

**Case 2 — Alternate test case**

```js
return maxProfit([7, 6, 4, 3, 1]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return maxProfit([2]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/best-time-to-buy-and-sell-stock.md)

**Hinglish:** Har din minimum buying price update karo aur current-min ka maximum track karo. Loss hi mile toh profit zero.

### C009

**Implement Deep Clone Object**

Write `deepClone(value)` that recursively clones plain objects, arrays, and Dates while keeping primitives intact.

Level: Intermediate

**English:** Use WeakMap to preserve cycles/shared references; recreate arrays, Dates and plain object properties.

**Sample solution**

```js
function deepClone(value) {
  const seen = new WeakMap();
  function visit(v) {
    if (v === null || typeof v !== 'object') return v;
    if (seen.has(v)) return seen.get(v);
    if (v instanceof Date) {
      const date = new Date(v.getTime());
      seen.set(v, date);
      return date;
    }
    const out = Array.isArray(v)
      ? new Array(v.length)
      : Object.create(Object.getPrototypeOf(v));
    seen.set(v, out);
    for (const key of Object.keys(v))
      Object.defineProperty(out, key, {
        value: visit(v[key]),
        enumerable: true,
        writable: true,
        configurable: true,
      });
    return out;
  }
  return visit(value);
}

module.exports = { deepClone };
```

**Contract constraints:**

- Do not use external libraries
- Plain objects, arrays, Date timestamps, primitives and cycles; ignores symbol/non-enumerable keys, descriptor fidelity and custom Date properties.

**Worked test cases (actual verified input and result)**

**Case 1 — Clones nested objects independently**

```js
const orig = { a: 1, b: { c: [2, 3] } };
const copy = deepClone(orig);
copy.b.c.push(4);
return [orig.b.c, copy.b.c];
```

**Expected JSON:**

```json
[
  [
    2,
    3
  ],
  [
    2,
    3,
    4
  ]
]
```

**Case 2 — Handles primitives and null**

```js
return [deepClone(null), deepClone(12), deepClone('hi')];
```

**Expected JSON:**

```json
[
  null,
  12,
  "hi"
]
```

**Case 3 — Clones Date objects**

```js
const d = new Date(1700000000000);
const c = deepClone({ d });
c.d.setFullYear(2030);
return [d.getFullYear() !== c.d.getFullYear()];
```

**Expected JSON:**

```json
[
  true
]
```

**Case 4 — Additional boundary regression**

```js
const shared = { a: 1 };
const original = { x: shared, y: shared };
original.self = original;
const copy = deepClone(original);
return [
  copy !== original,
  copy.x === copy.y,
  copy.x !== shared,
  copy.self === copy,
];
```

**Expected JSON:**

```json
[
  true,
  true,
  true,
  true
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-deep-clone-object.md)

**Hinglish:** Nested objects recurse se copy karo; WeakMap pehle se cloned reference reuse karti hai, cycle infinite recursion nahi banegi.

### C010

**Contains Duplicate Element**

Return true if any integer appears at least twice. Implement `containsDuplicate(nums)` and export `{ containsDuplicate }`.

Level: Beginner

**English:** Compare unique Set size with original length.

**Sample solution**

```js
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}

module.exports = { containsDuplicate };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return containsDuplicate([1, 2, 3, 1]);
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return containsDuplicate([1, 2, 3, 4]);
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return containsDuplicate([]);
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/contains-duplicate-element.md)

**Hinglish:** Set duplicates hata deta hai. Agar size length se kam hai toh repeated element mila.

### C011

**Implement Infinite/Fixed Currying**

Write `curry(fn)` so calling `curry((a, b, c) => a + b + c)(1)(2)(3)` or `(1, 2)(3)` returns `6` once `fn.length` arguments are collected.

Level: Intermediate

**English:** Accumulate arguments through successive calls until the function's declared arity is met.

**Sample solution**

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);
  };
}
module.exports = { curry };
```

**Contract constraints:**

- Do not use external libraries

**Worked test cases (actual verified input and result)**

**Case 1 — Supports single and grouped args**

```js
const sum = curry((a, b, c) => a + b + c);
return [sum(1)(2)(3), sum(1, 2)(3), sum(1)(2, 3)];
```

**Expected JSON:**

```json
[
  6,
  6,
  6
]
```

**Case 2 — Works with multiplication**

```js
const mul = curry((a, b, c) => a * b * c);
return mul(2)(3)(4);
```

**Expected JSON:**

```json
24
```

**Case 3 — Does not leak args between separate calls**

```js
const add = curry((a, b) => a + b);
const add5 = add(5);
return [add5(1), add5(10)];
```

**Expected JSON:**

```json
[
  6,
  15
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-infinite-fixed-currying.md)

**Hinglish:** Har partial call arguments jodti hai. Jab fn.length jitne args ho jayein toh original function invoke karo.

### C012

**Product of Array Except Self**

Return array where `out[i]` equals product of all other elements without division. Implement `productExceptSelf(nums)` and export `{ productExceptSelf }`.

Level: Intermediate

**English:** Write prefix products then multiply by suffix products, avoiding division.

**Sample solution**

```js
function productExceptSelf(nums) {
  const res = new Array(nums.length).fill(1);
  let pre = 1;
  for (let i = 0; i < nums.length; i++) {
    res[i] = pre;
    pre *= nums[i];
  }
  let suf = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    res[i] *= suf;
    suf *= nums[i];
  }
  return res;
}

module.exports = { productExceptSelf };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return productExceptSelf([1, 2, 3, 4]);
```

**Expected JSON:**

```json
[
  24,
  12,
  8,
  6
]
```

**Case 2 — Alternate test case**

```js
return productExceptSelf([2, 3]);
```

**Expected JSON:**

```json
[
  3,
  2
]
```

**Case 3 — Edge/boundary case**

```js
return productExceptSelf([1, 0, 3]);
```

**Expected JSON:**

```json
[
  0,
  3,
  0
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/product-of-array-except-self.md)

**Hinglish:** Har index par left ka product store aur right se suffix multiply. Zero values ke liye bhi division ki zarurat nahi.

### C013

**Implement Function Memoization**

Create `memoize(fn)` that caches results based on serialized arguments so repeated calls with identical args return the cached output without re-executing `fn`.

Level: Beginner

**English:** Serialize arguments into a Map key and cache computed results for supported input contracts.

**Sample solution**

```js
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
module.exports = { memoize };
```

**Contract constraints:**

- Do not use external libraries

**Worked test cases (actual verified input and result)**

**Case 1 — Avoids recomputation for identical arguments**

```js
let calls = 0;
const m = memoize((a, b) => {
  calls++;
  return a + b;
});
return [m(2, 3), m(2, 3), m(4, 1), calls];
```

**Expected JSON:**

```json
[
  5,
  5,
  5,
  2
]
```

**Case 2 — Differentiates string vs number keys**

```js
const m = memoize((x) => typeof x);
return [m(1), m('1')];
```

**Expected JSON:**

```json
[
  "number",
  "string"
]
```

**Case 3 — Caches falsy return values properly**

```js
let calls = 0;
const m = memoize(() => {
  calls++;
  return 0;
});
m();
m();
return calls;
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-function-memoization.md)

**Hinglish:** Arguments ka JSON key banao, pehle computed result reuse karo. Nonserializable args aur differing receivers ke limitations samjho.

### C014

**Move Zeroes to End In-Place**

Move all 0s to the end while keeping relative order of non-zeros. Implement `moveZeroes(nums)` and export `{ moveZeroes }`.

Level: Beginner

**English:** Compact nonzero elements forward in their original order; fill the remaining positions with zero.

**Sample solution**

```js
function moveZeroes(nums) {
  let w = 0;
  for (let i = 0; i < nums.length; i++) if (nums[i] !== 0) nums[w++] = nums[i];
  while (w < nums.length) nums[w++] = 0;
  return nums;
}

module.exports = { moveZeroes };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return moveZeroes([0, 1, 0, 3, 12]);
```

**Expected JSON:**

```json
[
  1,
  3,
  12,
  0,
  0
]
```

**Case 2 — Alternate test case**

```js
return moveZeroes([0]);
```

**Expected JSON:**

```json
[
  0
]
```

**Case 3 — Edge/boundary case**

```js
return moveZeroes([1, 2]);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/move-zeroes-to-end-in-place.md)

**Hinglish:** Write pointer se nonzero values aage copy karo, baaki positions zero. Original array mutate hota hai.

### C015

**Implement Once Wrapper**

Write `once(fn)` that calls `fn` at most once and caches its initial return value for all subsequent invocations.

Level: Beginner

**English:** Close over a called flag and saved result; invoke the wrapped function only initially.

**Sample solution**

```js
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
module.exports = { once };
```

**Contract constraints:**

- Do not use external libraries

**Worked test cases (actual verified input and result)**

**Case 1 — Executes only once and returns cached value**

```js
let n = 0;
const init = once((x) => {
  n++;
  return x * 2;
});
return [init(5), init(99), n];
```

**Expected JSON:**

```json
[
  10,
  10,
  1
]
```

**Case 2 — Preserves `this` context**

```js
const obj = {
  x: 10,
  go: once(function (y) {
    return this.x + y;
  }),
};
return [obj.go(5), obj.go(20)];
```

**Expected JSON:**

```json
[
  15,
  15
]
```

**Case 3 — Handles undefined return cleanly**

```js
let c = 0;
const f = once(() => {
  c++;
});
f();
f();
return c;
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-once-wrapper.md)

**Hinglish:** Closure flag first call mark karta hai aur result cache hota hai. Baad ke calls original function dobara execute nahi karte.

### C016

**Longest Substring Without Repeating Characters**

Find length of longest substring without duplicate characters. Implement `lengthOfLongestSubstring(s)` and export `{ lengthOfLongestSubstring }`.

Level: Intermediate

**English:** Use a sliding window and last-seen indices to move its start past repeated characters.

**Sample solution**

```js
function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let l = 0,
    best = 0;
  for (let r = 0; r < s.length; r++) {
    if (seen.has(s[r]) && seen.get(s[r]) >= l) l = seen.get(s[r]) + 1;
    seen.set(s[r], r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { lengthOfLongestSubstring };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return lengthOfLongestSubstring('abcabcbb');
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return lengthOfLongestSubstring('bbbbb');
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return lengthOfLongestSubstring('');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-substring-without-repeating-characters.md)

**Hinglish:** Duplicate character mile toh left pointer last occurrence ke aage. Har valid window ki length ka maximum track karo.

### C017

**Implement Pub/Sub EventEmitter**

Implement `createEmitter()` returning `{ on, off, once, emit }` to subscribe, unsubscribe, emit arguments to listeners, and run `once` listeners only once.

Level: Intermediate

**English:** Map event names to listener sets; snapshot on emit and unregister once-listeners before running.

**Sample solution**

```js
function createEmitter() {
  const map = new Map();
  function on(event, cb) {
    if (!map.has(event)) map.set(event, new Set());
    map.get(event).add(cb);
    return () => off(event, cb);
  }
  function off(event, cb) {
    map.get(event)?.delete(cb);
  }
  function once(event, cb) {
    const wrapper = (...args) => {
      off(event, wrapper);
      cb(...args);
    };
    on(event, wrapper);
  }
  function emit(event, ...args) {
    const listeners = Array.from(map.get(event) || []);
    listeners.forEach((cb) => cb(...args));
  }
  return { on, off, once, emit };
}
module.exports = { createEmitter };
```

**Contract constraints:**

- Do not use external libraries

**Worked test cases (actual verified input and result)**

**Case 1 — Triggers subscribers and supports `off`**

```js
const em = createEmitter();
const out = [];
const fn = (v) => out.push(v);
em.on('msg', fn);
em.emit('msg', 1);
em.off('msg', fn);
em.emit('msg', 2);
return out;
```

**Expected JSON:**

```json
[
  1
]
```

**Case 2 — Runs `once` listener only once**

```js
const em = createEmitter();
let c = 0;
em.once('ping', (x) => {
  c += x;
});
em.emit('ping', 5);
em.emit('ping', 10);
return c;
```

**Expected JSON:**

```json
5
```

**Case 3 — Handles unknown events without crashing**

```js
const em = createEmitter();
em.emit('none', 1);
return true;
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-pub-sub-eventemitter.md)

**Hinglish:** Event ke hisab se callback Set rakho; emit snapshot call karta hai. once callback apne aap remove hota hai.

### C018

**Container With Most Water**

Maximize area formed by two vertical lines and the x-axis. Implement `maxArea(height)` and export `{ maxArea }`.

Level: Intermediate

**English:** Evaluate the two-endpoint area, then move the smaller height inward because it limits capacity.

**Sample solution**

```js
function maxArea(height) {
  let l = 0,
    r = height.length - 1,
    best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++;
    else r--;
  }
  return best;
}

module.exports = { maxArea };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]);
```

**Expected JSON:**

```json
49
```

**Case 2 — Alternate test case**

```js
return maxArea([1, 1]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return maxArea([4, 3, 2, 1, 4]);
```

**Expected JSON:**

```json
16
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/container-with-most-water.md)

**Hinglish:** Left-right height ka minimum times width area hai. Chhoti height wala pointer move karke maximum search karo.

### C019

**Implement LRU Cache (O(1))**

Write `createLRUCache(capacity)` with `get(key)` (returning `-1` if missing) and `put(key, value)` (evicting least recently used entry when over capacity).

Level: Advanced

**English:** Use Map insertion order for recency; refresh accessed entries and remove the oldest on overflow.

**Sample solution**

```js
function createLRUCache(capacity) {
  const cache = new Map();
  return {
    get(key) {
      if (!cache.has(key)) return -1;
      const val = cache.get(key);
      cache.delete(key);
      cache.set(key, val);
      return val;
    },
    put(key, value) {
      if (cache.has(key)) cache.delete(key);
      cache.set(key, value);
      if (cache.size > capacity) {
        const oldest = cache.keys().next().value;
        cache.delete(oldest);
      }
    },
  };
}
module.exports = { createLRUCache };
```

**Contract constraints:**

- Do not use external libraries

**Worked test cases (actual verified input and result)**

**Case 1 — Evicts least recently used item cleanly**

```js
const lru = createLRUCache(2);
lru.put(1, 1);
lru.put(2, 2);
const a = lru.get(1);
lru.put(3, 3);
return [a, lru.get(2), lru.get(3)];
```

**Expected JSON:**

```json
[
  1,
  -1,
  3
]
```

**Case 2 — Updates existing key without losing capacity**

```js
const lru = createLRUCache(2);
lru.put('a', 10);
lru.put('b', 20);
lru.put('a', 99);
lru.put('c', 30);
return [lru.get('a'), lru.get('b'), lru.get('c')];
```

**Expected JSON:**

```json
[
  99,
  -1,
  30
]
```

**Case 3 — Handles capacity 1**

```js
const lru = createLRUCache(1);
lru.put(1, 5);
lru.put(2, 8);
return [lru.get(1), lru.get(2)];
```

**Expected JSON:**

```json
[
  -1,
  8
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-lru-cache-o-1.md)

**Hinglish:** get/put existing key delete-reinsert karke recent banata hai; capacity cross ho toh first Map key evict.

### C020

**Trapping Rain Water**

Compute total units of rainwater trapped between elevation bars. Implement `trap(height)` and export `{ trap }`.

Level: Advanced

**English:** Advance the smaller boundary while tracking maximum walls on either side and accumulating trapped depth.

**Sample solution**

```js
function trap(height) {
  let l = 0,
    r = height.length - 1,
    lMax = 0,
    rMax = 0,
    water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      lMax = Math.max(lMax, height[l]);
      water += lMax - height[l++];
    } else {
      rMax = Math.max(rMax, height[r]);
      water += rMax - height[r--];
    }
  }
  return water;
}

module.exports = { trap };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]);
```

**Expected JSON:**

```json
6
```

**Case 2 — Alternate test case**

```js
return trap([4, 2, 0, 3, 2, 5]);
```

**Expected JSON:**

```json
9
```

**Case 3 — Edge/boundary case**

```js
return trap([]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/trapping-rain-water.md)

**Hinglish:** Left/right boundary max track karo; chhoti side par max-height difference water hai, pointer aage badhao.

### C021

**Implement GroupBy Utility**

Group array items by a property name or iteratee function. Implement `groupBy(arr, key)` and export `{ groupBy }`.

Level: Beginner

**English:** Derive a key for each item and append to a bucket in a null-prototype dictionary.

**Sample solution**

```js
function groupBy(arr, key) {
  const out = Object.create(null);
  for (const item of arr) {
    const k = typeof key === 'function' ? key(item) : item[key];
    (out[k] ??= []).push(item);
  }
  return out;
}

module.exports = { groupBy };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Returns a null-prototype dictionary; property keys are converted to strings or symbols.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return Object.keys(
  groupBy(
    [
      { t: 'a', v: 1 },
      { t: 'b', v: 2 },
      { t: 'a', v: 3 },
    ],
    't'
  )
).length;
```

**Expected JSON:**

```json
2
```

**Case 2 — Handles alternate/edge case**

```js
return groupBy([{ a: 1 }, { a: 2 }, { a: 1 }], (x) => x.a)[1].length;
```

**Expected JSON:**

```json
2
```

**Case 3 — Handles minimal/empty case**

```js
return groupBy([], 'a');
```

**Expected JSON:**

```json
{}
```

**Case 4 — Additional boundary regression**

```js
const result = groupBy(['__proto__', 'constructor', '__proto__'], (v) => v);
return [
  result.__proto__.length,
  result.constructor.length,
  Object.getPrototypeOf(result) === null,
];
```

**Expected JSON:**

```json
[
  2,
  1,
  true
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-groupby-utility.md)

**Hinglish:** Property ya callback se group key nikalo, corresponding array mein item push. Null prototype special keys safely store karta hai.

### C022

**Merge Overlapping Intervals**

Merge all overlapping `[start, end]` intervals and return sorted result. Implement `mergeIntervals(intervals)` and export `{ mergeIntervals }`.

Level: Intermediate

**English:** Sort by interval start; merge into the last result if overlapping, otherwise append.

**Sample solution**

```js
function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  const s = [...intervals].sort((a, b) => a[0] - b[0]);
  const out = [s[0].slice()];
  for (let i = 1; i < s.length; i++) {
    const last = out[out.length - 1];
    if (s[i][0] <= last[1]) last[1] = Math.max(last[1], s[i][1]);
    else out.push(s[i].slice());
  }
  return out;
}

module.exports = { mergeIntervals };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return mergeIntervals([
  [1, 3],
  [2, 6],
  [8, 10],
  [15, 18],
]);
```

**Expected JSON:**

```json
[
  [
    1,
    6
  ],
  [
    8,
    10
  ],
  [
    15,
    18
  ]
]
```

**Case 2 — Alternate test case**

```js
return mergeIntervals([
  [1, 4],
  [4, 5],
]);
```

**Expected JSON:**

```json
[
  [
    1,
    5
  ]
]
```

**Case 3 — Edge/boundary case**

```js
return mergeIntervals([]);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/merge-overlapping-intervals.md)

**Hinglish:** Start time sort karo. Current start last end tak hai toh end maximum se extend, nahi toh naya interval.

### C023

**Chunk Array Into Sizes**

Split an array into groups of length `size`. Implement `chunk(arr, size = 1)` and export `{ chunk }`.

Level: Beginner

**English:** Advance by a positive chunk size and slice each consecutive segment.

**Sample solution**

```js
function chunk(arr, size = 1) {
  if (size <= 0) return [];
  const res = [];
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
  return res;
}

module.exports = { chunk };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return chunk([1, 2, 3, 4, 5], 2);
```

**Expected JSON:**

```json
[
  [
    1,
    2
  ],
  [
    3,
    4
  ],
  [
    5
  ]
]
```

**Case 2 — Handles alternate/edge case**

```js
return chunk([1, 2, 3], 3);
```

**Expected JSON:**

```json
[
  [
    1,
    2,
    3
  ]
]
```

**Case 3 — Handles minimal/empty case**

```js
return chunk([], 2);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/chunk-array-into-sizes.md)

**Hinglish:** Index size-size badhao aur slice lo. Last chunk chhota ho sakta hai, nonpositive size par empty output.

### C024

**Three Sum Unique Triplets**

Find all unique `[a,b,c]` triplets summing to 0. Implement `threeSum(nums)` and export `{ threeSum }`.

Level: Intermediate

**English:** Sort, fix one element, and scan remaining pair with two pointers while skipping duplicates.

**Sample solution**

```js
function threeSum(nums) {
  const s = [...nums].sort((a, b) => a - b),
    out = [];
  for (let i = 0; i < s.length - 2; i++) {
    if (i > 0 && s[i] === s[i - 1]) continue;
    let l = i + 1,
      r = s.length - 1;
    while (l < r) {
      const sum = s[i] + s[l] + s[r];
      if (sum === 0) {
        out.push([s[i], s[l], s[r]]);
        while (l < r && s[l] === s[l + 1]) l++;
        while (l < r && s[r] === s[r - 1]) r--;
        l++;
        r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return out;
}

module.exports = { threeSum };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return threeSum([-1, 0, 1, 2, -1, -4]);
```

**Expected JSON:**

```json
[
  [
    -1,
    -1,
    2
  ],
  [
    -1,
    0,
    1
  ]
]
```

**Case 2 — Alternate test case**

```js
return threeSum([0, 1, 1]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return threeSum([0, 0, 0]);
```

**Expected JSON:**

```json
[
  [
    0,
    0,
    0
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/three-sum-unique-triplets.md)

**Hinglish:** Ek number fix, left/right se zero sum search. Sorted duplicate values skip karo taaki unique triplets milen.

### C025

**Implement Left-to-Right Pipe**

Compose functions from left to right starting with initial input. Implement `pipe(...fns)` and export `{ pipe }`.

Level: Beginner

**English:** Reduce through supplied functions from left to right.

**Sample solution**

```js
function pipe(...fns) {
  return (val) => fns.reduce((acc, fn) => fn(acc), val);
}

module.exports = { pipe };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return pipe(
  (x) => x + 1,
  (x) => x * 3
)(4);
```

**Expected JSON:**

```json
15
```

**Case 2 — Handles alternate/edge case**

```js
return pipe(
  (s) => s.trim(),
  (s) => s.toUpperCase()
)('  hi ');
```

**Expected JSON:**

```json
"HI"
```

**Case 3 — Handles minimal/empty case**

```js
return pipe()(9);
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-left-to-right-pipe.md)

**Hinglish:** Input first function ko, output second ko. reduce accumulator chain se next transform milta hai.

### C026

**Climbing Stairs Ways**

Count distinct ways to reach step `n` taking 1 or 2 steps at a time. Implement `climbStairs(n)` and export `{ climbStairs }`.

Level: Beginner

**English:** Compute the number of ways using the previous one-step and two-step totals.

**Sample solution**

```js
function climbStairs(n) {
  if (n <= 2) return Math.max(0, n);
  let a = 1,
    b = 2;
  for (let i = 3; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

module.exports = { climbStairs };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [climbStairs(2), climbStairs(3), climbStairs(5)];
```

**Expected JSON:**

```json
[
  2,
  3,
  8
]
```

**Case 2 — Alternate test case**

```js
return climbStairs(1);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return climbStairs(6);
```

**Expected JSON:**

```json
13
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/climbing-stairs-ways.md)

**Hinglish:** n tak last move 1 ya 2 step ho sakta hai, so previous two counts add karo. Rolling variables enough.

### C027

**Implement Right-to-Left Compose**

Compose functions from right to left. Implement `compose(...fns)` and export `{ compose }`.

Level: Beginner

**English:** Evaluate the function sequence with reduceRight to compose right-to-left.

**Sample solution**

```js
function compose(...fns) {
  return (val) => fns.reduceRight((acc, fn) => fn(acc), val);
}

module.exports = { compose };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return compose(
  (x) => x * 3,
  (x) => x + 1
)(4);
```

**Expected JSON:**

```json
15
```

**Case 2 — Handles alternate/edge case**

```js
return compose(
  (x) => x - 2,
  (x) => x * 5
)(3);
```

**Expected JSON:**

```json
13
```

**Case 3 — Handles minimal/empty case**

```js
return compose()(7);
```

**Expected JSON:**

```json
7
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-right-to-left-compose.md)

**Hinglish:** Last function input pe apply, phir uska output left wale function ko; isi order mein compose execute hota hai.

### C028

**Coin Change (Minimum Coins)**

Return fewest coins required to make `amount`, or `-1` if impossible. Implement `coinChange(coins, amount)` and export `{ coinChange }`.

Level: Intermediate

**English:** Initialize dp[0]=0, minimize each reachable amount using one extra coin, and return -1 if unreachable.

**Sample solution**

```js
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++)
    for (const c of coins) if (a >= c) dp[a] = Math.min(dp[a], dp[a - c] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}

module.exports = { coinChange };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return coinChange([1, 2, 5], 11);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return coinChange([2], 3);
```

**Expected JSON:**

```json
-1
```

**Case 3 — Edge/boundary case**

```js
return coinChange([1], 0);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/coin-change-minimum-coins.md)

**Hinglish:** Har amount ke liye dp[amount-coin]+1 compare karo. Infinity remain kare toh exact amount possible nahi.

### C029

**Deep Equal Comparison**

Compare two values deeply including arrays and nested objects. Implement `deepEqual(a, b)` and export `{ deepEqual }`.

Level: Intermediate

**English:** Compare types, own keys and recursively paired values; track object pairs for cycles and alias relationships.

**Sample solution**

```js
function deepEqual(a, b) {
  const left = new WeakMap(),
    right = new WeakMap();
  function equal(x, y) {
    if (Object.is(x, y)) return true;
    if (!x || !y || typeof x !== 'object' || typeof y !== 'object') return false;
    if (
      Array.isArray(x) !== Array.isArray(y) ||
      Object.getPrototypeOf(x) !== Object.getPrototypeOf(y)
    )
      return false;
    if (x instanceof Date) return Object.is(x.getTime(), y.getTime());
    if (Array.isArray(x) && x.length !== y.length) return false;
    if (
      !Array.isArray(x) &&
      Object.getPrototypeOf(x) !== Object.prototype &&
      Object.getPrototypeOf(x) !== null
    )
      return false;
    if (left.has(x) || right.has(y)) return left.get(x) === y && right.get(y) === x;
    left.set(x, y);
    right.set(y, x);
    const kx = Object.keys(x),
      ky = Object.keys(y);
    return (
      kx.length === ky.length &&
      kx.every((k) => Object.hasOwn(y, k) && equal(x[k], y[k]))
    );
  }
  return equal(a, b);
}

module.exports = { deepEqual };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Plain objects, arrays (including holes), primitives, Date timestamps and cyclic alias-preserving graphs in one realm. Other objects, symbol keys and non-enumerable properties are out of scope.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return deepEqual({ a: 1, b: [2, 3] }, { b: [2, 3], a: 1 });
```

**Expected JSON:**

```json
true
```

**Case 2 — Handles alternate/edge case**

```js
return deepEqual({ a: 1, b: 2 }, { a: 1, b: 3 });
```

**Expected JSON:**

```json
false
```

**Case 3 — Handles minimal/empty case**

```js
return deepEqual([1, 2], { 0: 1, 1: 2 });
```

**Expected JSON:**

```json
false
```

**Case 4 — Array length, sparse arrays and cyclic graph regression**

```js
const a = { v: 1 };
a.self = a;
const b = { v: 1 };
b.self = b;
return [
  deepEqual([1], [1, ,]),
  deepEqual(a, b),
  deepEqual(new Date(0), new Date(1)),
  deepEqual([,], [undefined]),
];
```

**Expected JSON:**

```json
[
  false,
  true,
  false,
  false
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/deep-equal-comparison.md)

**Hinglish:** Nested objects ki keys/values compare; WeakMaps repeated pair aur cycle match karte hain. Array holes/length aur Date timestamp alag check.

### C030

**House Robber Maximum Loot**

Maximize sum of non-adjacent elements in array. Implement `rob(nums)` and export `{ rob }`.

Level: Intermediate

**English:** Maintain maximum loot with and without the previous house; never pick adjacent houses.

**Sample solution**

```js
function rob(nums) {
  let prev2 = 0,
    prev1 = 0;
  for (const n of nums) {
    const cur = Math.max(prev1, prev2 + n);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}

module.exports = { rob };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return rob([1, 2, 3, 1]);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return rob([2, 7, 9, 3, 1]);
```

**Expected JSON:**

```json
12
```

**Case 3 — Edge/boundary case**

```js
return rob([5]);
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/house-robber-maximum-loot.md)

**Hinglish:** Har house par skip ka total vs current+two-back ka total maximum lo. Adjacent house select nahi hoga.

### C031

**Flatten Object to Dot Keys**

Convert nested object into flat key-value pairs using dot notation. Implement `flattenObject(obj, prefix = '')` and export `{ flattenObject }`.

Level: Intermediate

**English:** Traverse nested plain records, joining parent and child key with dots; keep leaves as values.

**Sample solution**

```js
function flattenObject(obj, prefix = '') {
  const res = {};
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? prefix + '.' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v))
      Object.assign(res, flattenObject(v, path));
    else res[path] = v;
  }
  return res;
}

module.exports = { flattenObject };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return flattenObject({ a: { b: { c: 1 } }, d: 2 });
```

**Expected JSON:**

```json
{
  "a.b.c": 1,
  "d": 2
}
```

**Case 2 — Handles alternate/edge case**

```js
return flattenObject({ x: [1, 2] });
```

**Expected JSON:**

```json
{
  "x": [
    1,
    2
  ]
}
```

**Case 3 — Handles minimal/empty case**

```js
return flattenObject({});
```

**Expected JSON:**

```json
{}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/flatten-object-to-dot-keys.md)

**Hinglish:** Object andar object ho toh dot path extend karte jao. Primitive ya array leaf ko path key par store karo.

### C032

**Search in Rotated Sorted Array**

Find index of `target` in rotated sorted array in O(log n), else `-1`. Implement `searchRotated(nums, target)` and export `{ searchRotated }`.

Level: Intermediate

**English:** Use modified binary search: one half remains sorted, so decide whether target lies in that half.

**Sample solution**

```js
function searchRotated(nums, target) {
  let l = 0,
    r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[l] <= nums[m]) {
      if (target >= nums[l] && target < nums[m]) r = m - 1;
      else l = m + 1;
    } else {
      if (target > nums[m] && target <= nums[r]) l = m + 1;
      else r = m - 1;
    }
  }
  return -1;
}

module.exports = { searchRotated };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return searchRotated([4, 5, 6, 7, 0, 1, 2], 0);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return searchRotated([4, 5, 6, 7, 0, 1, 2], 3);
```

**Expected JSON:**

```json
-1
```

**Case 3 — Edge/boundary case**

```js
return searchRotated([1], 1);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/search-in-rotated-sorted-array.md)

**Hinglish:** Rotated array mein at least ek half sorted hai; target range check se wrong half discard, result index ya -1.

### C033

**Find Minimum in Rotated Sorted Array**

Find minimum element in a rotated sorted array in O(log n). Implement `findMinRotated(nums)` and export `{ findMinRotated }`.

Level: Intermediate

**English:** Compare midpoint with right endpoint to locate the rotation minimum.

**Sample solution**

```js
function findMinRotated(nums) {
  let l = 0,
    r = nums.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] > nums[r]) l = m + 1;
    else r = m;
  }
  return nums[l];
}

module.exports = { findMinRotated };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findMinRotated([3, 4, 5, 1, 2]);
```

**Expected JSON:**

```json
1
```

**Case 2 — Alternate test case**

```js
return findMinRotated([4, 5, 6, 7, 0, 1, 2]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return findMinRotated([11, 13, 15, 17]);
```

**Expected JSON:**

```json
11
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-minimum-in-rotated-sorted-array.md)

**Hinglish:** Mid value right se bada toh minimum right half mein; otherwise mid include left half. Final index minimum.

### C034

**Daily Temperatures Wait Days**

For each day, compute days until a warmer temperature. Implement `dailyTemperatures(temps)` and export `{ dailyTemperatures }`.

Level: Intermediate

**English:** Keep unresolved day indices in a decreasing stack; a warmer day resolves prior indices.

**Sample solution**

```js
function dailyTemperatures(temps) {
  const res = new Array(temps.length).fill(0),
    st = [];
  for (let i = 0; i < temps.length; i++) {
    while (st.length && temps[i] > temps[st[st.length - 1]]) {
      const idx = st.pop();
      res[idx] = i - idx;
    }
    st.push(i);
  }
  return res;
}

module.exports = { dailyTemperatures };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]);
```

**Expected JSON:**

```json
[
  1,
  1,
  4,
  2,
  1,
  1,
  0,
  0
]
```

**Case 2 — Alternate test case**

```js
return dailyTemperatures([30, 40, 50]);
```

**Expected JSON:**

```json
[
  1,
  1,
  0
]
```

**Case 3 — Edge/boundary case**

```js
return dailyTemperatures([30]);
```

**Expected JSON:**

```json
[
  0
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/daily-temperatures-wait-days.md)

**Hinglish:** Temperature higher aaye toh stack ke cooler days pop aur current-day difference answer mein store. Unresolved days zero.

### C035

**Implement Pick Object Utility**

Return a shallow object composed of picked keys. Implement `pick(obj, keys)` and export `{ pick }`.

Level: Beginner

**English:** Copy only requested own keys into a new object.

**Sample solution**

```js
function pick(obj, keys) {
  const out = {};
  for (const k of keys)
    if (Object.prototype.hasOwnProperty.call(obj, k)) out[k] = obj[k];
  return out;
}

module.exports = { pick };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return pick({ a: 1, b: 2, c: 3 }, ['a', 'c']);
```

**Expected JSON:**

```json
{
  "a": 1,
  "c": 3
}
```

**Case 2 — Handles alternate/edge case**

```js
return pick({ a: 1 }, ['missing']);
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return pick({}, ['a']);
```

**Expected JSON:**

```json
{}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-pick-object-utility.md)

**Hinglish:** Keys list iterate karke hasOwn true wali property copy karo. Missing/inherited keys skip.

### C036

**Group Anagrams Together**

Group strings that are anagrams of each other. Implement `groupAnagrams(strs)` and export `{ groupAnagrams }`.

Level: Intermediate

**English:** Sort letters of each word to form a canonical signature, then group by signature.

**Sample solution**

```js
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const k = s.split('').sort().join('');
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(s);
  }
  return Array.from(map.values());
}

module.exports = { groupAnagrams };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']).length;
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return groupAnagrams(['']).length;
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return groupAnagrams([]).length;
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/group-anagrams-together.md)

**Hinglish:** Anagram ke letters sort hone par same key milti hai; Map mein same key ke words collect karo.

### C037

**Implement Omit Object Utility**

Return a new object omitting specified keys. Implement `omit(obj, keys)` and export `{ omit }`.

Level: Beginner

**English:** Make a Set of omitted keys and copy all remaining own enumerable entries.

**Sample solution**

```js
function omit(obj, keys) {
  const drop = new Set(keys);
  const out = {};
  for (const [k, v] of Object.entries(obj)) if (!drop.has(k)) out[k] = v;
  return out;
}

module.exports = { omit };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return omit({ a: 1, b: 2, c: 3 }, ['b']);
```

**Expected JSON:**

```json
{
  "a": 1,
  "c": 3
}
```

**Case 2 — Handles alternate/edge case**

```js
return omit({ a: 1 }, ['a']);
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return omit({ x: 9 }, []);
```

**Expected JSON:**

```json
{
  "x": 9
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-omit-object-utility.md)

**Hinglish:** Remove list Set mein rakho, Object.entries se usme nahi aane wali properties new object mein copy.

### C038

**Top K Frequent Elements**

Return the `k` most frequent elements sorted by frequency descending. Implement `topKFrequent(nums, k)` and export `{ topKFrequent }`.

Level: Intermediate

**English:** Count each number, sort frequency entries descending, and take the first k keys.

**Sample solution**

```js
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map((e) => e[0]);
}

module.exports = { topKFrequent };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return topKFrequent([1, 1, 1, 2, 2, 3], 2);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

**Case 2 — Alternate test case**

```js
return topKFrequent([1], 1);
```

**Expected JSON:**

```json
[
  1
]
```

**Case 3 — Edge/boundary case**

```js
return topKFrequent([5, 5, 5, 1, 2, 2], 2);
```

**Expected JSON:**

```json
[
  5,
  2
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/top-k-frequent-elements.md)

**Hinglish:** Map frequencies count karke highest counts sort karo. First k numbers answer, equal frequency ka tie order contract par.

### C039

**Array Intersection (Unique)**

Find unique elements shared by two arrays. Implement `intersection(a, b)` and export `{ intersection }`.

Level: Beginner

**English:** Build membership Set for second array, then emit each common first-array item once.

**Sample solution**

```js
function intersection(a, b) {
  const setB = new Set(b);
  const out = [];
  const seen = new Set();
  for (const x of a)
    if (setB.has(x) && !seen.has(x)) {
      seen.add(x);
      out.push(x);
    }
  return out;
}

module.exports = { intersection };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return intersection([1, 2, 2, 3], [2, 3, 4]);
```

**Expected JSON:**

```json
[
  2,
  3
]
```

**Case 2 — Handles alternate/edge case**

```js
return intersection([1], [2]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return intersection([], [1]);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/array-intersection-unique.md)

**Hinglish:** Second array Set se membership check karo. Seen Set duplicate common values skip karta hai, first-array order preserve.

### C040

**Subarray Sum Equals K Count**

Count total continuous subarrays whose sum equals `k`. Implement `subarraySum(nums, k)` and export `{ subarraySum }`.

Level: Intermediate

**English:** Accumulate prefix sums; each previously seen sum-k contributes a target-sum subarray.

**Sample solution**

```js
function subarraySum(nums, k) {
  const map = new Map([[0, 1]]);
  let sum = 0,
    count = 0;
  for (const n of nums) {
    sum += n;
    count += map.get(sum - k) || 0;
    map.set(sum, (map.get(sum) || 0) + 1);
  }
  return count;
}

module.exports = { subarraySum };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return subarraySum([1, 1, 1], 2);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return subarraySum([1, 2, 3], 3);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return subarraySum([1], 0);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/subarray-sum-equals-k-count.md)

**Hinglish:** Current prefix minus k agar pehle mila tha toh uske baad ka subarray sum k hai. Map count se sab matches add.

### C041

**Array Difference**

Return values from array A not present in array B. Implement `difference(a, b)` and export `{ difference }`.

Level: Beginner

**English:** Filter the first array against a membership Set of the second.

**Sample solution**

```js
function difference(a, b) {
  const setB = new Set(b);
  return a.filter((x) => !setB.has(x));
}

module.exports = { difference };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return difference([1, 2, 3, 4], [2, 4]);
```

**Expected JSON:**

```json
[
  1,
  3
]
```

**Case 2 — Handles alternate/edge case**

```js
return difference([1, 2], [1, 2]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return difference([5], []);
```

**Expected JSON:**

```json
[
  5
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/array-difference.md)

**Hinglish:** B ka Set banao aur A mein jo B mein nahi unhe retain karo; A ke remaining duplicates preserve.

### C042

**Longest Common Prefix**

Find longest shared prefix among an array of strings. Implement `longestCommonPrefix(strs)` and export `{ longestCommonPrefix }`.

Level: Beginner

**English:** Shrink the initial word's prefix until every subsequent word starts with it.

**Sample solution**

```js
function longestCommonPrefix(strs) {
  if (!strs.length) return '';
  let pre = strs[0];
  for (let i = 1; i < strs.length; i++)
    while (!strs[i].startsWith(pre)) pre = pre.slice(0, -1);
  return pre;
}

module.exports = { longestCommonPrefix };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return longestCommonPrefix(['flower', 'flow', 'flight']);
```

**Expected JSON:**

```json
"fl"
```

**Case 2 — Alternate test case**

```js
return longestCommonPrefix(['dog', 'racecar', 'car']);
```

**Expected JSON:**

```json
""
```

**Case 3 — Edge/boundary case**

```js
return longestCommonPrefix([]);
```

**Expected JSON:**

```json
""
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-common-prefix.md)

**Hinglish:** First string prefix maan kar next words test karo; mismatch par last character hatao until common.

### C043

**Unique Array Elements By Key**

Deduplicate an array using a selector key or callback. Implement `uniqBy(arr, by)` and export `{ uniqBy }`.

Level: Beginner

**English:** Derive a deduplication key for each value; retain the first occurrence of each key.

**Sample solution**

```js
function uniqBy(arr, by) {
  const seen = new Set();
  const res = [];
  for (const item of arr) {
    const k = typeof by === 'function' ? by(item) : item[by];
    if (!seen.has(k)) {
      seen.add(k);
      res.push(item);
    }
  }
  return res;
}

module.exports = { uniqBy };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return uniqBy([{ id: 1 }, { id: 2 }, { id: 1 }], 'id').length;
```

**Expected JSON:**

```json
2
```

**Case 2 — Handles alternate/edge case**

```js
return uniqBy([1.1, 1.9, 2.2], Math.floor);
```

**Expected JSON:**

```json
[
  1.1,
  2.2
]
```

**Case 3 — Handles minimal/empty case**

```js
return uniqBy([], 'id');
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/unique-array-elements-by-key.md)

**Hinglish:** Callback/property se unique key banao. Seen Set mein absent key ki first item output mein push.

### C044

**Find Missing Number in 0..N**

Return the single missing number from range `[0, n]`. Implement `missingNumber(nums)` and export `{ missingNumber }`.

Level: Beginner

**English:** Compute sum of integers 0 through n, subtract every input, and return the difference.

**Sample solution**

```js
function missingNumber(nums) {
  const n = nums.length;
  let expected = (n * (n + 1)) / 2;
  for (const x of nums) expected -= x;
  return expected;
}

module.exports = { missingNumber };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return missingNumber([3, 0, 1]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return missingNumber([0, 1]);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]);
```

**Expected JSON:**

```json
8
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-missing-number-in-0-n.md)

**Hinglish:** Expected n*(n+1)/2 se array ka actual sum subtract karne par missing number milta hai.

### C045

**Practice implementation of Array Map Function**

Write `myMap(arr, cb)` mirroring `Array.prototype.map` behavior. Implement `myMap(arr, cb)` and export `{ myMap }`.

Level: Beginner

**English:** Snapshot initial length and map only present indices into a fresh sparse array.

**Sample solution**

```js
function myMap(arr, cb) {
  const length = arr.length;
  const out = new Array(length);
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++) if (i in arr) out[i] = cb(arr[i], i, arr);
  return out;
}

module.exports = { myMap };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Supports ordinary arrays; snapshots initial length, skips absent indices, preserves holes. Not a generic species-aware native polyfill.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return myMap([1, 2, 3], (x, i) => x * 2 + i);
```

**Expected JSON:**

```json
[
  2,
  5,
  8
]
```

**Case 2 — Handles alternate/edge case**

```js
return myMap([], (x) => x);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return myMap(['a', 'b'], (s) => s.toUpperCase());
```

**Expected JSON:**

```json
[
  "A",
  "B"
]
```

**Case 4 — Additional boundary regression**

```js
const a = [1, , 3];
const r = myMap(a, (v, i) => {
  if (i === 0) a.push(4);
  return v * 2;
});
return [r.length, 1 in r, r[2]];
```

**Expected JSON:**

```json
[
  3,
  false,
  6
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-array-map-function.md)

**Hinglish:** arr length pehle save karo, holes skip aur corresponding output indices preserve. Callback result same position par.

### C046

**Find Single Unique Element (XOR)**

Every element appears twice except one — find it in O(1) space. Implement `singleNumber(nums)` and export `{ singleNumber }`.

Level: Beginner

**English:** XOR all integers; equal pairs cancel and remaining value survives.

**Sample solution**

```js
function singleNumber(nums) {
  return nums.reduce((a, b) => a ^ b, 0);
}

module.exports = { singleNumber };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return singleNumber([2, 2, 1]);
```

**Expected JSON:**

```json
1
```

**Case 2 — Alternate test case**

```js
return singleNumber([4, 1, 2, 1, 2]);
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return singleNumber([7]);
```

**Expected JSON:**

```json
7
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-single-unique-element-xor.md)

**Hinglish:** a XOR a =0 aur a XOR 0=a, isliye pair values cancel hoke unique 32-bit number bachta hai.

### C047

**Practice implementation of Array Filter Function**

Write `myFilter(arr, cb)` returning matching items. Implement `myFilter(arr, cb)` and export `{ myFilter }`.

Level: Beginner

**English:** Visit present indices, capture original value before callback, and append accepted items.

**Sample solution**

```js
function myFilter(arr, cb) {
  const length = arr.length,
    out = [];
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++)
    if (i in arr) {
      const v = arr[i];
      if (cb(v, i, arr)) out.push(v);
    }
  return out;
}

module.exports = { myFilter };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Ordinary arrays; skips absent indices and retains the value before callback mutation.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return myFilter([1, 2, 3, 4], (x) => x % 2 === 0);
```

**Expected JSON:**

```json
[
  2,
  4
]
```

**Case 2 — Handles alternate/edge case**

```js
return myFilter([1, 3], (x) => x > 5);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return myFilter(['js', 'go'], (s, i) => i === 1);
```

**Expected JSON:**

```json
[
  "go"
]
```

**Case 4 — Additional boundary regression**

```js
const a = [1, , 3];
return myFilter(a, (v, i) => {
  if (i === 0) a[0] = 9;
  return true;
});
```

**Expected JSON:**

```json
[
  1,
  3
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-array-filter-function.md)

**Hinglish:** Array hole skip, value callback se pehle save. Predicate true ho toh wahi captured value result mein push.

### C048

**Majority Element (> n/2 Times)**

Find the majority element appearing more than floor(n/2) times using Boyer-Moore. Implement `majorityElement(nums)` and export `{ majorityElement }`.

Level: Beginner

**English:** Use Boyer-Moore cancellation to retain a majority candidate under the guaranteed-majority contract.

**Sample solution**

```js
function majorityElement(nums) {
  let cand = null,
    cnt = 0;
  for (const n of nums) {
    if (cnt === 0) cand = n;
    cnt += n === cand ? 1 : -1;
  }
  return cand;
}

module.exports = { majorityElement };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return majorityElement([3, 2, 3]);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return majorityElement([2, 2, 1, 1, 1, 2, 2]);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return majorityElement([9]);
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/majority-element-n-2-times.md)

**Hinglish:** Different value par count decrement, zero count par naya candidate. Guaranteed majority cancellation ke baad candidate hi bachta hai.

### C049

**Practice implementation of Array Reduce Function**

Implement `myReduce(arr, cb, initialValue)` handling omitted initialValue. Implement `myReduce(arr, cb, init)` and export `{ myReduce }`.

Level: Intermediate

**English:** Use explicit initial accumulator or first present element, then invoke callback over remaining present indices.

**Sample solution**

```js
function myReduce(arr, cb, init) {
  const length = arr.length;
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  let i = 0,
    acc = init;
  if (arguments.length < 3) {
    while (i < length && !(i in arr)) i++;
    if (i === length) throw new TypeError('No initial or present element');
    acc = arr[i++];
  }
  for (; i < length; i++) if (i in arr) acc = cb(acc, arr[i], i, arr);
  return acc;
}

module.exports = { myReduce };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Ordinary arrays; skips absent indices and throws if no initial value and no present element.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return myReduce([1, 2, 3, 4], (a, b) => a + b, 0);
```

**Expected JSON:**

```json
10
```

**Case 2 — Handles alternate/edge case**

```js
return myReduce([2, 3, 4], (a, b) => a * b);
```

**Expected JSON:**

```json
24
```

**Case 3 — Handles minimal/empty case**

```js
return myReduce([], (a, b) => a + b, 5);
```

**Expected JSON:**

```json
5
```

**Case 4 — Additional boundary regression**

```js
let throws = false;
try {
  myReduce(new Array(3), (a, b) => a + b);
} catch (e) {
  throws = e instanceof TypeError;
}
return [myReduce([, 2, , 4], (a, b) => a + b), throws];
```

**Expected JSON:**

```json
[
  6,
  true
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-array-reduce-function.md)

**Hinglish:** Initial argument ho toh use lo; nahi toh first existing slot. Empty without initial error; holes skip karke accumulator update.

### C050

**Remove Duplicates From Sorted Array Length**

Deduplicate sorted array in-place and return new unique length. Implement `removeDuplicates(nums)` and export `{ removeDuplicates }`.

Level: Beginner

**English:** Keep a write pointer for distinct values in sorted array and return the new logical length.

**Sample solution**

```js
function removeDuplicates(nums) {
  if (!nums.length) return 0;
  let w = 1;
  for (let i = 1; i < nums.length; i++)
    if (nums[i] !== nums[i - 1]) nums[w++] = nums[i];
  return w;
}

module.exports = { removeDuplicates };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return removeDuplicates([1, 1, 2]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]);
```

**Expected JSON:**

```json
5
```

**Case 3 — Edge/boundary case**

```js
return removeDuplicates([]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/remove-duplicates-from-sorted-array-length.md)

**Hinglish:** Sorted adjacent duplicates skip karo; unique value write index par overwrite aur final write count return.

### C051

**Two Sum II (1-Indexed Sorted Array)**

Return 1-based indices `[i, j]` adding to `target` in sorted array. Implement `twoSumSorted(nums, target)` and export `{ twoSumSorted }`.

Level: Intermediate

**English:** Use two pointers on sorted input, adjusting based on sum; convert zero-based indices to one-based.

**Sample solution**

```js
function twoSumSorted(nums, target) {
  let l = 0,
    r = nums.length - 1;
  while (l < r) {
    const s = nums[l] + nums[r];
    if (s === target) return [l + 1, r + 1];
    if (s < target) l++;
    else r--;
  }
  return [];
}

module.exports = { twoSumSorted };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return twoSumSorted([2, 7, 11, 15], 9);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

**Case 2 — Alternate test case**

```js
return twoSumSorted([2, 3, 4], 6);
```

**Expected JSON:**

```json
[
  1,
  3
]
```

**Case 3 — Edge/boundary case**

```js
return twoSumSorted([-1, 0], -1);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/two-sum-ii-1-indexed-sorted-array.md)

**Hinglish:** Sum chhota toh left badhao, bada toh right ghatao. Match par indices mein 1 add karke return.

### C052

**Build URL Query String**

Serialize key-value object pairs into an encoded query string. Implement `buildQuery(obj)` and export `{ buildQuery }`.

Level: Beginner

**English:** Filter nullish values and URL-encode each key/value pair before joining with separators.

**Sample solution**

```js
function buildQuery(obj) {
  return Object.entries(obj)
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(v))
    .join('&');
}

module.exports = { buildQuery };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return buildQuery({ q: 'react js', page: 2 });
```

**Expected JSON:**

```json
"q=react%20js&page=2"
```

**Case 2 — Handles alternate/edge case**

```js
return buildQuery({ a: 1, b: undefined });
```

**Expected JSON:**

```json
"a=1"
```

**Case 3 — Handles minimal/empty case**

```js
return buildQuery({});
```

**Expected JSON:**

```json
""
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/build-url-query-string.md)

**Hinglish:** Null/undefined ignore, key aur value encodeURIComponent se encode karke name=value format mein & se join.

### C053

**Squares of a Sorted Array**

Return squares of sorted numbers (possibly negative) in sorted order in O(n). Implement `sortedSquares(nums)` and export `{ sortedSquares }`.

Level: Beginner

**English:** Compare absolute values at both ends and fill largest squared values from the end.

**Sample solution**

```js
function sortedSquares(nums) {
  const res = new Array(nums.length);
  let l = 0,
    r = nums.length - 1,
    p = r;
  while (l <= r) {
    if (Math.abs(nums[l]) > Math.abs(nums[r])) res[p--] = nums[l] * nums[l++];
    else res[p--] = nums[r] * nums[r--];
  }
  return res;
}

module.exports = { sortedSquares };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return sortedSquares([-4, -1, 0, 3, 10]);
```

**Expected JSON:**

```json
[
  0,
  1,
  9,
  16,
  100
]
```

**Case 2 — Alternate test case**

```js
return sortedSquares([-7, -3, 2, 3, 11]);
```

**Expected JSON:**

```json
[
  4,
  9,
  9,
  49,
  121
]
```

**Case 3 — Edge/boundary case**

```js
return sortedSquares([0]);
```

**Expected JSON:**

```json
[
  0
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/squares-of-a-sorted-array.md)

**Hinglish:** Negative side ka square bada ho sakta hai. Dono absolute compare, bigger square last unused position mein.

### C054

**Convert camelCase to snake_case**

Convert a camelCase identifier string into snake_case. Implement `toSnakeCase(str)` and export `{ toSnakeCase }`.

Level: Beginner

**English:** Insert underscores between lowercase/digit and uppercase transitions, then lowercase.

**Sample solution**

```js
function toSnakeCase(str) {
  return String(str)
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .toLowerCase();
}

module.exports = { toSnakeCase };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return toSnakeCase('userFirstName');
```

**Expected JSON:**

```json
"user_first_name"
```

**Case 2 — Handles alternate/edge case**

```js
return toSnakeCase('apiV2Url');
```

**Expected JSON:**

```json
"api_v2_url"
```

**Case 3 — Handles minimal/empty case**

```js
return toSnakeCase('simple');
```

**Expected JSON:**

```json
"simple"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/convert-camelcase-to-snake-case.md)

**Hinglish:** Camel case transition par underscore insert aur text lowercase karo; acronym edge cases simplified contract hain.

### C055

**Evaluate Reverse Polish Notation**

Evaluate postfix arithmetic expression tokens array. Implement `evalRPN(tokens)` and export `{ evalRPN }`.

Level: Intermediate

**English:** Push operands; for operators pop right then left, perform arithmetic, truncating integer division.

**Sample solution**

```js
function evalRPN(tokens) {
  const st = [];
  for (const t of tokens) {
    if (t === '+' || t === '-' || t === '*' || t === '/') {
      const b = st.pop(),
        a = st.pop();
      if (t === '+') st.push(a + b);
      else if (t === '-') st.push(a - b);
      else if (t === '*') st.push(a * b);
      else st.push(Math.trunc(a / b));
    } else st.push(Number(t));
  }
  return st[0];
}

module.exports = { evalRPN };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return evalRPN(['2', '1', '+', '3', '*']);
```

**Expected JSON:**

```json
9
```

**Case 2 — Alternate test case**

```js
return evalRPN(['4', '13', '5', '/', '+']);
```

**Expected JSON:**

```json
6
```

**Case 3 — Edge/boundary case**

```js
return evalRPN(['10']);
```

**Expected JSON:**

```json
10
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/evaluate-reverse-polish-notation.md)

**Hinglish:** Numbers stack mein push. Operator mile toh b phir a pop, a op b push. Division zero ki taraf truncate.

### C056

**Convert snake_case to camelCase**

Convert a snake_case identifier into camelCase. Implement `toCamelCase(str)` and export `{ toCamelCase }`.

Level: Beginner

**English:** Replace underscore followed by a lowercase letter/digit with its uppercase form.

**Sample solution**

```js
function toCamelCase(str) {
  return String(str).replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
}

module.exports = { toCamelCase };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return toCamelCase('user_first_name');
```

**Expected JSON:**

```json
"userFirstName"
```

**Case 2 — Handles alternate/edge case**

```js
return toCamelCase('max_retry_2');
```

**Expected JSON:**

```json
"maxRetry2"
```

**Case 3 — Handles minimal/empty case**

```js
return toCamelCase('hello');
```

**Expected JSON:**

```json
"hello"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/convert-snake-case-to-camelcase.md)

**Hinglish:** Regex underscore-next character match karta hai; underscore remove aur character uppercase, snake_case -> snakeCase.

### C057

**Jump Game Reachability**

Determine if you can reach the last index from index 0. Implement `canJump(nums)` and export `{ canJump }`.

Level: Intermediate

**English:** Maintain farthest reachable index; fail if a position exceeds it.

**Sample solution**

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

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return canJump([2, 3, 1, 1, 4]);
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return canJump([3, 2, 1, 0, 4]);
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return canJump([0]);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/jump-game-reachability.md)

**Hinglish:** Har reachable i se i+nums[i] max update karo. i reach se aage hua toh gap cross nahi kar sakte.

### C058

**Compact Array (Strip Falsy)**

Remove `false`, `null`, `0`, `""`, `undefined`, and `NaN` from an array. Implement `compact(arr)` and export `{ compact }`.

Level: Beginner

**English:** Use Boolean truthiness as the filter predicate.

**Sample solution**

```js
function compact(arr) {
  return arr.filter(Boolean);
}

module.exports = { compact };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return compact([0, 1, false, 2, '', 3, null, undefined, NaN]);
```

**Expected JSON:**

```json
[
  1,
  2,
  3
]
```

**Case 2 — Handles alternate/edge case**

```js
return compact([false, null]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return compact(['a']);
```

**Expected JSON:**

```json
[
  "a"
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/compact-array-strip-falsy.md)

**Hinglish:** Boolean false wale 0, false, null, undefined, NaN aur empty string remove; baaki values preserve.

### C059

**Spiral Matrix Traversal**

Return elements of an m×n matrix in clockwise spiral order. Implement `spiralOrder(mat)` and export `{ spiralOrder }`.

Level: Intermediate

**English:** Traverse matrix boundaries clockwise and shrink top/right/bottom/left until they cross.

**Sample solution**

```js
function spiralOrder(mat) {
  if (!mat.length) return [];
  const out = [];
  let top = 0,
    bot = mat.length - 1,
    left = 0,
    right = mat[0].length - 1;
  while (top <= bot && left <= right) {
    for (let c = left; c <= right; c++) out.push(mat[top][c]);
    top++;
    for (let r = top; r <= bot; r++) out.push(mat[r][right]);
    right--;
    if (top <= bot) {
      for (let c = right; c >= left; c--) out.push(mat[bot][c]);
      bot--;
    }
    if (left <= right) {
      for (let r = bot; r >= top; r--) out.push(mat[r][left]);
      left++;
    }
  }
  return out;
}

module.exports = { spiralOrder };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return spiralOrder([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]);
```

**Expected JSON:**

```json
[
  1,
  2,
  3,
  6,
  9,
  8,
  7,
  4,
  5
]
```

**Case 2 — Alternate test case**

```js
return spiralOrder([
  [1, 2],
  [3, 4],
]);
```

**Expected JSON:**

```json
[
  1,
  2,
  4,
  3
]
```

**Case 3 — Edge/boundary case**

```js
return spiralOrder([[7]]);
```

**Expected JSON:**

```json
[
  7
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/spiral-matrix-traversal.md)

**Hinglish:** Top row, right column, bottom reverse, left reverse visit karo; boundaries update se duplicate traversal avoid.

### C060

**Implement Array Zip**

Combine elements from two arrays index-by-index into pairs. Implement `zip(a, b)` and export `{ zip }`.

Level: Beginner

**English:** Pair aligned positions until the longer input ends, filling missing/nullish entries with null.

**Sample solution**

```js
function zip(a, b) {
  const len = Math.max(a.length, b.length);
  const out = [];
  for (let i = 0; i < len; i++) out.push([a[i] ?? null, b[i] ?? null]);
  return out;
}

module.exports = { zip };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return zip(['a', 'b'], [1, 2]);
```

**Expected JSON:**

```json
[
  [
    "a",
    1
  ],
  [
    "b",
    2
  ]
]
```

**Case 2 — Handles alternate/edge case**

```js
return zip([1], [2, 3]);
```

**Expected JSON:**

```json
[
  [
    1,
    2
  ],
  [
    null,
    3
  ]
]
```

**Case 3 — Handles minimal/empty case**

```js
return zip([], []);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-array-zip.md)

**Hinglish:** Dono arrays max length tak index-wise pair; missing ya undefined/null ke liye null placeholder.

### C061

**Rotate Square Matrix 90° Clockwise**

Rotate an n×n 2D matrix 90 degrees clockwise in-place. Implement `rotateMatrix(m)` and export `{ rotateMatrix }`.

Level: Intermediate

**English:** Transpose square matrix across diagonal, then reverse each row for clockwise rotation.

**Sample solution**

```js
function rotateMatrix(m) {
  const n = m.length;
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) [m[i][j], m[j][i]] = [m[j][i], m[i][j]];
  for (let i = 0; i < n; i++) m[i].reverse();
  return m;
}

module.exports = { rotateMatrix };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return rotateMatrix([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]);
```

**Expected JSON:**

```json
[
  [
    7,
    4,
    1
  ],
  [
    8,
    5,
    2
  ],
  [
    9,
    6,
    3
  ]
]
```

**Case 2 — Alternate test case**

```js
return rotateMatrix([
  [1, 2],
  [3, 4],
]);
```

**Expected JSON:**

```json
[
  [
    3,
    1
  ],
  [
    4,
    2
  ]
]
```

**Case 3 — Edge/boundary case**

```js
return rotateMatrix([[5]]);
```

**Expected JSON:**

```json
[
  [
    5
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/rotate-square-matrix-90-clockwise.md)

**Hinglish:** m[i][j] aur m[j][i] swap transpose; har row reverse se 90-degree clockwise rotation in-place.

### C062

**Partition Array by Predicate**

Split array into `[truthyItems, falsyItems]` using a predicate. Implement `partition(arr, pred)` and export `{ partition }`.

Level: Beginner

**English:** Evaluate each element once and append to pass or fail array in order.

**Sample solution**

```js
function partition(arr, pred) {
  const pass = [],
    fail = [];
  for (const x of arr) (pred(x) ? pass : fail).push(x);
  return [pass, fail];
}

module.exports = { partition };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return partition([1, 2, 3, 4], (x) => x % 2 === 0);
```

**Expected JSON:**

```json
[
  [
    2,
    4
  ],
  [
    1,
    3
  ]
]
```

**Case 2 — Handles alternate/edge case**

```js
return partition([], () => true);
```

**Expected JSON:**

```json
[
  [],
  []
]
```

**Case 3 — Handles minimal/empty case**

```js
return partition([5, 6], (x) => x > 10);
```

**Expected JSON:**

```json
[
  [],
  [
    5,
    6
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/partition-array-by-predicate.md)

**Hinglish:** Har element ka predicate check karo; true ho toh first bucket mein, false toh second. Dono mein original relative order same rahega.

### C063

**Set Matrix Zeroes In-Place**

If an element is 0, set its entire row and column to 0. Implement `setZeroes(m)` and export `{ setZeroes }`.

Level: Intermediate

**English:** Collect zero rows/columns before editing; then zero cells whose row or column is marked.

**Sample solution**

```js
function setZeroes(m) {
  const rows = new Set(),
    cols = new Set();
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m[0].length; c++)
      if (m[r][c] === 0) {
        rows.add(r);
        cols.add(c);
      }
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m[0].length; c++)
      if (rows.has(r) || cols.has(c)) m[r][c] = 0;
  return m;
}

module.exports = { setZeroes };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return setZeroes([
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
]);
```

**Expected JSON:**

```json
[
  [
    1,
    0,
    1
  ],
  [
    0,
    0,
    0
  ],
  [
    1,
    0,
    1
  ]
]
```

**Case 2 — Alternate test case**

```js
return setZeroes([[0, 1]]);
```

**Expected JSON:**

```json
[
  [
    0,
    0
  ]
]
```

**Case 3 — Edge/boundary case**

```js
return setZeroes([[1]]);
```

**Expected JSON:**

```json
[
  [
    1
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/set-matrix-zeroes-in-place.md)

**Hinglish:** Pehle original zeros ki rows/cols Set mein store. Second pass marked row/col zero karo; new zeros propagation issue avoid.

### C064

**Clamp Number Within Bounds**

Clamp a number inside inclusive `[min, max]` bounds. Implement `clamp(n, min, max)` and export `{ clamp }`.

Level: Beginner

**English:** Clamp from below with max and above with min.

**Sample solution**

```js
function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

module.exports = { clamp };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [clamp(15, 0, 10), clamp(-5, 0, 10), clamp(6, 0, 10)];
```

**Expected JSON:**

```json
[
  10,
  0,
  6
]
```

**Case 2 — Handles alternate/edge case**

```js
return clamp(5, 5, 5);
```

**Expected JSON:**

```json
5
```

**Case 3 — Handles minimal/empty case**

```js
return clamp(-2, -10, -5);
```

**Expected JSON:**

```json
-5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/clamp-number-within-bounds.md)

**Hinglish:** Math.max(n,min) lower bound ensure, Math.min(...,max) upper bound cap karta hai.

### C065

**Count Number of Islands (Grid DFS)**

Count islands of `'1'` connected horizontally/vertically in 2D grid. Implement `numIslands(grid)` and export `{ numIslands }`.

Level: Intermediate

**English:** Scan the grid; each unseen land cell starts DFS that marks its connected four-neighbor island.

**Sample solution**

```js
function numIslands(grid) {
  const g = grid.map((r) => [...r]);
  let cnt = 0;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] !== '1')
      return;
    g[r][c] = '0';
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++)
      if (g[r][c] === '1') {
        cnt++;
        dfs(r, c);
      }
  return cnt;
}

module.exports = { numIslands };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return numIslands([
  ['1', '1', '0', '0'],
  ['1', '1', '0', '0'],
  ['0', '0', '1', '0'],
  ['0', '0', '0', '1'],
]);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return numIslands([['0', '0']]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return numIslands([['1']]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-number-of-islands-grid-dfs.md)

**Hinglish:** Grid copy par '1' mile toh count++, DFS four directions se connected land '0' mark. Ek island ek count.

### C066

**Count Occurrences (countBy)**

Count frequencies grouped by property or callback. Implement `countBy(arr, by)` and export `{ countBy }`.

Level: Beginner

**English:** Derive the group key per item and increment its frequency in a prototype-less record.

**Sample solution**

```js
function countBy(arr, by) {
  const counts = Object.create(null);
  for (const x of arr) {
    const k = typeof by === 'function' ? by(x) : x[by];
    counts[k] = (counts[k] ?? 0) + 1;
  }
  return counts;
}

module.exports = { countBy };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Returns a null-prototype dictionary.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return countBy(['js', 'react', 'js'], (x) => x);
```

**Expected JSON:**

```json
{
  "js": 2,
  "react": 1
}
```

**Case 2 — Handles alternate/edge case**

```js
return countBy([6.1, 4.2, 6.3], Math.floor);
```

**Expected JSON:**

```json
{
  "4": 1,
  "6": 2
}
```

**Case 3 — Handles minimal/empty case**

```js
return countBy([], (x) => x);
```

**Expected JSON:**

```json
{}
```

**Case 4 — Additional boundary regression**

```js
const result = countBy(['constructor', '__proto__', 'constructor'], (x) => x);
return [result.constructor, result.__proto__];
```

**Expected JSON:**

```json
[
  2,
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-occurrences-countby.md)

**Hinglish:** Property/callback se key nikaal kar count +1. Null prototype constructor jaise names ko normal keys rakhta hai.

### C067

**Longest Consecutive Sequence**

Find length of longest consecutive integer sequence in O(n). Implement `longestConsecutive(nums)` and export `{ longestConsecutive }`.

Level: Intermediate

**English:** Put values in a Set; explore runs only from numbers without a predecessor.

**Sample solution**

```js
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const n of set) {
    if (!set.has(n - 1)) {
      let cur = n,
        len = 1;
      while (set.has(cur + 1)) {
        cur++;
        len++;
      }
      best = Math.max(best, len);
    }
  }
  return best;
}

module.exports = { longestConsecutive };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return longestConsecutive([100, 4, 200, 1, 3, 2]);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return longestConsecutive([]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]);
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-consecutive-sequence.md)

**Hinglish:** Jiska n-1 absent hai wahi sequence start hai. n+1 consecutive check until missing; longest length track.

### C068

**Invert Object Keys and Values**

Swap keys and values of a plain object. Implement `invertObject(obj)` and export `{ invertObject }`.

Level: Beginner

**English:** Swap enumerable object values and keys in a new record, with later collisions overwriting.

**Sample solution**

```js
function invertObject(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[String(v)] = k;
  return out;
}

module.exports = { invertObject };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return invertObject({ a: 1, b: 2 });
```

**Expected JSON:**

```json
{
  "1": "a",
  "2": "b"
}
```

**Case 2 — Handles alternate/edge case**

```js
return invertObject({ x: 'y' });
```

**Expected JSON:**

```json
{
  "y": "x"
}
```

**Case 3 — Handles minimal/empty case**

```js
return invertObject({});
```

**Expected JSON:**

```json
{}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/invert-object-keys-and-values.md)

**Hinglish:** Har original value string key banao aur original key value. Same value multiple ho toh last mapping wins.

### C069

**Convert Roman Numeral to Integer**

Parse Roman numeral string `I, V, X, L, C, D, M` into integer. Implement `romanToInt(s)` and export `{ romanToInt }`.

Level: Beginner

**English:** Map Roman symbols to values; subtract a symbol when its successor is larger, otherwise add.

**Sample solution**

```js
function romanToInt(s) {
  const m = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let tot = 0;
  for (let i = 0; i < s.length; i++)
    tot += m[s[i]] < (m[s[i + 1]] || 0) ? -m[s[i]] : m[s[i]];
  return tot;
}

module.exports = { romanToInt };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [romanToInt('III'), romanToInt('MCMXCIV')];
```

**Expected JSON:**

```json
[
  3,
  1994
]
```

**Case 2 — Alternate test case**

```js
return romanToInt('LVIII');
```

**Expected JSON:**

```json
58
```

**Case 3 — Edge/boundary case**

```js
return romanToInt('IV');
```

**Expected JSON:**

```json
4
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/convert-roman-numeral-to-integer.md)

**Hinglish:** IV mein I smaller before V hai toh -1+5; general scan next value bada ho toh subtract, otherwise add.

### C070

**Map Over Object Values**

Create a new object transforming every value with callback `(val, key)`. Implement `mapValues(obj, fn)` and export `{ mapValues }`.

Level: Beginner

**English:** Apply the mapper to each own enumerable value while retaining its key.

**Sample solution**

```js
function mapValues(obj, fn) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[k] = fn(v, k);
  return out;
}

module.exports = { mapValues };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return mapValues({ a: 1, b: 2 }, (v) => v * 10);
```

**Expected JSON:**

```json
{
  "a": 10,
  "b": 20
}
```

**Case 2 — Handles alternate/edge case**

```js
return mapValues({ x: 'hi' }, (v, k) => k + ':' + v);
```

**Expected JSON:**

```json
{
  "x": "x:hi"
}
```

**Case 3 — Handles minimal/empty case**

```js
return mapValues({}, (v) => v);
```

**Expected JSON:**

```json
{}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/map-over-object-values.md)

**Hinglish:** Object.entries iterate, fn(value,key) result same original key ke under new object mein store.

### C071

**Convert Integer to Roman Numeral**

Convert positive integer (1..3999) into Roman numeral representation. Implement `intToRoman(num)` and export `{ intToRoman }`.

Level: Intermediate

**English:** Greedily emit descending Roman denominations including subtractive pairs.

**Sample solution**

```js
function intToRoman(num) {
  const pairs = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let out = '';
  for (const [v, sym] of pairs)
    while (num >= v) {
      out += sym;
      num -= v;
    }
  return out;
}

module.exports = { intToRoman };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [intToRoman(3), intToRoman(1994)];
```

**Expected JSON:**

```json
[
  "III",
  "MCMXCIV"
]
```

**Case 2 — Alternate test case**

```js
return intToRoman(58);
```

**Expected JSON:**

```json
"LVIII"
```

**Case 3 — Edge/boundary case**

```js
return intToRoman(9);
```

**Expected JSON:**

```json
"IX"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/convert-integer-to-roman-numeral.md)

**Hinglish:** Largest possible Roman unit repeatedly append aur remainder subtract; 900 CM jaise special pairs list mein included.

### C072

**Transform Object Keys**

Transform every key in a plain object using callback `(val, key)`. Implement `mapKeys(obj, fn)` and export `{ mapKeys }`.

Level: Beginner

**English:** Compute a new key for each entry from its value and key, keeping the original value.

**Sample solution**

```js
function mapKeys(obj, fn) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[fn(v, k)] = v;
  return out;
}

module.exports = { mapKeys };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return mapKeys({ a: 1, b: 2 }, (_, k) => k.toUpperCase());
```

**Expected JSON:**

```json
{
  "A": 1,
  "B": 2
}
```

**Case 2 — Handles alternate/edge case**

```js
return mapKeys({ x: 9 }, (v, k) => k + v);
```

**Expected JSON:**

```json
{
  "x9": 9
}
```

**Case 3 — Handles minimal/empty case**

```js
return mapKeys({}, (v, k) => k);
```

**Expected JSON:**

```json
{}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/transform-object-keys.md)

**Hinglish:** Callback key map karta hai, value unchanged. Key conflict par later assignment overwrite kar sakta hai.

### C073

**Find Kth Largest Element**

Return the `k`th largest element (not distinct) in unsorted array. Implement `findKthLargest(nums, k)` and export `{ findKthLargest }`.

Level: Intermediate

**English:** Sort a copy descending and select index k-1.

**Sample solution**

```js
function findKthLargest(nums, k) {
  return [...nums].sort((a, b) => b - a)[k - 1];
}

module.exports = { findKthLargest };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findKthLargest([3, 2, 1, 5, 6, 4], 2);
```

**Expected JSON:**

```json
5
```

**Case 2 — Alternate test case**

```js
return findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4);
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return findKthLargest([1], 1);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-kth-largest-element.md)

**Hinglish:** Original mutate na ho isliye copy sort descending, k-th item zero-based k-1 par milta hai.

### C074

**Escape HTML Special Characters**

Escape `&`, `<`, `>`, `"`, and `'` to safe HTML entities. Implement `escapeHtml(str)` and export `{ escapeHtml }`.

Level: Beginner

**English:** Replace HTML-sensitive characters with their corresponding entity references for text-oriented escaping.

**Sample solution**

```js
function escapeHtml(str) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return String(str).replace(/[&<>"']/g, (m) => map[m]);
}

module.exports = { escapeHtml };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return escapeHtml('<script>"hi"</script>');
```

**Expected JSON:**

```json
"&lt;script&gt;&quot;hi&quot;&lt;/script&gt;"
```

**Case 2 — Handles alternate/edge case**

```js
return escapeHtml('plain text');
```

**Expected JSON:**

```json
"plain text"
```

**Case 3 — Handles minimal/empty case**

```js
return escapeHtml("a & 'b'");
```

**Expected JSON:**

```json
"a &amp; &#39;b&#39;"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/escape-html-special-characters.md)

**Hinglish:** & < > quotes ko entities mein convert karo taaki text markup jaise interpret na ho; every sink ke liye generic security solution nahi.

### C075

**Binary Search Insert Position**

Return index of `target` in sorted array, or sorted insertion index. Implement `searchInsert(nums, target)` and export `{ searchInsert }`.

Level: Beginner

**English:** Binary-search lower bound and return the first index whose value is at least target.

**Sample solution**

```js
function searchInsert(nums, target) {
  let l = 0,
    r = nums.length;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] < target) l = m + 1;
    else r = m;
  }
  return l;
}

module.exports = { searchInsert };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [searchInsert([1, 3, 5, 6], 5), searchInsert([1, 3, 5, 6], 2)];
```

**Expected JSON:**

```json
[
  2,
  1
]
```

**Case 2 — Alternate test case**

```js
return searchInsert([1, 3, 5, 6], 7);
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return searchInsert([], 1);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/binary-search-insert-position.md)

**Hinglish:** Sorted array mein left/right narrow karke pehla >=target index locate, missing target ka insertion point bhi wahi.

### C076

**Format Bytes to Human Size**

Format byte counts into KB, MB, or GB with 1 decimal. Implement `formatBytes(bytes)` and export `{ formatBytes }`.

Level: Beginner

**English:** Scale a finite nonnegative byte count by powers of 1024 and format it with a bounded unit.

**Sample solution**

```js
function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0)
    throw new RangeError('Expected nonnegative finite bytes');
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  let n = bytes,
    i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return n.toFixed(i === 0 ? 0 : 1) + ' ' + units[i];
}

module.exports = { formatBytes };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Uses powers of 1024 with conventional KB labels; IEC-style units would instead be KiB, MiB, etc.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [formatBytes(0), formatBytes(1536), formatBytes(1048576)];
```

**Expected JSON:**

```json
[
  "0 B",
  "1.5 KB",
  "1.0 MB"
]
```

**Case 2 — Handles alternate/edge case**

```js
return formatBytes(500);
```

**Expected JSON:**

```json
"500 B"
```

**Case 3 — Handles minimal/empty case**

```js
return formatBytes(1073741824);
```

**Expected JSON:**

```json
"1.0 GB"
```

**Case 4 — Additional boundary regression**

```js
let invalid = false;
try {
  formatBytes(-1);
} catch (e) {
  invalid = e instanceof RangeError;
}
return [formatBytes(2 ** 50), invalid];
```

**Expected JSON:**

```json
[
  "1.0 PB",
  true
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/format-bytes-to-human-size.md)

**Hinglish:** 1024 se repeatedly divide jab tak suitable unit na aaye; B integer aur larger unit decimal precision, invalid value error.

### C077

**Find Peak Element Index**

Return index of any peak element strictly greater than neighbors. Implement `findPeakElement(nums)` and export `{ findPeakElement }`.

Level: Intermediate

**English:** Compare midpoint to next element and move toward the uphill side until pointers meet.

**Sample solution**

```js
function findPeakElement(nums) {
  let l = 0,
    r = nums.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] < nums[m + 1]) l = m + 1;
    else r = m;
  }
  return l;
}

module.exports = { findPeakElement };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [findPeakElement([1, 2, 3, 1]), findPeakElement([5])];
```

**Expected JSON:**

```json
[
  2,
  0
]
```

**Case 2 — Alternate test case**

```js
return findPeakElement([1, 2, 3, 4]);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return findPeakElement([9, 5, 1]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-peak-element-index.md)

**Hinglish:** m aur m+1 compare, upward slope toh right, downward toh left include mid. Final peak index milta hai.

### C078

**Mask Email Privacy Utility**

Mask email usernames while keeping first/last character and domain visible. Implement `maskEmail(email)` and export `{ maskEmail }`.

Level: Beginner

**English:** Split local part and domain, preserve selected edge characters, replace remaining local characters with asterisks.

**Sample solution**

```js
function maskEmail(email) {
  const [user, domain] = String(email).split('@');
  if (!domain) return email;
  if (user.length <= 2) return user[0] + '*@' + domain;
  return (
    user[0] + '*'.repeat(user.length - 2) + user[user.length - 1] + '@' + domain
  );
}

module.exports = { maskEmail };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return maskEmail('mohit@gmail.com');
```

**Expected JSON:**

```json
"m***t@gmail.com"
```

**Case 2 — Handles alternate/edge case**

```js
return maskEmail('ab@x.io');
```

**Expected JSON:**

```json
"a*@x.io"
```

**Case 3 — Handles minimal/empty case**

```js
return maskEmail('alex@site.in');
```

**Expected JSON:**

```json
"a**x@site.in"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/mask-email-privacy-utility.md)

**Hinglish:** Email username ke edges visible aur beech stars; domain retained. Ye display masking hai, anonymization guarantee nahi.

### C079

**Longest Palindromic Substring**

Return the longest palindromic substring in `s`. Implement `longestPalindrome(s)` and export `{ longestPalindrome }`.

Level: Intermediate

**English:** Expand around every odd and even center; retain the longest valid slice.

**Sample solution**

```js
function longestPalindrome(s) {
  let start = 0,
    len = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      if (r - l + 1 > len) {
        start = l;
        len = r - l + 1;
      }
      l--;
      r++;
    }
  };
  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return s.slice(start, start + len);
}

module.exports = { longestPalindrome };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return longestPalindrome('babad');
```

**Expected JSON:**

```json
"bab"
```

**Case 2 — Alternate test case**

```js
return longestPalindrome('cbbd');
```

**Expected JSON:**

```json
"bb"
```

**Case 3 — Edge/boundary case**

```js
return longestPalindrome('a');
```

**Expected JSON:**

```json
"a"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-palindromic-substring.md)

**Hinglish:** Har index se odd center aur adjacent pair even center expand karo while chars equal. Max length/start track karke substring return.

### C080

**Compare Semantic Versions**

Compare `v1` and `v2` (`1.10.0` vs `1.2.0`), returning `-1`, `0`, or `1`. Implement `compareSemver(a, b)` and export `{ compareSemver }`.

Level: Intermediate

**English:** Parse numeric core and prerelease identifiers; compare precedence using integer-safe comparison, ignore build metadata.

**Sample solution**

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

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- SemVer precedence with optional one/two-component core shorthand normalized to zero; build metadata ignored; invalid input throws SyntaxError.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [compareSemver('1.10.0', '1.2.0'), compareSemver('1.0', '1.0.0')];
```

**Expected JSON:**

```json
[
  1,
  0
]
```

**Case 2 — Handles alternate/edge case**

```js
return compareSemver('0.9.1', '1.0.0');
```

**Expected JSON:**

```json
-1
```

**Case 3 — Handles minimal/empty case**

```js
return compareSemver('2.1.3', '2.1.2');
```

**Expected JSON:**

```json
1
```

**Case 4 — Additional boundary regression**

```js
return [
  compareSemver('1.0.0-rc.10', '1.0.0-rc.2'),
  compareSemver('1.0.0-alpha', '1.0.0'),
  compareSemver('1.0.0+a', '1.0.0+b'),
  compareSemver('9007199254740993.0.0', '9007199254740992.0.0'),
];
```

**Expected JSON:**

```json
[
  1,
  -1,
  0,
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/compare-semantic-versions.md)

**Hinglish:** Version ke main numbers BigInt se compare, prerelease release se lower aur numeric identifiers lexicographic nahi numeric. Build metadata precedence affect nahi.

### C081

**Word Break Dictionary Segmentation**

Return true if string `s` can be segmented into dictionary words. Implement `wordBreak(s, wordDict)` and export `{ wordBreak }`.

Level: Intermediate

**English:** Mark dp[i] true if a prior reachable prefix ends before a dictionary word spanning to i.

**Sample solution**

```js
function wordBreak(s, wordDict) {
  const set = new Set(wordDict),
    dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++)
    for (let j = 0; j < i; j++)
      if (dp[j] && set.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
  return dp[s.length];
}

module.exports = { wordBreak };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return wordBreak('leetcode', ['leet', 'code']);
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']);
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return wordBreak('applepenapple', ['apple', 'pen']);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/word-break-dictionary-segmentation.md)

**Hinglish:** String prefix segmentation DP: agar dp[j] true aur s[j:i] dictionary word hai toh dp[i] true. End reachable answer.

### C082

**Parse Hex Color to RGB**

Convert `#rrggbb` or `#rgb` hex color string into `{ r, g, b }`. Implement `hexToRgb(hex)` and export `{ hexToRgb }`.

Level: Beginner

**English:** Expand 3-digit shorthand, parse hex, and extract red, green, blue bytes with shifts/masks.

**Sample solution**

```js
function hexToRgb(hex) {
  let c = String(hex).replace(/^#/, '');
  if (c.length === 3)
    c = c
      .split('')
      .map((x) => x + x)
      .join('');
  const num = parseInt(c, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

module.exports = { hexToRgb };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return hexToRgb('#7c3aed');
```

**Expected JSON:**

```json
{
  "r": 124,
  "g": 58,
  "b": 237
}
```

**Case 2 — Handles alternate/edge case**

```js
return hexToRgb('#fff');
```

**Expected JSON:**

```json
{
  "r": 255,
  "g": 255,
  "b": 255
}
```

**Case 3 — Handles minimal/empty case**

```js
return hexToRgb('#000000');
```

**Expected JSON:**

```json
{
  "r": 0,
  "g": 0,
  "b": 0
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/parse-hex-color-to-rgb.md)

**Hinglish:** #abc ko aabbcc bana kar integer parse; right shift aur 255 mask se teen channel values.

### C083

**Unique Paths in M×N Grid**

Count unique right/down paths from top-left to bottom-right of m×n grid. Implement `uniquePaths(m, n)` and export `{ uniquePaths }`.

Level: Intermediate

**English:** Use one row of DP initialized to one; each cell adds paths from above and left.

**Sample solution**

```js
function uniquePaths(m, n) {
  const dp = new Array(n).fill(1);
  for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) dp[c] += dp[c - 1];
  return dp[n - 1];
}

module.exports = { uniquePaths };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return uniquePaths(3, 7);
```

**Expected JSON:**

```json
28
```

**Case 2 — Alternate test case**

```js
return uniquePaths(3, 2);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return uniquePaths(1, 1);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/unique-paths-in-m-n-grid.md)

**Hinglish:** Top/left boundaries one path. dp[c] purana upper count aur dp[c-1] current left count add karke total.

### C084

**Convert RGB to Hex Color**

Convert `r, g, b` integers (0–255) into lowercase `#rrggbb` hex. Implement `rgbToHex(r, g, b)` and export `{ rgbToHex }`.

Level: Beginner

**English:** Clamp integral channels to 0-255 and emit two hexadecimal digits per channel.

**Sample solution**

```js
function rgbToHex(r, g, b) {
  const toH = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
  return '#' + toH(r) + toH(g) + toH(b);
}

module.exports = { rgbToHex };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return rgbToHex(124, 58, 237);
```

**Expected JSON:**

```json
"#7c3aed"
```

**Case 2 — Handles alternate/edge case**

```js
return rgbToHex(255, 255, 255);
```

**Expected JSON:**

```json
"#ffffff"
```

**Case 3 — Handles minimal/empty case**

```js
return rgbToHex(0, 15, 255);
```

**Expected JSON:**

```json
"#000fff"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/convert-rgb-to-hex-color.md)

**Hinglish:** RGB values valid range mein clamp, hex string ko length 2 pad aur '#' ke baad concatenate.

### C085

**Minimum Path Sum in Grid**

Find path from top-left to bottom-right minimizing sum of visited cells. Implement `minPathSum(grid)` and export `{ minPathSum }`.

Level: Intermediate

**English:** Accumulate the smallest path total from top or left in a one-dimensional rolling row.

**Sample solution**

```js
function minPathSum(grid) {
  const r = grid.length,
    c = grid[0].length,
    dp = [...grid[0]];
  for (let j = 1; j < c; j++) dp[j] += dp[j - 1];
  for (let i = 1; i < r; i++) {
    dp[0] += grid[i][0];
    for (let j = 1; j < c; j++) dp[j] = grid[i][j] + Math.min(dp[j], dp[j - 1]);
  }
  return dp[c - 1];
}

module.exports = { minPathSum };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minPathSum([
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1],
]);
```

**Expected JSON:**

```json
7
```

**Case 2 — Alternate test case**

```js
return minPathSum([
  [1, 2, 3],
  [4, 5, 6],
]);
```

**Expected JSON:**

```json
12
```

**Case 3 — Edge/boundary case**

```js
return minPathSum([[5]]);
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-path-sum-in-grid.md)

**Hinglish:** First row aur column ka cumulative sum banao. Har next cell mein weight+min(up,left) store karo; aakhri dp lowest path cost hai.

### C086

**Implement Array Paginator**

Return `{ items, page, totalPages }` for a given `page` and `pageSize`. Implement `paginate(arr, page = 1, pageSize = 5)` and export `{ paginate }`.

Level: Beginner

**English:** Calculate page count, clamp page, slice requested segment and report metadata.

**Sample solution**

```js
function paginate(arr, page = 1, pageSize = 5) {
  const totalPages = Math.max(1, Math.ceil(arr.length / pageSize));
  const p = Math.min(Math.max(1, page), totalPages);
  const start = (p - 1) * pageSize;
  return { items: arr.slice(start, start + pageSize), page: p, totalPages };
}

module.exports = { paginate };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return paginate([1, 2, 3, 4, 5], 2, 2);
```

**Expected JSON:**

```json
{
  "items": [
    3,
    4
  ],
  "page": 2,
  "totalPages": 3
}
```

**Case 2 — Handles alternate/edge case**

```js
return paginate([1, 2], 5, 2);
```

**Expected JSON:**

```json
{
  "items": [
    1,
    2
  ],
  "page": 1,
  "totalPages": 1
}
```

**Case 3 — Handles minimal/empty case**

```js
return paginate([], 1, 5);
```

**Expected JSON:**

```json
{
  "items": [],
  "page": 1,
  "totalPages": 1
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-array-paginator.md)

**Hinglish:** Array length/pageSize ceiling se total pages; requested page 1..total bound. Offset se items slice aur page stats.

### C087

**Edit Distance (Levenshtein)**

Compute minimum insert/delete/replace operations to convert `a` into `b`. Implement `minDistance(a, b)` and export `{ minDistance }`.

Level: Advanced

**English:** Compute insertion, deletion, and replacement choices with rolling rows of edit-distance DP.

**Sample solution**

```js
function minDistance(a, b) {
  const m = a.length,
    n = b.length;
  let dp = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const ndp = [i];
    for (let j = 1; j <= n; j++)
      ndp[j] =
        a[i - 1] === b[j - 1]
          ? dp[j - 1]
          : 1 + Math.min(dp[j], ndp[j - 1], dp[j - 1]);
    dp = ndp;
  }
  return dp[n];
}

module.exports = { minDistance };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minDistance('horse', 'ros');
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return minDistance('intention', 'execution');
```

**Expected JSON:**

```json
5
```

**Case 3 — Edge/boundary case**

```js
return minDistance('', 'abc');
```

**Expected JSON:**

```json
3
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/edit-distance-levenshtein.md)

**Hinglish:** Matching char par diagonal value unchanged; mismatch par 1+min(delete,insert,replace). Last cell minimum edits.

### C088

**Count Leaf Values in Nested Object**

Count total primitive leaf values inside a nested object. Implement `countLeaves(obj)` and export `{ countLeaves }`.

Level: Intermediate

**English:** Treat primitive/null as one leaf; recursively total children of each nested container.

**Sample solution**

```js
function countLeaves(obj) {
  if (obj === null || typeof obj !== 'object') return 1;
  let sum = 0;
  for (const v of Object.values(obj)) sum += countLeaves(v);
  return sum;
}

module.exports = { countLeaves };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return countLeaves({ a: 1, b: { c: 2, d: [3, 4] } });
```

**Expected JSON:**

```json
4
```

**Case 2 — Handles alternate/edge case**

```js
return countLeaves({ x: null });
```

**Expected JSON:**

```json
1
```

**Case 3 — Handles minimal/empty case**

```js
return countLeaves({});
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-leaf-values-in-nested-object.md)

**Hinglish:** Object/array values recursively visit karo. Non-object ya null ek leaf, empty container no leaves.

### C089

**Generate Valid Parentheses Combinations**

Generate all well-formed combinations of `n` pairs of parentheses. Implement `generateParenthesis(n)` and export `{ generateParenthesis }`.

Level: Intermediate

**English:** Backtrack with opening and closing counts, allowing closes only when an unmatched opening exists.

**Sample solution**

```js
function generateParenthesis(n) {
  const out = [];
  function dfs(s, open, close) {
    if (s.length === 2 * n) return out.push(s);
    if (open < n) dfs(s + '(', open + 1, close);
    if (close < open) dfs(s + ')', open, close + 1);
  }
  dfs('', 0, 0);
  return out;
}

module.exports = { generateParenthesis };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return generateParenthesis(2);
```

**Expected JSON:**

```json
[
  "(())",
  "()()"
]
```

**Case 2 — Alternate test case**

```js
return generateParenthesis(1);
```

**Expected JSON:**

```json
[
  "()"
]
```

**Case 3 — Edge/boundary case**

```js
return generateParenthesis(3).length;
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/generate-valid-parentheses-combinations.md)

**Hinglish:** Open n tak add; close tab possible jab close<open. Length 2n complete par valid string collect.

### C090

**Diff Changed Keys Between Objects**

Return keys whose values differ between `prev` and `next`. Implement `diffObjects(prev, next)` and export `{ diffObjects }`.

Level: Intermediate

**English:** Union both key sets and report the next value for each strict inequality.

**Sample solution**

```js
function diffObjects(prev, next) {
  const keys = new Set([...Object.keys(prev), ...Object.keys(next)]);
  const diff = {};
  for (const k of keys) if (prev[k] !== next[k]) diff[k] = next[k];
  return diff;
}

module.exports = { diffObjects };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return diffObjects({ a: 1, b: 2 }, { a: 1, b: 9, c: 3 });
```

**Expected JSON:**

```json
{
  "b": 9,
  "c": 3
}
```

**Case 2 — Handles alternate/edge case**

```js
return diffObjects({ a: 1 }, { a: 1 });
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return diffObjects({}, { x: 1 });
```

**Expected JSON:**

```json
{
  "x": 1
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/diff-changed-keys-between-objects.md)

**Hinglish:** Previous aur new object keys combine; differing values ka new value diff mein store, deleted key undefined ho sakta hai.

### C091

**All Subsets (Power Set)**

Return all subsets of a distinct integer array. Implement `subsets(nums)` and export `{ subsets }`.

Level: Intermediate

**English:** Start with empty subset and duplicate existing subsets plus each new element.

**Sample solution**

```js
function subsets(nums) {
  const out = [[]];
  for (const n of nums) {
    const len = out.length;
    for (let i = 0; i < len; i++) out.push([...out[i], n]);
  }
  return out;
}

module.exports = { subsets };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return subsets([1, 2]);
```

**Expected JSON:**

```json
[
  [],
  [
    1
  ],
  [
    2
  ],
  [
    1,
    2
  ]
]
```

**Case 2 — Alternate test case**

```js
return subsets([]);
```

**Expected JSON:**

```json
[
  []
]
```

**Case 3 — Edge/boundary case**

```js
return subsets([1, 2, 3]).length;
```

**Expected JSON:**

```json
8
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/all-subsets-power-set.md)

**Hinglish:** Har element ke liye previous subsets ka snapshot lo, each mein element add karke nayi subset list append.

### C092

**Run Async Tasks Sequentially**

Execute an array of async factory functions one after another and return results array. Implement `runSequential(tasks)` and export `{ runSequential }`.

Level: Intermediate

**English:** Await task functions one by one, storing results in invocation order.

**Sample solution**

```js
async function runSequential(tasks) {
  const out = [];
  for (const t of tasks) out.push(await t());
  return out;
}

module.exports = { runSequential };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return await runSequential([async () => 1, async () => 2, async () => 3]);
```

**Expected JSON:**

```json
[
  1,
  2,
  3
]
```

**Case 2 — Handles alternate/edge case**

```js
return await runSequential([]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return await runSequential([() => 10]);
```

**Expected JSON:**

```json
[
  10
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/run-async-tasks-sequentially.md)

**Hinglish:** for-of mein await t() next task start hone se pehle complete karta hai. Result sequence input order.

### C093

**All Permutations of Distinct Array**

Generate all possible permutations of an array of distinct numbers. Implement `permute(nums)` and export `{ permute }`.

Level: Intermediate

**English:** Backtrack over unused indices, snapshotting complete arrangements and undoing choices.

**Sample solution**

```js
function permute(nums) {
  const out = [];
  function dfs(cur, used) {
    if (cur.length === nums.length) return out.push([...cur]);
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      cur.push(nums[i]);
      dfs(cur, used);
      cur.pop();
      used[i] = false;
    }
  }
  dfs([], []);
  return out;
}

module.exports = { permute };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return permute([1, 2]);
```

**Expected JSON:**

```json
[
  [
    1,
    2
  ],
  [
    2,
    1
  ]
]
```

**Case 2 — Alternate test case**

```js
return permute([1, 2, 3]).length;
```

**Expected JSON:**

```json
6
```

**Case 3 — Edge/boundary case**

```js
return permute([]);
```

**Expected JSON:**

```json
[
  []
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/all-permutations-of-distinct-array.md)

**Hinglish:** Har recursion level unused index choose, push, recurse, pop, mark unused. Full length par permutation copy.

### C094

**Practice implementation of Promise.race**

Resolve or reject with the first settled promise in iterable. Implement `myPromiseRace(promises)` and export `{ myPromiseRace }`.

Level: Intermediate

**English:** Attach resolve/reject handlers to every normalized promise; first settlement wins.

**Sample solution**

```js
async function myPromiseRace(promises) {
  return new Promise((resolve, reject) => {
    for (const p of promises) Promise.resolve(p).then(resolve, reject);
  });
}

module.exports = { myPromiseRace };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return await myPromiseRace([
  new Promise((r) => setTimeout(() => r('slow'), 30)),
  Promise.resolve('fast'),
]);
```

**Expected JSON:**

```json
"fast"
```

**Case 2 — Handles alternate/edge case**

```js
return await myPromiseRace([42]);
```

**Expected JSON:**

```json
42
```

**Case 3 — Handles minimal/empty case**

```js
try {
  await myPromiseRace([Promise.reject('err')]);
  return 'ok';
} catch (e) {
  return e;
}
```

**Expected JSON:**

```json
"err"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-promise-race.md)

**Hinglish:** Har promise ko Promise.resolve se normalize aur same resolver attach. First settle output decide; losers continue.

### C095

**Combination Sum (Reuse Allowed)**

Find unique combinations summing to `target` where numbers can be reused. Implement `combinationSum(cands, target)` and export `{ combinationSum }`.

Level: Intermediate

**English:** Backtrack from the current candidate index, allowing reuse while remaining target stays nonnegative.

**Sample solution**

```js
function combinationSum(cands, target) {
  const out = [];
  function dfs(idx, rem, cur) {
    if (rem === 0) return out.push([...cur]);
    if (rem < 0) return;
    for (let i = idx; i < cands.length; i++) {
      cur.push(cands[i]);
      dfs(i, rem - cands[i], cur);
      cur.pop();
    }
  }
  dfs(0, target, []);
  return out;
}

module.exports = { combinationSum };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return combinationSum([2, 3, 6, 7], 7);
```

**Expected JSON:**

```json
[
  [
    2,
    2,
    3
  ],
  [
    7
  ]
]
```

**Case 2 — Alternate test case**

```js
return combinationSum([2], 1);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return combinationSum([2, 3], 6);
```

**Expected JSON:**

```json
[
  [
    2,
    2,
    2
  ],
  [
    3,
    3
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/combination-sum-reuse-allowed.md)

**Hinglish:** Current candidate subtract karke same index reuse possible. Remaining zero par combination save, negative par stop.

### C096

**Practice implementation of Promise.any**

Resolve with the first fulfilled promise; reject with AggregateError only if all fail. Implement `myPromiseAny(promises)` and export `{ myPromiseAny }`.

Level: Advanced

**English:** Resolve on first fulfillment; retain rejection reasons by input index and reject when all fail.

**Sample solution**

```js
async function myPromiseAny(promises) {
  return new Promise((resolve, reject) => {
    const list = Array.from(promises);
    if (!list.length) return reject(new AggregateError([], 'All rejected'));
    const errs = [];
    let failed = 0;
    list.forEach((p, i) =>
      Promise.resolve(p).then(resolve, (e) => {
        errs[i] = e;
        failed++;
        if (failed === list.length)
          reject(new AggregateError(errs, 'All rejected'));
      })
    );
  });
}

module.exports = { myPromiseAny };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return await myPromiseAny([Promise.reject('a'), Promise.resolve('win')]);
```

**Expected JSON:**

```json
"win"
```

**Case 2 — Handles alternate/edge case**

```js
return await myPromiseAny([10, Promise.reject('x')]);
```

**Expected JSON:**

```json
10
```

**Case 3 — Handles minimal/empty case**

```js
try {
  await myPromiseAny([Promise.reject(1)]);
  return 'ok';
} catch (e) {
  return e instanceof AggregateError;
}
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-promise-any.md)

**Hinglish:** Fulfillment immediately success; rejected errors index mein store aur failures count. Sab fail par AggregateError.

### C097

**Maximum Product Subarray**

Find contiguous subarray with largest product. Implement `maxProduct(nums)` and export `{ maxProduct }`.

Level: Intermediate

**English:** Track minimum and maximum products ending at each index because negative multiplication can swap them.

**Sample solution**

```js
function maxProduct(nums) {
  let min = nums[0],
    max = nums[0],
    best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    const cands = [x, x * max, x * min];
    max = Math.max(...cands);
    min = Math.min(...cands);
    best = Math.max(best, max);
  }
  return best;
}

module.exports = { maxProduct };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxProduct([2, 3, -2, 4]);
```

**Expected JSON:**

```json
6
```

**Case 2 — Alternate test case**

```js
return maxProduct([-2, 0, -1]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return maxProduct([-2, 3, -4]);
```

**Expected JSON:**

```json
24
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-product-subarray.md)

**Hinglish:** Negative value min ko max bana sakti hai. Current, current*prevMax, current*prevMin compare aur global maximum.

### C098

**Practice implementation of Promise.allSettled**

Return an array of `{ status: 'fulfilled'|'rejected', value|reason }` for all promises. Implement `myAllSettled(promises)` and export `{ myAllSettled }`.

Level: Intermediate

**English:** Convert each result into a fulfilled/rejected record, then aggregate the records in order.

**Sample solution**

```js
async function myAllSettled(promises) {
  return Promise.all(
    Array.from(promises).map((p) =>
      Promise.resolve(p).then(
        (value) => ({ status: 'fulfilled', value }),
        (reason) => ({ status: 'rejected', reason })
      )
    )
  );
}

module.exports = { myAllSettled };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return await myAllSettled([Promise.resolve(1), Promise.reject('err')]);
```

**Expected JSON:**

```json
[
  {
    "status": "fulfilled",
    "value": 1
  },
  {
    "status": "rejected",
    "reason": "err"
  }
]
```

**Case 2 — Handles alternate/edge case**

```js
return await myAllSettled([]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return await myAllSettled([5]);
```

**Expected JSON:**

```json
[
  {
    "status": "fulfilled",
    "value": 5
  }
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-promise-allsettled.md)

**Hinglish:** Har input ke success/error ko status object bana ke Promise.all combine karta hai, individual rejection outer failure nahi.

### C099

**House Robber II (Circular Street)**

Maximize loot when first and last houses are adjacent. Implement `robCircle(nums)` and export `{ robCircle }`.

Level: Intermediate

**English:** Solve two linear robber ranges, excluding the first or last house, then take maximum.

**Sample solution**

```js
function robCircle(nums) {
  if (nums.length === 1) return nums[0];
  const line = (a) => {
    let p2 = 0,
      p1 = 0;
    for (const n of a) {
      const c = Math.max(p1, p2 + n);
      p2 = p1;
      p1 = c;
    }
    return p1;
  };
  return Math.max(line(nums.slice(0, -1)), line(nums.slice(1)));
}

module.exports = { robCircle };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return robCircle([2, 3, 2]);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return robCircle([1, 2, 3, 1]);
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return robCircle([5]);
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/house-robber-ii-circular-street.md)

**Hinglish:** Circular first aur last adjacent hain, dono together nahi. Two DP passes first exclude aur last exclude.

### C100

**Wrap Promise With Timeout**

Reject with `'Timeout'` if promise does not settle within `ms`. Implement `withTimeout(promise, ms)` and export `{ withTimeout }`.

Level: Intermediate

**English:** Race the source promise against a timer rejection; the winner controls the wrapper result.

**Sample solution**

```js
async function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, rej) => setTimeout(() => rej(new Error('Timeout')), ms)),
  ]);
}

module.exports = { withTimeout };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return await withTimeout(Promise.resolve('ok'), 50);
```

**Expected JSON:**

```json
"ok"
```

**Case 2 — Handles alternate/edge case**

```js
try {
  await withTimeout(new Promise((r) => setTimeout(() => r('late'), 60)), 15);
  return 'ok';
} catch (e) {
  return e.message;
}
```

**Expected JSON:**

```json
"Timeout"
```

**Case 3 — Handles minimal/empty case**

```js
return await withTimeout(Promise.resolve(123), 20);
```

**Expected JSON:**

```json
123
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/wrap-promise-with-timeout.md)

**Hinglish:** Timer elapsed par timeout reject, source pehle settle toh uska result. Race underlying operation ko automatically cancel nahi karta.
