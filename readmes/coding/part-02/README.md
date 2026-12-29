# Coding solutions · C101–C200

[All questions](../../../README.md#question-index) · [Exercise index](../../../exercises/README.md)

## Questions

- [C101 · Longest Increasing Subsequence (O(n log n))](#c101)

- [C102 · Retry Async Operation N Times](#c102)

- [C103 · Koko Eating Bananas (Binary Search Answer)](#c103)

- [C104 · Concurrent Async Pool Limit](#c104)

- [C105 · Minimum Ship Capacity Within D Days](#c105)

- [C106 · Sliding Window Maximum](#c106)

- [C107 · Sum All Numbers Recursively](#c107)

- [C108 · Largest Rectangle in Histogram](#c108)

- [C109 · Insert and Merge New Interval](#c109)

- [C110 · Implement Practice implementation of myBind](#c110)

- [C111 · Minimum Intervals to Erase](#c111)

- [C112 · Can Attend All Meetings](#c112)

- [C113 · Sort Objects By Property](#c113)

- [C114 · Minimum Meeting Rooms Required](#c114)

- [C115 · Capitalize First Letter of Each Word](#c115)

- [C116 · Rotting Oranges Minimum Minutes](#c116)

- [C117 · Truncate Text With Ellipsis](#c117)

- [C118 · Course Schedule Cycle Detection](#c118)

- [C119 · Count Vowels in String](#c119)

- [C120 · Word Ladder Shortest Transformation](#c120)

- [C121 · Reverse Words in Sentence](#c121)

- [C122 · Find Duplicate Number (O(1) Space)](#c122)

- [C123 · Find First Non-Repeating Character](#c123)

- [C124 · Sort Colors (Dutch National Flag)](#c124)

- [C125 · Split String Into Equal Chunks](#c125)

- [C126 · Next Lexicographical Permutation](#c126)

- [C127 · Safe JSON Validator](#c127)

- [C128 · First Missing Positive Integer](#c128)

- [C129 · Extract All Numbers From String](#c129)

- [C130 · Minimum Window Substring](#c130)

- [C131 · Convert Title to URL Slug](#c131)

- [C132 · Longest Repeating Character Replacement](#c132)

- [C133 · Union of Multiple Arrays](#c133)

- [C134 · Decode Ways String Counter](#c134)

- [C135 · Remove Specified Values From Array](#c135)

- [C136 · Partition Equal Subset Sum](#c136)

- [C137 · Take Last N Elements Safely](#c137)

- [C138 · Median of Two Sorted Arrays](#c138)

- [C139 · Drop First N Elements](#c139)

- [C140 · Search Sorted 2D Matrix](#c140)

- [C141 · Flatten Array Exactly One Level](#c141)

- [C142 · Kth Smallest Element in Sorted Matrix](#c142)

- [C143 · Compute Numeric Average](#c143)

- [C144 · Maximum Depth of Binary Tree](#c144)

- [C145 · Find Array Median](#c145)

- [C146 · Invert Binary Tree](#c146)

- [C147 · Create Numeric Range Array](#c147)

- [C148 · Binary Tree Level Order Traversal (BFS)](#c148)

- [C149 · Sum Array Objects By Key](#c149)

- [C150 · Validate Binary Search Tree](#c150)

- [C151 · Lowest Common Ancestor of BST](#c151)

- [C152 · Diameter of Binary Tree](#c152)

- [C153 · Index Object Array By Key](#c153)

- [C154 · Same Binary Tree Check](#c154)

- [C155 · Convert Key-Value Pairs to Object](#c155)

- [C156 · Reverse Linked List Nodes](#c156)

- [C157 · Check Whether Value Is Empty](#c157)

- [C158 · Merge Two Sorted Linked Lists](#c158)

- [C159 · Strip Null and Undefined From Object](#c159)

- [C160 · Find Middle of Linked List](#c160)

- [C161 · Recursively Freeze Object Tree](#c161)

- [C162 · Count Palindromic Substrings](#c162)

- [C163 · Merge Two Sorted Arrays](#c163)

- [C164 · Counting Bits (0..N Popcount)](#c164)

- [C165 · Binary Search Index Finder](#c165)

- [C166 · Iterative Factorial Calculator](#c166)

- [C167 · Happy Number Cycle Detection](#c167)

- [C168 · Prime Number Checker](#c168)

- [C169 · Plus One to Big Integer Array](#c169)

- [C170 · Greatest Common Divisor (GCD)](#c170)

- [C171 · Check Power of Two (O(1))](#c171)

- [C172 · Least Common Multiple (LCM)](#c172)

- [C173 · Generate N×N Spiral Matrix](#c173)

- [C174 · Temperature Scale Converter](#c174)

- [C175 · Longest Common Subsequence (LCS)](#c175)

- [C176 · Run-Length String Encoding](#c176)

- [C177 · Gas Station Circular Tour](#c177)

- [C178 · Run-Length String Decoding](#c178)

- [C179 · Minimum Jumps to Reach End](#c179)

- [C180 · Find Pivot Equilibrium Index](#c180)

- [C181 · Practice implementation of Array flatMap](#c181)

- [C182 · Maximum Average Subarray of Length K](#c182)

- [C183 · Practice implementation of Array Every](#c183)

- [C184 · Practice implementation of Array Some](#c184)

- [C185 · Asteroid Collision Simulation](#c185)

- [C186 · Practice implementation of Array findIndex](#c186)

- [C187 · Next Greater Element in Subset](#c187)

- [C188 · Practice implementation of Object.entries](#c188)

- [C189 · Decode `3[a2[c]]` Nested String](#c189)

- [C190 · Practice implementation of Object.fromEntries](#c190)

- [C191 · Check Isomorphic Strings](#c191)

- [C192 · Negate Higher-Order Predicate](#c192)

- [C193 · Word Pattern Bijection Match](#c193)

- [C194 · Implement Partial Function Application](#c194)

- [C195 · Rotate Array Right K Steps O(1) Space](#c195)

- [C196 · Repeat Callback N Times](#c196)

- [C197 · Maximum Sum Circular Subarray](#c197)

- [C198 · Combine Keys and Values Arrays](#c198)

- [C199 · Valid Anagram (O(n) Frequency)](#c199)

- [C200 · Find First and Last Position in Sorted Array](#c200)

## Answers

### C101

**Longest Increasing Subsequence (O(n log n))**

Return length of strictly longest increasing subsequence. Implement `lengthOfLIS(nums)` and export `{ lengthOfLIS }`.

Level: Intermediate

**English:** Use binary search over minimum tails for each subsequence length, replacing or extending tails.

**Sample solution**

```js
function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let l = 0,
      r = tails.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (tails[m] < x) l = m + 1;
      else r = m;
    }
    tails[l] = x;
  }
  return tails.length;
}

module.exports = { lengthOfLIS };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return lengthOfLIS([7, 7, 7]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return lengthOfLIS([]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-increasing-subsequence-o-n-log-n.md)

**Hinglish:** tails[length] best smallest ending value represent. Lower bound update se future longer subsequence opportunity preserve.

### C102

**Retry Async Operation N Times**

Retry an async function up to `retries` times until it resolves. Implement `retryAsync(fn, retries = 3)` and export `{ retryAsync }`.

Level: Intermediate

**English:** Attempt the operation initially and up to the configured retry count, throwing the last failure.

**Sample solution**

```js
async function retryAsync(fn, retries = 3) {
  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

module.exports = { retryAsync };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
let n = 0;
return await retryAsync(async () => {
  n++;
  if (n < 3) throw 'no';
  return 'yes';
}, 3);
```

**Expected JSON:**

```json
"yes"
```

**Case 2 — Handles alternate/edge case**

```js
try {
  await retryAsync(async () => {
    throw 'fail';
  }, 1);
  return 'ok';
} catch (e) {
  return e;
}
```

**Expected JSON:**

```json
"fail"
```

**Case 3 — Handles minimal/empty case**

```js
return await retryAsync(async () => 42, 0);
```

**Expected JSON:**

```json
42
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/retry-async-operation-n-times.md)

**Hinglish:** fn await karo, throw par retry count ke andar dobara. Success immediately return; exhausted par last error.

### C103

**Koko Eating Bananas (Binary Search Answer)**

Find minimum integer eating speed `k` to finish all piles within `h` hours. Implement `minEatingSpeed(piles, h)` and export `{ minEatingSpeed }`.

Level: Intermediate

**English:** Binary-search eating speed; calculate total hours with ceiling division at each candidate.

**Sample solution**

```js
function minEatingSpeed(piles, h) {
  let l = 1,
    r = Math.max(...piles);
  while (l < r) {
    const m = (l + r) >> 1;
    let hrs = 0;
    for (const p of piles) hrs += Math.ceil(p / m);
    if (hrs <= h) r = m;
    else l = m + 1;
  }
  return l;
}

module.exports = { minEatingSpeed };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minEatingSpeed([3, 6, 7, 11], 8);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return minEatingSpeed([30, 11, 23, 4, 20], 5);
```

**Expected JSON:**

```json
30
```

**Case 3 — Edge/boundary case**

```js
return minEatingSpeed([30, 11, 23, 4, 20], 6);
```

**Expected JSON:**

```json
23
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/koko-eating-bananas-binary-search-answer.md)

**Hinglish:** Speed m par har pile ceil(pile/m) hour. Sum <=h feasible, smaller speed search; otherwise speed badhao.

### C104

**Concurrent Async Pool Limit**

Execute async task functions with at most `concurrency` running at once. Implement `promisePool(tasks, concurrency = 2)` and export `{ promisePool }`.

Level: Advanced

**English:** Start a bounded number of workers sharing a next-task index; store each result at its original position.

**Sample solution**

```js
async function promisePool(tasks, concurrency = 2) {
  if (!Number.isInteger(concurrency) || concurrency < 1)
    throw new RangeError('Positive integer concurrency required');
  const results = new Array(tasks.length);
  let idx = 0;
  async function worker() {
    while (idx < tasks.length) {
      const cur = idx++;
      results[cur] = await tasks[cur]();
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, tasks.length) }, worker)
  );
  return results;
}

module.exports = { promisePool };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Positive integer concurrency; a rejected task rejects the pool result (already-started work is not canceled).

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return await promisePool([async () => 1, async () => 2, async () => 3], 2);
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
return await promisePool([], 3);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return await promisePool([async () => 'a'], 1);
```

**Expected JSON:**

```json
[
  "a"
]
```

**Case 4 — Additional boundary regression**

```js
let failed = false;
try {
  await promisePool([() => 1], 0);
} catch (e) {
  failed = e instanceof RangeError;
}
return [failed, await promisePool([], 2)];
```

**Expected JSON:**

```json
[
  true,
  []
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/concurrent-async-pool-limit.md)

**Hinglish:** Concurrency positive integer validate; workers next index claim karte hain. Completion alag ho sakti hai, result position stable.

### C105

**Minimum Ship Capacity Within D Days**

Binary search minimum weight capacity of ship to deliver weights in order within `days`. Implement `shipWithinDays(weights, days)` and export `{ shipWithinDays }`.

Level: Intermediate

**English:** Binary-search ship capacity; greedily pack ordered weights and count required days.

**Sample solution**

```js
function shipWithinDays(weights, days) {
  let l = Math.max(...weights),
    r = weights.reduce((a, b) => a + b, 0);
  while (l < r) {
    const m = (l + r) >> 1;
    let d = 1,
      cur = 0;
    for (const w of weights) {
      if (cur + w > m) {
        d++;
        cur = 0;
      }
      cur += w;
    }
    if (d <= days) r = m;
    else l = m + 1;
  }
  return l;
}

module.exports = { shipWithinDays };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return shipWithinDays([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5);
```

**Expected JSON:**

```json
15
```

**Case 2 — Alternate test case**

```js
return shipWithinDays([3, 2, 2, 4, 1, 4], 3);
```

**Expected JSON:**

```json
6
```

**Case 3 — Edge/boundary case**

```js
return shipWithinDays([1, 2, 3], 3);
```

**Expected JSON:**

```json
3
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-ship-capacity-within-d-days.md)

**Hinglish:** Capacity mid se sequential weights add, exceed par next day. Required days <=target toh lower capacity try.

### C106

**Sliding Window Maximum**

Return maximum value in every contiguous window of size `k` in O(n). Implement `maxSlidingWindow(nums, k)` and export `{ maxSlidingWindow }`.

Level: Advanced

**English:** Maintain a deque of indices with decreasing values; expire old indices and report front maximum.

**Sample solution**

```js
function maxSlidingWindow(nums, k) {
  const dq = [],
    res = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) res.push(nums[dq[0]]);
  }
  return res;
}

module.exports = { maxSlidingWindow };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3);
```

**Expected JSON:**

```json
[
  3,
  3,
  5,
  5,
  6,
  7
]
```

**Case 2 — Alternate test case**

```js
return maxSlidingWindow([1], 1);
```

**Expected JSON:**

```json
[
  1
]
```

**Case 3 — Edge/boundary case**

```js
return maxSlidingWindow([9, 11], 2);
```

**Expected JSON:**

```json
[
  11
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sliding-window-maximum.md)

**Hinglish:** Window ke bahar old indices pop/shift, smaller tail remove. Deque front har complete k window ka largest value.

### C107

**Sum All Numbers Recursively**

Sum every number nested at any depth inside arrays/objects. Implement `sumNested(val)` and export `{ sumNested }`.

Level: Beginner

**English:** Return numeric leaves directly; recursively sum children in arrays and objects, ignoring other primitives.

**Sample solution**

```js
function sumNested(val) {
  if (typeof val === 'number') return val;
  if (!val || typeof val !== 'object') return 0;
  const items = Array.isArray(val) ? val : Object.values(val);
  return items.reduce((s, x) => s + sumNested(x), 0);
}

module.exports = { sumNested };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return sumNested([1, [2, { a: 3, b: [4, 'x'] }]]);
```

**Expected JSON:**

```json
10
```

**Case 2 — Handles alternate/edge case**

```js
return sumNested({});
```

**Expected JSON:**

```json
0
```

**Case 3 — Handles minimal/empty case**

```js
return sumNested(7);
```

**Expected JSON:**

```json
7
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sum-all-numbers-recursively.md)

**Hinglish:** Number leaf sum mein include, arrays/object children recurse; non-numeric value zero contribute.

### C108

**Largest Rectangle in Histogram**

Find maximum rectangular area under histogram bar heights. Implement `largestRectangleArea(heights)` and export `{ largestRectangleArea }`.

Level: Advanced

**English:** Maintain increasing heights stack; when a shorter bar arrives, pop and calculate maximal width.

**Sample solution**

```js
function largestRectangleArea(heights) {
  const st = [-1];
  let max = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i];
    while (st.length > 1 && heights[st[st.length - 1]] > h) {
      const ht = heights[st.pop()];
      max = Math.max(max, ht * (i - st[st.length - 1] - 1));
    }
    st.push(i);
  }
  return max;
}

module.exports = { largestRectangleArea };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return largestRectangleArea([2, 1, 5, 6, 2, 3]);
```

**Expected JSON:**

```json
10
```

**Case 2 — Alternate test case**

```js
return largestRectangleArea([2, 4]);
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return largestRectangleArea([5]);
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/largest-rectangle-in-histogram.md)

**Hinglish:** Shorter bar par higher bars pop karo; current aur new stack top ke gap se width. End sentinel all remaining pop.

### C109

**Insert and Merge New Interval**

Insert `newInterval` into sorted non-overlapping `intervals` and merge. Implement `insertInterval(intervals, iv)` and export `{ insertInterval }`.

Level: Intermediate

**English:** Copy intervals ending before new one; merge overlapping intervals and append remaining ones.

**Sample solution**

```js
function insertInterval(intervals, iv) {
  const out = [];
  let i = 0,
    [s, e] = iv;
  while (i < intervals.length && intervals[i][1] < s) out.push(intervals[i++]);
  while (i < intervals.length && intervals[i][0] <= e) {
    s = Math.min(s, intervals[i][0]);
    e = Math.max(e, intervals[i][1]);
    i++;
  }
  out.push([s, e]);
  while (i < intervals.length) out.push(intervals[i++]);
  return out;
}

module.exports = { insertInterval };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return insertInterval(
  [
    [1, 3],
    [6, 9],
  ],
  [2, 5]
);
```

**Expected JSON:**

```json
[
  [
    1,
    5
  ],
  [
    6,
    9
  ]
]
```

**Case 2 — Alternate test case**

```js
return insertInterval([], [5, 7]);
```

**Expected JSON:**

```json
[
  [
    5,
    7
  ]
]
```

**Case 3 — Edge/boundary case**

```js
return insertInterval(
  [
    [1, 2],
    [3, 5],
  ],
  [6, 8]
);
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
    5
  ],
  [
    6,
    8
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/insert-and-merge-new-interval.md)

**Hinglish:** New interval se pehle disjoint copy, overlap start/end expand, phir merged aur later intervals append.

### C110

**Implement Practice implementation of myBind**

Implement `myBind(fn, ctx, ...preset)` returning a context-bound function. Implement `myBind(fn, ctx, ...preset)` and export `{ myBind }`.

Level: Intermediate

**English:** Return a wrapper applying the original function with fixed receiver and preset arguments.

**Sample solution**

```js
function myBind(fn, ctx, ...preset) {
  return (...later) => fn.apply(ctx, [...preset, ...later]);
}

module.exports = { myBind };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const f = myBind(
  function (a, b) {
    return this.x + a + b;
  },
  { x: 10 },
  5
);
return f(3);
```

**Expected JSON:**

```json
18
```

**Case 2 — Handles alternate/edge case**

```js
const g = myBind(
  function () {
    return this.v;
  },
  { v: 'ok' }
);
return g();
```

**Expected JSON:**

```json
"ok"
```

**Case 3 — Handles minimal/empty case**

```js
const h = myBind((a, b) => a * b, null, 4);
return h(6);
```

**Expected JSON:**

```json
24
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-practice-implementation-of-mybind.md)

**Hinglish:** Closure context aur starting args capture karta hai; later args append karke fn.apply. Native bind constructor compatibility claim nahi.

### C111

**Minimum Intervals to Erase**

Return minimum number of intervals to remove so rest do not overlap. Implement `eraseOverlap(intervals)` and export `{ eraseOverlap }`.

Level: Intermediate

**English:** Choose intervals by earliest end; count those overlapping the current selected end.

**Sample solution**

```js
function eraseOverlap(intervals) {
  if (!intervals.length) return 0;
  const s = [...intervals].sort((a, b) => a[1] - b[1]);
  let end = s[0][1],
    drop = 0;
  for (let i = 1; i < s.length; i++) {
    if (s[i][0] < end) drop++;
    else end = s[i][1];
  }
  return drop;
}

module.exports = { eraseOverlap };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return eraseOverlap([
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 3],
]);
```

**Expected JSON:**

```json
1
```

**Case 2 — Alternate test case**

```js
return eraseOverlap([
  [1, 2],
  [1, 2],
  [1, 2],
]);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return eraseOverlap([
  [1, 2],
  [2, 3],
]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-intervals-to-erase.md)

**Hinglish:** End time sort se maximum nonoverlapping intervals keep karte hain. Start<last end ho toh remove count++.

### C112

**Can Attend All Meetings**

Return true if no two `[start, end]` meeting intervals overlap. Implement `canAttendMeetings(intervals)` and export `{ canAttendMeetings }`.

Level: Beginner

**English:** Sort meetings by start and check each adjacent pair for overlapping end/start times.

**Sample solution**

```js
function canAttendMeetings(intervals) {
  const s = [...intervals].sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < s.length; i++) if (s[i][0] < s[i - 1][1]) return false;
  return true;
}

module.exports = { canAttendMeetings };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return canAttendMeetings([
  [0, 30],
  [5, 10],
  [15, 20],
]);
```

**Expected JSON:**

```json
false
```

**Case 2 — Alternate test case**

```js
return canAttendMeetings([
  [7, 10],
  [2, 4],
]);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return canAttendMeetings([]);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/can-attend-all-meetings.md)

**Hinglish:** Meetings start order mein, previous end current start se bada toh attend impossible. Touching endpoints allowed.

### C113

**Sort Objects By Property**

Return a new sorted copy of an object array by `key` ascending. Implement `sortBy(arr, key)` and export `{ sortBy }`.

Level: Beginner

**English:** Sort a copied array using the specified property as comparator key.

**Sample solution**

```js
function sortBy(arr, key) {
  return [...arr].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0));
}

module.exports = { sortBy };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return sortBy([{ n: 3 }, { n: 1 }, { n: 2 }], 'n').map((x) => x.n);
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
return sortBy([{ s: 'b' }, { s: 'a' }], 's').map((x) => x.s);
```

**Expected JSON:**

```json
[
  "a",
  "b"
]
```

**Case 3 — Handles minimal/empty case**

```js
return sortBy([], 'n');
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sort-objects-by-property.md)

**Hinglish:** Copy sort mein a[key],b[key] compare karke -1,0,1 return. Original sequence untouched.

### C114

**Minimum Meeting Rooms Required**

Find minimum conference rooms required for overlapping meetings. Implement `minMeetingRooms(intervals)` and export `{ minMeetingRooms }`.

Level: Intermediate

**English:** Sort start/end times separately; reuse an ended room or allocate another when starts overlap.

**Sample solution**

```js
function minMeetingRooms(intervals) {
  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b),
    ends = intervals.map((x) => x[1]).sort((a, b) => a - b);
  let rooms = 0,
    e = 0;
  for (const s of starts) {
    if (s < ends[e]) rooms++;
    else e++;
  }
  return rooms;
}

module.exports = { minMeetingRooms };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minMeetingRooms([
  [0, 30],
  [5, 10],
  [15, 20],
]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return minMeetingRooms([
  [7, 10],
  [2, 4],
]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return minMeetingRooms([]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-meeting-rooms-required.md)

**Hinglish:** Next meeting start earliest existing end se pehle ho toh rooms count badhao; varna ended room reuse.

### C115

**Capitalize First Letter of Each Word**

Implement `capitalizeWords(str)` and export `{ capitalizeWords }`.

Level: Beginner

**English:** Split into words, uppercase initial letter, lowercase remainder, then rejoin.

**Sample solution**

```js
function capitalizeWords(str) {
  return String(str)
    .split(/\s+/)
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ''))
    .join(' ')
    .trim();
}

module.exports = { capitalizeWords };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return capitalizeWords('hello world js');
```

**Expected JSON:**

```json
"Hello World Js"
```

**Case 2 — Handles alternate/edge case**

```js
return capitalizeWords('');
```

**Expected JSON:**

```json
""
```

**Case 3 — Handles minimal/empty case**

```js
return capitalizeWords('MOHIT');
```

**Expected JSON:**

```json
"Mohit"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/capitalize-first-letter-of-each-word.md)

**Hinglish:** Whitespace normalize karke har word ka first capital aur baaki small, space se join.

### C116

**Rotting Oranges Minimum Minutes**

Find minimum minutes for all fresh oranges (1) to rot (2), or -1. Implement `orangesRotting(grid)` and export `{ orangesRotting }`.

Level: Intermediate

**English:** Multi-source BFS from all rotten cells; each layer consumes one minute and infects fresh neighbors.

**Sample solution**

```js
function orangesRotting(grid) {
  const g = grid.map((r) => [...r]),
    q = [];
  let fresh = 0,
    mins = 0;
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++) {
      if (g[r][c] === 2) q.push([r, c]);
      else if (g[r][c] === 1) fresh++;
    }
  while (q.length && fresh > 0) {
    mins++;
    const sz = q.length;
    for (let k = 0; k < sz; k++) {
      const [r, c] = q.shift();
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nr = r + dr,
          nc = c + dc;
        if (
          nr >= 0 &&
          nc >= 0 &&
          nr < g.length &&
          nc < g[0].length &&
          g[nr][nc] === 1
        ) {
          g[nr][nc] = 2;
          fresh--;
          q.push([nr, nc]);
        }
      }
    }
  }
  return fresh === 0 ? mins : -1;
}

module.exports = { orangesRotting };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return orangesRotting([
  [2, 1, 1],
  [1, 1, 0],
  [0, 1, 1],
]);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return orangesRotting([
  [2, 1, 1],
  [0, 1, 1],
  [1, 0, 1],
]);
```

**Expected JSON:**

```json
-1
```

**Case 3 — Edge/boundary case**

```js
return orangesRotting([[0, 2]]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/rotting-oranges-minimum-minutes.md)

**Hinglish:** Sab rotten oranges initial queue mein. Har BFS level ek minute, neighbors fresh count reduce. Fresh remain toh -1.

### C117

**Truncate Text With Ellipsis**

Implement `truncate(str, maxLen)` and export `{ truncate }`.

Level: Beginner

**English:** Return original short text or the specified leading characters followed by ellipsis.

**Sample solution**

```js
function truncate(str, maxLen) {
  return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;
}

module.exports = { truncate };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return truncate('Mohit Decodes', 5);
```

**Expected JSON:**

```json
"Mohit..."
```

**Case 2 — Handles alternate/edge case**

```js
return truncate('Hi', 5);
```

**Expected JSON:**

```json
"Hi"
```

**Case 3 — Handles minimal/empty case**

```js
return truncate('abc', 3);
```

**Expected JSON:**

```json
"abc"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/truncate-text-with-ellipsis.md)

**Hinglish:** Length maxLen cross kare toh first maxLen characters + '...'; total returned length maxLen+3 ho sakti hai.

### C118

**Course Schedule Cycle Detection**

Return true if all `numCourses` can be finished given `[course, prereq]` edges. Implement `canFinish(n, prereqs)` and export `{ canFinish }`.

Level: Intermediate

**English:** Topologically process zero-indegree courses and compare processed count with total.

**Sample solution**

```js
function canFinish(n, prereqs) {
  const adj = Array.from({ length: n }, () => []),
    ind = new Array(n).fill(0);
  for (const [a, b] of prereqs) {
    adj[b].push(a);
    ind[a]++;
  }
  const q = [];
  for (let i = 0; i < n; i++) if (!ind[i]) q.push(i);
  let done = 0;
  while (q.length) {
    const u = q.shift();
    done++;
    for (const v of adj[u]) if (--ind[v] === 0) q.push(v);
  }
  return done === n;
}

module.exports = { canFinish };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return canFinish(2, [[1, 0]]);
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return canFinish(2, [
  [1, 0],
  [0, 1],
]);
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return canFinish(3, []);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/course-schedule-cycle-detection.md)

**Hinglish:** Prerequisite edges aur indegree banao. Zero indegree queue process se unlocked courses add; count<n means cycle.

### C119

**Count Vowels in String**

Implement `countVowels(str)` and export `{ countVowels }`.

Level: Beginner

**English:** Match case-insensitive English vowel characters and return match count.

**Sample solution**

```js
function countVowels(str) {
  return (String(str).match(/[aeiou]/gi) || []).length;
}

module.exports = { countVowels };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return countVowels('JavaScript');
```

**Expected JSON:**

```json
3
```

**Case 2 — Handles alternate/edge case**

```js
return countVowels('rhythm');
```

**Expected JSON:**

```json
0
```

**Case 3 — Handles minimal/empty case**

```js
return countVowels('AEIOU');
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-vowels-in-string.md)

**Hinglish:** Regex a,e,i,o,u uppercase-lowercase count karta hai; no matches toh zero.

### C120

**Word Ladder Shortest Transformation**

Return shortest transformation length from `begin` to `end` changing 1 char per step. Implement `ladderLength(begin, end, wordList)` and export `{ ladderLength }`.

Level: Advanced

**English:** BFS from begin word through one-letter dictionary mutations; remove enqueued words to avoid revisits.

**Sample solution**

```js
function ladderLength(begin, end, wordList) {
  const set = new Set(wordList);
  if (!set.has(end)) return 0;
  const q = [[begin, 1]];
  while (q.length) {
    const [w, steps] = q.shift();
    if (w === end) return steps;
    for (let i = 0; i < w.length; i++)
      for (let c = 97; c <= 122; c++) {
        const nw = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1);
        if (set.has(nw)) {
          set.delete(nw);
          q.push([nw, steps + 1]);
        }
      }
  }
  return 0;
}

module.exports = { ladderLength };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']);
```

**Expected JSON:**

```json
5
```

**Case 2 — Alternate test case**

```js
return ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return ladderLength('a', 'c', ['c']);
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/word-ladder-shortest-transformation.md)

**Hinglish:** Har word ke ek character ko a-z replace karo, dictionary valid neighbor queue. Level count shortest transformation.

### C121

**Reverse Words in Sentence**

Implement `reverseWords(str)` and export `{ reverseWords }`.

Level: Beginner

**English:** Trim, split on whitespace, reverse word order, and join with a single space.

**Sample solution**

```js
function reverseWords(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).reverse().join(' ');
}

module.exports = { reverseWords };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return reverseWords('  learn  mern stack  ');
```

**Expected JSON:**

```json
"stack mern learn"
```

**Case 2 — Handles alternate/edge case**

```js
return reverseWords('');
```

**Expected JSON:**

```json
""
```

**Case 3 — Handles minimal/empty case**

```js
return reverseWords('single');
```

**Expected JSON:**

```json
"single"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/reverse-words-in-sentence.md)

**Hinglish:** Words mein split aur array reverse; letters ka order same, extra spaces normalize hote hain.

### C122

**Find Duplicate Number (O(1) Space)**

Find repeated number in `n+1` integers in `[1..n]` without extra space. Implement `findDuplicate(nums)` and export `{ findDuplicate }`.

Level: Intermediate

**English:** Treat array values as next pointers and use Floyd cycle detection to find the duplicate entry.

**Sample solution**

```js
function findDuplicate(nums) {
  let s = nums[0],
    f = nums[0];
  do {
    s = nums[s];
    f = nums[nums[f]];
  } while (s !== f);
  s = nums[0];
  while (s !== f) {
    s = nums[s];
    f = nums[f];
  }
  return s;
}

module.exports = { findDuplicate };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findDuplicate([1, 3, 4, 2, 2]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return findDuplicate([3, 1, 3, 4, 2]);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return findDuplicate([1, 1]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-duplicate-number-o-1-space.md)

**Hinglish:** Slow/fast indexes cycle meet, slow start se reset. Equal speed next meet duplicate value identify.

### C123

**Find First Non-Repeating Character**

Implement `firstUniqueChar(str)` and export `{ firstUniqueChar }`.

Level: Beginner

**English:** Count character frequencies, then scan original order for first character with count one.

**Sample solution**

```js
function firstUniqueChar(str) {
  const m = new Map();
  for (const c of str) m.set(c, (m.get(c) || 0) + 1);
  for (const c of str) if (m.get(c) === 1) return c;
  return null;
}

module.exports = { firstUniqueChar };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return firstUniqueChar('leetcode');
```

**Expected JSON:**

```json
"l"
```

**Case 2 — Handles alternate/edge case**

```js
return firstUniqueChar('aabb');
```

**Expected JSON:**

```json
null
```

**Case 3 — Handles minimal/empty case**

```js
return firstUniqueChar('stress');
```

**Expected JSON:**

```json
"t"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-first-non-repeating-character.md)

**Hinglish:** Pehle Map frequency banao, second scan original order mein count===1 first character return; none par null.

### C124

**Sort Colors (Dutch National Flag)**

Sort array containing only `0`, `1`, and `2` in a single O(n) pass. Implement `sortColors(nums)` and export `{ sortColors }`.

Level: Intermediate

**English:** Use three pointers to partition 0s to front, 2s to back, and scan 1s.

**Sample solution**

```js
function sortColors(nums) {
  let l = 0,
    m = 0,
    h = nums.length - 1;
  while (m <= h) {
    if (nums[m] === 0) {
      [nums[l], nums[m]] = [nums[m], nums[l]];
      l++;
      m++;
    } else if (nums[m] === 1) m++;
    else {
      [nums[m], nums[h]] = [nums[h], nums[m]];
      h--;
    }
  }
  return nums;
}

module.exports = { sortColors };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return sortColors([2, 0, 2, 1, 1, 0]);
```

**Expected JSON:**

```json
[
  0,
  0,
  1,
  1,
  2,
  2
]
```

**Case 2 — Alternate test case**

```js
return sortColors([2, 0, 1]);
```

**Expected JSON:**

```json
[
  0,
  1,
  2
]
```

**Case 3 — Edge/boundary case**

```js
return sortColors([1]);
```

**Expected JSON:**

```json
[
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sort-colors-dutch-national-flag.md)

**Hinglish:** Mid 0 ho toh left swap, 2 ho toh right swap (mid recheck), 1 ho toh advance; in-place three regions.

### C125

**Split String Into Equal Chunks**

Implement `chunkString(str, size)` and export `{ chunkString }`.

Level: Beginner

**English:** Slice the string into consecutive size-length pieces, including a shorter final piece.

**Sample solution**

```js
function chunkString(str, size) {
  const out = [];
  for (let i = 0; i < str.length; i += size) out.push(str.slice(i, i + size));
  return out;
}

module.exports = { chunkString };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return chunkString('abcdefg', 3);
```

**Expected JSON:**

```json
[
  "abc",
  "def",
  "g"
]
```

**Case 2 — Handles alternate/edge case**

```js
return chunkString('', 2);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return chunkString('ab', 5);
```

**Expected JSON:**

```json
[
  "ab"
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/split-string-into-equal-chunks.md)

**Hinglish:** Index size increment karke substring slice, last block chhota allowed. Positive size contract zaroori.

### C126

**Next Lexicographical Permutation**

Rearrange `nums` into the next lexicographically greater permutation in-place. Implement `nextPermutation(nums)` and export `{ nextPermutation }`.

Level: Intermediate

**English:** Find rightmost increasing pivot, swap with next larger suffix element, then reverse suffix.

**Sample solution**

```js
function nextPermutation(nums) {
  let i = nums.length - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;
  if (i >= 0) {
    let j = nums.length - 1;
    while (nums[j] <= nums[i]) j--;
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  let l = i + 1,
    r = nums.length - 1;
  while (l < r) {
    [nums[l], nums[r]] = [nums[r], nums[l]];
    l++;
    r--;
  }
  return nums;
}

module.exports = { nextPermutation };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return nextPermutation([1, 2, 3]);
```

**Expected JSON:**

```json
[
  1,
  3,
  2
]
```

**Case 2 — Alternate test case**

```js
return nextPermutation([3, 2, 1]);
```

**Expected JSON:**

```json
[
  1,
  2,
  3
]
```

**Case 3 — Edge/boundary case**

```js
return nextPermutation([1, 1, 5]);
```

**Expected JSON:**

```json
[
  1,
  5,
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/next-lexicographical-permutation.md)

**Hinglish:** Descending suffix ke pehle pivot dhoondho, rightmost larger swap aur suffix reverse se next lexicographic arrangement.

### C127

**Safe JSON Validator**

Implement `isValidJson(str)` and export `{ isValidJson }`.

Level: Beginner

**English:** Try JSON.parse and return false if syntax parsing throws.

**Sample solution**

```js
function isValidJson(str) {
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}

module.exports = { isValidJson };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [isValidJson('{"a":1}'), isValidJson('{bad}')];
```

**Expected JSON:**

```json
[
  true,
  false
]
```

**Case 2 — Handles alternate/edge case**

```js
return isValidJson('123');
```

**Expected JSON:**

```json
true
```

**Case 3 — Handles minimal/empty case**

```js
return isValidJson('');
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/safe-json-validator.md)

**Hinglish:** Valid JSON syntax parse success true; invalid JSON catch false. Application data schema separately validate karo.

### C128

**First Missing Positive Integer**

Find smallest missing positive integer in O(n) time & O(1) space. Implement `firstMissingPositive(nums)` and export `{ firstMissingPositive }`.

Level: Advanced

**English:** Place each positive n-range value at index value-1, then scan for the first mismatched position.

**Sample solution**

```js
function firstMissingPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++)
    while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const j = nums[i] - 1;
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
  for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;
  return n + 1;
}

module.exports = { firstMissingPositive };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return firstMissingPositive([3, 4, -1, 1]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return firstMissingPositive([1, 2, 0]);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return firstMissingPositive([7, 8, 9]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/first-missing-positive-integer.md)

**Hinglish:** In-place swaps se number i+1 ko position i par. First incorrect index+1 missing, all present toh n+1.

### C129

**Extract All Numbers From String**

Implement `extractNumbers(str)` and export `{ extractNumbers }`.

Level: Beginner

**English:** Use a regex for optional minus and digits; convert each match to a Number.

**Sample solution**

```js
function extractNumbers(str) {
  return (String(str).match(/-?\d+/g) || []).map(Number);
}

module.exports = { extractNumbers };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return extractNumbers('order 42 costs -5 dollars and 19 cents');
```

**Expected JSON:**

```json
[
  42,
  -5,
  19
]
```

**Case 2 — Handles alternate/edge case**

```js
return extractNumbers('none');
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return extractNumbers('100');
```

**Expected JSON:**

```json
[
  100
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/extract-all-numbers-from-string.md)

**Hinglish:** Text mein signed integer substrings regex se find karo, Number map return. Decimal/exponent parsing is simplified contract se alag.

### C130

**Minimum Window Substring**

Find smallest substring of `s` containing all characters of `t`. Implement `minWindow(s, t)` and export `{ minWindow }`.

Level: Advanced

**English:** Use required character frequencies and a shrinking window; save shortest window satisfying all counts.

**Sample solution**

```js
function minWindow(s, t) {
  if (!t || s.length < t.length) return '';
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let missing = t.length,
    l = 0,
    best = [0, Infinity];
  for (let r = 0; r < s.length; r++) {
    if (need.has(s[r])) {
      if (need.get(s[r]) > 0) missing--;
      need.set(s[r], need.get(s[r]) - 1);
    }
    while (missing === 0) {
      if (r - l + 1 < best[1]) best = [l, r - l + 1];
      if (need.has(s[l])) {
        need.set(s[l], need.get(s[l]) + 1);
        if (need.get(s[l]) > 0) missing++;
      }
      l++;
    }
  }
  return best[1] === Infinity ? '' : s.slice(best[0], best[0] + best[1]);
}

module.exports = { minWindow };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minWindow('ADOBECODEBANC', 'ABC');
```

**Expected JSON:**

```json
"BANC"
```

**Case 2 — Alternate test case**

```js
return minWindow('a', 'aa');
```

**Expected JSON:**

```json
""
```

**Case 3 — Edge/boundary case**

```js
return minWindow('a', 'a');
```

**Expected JSON:**

```json
"a"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-window-substring.md)

**Hinglish:** Right expand jab tak t ke counts covered, left shrink karke minimal length track; missing char badhe toh expand again.

### C131

**Convert Title to URL Slug**

Implement `slugify(str)` and export `{ slugify }`.

Level: Beginner

**English:** Lowercase, trim and collapse non-ASCII-alphanumeric runs into hyphens, then remove edge hyphens.

**Sample solution**

```js
function slugify(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

module.exports = { slugify };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return slugify('Learn Next.js 16 & React!');
```

**Expected JSON:**

```json
"learn-next-js-16-react"
```

**Case 2 — Handles alternate/edge case**

```js
return slugify('  Hello  World ');
```

**Expected JSON:**

```json
"hello-world"
```

**Case 3 — Handles minimal/empty case**

```js
return slugify('---');
```

**Expected JSON:**

```json
""
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/convert-title-to-url-slug.md)

**Hinglish:** Title lowercase karo, punctuation/space runs '-' mein replace aur starting/ending hyphen remove.

### C132

**Longest Repeating Character Replacement**

Longest substring after replacing at most `k` characters to make all equal. Implement `characterReplacement(s, k)` and export `{ characterReplacement }`.

Level: Intermediate

**English:** Maintain window counts and maximum frequency; shrink when window size minus major count exceeds k.

**Sample solution**

```js
function characterReplacement(s, k) {
  const cnt = new Array(26).fill(0);
  let l = 0,
    maxC = 0,
    best = 0;
  for (let r = 0; r < s.length; r++) {
    const idx = s.charCodeAt(r) - 65;
    maxC = Math.max(maxC, ++cnt[idx]);
    while (r - l + 1 - maxC > k) cnt[s.charCodeAt(l++) - 65]--;
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { characterReplacement };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return characterReplacement('AABABBA', 1);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return characterReplacement('ABAB', 2);
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return characterReplacement('A', 0);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-repeating-character-replacement.md)

**Hinglish:** Longest same-letter window ke liye replacements=windowLength-maxFreq. Budget k exceed ho toh left move.

### C133

**Union of Multiple Arrays**

Implement `union(...arrays)` and export `{ union }`.

Level: Beginner

**English:** Flatten the input arrays by one level into a Set, then return unique values in encounter order.

**Sample solution**

```js
function union(...arrays) {
  return Array.from(new Set(arrays.flat()));
}

module.exports = { union };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return union([1, 2], [2, 3], [3, 4]);
```

**Expected JSON:**

```json
[
  1,
  2,
  3,
  4
]
```

**Case 2 — Handles alternate/edge case**

```js
return union([], [1]);
```

**Expected JSON:**

```json
[
  1
]
```

**Case 3 — Handles minimal/empty case**

```js
return union([]);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/union-of-multiple-arrays.md)

**Hinglish:** All arrays concat-like flatten karke Set banate hain; duplicates remove aur encounter order se result.

### C134

**Decode Ways String Counter**

Count ways to decode numeric string where `'1'->A .. '26'->Z`. Implement `numDecodings(s)` and export `{ numDecodings }`.

Level: Intermediate

**English:** Count valid one-digit and two-digit decodings using two rolling DP states.

**Sample solution**

```js
function numDecodings(s) {
  if (!s || s[0] === '0') return 0;
  let p2 = 1,
    p1 = 1;
  for (let i = 1; i < s.length; i++) {
    let cur = 0;
    if (s[i] !== '0') cur += p1;
    const two = Number(s.slice(i - 1, i + 1));
    if (two >= 10 && two <= 26) cur += p2;
    p2 = p1;
    p1 = cur;
  }
  return p1;
}

module.exports = { numDecodings };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return numDecodings('226');
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return numDecodings('06');
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return numDecodings('12');
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/decode-ways-string-counter.md)

**Hinglish:** Current nonzero digit previous ways add, 10..26 pair valid toh two-back ways add. Zero alone invalid.

### C135

**Remove Specified Values From Array**

Implement `without(arr, ...drop)` and export `{ without }`.

Level: Beginner

**English:** Build a Set of values to remove and filter all matching occurrences.

**Sample solution**

```js
function without(arr, ...drop) {
  const s = new Set(drop);
  return arr.filter((x) => !s.has(x));
}

module.exports = { without };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return without([1, 2, 3, 2, 4], 2, 4);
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
return without([1, 1], 1);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return without([1, 2]);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/remove-specified-values-from-array.md)

**Hinglish:** Drop values Set mein, arr filter se matching values ke saare occurrences hatao, baaki order preserve.

### C136

**Partition Equal Subset Sum**

Return true if array can be partitioned into two subsets with equal sum. Implement `canPartition(nums)` and export `{ canPartition }`.

Level: Intermediate

**English:** If total is even, incrementally build reachable subset sums up to half the total.

**Sample solution**

```js
function canPartition(nums) {
  const sum = nums.reduce((a, b) => a + b, 0);
  if (sum % 2) return false;
  const t = sum / 2,
    dp = new Set([0]);
  for (const n of nums) for (const v of [...dp]) if (v + n <= t) dp.add(v + n);
  return dp.has(t);
}

module.exports = { canPartition };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return canPartition([1, 5, 11, 5]);
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return canPartition([1, 2, 3, 5]);
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return canPartition([2, 2]);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/partition-equal-subset-sum.md)

**Hinglish:** Total odd toh impossible; Set of reachable sums mein current number add karke target half check.

### C137

**Take Last N Elements Safely**

Implement `takeRight(arr, n = 1)` and export `{ takeRight }`.

Level: Beginner

**English:** Return empty for nonpositive n, otherwise use slice with negative offset.

**Sample solution**

```js
function takeRight(arr, n = 1) {
  if (n <= 0) return [];
  return arr.slice(-n);
}

module.exports = { takeRight };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return takeRight([1, 2, 3, 4], 2);
```

**Expected JSON:**

```json
[
  3,
  4
]
```

**Case 2 — Handles alternate/edge case**

```js
return takeRight([1, 2], 5);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

**Case 3 — Handles minimal/empty case**

```js
return takeRight([1, 2], 0);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/take-last-n-elements-safely.md)

**Hinglish:** Last n elements slice(-n) se milte hain; n<=0 explicitly empty, input untouched.

### C138

**Median of Two Sorted Arrays**

Find median of two sorted arrays cleanly. Implement `findMedianSortedArrays(a, b)` and export `{ findMedianSortedArrays }`.

Level: Advanced

**English:** Binary-search partition of the shorter array until left-side maxima do not exceed right-side minima.

**Sample solution**

```js
function findMedianSortedArrays(a, b) {
  if (a.length > b.length) [a, b] = [b, a];
  const m = a.length,
    n = b.length;
  let l = 0,
    r = m;
  while (l <= r) {
    const i = (l + r) >> 1,
      j = Math.floor((m + n + 1) / 2) - i;
    const aL = i === 0 ? -Infinity : a[i - 1],
      aR = i === m ? Infinity : a[i];
    const bL = j === 0 ? -Infinity : b[j - 1],
      bR = j === n ? Infinity : b[j];
    if (aL <= bR && bL <= aR)
      return (m + n) % 2
        ? Math.max(aL, bL)
        : (Math.max(aL, bL) + Math.min(aR, bR)) / 2;
    if (aL > bR) r = i - 1;
    else l = i + 1;
  }
  return 0;
}

module.exports = { findMedianSortedArrays };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findMedianSortedArrays([1, 3], [2]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return findMedianSortedArrays([1, 2], [3, 4]);
```

**Expected JSON:**

```json
2.5
```

**Case 3 — Edge/boundary case**

```js
return findMedianSortedArrays([], [5]);
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/median-of-two-sorted-arrays.md)

**Hinglish:** Shorter sorted array partition search aur combined half size se second partition. Odd max-left, even average boundary values.

### C139

**Drop First N Elements**

Implement `drop(arr, n = 1)` and export `{ drop }`.

Level: Beginner

**English:** Slice from max(0,n) onward, preserving original array.

**Sample solution**

```js
function drop(arr, n = 1) {
  return arr.slice(Math.max(0, n));
}

module.exports = { drop };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return drop([1, 2, 3], 2);
```

**Expected JSON:**

```json
[
  3
]
```

**Case 2 — Handles alternate/edge case**

```js
return drop([1, 2], 0);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

**Case 3 — Handles minimal/empty case**

```js
return drop([1], 5);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/drop-first-n-elements.md)

**Hinglish:** Positive n first values drop; negative n ko zero clamp karke no drop. New slice result.

### C140

**Search Sorted 2D Matrix**

Search `target` in row-sorted matrix where next row exceeds previous row. Implement `searchMatrix(m, target)` and export `{ searchMatrix }`.

Level: Intermediate

**English:** Binary-search the conceptual flattened matrix using index-to-row/column conversion.

**Sample solution**

```js
function searchMatrix(m, target) {
  if (!m.length) return false;
  const rows = m.length,
    cols = m[0].length;
  let l = 0,
    r = rows * cols - 1;
  while (l <= r) {
    const mid = (l + r) >> 1,
      val = m[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) l = mid + 1;
    else r = mid - 1;
  }
  return false;
}

module.exports = { searchMatrix };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return searchMatrix(
  [
    [1, 3, 5, 7],
    [10, 11, 16, 20],
    [23, 30, 34, 60],
  ],
  3
);
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return searchMatrix(
  [
    [1, 3, 5, 7],
    [10, 11, 16, 20],
  ],
  13
);
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return searchMatrix([[1]], 1);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/search-sorted-2d-matrix.md)

**Hinglish:** Sorted 2D matrix ko virtual 1D treat karo, index/cols floor row aur modulo column. Target compare se half discard.

### C141

**Flatten Array Exactly One Level**

Implement `flattenOnce(arr)` and export `{ flattenOnce }`.

Level: Beginner

**English:** Expand array-valued elements exactly once, leaving deeper arrays nested.

**Sample solution**

```js
function flattenOnce(arr) {
  const out = [];
  for (const x of arr)
    if (Array.isArray(x)) out.push(...x);
    else out.push(x);
  return out;
}

module.exports = { flattenOnce };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return flattenOnce([1, [2, [3]], 4]);
```

**Expected JSON:**

```json
[
  1,
  2,
  [
    3
  ],
  4
]
```

**Case 2 — Handles alternate/edge case**

```js
return flattenOnce([]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return flattenOnce([[1], [2]]);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/flatten-array-exactly-one-level.md)

**Hinglish:** Top-level item array ho toh its elements push; nonarray direct push. Recursion nahi so exactly one-level flatten.

### C142

**Kth Smallest Element in Sorted Matrix**

Find the `k`th smallest element in row/col sorted matrix. Implement `kthSmallestMatrix(mat, k)` and export `{ kthSmallestMatrix }`.

Level: Intermediate

**English:** Flatten matrix, numeric-sort all entries, and return index k-1.

**Sample solution**

```js
function kthSmallestMatrix(mat, k) {
  return mat.flat().sort((a, b) => a - b)[k - 1];
}

module.exports = { kthSmallestMatrix };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return kthSmallestMatrix(
  [
    [1, 5, 9],
    [10, 11, 13],
    [12, 13, 15],
  ],
  8
);
```

**Expected JSON:**

```json
13
```

**Case 2 — Alternate test case**

```js
return kthSmallestMatrix([[-5]], 1);
```

**Expected JSON:**

```json
-5
```

**Case 3 — Edge/boundary case**

```js
return kthSmallestMatrix(
  [
    [1, 2],
    [1, 3],
  ],
  2
);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/kth-smallest-element-in-sorted-matrix.md)

**Hinglish:** Matrix values flat aur sort ascending; k-th smallest position k-1. Simpler solution memory/sort cost leta hai.

### C143

**Compute Numeric Average**

Implement `average(arr)` and export `{ average }`.

Level: Beginner

**English:** Sum values and divide by length; empty input follows zero contract.

**Sample solution**

```js
function average(arr) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

module.exports = { average };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return average([10, 20, 30]);
```

**Expected JSON:**

```json
20
```

**Case 2 — Handles alternate/edge case**

```js
return average([]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Handles minimal/empty case**

```js
return average([5]);
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/compute-numeric-average.md)

**Hinglish:** Reduce se sum nikalo aur array length se divide karo. Empty array par zero return karo taaki division by zero na ho.

### C144

**Maximum Depth of Binary Tree**

Compute depth of tree node objects `{ val, left, right }`. Implement `maxDepth(root)` and export `{ maxDepth }`.

Level: Beginner

**English:** Recursively return one plus larger depth of left/right subtree, null depth zero.

**Sample solution**

```js
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

module.exports = { maxDepth };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxDepth({
  val: 3,
  left: { val: 9 },
  right: { val: 20, left: { val: 15 }, right: { val: 7 } },
});
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return maxDepth(null);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return maxDepth({ val: 1 });
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-depth-of-binary-tree.md)

**Hinglish:** Leaf node ki depth 1 aur null ki 0 hai. Har parent par deeper child ki depth+1 se root ka maximum depth milta hai.

### C145

**Find Array Median**

Implement `median(arr)` and export `{ median }`.

Level: Beginner

**English:** Sort values; choose center for odd length or mean of two centers for even.

**Sample solution**

```js
function median(arr) {
  if (!arr.length) return null;
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

module.exports = { median };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [median([3, 1, 2]), median([1, 2, 3, 4])];
```

**Expected JSON:**

```json
[
  2,
  2.5
]
```

**Case 2 — Handles alternate/edge case**

```js
return median([]);
```

**Expected JSON:**

```json
null
```

**Case 3 — Handles minimal/empty case**

```js
return median([9]);
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-array-median.md)

**Hinglish:** Sorted copy ke odd center directly, even middle pair average; empty contract null.

### C146

**Invert Binary Tree**

Mirror a binary tree `{ val, left, right }` recursively. Implement `invertTree(root)` and export `{ invertTree }`.

Level: Beginner

**English:** Recursively construct a new tree swapping left and right branches.

**Sample solution**

```js
function invertTree(root) {
  if (!root) return null;
  return {
    val: root.val,
    left: invertTree(root.right),
    right: invertTree(root.left),
  };
}

module.exports = { invertTree };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return invertTree({ val: 2, left: { val: 1 }, right: { val: 3 } });
```

**Expected JSON:**

```json
{
  "val": 2,
  "left": {
    "val": 3,
    "left": null,
    "right": null
  },
  "right": {
    "val": 1,
    "left": null,
    "right": null
  }
}
```

**Case 2 — Alternate test case**

```js
return invertTree(null);
```

**Expected JSON:**

```json
null
```

**Case 3 — Edge/boundary case**

```js
return invertTree({ val: 1 });
```

**Expected JSON:**

```json
{
  "val": 1,
  "left": null,
  "right": null
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/invert-binary-tree.md)

**Hinglish:** Har new node same val, left original right se recursively copy aur right original left se. Source tree intact.

### C147

**Create Numeric Range Array**

Implement `range(start, end, step = 1)` and export `{ range }`.

Level: Beginner

**English:** Advance by step toward exclusive end, supporting descending ranges and rejecting zero step with empty output.

**Sample solution**

```js
function range(start, end, step = 1) {
  const out = [];
  if (step === 0) return out;
  if (step > 0) for (let i = start; i < end; i += step) out.push(i);
  else for (let i = start; i > end; i += step) out.push(i);
  return out;
}

module.exports = { range };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return range(0, 5);
```

**Expected JSON:**

```json
[
  0,
  1,
  2,
  3,
  4
]
```

**Case 2 — Handles alternate/edge case**

```js
return range(5, 0, -2);
```

**Expected JSON:**

```json
[
  5,
  3,
  1
]
```

**Case 3 — Handles minimal/empty case**

```js
return range(2, 2);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/create-numeric-range-array.md)

**Hinglish:** Positive step i<end, negative i>end tak values push. End included nahi, zero step empty.

### C148

**Binary Tree Level Order Traversal (BFS)**

Return level-by-level values array from tree `{ val, left, right }`. Implement `levelOrder(root)` and export `{ levelOrder }`.

Level: Intermediate

**English:** Use BFS queue, consuming one level's node count before appending its child nodes.

**Sample solution**

```js
function levelOrder(root) {
  if (!root) return [];
  const q = [root],
    out = [];
  while (q.length) {
    const sz = q.length,
      lvl = [];
    for (let i = 0; i < sz; i++) {
      const n = q.shift();
      lvl.push(n.val);
      if (n.left) q.push(n.left);
      if (n.right) q.push(n.right);
    }
    out.push(lvl);
  }
  return out;
}

module.exports = { levelOrder };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return levelOrder({
  val: 3,
  left: { val: 9 },
  right: { val: 20, left: { val: 15 }, right: { val: 7 } },
});
```

**Expected JSON:**

```json
[
  [
    3
  ],
  [
    9,
    20
  ],
  [
    15,
    7
  ]
]
```

**Case 2 — Alternate test case**

```js
return levelOrder(null);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return levelOrder({ val: 1 });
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

[Problem, starter and full fixture contract](../../../exercises/problems/binary-tree-level-order-traversal-bfs.md)

**Hinglish:** Current queue size ek level hai; nodes pop, val list aur children enqueue. Har depth ka separate array.

### C149

**Sum Array Objects By Key**

Implement `sumBy(arr, key)` and export `{ sumBy }`.

Level: Beginner

**English:** Add property or callback values across items, using the exercise's missing-property fallback.

**Sample solution**

```js
function sumBy(arr, key) {
  return arr.reduce(
    (s, item) => s + (typeof key === 'function' ? key(item) : item[key] || 0),
    0
  );
}

module.exports = { sumBy };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return sumBy([{ p: 10 }, { p: 25 }], 'p');
```

**Expected JSON:**

```json
35
```

**Case 2 — Handles alternate/edge case**

```js
return sumBy([{ v: 2 }, { v: 3 }], (x) => x.v * 2);
```

**Expected JSON:**

```json
10
```

**Case 3 — Handles minimal/empty case**

```js
return sumBy([], 'p');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sum-array-objects-by-key.md)

**Hinglish:** Object key ya callback se numeric measure nikalo aur reduce total. Missing property zero behavior defined hai.

### C150

**Validate Binary Search Tree**

Check whether binary tree `{ val, left, right }` satisfies BST ordering. Implement `isValidBST(root, min=-Infinity, max=Infinity)` and export `{ isValidBST }`.

Level: Intermediate

**English:** Carry valid lower/upper bounds down the tree; each node must be strictly inside its inherited range.

**Sample solution**

```js
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return (
    isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max)
  );
}

module.exports = { isValidBST };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return isValidBST({ val: 2, left: { val: 1 }, right: { val: 3 } });
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return isValidBST({
  val: 5,
  left: { val: 1 },
  right: { val: 4, left: { val: 3 }, right: { val: 6 } },
});
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return isValidBST(null);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/validate-binary-search-tree.md)

**Hinglish:** BST sirf parent compare nahi; ancestors ki min/max range maintain. Left upper=node val, right lower=node val.

### C151

**Lowest Common Ancestor of BST**

Find lowest common ancestor value of nodes `p` and `q` in BST. Implement `lowestCommonAncestorBST(root, p, q)` and export `{ lowestCommonAncestorBST }`.

Level: Intermediate

**English:** Walk down the BST while both targets lie on the same side; otherwise current node splits their paths.

**Sample solution**

```js
function lowestCommonAncestorBST(root, p, q) {
  let cur = root;
  while (cur) {
    if (p < cur.val && q < cur.val) cur = cur.left;
    else if (p > cur.val && q > cur.val) cur = cur.right;
    else return cur.val;
  }
  return null;
}

module.exports = { lowestCommonAncestorBST };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return lowestCommonAncestorBST(
  {
    val: 6,
    left: { val: 2, left: { val: 0 }, right: { val: 4 } },
    right: { val: 8 },
  },
  2,
  8
);
```

**Expected JSON:**

```json
6
```

**Case 2 — Alternate test case**

```js
return lowestCommonAncestorBST(
  {
    val: 6,
    left: { val: 2, left: { val: 0 }, right: { val: 4 } },
    right: { val: 8 },
  },
  0,
  4
);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return lowestCommonAncestorBST({ val: 2, left: { val: 1 } }, 2, 1);
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/lowest-common-ancestor-of-bst.md)

**Hinglish:** Dono target values root se chhoti toh left, dono badi toh right. Split ya root match par common ancestor.

### C152

**Diameter of Binary Tree**

Return edge length of longest path between any two tree nodes. Implement `diameterOfTree(root)` and export `{ diameterOfTree }`.

Level: Beginner

**English:** Compute subtree heights and maximize left-height plus right-height across every node.

**Sample solution**

```js
function diameterOfTree(root) {
  let best = 0;
  function h(n) {
    if (!n) return 0;
    const l = h(n.left),
      r = h(n.right);
    best = Math.max(best, l + r);
    return 1 + Math.max(l, r);
  }
  h(root);
  return best;
}

module.exports = { diameterOfTree };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return diameterOfTree({
  val: 1,
  left: { val: 2, left: { val: 4 }, right: { val: 5 } },
  right: { val: 3 },
});
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return diameterOfTree({ val: 1, left: { val: 2 } });
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return diameterOfTree(null);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/diameter-of-binary-tree.md)

**Hinglish:** Recursive depth calculate karte waqt left+right edges ka largest diameter record karo.

### C153

**Index Object Array By Key**

Implement `keyBy(arr, key)` and export `{ keyBy }`.

Level: Beginner

**English:** Build a null-prototype lookup using derived keys, with later duplicates replacing earlier entries.

**Sample solution**

```js
function keyBy(arr, key) {
  const out = Object.create(null);
  for (const item of arr)
    out[typeof key === 'function' ? key(item) : item[key]] = item;
  return out;
}

module.exports = { keyBy };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Returns a null-prototype dictionary; last duplicate wins.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return keyBy(
  [
    { id: 'u1', n: 'A' },
    { id: 'u2', n: 'B' },
  ],
  'id'
).u2;
```

**Expected JSON:**

```json
{
  "id": "u2",
  "n": "B"
}
```

**Case 2 — Handles alternate/edge case**

```js
return keyBy([], 'id');
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return keyBy([{ x: 9 }], (o) => o.x)['9'];
```

**Expected JSON:**

```json
{
  "x": 9
}
```

**Case 4 — Additional boundary regression**

```js
const result = keyBy([{ id: '__proto__', v: 7 }], 'id');
return [result.__proto__.v, Object.hasOwn(result, '__proto__')];
```

**Expected JSON:**

```json
[
  7,
  true
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/index-object-array-by-key.md)

**Hinglish:** Property/callback se key nikalo aur item under key store; duplicate last wins, special prototype names normal keys.

### C154

**Same Binary Tree Check**

Return true if two binary trees have identical structure and values. Implement `isSameTree(a, b)` and export `{ isSameTree }`.

Level: Beginner

**English:** Compare paired nodes recursively, requiring identical structure and values.

**Sample solution**

```js
function isSameTree(a, b) {
  if (!a && !b) return true;
  if (!a || !b || a.val !== b.val) return false;
  return isSameTree(a.left, b.left) && isSameTree(a.right, b.right);
}

module.exports = { isSameTree };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return isSameTree({ val: 1, left: { val: 2 } }, { val: 1, left: { val: 2 } });
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return isSameTree({ val: 1, left: { val: 2 } }, { val: 1, right: { val: 2 } });
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return isSameTree(null, null);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/same-binary-tree-check.md)

**Hinglish:** Dono null true, ek null false; val aur left-left/right-right recursively equal check.

### C155

**Convert Key-Value Pairs to Object**

Implement `fromPairs(pairs)` and export `{ fromPairs }`.

Level: Beginner

**English:** Convert [key,value] pairs to properties in an object, with duplicate keys overwritten.

**Sample solution**

```js
function fromPairs(pairs) {
  const out = {};
  for (const [k, v] of pairs) out[k] = v;
  return out;
}

module.exports = { fromPairs };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return fromPairs([
  ['a', 1],
  ['b', 2],
]);
```

**Expected JSON:**

```json
{
  "a": 1,
  "b": 2
}
```

**Case 2 — Handles alternate/edge case**

```js
return fromPairs([]);
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return fromPairs([['x', null]]);
```

**Expected JSON:**

```json
{
  "x": null
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/convert-key-value-pairs-to-object.md)

**Hinglish:** Pairs destructure k,v aur object mein assign; duplicate key ka last value final.

### C156

**Reverse Linked List Nodes**

Reverse a singly linked list `{ val, next }` iteratively. Implement `reverseList(head)` and export `{ reverseList }`.

Level: Beginner

**English:** Reverse each link while retaining the next node, then return the new head.

**Sample solution**

```js
function reverseList(head) {
  let prev = null,
    cur = head;
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
}

module.exports = { reverseList };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
const h = reverseList({ val: 1, next: { val: 2, next: { val: 3, next: null } } });
return [h.val, h.next.val, h.next.next.val];
```

**Expected JSON:**

```json
[
  3,
  2,
  1
]
```

**Case 2 — Alternate test case**

```js
return reverseList(null);
```

**Expected JSON:**

```json
null
```

**Case 3 — Edge/boundary case**

```js
return reverseList({ val: 9, next: null }).val;
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/reverse-linked-list-nodes.md)

**Hinglish:** Current.next ko previous par set karne se pehle original next save. Pointer advance; final previous new head.

### C157

**Check Whether Value Is Empty**

Implement `isEmpty(val)` and export `{ isEmpty }`.

Level: Beginner

**English:** Use the contract-specific length/size/key count for containers and nullish values as empty.

**Sample solution**

```js
function isEmpty(val) {
  if (val == null) return true;
  if (Array.isArray(val) || typeof val === 'string') return val.length === 0;
  if (val instanceof Map || val instanceof Set) return val.size === 0;
  if (typeof val === 'object') return Object.keys(val).length === 0;
  return false;
}

module.exports = { isEmpty };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [isEmpty(null), isEmpty([]), isEmpty({}), isEmpty(''), isEmpty({ a: 1 })];
```

**Expected JSON:**

```json
[
  true,
  true,
  true,
  true,
  false
]
```

**Case 2 — Handles alternate/edge case**

```js
return isEmpty(new Set());
```

**Expected JSON:**

```json
true
```

**Case 3 — Handles minimal/empty case**

```js
return isEmpty([1]);
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-whether-value-is-empty.md)

**Hinglish:** Nullish true; array/string length, Map/Set size aur object keys count zero check karo. Numbers/boolean empty nahi.

### C158

**Merge Two Sorted Linked Lists**

Merge two sorted singly linked lists `{ val, next }` into one sorted list. Implement `mergeTwoLists(l1, l2)` and export `{ mergeTwoLists }`.

Level: Beginner

**English:** Merge ordered linked-list nodes through a tail pointer, appending the remaining tail after one ends.

**Sample solution**

```js
function mergeTwoLists(l1, l2) {
  const dummy = { val: 0, next: null };
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}

module.exports = { mergeTwoLists };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
let h = mergeTwoLists(
  { val: 1, next: { val: 3, next: null } },
  { val: 2, next: { val: 4, next: null } }
);
const out = [];
while (h) {
  out.push(h.val);
  h = h.next;
}
return out;
```

**Expected JSON:**

```json
[
  1,
  2,
  3,
  4
]
```

**Case 2 — Alternate test case**

```js
return mergeTwoLists(null, null);
```

**Expected JSON:**

```json
null
```

**Case 3 — Edge/boundary case**

```js
return mergeTwoLists({ val: 5, next: null }, null).val;
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/merge-two-sorted-linked-lists.md)

**Hinglish:** Dono heads compare aur smaller node link karo. Ek list exhaust par doosri remainder attach.

### C159

**Strip Null and Undefined From Object**

Implement `cleanObject(obj)` and export `{ cleanObject }`.

Level: Beginner

**English:** Copy only own entries whose values are neither null nor undefined.

**Sample solution**

```js
function cleanObject(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj))
    if (v !== null && v !== undefined) out[k] = v;
  return out;
}

module.exports = { cleanObject };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return cleanObject({ a: 1, b: null, c: undefined, d: 0, e: '' });
```

**Expected JSON:**

```json
{
  "a": 1,
  "d": 0,
  "e": ""
}
```

**Case 2 — Handles alternate/edge case**

```js
return cleanObject({ x: null });
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return cleanObject({});
```

**Expected JSON:**

```json
{}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/strip-null-and-undefined-from-object.md)

**Hinglish:** Nullish property skip; false, 0 aur empty string preserve because meaningful values hain.

### C160

**Find Middle of Linked List**

Return middle node value using slow/fast pointers (second middle if even). Implement `middleNodeVal(head)` and export `{ middleNodeVal }`.

Level: Beginner

**English:** Advance slow pointer once and fast pointer twice until fast reaches end.

**Sample solution**

```js
function middleNodeVal(head) {
  let s = head,
    f = head;
  while (f && f.next) {
    s = s.next;
    f = f.next.next;
  }
  return s ? s.val : null;
}

module.exports = { middleNodeVal };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return middleNodeVal({ val: 1, next: { val: 2, next: { val: 3, next: null } } });
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return middleNodeVal({
  val: 1,
  next: { val: 2, next: { val: 3, next: { val: 4, next: null } } },
});
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return middleNodeVal(null);
```

**Expected JSON:**

```json
null
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-middle-of-linked-list.md)

**Hinglish:** Fast 2 steps, slow 1 step se slow middle tak, even length mein later middle result.

### C161

**Recursively Freeze Object Tree**

Implement `deepFreeze(obj)` and export `{ deepFreeze }`.

Level: Intermediate

**English:** Recursively freeze each object and nested enumerable child under the acyclic plain-tree contract.

**Sample solution**

```js
function deepFreeze(obj) {
  if (obj && typeof obj === 'object') {
    Object.freeze(obj);
    for (const v of Object.values(obj)) deepFreeze(v);
  }
  return obj;
}

module.exports = { deepFreeze };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const o = deepFreeze({ a: { b: 1 } });
return [Object.isFrozen(o), Object.isFrozen(o.a)];
```

**Expected JSON:**

```json
[
  true,
  true
]
```

**Case 2 — Handles alternate/edge case**

```js
return deepFreeze(42);
```

**Expected JSON:**

```json
42
```

**Case 3 — Handles minimal/empty case**

```js
return Object.isFrozen(deepFreeze([1, 2]));
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/recursively-freeze-object-tree.md)

**Hinglish:** Outer freeze alone shallow hai; children recurse karke freeze karo. Cycles is simplified implementation mein supported nahi.

### C162

**Count Palindromic Substrings**

Count how many substrings of `s` are palindromes. Implement `countSubstrings(s)` and export `{ countSubstrings }`.

Level: Intermediate

**English:** Expand around all potential odd and even centers, counting each matching palindrome.

**Sample solution**

```js
function countSubstrings(s) {
  let cnt = 0;
  const exp = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      cnt++;
      l--;
      r++;
    }
  };
  for (let i = 0; i < s.length; i++) {
    exp(i, i);
    exp(i, i + 1);
  }
  return cnt;
}

module.exports = { countSubstrings };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return countSubstrings('aaa');
```

**Expected JSON:**

```json
6
```

**Case 2 — Alternate test case**

```js
return countSubstrings('abc');
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return countSubstrings('');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-palindromic-substrings.md)

**Hinglish:** Har center pair se left/right expand; equality jitni baar continue, utne palindromic substrings count.

### C163

**Merge Two Sorted Arrays**

Implement `mergeSorted(a, b)` and export `{ mergeSorted }`.

Level: Beginner

**English:** Use two indices to choose smaller next element from sorted arrays and append remaining values.

**Sample solution**

```js
function mergeSorted(a, b) {
  const out = [];
  let i = 0,
    j = 0;
  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  while (i < a.length) out.push(a[i++]);
  while (j < b.length) out.push(b[j++]);
  return out;
}

module.exports = { mergeSorted };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return mergeSorted([1, 3, 5], [2, 4, 6]);
```

**Expected JSON:**

```json
[
  1,
  2,
  3,
  4,
  5,
  6
]
```

**Case 2 — Handles alternate/edge case**

```js
return mergeSorted([], [1, 2]);
```

**Expected JSON:**

```json
[
  1,
  2
]
```

**Case 3 — Handles minimal/empty case**

```js
return mergeSorted([1], []);
```

**Expected JSON:**

```json
[
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/merge-two-sorted-arrays.md)

**Hinglish:** Dono sorted arrays ke current values compare, smaller push. Ek khatam toh doosri remainder append.

### C164

**Counting Bits (0..N Popcount)**

Return array of number of `1` bits for every `i` from `0` to `n`. Implement `countBits(n)` and export `{ countBits }`.

Level: Beginner

**English:** Reuse dp[i>>1] and add the least significant bit (i & 1) to obtain the popcount for i.

**Sample solution**

```js
function countBits(n) {
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);
  return dp;
}

module.exports = { countBits };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return countBits(5);
```

**Expected JSON:**

```json
[
  0,
  1,
  1,
  2,
  1,
  2
]
```

**Case 2 — Alternate test case**

```js
return countBits(0);
```

**Expected JSON:**

```json
[
  0
]
```

**Case 3 — Edge/boundary case**

```js
return countBits(2);
```

**Expected JSON:**

```json
[
  0,
  1,
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/counting-bits-0-n-popcount.md)

**Hinglish:** i ko right-shift se half karo; dp[half] already available hai. i&1 last bit add karke next popcount.

### C165

**Binary Search Index Finder**

Implement `binarySearch(arr, target)` and export `{ binarySearch }`.

Level: Beginner

**English:** Binary-search sorted values, narrowing left or right until target is found or bounds cross.

**Sample solution**

```js
function binarySearch(arr, target) {
  let l = 0,
    r = arr.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (arr[m] === target) return m;
    if (arr[m] < target) l = m + 1;
    else r = m - 1;
  }
  return -1;
}

module.exports = { binarySearch };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return binarySearch([1, 3, 5, 7, 9], 7);
```

**Expected JSON:**

```json
3
```

**Case 2 — Handles alternate/edge case**

```js
return binarySearch([1, 3, 5], 4);
```

**Expected JSON:**

```json
-1
```

**Case 3 — Handles minimal/empty case**

```js
return binarySearch([], 1);
```

**Expected JSON:**

```json
-1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/binary-search-index-finder.md)

**Hinglish:** Mid compare, smaller target left aur bigger right. Match index, no match -1.

### C166

**Iterative Factorial Calculator**

Implement `factorial(n)` and export `{ factorial }`.

Level: Beginner

**English:** Multiply successive integers from 2 to n with accumulator starting at one.

**Sample solution**

```js
function factorial(n) {
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

module.exports = { factorial };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [factorial(0), factorial(5)];
```

**Expected JSON:**

```json
[
  1,
  120
]
```

**Case 2 — Handles alternate/edge case**

```js
return factorial(1);
```

**Expected JSON:**

```json
1
```

**Case 3 — Handles minimal/empty case**

```js
return factorial(6);
```

**Expected JSON:**

```json
720
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/iterative-factorial-calculator.md)

**Hinglish:** 1 se accumulator, 2..n multiply. 0! aur 1! unit value 1.

### C167

**Happy Number Cycle Detection**

Return true if repeatedly summing squared digits eventually reaches `1`. Implement `isHappy(n)` and export `{ isHappy }`.

Level: Beginner

**English:** Repeatedly sum squares of digits and detect repeated intermediate values to rule out cycles.

**Sample solution**

```js
function isHappy(n) {
  const seen = new Set();
  while (n !== 1 && !seen.has(n)) {
    seen.add(n);
    let s = 0;
    while (n > 0) {
      const d = n % 10;
      s += d * d;
      n = Math.floor(n / 10);
    }
    n = s;
  }
  return n === 1;
}

module.exports = { isHappy };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [isHappy(19), isHappy(2)];
```

**Expected JSON:**

```json
[
  true,
  false
]
```

**Case 2 — Alternate test case**

```js
return isHappy(1);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return isHappy(7);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/happy-number-cycle-detection.md)

**Hinglish:** Digits squares add karo. 1 mila toh happy, seen number repeat ho toh endless cycle unhappy.

### C168

**Prime Number Checker**

Implement `isPrime(n)` and export `{ isPrime }`.

Level: Beginner

**English:** Check candidate divisibility only up to its square root after rejecting numbers below two.

**Sample solution**

```js
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

module.exports = { isPrime };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [isPrime(1), isPrime(2), isPrime(17), isPrime(18)];
```

**Expected JSON:**

```json
[
  false,
  true,
  true,
  false
]
```

**Case 2 — Handles alternate/edge case**

```js
return isPrime(97);
```

**Expected JSON:**

```json
true
```

**Case 3 — Handles minimal/empty case**

```js
return isPrime(0);
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/prime-number-checker.md)

**Hinglish:** n<2 prime nahi; sqrt(n) tak divisor mil gaya toh composite, otherwise prime.

### C169

**Plus One to Big Integer Array**

Increment integer represented as array of decimal digits by 1. Implement `plusOne(digits)` and export `{ plusOne }`.

Level: Beginner

**English:** Carry one from the last digit toward the front; prepend one if all digits overflow.

**Sample solution**

```js
function plusOne(digits) {
  const d = [...digits];
  for (let i = d.length - 1; i >= 0; i--) {
    if (d[i] < 9) {
      d[i]++;
      return d;
    }
    d[i] = 0;
  }
  d.unshift(1);
  return d;
}

module.exports = { plusOne };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return plusOne([1, 2, 9]);
```

**Expected JSON:**

```json
[
  1,
  3,
  0
]
```

**Case 2 — Alternate test case**

```js
return plusOne([9, 9]);
```

**Expected JSON:**

```json
[
  1,
  0,
  0
]
```

**Case 3 — Edge/boundary case**

```js
return plusOne([0]);
```

**Expected JSON:**

```json
[
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/plus-one-to-big-integer-array.md)

**Hinglish:** Rightmost digit +1. 9 ho toh 0 carry left, all 9s ho toh leading 1 add.

### C170

**Greatest Common Divisor (GCD)**

Implement `gcd(a, b)` and export `{ gcd }`.

Level: Beginner

**English:** Apply Euclid's algorithm, replacing the pair with divisor and remainder until remainder is zero.

**Sample solution**

```js
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

module.exports = { gcd };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return gcd(48, 18);
```

**Expected JSON:**

```json
6
```

**Case 2 — Handles alternate/edge case**

```js
return gcd(7, 13);
```

**Expected JSON:**

```json
1
```

**Case 3 — Handles minimal/empty case**

```js
return gcd(0, 5);
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/greatest-common-divisor-gcd.md)

**Hinglish:** GCD(a,b)=GCD(b,a%b); b zero hone par remaining absolute value gcd.

### C171

**Check Power of Two (O(1))**

Return true if `n` is a positive power of 2 using bit operations. Implement `isPowerOfTwo(n)` and export `{ isPowerOfTwo }`.

Level: Beginner

**English:** Convert a positive safe integer to BigInt and test whether clearing the lowest set bit leaves zero.

**Sample solution**

```js
function isPowerOfTwo(n) {
  if (!Number.isSafeInteger(n) || n <= 0) return false;
  const x = BigInt(n);
  return (x & (x - 1n)) === 0n;
}

module.exports = { isPowerOfTwo };
```

**Contract constraints:**

- Input is a Number safe integer; BigInt avoids truncating the bitwise operation to 32 bits.

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [isPowerOfTwo(1), isPowerOfTwo(16), isPowerOfTwo(3), isPowerOfTwo(0)];
```

**Expected JSON:**

```json
[
  true,
  true,
  false,
  false
]
```

**Case 2 — Alternate test case**

```js
return isPowerOfTwo(-4);
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return isPowerOfTwo(1024);
```

**Expected JSON:**

```json
true
```

**Case 4 — Additional boundary regression**

```js
return [
  isPowerOfTwo(2 ** 40),
  isPowerOfTwo(2 ** 40 + 1),
  isPowerOfTwo(1.5),
  isPowerOfTwo(2 ** 53),
];
```

**Expected JSON:**

```json
[
  true,
  false,
  false,
  false
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-power-of-two-o-1.md)

**Hinglish:** Power-of-two mein exactly ek set bit. BigInt x & (x-1n) zero test 32-bit Number truncation avoid karta hai.

### C172

**Least Common Multiple (LCM)**

Implement `lcm(a, b)` and export `{ lcm }`.

Level: Beginner

**English:** Use absolute product divided by greatest common divisor, respecting zero input.

**Sample solution**

```js
function lcm(a, b) {
  if (!a || !b) return 0;
  let x = Math.abs(a),
    y = Math.abs(b);
  while (y) {
    [x, y] = [y, x % y];
  }
  return Math.abs(a * b) / x;
}

module.exports = { lcm };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return lcm(4, 6);
```

**Expected JSON:**

```json
12
```

**Case 2 — Handles alternate/edge case**

```js
return lcm(0, 5);
```

**Expected JSON:**

```json
0
```

**Case 3 — Handles minimal/empty case**

```js
return lcm(7, 3);
```

**Expected JSON:**

```json
21
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/least-common-multiple-lcm.md)

**Hinglish:** LCM smallest shared multiple hai; gcd se divide product ya equivalent formula. A/B zero ho toh LCM zero.

### C173

**Generate N×N Spiral Matrix**

Fill an n×n matrix with integers `1..n^2` in clockwise spiral order. Implement `generateSpiral(n)` and export `{ generateSpiral }`.

Level: Intermediate

**English:** Fill square cells in clockwise boundary order while incrementing the next number.

**Sample solution**

```js
function generateSpiral(n) {
  const m = Array.from({ length: n }, () => new Array(n).fill(0));
  let top = 0,
    bot = n - 1,
    left = 0,
    right = n - 1,
    v = 1;
  while (top <= bot && left <= right) {
    for (let c = left; c <= right; c++) m[top][c] = v++;
    top++;
    for (let r = top; r <= bot; r++) m[r][right] = v++;
    right--;
    for (let c = right; c >= left; c--) m[bot][c] = v++;
    bot--;
    for (let r = bot; r >= top; r--) m[r][left] = v++;
    left++;
  }
  return m;
}

module.exports = { generateSpiral };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return generateSpiral(3);
```

**Expected JSON:**

```json
[
  [
    1,
    2,
    3
  ],
  [
    8,
    9,
    4
  ],
  [
    7,
    6,
    5
  ]
]
```

**Case 2 — Alternate test case**

```js
return generateSpiral(1);
```

**Expected JSON:**

```json
[
  [
    1
  ]
]
```

**Case 3 — Edge/boundary case**

```js
return generateSpiral(2);
```

**Expected JSON:**

```json
[
  [
    1,
    2
  ],
  [
    4,
    3
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/generate-n-n-spiral-matrix.md)

**Hinglish:** 1 se n*n tak values top, right, bottom reverse aur left reverse mein fill karo. Har side ke baad boundary shrink karo.

### C174

**Temperature Scale Converter**

Implement `cToF(c)` and export `{ cToF }`.

Level: Beginner

**English:** Convert Celsius to Fahrenheit using c*9/5+32, rounded to two decimal places.

**Sample solution**

```js
function cToF(c) {
  return Number(((c * 9) / 5 + 32).toFixed(2));
}

module.exports = { cToF };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [cToF(0), cToF(100)];
```

**Expected JSON:**

```json
[
  32,
  212
]
```

**Case 2 — Handles alternate/edge case**

```js
return cToF(-40);
```

**Expected JSON:**

```json
-40
```

**Case 3 — Handles minimal/empty case**

```js
return cToF(37);
```

**Expected JSON:**

```json
98.6
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/temperature-scale-converter.md)

**Hinglish:** Celsius ko 9/5 se multiply aur 32 add karo. Result ko two decimal round karke Number return.

### C175

**Longest Common Subsequence (LCS)**

Return length of longest common subsequence between strings `a` and `b`. Implement `lcs(a, b)` and export `{ lcs }`.

Level: Intermediate

**English:** Use prefix DP; matching letters extend diagonal LCS, otherwise take max of excluding either last character.

**Sample solution**

```js
function lcs(a, b) {
  const m = a.length,
    n = b.length;
  let dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= m; i++) {
    const ndp = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++)
      ndp[j] = a[i - 1] === b[j - 1] ? dp[j - 1] + 1 : Math.max(dp[j], ndp[j - 1]);
    dp = ndp;
  }
  return dp[n];
}

module.exports = { lcs };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return lcs('abcde', 'ace');
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return lcs('abc', 'def');
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return lcs('', 'a');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-common-subsequence-lcs.md)

**Hinglish:** Characters match par 1+diagonal, mismatch par max(top,left). DP final cell longest common subsequence length.

### C176

**Run-Length String Encoding**

Implement `rleEncode(str)` and export `{ rleEncode }`.

Level: Intermediate

**English:** Count consecutive runs of the same character and append character plus run length.

**Sample solution**

```js
function rleEncode(str) {
  if (!str) return '';
  let out = '',
    count = 1;
  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) count++;
    else {
      out += str[i - 1] + count;
      count = 1;
    }
  }
  return out;
}

module.exports = { rleEncode };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return rleEncode('aaabbc');
```

**Expected JSON:**

```json
"a3b2c1"
```

**Case 2 — Handles alternate/edge case**

```js
return rleEncode('');
```

**Expected JSON:**

```json
""
```

**Case 3 — Handles minimal/empty case**

```js
return rleEncode('x');
```

**Expected JSON:**

```json
"x1"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/run-length-string-encoding.md)

**Hinglish:** String scan mein same char streak increment; next different aaye toh previous char/count emit. Runs only, global frequency nahi.

### C177

**Gas Station Circular Tour**

Find starting gas station index to complete circular route, or `-1`. Implement `canCompleteCircuit(gas, cost)` and export `{ canCompleteCircuit }`.

Level: Intermediate

**English:** Track total net gas and current suffix tank; reset candidate after deficit, return start if total nonnegative.

**Sample solution**

```js
function canCompleteCircuit(gas, cost) {
  let tot = 0,
    cur = 0,
    start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    tot += diff;
    cur += diff;
    if (cur < 0) {
      start = i + 1;
      cur = 0;
    }
  }
  return tot >= 0 ? start : -1;
}

module.exports = { canCompleteCircuit };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return canCompleteCircuit([2, 3, 4], [3, 4, 3]);
```

**Expected JSON:**

```json
-1
```

**Case 3 — Edge/boundary case**

```js
return canCompleteCircuit([5], [4]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/gas-station-circular-tour.md)

**Hinglish:** Current segment gas-cost negative ho toh us segment se start impossible; next station candidate. Overall total>=0 required.

### C178

**Run-Length String Decoding**

Implement `rleDecode(str)` and export `{ rleDecode }`.

Level: Intermediate

**English:** Match letter-plus-decimal-count runs with a regex and repeat each matched letter by its count.

**Sample solution**

```js
function rleDecode(str) {
  return String(str).replace(/([a-zA-Z])(\d+)/g, (_, c, n) => c.repeat(Number(n)));
}

module.exports = { rleDecode };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return rleDecode('a3b2c1');
```

**Expected JSON:**

```json
"aaabbc"
```

**Case 2 — Handles alternate/edge case**

```js
return rleDecode('');
```

**Expected JSON:**

```json
""
```

**Case 3 — Handles minimal/empty case**

```js
return rleDecode('z4');
```

**Expected JSON:**

```json
"zzzz"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/run-length-string-decoding.md)

**Hinglish:** Regex letter aur following digits ko capture karti hai. Count Number mein convert, letter repeat se decoded run.

### C179

**Minimum Jumps to Reach End**

Return minimum number of jumps to reach last index. Implement `minJumps(nums)` and export `{ minJumps }`.

Level: Intermediate

**English:** Greedily track reachable frontier per jump; return -1 when unable to extend it.

**Sample solution**

```js
function minJumps(nums) {
  if (nums.length < 2) return 0;
  let jumps = 0,
    end = 0,
    far = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    if (i > far) return -1;
    far = Math.max(far, i + nums[i]);
    if (i === end) {
      if (far === end) return -1;
      jumps++;
      end = far;
      if (end >= nums.length - 1) return jumps;
    }
  }
  return -1;
}

module.exports = { minJumps };
```

**Contract constraints:**

- Nonnegative integer jump lengths; returns -1 when the final position is unreachable.

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minJumps([2, 3, 1, 1, 4]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return minJumps([2, 3, 0, 1, 4]);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return minJumps([0]);
```

**Expected JSON:**

```json
0
```

**Case 4 — Additional boundary regression**

```js
return [minJumps([3, 2, 1, 0, 4]), minJumps([0, 1]), minJumps([2, 0, 1])];
```

**Expected JSON:**

```json
[
  -1,
  -1,
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-jumps-to-reach-end.md)

**Hinglish:** Current jump range end tak max next reachable track. End par jumps++, no progress ho toh unreachable -1.

### C180

**Find Pivot Equilibrium Index**

Return leftmost index where left sum equals right sum, else `-1`. Implement `pivotIndex(nums)` and export `{ pivotIndex }`.

Level: Beginner

**English:** Maintain left sum while deriving right sum from total minus current and left; return matching index.

**Sample solution**

```js
function pivotIndex(nums) {
  const tot = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  for (let i = 0; i < nums.length; i++) {
    if (left === tot - left - nums[i]) return i;
    left += nums[i];
  }
  return -1;
}

module.exports = { pivotIndex };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return pivotIndex([1, 7, 3, 6, 5, 6]);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return pivotIndex([1, 2, 3]);
```

**Expected JSON:**

```json
-1
```

**Case 3 — Edge/boundary case**

```js
return pivotIndex([2, 1, -1]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-pivot-equilibrium-index.md)

**Hinglish:** Total sum calculate, har i par right=total-left-current. Equal left/right par pivot return.

### C181

**Practice implementation of Array flatMap**

Implement `myFlatMap(arr, fn)` and export `{ myFlatMap }`.

Level: Beginner

**English:** Invoke mapper per index and expand array results by one level; append scalar results directly.

**Sample solution**

```js
function myFlatMap(arr, fn) {
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    const r = fn(arr[i], i, arr);
    if (Array.isArray(r)) out.push(...r);
    else out.push(r);
  }
  return out;
}

module.exports = { myFlatMap };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return myFlatMap([1, 2, 3], (x) => [x, x * 2]);
```

**Expected JSON:**

```json
[
  1,
  2,
  2,
  4,
  3,
  6
]
```

**Case 2 — Handles alternate/edge case**

```js
return myFlatMap([], (x) => x);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return myFlatMap([1, 2], (x) => x + 1);
```

**Expected JSON:**

```json
[
  2,
  3
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-array-flatmap.md)

**Hinglish:** Callback output array ho toh spread push, scalar normal push. Ye simplified dense-array implementation hai, sparse native fidelity claim nahi.

### C182

**Maximum Average Subarray of Length K**

Find contiguous subarray of length `k` having maximum average value. Implement `findMaxAverage(nums, k)` and export `{ findMaxAverage }`.

Level: Beginner

**English:** Maintain rolling sum of k consecutive elements and maximize sum/k.

**Sample solution**

```js
function findMaxAverage(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    best = Math.max(best, sum);
  }
  return best / k;
}

module.exports = { findMaxAverage };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findMaxAverage([1, 12, -5, -6, 50, 3], 4);
```

**Expected JSON:**

```json
12.75
```

**Case 2 — Alternate test case**

```js
return findMaxAverage([5], 1);
```

**Expected JSON:**

```json
5
```

**Case 3 — Edge/boundary case**

```js
return findMaxAverage([0, 4, 0, 3, 2], 1);
```

**Expected JSON:**

```json
4
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-average-subarray-of-length-k.md)

**Hinglish:** First k ka sum; next window mein entering add aur leaving subtract. Maximum sum divided by k answer.

### C183

**Practice implementation of Array Every**

Implement `myEvery(arr, pred)` and export `{ myEvery }`.

Level: Beginner

**English:** Snapshot length, skip absent indices, and terminate on first false predicate result.

**Sample solution**

```js
function myEvery(arr, pred) {
  const length = arr.length;
  if (typeof pred !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++)
    if (i in arr && !pred(arr[i], i, arr)) return false;
  return true;
}

module.exports = { myEvery };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Ordinary arrays; empty slots are skipped.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [
  myEvery([2, 4, 6], (x) => x % 2 === 0),
  myEvery([2, 3], (x) => x % 2 === 0),
];
```

**Expected JSON:**

```json
[
  true,
  false
]
```

**Case 2 — Handles alternate/edge case**

```js
return myEvery([], () => false);
```

**Expected JSON:**

```json
true
```

**Case 3 — Handles minimal/empty case**

```js
return myEvery([1], (x) => x === 1);
```

**Expected JSON:**

```json
true
```

**Case 4 — Additional boundary regression**

```js
let calls = 0;
const result = myEvery(new Array(3), () => {
  calls++;
  return false;
});
return [result, calls];
```

**Expected JSON:**

```json
[
  true,
  0
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-array-every.md)

**Hinglish:** Har present element test karo; predicate false mila toh immediately false. Empty ya only holes hain toh true.

### C184

**Practice implementation of Array Some**

Implement `mySome(arr, pred)` and export `{ mySome }`.

Level: Beginner

**English:** Snapshot length, skip holes, and return true as soon as an element satisfies predicate.

**Sample solution**

```js
function mySome(arr, pred) {
  const length = arr.length;
  if (typeof pred !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++)
    if (i in arr && pred(arr[i], i, arr)) return true;
  return false;
}

module.exports = { mySome };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Ordinary arrays; empty slots are skipped.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [
  mySome([1, 3, 4], (x) => x % 2 === 0),
  mySome([1, 3], (x) => x % 2 === 0),
];
```

**Expected JSON:**

```json
[
  true,
  false
]
```

**Case 2 — Handles alternate/edge case**

```js
return mySome([], () => true);
```

**Expected JSON:**

```json
false
```

**Case 3 — Handles minimal/empty case**

```js
return mySome([5], (x) => x === 5);
```

**Expected JSON:**

```json
true
```

**Case 4 — Additional boundary regression**

```js
let calls = 0;
const result = mySome(new Array(3), () => {
  calls++;
  return true;
});
return [result, calls];
```

**Expected JSON:**

```json
[
  false,
  0
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-array-some.md)

**Hinglish:** Present elements mein koi predicate true toh return true; empty ya all false par false.

### C185

**Asteroid Collision Simulation**

Simulate positive (right) and negative (left) asteroids colliding by magnitude. Implement `asteroidCollision(asts)` and export `{ asteroidCollision }`.

Level: Intermediate

**English:** Use a stack; only positive previous asteroid and negative current asteroid can collide, cancel smaller magnitudes.

**Sample solution**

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

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return asteroidCollision([5, 10, -5]);
```

**Expected JSON:**

```json
[
  5,
  10
]
```

**Case 2 — Alternate test case**

```js
return asteroidCollision([8, -8]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return asteroidCollision([10, 2, -5]);
```

**Expected JSON:**

```json
[
  10
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/asteroid-collision-simulation.md)

**Hinglish:** Right-moving positive aur incoming left-moving negative face-to-face collide. Smaller destroy, equal dono, surviving stack answer.

### C186

**Practice implementation of Array findIndex**

Implement `myFindIndex(arr, pred)` and export `{ myFindIndex }`.

Level: Beginner

**English:** Scan initial length and return the index of the first predicate success, or -1.

**Sample solution**

```js
function myFindIndex(arr, pred) {
  for (let i = 0; i < arr.length; i++) if (pred(arr[i], i, arr)) return i;
  return -1;
}

module.exports = { myFindIndex };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return myFindIndex([10, 20, 30], (x) => x > 15);
```

**Expected JSON:**

```json
1
```

**Case 2 — Handles alternate/edge case**

```js
return myFindIndex([1, 2], (x) => x > 9);
```

**Expected JSON:**

```json
-1
```

**Case 3 — Handles minimal/empty case**

```js
return myFindIndex([], () => true);
```

**Expected JSON:**

```json
-1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-array-findindex.md)

**Hinglish:** Callback index order mein run, first truthy result ka index. findIndex holes ko undefined access de sakta hai.

### C187

**Next Greater Element in Subset**

For each element in `sub`, find its next greater element in `nums`, else `-1`. Implement `nextGreaterElement(sub, nums)` and export `{ nextGreaterElement }`.

Level: Beginner

**English:** Map each relevant number to its next greater value using a monotonic stack over reference array.

**Sample solution**

```js
function nextGreaterElement(sub, nums) {
  const map = new Map(),
    st = [];
  for (const n of nums) {
    while (st.length && st[st.length - 1] < n) map.set(st.pop(), n);
    st.push(n);
  }
  return sub.map((x) => map.get(x) ?? -1);
}

module.exports = { nextGreaterElement };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return nextGreaterElement([4, 1, 2], [1, 3, 4, 2]);
```

**Expected JSON:**

```json
[
  -1,
  3,
  -1
]
```

**Case 2 — Alternate test case**

```js
return nextGreaterElement([2, 4], [1, 2, 3, 4]);
```

**Expected JSON:**

```json
[
  3,
  -1
]
```

**Case 3 — Edge/boundary case**

```js
return nextGreaterElement([], [1]);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/next-greater-element-in-subset.md)

**Hinglish:** Reference array scan mein bigger incoming value pending smaller top ka next greater banata hai; subset query Map lookup.

### C188

**Practice implementation of Object.entries**

Implement `myEntries(obj)` and export `{ myEntries }`.

Level: Beginner

**English:** Collect pairs of each own enumerable string key and its value.

**Sample solution**

```js
function myEntries(obj) {
  const out = [];
  for (const k of Object.keys(obj)) out.push([k, obj[k]]);
  return out;
}

module.exports = { myEntries };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return myEntries({ a: 1, b: 2 });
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
return myEntries({});
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return myEntries({ x: null });
```

**Expected JSON:**

```json
[
  [
    "x",
    null
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-object-entries.md)

**Hinglish:** Object.keys se enumerable own keys, har key ke value ko [key,value] array mein add.

### C189

**Decode `3[a2[c]]` Nested String**

Decode nested `k[encoded_string]` format strings. Implement `decodeString(s)` and export `{ decodeString }`.

Level: Intermediate

**English:** Maintain nested count/string stack and expand bracketed segment on closing bracket.

**Sample solution**

```js
function decodeString(s) {
  const st = [];
  let cur = '',
    k = 0;
  for (const c of s) {
    if (c >= '0' && c <= '9') k = k * 10 + Number(c);
    else if (c === '[') {
      st.push([cur, k]);
      cur = '';
      k = 0;
    } else if (c === ']') {
      const [prev, n] = st.pop();
      cur = prev + cur.repeat(n);
    } else cur += c;
  }
  return cur;
}

module.exports = { decodeString };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return decodeString('3[a2[c]]');
```

**Expected JSON:**

```json
"accaccacc"
```

**Case 2 — Alternate test case**

```js
return decodeString('2[abc]3[cd]ef');
```

**Expected JSON:**

```json
"abcabccdcdcdef"
```

**Case 3 — Edge/boundary case**

```js
return decodeString('abc');
```

**Expected JSON:**

```json
"abc"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/decode-3-a2-c-nested-string.md)

**Hinglish:** Digit count parse, '[' outer prefix store, ']' par inner text repeated count times previous prefix mein append.

### C190

**Practice implementation of Object.fromEntries**

Implement `myFromEntries(iter)` and export `{ myFromEntries }`.

Level: Beginner

**English:** Iterate entry objects and create own enumerable data properties using defineProperty, including special keys.

**Sample solution**

```js
function myFromEntries(iter) {
  const out = {};
  for (const entry of iter) {
    if (
      entry === null ||
      (typeof entry !== 'object' && typeof entry !== 'function')
    )
      throw new TypeError('Expected an entry object');
    Object.defineProperty(out, entry[0], {
      value: entry[1],
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }
  return out;
}

module.exports = { myFromEntries };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return myFromEntries(
  new Map([
    ['a', 1],
    ['b', 2],
  ])
);
```

**Expected JSON:**

```json
{
  "a": 1,
  "b": 2
}
```

**Case 2 — Handles alternate/edge case**

```js
return myFromEntries([]);
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return myFromEntries([['k', false]]);
```

**Expected JSON:**

```json
{
  "k": false
}
```

**Case 4 — Additional boundary regression**

```js
const result = myFromEntries([
  ['__proto__', { x: 1 }],
  ['constructor', 2],
]);
return [
  Object.hasOwn(result, '__proto__'),
  Object.getPrototypeOf(result) === Object.prototype,
  result.constructor,
];
```

**Expected JSON:**

```json
[
  true,
  true,
  2
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/practice-implementation-of-object-fromentries.md)

**Hinglish:** Pairs se key/value read aur defineProperty se write; '__proto__' setter invoke kiye bina normal own key create.

### C191

**Check Isomorphic Strings**

Return true if characters in `s` map one-to-one preserving order to `t`. Implement `isIsomorphic(s, t)` and export `{ isIsomorphic }`.

Level: Beginner

**English:** Maintain character maps in both directions to ensure a one-to-one mapping between strings.

**Sample solution**

```js
function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  const m1 = new Map(),
    m2 = new Map();
  for (let i = 0; i < s.length; i++) {
    if (m1.get(s[i]) !== m2.get(t[i])) return false;
    m1.set(s[i], i);
    m2.set(t[i], i);
  }
  return true;
}

module.exports = { isIsomorphic };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [isIsomorphic('egg', 'add'), isIsomorphic('foo', 'bar')];
```

**Expected JSON:**

```json
[
  true,
  false
]
```

**Case 2 — Alternate test case**

```js
return isIsomorphic('paper', 'title');
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return isIsomorphic('ab', 'aa');
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-isomorphic-strings.md)

**Hinglish:** s char -> t char aur reverse consistent honi chahiye. Conflict ya unequal length false.

### C192

**Negate Higher-Order Predicate**

Implement `negate(pred)` and export `{ negate }`.

Level: Beginner

**English:** Return a wrapper that calls a supplied predicate and negates its truthiness.

**Sample solution**

```js
function negate(pred) {
  return function (...args) {
    return !pred.apply(this, args);
  };
}

module.exports = { negate };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const isOdd = negate((n) => n % 2 === 0);
return [1, 2, 3, 4].filter(isOdd);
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
return negate(() => true)();
```

**Expected JSON:**

```json
false
```

**Case 3 — Handles minimal/empty case**

```js
return negate(() => false)();
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/negate-higher-order-predicate.md)

**Hinglish:** Higher-order negate callback ke args forward karta hai aur predicate result ka boolean opposite return.

### C193

**Word Pattern Bijection Match**

Verify bijection between pattern letters and space-separated words. Implement `wordPattern(pat, s)` and export `{ wordPattern }`.

Level: Beginner

**English:** Split words and map pattern symbols to words bijectively, rejecting conflicts in either direction.

**Sample solution**

```js
function wordPattern(pat, s) {
  const w = s.split(' ');
  if (pat.length !== w.length) return false;
  const m1 = new Map(),
    m2 = new Map();
  for (let i = 0; i < pat.length; i++) {
    const ch = pat[i],
      wd = w[i];
    if ((m1.has(ch) && m1.get(ch) !== wd) || (m2.has(wd) && m2.get(wd) !== ch))
      return false;
    m1.set(ch, wd);
    m2.set(wd, ch);
  }
  return true;
}

module.exports = { wordPattern };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  wordPattern('abba', 'dog cat cat dog'),
  wordPattern('abba', 'dog cat cat fish'),
];
```

**Expected JSON:**

```json
[
  true,
  false
]
```

**Case 2 — Alternate test case**

```js
return wordPattern('aaaa', 'dog cat cat dog');
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return wordPattern('a', 'hi');
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/word-pattern-bijection-match.md)

**Hinglish:** Pattern letters aur word count equal hona chahiye. Do maps se har letter-word ki one-to-one mapping verify karo.

### C194

**Implement Partial Function Application**

Implement `partial(fn, ...bound)` and export `{ partial }`.

Level: Intermediate

**English:** Capture initial arguments and return a wrapper appending the later arguments when called.

**Sample solution**

```js
function partial(fn, ...bound) {
  return function (...rest) {
    return fn.apply(this, [...bound, ...rest]);
  };
}

module.exports = { partial };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const add10 = partial((a, b, c) => a + b + c, 4, 6);
return add10(5);
```

**Expected JSON:**

```json
15
```

**Case 2 — Handles alternate/edge case**

```js
const greet = partial((g, n) => g + ', ' + n, 'Hi');
return greet('Mohit');
```

**Expected JSON:**

```json
"Hi, Mohit"
```

**Case 3 — Handles minimal/empty case**

```js
return partial(() => 9)();
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-partial-function-application.md)

**Hinglish:** Preset args closure mein retain; next call args concatenate karke original function apply. Partial application all arguments curry chain nahi.

### C195

**Rotate Array Right K Steps O(1) Space**

Rotate array right by `k` steps using reversal trick. Implement `rotateArr(nums, k)` and export `{ rotateArr }`.

Level: Intermediate

**English:** Normalize rotation count and reverse entire array and the two segments to rotate right.

**Sample solution**

```js
function rotateArr(nums, k) {
  if (!nums.length) return nums;
  k %= nums.length;
  const rev = (l, r) => {
    while (l < r) {
      [nums[l], nums[r]] = [nums[r], nums[l]];
      l++;
      r--;
    }
  };
  rev(0, nums.length - 1);
  rev(0, k - 1);
  rev(k, nums.length - 1);
  return nums;
}

module.exports = { rotateArr };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return rotateArr([1, 2, 3, 4, 5, 6, 7], 3);
```

**Expected JSON:**

```json
[
  5,
  6,
  7,
  1,
  2,
  3,
  4
]
```

**Case 2 — Alternate test case**

```js
return rotateArr([-1, -100, 3, 99], 2);
```

**Expected JSON:**

```json
[
  3,
  99,
  -1,
  -100
]
```

**Case 3 — Edge/boundary case**

```js
return rotateArr([], 2);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/rotate-array-right-k-steps-o-1-space.md)

**Hinglish:** k ko length modulo lo; poori array reverse, phir first k aur baaki elements reverse karo. Right rotation bina extra array ke ho jayegi.

### C196

**Repeat Callback N Times**

Implement `times(n, fn)` and export `{ times }`.

Level: Beginner

**English:** Invoke a callback n times with successive indices and collect its return values.

**Sample solution**

```js
function times(n, fn) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(fn(i));
  return out;
}

module.exports = { times };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return times(4, (i) => i * 2);
```

**Expected JSON:**

```json
[
  0,
  2,
  4,
  6
]
```

**Case 2 — Handles alternate/edge case**

```js
return times(0, (i) => i);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return times(2, () => 'x');
```

**Expected JSON:**

```json
[
  "x",
  "x"
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/repeat-callback-n-times.md)

**Hinglish:** Loop i=0..n-1 callback(i) call karke results collect. n repeats exactly.

### C197

**Maximum Sum Circular Subarray**

Find maximum possible sum of a non-empty circular subarray. Implement `maxSubarraySumCircular(nums)` and export `{ maxSubarraySumCircular }`.

Level: Intermediate

**English:** Compute maximum and minimum linear subarray sums; wrapping candidate is total minus minimum, handling all-negative input.

**Sample solution**

```js
function maxSubarraySumCircular(nums) {
  let tot = 0,
    curMax = 0,
    maxS = -Infinity,
    curMin = 0,
    minS = Infinity;
  for (const n of nums) {
    curMax = Math.max(curMax + n, n);
    maxS = Math.max(maxS, curMax);
    curMin = Math.min(curMin + n, n);
    minS = Math.min(minS, curMin);
    tot += n;
  }
  return maxS > 0 ? Math.max(maxS, tot - minS) : maxS;
}

module.exports = { maxSubarraySumCircular };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxSubarraySumCircular([5, -3, 5]);
```

**Expected JSON:**

```json
10
```

**Case 2 — Alternate test case**

```js
return maxSubarraySumCircular([1, -2, 3, -2]);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return maxSubarraySumCircular([-3, -2, -3]);
```

**Expected JSON:**

```json
-2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-sum-circular-subarray.md)

**Hinglish:** Kadane max/min run karo; circular best total-min contiguous segment, but all negative case normal max choose.

### C198

**Combine Keys and Values Arrays**

Implement `zipObject(keys, vals)` and export `{ zipObject }`.

Level: Beginner

**English:** Pair keys with values by index, substituting null for missing or nullish values.

**Sample solution**

```js
function zipObject(keys, vals) {
  const out = {};
  keys.forEach((k, i) => {
    out[k] = vals[i] ?? null;
  });
  return out;
}

module.exports = { zipObject };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return zipObject(['a', 'b'], [1, 2]);
```

**Expected JSON:**

```json
{
  "a": 1,
  "b": 2
}
```

**Case 2 — Handles alternate/edge case**

```js
return zipObject(['a', 'b'], [1]);
```

**Expected JSON:**

```json
{
  "a": 1,
  "b": null
}
```

**Case 3 — Handles minimal/empty case**

```js
return zipObject([], []);
```

**Expected JSON:**

```json
{}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/combine-keys-and-values-arrays.md)

**Hinglish:** Keys list iterate karo aur corresponding vals[i] assign karo. Missing/nullish value ki jagah null; duplicate key par last wins.

### C199

**Valid Anagram (O(n) Frequency)**

Return true if `t` is an anagram of `s`. Implement `isAnagram(s, t)` and export `{ isAnagram }`.

Level: Beginner

**English:** Count characters in one string and consume counts while scanning the other; lengths must match.

**Sample solution**

```js
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const cnt = {};
  for (const c of s) cnt[c] = (cnt[c] || 0) + 1;
  for (const c of t) {
    if (!cnt[c]) return false;
    cnt[c]--;
  }
  return true;
}

module.exports = { isAnagram };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [isAnagram('anagram', 'nagaram'), isAnagram('rat', 'car')];
```

**Expected JSON:**

```json
[
  true,
  false
]
```

**Case 2 — Alternate test case**

```js
return isAnagram('a', 'ab');
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return isAnagram('', '');
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/valid-anagram-o-n-frequency.md)

**Hinglish:** Frequency count characters add, second string subtract. Extra/missing char par anagram false.

### C200

**Find First and Last Position in Sorted Array**

Return `[firstIdx, lastIdx]` of `target`, or `[-1,-1]`. Implement `searchRange(nums, target)` and export `{ searchRange }`.

Level: Intermediate

**English:** Find target's first and last positions using two binary-search boundary scans.

**Sample solution**

```js
function searchRange(nums, target) {
  const find = (first) => {
    let l = 0,
      r = nums.length - 1,
      ans = -1;
    while (l <= r) {
      const m = (l + r) >> 1;
      if (nums[m] === target) {
        ans = m;
        if (first) r = m - 1;
        else l = m + 1;
      } else if (nums[m] < target) l = m + 1;
      else r = m - 1;
    }
    return ans;
  };
  return [find(true), find(false)];
}

module.exports = { searchRange };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return searchRange([5, 7, 7, 8, 8, 10], 8);
```

**Expected JSON:**

```json
[
  3,
  4
]
```

**Case 2 — Alternate test case**

```js
return searchRange([5, 7, 7, 8, 8, 10], 6);
```

**Expected JSON:**

```json
[
  -1,
  -1
]
```

**Case 3 — Edge/boundary case**

```js
return searchRange([], 0);
```

**Expected JSON:**

```json
[
  -1,
  -1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-first-and-last-position-in-sorted-array.md)

**Hinglish:** Lower/upper bound search se first >=target aur last <=target. Target absent [-1,-1].
