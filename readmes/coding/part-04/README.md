# Coding solutions · C301–C400

[All questions](../../../README.md#question-index) · [Exercise index](../../../exercises/README.md)

## Questions

- [C301 · Count Pairs With Difference K](#c301)

- [C302 · Flatten Tree Into Preorder Array](#c302)

- [C303 · Check Monotonic Array](#c303)

- [C304 · Find Largest Lucky Integer in Array](#c304)

- [C305 · Closures Countdown Stepper](#c305)

- [C306 · Maximum Units on a Truck (Greedy)](#c306)

- [C307 · Scoped Auto-Incrementing ID Maker](#c307)

- [C308 · Minimum Time Visiting All 2D Points](#c308)

- [C309 · Search Nested Objects For Predicate Match](#c309)

- [C310 · Running Prefix Sum of 1D Array](#c310)

- [C311 · Format Milliseconds to `mm:ss`](#c311)

- [C312 · Kids With Greatest Number of Candies](#c312)

- [C313 · Symmetric Difference Between Arrays](#c313)

- [C314 · Shuffle Array `[x1..xn, y1..yn]` Interleaved](#c314)

- [C315 · Toggle All Booleans in Config Object](#c315)

- [C316 · Richest Customer Wealth in 2D Matrix](#c316)

- [C317 · Number of Identical Good Pairs](#c317)

- [C318 · Parse HTTP Cookie String Into Object](#c318)

- [C319 · Check If Sentence Is Pangram](#c319)

- [C320 · Reverse Only Alphabetical Letters](#c320)

- [C321 · In-Memory Batch Buffer With Flush](#c321)

- [C322 · Check String Rotation Match](#c322)

- [C323 · Implement O(1) MinStack Helper](#c323)

- [C324 · Detect Capital Usage Validity](#c324)

- [C325 · Count Odd Numbers in Interval Range](#c325)

- [C326 · Fixed-Size Circular Ring Buffer](#c326)

- [C327 · Excel Sheet Column Title to Number](#c327)

- [C328 · Mini Reactive Observable Stream](#c328)

- [C329 · Hamming Distance Between Two Integers](#c329)

- [C330 · Kebab & Space String to camelCase](#c330)

- [C331 · Sort Array By Even-Odd Parity](#c331)

- [C332 · Convert camelCase/Space to kebab-case](#c332)

- [C333 · Count Indices Differing From Sorted Order](#c333)

- [C334 · Maximum Product of Two Elements](#c334)

- [C335 · Validate 10-Digit Indian Mobile Number](#c335)

- [C336 · Find Highest Altitude Prefix Max](#c336)

- [C337 · Count Non-Overlapping Substrings](#c337)

- [C338 · Sum of All Odd-Length Subarrays](#c338)

- [C339 · Sum All Numbers Between A and B](#c339)

- [C340 · Minimum Operations to Make Array Strictly Increasing](#c340)

- [C341 · Merge Multiple Arrays Sorted Unique](#c341)

- [C342 · Maximum Nesting Depth of Parentheses](#c342)

- [C343 · Resolve Object Values Async](#c343)

- [C344 · Count Items Matching Filter Rule](#c344)

- [C345 · Check If Two String Arrays Equal](#c345)

- [C346 · Replace Target Value Deeply in JSON Tree](#c346)

- [C347 · Truncate Sentence To K Words](#c347)

- [C348 · Implement Pull-Based Next Stepper](#c348)

- [C349 · Reconstruct Shuffled Indexed Sentence](#c349)

- [C350 · List All Leaf Key Paths](#c350)

- [C351 · Replace Digits With Shifted Characters](#c351)

- [C352 · Debounce With Manual Flush Method](#c352)

- [C353 · Remove Adjacent Opposite-Case Pairs](#c353)

- [C354 · Retry Only When Predicate Allows](#c354)

- [C355 · Count Strings Using Allowed Alphabet](#c355)

- [C356 · Throttle Preserving Final Trailing Call](#c356)

- [C357 · Find Final Destination City](#c357)

- [C358 · Max 'balloon' Instances From Text](#c358)

- [C359 · Credit Card Luhn Checksum Validator](#c359)

- [C360 · Check Three Points Are Non-Collinear](#c360)

- [C361 · Subtract Sum From Product of Digits](#c361)

- [C362 · Maximum Distance Between Adjacent 1 Bits](#c362)

- [C363 · Parse Single CSV Row Respecting Quotes](#c363)

- [C364 · Distribute Candies Max Variety](#c364)

- [C365 · Parse Key-Value Config String](#c365)

- [C366 · Longest Harmonious Subsequence](#c366)

- [C367 · Validate IPv4 Address Format](#c367)

- [C368 · Shortest Subarray Matching Array Degree](#c368)

- [C369 · Validate 3 or 6 Digit Hex Color Code](#c369)

- [C370 · Array Partition Maximizing Pair Minimums](#c370)

- [C371 · Compact Count Formatter (1.2K / 3.4M)](#c371)

- [C372 · Baseball Game Score Stack](#c372)

- [C373 · Crawler Log Folder Depth](#c373)

- [C374 · Max Score Splitting Binary String](#c374)

- [C375 · Min Flips for Alternating Binary String](#c375)

- [C376 · Count Vowel Strings in Range](#c376)

- [C377 · Implement Array-Backed Min Priority Queue](#c377)

- [C378 · Sum of Unique Elements](#c378)

- [C379 · Implement Bounded Call History Ring](#c379)

- [C380 · Element Sum Minus Digit Sum](#c380)

- [C381 · Left and Right Sum Differences](#c381)

- [C382 · Invert Object Mapping Key -> Array of Tags](#c382)

- [C383 · Buy Two Chocolates Leaving Non-Negative Money](#c383)

- [C384 · K Weakest Rows in Binary Matrix](#c384)

- [C385 · Build Numeric Frequency Histogram By Bucket Size](#c385)

- [C386 · Count Negative Numbers in Sorted Matrix](#c386)

- [C387 · Compute Weighted Average Value](#c387)

- [C388 · Check Toeplitz Diagonal Matrix](#c388)

- [C389 · Lucky Numbers in Matrix (Min Row, Max Col)](#c389)

- [C390 · Sliding Window Average Array](#c390)

- [C391 · Compute Island Perimeter in Grid](#c391)

- [C392 · Reshape Matrix Dimensions Safely](#c392)

- [C393 · Maximum Words Found in Sentences](#c393)

- [C394 · Goal Parser Interpretation](#c394)

- [C395 · Defang IPv4 Address Safely](#c395)

- [C396 · Check All 'a' Appear Before 'b'](#c396)

- [C397 · Count Pairs Whose Sum Less Than Target](#c397)

- [C398 · Merge Strings Alternately](#c398)

- [C399 · Reverse Only Vowels of a String](#c399)

- [C400 · Apply Operations to Array (Merge & Shift Zeroes)](#c400)

## Answers

### C301

**Count Pairs With Difference K**

Count distinct pairs `(a,b)` with `|a-b| == k`. Implement `countKDifference(nums, k)` and export `{ countKDifference }`.

Level: Beginner

**English:** Inspect every distinct index pair i<j and count absolute differences equal to k.

**Sample solution**

```js
function countKDifference(nums, k) {
  let c = 0;
  for (let i = 0; i < nums.length; i++)
    for (let j = i + 1; j < nums.length; j++)
      if (Math.abs(nums[i] - nums[j]) === k) c++;
  return c;
}

module.exports = { countKDifference };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return countKDifference([1, 2, 2, 1], 1);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return countKDifference([1, 3], 3);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return countKDifference([3, 2, 1, 5, 4], 2);
```

**Expected JSON:**

```json
3
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-pairs-with-difference-k.md)

**Hinglish:** Nested loop har pair once visit karta hai; abs(nums[i]-nums[j])===k par count++. Quadratic sample solution.

### C302

**Flatten Tree Into Preorder Array**

Implement `flattenTree(roots)` and export `{ flattenTree }`.

Level: Intermediate

**English:** Recursively visit each node before its children and append its value in preorder.

**Sample solution**

```js
function flattenTree(roots) {
  const out = [];
  function walk(list) {
    for (const n of list) {
      out.push(n.id);
      if (n.children?.length) walk(n.children);
    }
  }
  walk(roots);
  return out;
}

module.exports = { flattenTree };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return flattenTree([
  {
    id: 1,
    children: [
      { id: 2, children: [] },
      { id: 3, children: [{ id: 4, children: [] }] },
    ],
  },
]);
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
return flattenTree([]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return flattenTree([{ id: 9 }]);
```

**Expected JSON:**

```json
[
  9
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/flatten-tree-into-preorder-array.md)

**Hinglish:** Parent pehle output, phir children recursive order. Tree flatten se traversal sequence milti hai.

### C303

**Check Monotonic Array**

Return true if array is entirely non-decreasing or non-increasing. Implement `isMonotonic(nums)` and export `{ isMonotonic }`.

Level: Beginner

**English:** Track whether adjacent elements remain nondecreasing or nonincreasing; accept either.

**Sample solution**

```js
function isMonotonic(nums) {
  let inc = true,
    dec = true;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) dec = false;
    if (nums[i] < nums[i - 1]) inc = false;
  }
  return inc || dec;
}

module.exports = { isMonotonic };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [isMonotonic([1, 2, 2, 3]), isMonotonic([1, 3, 2])];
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
return isMonotonic([6, 5, 4, 4]);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return isMonotonic([1]);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-monotonic-array.md)

**Hinglish:** Increasing aur decreasing flags rakho; adjacent relation opposite ho toh flag false. Equal values dono directions allow.

### C304

**Find Largest Lucky Integer in Array**

Return largest integer whose value equals its frequency, or `-1`. Implement `findLucky(arr)` and export `{ findLucky }`.

Level: Beginner

**English:** Count integer frequencies, and select the largest value equal to its own count.

**Sample solution**

```js
function findLucky(arr) {
  const m = new Map();
  for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
  let best = -1;
  for (const [k, v] of m) if (k === v) best = Math.max(best, k);
  return best;
}

module.exports = { findLucky };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findLucky([2, 2, 3, 4]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return findLucky([1, 2, 2, 3, 3, 3]);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return findLucky([2, 2, 2, 3, 3]);
```

**Expected JSON:**

```json
-1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-largest-lucky-integer-in-array.md)

**Hinglish:** Frequency Map mein n ka count n ho toh lucky; largest such number track, no match -1.

### C305

**Closures Countdown Stepper**

Implement `countdownFrom(n)` and export `{ countdownFrom }`.

Level: Beginner

**English:** Close over the current counter; return and decrement until zero, then remain zero.

**Sample solution**

```js
function countdownFrom(n) {
  let cur = n;
  return () => (cur > 0 ? cur-- : 0);
}

module.exports = { countdownFrom };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const c = countdownFrom(3);
return [c(), c(), c(), c()];
```

**Expected JSON:**

```json
[
  3,
  2,
  1,
  0
]
```

**Case 2 — Handles alternate/edge case**

```js
const z = countdownFrom(0);
return z();
```

**Expected JSON:**

```json
0
```

**Case 3 — Handles minimal/empty case**

```js
const one = countdownFrom(1);
return [one(), one()];
```

**Expected JSON:**

```json
[
  1,
  0
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/closures-countdown-stepper.md)

**Hinglish:** Factory n capture karti hai; each call current number return aur decrement. Zero reach ke baad zero hi.

### C306

**Maximum Units on a Truck (Greedy)**

Given `[boxes, unitsPerBox]`, pick up to `truckSize` boxes maximizing total units. Implement `maximumUnits(boxTypes, truckSize)` and export `{ maximumUnits }`.

Level: Beginner

**English:** Sort box types by units per box descending and greedily fill remaining truck capacity.

**Sample solution**

```js
function maximumUnits(boxTypes, truckSize) {
  const s = [...boxTypes].sort((a, b) => b[1] - a[1]);
  let units = 0,
    rem = truckSize;
  for (const [b, u] of s) {
    const take = Math.min(b, rem);
    units += take * u;
    rem -= take;
    if (!rem) break;
  }
  return units;
}

module.exports = { maximumUnits };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maximumUnits(
  [
    [1, 3],
    [2, 2],
    [3, 1],
  ],
  4
);
```

**Expected JSON:**

```json
8
```

**Case 2 — Alternate test case**

```js
return maximumUnits(
  [
    [5, 10],
    [2, 5],
    [4, 7],
    [3, 9],
  ],
  10
);
```

**Expected JSON:**

```json
91
```

**Case 3 — Edge/boundary case**

```js
return maximumUnits([], 5);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-units-on-a-truck-greedy.md)

**Hinglish:** Per-box units highest first choose karo, remaining capacity tak boxes load. Greedy total units maximize karta hai.

### C307

**Scoped Auto-Incrementing ID Maker**

Implement `idMaker(prefix = 'id')` and export `{ idMaker }`.

Level: Beginner

**English:** Capture a private incrementing counter and return prefix plus incremented number per call.

**Sample solution**

```js
function idMaker(prefix = 'id') {
  let n = 0;
  return () => prefix + '_' + ++n;
}

module.exports = { idMaker };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const gen = idMaker('item');
return [gen(), gen(), gen()];
```

**Expected JSON:**

```json
[
  "item_1",
  "item_2",
  "item_3"
]
```

**Case 2 — Handles alternate/edge case**

```js
const g2 = idMaker();
return g2();
```

**Expected JSON:**

```json
"id_1"
```

**Case 3 — Handles minimal/empty case**

```js
const a = idMaker('a'),
  b = idMaker('a');
return [a(), b()];
```

**Expected JSON:**

```json
[
  "a_1",
  "a_1"
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/scoped-auto-incrementing-id-maker.md)

**Hinglish:** Closure mein n private state; next call ++n se prefix_1, prefix_2, etc. Separate factory independent.

### C308

**Minimum Time Visiting All 2D Points**

Using horizontal/vertical/diagonal 1-unit steps, compute min time across points. Implement `minTimeToVisitAllPoints(pts)` and export `{ minTimeToVisitAllPoints }`.

Level: Beginner

**English:** Sum Chebyshev distance max(abs(dx),abs(dy)) for each consecutive point.

**Sample solution**

```js
function minTimeToVisitAllPoints(pts) {
  let t = 0;
  for (let i = 1; i < pts.length; i++)
    t += Math.max(
      Math.abs(pts[i][0] - pts[i - 1][0]),
      Math.abs(pts[i][1] - pts[i - 1][1])
    );
  return t;
}

module.exports = { minTimeToVisitAllPoints };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minTimeToVisitAllPoints([
  [1, 1],
  [3, 4],
  [-1, 0],
]);
```

**Expected JSON:**

```json
7
```

**Case 2 — Alternate test case**

```js
return minTimeToVisitAllPoints([
  [3, 2],
  [-2, 2],
]);
```

**Expected JSON:**

```json
5
```

**Case 3 — Edge/boundary case**

```js
return minTimeToVisitAllPoints([[0, 0]]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-time-visiting-all-2d-points.md)

**Hinglish:** Diagonal movement x/y simultaneously cover karta hai, time max(dx,dy). Har adjacent points ka total add.

### C309

**Search Nested Objects For Predicate Match**

Implement `findDeep(obj, pred)` and export `{ findDeep }`.

Level: Intermediate

**English:** Test current value first, then recursively search nested values until a predicate match appears.

**Sample solution**

```js
function findDeep(obj, pred) {
  if (pred(obj)) return obj;
  if (!obj || typeof obj !== 'object') return null;
  const vals = Array.isArray(obj) ? obj : Object.values(obj);
  for (const v of vals) {
    const found = findDeep(v, pred);
    if (found !== null) return found;
  }
  return null;
}

module.exports = { findDeep };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return findDeep(
  { a: [{ id: 1 }, { id: 2, ok: true }] },
  (x) => x && x.ok === true
);
```

**Expected JSON:**

```json
{
  "id": 2,
  "ok": true
}
```

**Case 2 — Handles alternate/edge case**

```js
return findDeep({ a: 1 }, (x) => x === 99);
```

**Expected JSON:**

```json
null
```

**Case 3 — Handles minimal/empty case**

```js
return findDeep(null, () => false);
```

**Expected JSON:**

```json
null
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/search-nested-objects-for-predicate-match.md)

**Hinglish:** DFS mein current object pred satisfy toh return; otherwise children search. No match null (null sentinel contract).

### C310

**Running Prefix Sum of 1D Array**

Return cumulative running sum array. Implement `runningSum(nums)` and export `{ runningSum }`.

Level: Beginner

**English:** Maintain running total and append it for every encountered element.

**Sample solution**

```js
function runningSum(nums) {
  let s = 0;
  return nums.map((x) => (s += x));
}

module.exports = { runningSum };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return runningSum([1, 2, 3, 4]);
```

**Expected JSON:**

```json
[
  1,
  3,
  6,
  10
]
```

**Case 2 — Alternate test case**

```js
return runningSum([1, 1, 1, 1]);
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

**Case 3 — Edge/boundary case**

```js
return runningSum([]);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/running-prefix-sum-of-1d-array.md)

**Hinglish:** Har number accumulator mein add aur current sum output; i-th result first i+1 numbers ka prefix total.

### C311

**Format Milliseconds to `mm:ss`**

Implement `formatMs(ms)` and export `{ formatMs }`.

Level: Beginner

**English:** Convert milliseconds to whole seconds, split minutes and seconds, and zero-pad both fields.

**Sample solution**

```js
function formatMs(ms) {
  const tot = Math.floor(ms / 1000);
  const m = String(Math.floor(tot / 60)).padStart(2, '0');
  const s = String(tot % 60).padStart(2, '0');
  return m + ':' + s;
}

module.exports = { formatMs };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [formatMs(65000), formatMs(5000), formatMs(0)];
```

**Expected JSON:**

```json
[
  "01:05",
  "00:05",
  "00:00"
]
```

**Case 2 — Handles alternate/edge case**

```js
return formatMs(600000);
```

**Expected JSON:**

```json
"10:00"
```

**Case 3 — Handles minimal/empty case**

```js
return formatMs(999);
```

**Expected JSON:**

```json
"00:00"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/format-milliseconds-to-mm-ss.md)

**Hinglish:** ms/1000 floor, totalSeconds/60 floor minutes aur %60 seconds. Dono 2-digit minimum padding.

### C312

**Kids With Greatest Number of Candies**

For each kid, return whether `candies[i] + extra >= max(candies)`. Implement `kidsWithCandies(candies, extra)` and export `{ kidsWithCandies }`.

Level: Beginner

**English:** Find highest initial candy count and compare every child's candies plus extra against it.

**Sample solution**

```js
function kidsWithCandies(candies, extra) {
  const max = Math.max(...candies);
  return candies.map((c) => c + extra >= max);
}

module.exports = { kidsWithCandies };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return kidsWithCandies([2, 3, 5, 1, 3], 3);
```

**Expected JSON:**

```json
[
  true,
  true,
  true,
  false,
  true
]
```

**Case 2 — Alternate test case**

```js
return kidsWithCandies([4, 2, 1, 1, 2], 1);
```

**Expected JSON:**

```json
[
  true,
  false,
  false,
  false,
  false
]
```

**Case 3 — Edge/boundary case**

```js
return kidsWithCandies([12, 1, 12], 10);
```

**Expected JSON:**

```json
[
  true,
  false,
  true
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/kids-with-greatest-number-of-candies.md)

**Hinglish:** Original max candies determine, each current+extra >= max par true, otherwise false. Extra hypothetical per child.

### C313

**Symmetric Difference Between Arrays**

Implement `symDiff(a, b)` and export `{ symDiff }`.

Level: Beginner

**English:** Return unique values that occur in one input but not the other.

**Sample solution**

```js
function symDiff(a, b) {
  const sa = new Set(a),
    sb = new Set(b);
  return [...a.filter((x) => !sb.has(x)), ...b.filter((x) => !sa.has(x))];
}

module.exports = { symDiff };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return symDiff([1, 2, 3], [2, 3, 4]);
```

**Expected JSON:**

```json
[
  1,
  4
]
```

**Case 2 — Handles alternate/edge case**

```js
return symDiff([1, 2], [1, 2]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return symDiff([], [5]);
```

**Expected JSON:**

```json
[
  5
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/symmetric-difference-between-arrays.md)

**Hinglish:** A aur B ke Set differences concatenate; dono mein common items exclude, unique result order stable by implementation.

### C314

**Shuffle Array `[x1..xn, y1..yn]` Interleaved**

Interleave first half and second half `[x1, y1, x2, y2, ...]`. Implement `shufflePairs(nums, n)` and export `{ shufflePairs }`.

Level: Beginner

**English:** Interleave corresponding elements of first and second halves.

**Sample solution**

```js
function shufflePairs(nums, n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(nums[i], nums[i + n]);
  return out;
}

module.exports = { shufflePairs };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return shufflePairs([2, 5, 1, 3, 4, 7], 3);
```

**Expected JSON:**

```json
[
  2,
  3,
  5,
  4,
  1,
  7
]
```

**Case 2 — Alternate test case**

```js
return shufflePairs([1, 2, 3, 4, 4, 3, 2, 1], 4);
```

**Expected JSON:**

```json
[
  1,
  4,
  2,
  3,
  3,
  2,
  4,
  1
]
```

**Case 3 — Edge/boundary case**

```js
return shufflePairs([1, 1], 1);
```

**Expected JSON:**

```json
[
  1,
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/shuffle-array-x1-xn-y1-yn-interleaved.md)

**Hinglish:** i from 0..n-1, x_i aur nums[i+n] push. x1..xn,y1..yn se alternating pairs.

### C315

**Toggle All Booleans in Config Object**

Implement `invertFlags(obj)` and export `{ invertFlags }`.

Level: Beginner

**English:** Map each own top-level boolean property to its negation; copy other values unchanged.

**Sample solution**

```js
function invertFlags(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj))
    out[k] = typeof v === 'boolean' ? !v : v;
  return out;
}

module.exports = { invertFlags };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return invertFlags({ dark: true, beta: false, name: 'md' });
```

**Expected JSON:**

```json
{
  "dark": false,
  "beta": true,
  "name": "md"
}
```

**Case 2 — Handles alternate/edge case**

```js
return invertFlags({});
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return invertFlags({ a: true });
```

**Expected JSON:**

```json
{
  "a": false
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/toggle-all-booleans-in-config-object.md)

**Hinglish:** Config entries iterate; typeof boolean ho toh !v. Baaki values same, deep traversal is implementation mein nahi.

### C316

**Richest Customer Wealth in 2D Matrix**

Return largest row sum across all customer bank accounts. Implement `maximumWealth(accounts)` and export `{ maximumWealth }`.

Level: Beginner

**English:** Sum each customer's account row and keep highest row total.

**Sample solution**

```js
function maximumWealth(accounts) {
  return Math.max(0, ...accounts.map((r) => r.reduce((a, b) => a + b, 0)));
}

module.exports = { maximumWealth };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maximumWealth([
  [1, 2, 3],
  [3, 2, 1],
]);
```

**Expected JSON:**

```json
6
```

**Case 2 — Alternate test case**

```js
return maximumWealth([
  [1, 5],
  [7, 3],
  [3, 5],
]);
```

**Expected JSON:**

```json
10
```

**Case 3 — Edge/boundary case**

```js
return maximumWealth([]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/richest-customer-wealth-in-2d-matrix.md)

**Hinglish:** 2D accounts mein each row wealth sum, maximum compare. Input row components total one customer.

### C317

**Number of Identical Good Pairs**

Count pairs `i < j` such that `nums[i] === nums[j]`. Implement `numIdenticalPairs(nums)` and export `{ numIdenticalPairs }`.

Level: Beginner

**English:** Count equal-value index pairs, either directly or from frequency contributions.

**Sample solution**

```js
function numIdenticalPairs(nums) {
  const m = new Map();
  let ans = 0;
  for (const x of nums) {
    const c = m.get(x) || 0;
    ans += c;
    m.set(x, c + 1);
  }
  return ans;
}

module.exports = { numIdenticalPairs };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return numIdenticalPairs([1, 2, 3, 1, 1, 3]);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return numIdenticalPairs([1, 1, 1, 1]);
```

**Expected JSON:**

```json
6
```

**Case 3 — Edge/boundary case**

```js
return numIdenticalPairs([1, 2, 3]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/number-of-identical-good-pairs.md)

**Hinglish:** Same value ke prior occurrences jitne naye equal pairs current index se bante hain. Count unordered i<j pairs.

### C318

**Parse HTTP Cookie String Into Object**

Implement `parseCookies(header)` and export `{ parseCookies }`.

Level: Beginner

**English:** Split cookie pairs on semicolons and first equals, decode valid encoded values and preserve malformed encoding.

**Sample solution**

```js
function parseCookies(header) {
  const out = Object.create(null);
  if (!header) return out;
  for (const p of header.split(';')) {
    const idx = p.indexOf('=');
    if (idx === -1) continue;
    const key = p.slice(0, idx).trim(),
      raw = p.slice(idx + 1).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(raw);
    } catch {
      out[key] = raw;
    }
  }
  return out;
}

module.exports = { parseCookies };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Practice only: assumes percent-encoded values when valid, retains invalid encodings, last duplicate wins; not an authentication or complete RFC cookie parser.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return parseCookies('theme=dark; token=abc%3D1');
```

**Expected JSON:**

```json
{
  "theme": "dark",
  "token": "abc=1"
}
```

**Case 2 — Handles alternate/edge case**

```js
return parseCookies('');
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return parseCookies('a=1');
```

**Expected JSON:**

```json
{
  "a": "1"
}
```

**Case 4 — Additional boundary regression**

```js
const c = parseCookies('a=%GG; __proto__=safe; empty=');
return [c.a, c.__proto__, c.empty, Object.getPrototypeOf(c) === null];
```

**Expected JSON:**

```json
[
  "%GG",
  "safe",
  "",
  true
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/parse-http-cookie-string-into-object.md)

**Hinglish:** Cookie key/value segments trim; decodeURIComponent try, invalid percent text retain. Null-prototype dictionary; auth parser nahi.

### C319

**Check If Sentence Is Pangram**

Return true if string contains every English letter `a..z` at least once. Implement `checkIfPangram(s)` and export `{ checkIfPangram }`.

Level: Beginner

**English:** Collect lowercase English alphabet characters and test whether all 26 occur.

**Sample solution**

```js
function checkIfPangram(s) {
  return new Set(s.toLowerCase().replace(/[^a-z]/g, '')).size === 26;
}

module.exports = { checkIfPangram };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return checkIfPangram('thequickbrownfoxjumpsoverthelazydog');
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return checkIfPangram('mohitdecodes');
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return checkIfPangram('');
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-if-sentence-is-pangram.md)

**Hinglish:** Sentence lowercase karke letters Set mein. Unique 26 a-z hon toh pangram, punctuation irrelevant.

### C320

**Reverse Only Alphabetical Letters**

Reverse English letters while keeping non-letters in original positions. Implement `reverseOnlyLetters(s)` and export `{ reverseOnlyLetters }`.

Level: Beginner

**English:** Use two pointers to swap only alphabetic characters while keeping other positions fixed.

**Sample solution**

```js
function reverseOnlyLetters(s) {
  const a = s.split('');
  const isL = (c) => /[a-zA-Z]/.test(c);
  let l = 0,
    r = a.length - 1;
  while (l < r) {
    if (!isL(a[l])) l++;
    else if (!isL(a[r])) r--;
    else {
      [a[l], a[r]] = [a[r], a[l]];
      l++;
      r--;
    }
  }
  return a.join('');
}

module.exports = { reverseOnlyLetters };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return reverseOnlyLetters('ab-cd');
```

**Expected JSON:**

```json
"dc-ba"
```

**Case 2 — Alternate test case**

```js
return reverseOnlyLetters('a-bC-dEf-ghIj');
```

**Expected JSON:**

```json
"j-Ih-gfE-dCba"
```

**Case 3 — Edge/boundary case**

```js
return reverseOnlyLetters('123');
```

**Expected JSON:**

```json
"123"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/reverse-only-alphabetical-letters.md)

**Hinglish:** Left/right non-letter skip; letters swap. Digits/punctuation original indices par unchanged.

### C321

**In-Memory Batch Buffer With Flush**

Implement `createBatcher(size)` and export `{ createBatcher }`.

Level: Intermediate

**English:** Buffer incoming items, emit a saved batch on reaching capacity, and flush any remainder.

**Sample solution**

```js
function createBatcher(size) {
  let buf = [],
    flushed = [];
  return {
    push(x) {
      buf.push(x);
      if (buf.length >= size) {
        flushed.push(buf);
        buf = [];
      }
    },
    flush() {
      if (buf.length) {
        flushed.push(buf);
        buf = [];
      }
      return flushed;
    },
  };
}

module.exports = { createBatcher };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const b = createBatcher(2);
b.push(1);
b.push(2);
b.push(3);
return b.flush();
```

**Expected JSON:**

```json
[
  [
    1,
    2
  ],
  [
    3
  ]
]
```

**Case 2 — Handles alternate/edge case**

```js
const b = createBatcher(3);
return b.flush();
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
const b = createBatcher(2);
b.push(9);
b.push(8);
return b.flush();
```

**Expected JSON:**

```json
[
  [
    9,
    8
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/in-memory-batch-buffer-with-flush.md)

**Hinglish:** Push buffer mein add; size limit par flushed list mein chunk save aur reset. flush leftover partial batch bhi collect.

### C322

**Check String Rotation Match**

Return true if `s` can become `goal` after cyclic shifts. Implement `rotateString(s, goal)` and export `{ rotateString }`.

Level: Beginner

**English:** Require equal lengths and check if goal occurs as substring inside s+s.

**Sample solution**

```js
function rotateString(s, goal) {
  return s.length === goal.length && (s + s).includes(goal);
}

module.exports = { rotateString };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [rotateString('abcde', 'cdeab'), rotateString('abcde', 'abced')];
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
return rotateString('', '');
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return rotateString('a', 'aa');
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-string-rotation-match.md)

**Hinglish:** Rotation cut-and-join ko doubled string mein substring represent kar sakte hain. Length same required.

### C323

**Implement O(1) MinStack Helper**

Implement `createMinStack()` and export `{ createMinStack }`.

Level: Intermediate

**English:** Keep parallel value and running-minimum stacks so min reads last running minimum.

**Sample solution**

```js
function createMinStack() {
  const st = [],
    mins = [];
  return {
    push(v) {
      st.push(v);
      mins.push(mins.length ? Math.min(v, mins[mins.length - 1]) : v);
    },
    pop() {
      mins.pop();
      return st.pop();
    },
    min() {
      return mins[mins.length - 1];
    },
  };
}

module.exports = { createMinStack };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const s = createMinStack();
s.push(5);
s.push(2);
s.push(8);
const a = s.min();
s.pop();
s.pop();
return [a, s.min()];
```

**Expected JSON:**

```json
[
  2,
  5
]
```

**Case 2 — Handles alternate/edge case**

```js
const s = createMinStack();
s.push(-1);
return s.min();
```

**Expected JSON:**

```json
-1
```

**Case 3 — Handles minimal/empty case**

```js
const s = createMinStack();
s.push(3);
s.push(1);
return s.min();
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-o-1-minstack-helper.md)

**Hinglish:** Push value aur min(previousMin,v) store; pop dono. min current stack ka smallest O(1).

### C324

**Detect Capital Usage Validity**

Return true if word is all caps, all lowercase, or Titlecase. Implement `detectCapitalUse(w)` and export `{ detectCapitalUse }`.

Level: Beginner

**English:** Validate capitalization as all uppercase, all lowercase, or only first letter uppercase.

**Sample solution**

```js
function detectCapitalUse(w) {
  return (
    w === w.toUpperCase() ||
    w === w.toLowerCase() ||
    (w[0] === w[0]?.toUpperCase() && w.slice(1) === w.slice(1).toLowerCase())
  );
}

module.exports = { detectCapitalUse };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  detectCapitalUse('USA'),
  detectCapitalUse('FlaG'),
  detectCapitalUse('Google'),
];
```

**Expected JSON:**

```json
[
  true,
  false,
  true
]
```

**Case 2 — Alternate test case**

```js
return detectCapitalUse('m');
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return detectCapitalUse('leetcode');
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/detect-capital-usage-validity.md)

**Hinglish:** Word ke teen valid patterns check; mixed uppercase in middle invalid.

### C325

**Count Odd Numbers in Interval Range**

Count odd integers between inclusive `[low, high]` in O(1). Implement `countOdds(low, high)` and export `{ countOdds }`.

Level: Beginner

**English:** Count integers in inclusive interval whose remainder parity is odd, via boundary-aware arithmetic.

**Sample solution**

```js
function countOdds(low, high) {
  return Math.floor((high + 1) / 2) - Math.floor(low / 2);
}

module.exports = { countOdds };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [countOdds(3, 7), countOdds(8, 10)];
```

**Expected JSON:**

```json
[
  3,
  1
]
```

**Case 2 — Alternate test case**

```js
return countOdds(1, 1);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return countOdds(2, 2);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-odd-numbers-in-interval-range.md)

**Hinglish:** Odd values har second integer par hote hain. Low/high bounds include karke odd count calculate.

### C326

**Fixed-Size Circular Ring Buffer**

Implement `createRingBuffer(cap)` and export `{ createRingBuffer }`.

Level: Intermediate

**English:** Keep items in arrival order, evict oldest when full, and return copied contents.

**Sample solution**

```js
function createRingBuffer(cap) {
  const buf = [];
  return {
    write(v) {
      if (buf.length >= cap) buf.shift();
      buf.push(v);
    },
    items: () => [...buf],
  };
}

module.exports = { createRingBuffer };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const r = createRingBuffer(3);
r.write(1);
r.write(2);
r.write(3);
r.write(4);
return r.items();
```

**Expected JSON:**

```json
[
  2,
  3,
  4
]
```

**Case 2 — Handles alternate/edge case**

```js
const r = createRingBuffer(2);
r.write('a');
return r.items();
```

**Expected JSON:**

```json
[
  "a"
]
```

**Case 3 — Handles minimal/empty case**

```js
return createRingBuffer(2).items();
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/fixed-size-circular-ring-buffer.md)

**Hinglish:** Capacity par shift oldest, new item push. items() snapshot copy deta hai; actual circular indices implementation nahi.

### C327

**Excel Sheet Column Title to Number**

Convert Excel column header (`A`->1, `AB`->28) to integer. Implement `titleToNumber(col)` and export `{ titleToNumber }`.

Level: Beginner

**English:** Interpret uppercase column letters as base-26 digits A=1 through Z=26.

**Sample solution**

```js
function titleToNumber(col) {
  let ans = 0;
  for (const c of col) ans = ans * 26 + (c.charCodeAt(0) - 64);
  return ans;
}

module.exports = { titleToNumber };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [titleToNumber('A'), titleToNumber('AB'), titleToNumber('ZY')];
```

**Expected JSON:**

```json
[
  1,
  28,
  701
]
```

**Case 2 — Alternate test case**

```js
return titleToNumber('Z');
```

**Expected JSON:**

```json
26
```

**Case 3 — Edge/boundary case**

```js
return titleToNumber('FXSHRXW');
```

**Expected JSON:**

```json
2147483647
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/excel-sheet-column-title-to-number.md)

**Hinglish:** Accumulator acc*26 + letterValue; 'AA'=1*26+1=27. Excel labels zero-free digits use karte hain.

### C328

**Mini Reactive Observable Stream**

Implement `fromArray(arr)` and export `{ fromArray }`.

Level: Advanced

**English:** Construct chainable map/filter wrappers over arrays; subscribe iterates final values.

**Sample solution**

```js
function fromArray(arr) {
  return {
    map(fn) {
      return fromArray(arr.map(fn));
    },
    filter(pred) {
      return fromArray(arr.filter(pred));
    },
    subscribe(cb) {
      arr.forEach(cb);
    },
  };
}

module.exports = { fromArray };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const out = [];
fromArray([1, 2, 3, 4])
  .filter((x) => x % 2 === 0)
  .map((x) => x * 10)
  .subscribe((v) => out.push(v));
return out;
```

**Expected JSON:**

```json
[
  20,
  40
]
```

**Case 2 — Handles alternate/edge case**

```js
const out = [];
fromArray([]).subscribe((v) => out.push(v));
return out;
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
let s = 0;
fromArray([5, 5]).subscribe((x) => (s += x));
return s;
```

**Expected JSON:**

```json
10
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/mini-reactive-observable-stream.md)

**Hinglish:** map/filter transformed array se new wrapper return; subscribe final values callback ko deliver. Simplified eager Observable, async stream nahi.

### C329

**Hamming Distance Between Two Integers**

Count differing bit positions between integers `x` and `y`. Implement `hammingDistance(x, y)` and export `{ hammingDistance }`.

Level: Beginner

**English:** XOR two bounded integers, then count set bits representing differing positions.

**Sample solution**

```js
function hammingDistance(x, y) {
  let v = x ^ y,
    c = 0;
  while (v > 0) {
    c += v & 1;
    v >>>= 1;
  }
  return c;
}

module.exports = { hammingDistance };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return hammingDistance(1, 4);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return hammingDistance(3, 1);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return hammingDistance(5, 5);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/hamming-distance-between-two-integers.md)

**Hinglish:** Different bit par XOR 1 deta hai. Set-bit count Hamming distance, 32-bit domain constraint.

### C330

**Kebab & Space String to camelCase**

Implement `camelize(str)` and export `{ camelize }`.

Level: Beginner

**English:** Split or match delimiters and convert following character to uppercase for camel case.

**Sample solution**

```js
function camelize(str) {
  return String(str)
    .trim()
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''));
}

module.exports = { camelize };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return camelize('font-size-small');
```

**Expected JSON:**

```json
"fontSizeSmall"
```

**Case 2 — Handles alternate/edge case**

```js
return camelize('hello world');
```

**Expected JSON:**

```json
"helloWorld"
```

**Case 3 — Handles minimal/empty case**

```js
return camelize('plain');
```

**Expected JSON:**

```json
"plain"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/kebab-space-string-to-camelcase.md)

**Hinglish:** Kebab/space separators hata ke next letter capital karo. First segment ka normalized form retain.

### C331

**Sort Array By Even-Odd Parity**

Move all even integers before all odd integers. Implement `sortArrayByParity(nums)` and export `{ sortArrayByParity }`.

Level: Beginner

**English:** Group evens and odds so evens appear first, retaining appropriate group-order contract.

**Sample solution**

```js
function sortArrayByParity(nums) {
  return [...nums.filter((x) => x % 2 === 0), ...nums.filter((x) => x % 2 !== 0)];
}

module.exports = { sortArrayByParity };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return sortArrayByParity([3, 1, 2, 4]);
```

**Expected JSON:**

```json
[
  2,
  4,
  3,
  1
]
```

**Case 2 — Alternate test case**

```js
return sortArrayByParity([0]);
```

**Expected JSON:**

```json
[
  0
]
```

**Case 3 — Edge/boundary case**

```js
return sortArrayByParity([1, 3]);
```

**Expected JSON:**

```json
[
  1,
  3
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sort-array-by-even-odd-parity.md)

**Hinglish:** Parity check n%2===0. Evens first, odds afterward; sorting by value required nahi.

### C332

**Convert camelCase/Space to kebab-case**

Implement `kebabCase(str)` and export `{ kebabCase }`.

Level: Beginner

**English:** Insert separators at camel transitions and spaces, lowercase, and normalize into kebab case.

**Sample solution**

```js
function kebabCase(str) {
  return String(str)
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}

module.exports = { kebabCase };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return kebabCase('backgroundColorPrimary');
```

**Expected JSON:**

```json
"background-color-primary"
```

**Case 2 — Handles alternate/edge case**

```js
return kebabCase('hello world');
```

**Expected JSON:**

```json
"hello-world"
```

**Case 3 — Handles minimal/empty case**

```js
return kebabCase('btn');
```

**Expected JSON:**

```json
"btn"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/convert-camelcase-space-to-kebab-case.md)

**Hinglish:** Camel boundary aur whitespace ko hyphens mein convert, lower-case se URL-style words.

### C333

**Count Indices Differing From Sorted Order**

Count positions where `heights[i]` differs from sorted `heights`. Implement `heightChecker(heights)` and export `{ heightChecker }`.

Level: Beginner

**English:** Sort a copy and count positions whose original values differ from sorted arrangement.

**Sample solution**

```js
function heightChecker(heights) {
  const s = [...heights].sort((a, b) => a - b);
  let c = 0;
  for (let i = 0; i < heights.length; i++) if (heights[i] !== s[i]) c++;
  return c;
}

module.exports = { heightChecker };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return heightChecker([1, 1, 4, 2, 1, 3]);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return heightChecker([5, 1, 2, 3, 4]);
```

**Expected JSON:**

```json
5
```

**Case 3 — Edge/boundary case**

```js
return heightChecker([1, 2, 3]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-indices-differing-from-sorted-order.md)

**Hinglish:** Expected sorted copy; i par original !== sorted toh mismatch count. Source order intact.

### C334

**Maximum Product of Two Elements**

Choose `i != j` maximizing `(nums[i]-1) * (nums[j]-1)`. Implement `maxProductTwo(nums)` and export `{ maxProductTwo }`.

Level: Beginner

**English:** Identify two largest elements and compute product after subtracting one from each under positive-value contract.

**Sample solution**

```js
function maxProductTwo(nums) {
  let m1 = 0,
    m2 = 0;
  for (const n of nums) {
    if (n > m1) {
      m2 = m1;
      m1 = n;
    } else if (n > m2) m2 = n;
  }
  return (m1 - 1) * (m2 - 1);
}

module.exports = { maxProductTwo };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxProductTwo([3, 4, 5, 2]);
```

**Expected JSON:**

```json
12
```

**Case 2 — Alternate test case**

```js
return maxProductTwo([1, 5, 4, 5]);
```

**Expected JSON:**

```json
16
```

**Case 3 — Edge/boundary case**

```js
return maxProductTwo([3, 7]);
```

**Expected JSON:**

```json
12
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-product-of-two-elements.md)

**Hinglish:** Largest two values choose karke (max1-1)*(max2-1) calculate; sorted or scan approach.

### C335

**Validate 10-Digit Indian Mobile Number**

Implement `isValidIndianMobile(phone)` and export `{ isValidIndianMobile }`.

Level: Beginner

**English:** Strip non-digits and accepted prefix, then test ten digits beginning 6–9; format validation only.

**Sample solution**

```js
function isValidIndianMobile(phone) {
  const digits = String(phone)
    .replace(/[^\d]/g, '')
    .replace(/^91(?=[6-9]\d{9}$)/, '')
    .replace(/^0(?=[6-9]\d{9}$)/, '');
  return /^[6-9]\d{9}$/.test(digits);
}

module.exports = { isValidIndianMobile };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [
  isValidIndianMobile('+91 98765 43210'),
  isValidIndianMobile('1234567890'),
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
return isValidIndianMobile('9999988888');
```

**Expected JSON:**

```json
true
```

**Case 3 — Handles minimal/empty case**

```js
return isValidIndianMobile('999');
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/validate-10-digit-indian-mobile-number.md)

**Hinglish:** Phone text normalize karke 91/0 prefix eligible case remove. Ten-digit pattern check; actual ownership/delivery verification nahi.

### C336

**Find Highest Altitude Prefix Max**

Given net altitude gains starting from `0`, return highest reached altitude. Implement `largestAltitude(gain)` and export `{ largestAltitude }`.

Level: Beginner

**English:** Accumulate altitude gains from zero and track maximum altitude reached.

**Sample solution**

```js
function largestAltitude(gain) {
  let cur = 0,
    best = 0;
  for (const g of gain) {
    cur += g;
    best = Math.max(best, cur);
  }
  return best;
}

module.exports = { largestAltitude };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return largestAltitude([-5, 1, 5, 0, -7]);
```

**Expected JSON:**

```json
1
```

**Case 2 — Alternate test case**

```js
return largestAltitude([-4, -3, -2, -1, 4, 3, 2]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return largestAltitude([]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-highest-altitude-prefix-max.md)

**Hinglish:** Starting altitude 0, each gain add. Har step par max altitude update incl initial zero.

### C337

**Count Non-Overlapping Substrings**

Implement `countSubstr(str, sub)` and export `{ countSubstr }`.

Level: Beginner

**English:** Search substring from current cursor; after match advance by substring length to prevent overlap.

**Sample solution**

```js
function countSubstr(str, sub) {
  if (!sub) return 0;
  let c = 0,
    i = 0;
  while ((i = str.indexOf(sub, i)) !== -1) {
    c++;
    i += sub.length;
  }
  return c;
}

module.exports = { countSubstr };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return countSubstr('ababab', 'ab');
```

**Expected JSON:**

```json
3
```

**Case 2 — Handles alternate/edge case**

```js
return countSubstr('aaaa', 'aa');
```

**Expected JSON:**

```json
2
```

**Case 3 — Handles minimal/empty case**

```js
return countSubstr('abc', '');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-non-overlapping-substrings.md)

**Hinglish:** indexOf match position; count++ aur cursor match+sub.length. Empty substring explicitly zero.

### C338

**Sum of All Odd-Length Subarrays**

Compute sum of every contiguous subarray with odd length. Implement `sumOddLengthSubarrays(arr)` and export `{ sumOddLengthSubarrays }`.

Level: Beginner

**English:** For index i, (i+1)*(n-i) subarrays contain it; ceil(half) of those have odd length, so multiply by the contribution.

**Sample solution**

```js
function sumOddLengthSubarrays(arr) {
  const n = arr.length;
  let ans = 0;
  for (let i = 0; i < n; i++) ans += Math.ceil(((i + 1) * (n - i)) / 2) * arr[i];
  return ans;
}

module.exports = { sumOddLengthSubarrays };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return sumOddLengthSubarrays([1, 4, 2, 5, 3]);
```

**Expected JSON:**

```json
58
```

**Case 2 — Alternate test case**

```js
return sumOddLengthSubarrays([1, 2]);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return sumOddLengthSubarrays([10, 11, 12]);
```

**Expected JSON:**

```json
66
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sum-of-all-odd-length-subarrays.md)

**Hinglish:** Har element kitne subarrays mein present hai count=(i+1)*(n-i). Odd length contribution ceil(count/2)*value, sab add karo.

### C339

**Sum All Numbers Between A and B**

Implement `sumBetween(a, b)` and export `{ sumBetween }`.

Level: Beginner

**English:** Normalize endpoints and use arithmetic-series formula for inclusive integer range.

**Sample solution**

```js
function sumBetween(a, b) {
  const lo = Math.min(a, b),
    hi = Math.max(a, b);
  return ((hi - lo + 1) * (lo + hi)) / 2;
}

module.exports = { sumBetween };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return [sumBetween(1, 5), sumBetween(5, 1)];
```

**Expected JSON:**

```json
[
  15,
  15
]
```

**Case 2 — Handles alternate/edge case**

```js
return sumBetween(-2, 2);
```

**Expected JSON:**

```json
0
```

**Case 3 — Handles minimal/empty case**

```js
return sumBetween(4, 4);
```

**Expected JSON:**

```json
4
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sum-all-numbers-between-a-and-b.md)

**Hinglish:** lo=min aur hi=max, count=hi-lo+1. Sum count*(lo+hi)/2 without loop.

### C340

**Minimum Operations to Make Array Strictly Increasing**

Return min increments (+1) needed so `nums[i] > nums[i-1]`. Implement `minOperationsInc(nums)` and export `{ minOperationsInc }`.

Level: Beginner

**English:** Ensure each next value is at least previous+1; add required increments and track adjusted value.

**Sample solution**

```js
function minOperationsInc(nums) {
  let ops = 0,
    prev = -Infinity;
  for (const n of nums) {
    if (n <= prev) {
      const nxt = prev + 1;
      ops += nxt - n;
      prev = nxt;
    } else prev = n;
  }
  return ops;
}

module.exports = { minOperationsInc };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minOperationsInc([1, 1, 1]);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return minOperationsInc([1, 5, 2, 4, 1]);
```

**Expected JSON:**

```json
14
```

**Case 3 — Edge/boundary case**

```js
return minOperationsInc([8]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-operations-to-make-array-strictly-increasing.md)

**Hinglish:** Strict increasing means current>previous. Nahi toh current ko prev+1 tak badhao, difference operations count.

### C341

**Merge Multiple Arrays Sorted Unique**

Implement `mergeUniqueSorted(...arrays)` and export `{ mergeUniqueSorted }`.

Level: Beginner

**English:** Combine values across arrays, remove duplicates and numeric-sort ascending.

**Sample solution**

```js
function mergeUniqueSorted(...arrays) {
  return Array.from(new Set(arrays.flat())).sort((a, b) => a - b);
}

module.exports = { mergeUniqueSorted };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return mergeUniqueSorted([3, 1], [2, 3, 5], [4, 1]);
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

**Case 2 — Handles alternate/edge case**

```js
return mergeUniqueSorted([], []);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return mergeUniqueSorted([9, 2, 9]);
```

**Expected JSON:**

```json
[
  2,
  9
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/merge-multiple-arrays-sorted-unique.md)

**Hinglish:** Arrays flatten karke Set mein unique values lo aur a-b sort karo. Source arrays unchanged, output sorted hai.

### C342

**Maximum Nesting Depth of Parentheses**

Find max nesting parenthesis depth inside balanced string. Implement `maxDepthParens(s)` and export `{ maxDepthParens }`.

Level: Beginner

**English:** Increase depth on opening parenthesis, decrease on closing, retain deepest count.

**Sample solution**

```js
function maxDepthParens(s) {
  let d = 0,
    best = 0;
  for (const c of s) {
    if (c === '(') {
      d++;
      best = Math.max(best, d);
    } else if (c === ')') d--;
  }
  return best;
}

module.exports = { maxDepthParens };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxDepthParens('(1+(2*3)+((8)/4))+1');
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return maxDepthParens('(1)+((2))+(((3)))');
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return maxDepthParens('abc');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-nesting-depth-of-parentheses.md)

**Hinglish:** Opening bracket '(' par depth+1, ')' par depth-1. Maximum depth track karo; valid syntax assumption separately defined hai.

### C343

**Resolve Object Values Async**

Implement `resolveObjectPromises(obj)` and export `{ resolveObjectPromises }`.

Level: Intermediate

**English:** Await every property value through parallel entries and rebuild object from resolved pairs.

**Sample solution**

```js
async function resolveObjectPromises(obj) {
  return Promise.all(Object.entries(obj).map(async ([k, v]) => [k, await v])).then(
    Object.fromEntries
  );
}

module.exports = { resolveObjectPromises };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return await resolveObjectPromises({ a: Promise.resolve(1), b: 2 });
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
return await resolveObjectPromises({});
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles minimal/empty case**

```js
return await resolveObjectPromises({ x: Promise.resolve('hi') });
```

**Expected JSON:**

```json
{
  "x": "hi"
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/resolve-object-values-async.md)

**Hinglish:** Object.entries map async [key,await value], Promise.all complete par fromEntries. Key-value association preserved.

### C344

**Count Items Matching Filter Rule**

Count `[type, color, name]` items matching `ruleKey` (`type`/`color`/`name`) == `ruleValue`. Implement `countMatches(items, key, val)` and export `{ countMatches }`.

Level: Beginner

**English:** Resolve the selected field according to the exercise's rule key and count matching values.

**Sample solution**

```js
function countMatches(items, key, val) {
  const idx = { type: 0, color: 1, name: 2 }[key];
  return items.filter((x) => x[idx] === val).length;
}

module.exports = { countMatches };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return countMatches(
  [
    ['phone', 'blue', 'pixel'],
    ['computer', 'silver', 'lenovo'],
    ['phone', 'gold', 'iphone'],
  ],
  'color',
  'silver'
);
```

**Expected JSON:**

```json
1
```

**Case 2 — Alternate test case**

```js
return countMatches(
  [
    ['phone', 'blue', 'pixel'],
    ['phone', 'gold', 'iphone'],
  ],
  'type',
  'phone'
);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return countMatches([], 'name', 'x');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-items-matching-filter-rule.md)

**Hinglish:** Each item ka requested property compare ruleValue se; exactly match par count++. Other properties don't affect.

### C345

**Check If Two String Arrays Equal**

Return true if concatenating `word1` equals concatenating `word2`. Implement `arrayStringsAreEqual(w1, w2)` and export `{ arrayStringsAreEqual }`.

Level: Beginner

**English:** Join the array segments into strings and compare the concatenated values.

**Sample solution**

```js
function arrayStringsAreEqual(w1, w2) {
  return w1.join('') === w2.join('');
}

module.exports = { arrayStringsAreEqual };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  arrayStringsAreEqual(['ab', 'c'], ['a', 'bc']),
  arrayStringsAreEqual(['a', 'cb'], ['ab', 'c']),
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
return arrayStringsAreEqual([], []);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return arrayStringsAreEqual(['abc'], ['a', 'b', 'c']);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-if-two-string-arrays-equal.md)

**Hinglish:** Segment boundaries matter nahi: ['ab','c'] aur ['a','bc'] dono 'abc', equality true.

### C346

**Replace Target Value Deeply in JSON Tree**

Implement `replaceDeep(node, fromVal, toVal)` and export `{ replaceDeep }`.

Level: Intermediate

**English:** Recursively copy JSON-like arrays/objects and substitute matching leaf values.

**Sample solution**

```js
function replaceDeep(node, fromVal, toVal) {
  if (node === fromVal) return toVal;
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node)) return node.map((x) => replaceDeep(x, fromVal, toVal));
  const out = {};
  for (const [k, v] of Object.entries(node))
    out[k] = replaceDeep(v, fromVal, toVal);
  return out;
}

module.exports = { replaceDeep };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return replaceDeep({ a: 'OLD', b: [1, 'OLD'] }, 'OLD', 'NEW');
```

**Expected JSON:**

```json
{
  "a": "NEW",
  "b": [
    1,
    "NEW"
  ]
}
```

**Case 2 — Handles alternate/edge case**

```js
return replaceDeep(5, 5, 9);
```

**Expected JSON:**

```json
9
```

**Case 3 — Handles minimal/empty case**

```js
return replaceDeep(null, 1, 2);
```

**Expected JSON:**

```json
null
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/replace-target-value-deeply-in-json-tree.md)

**Hinglish:** Target primitive match par replacement, arrays/records recurse. Original tree mutate nahi, unmatched values remain.

### C347

**Truncate Sentence To K Words**

Keep only the first `k` space-separated words. Implement `truncateSentence(s, k)` and export `{ truncateSentence }`.

Level: Beginner

**English:** Split sentence into words and take first k, joining as one space-separated string.

**Sample solution**

```js
function truncateSentence(s, k) {
  return s.split(' ').slice(0, k).join(' ');
}

module.exports = { truncateSentence };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return truncateSentence('Hello how are you Contestant', 4);
```

**Expected JSON:**

```json
"Hello how are you"
```

**Case 2 — Alternate test case**

```js
return truncateSentence('What is the solution to this', 4);
```

**Expected JSON:**

```json
"What is the solution"
```

**Case 3 — Edge/boundary case**

```js
return truncateSentence('chopper', 1);
```

**Expected JSON:**

```json
"chopper"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/truncate-sentence-to-k-words.md)

**Hinglish:** Words split, slice(0,k) aur join. Sentence suffix discard; character-length truncation different hai.

### C348

**Implement Pull-Based Next Stepper**

Implement `createStepper(start, end, step = 1)` and export `{ createStepper }`.

Level: Intermediate

**English:** Capture current value and return an iterator-like record per call until exclusive end.

**Sample solution**

```js
function createStepper(start, end, step = 1) {
  let cur = start;
  return () => {
    if (cur >= end) return { done: true, value: null };
    const value = cur;
    cur += step;
    return { done: false, value };
  };
}

module.exports = { createStepper };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const next = createStepper(0, 4, 2);
return [next(), next(), next()];
```

**Expected JSON:**

```json
[
  {
    "done": false,
    "value": 0
  },
  {
    "done": false,
    "value": 2
  },
  {
    "done": true,
    "value": null
  }
]
```

**Case 2 — Handles alternate/edge case**

```js
const n = createStepper(5, 5);
return n();
```

**Expected JSON:**

```json
{
  "done": true,
  "value": null
}
```

**Case 3 — Handles minimal/empty case**

```js
const m = createStepper(1, 2);
return m().value;
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-pull-based-next-stepper.md)

**Hinglish:** Closure cur start se increment step. cur>=end par done true/value null, otherwise current emit. Positive step assumed.

### C349

**Reconstruct Shuffled Indexed Sentence**

Reconstruct words ending with 1-based position index (e.g., `is2 sentence4 This1 a3`). Implement `sortSentence(s)` and export `{ sortSentence }`.

Level: Beginner

**English:** Sort tokens by their final single-digit position, strip each trailing digit, then join in sorted order.

**Sample solution**

```js
function sortSentence(s) {
  return s
    .split(' ')
    .sort((a, b) => a.slice(-1) - b.slice(-1))
    .map((w) => w.slice(0, -1))
    .join(' ');
}

module.exports = { sortSentence };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return sortSentence('is2 sentence4 This1 a3');
```

**Expected JSON:**

```json
"This is a sentence"
```

**Case 2 — Alternate test case**

```js
return sortSentence('Myself2 Me1 I4 and3');
```

**Expected JSON:**

```json
"Me Myself and I"
```

**Case 3 — Edge/boundary case**

```js
return sortSentence('One1');
```

**Expected JSON:**

```json
"One"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/reconstruct-shuffled-indexed-sentence.md)

**Hinglish:** Each word ka last digit index compare karke sort; suffix hatao aur join. Single-digit positions ka contract hai.

### C350

**List All Leaf Key Paths**

Implement `listPaths(obj, prefix = '')` and export `{ listPaths }`.

Level: Intermediate

**English:** Walk nested records building dot-separated prefixes; treat arrays and primitive values as terminal leaves.

**Sample solution**

```js
function listPaths(obj, prefix = '') {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj))
    return prefix ? [prefix] : [];
  const out = [];
  for (const [k, v] of Object.entries(obj))
    out.push(...listPaths(v, prefix ? prefix + '.' + k : k));
  return out;
}

module.exports = { listPaths };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
return listPaths({ user: { name: 'M', id: 1 }, active: true });
```

**Expected JSON:**

```json
[
  "user.name",
  "user.id",
  "active"
]
```

**Case 2 — Handles alternate/edge case**

```js
return listPaths({});
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles minimal/empty case**

```js
return listPaths({ a: { b: [1, 2] } });
```

**Expected JSON:**

```json
[
  "a.b"
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/list-all-leaf-key-paths.md)

**Hinglish:** Each property path parent.key bana kar recurse. Leaf ya array reached toh path output, empty record no leaf.

### C351

**Replace Digits With Shifted Characters**

Replace odd-indexed digit `d` with character shifted `d` ahead of previous letter. Implement `replaceDigits(s)` and export `{ replaceDigits }`.

Level: Beginner

**English:** Copy even-position letters and replace each following digit with previous letter shifted by that digit.

**Sample solution**

```js
function replaceDigits(s) {
  let out = '';
  for (let i = 0; i < s.length; i++)
    out += i % 2 ? String.fromCharCode(s.charCodeAt(i - 1) + Number(s[i])) : s[i];
  return out;
}

module.exports = { replaceDigits };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return replaceDigits('a1c1e1');
```

**Expected JSON:**

```json
"abcdef"
```

**Case 2 — Alternate test case**

```js
return replaceDigits('a1b2c3d4e');
```

**Expected JSON:**

```json
"abbdcfdhe"
```

**Case 3 — Edge/boundary case**

```js
return replaceDigits('z');
```

**Expected JSON:**

```json
"z"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/replace-digits-with-shifted-characters.md)

**Hinglish:** 'a1' mein a retain, digit 1 ko a+1=b se replace. Character code arithmetic pair-based contract.

### C352

**Debounce With Manual Flush Method**

Implement `flushDebounce(fn, ms)` and export `{ flushDebounce }`.

Level: Intermediate

**English:** Save latest arguments with debounce timeout; flush cancels pending timer and invokes immediately.

**Sample solution**

```js
function flushDebounce(fn, ms) {
  let t, lastArgs;
  const d = (...args) => {
    lastArgs = args;
    clearTimeout(t);
    t = setTimeout(() => {
      t = null;
      fn(...lastArgs);
    }, ms);
  };
  d.flush = () => {
    if (t) {
      clearTimeout(t);
      t = null;
      fn(...lastArgs);
    }
  };
  return d;
}

module.exports = { flushDebounce };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
let out = 0;
const d = flushDebounce((x) => {
  out = x;
}, 500);
d(42);
d.flush();
return out;
```

**Expected JSON:**

```json
42
```

**Case 2 — Handles alternate/edge case**

```js
let out = 0;
const d = flushDebounce((x) => {
  out = x;
}, 20);
d(7);
await new Promise((r) => setTimeout(r, 50));
return out;
```

**Expected JSON:**

```json
7
```

**Case 3 — Handles minimal/empty case**

```js
let out = 0;
const d = flushDebounce(() => {
  out++;
}, 20);
d.flush();
return out;
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/debounce-with-manual-flush-method.md)

**Hinglish:** Calls timer reset aur args save. flush pending ho toh clear timeout, latest fn ek baar immediately run.

### C353

**Remove Adjacent Opposite-Case Pairs**

Remove adjacent lowercase/uppercase pairs of same letter until none remain. Implement `makeGood(s)` and export `{ makeGood }`.

Level: Beginner

**English:** Use a stack to cancel adjacent same-letter pairs with opposite case, then join survivors.

**Sample solution**

```js
function makeGood(s) {
  const st = [];
  for (const c of s) {
    const top = st[st.length - 1];
    if (top && top !== c && top.toLowerCase() === c.toLowerCase()) st.pop();
    else st.push(c);
  }
  return st.join('');
}

module.exports = { makeGood };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [makeGood('leEeetcode'), makeGood('abBAcC')];
```

**Expected JSON:**

```json
[
  "leetcode",
  ""
]
```

**Case 2 — Alternate test case**

```js
return makeGood('s');
```

**Expected JSON:**

```json
"s"
```

**Case 3 — Edge/boundary case**

```js
return makeGood('');
```

**Expected JSON:**

```json
""
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/remove-adjacent-opposite-case-pairs.md)

**Hinglish:** Top aur current same lowercase but different original case ho toh pop; cascading pairs bhi remove.

### C354

**Retry Only When Predicate Allows**

Implement `retryIf(fn, shouldRetry, max)` and export `{ retryIf }`.

Level: Intermediate

**English:** Retry only while failure predicate approves and retry budget remains; otherwise throw.

**Sample solution**

```js
function retryIf(fn, shouldRetry, max) {
  return (async () => {
    for (let i = 0; ; i++) {
      try {
        return await fn();
      } catch (e) {
        if (i >= max || !shouldRetry(e)) throw e;
      }
    }
  })();
}

module.exports = { retryIf };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
let c = 0;
return await retryIf(
  async () => {
    c++;
    if (c === 1) throw 'TEMP';
    return 'ok';
  },
  (e) => e === 'TEMP',
  2
);
```

**Expected JSON:**

```json
"ok"
```

**Case 2 — Handles alternate/edge case**

```js
try {
  await retryIf(
    async () => {
      throw 'FATAL';
    },
    (e) => e === 'TEMP',
    3
  );
  return 'ok';
} catch (e) {
  return e;
}
```

**Expected JSON:**

```json
"FATAL"
```

**Case 3 — Handles minimal/empty case**

```js
return await retryIf(
  async () => 1,
  () => true,
  1
);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/retry-only-when-predicate-allows.md)

**Hinglish:** Catch mein shouldRetry(error) aur max attempts check. Dono allowed tab retry, nahi toh original error propagate.

### C355

**Count Strings Using Allowed Alphabet**

Count words whose characters all exist inside `allowed`. Implement `countConsistentStrings(allowed, words)` and export `{ countConsistentStrings }`.

Level: Beginner

**English:** Build Set of allowed characters and count words whose every character belongs to it.

**Sample solution**

```js
function countConsistentStrings(allowed, words) {
  const set = new Set(allowed);
  return words.filter((w) => [...w].every((c) => set.has(c))).length;
}

module.exports = { countConsistentStrings };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return countConsistentStrings('ab', ['ad', 'bd', 'aaab', 'baa', 'badab']);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return countConsistentStrings('abc', ['a', 'b', 'c', 'ab', 'ac', 'bc', 'abc']);
```

**Expected JSON:**

```json
7
```

**Case 3 — Edge/boundary case**

```js
return countConsistentStrings('a', ['b']);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-strings-using-allowed-alphabet.md)

**Hinglish:** Each word ke har letter allowed Set mein hona chahiye. Ek disallowed letter word reject.

### C356

**Throttle Preserving Final Trailing Call**

Implement `throttleTrailing(fn, ms)` and export `{ throttleTrailing }`.

Level: Advanced

**English:** Invoke leading call immediately; while throttled retain latest trailing arguments and replay on next slot.

**Sample solution**

```js
function throttleTrailing(fn, ms) {
  let wait = false,
    queued = null;
  return function (...args) {
    if (!wait) {
      fn.apply(this, args);
      wait = true;
      const step = () => {
        if (queued) {
          const a = queued;
          queued = null;
          fn.apply(this, a);
          setTimeout(step, ms);
        } else wait = false;
      };
      setTimeout(step, ms);
    } else queued = args;
  };
}

module.exports = { throttleTrailing };
```

**Contract constraints:**

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input case**

```js
const out = [];
const t = throttleTrailing((x) => out.push(x), 30);
t(1);
t(2);
t(3);
await new Promise((r) => setTimeout(r, 70));
return out;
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
const out = [];
const t = throttleTrailing((x) => out.push(x), 20);
t('a');
return out;
```

**Expected JSON:**

```json
[
  "a"
]
```

**Case 3 — Handles minimal/empty case**

```js
const out = [];
const t = throttleTrailing((x) => out.push(x), 20);
t(5);
await new Promise((r) => setTimeout(r, 45));
t(6);
return out;
```

**Expected JSON:**

```json
[
  5,
  6
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/throttle-preserving-final-trailing-call.md)

**Hinglish:** Gate busy par latest args overwrite; timer tick queued call run kar sakta hai and gate next interval extend. Idle par release.

### C357

**Find Final Destination City**

Given `[from, to]` path pairs with no loops, return destination city with no outgoing path. Implement `destCity(paths)` and export `{ destCity }`.

Level: Beginner

**English:** Collect cities with outgoing paths, then find destination that never appears as a source.

**Sample solution**

```js
function destCity(paths) {
  const from = new Set(paths.map((p) => p[0]));
  for (const [, to] of paths) if (!from.has(to)) return to;
  return '';
}

module.exports = { destCity };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return destCity([
  ['London', 'New York'],
  ['New York', 'Lima'],
  ['Lima', 'Sao Paulo'],
]);
```

**Expected JSON:**

```json
"Sao Paulo"
```

**Case 2 — Alternate test case**

```js
return destCity([
  ['B', 'C'],
  ['D', 'B'],
  ['C', 'A'],
]);
```

**Expected JSON:**

```json
"A"
```

**Case 3 — Edge/boundary case**

```js
return destCity([['A', 'Z']]);
```

**Expected JSON:**

```json
"Z"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-final-destination-city.md)

**Hinglish:** All source cities Set banao, destination list mein absent source city terminal destination hai.

### C358

**Max 'balloon' Instances From Text**

Count max times word `'balloon'` can be formed using letters of `text`. Implement `maxNumberOfBalloons(text)` and export `{ maxNumberOfBalloons }`.

Level: Beginner

**English:** Count text letters and calculate minimum available quotient for required balloon character counts.

**Sample solution**

```js
function maxNumberOfBalloons(text) {
  const c = {};
  for (const ch of text) c[ch] = (c[ch] || 0) + 1;
  return Math.min(
    c.b || 0,
    c.a || 0,
    Math.floor((c.l || 0) / 2),
    Math.floor((c.o || 0) / 2),
    c.n || 0
  );
}

module.exports = { maxNumberOfBalloons };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  maxNumberOfBalloons('nlaebolko'),
  maxNumberOfBalloons('loonbalxballpoon'),
];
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
return maxNumberOfBalloons('leetcode');
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return maxNumberOfBalloons('');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/max-balloon-instances-from-text.md)

**Hinglish:** b,a,n single; l,o double required. Frequencies se min(b,a,n,floor(l/2),floor(o/2)) word count.

### C359

**Credit Card Luhn Checksum Validator**

Validate numeric card string against the Luhn mod-10 checksum algorithm. Implement `isValidLuhn(num)` and export `{ isValidLuhn }`.

Level: Intermediate

**English:** Apply Luhn alternating doubling from the right, subtract nine from doubled digits over nine, test sum modulo ten.

**Sample solution**

```js
function isValidLuhn(num) {
  const s = String(num).replace(/\D/g, '');
  if (s.length < 2) return false;
  let sum = 0,
    dbl = false;
  for (let i = s.length - 1; i >= 0; i--) {
    let d = +s[i];
    if (dbl) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}

module.exports = { isValidLuhn };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return [isValidLuhn('79927398713'), isValidLuhn('79927398714')];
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
return isValidLuhn('1');
```

**Expected JSON:**

```json
false
```

**Case 3 — Handles boundary case**

```js
return isValidLuhn('0000');
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/credit-card-luhn-checksum-validator.md)

**Hinglish:** Rightmost se alternate digits double, >9 toh -9. Sum divisible by 10 checksum passes, actual card validity/payment nahi.

### C360

**Check Three Points Are Non-Collinear**

Return true if 3 `(x, y)` points are distinct and not on one straight line. Implement `isBoomerang(p)` and export `{ isBoomerang }`.

Level: Beginner

**English:** Compute cross product of vectors between three points; nonzero implies noncollinearity.

**Sample solution**

```js
function isBoomerang(p) {
  return (
    (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) !==
    (p[2][0] - p[0][0]) * (p[1][1] - p[0][1])
  );
}

module.exports = { isBoomerang };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  isBoomerang([
    [1, 1],
    [2, 3],
    [3, 2],
  ]),
  isBoomerang([
    [1, 1],
    [2, 2],
    [3, 3],
  ]),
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
return isBoomerang([
  [0, 0],
  [1, 0],
  [0, 1],
]);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return isBoomerang([
  [1, 1],
  [1, 1],
  [2, 3],
]);
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-three-points-are-non-collinear.md)

**Hinglish:** Cross product (x2-x1)*(y3-y1)-(y2-y1)*(x3-x1) zero ho toh straight line. Nonzero par three points collinear nahi.

### C361

**Subtract Sum From Product of Digits**

Compute `(product of digits) - (sum of digits)` for integer `n`. Implement `subtractProductAndSum(n)` and export `{ subtractProductAndSum }`.

Level: Beginner

**English:** Extract digits and calculate their product minus sum.

**Sample solution**

```js
function subtractProductAndSum(n) {
  let p = 1,
    s = 0;
  while (n > 0) {
    const d = n % 10;
    p *= d;
    s += d;
    n = Math.floor(n / 10);
  }
  return p - s;
}

module.exports = { subtractProductAndSum };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [subtractProductAndSum(234), subtractProductAndSum(4421)];
```

**Expected JSON:**

```json
[
  15,
  21
]
```

**Case 2 — Alternate test case**

```js
return subtractProductAndSum(1);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return subtractProductAndSum(10);
```

**Expected JSON:**

```json
-1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/subtract-sum-from-product-of-digits.md)

**Hinglish:** Number decimal digits loop, product multiply each digit aur sum add. Output product-sum.

### C362

**Maximum Distance Between Adjacent 1 Bits**

Return longest distance between consecutive 1 bits in binary representation of `n`. Implement `binaryGap(n)` and export `{ binaryGap }`.

Level: Beginner

**English:** Inspect positions of set bits and retain largest distance between consecutive ones.

**Sample solution**

```js
function binaryGap(n) {
  let last = -1,
    best = 0,
    idx = 0;
  while (n > 0) {
    if (n & 1) {
      if (last !== -1) best = Math.max(best, idx - last);
      last = idx;
    }
    idx++;
    n >>>= 1;
  }
  return best;
}

module.exports = { binaryGap };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [binaryGap(22), binaryGap(8), binaryGap(5)];
```

**Expected JSON:**

```json
[
  2,
  0,
  2
]
```

**Case 2 — Alternate test case**

```js
return binaryGap(6);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return binaryGap(1);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-distance-between-adjacent-1-bits.md)

**Hinglish:** Binary representation scan; previous 1 index remember, next 1 par gap calculate. Largest adjacent set-bit distance.

### C363

**Parse Single CSV Row Respecting Quotes**

Split a CSV row by comma while keeping quoted commas intact. Implement `parseCsvLine(line)` and export `{ parseCsvLine }`.

Level: Advanced

**English:** Parse comma-separated fields with a quoted-state flag, treating doubled quotes as escapes.

**Sample solution**

```js
function parseCsvLine(line) {
  const out = [];
  let cur = '',
    quoted = false,
    closed = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c !== '"') cur += c;
      else if (line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (c === ',') {
      out.push(cur);
      cur = '';
      closed = false;
    } else if (closed)
      throw new SyntaxError('Unexpected character after closing quote');
    else if (c === '"') {
      if (cur) throw new SyntaxError('Unexpected quote');
      quoted = true;
    } else cur += c;
  }
  if (quoted) throw new SyntaxError('Unclosed quote');
  out.push(cur);
  return out;
}

module.exports = { parseCsvLine };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly
- Single CSV record without external newline; doubled quotes escape quote characters; malformed quoting throws SyntaxError.

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return parseCsvLine('"Kumar, Mohit",30,"React, Next"');
```

**Expected JSON:**

```json
[
  "Kumar, Mohit",
  "30",
  "React, Next"
]
```

**Case 2 — Handles alternate/edge case**

```js
return parseCsvLine('a,b,c');
```

**Expected JSON:**

```json
[
  "a",
  "b",
  "c"
]
```

**Case 3 — Handles boundary case**

```js
return parseCsvLine('');
```

**Expected JSON:**

```json
[
  ""
]
```

**Case 4 — Additional boundary regression**

```js
let invalid = false;
try {
  parseCsvLine('"abc');
} catch (e) {
  invalid = e instanceof SyntaxError;
}
return [parseCsvLine('"say ""yes""",,last'), invalid];
```

**Expected JSON:**

```json
[
  [
    "say \"yes\"",
    "",
    "last"
  ],
  true
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/parse-single-csv-row-respecting-quotes.md)

**Hinglish:** Quoted segment mein comma literal; doubled quote single quote character. Closing quote/invalid syntax verify, trailing empty field retain.

### C364

**Distribute Candies Max Variety**

Alice eats `n/2` candies. Return max distinct candy types she can eat. Implement `distributeCandies(candyType)` and export `{ distributeCandies }`.

Level: Beginner

**English:** Maximize distinct candy types subject to half-total share, using Set cardinality.

**Sample solution**

```js
function distributeCandies(candyType) {
  return Math.min(new Set(candyType).size, candyType.length / 2);
}

module.exports = { distributeCandies };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [distributeCandies([1, 1, 2, 2, 3, 3]), distributeCandies([6, 6, 6, 6])];
```

**Expected JSON:**

```json
[
  3,
  1
]
```

**Case 2 — Alternate test case**

```js
return distributeCandies([1, 1, 2, 3]);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return distributeCandies([1, 2]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/distribute-candies-max-variety.md)

**Hinglish:** Unique candy types count aur maximum n/2 candies allowed; smaller value max variety.

### C365

**Parse Key-Value Config String**

Parse lines like `PORT=3000` ignoring `#` comments and blank lines. Implement `parseEnvText(txt)` and export `{ parseEnvText }`.

Level: Intermediate

**English:** Split text into lines, ignore blank/comments, parse first equals into key and value.

**Sample solution**

```js
function parseEnvText(txt) {
  const out = {};
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx !== -1) out[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  return out;
}

module.exports = { parseEnvText };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return parseEnvText('# db\nHOST=localhost\nPORT=3100');
```

**Expected JSON:**

```json
{
  "HOST": "localhost",
  "PORT": "3100"
}
```

**Case 2 — Handles alternate/edge case**

```js
return parseEnvText('');
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles boundary case**

```js
return parseEnvText('A=1=2');
```

**Expected JSON:**

```json
{
  "A": "1=2"
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/parse-key-value-config-string.md)

**Hinglish:** Line trim; '#' comment skip. First '=' se key aur remaining value split, whitespace trim. Trusted simple config parser.

### C366

**Longest Harmonious Subsequence**

Find longest subsequence where `max - min === 1`. Implement `findLHS(nums)` and export `{ findLHS }`.

Level: Beginner

**English:** Count frequencies and maximize combined count for value v and v+1 when both exist.

**Sample solution**

```js
function findLHS(nums) {
  const m = new Map();
  for (const x of nums) m.set(x, (m.get(x) || 0) + 1);
  let best = 0;
  for (const [k, v] of m) if (m.has(k + 1)) best = Math.max(best, v + m.get(k + 1));
  return best;
}

module.exports = { findLHS };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findLHS([1, 3, 2, 2, 5, 2, 3, 7]);
```

**Expected JSON:**

```json
5
```

**Case 2 — Alternate test case**

```js
return findLHS([1, 2, 3, 4]);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return findLHS([1, 1, 1, 1]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-harmonious-subsequence.md)

**Hinglish:** Harmonious subsequence max-min exactly 1. Frequency Map mein adjacent values ke counts sum ka maximum.

### C367

**Validate IPv4 Address Format**

Verify IPv4 string has 4 decimal octets `0..255` with no leading zeroes. Implement `isValidIPv4(ip)` and export `{ isValidIPv4 }`.

Level: Intermediate

**English:** Require four decimal parts, reject leading zeros except zero, and validate 0–255 range.

**Sample solution**

```js
function isValidIPv4(ip) {
  const parts = String(ip).split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => /^(0|[1-9]\d*)$/.test(p) && Number(p) <= 255);
}

module.exports = { isValidIPv4 };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return [
  isValidIPv4('192.168.1.1'),
  isValidIPv4('256.1.1.1'),
  isValidIPv4('01.2.3.4'),
];
```

**Expected JSON:**

```json
[
  true,
  false,
  false
]
```

**Case 2 — Handles alternate/edge case**

```js
return isValidIPv4('0.0.0.0');
```

**Expected JSON:**

```json
true
```

**Case 3 — Handles boundary case**

```js
return isValidIPv4('1.2.3');
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/validate-ipv4-address-format.md)

**Hinglish:** IPv4 dot split exactly 4; digit syntax no extra leading zeros, each <=255. Network ownership validation nahi.

### C368

**Shortest Subarray Matching Array Degree**

Find shortest contiguous subarray sharing maximum frequency degree of `nums`. Implement `findShortestSubArray(nums)` and export `{ findShortestSubArray }`.

Level: Intermediate

**English:** Track first/last positions and occurrence count per value; choose smallest span among max-frequency values.

**Sample solution**

```js
function findShortestSubArray(nums) {
  const cnt = new Map(),
    first = new Map();
  let deg = 0,
    best = 0;
  nums.forEach((n, i) => {
    if (!first.has(n)) first.set(n, i);
    const c = (cnt.get(n) || 0) + 1;
    cnt.set(n, c);
    if (c > deg) {
      deg = c;
      best = i - first.get(n) + 1;
    } else if (c === deg) best = Math.min(best, i - first.get(n) + 1);
  });
  return best;
}

module.exports = { findShortestSubArray };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findShortestSubArray([1, 2, 2, 3, 1]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return findShortestSubArray([1, 2, 2, 3, 1, 4, 2]);
```

**Expected JSON:**

```json
6
```

**Case 3 — Edge/boundary case**

```js
return findShortestSubArray([5]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/shortest-subarray-matching-array-degree.md)

**Hinglish:** Degree highest frequency. Same degree wale each value ke first-last span min select, shortest subarray ka length.

### C369

**Validate 3 or 6 Digit Hex Color Code**

Return true if string matches `#fff` or `#7c3aed` case-insensitively. Implement `isHexColor(s)` and export `{ isHexColor }`.

Level: Beginner

**English:** Match leading hash with exactly three or six hexadecimal characters under the specified color format.

**Sample solution**

```js
function isHexColor(s) {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(s));
}

module.exports = { isHexColor };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return [isHexColor('#7c3aed'), isHexColor('#FFF'), isHexColor('123456')];
```

**Expected JSON:**

```json
[
  true,
  true,
  false
]
```

**Case 2 — Handles alternate/edge case**

```js
return isHexColor('#gggggg');
```

**Expected JSON:**

```json
false
```

**Case 3 — Handles boundary case**

```js
return isHexColor('#12ab');
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/validate-3-or-6-digit-hex-color-code.md)

**Hinglish:** Hash ke baad exactly 3 ya 6 hex digits regex se verify karo. CSS named colors aur alpha variants is contract mein nahi.

### C370

**Array Partition Maximizing Pair Minimums**

Group `2n` numbers into pairs maximizing sum of pair minimums. Implement `arrayPairSum(nums)` and export `{ arrayPairSum }`.

Level: Beginner

**English:** Sort array and sum smaller value of each adjacent pair to maximize total pair minima.

**Sample solution**

```js
function arrayPairSum(nums) {
  const s = [...nums].sort((a, b) => a - b);
  let sum = 0;
  for (let i = 0; i < s.length; i += 2) sum += s[i];
  return sum;
}

module.exports = { arrayPairSum };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return arrayPairSum([1, 4, 3, 2]);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return arrayPairSum([6, 2, 6, 5, 1, 2]);
```

**Expected JSON:**

```json
9
```

**Case 3 — Edge/boundary case**

```js
return arrayPairSum([1, 2]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/array-partition-maximizing-pair-minimums.md)

**Hinglish:** Ascending sort ke positions 0,2,4,... pair min. Adjacent pairing greedy maximum min sum.

### C371

**Compact Count Formatter (1.2K / 3.4M)**

Format count into compact string (`K`, `M`) rounded to 1 decimal. Implement `formatCompact(n)` and export `{ formatCompact }`.

Level: Beginner

**English:** Scale counts at thousand/million thresholds and round to one decimal, otherwise output original number text.

**Sample solution**

```js
function formatCompact(n) {
  if (n >= 1e6) return Number((n / 1e6).toFixed(1)) + 'M';
  if (n >= 1e3) return Number((n / 1e3).toFixed(1)) + 'K';
  return String(n);
}

module.exports = { formatCompact };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return [formatCompact(950), formatCompact(1500), formatCompact(2500000)];
```

**Expected JSON:**

```json
[
  "950",
  "1.5K",
  "2.5M"
]
```

**Case 2 — Handles alternate/edge case**

```js
return formatCompact(0);
```

**Expected JSON:**

```json
"0"
```

**Case 3 — Handles boundary case**

```js
return formatCompact(1000);
```

**Expected JSON:**

```json
"1K"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/compact-count-formatter-1-2k-3-4m.md)

**Hinglish:** 1000 se upar K aur million se upar M unit choose karo. One decimal tak rounded display hai, exact raw count nahi.

### C372

**Baseball Game Score Stack**

Simulate score ops (`+` sum prev two, `D` double prev, `C` invalidate prev, number add). Implement `calPoints(ops)` and export `{ calPoints }`.

Level: Beginner

**English:** Simulate score operations: numeric push, plus last two sum, double last, cancel last; sum stack.

**Sample solution**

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

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return calPoints(['5', '2', 'C', 'D', '+']);
```

**Expected JSON:**

```json
30
```

**Case 2 — Alternate test case**

```js
return calPoints(['5', '-2', '4', 'C', 'D', '9', '+', '+']);
```

**Expected JSON:**

```json
27
```

**Case 3 — Edge/boundary case**

```js
return calPoints(['1']);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/baseball-game-score-stack.md)

**Hinglish:** Baseball record history stack use karo. C pop, D top double, '+' last two add, final valid scores sum.

### C373

**Crawler Log Folder Depth**

Compute minimum steps back to main folder given `../`, `./`, `dir/` ops. Implement `minOperationsFolder(logs)` and export `{ minOperationsFolder }`.

Level: Beginner

**English:** Track folder depth, parent navigation reducing depth but never below root, stay ignored.

**Sample solution**

```js
function minOperationsFolder(logs) {
  let d = 0;
  for (const l of logs) {
    if (l === '../') d = Math.max(0, d - 1);
    else if (l !== './') d++;
  }
  return d;
}

module.exports = { minOperationsFolder };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minOperationsFolder(['d1/', 'd2/', '../', 'd21/', './']);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return minOperationsFolder(['d1/', '../', '../', '../']);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return minOperationsFolder(['a/', 'b/']);
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/crawler-log-folder-depth.md)

**Hinglish:** ../ par depth reduce but zero se neeche nahi, ./ same, child par increase. Root tak required operations current depth hai.

### C374

**Max Score Splitting Binary String**

Split `0`/`1` string into two non-empty halves maximizing zerosLeft + onesRight. Implement `maxScoreSplit(s)` and export `{ maxScoreSplit }`.

Level: Beginner

**English:** For each valid split between characters, maximize left zero count plus right one count.

**Sample solution**

```js
function maxScoreSplit(s) {
  let ones = 0;
  for (const c of s) if (c === '1') ones++;
  let zeros = 0,
    best = 0;
  for (let i = 0; i < s.length - 1; i++) {
    if (s[i] === '0') zeros++;
    else ones--;
    best = Math.max(best, zeros + ones);
  }
  return best;
}

module.exports = { maxScoreSplit };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [maxScoreSplit('011101'), maxScoreSplit('00111')];
```

**Expected JSON:**

```json
[
  5,
  5
]
```

**Case 2 — Alternate test case**

```js
return maxScoreSplit('1111');
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return maxScoreSplit('00');
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/max-score-splitting-binary-string.md)

**Hinglish:** Split both nonempty. Left move par zero count add, right se removed one subtract, best score.

### C375

**Min Flips for Alternating Binary String**

Find min flips to make `0`/`1` string alternate (`0101...` or `1010...`). Implement `minOperationsAlt(s)` and export `{ minOperationsAlt }`.

Level: Beginner

**English:** Compare with alternating 0101 and 1010 patterns and take smaller mismatch count.

**Sample solution**

```js
function minOperationsAlt(s) {
  let f0 = 0;
  for (let i = 0; i < s.length; i++) if (Number(s[i]) !== i % 2) f0++;
  return Math.min(f0, s.length - f0);
}

module.exports = { minOperationsAlt };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  minOperationsAlt('0100'),
  minOperationsAlt('10'),
  minOperationsAlt('1111'),
];
```

**Expected JSON:**

```json
[
  1,
  0,
  2
]
```

**Case 2 — Alternate test case**

```js
return minOperationsAlt('0');
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return minOperationsAlt('00');
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/min-flips-for-alternating-binary-string.md)

**Hinglish:** Binary string ko 0101 aur 1010 patterns se compare karo. Har mismatch ek flip; dono counts ka minimum answer.

### C376

**Count Vowel Strings in Range**

Count strings in `[left..right]` starting and ending with a vowel. Implement `vowelStrings(words, l, r)` and export `{ vowelStrings }`.

Level: Beginner

**English:** Count selected-range words whose first and last letter both belong to lowercase vowel set.

**Sample solution**

```js
function vowelStrings(words, l, r) {
  const v = new Set('aeiou');
  let c = 0;
  for (let i = l; i <= r; i++) {
    const w = words[i];
    if (v.has(w[0]) && v.has(w[w.length - 1])) c++;
  }
  return c;
}

module.exports = { vowelStrings };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return vowelStrings(['are', 'amy', 'u'], 0, 2);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return vowelStrings(['hey', 'aeo', 'mu', 'ooo', 'artro'], 1, 4);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return vowelStrings(['a'], 0, 0);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-vowel-strings-in-range.md)

**Hinglish:** Indices l..r inclusive, w[0] aur last char vowels hon toh count++. Middle letters irrelevant.

### C377

**Implement Array-Backed Min Priority Queue**

Support `push(v)` and `pop()` always removing minimum element cleanly. Implement `createMinPQ()` and export `{ createMinPQ }`.

Level: Intermediate

**English:** Maintain array-backed min heap using bubble-up on push and sift-down on pop.

**Sample solution**

```js
function createMinPQ() {
  const h = [];
  return {
    push(v) {
      h.push(v);
      let i = h.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p] <= h[i]) break;
        [h[p], h[i]] = [h[i], h[p]];
        i = p;
      }
    },
    pop() {
      if (!h.length) return null;
      const top = h[0],
        last = h.pop();
      if (h.length) {
        h[0] = last;
        let i = 0;
        while (true) {
          let l = 2 * i + 1,
            r = 2 * i + 2,
            s = i;
          if (l < h.length && h[l] < h[s]) s = l;
          if (r < h.length && h[r] < h[s]) s = r;
          if (s === i) break;
          [h[i], h[s]] = [h[s], h[i]];
          i = s;
        }
      }
      return top;
    },
    size: () => h.length,
  };
}

module.exports = { createMinPQ };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
const pq = createMinPQ();
[5, 1, 3, 2].forEach((x) => pq.push(x));
return [pq.pop(), pq.pop(), pq.size()];
```

**Expected JSON:**

```json
[
  1,
  2,
  2
]
```

**Case 2 — Handles alternate/edge case**

```js
return createMinPQ().pop();
```

**Expected JSON:**

```json
null
```

**Case 3 — Handles boundary case**

```js
const pq = createMinPQ();
pq.push(9);
return pq.pop();
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-array-backed-min-priority-queue.md)

**Hinglish:** New item end aur parent se swap until heap valid. Pop root minimum, last root par move aur smaller child se sift.

### C378

**Sum of Unique Elements**

Sum integers appearing exactly once in `nums`. Implement `sumOfUnique(nums)` and export `{ sumOfUnique }`.

Level: Beginner

**English:** Count frequencies, then sum values occurring exactly once.

**Sample solution**

```js
function sumOfUnique(nums) {
  const m = new Map();
  for (const x of nums) m.set(x, (m.get(x) || 0) + 1);
  let s = 0;
  for (const [k, v] of m) if (v === 1) s += k;
  return s;
}

module.exports = { sumOfUnique };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [sumOfUnique([1, 2, 3, 2]), sumOfUnique([1, 1, 1, 1])];
```

**Expected JSON:**

```json
[
  4,
  0
]
```

**Case 2 — Alternate test case**

```js
return sumOfUnique([1, 2, 3, 4, 5]);
```

**Expected JSON:**

```json
15
```

**Case 3 — Edge/boundary case**

```js
return sumOfUnique([]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sum-of-unique-elements.md)

**Hinglish:** Frequency Map banao, count===1 wale numbers add; duplicate group total omit.

### C379

**Implement Bounded Call History Ring**

Keep at most latest `cap` entries via `log(item)` and `recent()`. Implement `createHistory(cap)` and export `{ createHistory }`.

Level: Beginner

**English:** Append call records and drop oldest when capacity exceeded; return a copy of recent history.

**Sample solution**

```js
function createHistory(cap) {
  const arr = [];
  return {
    log(x) {
      arr.push(x);
      if (arr.length > cap) arr.shift();
    },
    recent: () => [...arr],
  };
}

module.exports = { createHistory };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
const h = createHistory(2);
h.log('a');
h.log('b');
h.log('c');
return h.recent();
```

**Expected JSON:**

```json
[
  "b",
  "c"
]
```

**Case 2 — Handles alternate/edge case**

```js
return createHistory(3).recent();
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles boundary case**

```js
const h = createHistory(1);
h.log(5);
return h.recent();
```

**Expected JSON:**

```json
[
  5
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/implement-bounded-call-history-ring.md)

**Hinglish:** Bounded history array mein log add, length>cap toh shift. recent() copy, older records discarded.

### C380

**Element Sum Minus Digit Sum**

Return `|sum(elements) - sum(all digits)|`. Implement `differenceOfSum(nums)` and export `{ differenceOfSum }`.

Level: Beginner

**English:** Sum original array values and total of their decimal digits, then return absolute difference.

**Sample solution**

```js
function differenceOfSum(nums) {
  let es = 0,
    ds = 0;
  for (let n of nums) {
    es += n;
    while (n > 0) {
      ds += n % 10;
      n = Math.floor(n / 10);
    }
  }
  return Math.abs(es - ds);
}

module.exports = { differenceOfSum };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return differenceOfSum([1, 15, 6, 3]);
```

**Expected JSON:**

```json
9
```

**Case 2 — Alternate test case**

```js
return differenceOfSum([1, 2, 3, 4]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return differenceOfSum([10]);
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/element-sum-minus-digit-sum.md)

**Hinglish:** Element sum alag; each number ke digits add karke digit sum. Dono difference absolute.

### C381

**Left and Right Sum Differences**

For each index `i`, compute `|leftSum[i] - rightSum[i]|`. Implement `leftRightDifference(nums)` and export `{ leftRightDifference }`.

Level: Beginner

**English:** Maintain prefix total and derive suffix total, storing absolute left/right sum difference per index.

**Sample solution**

```js
function leftRightDifference(nums) {
  const tot = nums.reduce((a, b) => a + b, 0);
  let l = 0;
  return nums.map((x) => {
    const r = tot - l - x;
    const d = Math.abs(l - r);
    l += x;
    return d;
  });
}

module.exports = { leftRightDifference };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return leftRightDifference([10, 4, 8, 3]);
```

**Expected JSON:**

```json
[
  15,
  1,
  11,
  22
]
```

**Case 2 — Alternate test case**

```js
return leftRightDifference([1]);
```

**Expected JSON:**

```json
[
  0
]
```

**Case 3 — Edge/boundary case**

```js
return leftRightDifference([1, 2]);
```

**Expected JSON:**

```json
[
  2,
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/left-and-right-sum-differences.md)

**Hinglish:** Total sum available; right=total-left-current. abs(left-right) output aur left update.

### C382

**Invert Object Mapping Key -> Array of Tags**

Convert `{ u1: ['js','react'], u2: ['js'] }` into `{ js: ['u1','u2'], react: ['u1'] }`. Implement `invertGroups(obj)` and export `{ invertGroups }`.

Level: Intermediate

**English:** For each original key and its tag list, append that key to the tag's output group.

**Sample solution**

```js
function invertGroups(obj) {
  const out = {};
  for (const [k, list] of Object.entries(obj))
    for (const tag of list) (out[tag] ||= []).push(k);
  return out;
}

module.exports = { invertGroups };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return invertGroups({ a: ['x', 'y'], b: ['y'] });
```

**Expected JSON:**

```json
{
  "x": [
    "a"
  ],
  "y": [
    "a",
    "b"
  ]
}
```

**Case 2 — Handles alternate/edge case**

```js
return invertGroups({});
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles boundary case**

```js
return invertGroups({ u: [] });
```

**Expected JSON:**

```json
{}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/invert-object-mapping-key-array-of-tags.md)

**Hinglish:** Reverse mapping: category->tags list ko tag->categories list mein convert. Shared tag multiple keys collect.

### C383

**Buy Two Chocolates Leaving Non-Negative Money**

If two cheapest chocolates cost `<= money`, return leftover money; else return `money`. Implement `buyChoco(prices, money)` and export `{ buyChoco }`.

Level: Beginner

**English:** Find two smallest prices; buy if their sum fits money, otherwise retain all money.

**Sample solution**

```js
function buyChoco(prices, money) {
  let m1 = Infinity,
    m2 = Infinity;
  for (const p of prices) {
    if (p < m1) {
      m2 = m1;
      m1 = p;
    } else if (p < m2) m2 = p;
  }
  return m1 + m2 <= money ? money - m1 - m2 : money;
}

module.exports = { buyChoco };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [buyChoco([1, 2, 2], 3), buyChoco([3, 2, 3], 3)];
```

**Expected JSON:**

```json
[
  0,
  3
]
```

**Case 2 — Alternate test case**

```js
return buyChoco([1, 1], 5);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return buyChoco([5, 5], 2);
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/buy-two-chocolates-leaving-non-negative-money.md)

**Hinglish:** Cheapest two chocolates choose, total<=money toh remaining money-total; warna full amount return.

### C384

**K Weakest Rows in Binary Matrix**

Rank matrix rows by number of 1s ascending, tie-breaking by row index. Implement `kWeakestRows(mat, k)` and export `{ kWeakestRows }`.

Level: Intermediate

**English:** Count soldiers per row and sort row indices by count then original index.

**Sample solution**

```js
function kWeakestRows(mat, k) {
  return mat
    .map((r, i) => [r.reduce((a, b) => a + b, 0), i])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .slice(0, k)
    .map((x) => x[1]);
}

module.exports = { kWeakestRows };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return kWeakestRows(
  [
    [1, 1, 0, 0, 0],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  3
);
```

**Expected JSON:**

```json
[
  2,
  0,
  3
]
```

**Case 2 — Alternate test case**

```js
return kWeakestRows(
  [
    [1, 0],
    [0, 0],
    [1, 0],
  ],
  2
);
```

**Expected JSON:**

```json
[
  1,
  0
]
```

**Case 3 — Edge/boundary case**

```js
return kWeakestRows([[1]], 1);
```

**Expected JSON:**

```json
[
  0
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/k-weakest-rows-in-binary-matrix.md)

**Hinglish:** Rows ki 1s count, weakness ascending and tie smaller row index. First k indices output.

### C385

**Build Numeric Frequency Histogram By Bucket Size**

Count items grouped into bucket floor intervals (`Math.floor(n/size)*size`). Implement `bucketHistogram(nums, size)` and export `{ bucketHistogram }`.

Level: Intermediate

**English:** Map every value to bucket lower bound floor(value/size)*size and increment count.

**Sample solution**

```js
function bucketHistogram(nums, size) {
  const out = {};
  for (const n of nums) {
    const b = Math.floor(n / size) * size;
    out[b] = (out[b] || 0) + 1;
  }
  return out;
}

module.exports = { bucketHistogram };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return bucketHistogram([3, 7, 12, 18, 19, 21], 10);
```

**Expected JSON:**

```json
{
  "0": 2,
  "10": 3,
  "20": 1
}
```

**Case 2 — Handles alternate/edge case**

```js
return bucketHistogram([], 5);
```

**Expected JSON:**

```json
{}
```

**Case 3 — Handles boundary case**

```js
return bucketHistogram([5], 5);
```

**Expected JSON:**

```json
{
  "5": 1
}
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/build-numeric-frequency-histogram-by-bucket-size.md)

**Hinglish:** Bucket boundaries fixed size; negative numbers floor correctly lower range. Every count bucket key mein.

### C386

**Count Negative Numbers in Sorted Matrix**

Count negative numbers in row/col descending sorted matrix. Implement `countNegatives(grid)` and export `{ countNegatives }`.

Level: Beginner

**English:** Scan from upper-right corner of a nonincreasing matrix; a negative cell means all cells below in that column are negative.

**Sample solution**

```js
function countNegatives(grid) {
  let cnt = 0,
    r = 0,
    c = grid[0].length - 1;
  while (r < grid.length && c >= 0) {
    if (grid[r][c] < 0) {
      cnt += grid.length - r;
      c--;
    } else r++;
  }
  return cnt;
}

module.exports = { countNegatives };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return countNegatives([
  [4, 3, 2, -1],
  [3, 2, 1, -1],
  [1, 1, -1, -2],
  [-1, -1, -2, -3],
]);
```

**Expected JSON:**

```json
8
```

**Case 2 — Alternate test case**

```js
return countNegatives([
  [3, 2],
  [1, 0],
]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return countNegatives([[-1]]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-negative-numbers-in-sorted-matrix.md)

**Hinglish:** Top-right se scan. Negative mila toh neeche remaining rows ka count add aur left move; nonnegative par down move.

### C387

**Compute Weighted Average Value**

Compute weighted average `sum(v * w) / sum(w)` rounded to 2 decimals. Implement `weightedAvg(items)` and export `{ weightedAvg }`.

Level: Beginner

**English:** Compute weighted value sum divided by total weight, returning zero for zero total weight and two-decimal rounding.

**Sample solution**

```js
function weightedAvg(items) {
  const tw = items.reduce((s, x) => s + x.w, 0);
  if (!tw) return 0;
  const sum = items.reduce((s, x) => s + x.v * x.w, 0);
  return Number((sum / tw).toFixed(2));
}

module.exports = { weightedAvg };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return weightedAvg([
  { v: 10, w: 1 },
  { v: 20, w: 3 },
]);
```

**Expected JSON:**

```json
17.5
```

**Case 2 — Handles alternate/edge case**

```js
return weightedAvg([]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Handles boundary case**

```js
return weightedAvg([{ v: 5, w: 2 }]);
```

**Expected JSON:**

```json
5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/compute-weighted-average-value.md)

**Hinglish:** Sum(v*w)/sum(w) se weighted measure calculate karo. Total weight zero ho toh zero; otherwise 2 decimal rounding.

### C388

**Check Toeplitz Diagonal Matrix**

Return true if every top-left to bottom-right diagonal holds identical values. Implement `isToeplitzMatrix(m)` and export `{ isToeplitzMatrix }`.

Level: Beginner

**English:** Compare each nonfirst-row/nonfirst-column element to its upper-left diagonal neighbor.

**Sample solution**

```js
function isToeplitzMatrix(m) {
  for (let r = 1; r < m.length; r++)
    for (let c = 1; c < m[0].length; c++)
      if (m[r][c] !== m[r - 1][c - 1]) return false;
  return true;
}

module.exports = { isToeplitzMatrix };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return isToeplitzMatrix([
  [1, 2, 3, 4],
  [5, 1, 2, 3],
  [9, 5, 1, 2],
]);
```

**Expected JSON:**

```json
true
```

**Case 2 — Alternate test case**

```js
return isToeplitzMatrix([
  [1, 2],
  [2, 2],
]);
```

**Expected JSON:**

```json
false
```

**Case 3 — Edge/boundary case**

```js
return isToeplitzMatrix([[1]]);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-toeplitz-diagonal-matrix.md)

**Hinglish:** Toeplitz mein down-right diagonals same value hote hain. m[r][c] !== m[r-1][c-1] toh false.

### C389

**Lucky Numbers in Matrix (Min Row, Max Col)**

Return elements minimum in their row and maximum in their column. Implement `luckyNumbers(m)` and export `{ luckyNumbers }`.

Level: Beginner

**English:** Calculate each row minimum and each column maximum; return values satisfying both in the defined distinct-value domain.

**Sample solution**

```js
function luckyNumbers(m) {
  const rowMins = m.map((r) => Math.min(...r));
  const out = [];
  for (let c = 0; c < m[0].length; c++) {
    let colMax = -Infinity;
    for (let r = 0; r < m.length; r++) colMax = Math.max(colMax, m[r][c]);
    if (rowMins.includes(colMax)) out.push(colMax);
  }
  return out;
}

module.exports = { luckyNumbers };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return luckyNumbers([
  [3, 7, 8],
  [9, 11, 13],
  [15, 16, 17],
]);
```

**Expected JSON:**

```json
[
  15
]
```

**Case 2 — Alternate test case**

```js
return luckyNumbers([
  [1, 10, 4, 2],
  [9, 3, 8, 7],
  [15, 16, 17, 12],
]);
```

**Expected JSON:**

```json
[
  12
]
```

**Case 3 — Edge/boundary case**

```js
return luckyNumbers([[7]]);
```

**Expected JSON:**

```json
[
  7
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/lucky-numbers-in-matrix-min-row-max-col.md)

**Hinglish:** Row mins nikalo aur column maxima check. Dono sets common value lucky number (distinct input assumption).

### C390

**Sliding Window Average Array**

Compute averages of each contiguous `k`-length subarray rounded to 2 decimals. Implement `movingAvg(nums, k)` and export `{ movingAvg }`.

Level: Intermediate

**English:** Maintain rolling sum of last k numbers and report rounded average for each complete window.

**Sample solution**

```js
function movingAvg(nums, k) {
  if (k <= 0 || k > nums.length) return [];
  let win = 0;
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    win += nums[i];
    if (i >= k) win -= nums[i - k];
    if (i >= k - 1) out.push(Number((win / k).toFixed(2)));
  }
  return out;
}

module.exports = { movingAvg };
```

**Contract constraints:**

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Handles standard input**

```js
return movingAvg([1, 3, 2, 6, -1], 3);
```

**Expected JSON:**

```json
[
  2,
  3.67,
  2.33
]
```

**Case 2 — Handles alternate/edge case**

```js
return movingAvg([5], 2);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Handles boundary case**

```js
return movingAvg([4, 8], 2);
```

**Expected JSON:**

```json
[
  6
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sliding-window-average-array.md)

**Hinglish:** Right element add aur index>=k par outgoing subtract; full k window sum/k ko two decimal round.

### C391

**Compute Island Perimeter in Grid**

Compute total perimeter of connected 1 cells in binary matrix. Implement `islandPerimeter(g)` and export `{ islandPerimeter }`.

Level: Beginner

**English:** Count four boundary edges per land cell minus shared interior edges.

**Sample solution**

```js
function islandPerimeter(g) {
  let p = 0;
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++)
      if (g[r][c] === 1) {
        p += 4;
        if (r > 0 && g[r - 1][c]) p -= 2;
        if (c > 0 && g[r][c - 1]) p -= 2;
      }
  return p;
}

module.exports = { islandPerimeter };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return islandPerimeter([
  [0, 1, 0, 0],
  [1, 1, 1, 0],
  [0, 1, 0, 0],
  [1, 1, 0, 0],
]);
```

**Expected JSON:**

```json
16
```

**Case 2 — Alternate test case**

```js
return islandPerimeter([[1]]);
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return islandPerimeter([[1, 0]]);
```

**Expected JSON:**

```json
4
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/compute-island-perimeter-in-grid.md)

**Hinglish:** Har land cell chaar edges deta hai; neighboring land ke shared edges remove karo. Water ya boundary wali sides perimeter mein.

### C392

**Reshape Matrix Dimensions Safely**

Reshape `m` into `r × c` matrix in row-major order if element count matches, else return original. Implement `matrixReshape(m, r, c)` and export `{ matrixReshape }`.

Level: Beginner

**English:** Check total element counts match, then map flattened elements into target row/column dimensions; otherwise return original.

**Sample solution**

```js
function matrixReshape(m, r, c) {
  const flat = m.flat();
  if (flat.length !== r * c) return m;
  const out = [];
  for (let i = 0; i < flat.length; i += c) out.push(flat.slice(i, i + c));
  return out;
}

module.exports = { matrixReshape };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return matrixReshape(
  [
    [1, 2],
    [3, 4],
  ],
  1,
  4
);
```

**Expected JSON:**

```json
[
  [
    1,
    2,
    3,
    4
  ]
]
```

**Case 2 — Alternate test case**

```js
return matrixReshape(
  [
    [1, 2],
    [3, 4],
  ],
  2,
  4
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
    4
  ]
]
```

**Case 3 — Edge/boundary case**

```js
return matrixReshape([[1, 2, 3, 4]], 2, 2);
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
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/reshape-matrix-dimensions-safely.md)

**Hinglish:** Old rows*cols equals required dimensions ho toh flatten and chunk; mismatch original matrix return.

### C393

**Maximum Words Found in Sentences**

Return max number of space-separated words in any single sentence. Implement `mostWordsFound(sentences)` and export `{ mostWordsFound }`.

Level: Beginner

**English:** Split each sentence into words and retain maximum count.

**Sample solution**

```js
function mostWordsFound(sentences) {
  return Math.max(0, ...sentences.map((s) => s.trim().split(/\s+/).length));
}

module.exports = { mostWordsFound };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return mostWordsFound([
  'alice and bob love leetcode',
  'i think so too',
  'this is great thanks very much',
]);
```

**Expected JSON:**

```json
6
```

**Case 2 — Alternate test case**

```js
return mostWordsFound(['please wait', 'continue to fight']);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return mostWordsFound(['one']);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-words-found-in-sentences.md)

**Hinglish:** Har sentence ka word count calculate, largest compare. Input whitespace contract matter karta hai.

### C394

**Goal Parser Interpretation**

Interpret `G`->`G`, `()`->`o`, `(al)`->`al`. Implement `interpretGoal(cmd)` and export `{ interpretGoal }`.

Level: Beginner

**English:** Replace '()' with o and '(al)' with al, leaving G tokens untouched.

**Sample solution**

```js
function interpretGoal(cmd) {
  return cmd.replace(/\(\)/g, 'o').replace(/\(al\)/g, 'al');
}

module.exports = { interpretGoal };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return interpretGoal('G()(al)');
```

**Expected JSON:**

```json
"Goal"
```

**Case 2 — Alternate test case**

```js
return interpretGoal('G()()()()(al)');
```

**Expected JSON:**

```json
"Gooooal"
```

**Case 3 — Edge/boundary case**

```js
return interpretGoal('(al)G(al)()()G');
```

**Expected JSON:**

```json
"alGalooG"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/goal-parser-interpretation.md)

**Hinglish:** Goal command encoded forms fixed replacements se decode: G same, ()->o, (al)->al.

### C395

**Defang IPv4 Address Safely**

Replace every `.` in IPv4 string with `[.]`. Implement `defangIPaddr(ip)` and export `{ defangIPaddr }`.

Level: Beginner

**English:** Replace every dot in IPv4 text with bracketed dot.

**Sample solution**

```js
function defangIPaddr(ip) {
  return ip.split('.').join('[.]');
}

module.exports = { defangIPaddr };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return defangIPaddr('1.1.1.1');
```

**Expected JSON:**

```json
"1[.]1[.]1[.]1"
```

**Case 2 — Alternate test case**

```js
return defangIPaddr('255.100.50.0');
```

**Expected JSON:**

```json
"255[.]100[.]50[.]0"
```

**Case 3 — Edge/boundary case**

```js
return defangIPaddr('0.0.0.0');
```

**Expected JSON:**

```json
"0[.]0[.]0[.]0"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/defang-ipv4-address-safely.md)

**Hinglish:** String '.' ko '[.]' replace; ye defanged display hai, address validity validate nahi.

### C396

**Check All 'a' Appear Before 'b'**

Return true if every `'a'` comes before every `'b'` in string. Implement `checkABeforeB(s)` and export `{ checkABeforeB }`.

Level: Beginner

**English:** For strings consisting only of a and b, reject any adjacent ba transition.

**Sample solution**

```js
function checkABeforeB(s) {
  return !s.includes('ba');
}

module.exports = { checkABeforeB };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [checkABeforeB('aaabbb'), checkABeforeB('abab')];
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
return checkABeforeB('bbb');
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return checkABeforeB('a');
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-all-a-appear-before-b.md)

**Hinglish:** Agar 'ba' substring hai toh b ke baad a aaya, order invalid. Sirf a/b input mein ba absent means all a before b.

### C397

**Count Pairs Whose Sum Less Than Target**

Count `i < j` pairs where `nums[i] + nums[j] < target`. Implement `countPairsLess(nums, target)` and export `{ countPairsLess }`.

Level: Beginner

**English:** Sort a copy, then use two pointers: when smallest plus largest is below target, all intermediate pairs with smallest also qualify.

**Sample solution**

```js
function countPairsLess(nums, target) {
  const s = [...nums].sort((a, b) => a - b);
  let l = 0,
    r = s.length - 1,
    c = 0;
  while (l < r) {
    if (s[l] + s[r] < target) {
      c += r - l;
      l++;
    } else r--;
  }
  return c;
}

module.exports = { countPairsLess };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return countPairsLess([-1, 1, 2, 3, 1], 2);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return countPairsLess([-6, 2, 5, -2, -7, -1, 3], -2);
```

**Expected JSON:**

```json
10
```

**Case 3 — Edge/boundary case**

```js
return countPairsLess([1], 5);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-pairs-whose-sum-less-than-target.md)

**Hinglish:** Sorted endpoints ka sum<target ho toh left ke saath right-left pairs valid, count add aur left++; otherwise right--.

### C398

**Merge Strings Alternately**

Interleave characters from `word1` and `word2`, appending remaining suffix. Implement `mergeAlternately(w1, w2)` and export `{ mergeAlternately }`.

Level: Beginner

**English:** Alternate available characters from both strings and append any remaining tail.

**Sample solution**

```js
function mergeAlternately(w1, w2) {
  let out = '',
    n = Math.max(w1.length, w2.length);
  for (let i = 0; i < n; i++) {
    if (i < w1.length) out += w1[i];
    if (i < w2.length) out += w2[i];
  }
  return out;
}

module.exports = { mergeAlternately };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [mergeAlternately('abc', 'pqr'), mergeAlternately('ab', 'pqrs')];
```

**Expected JSON:**

```json
[
  "apbqcr",
  "apbqrs"
]
```

**Case 2 — Alternate test case**

```js
return mergeAlternately('abcd', 'pq');
```

**Expected JSON:**

```json
"apbqcd"
```

**Case 3 — Edge/boundary case**

```js
return mergeAlternately('', 'x');
```

**Expected JSON:**

```json
"x"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/merge-strings-alternately.md)

**Hinglish:** i se first char, second char push; shorter exhausted hone par longer remainder continue.

### C399

**Reverse Only Vowels of a String**

Reverse only vowels `a,e,i,o,u` (upper or lower) in string. Implement `reverseVowels(s)` and export `{ reverseVowels }`.

Level: Beginner

**English:** Swap vowels at left/right positions while skipping consonants and preserving their indices.

**Sample solution**

```js
function reverseVowels(s) {
  const v = new Set('aeiouAEIOU'),
    a = s.split('');
  let l = 0,
    r = a.length - 1;
  while (l < r) {
    if (!v.has(a[l])) l++;
    else if (!v.has(a[r])) r--;
    else {
      [a[l], a[r]] = [a[r], a[l]];
      l++;
      r--;
    }
  }
  return a.join('');
}

module.exports = { reverseVowels };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [reverseVowels('hello'), reverseVowels('leetcode')];
```

**Expected JSON:**

```json
[
  "holle",
  "leotcede"
]
```

**Case 2 — Alternate test case**

```js
return reverseVowels('aA');
```

**Expected JSON:**

```json
"Aa"
```

**Case 3 — Edge/boundary case**

```js
return reverseVowels('bcdf');
```

**Expected JSON:**

```json
"bcdf"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/reverse-only-vowels-of-a-string.md)

**Hinglish:** Left/right vowel positions find karo aur swap. Non-vowels skip hote hain, so consonants apni positions par remain.

### C400

**Apply Operations to Array (Merge & Shift Zeroes)**

Double adjacent equals (`nums[i]*=2, nums[i+1]=0`) then push zeroes right. Implement `applyArrayOps(nums)` and export `{ applyArrayOps }`.

Level: Beginner

**English:** Merge adjacent equal values by doubling the first and zeroing the second, then move nonzeros forward.

**Sample solution**

```js
function applyArrayOps(nums) {
  const a = [...nums];
  for (let i = 0; i < a.length - 1; i++)
    if (a[i] === a[i + 1] && a[i] !== 0) {
      a[i] *= 2;
      a[i + 1] = 0;
    }
  const non = a.filter(Boolean);
  return [...non, ...new Array(a.length - non.length).fill(0)];
}

module.exports = { applyArrayOps };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return applyArrayOps([1, 2, 2, 1, 1, 0]);
```

**Expected JSON:**

```json
[
  1,
  4,
  2,
  0,
  0,
  0
]
```

**Case 2 — Alternate test case**

```js
return applyArrayOps([0, 1]);
```

**Expected JSON:**

```json
[
  1,
  0
]
```

**Case 3 — Edge/boundary case**

```js
return applyArrayOps([2, 2]);
```

**Expected JSON:**

```json
[
  4,
  0
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/apply-operations-to-array-merge-shift-zeroes.md)

**Hinglish:** Left-to-right equal neighbors par x*=2 and next=0; phir all zeros end mein compact stable nonzero order.
