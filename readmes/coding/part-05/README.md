# Coding solutions · C401–C470

[All questions](../../../README.md#question-index) · [Exercise index](../../../exercises/README.md)

## Questions

- [C401 · Find First Palindromic String in Array](#c401)

- [C402 · Min Difference Between Highest and Lowest of K Scores](#c402)

- [C403 · Contains Duplicate Within Distance K](#c403)

- [C404 · Kth Missing Positive Integer](#c404)

- [C405 · Special Array With X Elements >= X](#c405)

- [C406 · Find Distance Value Between Two Arrays](#c406)

- [C407 · Min Cost Move Chips Same Position](#c407)

- [C408 · Maximum 69 Number Flip One Digit](#c408)

- [C409 · Split Balanced L/R Strings](#c409)

- [C410 · Reconstruct Permutation From I/D Pattern](#c410)

- [C411 · Find Subsequence of Length K With Largest Sum](#c411)

- [C412 · Sort Integers by Number of 1 Bits](#c412)

- [C413 · Relative Sort Array by Reference Order](#c413)

- [C414 · Minimum Absolute Difference Pairs](#c414)

- [C415 · Max Product Difference Between Two Pairs](#c415)

- [C416 · Average Value of Even Numbers Divisible By 3](#c416)

- [C417 · Find Common Characters Across All Words](#c417)

- [C418 · Most Common Non-Banned Word](#c418)

- [C419 · Keyboard Row Single-Row Words](#c419)

- [C420 · Reverse Each Word in Sentence Preserving Order](#c420)

- [C421 · Dominant Index (>= Twice Every Other)](#c421)

- [C422 · Third Distinct Maximum Number](#c422)

- [C423 · Max Consecutive Ones Streak](#c423)

- [C424 · Summary Ranges of Sorted Unique Ints](#c424)

- [C425 · Binary Search Count Target Occurrences](#c425)

- [C426 · Integer Break Maximum Product](#c426)

- [C427 · Check If Two Numbers Have Same Sign](#c427)

- [C428 · Check Strict Mountain Array](#c428)

- [C429 · Equal Row and Column Pairs](#c429)

- [C430 · Decode XORed Array](#c430)

- [C431 · XOR Operation in Arithmetic Array](#c431)

- [C432 · Number of Arithmetic Triplets](#c432)

- [C433 · Numbers Present in At Least Two Arrays](#c433)

- [C434 · Check All Characters Have Equal Frequency](#c434)

- [C435 · Find Box With Maximum Count](#c435)

- [C436 · Find Nearest Valid Point Sharing X or Y](#c436)

- [C437 · Sign of the Product of an Array](#c437)

- [C438 · Average Salary Excluding Min and Max](#c438)

- [C439 · Can Form Arithmetic Progression](#c439)

- [C440 · Sort Matrix Diagonally](#c440)

- [C441 · Maximum Ice Cream Bars With Coins](#c441)

- [C442 · Reduce Array Size to The Half](#c442)

- [C443 · Partition String Into Disjoint Label Chunks](#c443)

- [C444 · Boats to Save People (Weight Limit)](#c444)

- [C445 · Remove K Digits to Minimize Number](#c445)

- [C446 · Score of Balanced Parentheses](#c446)

- [C447 · Minimum Additions to Make Parentheses Valid](#c447)

- [C448 · Check String Valid By Inserting 'abc'](#c448)

- [C449 · String to Integer (myAtoi)](#c449)

- [C450 · Multiply Two Non-Negative Numeric Strings](#c450)

- [C451 · Largest Perimeter Triangle](#c451)

- [C452 · K-Diff Unique Pairs in Array](#c452)

- [C453 · Subarray Sums Divisible by K](#c453)

- [C454 · Max Length Equal 0s and 1s Subarray](#c454)

- [C455 · Find All Anagram Start Indices in String](#c455)

- [C456 · Permutation in String (Sliding Window)](#c456)

- [C457 · Check Straight Line Through Coordinates](#c457)

- [C458 · Longest Mountain Subarray Length](#c458)

- [C459 · Delete Row Maxima and Sum Round Maximums](#c459)

- [C460 · Triangle Minimum Path Sum](#c460)

- [C461 · Unique Paths II With Obstacles](#c461)

- [C462 · Find Nth Ugly Number (Factors 2, 3, 5)](#c462)

- [C463 · Maximal Square of 1s Area in Binary Matrix](#c463)

- [C464 · Longest Palindromic Subsequence Length](#c464)

- [C465 · Letter Combinations of a Phone Number](#c465)

- [C466 · Coin Change II (Number of Combinations)](#c466)

- [C467 · Count Connected Components in Undirected Graph](#c467)

- [C468 · Check If Undirected Graph Is Bipartite](#c468)

- [C469 · Sum All Node Values in Binary Tree](#c469)

- [C470 · Binary Tree Right Side View](#c470)

## Answers

### C401

**Find First Palindromic String in Array**

Return the first string inside `words` that reads identically forwards and backwards. Implement `firstPalindrome(words)` and export `{ firstPalindrome }`.

Level: Beginner

**English:** Scan words in order and return the first that equals its reversed text.

**Sample solution**

```js
function firstPalindrome(words) {
  const isP = (w) => {
    let l = 0,
      r = w.length - 1;
    while (l < r) if (w[l++] !== w[r--]) return false;
    return true;
  };
  return words.find(isP) || '';
}

module.exports = { firstPalindrome };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return firstPalindrome(['abc', 'car', 'ada', 'racecar', 'cool']);
```

**Expected JSON:**

```json
"ada"
```

**Case 2 — Alternate test case**

```js
return firstPalindrome(['def', 'ghi']);
```

**Expected JSON:**

```json
""
```

**Case 3 — Edge/boundary case**

```js
return firstPalindrome(['racecar']);
```

**Expected JSON:**

```json
"racecar"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-first-palindromic-string-in-array.md)

**Hinglish:** Har word palindrome check; pehla matching return. None ho toh empty string.

### C402

**Min Difference Between Highest and Lowest of K Scores**

Pick `k` scores minimizing `max - min` difference. Implement `minimumDifferenceK(nums, k)` and export `{ minimumDifferenceK }`.

Level: Beginner

**English:** Sort scores and minimize s[i+k-1]-s[i] over every k-sized sorted window.

**Sample solution**

```js
function minimumDifferenceK(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  let best = Infinity;
  for (let i = 0; i <= s.length - k; i++)
    best = Math.min(best, s[i + k - 1] - s[i]);
  return best === Infinity ? 0 : best;
}

module.exports = { minimumDifferenceK };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [minimumDifferenceK([90], 1), minimumDifferenceK([9, 4, 1, 7], 2)];
```

**Expected JSON:**

```json
[
  0,
  2
]
```

**Case 2 — Alternate test case**

```js
return minimumDifferenceK([1, 2, 5, 6], 2);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return minimumDifferenceK([1, 10], 2);
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/min-difference-between-highest-and-lowest-of-k-scores.md)

**Hinglish:** Sorted array ke k consecutive scores lo aur highest-lowest gap calculate karo. Sab windows mein minimum difference answer.

### C403

**Contains Duplicate Within Distance K**

Return true if two equal elements have `|i - j| <= k`. Implement `containsNearbyDuplicate(nums, k)` and export `{ containsNearbyDuplicate }`.

Level: Beginner

**English:** Track previous occurrence indices or maintain recent-window membership, accepting repeats within k positions.

**Sample solution**

```js
function containsNearbyDuplicate(nums, k) {
  const m = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (m.has(nums[i]) && i - m.get(nums[i]) <= k) return true;
    m.set(nums[i], i);
  }
  return false;
}

module.exports = { containsNearbyDuplicate };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  containsNearbyDuplicate([1, 2, 3, 1], 3),
  containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2),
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
return containsNearbyDuplicate([1, 0, 1, 1], 1);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return containsNearbyDuplicate([], 1);
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/contains-duplicate-within-distance-k.md)

**Hinglish:** Same value ki last index se current distance <=k toh true; older repeats enough nahi.

### C404

**Kth Missing Positive Integer**

Find the `k`th missing positive integer not present in sorted array. Implement `findKthPositive(arr, k)` and export `{ findKthPositive }`.

Level: Intermediate

**English:** Binary-search using arr[i]-(i+1) as the number of missing integers before that index; return lower bound plus k.

**Sample solution**

```js
function findKthPositive(arr, k) {
  let l = 0,
    r = arr.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (arr[m] - (m + 1) < k) l = m + 1;
    else r = m - 1;
  }
  return l + k;
}

module.exports = { findKthPositive };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [findKthPositive([2, 3, 4, 7, 11], 5), findKthPositive([1, 2, 3, 4], 2)];
```

**Expected JSON:**

```json
[
  9,
  6
]
```

**Case 2 — Alternate test case**

```js
return findKthPositive([5, 6, 7], 2);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return findKthPositive([1], 1);
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/kth-missing-positive-integer.md)

**Hinglish:** Sorted positive array mein index i tak missing count arr[i]-i-1. Binary search pehla missing-count >=k, final l+k answer.

### C405

**Special Array With X Elements >= X**

Return `x` if exactly `x` values in `nums` are `>= x`, else `-1`. Implement `specialArray(nums)` and export `{ specialArray }`.

Level: Beginner

**English:** Sort input and test candidate x from one to length against the number of values at least x.

**Sample solution**

```js
function specialArray(nums) {
  const s = [...nums].sort((a, b) => a - b),
    n = s.length;
  for (let x = 1; x <= n; x++) {
    const idx = s.findIndex((v) => v >= x);
    if (idx !== -1 && n - idx === x) return x;
  }
  return -1;
}

module.exports = { specialArray };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  specialArray([3, 5]),
  specialArray([0, 0]),
  specialArray([0, 4, 3, 0, 4]),
];
```

**Expected JSON:**

```json
[
  2,
  -1,
  3
]
```

**Case 2 — Alternate test case**

```js
return specialArray([1]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return specialArray([]);
```

**Expected JSON:**

```json
-1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/special-array-with-x-elements-x.md)

**Hinglish:** Candidate x ke pehle >=x index dhoondho; n-index exactly x ho toh special. Koi match nahi -1.

### C406

**Find Distance Value Between Two Arrays**

Count elements `x` in `a` where no `y` in `b` satisfies `|x - y| <= d`. Implement `findTheDistanceValue(a, b, d)` and export `{ findTheDistanceValue }`.

Level: Beginner

**English:** For each value in first array, ensure all second-array distances exceed d, then count successes.

**Sample solution**

```js
function findTheDistanceValue(a, b, d) {
  return a.filter((x) => b.every((y) => Math.abs(x - y) > d)).length;
}

module.exports = { findTheDistanceValue };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findTheDistanceValue([4, 5, 8], [10, 9, 1, 8], 2);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return findTheDistanceValue([1, 4, 2, 3], [-4, -3, 6, 10, 20, 30], 3);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return findTheDistanceValue([], [1], 1);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-distance-value-between-two-arrays.md)

**Hinglish:** Every x in A ke liye abs(x-y)>d for all B. Ek close y milte hi x exclude.

### C407

**Min Cost Move Chips Same Position**

Moving +/-2 costs 0, +/-1 costs 1. Find minimum cost to stack all chips. Implement `minCostToMoveChips(pos)` and export `{ minCostToMoveChips }`.

Level: Beginner

**English:** Count odd/even positions and choose smaller group to move at unit cost.

**Sample solution**

```js
function minCostToMoveChips(pos) {
  let odd = 0,
    even = 0;
  for (const p of pos)
    if (p % 2) odd++;
    else even++;
  return Math.min(odd, even);
}

module.exports = { minCostToMoveChips };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [minCostToMoveChips([1, 2, 3]), minCostToMoveChips([2, 2, 2, 3, 3])];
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
return minCostToMoveChips([1, 1000000000]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return minCostToMoveChips([2]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/min-cost-move-chips-same-position.md)

**Hinglish:** Two-unit moves free, parity change 1 cost. All chips one parity par, min(even,odd) cost.

### C408

**Maximum 69 Number Flip One Digit**

Change at most one `6` to `9` to maximize integer. Implement `maximum69Number(n)` and export `{ maximum69Number }`.

Level: Beginner

**English:** Replace first occurrence of digit 6 with 9 to maximize the resulting number.

**Sample solution**

```js
function maximum69Number(n) {
  return Number(String(n).replace('6', '9'));
}

module.exports = { maximum69Number };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [maximum69Number(9669), maximum69Number(9996), maximum69Number(9999)];
```

**Expected JSON:**

```json
[
  9969,
  9999,
  9999
]
```

**Case 2 — Alternate test case**

```js
return maximum69Number(6);
```

**Expected JSON:**

```json
9
```

**Case 3 — Edge/boundary case**

```js
return maximum69Number(9);
```

**Expected JSON:**

```json
9
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-69-number-flip-one-digit.md)

**Hinglish:** Most significant 6 ko 9 karne se largest increase milta hai; none ho toh same number.

### C409

**Split Balanced L/R Strings**

Maximize balanced substrings containing equal `L` and `R` counts. Implement `balancedStringSplit(s)` and export `{ balancedStringSplit }`.

Level: Beginner

**English:** Track L/R balance, increment split count whenever it resets to zero.

**Sample solution**

```js
function balancedStringSplit(s) {
  let bal = 0,
    cnt = 0;
  for (const c of s) {
    bal += c === 'L' ? 1 : -1;
    if (bal === 0) cnt++;
  }
  return cnt;
}

module.exports = { balancedStringSplit };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [balancedStringSplit('RLRRLLRLRL'), balancedStringSplit('RLRRRLLRLL')];
```

**Expected JSON:**

```json
[
  4,
  2
]
```

**Case 2 — Alternate test case**

```js
return balancedStringSplit('LLLLRRRR');
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return balancedStringSplit('');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/split-balanced-l-r-strings.md)

**Hinglish:** L +1 R -1 (or opposite) balance. Zero par complete balanced substring, split immediately maximum count.

### C410

**Reconstruct Permutation From I/D Pattern**

Given `I` (increase) and `D` (decrease) pattern of length `n`, return valid `0..n` permutation. Implement `diStringMatch(s)` and export `{ diStringMatch }`.

Level: Intermediate

**English:** Consume smallest available value for I and largest for D; append the remaining number.

**Sample solution**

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

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return diStringMatch('IDID');
```

**Expected JSON:**

```json
[
  0,
  4,
  1,
  3,
  2
]
```

**Case 2 — Alternate test case**

```js
return diStringMatch('III');
```

**Expected JSON:**

```json
[
  0,
  1,
  2,
  3
]
```

**Case 3 — Edge/boundary case**

```js
return diStringMatch('DDI');
```

**Expected JSON:**

```json
[
  3,
  2,
  0,
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/reconstruct-permutation-from-i-d-pattern.md)

**Hinglish:** Low=0, high=s.length. 'I' par low++, 'D' par high--. End final unused value append.

### C411

**Find Subsequence of Length K With Largest Sum**

Pick `k` elements preserving original order maximizing total sum. Implement `maxSubsequenceK(nums, k)` and export `{ maxSubsequenceK }`.

Level: Beginner

**English:** Select k largest indexed values, then sort selected indices to restore original subsequence order.

**Sample solution**

```js
function maxSubsequenceK(nums, k) {
  return nums
    .map((v, i) => [v, i])
    .sort((a, b) => b[0] - a[0])
    .slice(0, k)
    .sort((a, b) => a[1] - b[1])
    .map((x) => x[0]);
}

module.exports = { maxSubsequenceK };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [maxSubsequenceK([2, 1, 3, 3], 2), maxSubsequenceK([-1, -2, 3, 4], 3)];
```

**Expected JSON:**

```json
[
  [
    3,
    3
  ],
  [
    -1,
    3,
    4
  ]
]
```

**Case 2 — Alternate test case**

```js
return maxSubsequenceK([3, 4, 3, 3], 2);
```

**Expected JSON:**

```json
[
  3,
  4
]
```

**Case 3 — Edge/boundary case**

```js
return maxSubsequenceK([5], 1);
```

**Expected JSON:**

```json
[
  5
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-subsequence-of-length-k-with-largest-sum.md)

**Hinglish:** Value sort descending se top k choose, indices sort ascending. Subsequence order preserved, sum maximum.

### C412

**Sort Integers by Number of 1 Bits**

Sort array ascending by popcount (`1` bits), breaking ties numerically. Implement `sortByBits(arr)` and export `{ sortByBits }`.

Level: Beginner

**English:** Count each integer's set bits and sort by count, breaking ties numerically.

**Sample solution**

```js
function sortByBits(arr) {
  const bits = (n) => {
    let c = 0;
    while (n) {
      c += n & 1;
      n >>>= 1;
    }
    return c;
  };
  return [...arr].sort((a, b) => bits(a) - bits(b) || a - b);
}

module.exports = { sortByBits };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return sortByBits([0, 1, 2, 3, 4, 5, 6, 7, 8]);
```

**Expected JSON:**

```json
[
  0,
  1,
  2,
  4,
  8,
  3,
  5,
  6,
  7
]
```

**Case 2 — Alternate test case**

```js
return sortByBits([1024, 512, 256, 128]);
```

**Expected JSON:**

```json
[
  128,
  256,
  512,
  1024
]
```

**Case 3 — Edge/boundary case**

```js
return sortByBits([]);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sort-integers-by-number-of-1-bits.md)

**Hinglish:** Popcount primary comparator, equal count par numeric ascending. Nonnegative integer bit domain.

### C413

**Relative Sort Array by Reference Order**

Sort `arr1` matching relative order in `arr2`; append remaining elements ascending. Implement `relativeSortArray(a1, a2)` and export `{ relativeSortArray }`.

Level: Beginner

**English:** Use reference ordering for specified values and numeric ascending order for all remaining values.

**Sample solution**

```js
function relativeSortArray(a1, a2) {
  const rank = new Map(a2.map((v, i) => [v, i]));
  return [...a1].sort((a, b) => {
    const ra = rank.has(a) ? rank.get(a) : Infinity,
      rb = rank.has(b) ? rank.get(b) : Infinity;
    return ra !== rb ? ra - rb : a - b;
  });
}

module.exports = { relativeSortArray };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return relativeSortArray([2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19], [2, 1, 4, 3, 9, 6]);
```

**Expected JSON:**

```json
[
  2,
  2,
  2,
  1,
  4,
  3,
  3,
  9,
  6,
  7,
  19
]
```

**Case 2 — Alternate test case**

```js
return relativeSortArray([28, 6, 22, 8, 44, 17], [22, 28, 8, 6]);
```

**Expected JSON:**

```json
[
  22,
  28,
  8,
  6,
  17,
  44
]
```

**Case 3 — Edge/boundary case**

```js
return relativeSortArray([], []);
```

**Expected JSON:**

```json
[]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/relative-sort-array-by-reference-order.md)

**Hinglish:** Second array rank Map; first array values known ranks par sort. Unlisted elements ascending last.

### C414

**Minimum Absolute Difference Pairs**

Find all sorted pairs `[a, b]` sharing the minimum absolute difference. Implement `minimumAbsDifference(arr)` and export `{ minimumAbsDifference }`.

Level: Beginner

**English:** Sort values, find minimum adjacent gap and return all adjacent pairs attaining it.

**Sample solution**

```js
function minimumAbsDifference(arr) {
  const s = [...arr].sort((a, b) => a - b);
  let min = Infinity,
    out = [];
  for (let i = 1; i < s.length; i++) {
    const d = s[i] - s[i - 1];
    if (d < min) {
      min = d;
      out = [[s[i - 1], s[i]]];
    } else if (d === min) out.push([s[i - 1], s[i]]);
  }
  return out;
}

module.exports = { minimumAbsDifference };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minimumAbsDifference([4, 2, 1, 3]);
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
    3
  ],
  [
    3,
    4
  ]
]
```

**Case 2 — Alternate test case**

```js
return minimumAbsDifference([1, 3, 6, 10, 15]);
```

**Expected JSON:**

```json
[
  [
    1,
    3
  ]
]
```

**Case 3 — Edge/boundary case**

```js
return minimumAbsDifference([3, 8, -10, 23, 19, -4, -14, 27]);
```

**Expected JSON:**

```json
[
  [
    -14,
    -10
  ],
  [
    19,
    23
  ],
  [
    23,
    27
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-absolute-difference-pairs.md)

**Hinglish:** Sorted nearest difference adjacent hi mil sakti hai. Gap min update aur equal gap pairs collect.

### C415

**Max Product Difference Between Two Pairs**

Maximize `(a*b) - (c*d)` selecting 4 distinct indices from `nums`. Implement `maxProductDifference(nums)` and export `{ maxProductDifference }`.

Level: Beginner

**English:** Sort and compare product of largest pair with product of smallest pair.

**Sample solution**

```js
function maxProductDifference(nums) {
  const s = [...nums].sort((a, b) => a - b),
    n = s.length;
  return s[n - 1] * s[n - 2] - s[0] * s[1];
}

module.exports = { maxProductDifference };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxProductDifference([5, 6, 2, 7, 4]);
```

**Expected JSON:**

```json
34
```

**Case 2 — Alternate test case**

```js
return maxProductDifference([4, 2, 5, 9, 7, 4, 8]);
```

**Expected JSON:**

```json
64
```

**Case 3 — Edge/boundary case**

```js
return maxProductDifference([1, 2, 3, 4]);
```

**Expected JSON:**

```json
10
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/max-product-difference-between-two-pairs.md)

**Hinglish:** Ascending array first two ka product aur last two largest product, difference max. Positive input domain.

### C416

**Average Value of Even Numbers Divisible By 3**

Return `Math.floor` average of numbers divisible by 6 (even and divisible by 3), else 0. Implement `averageEvenDiv3(nums)` and export `{ averageEvenDiv3 }`.

Level: Beginner

**English:** Filter numbers divisible by both two and three, then compute integer average per contract.

**Sample solution**

```js
function averageEvenDiv3(nums) {
  const f = nums.filter((x) => x % 6 === 0);
  return f.length ? Math.floor(f.reduce((a, b) => a + b, 0) / f.length) : 0;
}

module.exports = { averageEvenDiv3 };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  averageEvenDiv3([1, 3, 6, 10, 12, 15]),
  averageEvenDiv3([1, 2, 4, 7, 10]),
];
```

**Expected JSON:**

```json
[
  9,
  0
]
```

**Case 2 — Alternate test case**

```js
return averageEvenDiv3([6, 12, 18]);
```

**Expected JSON:**

```json
12
```

**Case 3 — Edge/boundary case**

```js
return averageEvenDiv3([]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/average-value-of-even-numbers-divisible-by-3.md)

**Hinglish:** n%6===0 condition. Count aur sum se floor average; no valid element zero.

### C417

**Find Common Characters Across All Words**

Return array of characters appearing in every word including duplicates. Implement `commonChars(words)` and export `{ commonChars }`.

Level: Beginner

**English:** Build frequency counts for each word and retain minimum frequency of each character across all words.

**Sample solution**

```js
function commonChars(words) {
  let base = [...words[0]];
  for (let i = 1; i < words.length; i++) {
    const pool = [...words[i]],
      next = [];
    for (const ch of base) {
      const idx = pool.indexOf(ch);
      if (idx !== -1) {
        next.push(ch);
        pool.splice(idx, 1);
      }
    }
    base = next;
  }
  return base;
}

module.exports = { commonChars };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return commonChars(['bella', 'label', 'roller']);
```

**Expected JSON:**

```json
[
  "e",
  "l",
  "l"
]
```

**Case 2 — Alternate test case**

```js
return commonChars(['cool', 'lock', 'cook']);
```

**Expected JSON:**

```json
[
  "c",
  "o"
]
```

**Case 3 — Edge/boundary case**

```js
return commonChars(['a']);
```

**Expected JSON:**

```json
[
  "a"
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-common-characters-across-all-words.md)

**Hinglish:** Har letter ka min count all words mein common occurrences decide. min times char append.

### C418

**Most Common Non-Banned Word**

Find most frequent lowercase word in paragraph not present in `banned`. Implement `mostCommonWord(p, banned)` and export `{ mostCommonWord }`.

Level: Beginner

**English:** Tokenize and normalize paragraph, exclude banned words and choose most frequent allowed word.

**Sample solution**

```js
function mostCommonWord(p, banned) {
  const ban = new Set(banned.map((w) => w.toLowerCase())),
    m = new Map();
  let best = '',
    max = 0;
  for (const w of p.toLowerCase().match(/[a-z]+/g) || []) {
    if (!ban.has(w)) {
      const c = (m.get(w) || 0) + 1;
      m.set(w, c);
      if (c > max) {
        max = c;
        best = w;
      }
    }
  }
  return best;
}

module.exports = { mostCommonWord };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return mostCommonWord('Bob hit a ball, the hit BALL flew far after it was hit.', [
  'hit',
]);
```

**Expected JSON:**

```json
"ball"
```

**Case 2 — Alternate test case**

```js
return mostCommonWord('a.', []);
```

**Expected JSON:**

```json
"a"
```

**Case 3 — Edge/boundary case**

```js
return mostCommonWord('Hi hi bye', ['hi']);
```

**Expected JSON:**

```json
"bye"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/most-common-non-banned-word.md)

**Hinglish:** Paragraph lowercase aur word tokens extract karo. Banned Set mein words skip, remaining frequencies ka maximum choose.

### C419

**Keyboard Row Single-Row Words**

Return words typeable using letters of only one American keyboard row. Implement `findWordsRow(words)` and export `{ findWordsRow }`.

Level: Beginner

**English:** Check each normalized word against keyboard row membership and include only single-row words.

**Sample solution**

```js
function findWordsRow(words) {
  const rows = [new Set('qwertyuiop'), new Set('asdfghjkl'), new Set('zxcvbnm')];
  return words.filter((w) => {
    const ls = [...w.toLowerCase()];
    return rows.some((r) => ls.every((c) => r.has(c)));
  });
}

module.exports = { findWordsRow };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findWordsRow(['Hello', 'Alaska', 'Dad', 'Peace']);
```

**Expected JSON:**

```json
[
  "Alaska",
  "Dad"
]
```

**Case 2 — Alternate test case**

```js
return findWordsRow(['omk']);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return findWordsRow(['adsdf', 'sfd']);
```

**Expected JSON:**

```json
[
  "adsdf",
  "sfd"
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/keyboard-row-single-row-words.md)

**Hinglish:** QWERTY rows Sets; word ke saare lowercase letters same row mein hon toh original word retain.

### C420

**Reverse Each Word in Sentence Preserving Order**

Reverse characters inside every individual word keeping word order. Implement `reverseWordsChars(s)` and export `{ reverseWordsChars }`.

Level: Beginner

**English:** Reverse characters within each word and keep the original word sequence.

**Sample solution**

```js
function reverseWordsChars(s) {
  return s
    .split(' ')
    .map((w) => w.split('').reverse().join(''))
    .join(' ');
}

module.exports = { reverseWordsChars };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return reverseWordsChars("Let's take MohitDecodes");
```

**Expected JSON:**

```json
"s'teL ekat sedoceDtihoM"
```

**Case 2 — Alternate test case**

```js
return reverseWordsChars('Mr Ding');
```

**Expected JSON:**

```json
"rM gniD"
```

**Case 3 — Edge/boundary case**

```js
return reverseWordsChars('a');
```

**Expected JSON:**

```json
"a"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/reverse-each-word-in-sentence-preserving-order.md)

**Hinglish:** Sentence words order unchanged; har word split/reverse/join, phir words join as specified.

### C421

**Dominant Index (>= Twice Every Other)**

Return index of largest integer if it is `>= 2 * every other`, else `-1`. Implement `dominantIndex(nums)` and export `{ dominantIndex }`.

Level: Beginner

**English:** Identify maximum and check whether it is at least twice every other element; return its index or -1.

**Sample solution**

```js
function dominantIndex(nums) {
  let max = -Infinity,
    idx = -1,
    sec = -Infinity;
  nums.forEach((n, i) => {
    if (n > max) {
      sec = max;
      max = n;
      idx = i;
    } else if (n > sec) sec = n;
  });
  return max >= 2 * sec ? idx : -1;
}

module.exports = { dominantIndex };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [dominantIndex([3, 6, 1, 0]), dominantIndex([1, 2, 3, 4])];
```

**Expected JSON:**

```json
[
  1,
  -1
]
```

**Case 2 — Alternate test case**

```js
return dominantIndex([1]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return dominantIndex([0, 0, 0, 1]);
```

**Expected JSON:**

```json
3
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/dominant-index-twice-every-other.md)

**Hinglish:** Largest value ka index track, other values 2*x se compare. Condition break toh -1, otherwise index.

### C422

**Third Distinct Maximum Number**

Return 3rd distinct max if present, otherwise return overall max. Implement `thirdMax(nums)` and export `{ thirdMax }`.

Level: Beginner

**English:** Deduplicate and sort values descending; return third rank if present, otherwise maximum.

**Sample solution**

```js
function thirdMax(nums) {
  const u = [...new Set(nums)].sort((a, b) => b - a);
  return u.length >= 3 ? u[2] : u[0];
}

module.exports = { thirdMax };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [thirdMax([3, 2, 1]), thirdMax([1, 2]), thirdMax([2, 2, 3, 1])];
```

**Expected JSON:**

```json
[
  1,
  2,
  1
]
```

**Case 2 — Alternate test case**

```js
return thirdMax([5]);
```

**Expected JSON:**

```json
5
```

**Case 3 — Edge/boundary case**

```js
return thirdMax([1, 1, 2]);
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/third-distinct-maximum-number.md)

**Hinglish:** Distinct values Set banakar descending sort. 3 unique hon toh index 2, nahi toh index 0.

### C423

**Max Consecutive Ones Streak**

Return longest contiguous run of `1`s in binary array. Implement `findMaxConsecutiveOnes(nums)` and export `{ findMaxConsecutiveOnes }`.

Level: Beginner

**English:** Count current consecutive ones, reset on zero and retain maximum streak.

**Sample solution**

```js
function findMaxConsecutiveOnes(nums) {
  let c = 0,
    best = 0;
  for (const n of nums) {
    c = n === 1 ? c + 1 : 0;
    best = Math.max(best, c);
  }
  return best;
}

module.exports = { findMaxConsecutiveOnes };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1]);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return findMaxConsecutiveOnes([0, 0]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return findMaxConsecutiveOnes([1]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/max-consecutive-ones-streak.md)

**Hinglish:** 1 par running count++, non-one par reset, largest count returned.

### C424

**Summary Ranges of Sorted Unique Ints**

Format consecutive integer runs as `['a->b', 'c']`. Implement `summaryRanges(nums)` and export `{ summaryRanges }`.

Level: Intermediate

**English:** Group runs of adjacent integers and express singleton or start-to-end strings.

**Sample solution**

```js
function summaryRanges(nums) {
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    const start = nums[i];
    while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) i++;
    out.push(start === nums[i] ? String(start) : start + '->' + nums[i]);
  }
  return out;
}

module.exports = { summaryRanges };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return summaryRanges([0, 1, 2, 4, 5, 7]);
```

**Expected JSON:**

```json
[
  "0->2",
  "4->5",
  "7"
]
```

**Case 2 — Alternate test case**

```js
return summaryRanges([]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return summaryRanges([0, 2, 3, 4, 6, 8, 9]);
```

**Expected JSON:**

```json
[
  "0",
  "2->4",
  "6",
  "8->9"
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/summary-ranges-of-sorted-unique-ints.md)

**Hinglish:** Sorted unique ints mein current previous+1 ho toh range continue. Gap par range format 'a->b' ya single number.

### C425

**Binary Search Count Target Occurrences**

Count total occurrences of `target` in sorted array in O(log n). Implement `countOccurrencesSorted(nums, target)` and export `{ countOccurrencesSorted }`.

Level: Beginner

**English:** Perform first and last binary searches for equal target, then calculate last-first+1.

**Sample solution**

```js
function countOccurrencesSorted(nums, target) {
  const b = (f) => {
    let l = 0,
      r = nums.length - 1,
      ans = -1;
    while (l <= r) {
      const m = (l + r) >> 1;
      if (nums[m] === target) {
        ans = m;
        if (f) r = m - 1;
        else l = m + 1;
      } else if (nums[m] < target) l = m + 1;
      else r = m - 1;
    }
    return ans;
  };
  const first = b(true);
  return first === -1 ? 0 : b(false) - first + 1;
}

module.exports = { countOccurrencesSorted };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return countOccurrencesSorted([1, 2, 2, 2, 3, 4], 2);
```

**Expected JSON:**

```json
3
```

**Case 2 — Alternate test case**

```js
return countOccurrencesSorted([1, 2, 3], 9);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return countOccurrencesSorted([], 1);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/binary-search-count-target-occurrences.md)

**Hinglish:** First occurrence left search, last right search; both boundaries se count. Absent target zero.

### C426

**Integer Break Maximum Product**

Split positive integer `n >= 2` into `k >= 2` positive integers maximizing product. Implement `integerBreak(n)` and export `{ integerBreak }`.

Level: Intermediate

**English:** For n>3 repeatedly extract factor 3 until the remainder is 2, 3 or 4, then multiply; handle small n by n-1.

**Sample solution**

```js
function integerBreak(n) {
  if (n <= 3) return n - 1;
  let p = 1;
  while (n > 4) {
    p *= 3;
    n -= 3;
  }
  return p * n;
}

module.exports = { integerBreak };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [integerBreak(2), integerBreak(10)];
```

**Expected JSON:**

```json
[
  1,
  36
]
```

**Case 2 — Alternate test case**

```js
return integerBreak(4);
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return integerBreak(8);
```

**Expected JSON:**

```json
18
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/integer-break-maximum-product.md)

**Hinglish:** Maximum product ke liye 3s prefer karo, remainder 4 ko 2+2 ke product jaisa rakho. n<=3 par n-1.

### C427

**Check If Two Numbers Have Same Sign**

Return true if non-zero integers `a` and `b` share the same sign using bitwise XOR. Implement `sameSign(a, b)` and export `{ sameSign }`.

Level: Beginner

**English:** Use signed 32-bit XOR sign bit under the exercise's integer domain.

**Sample solution**

```js
function sameSign(a, b) {
  return (a ^ b) >= 0;
}

module.exports = { sameSign };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [sameSign(5, 10), sameSign(-3, -9), sameSign(-3, 9)];
```

**Expected JSON:**

```json
[
  true,
  true,
  false
]
```

**Case 2 — Alternate test case**

```js
return sameSign(1, 1);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return sameSign(-1, 1);
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-if-two-numbers-have-same-sign.md)

**Hinglish:** a XOR b nonnegative means sign bits same. Ye 32-bit signed convention hai, arbitrary large Numbers/fraction sign test nahi.

### C428

**Check Strict Mountain Array**

Return true if array strictly rises then strictly falls with peak not at ends. Implement `validMountainArray(a)` and export `{ validMountainArray }`.

Level: Beginner

**English:** Require a strictly ascending prefix followed by strictly descending suffix with an interior peak.

**Sample solution**

```js
function validMountainArray(a) {
  const n = a.length;
  if (n < 3) return false;
  let i = 0;
  while (i + 1 < n && a[i] < a[i + 1]) i++;
  if (i === 0 || i === n - 1) return false;
  while (i + 1 < n && a[i] > a[i + 1]) i++;
  return i === n - 1;
}

module.exports = { validMountainArray };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  validMountainArray([0, 3, 2, 1]),
  validMountainArray([3, 5, 5]),
  validMountainArray([2, 1]),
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

**Case 2 — Alternate test case**

```js
return validMountainArray([0, 2, 3, 4, 5, 2, 1, 0]);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return validMountainArray([1, 2, 3]);
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-strict-mountain-array.md)

**Hinglish:** Pehle increase until peak; peak endpoints valid nahi. Phir strict decrease to end. Plateau fail.

### C429

**Equal Row and Column Pairs**

Count `(r, c)` pairs where row `r` equals column `c` identically. Implement `equalPairs(g)` and export `{ equalPairs }`.

Level: Intermediate

**English:** Represent each row and column as an ordered sequence and count equal row-column pairs.

**Sample solution**

```js
function equalPairs(g) {
  const n = g.length,
    rm = new Map();
  for (const r of g) {
    const k = r.join(',');
    rm.set(k, (rm.get(k) || 0) + 1);
  }
  let ans = 0;
  for (let c = 0; c < n; c++) {
    const col = [];
    for (let r = 0; r < n; r++) col.push(g[r][c]);
    ans += rm.get(col.join(',')) || 0;
  }
  return ans;
}

module.exports = { equalPairs };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return equalPairs([
  [3, 2, 1],
  [1, 7, 6],
  [2, 7, 7],
]);
```

**Expected JSON:**

```json
1
```

**Case 2 — Alternate test case**

```js
return equalPairs([
  [3, 1, 2, 2],
  [1, 4, 4, 5],
  [2, 4, 2, 2],
  [2, 4, 2, 2],
]);
```

**Expected JSON:**

```json
3
```

**Case 3 — Edge/boundary case**

```js
return equalPairs([[5]]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/equal-row-and-column-pairs.md)

**Hinglish:** Rows sequence keys count karo, har column sequence matching row frequency add. Order equality required.

### C430

**Decode XORed Array**

Given `encoded[i] = arr[i] ^ arr[i+1]` and `first`, reconstruct `arr`. Implement `decodeXor(enc, first)` and export `{ decodeXor }`.

Level: Beginner

**English:** Recover original sequence by XORing previous recovered value with next encoded element.

**Sample solution**

```js
function decodeXor(enc, first) {
  const res = [first];
  for (const x of enc) res.push(res[res.length - 1] ^ x);
  return res;
}

module.exports = { decodeXor };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return decodeXor([1, 2, 3], 1);
```

**Expected JSON:**

```json
[
  1,
  0,
  2,
  1
]
```

**Case 2 — Alternate test case**

```js
return decodeXor([6, 2, 7, 3], 4);
```

**Expected JSON:**

```json
[
  4,
  2,
  0,
  7,
  4
]
```

**Case 3 — Edge/boundary case**

```js
return decodeXor([], 5);
```

**Expected JSON:**

```json
[
  5
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/decode-xored-array.md)

**Hinglish:** Given first value se next=previous XOR encoded[i] nikaalo. XOR inverse property ke through full original array rebuild.

### C431

**XOR Operation in Arithmetic Array**

Compute XOR of `start + 2*i` for `0 <= i < n`. Implement `xorOperation(n, start)` and export `{ xorOperation }`.

Level: Beginner

**English:** Apply XOR across n values generated by start+2*i.

**Sample solution**

```js
function xorOperation(n, start) {
  let ans = 0;
  for (let i = 0; i < n; i++) ans ^= start + 2 * i;
  return ans;
}

module.exports = { xorOperation };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [xorOperation(5, 0), xorOperation(4, 3)];
```

**Expected JSON:**

```json
[
  8,
  8
]
```

**Case 2 — Alternate test case**

```js
return xorOperation(1, 7);
```

**Expected JSON:**

```json
7
```

**Case 3 — Edge/boundary case**

```js
return xorOperation(10, 5);
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/xor-operation-in-arithmetic-array.md)

**Hinglish:** Sequence arithmetic formula se each value, running XOR acc starting zero. n items process.

### C432

**Number of Arithmetic Triplets**

Count triplets in strictly increasing array with constant `diff`. Implement `arithmeticTriplets(nums, diff)` and export `{ arithmeticTriplets }`.

Level: Beginner

**English:** Find distinct increasing sequence values x, x+diff, x+2*diff using membership checks.

**Sample solution**

```js
function arithmeticTriplets(nums, diff) {
  const s = new Set(nums);
  return nums.filter((x) => s.has(x + diff) && s.has(x + 2 * diff)).length;
}

module.exports = { arithmeticTriplets };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return arithmeticTriplets([0, 1, 4, 6, 7, 10], 3);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return arithmeticTriplets([4, 5, 6, 7, 8, 9], 2);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return arithmeticTriplets([1, 2], 1);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/number-of-arithmetic-triplets.md)

**Hinglish:** Set mein x plus diff aur double diff present ho toh valid arithmetic triplet count.

### C433

**Numbers Present in At Least Two Arrays**

Return distinct values present in at least 2 of the 3 arrays. Implement `twoOutOfThree(a, b, c)` and export `{ twoOutOfThree }`.

Level: Beginner

**English:** Deduplicate each input, count array membership per value, and keep numbers present in at least two arrays.

**Sample solution**

```js
function twoOutOfThree(a, b, c) {
  const s1 = new Set(a),
    s2 = new Set(b),
    s3 = new Set(c),
    all = new Set([...s1, ...s2, ...s3]);
  return [...all].filter((x) => s1.has(x) + s2.has(x) + s3.has(x) >= 2);
}

module.exports = { twoOutOfThree };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return twoOutOfThree([1, 1, 3, 2], [2, 3], [3]).sort((x, y) => x - y);
```

**Expected JSON:**

```json
[
  2,
  3
]
```

**Case 2 — Alternate test case**

```js
return twoOutOfThree([1, 2], [3, 4], [5, 6]);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return twoOutOfThree([1], [1], [2]);
```

**Expected JSON:**

```json
[
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/numbers-present-in-at-least-two-arrays.md)

**Hinglish:** Har array ke within duplicates ignore; cross-array membership count>=2 value output.

### C434

**Check All Characters Have Equal Frequency**

Return true if every occurring character appears the exact same number of times. Implement `areOccurrencesEqual(s)` and export `{ areOccurrencesEqual }`.

Level: Beginner

**English:** Count character occurrences and verify all nonzero frequency values are equal.

**Sample solution**

```js
function areOccurrencesEqual(s) {
  const m = new Map();
  for (const c of s) m.set(c, (m.get(c) || 0) + 1);
  return new Set(m.values()).size <= 1;
}

module.exports = { areOccurrencesEqual };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [areOccurrencesEqual('abacbc'), areOccurrencesEqual('aaabb')];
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
return areOccurrencesEqual('a');
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return areOccurrencesEqual('');
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-all-characters-have-equal-frequency.md)

**Hinglish:** Map counts values compare against first frequency. Different count ho toh false, otherwise equal-frequency condition.

### C435

**Find Box With Maximum Count**

Ball `i` (`low..high`) goes to box `digitSum(i)`. Return max balls in any box. Implement `countBalls(low, high)` and export `{ countBalls }`.

Level: Beginner

**English:** Compute digit sum for each number in inclusive interval, group balls by that sum and track maximum bucket size.

**Sample solution**

```js
function countBalls(low, high) {
  const m = new Map();
  let best = 0;
  for (let i = low; i <= high; i++) {
    let x = i,
      s = 0;
    while (x) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    const c = (m.get(s) || 0) + 1;
    m.set(s, c);
    best = Math.max(best, c);
  }
  return best;
}

module.exports = { countBalls };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [countBalls(1, 10), countBalls(5, 15)];
```

**Expected JSON:**

```json
[
  2,
  2
]
```

**Case 2 — Alternate test case**

```js
return countBalls(19, 28);
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return countBalls(5, 5);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-box-with-maximum-count.md)

**Hinglish:** Low..high each integer digits sum box ID. Frequency per box++ aur highest count track.

### C436

**Find Nearest Valid Point Sharing X or Y**

Among points sharing `x` or `y`, return index with smallest Manhattan distance, else `-1`. Implement `nearestValidPoint(x, y, pts)` and export `{ nearestValidPoint }`.

Level: Beginner

**English:** For each point sharing x or y with target, minimize Manhattan distance, preserving earliest tie index.

**Sample solution**

```js
function nearestValidPoint(x, y, pts) {
  let best = Infinity,
    idx = -1;
  pts.forEach(([px, py], i) => {
    if (px === x || py === y) {
      const d = Math.abs(px - x) + Math.abs(py - y);
      if (d < best) {
        best = d;
        idx = i;
      }
    }
  });
  return idx;
}

module.exports = { nearestValidPoint };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return nearestValidPoint(3, 4, [
  [1, 2],
  [3, 1],
  [2, 4],
  [2, 3],
  [4, 4],
]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return nearestValidPoint(3, 4, [[3, 4]]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return nearestValidPoint(3, 4, [[2, 3]]);
```

**Expected JSON:**

```json
-1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-nearest-valid-point-sharing-x-or-y.md)

**Hinglish:** Same x ya same y wale point valid hain; Manhattan distance compare karo. Smallest distance ka pehla index, none par -1.

### C437

**Sign of the Product of an Array**

Return `1`, `-1`, or `0` for product sign without overflowing. Implement `arraySign(nums)` and export `{ arraySign }`.

Level: Beginner

**English:** Track sign through negatives and return zero immediately if any zero occurs.

**Sample solution**

```js
function arraySign(nums) {
  let s = 1;
  for (const n of nums) {
    if (n === 0) return 0;
    if (n < 0) s = -s;
  }
  return s;
}

module.exports = { arraySign };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  arraySign([-1, -2, -3, -4, 3, 2, 1]),
  arraySign([1, 5, 0, 2, -3]),
  arraySign([-1, 1, -1, 1, -1]),
];
```

**Expected JSON:**

```json
[
  1,
  0,
  -1
]
```

**Case 2 — Alternate test case**

```js
return arraySign([5]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return arraySign([-5]);
```

**Expected JSON:**

```json
-1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sign-of-the-product-of-an-array.md)

**Hinglish:** Product calculate karne ki zarurat nahi; negative parity sign decide, zero whole product sign 0.

### C438

**Average Salary Excluding Min and Max**

Compute average excluding lowest and highest unique salary values. Implement `averageSalary(sal)` and export `{ averageSalary }`.

Level: Beginner

**English:** Exclude minimum and maximum salary from sum, then divide by remaining count.

**Sample solution**

```js
function averageSalary(sal) {
  const min = Math.min(...sal),
    max = Math.max(...sal),
    sum = sal.reduce((a, b) => a + b, 0);
  return (sum - min - max) / (sal.length - 2);
}

module.exports = { averageSalary };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return averageSalary([4000, 3000, 1000, 2000]);
```

**Expected JSON:**

```json
2500
```

**Case 2 — Alternate test case**

```js
return averageSalary([1000, 2000, 3000]);
```

**Expected JSON:**

```json
2000
```

**Case 3 — Edge/boundary case**

```js
return averageSalary([10, 20, 30, 40]);
```

**Expected JSON:**

```json
25
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/average-salary-excluding-min-and-max.md)

**Hinglish:** Total salary sum mein se minimum aur maximum subtract karo, baaki n-2 count se divide. At least 3 salary values required hain.

### C439

**Can Form Arithmetic Progression**

Return true if array can be rearranged into constant-difference arithmetic sequence. Implement `canMakeAP(arr)` and export `{ canMakeAP }`.

Level: Beginner

**English:** Sort values and check if all adjacent differences equal the first difference.

**Sample solution**

```js
function canMakeAP(arr) {
  const s = [...arr].sort((a, b) => a - b),
    d = s[1] - s[0];
  for (let i = 2; i < s.length; i++) if (s[i] - s[i - 1] !== d) return false;
  return true;
}

module.exports = { canMakeAP };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [canMakeAP([3, 5, 1]), canMakeAP([1, 2, 4])];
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
return canMakeAP([1, 1, 1]);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return canMakeAP([5, 10]);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/can-form-arithmetic-progression.md)

**Hinglish:** Ascending sort possible progression order; consecutive gap same ho toh true.

### C440

**Sort Matrix Diagonally**

Sort every top-left to bottom-right diagonal ascending. Implement `diagonalSort(mat)` and export `{ diagonalSort }`.

Level: Intermediate

**English:** Collect values by row-minus-column diagonal, sort and write them back in traversal order.

**Sample solution**

```js
function diagonalSort(mat) {
  const R = mat.length,
    C = mat[0].length,
    m = new Map();
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (!m.has(r - c)) m.set(r - c, []);
      m.get(r - c).push(mat[r][c]);
    }
  for (const arr of m.values()) arr.sort((a, b) => b - a);
  const out = mat.map((r) => [...r]);
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) out[r][c] = m.get(r - c).pop();
  return out;
}

module.exports = { diagonalSort };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return diagonalSort([
  [3, 3, 1, 1],
  [2, 2, 1, 2],
  [1, 1, 1, 2],
]);
```

**Expected JSON:**

```json
[
  [
    1,
    1,
    1,
    1
  ],
  [
    1,
    2,
    2,
    2
  ],
  [
    1,
    2,
    3,
    3
  ]
]
```

**Case 2 — Alternate test case**

```js
return diagonalSort([[5]]);
```

**Expected JSON:**

```json
[
  [
    5
  ]
]
```

**Case 3 — Edge/boundary case**

```js
return diagonalSort([
  [2, 1],
  [3, 1],
]);
```

**Expected JSON:**

```json
[
  [
    1,
    1
  ],
  [
    3,
    2
  ]
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sort-matrix-diagonally.md)

**Hinglish:** Same diagonal cells r-c key share karte hain. Har group numeric sort karo, phir respective positions mein write.

### C441

**Maximum Ice Cream Bars With Coins**

Buy max number of items from `costs` array within `coins` budget. Implement `maxIceCream(costs, coins)` and export `{ maxIceCream }`.

Level: Intermediate

**English:** Sort ice-cream costs ascending and buy greedily until next exceeds remaining coins.

**Sample solution**

```js
function maxIceCream(costs, coins) {
  const s = [...costs].sort((a, b) => a - b);
  let c = 0;
  for (const p of s) {
    if (coins < p) break;
    coins -= p;
    c++;
  }
  return c;
}

module.exports = { maxIceCream };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maxIceCream([1, 3, 2, 4, 1], 7);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return maxIceCream([10, 6, 8, 7, 7, 8], 5);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return maxIceCream([1, 6, 3, 1, 2, 5], 20);
```

**Expected JSON:**

```json
6
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-ice-cream-bars-with-coins.md)

**Hinglish:** Cheapest first purchase maximum count allow. Coins subtract per item, insufficient par stop.

### C442

**Reduce Array Size to The Half**

Pick minimum distinct numbers whose removal leaves `<= n/2` elements. Implement `minSetSize(arr)` and export `{ minSetSize }`.

Level: Intermediate

**English:** Count frequencies, choose values by descending frequency until at least half of array positions removed.

**Sample solution**

```js
function minSetSize(arr) {
  const m = new Map();
  for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
  const freqs = [...m.values()].sort((a, b) => b - a);
  let removed = 0,
    cnt = 0;
  for (const f of freqs) {
    removed += f;
    cnt++;
    if (removed >= arr.length / 2) return cnt;
  }
  return cnt;
}

module.exports = { minSetSize };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  minSetSize([3, 3, 3, 3, 5, 5, 5, 2, 2, 7]),
  minSetSize([7, 7, 7, 7, 7, 7]),
];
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
return minSetSize([1, 2]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return minSetSize([1, 9, 2, 8]);
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/reduce-array-size-to-the-half.md)

**Hinglish:** Highest frequencies ke numbers pehle remove karo, taaki fewer distinct values se half array remove ho. Cumulative removed threshold track.

### C443

**Partition String Into Disjoint Label Chunks**

Partition string into max chunks so each letter appears in at most one chunk. Implement `partitionLabels(s)` and export `{ partitionLabels }`.

Level: Intermediate

**English:** Record final occurrence of every character; expand current partition boundary to cover them all.

**Sample solution**

```js
function partitionLabels(s) {
  const last = {};
  for (let i = 0; i < s.length; i++) last[s[i]] = i;
  const out = [];
  let start = 0,
    end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last[s[i]]);
    if (i === end) {
      out.push(end - start + 1);
      start = i + 1;
    }
  }
  return out;
}

module.exports = { partitionLabels };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return partitionLabels('ababcbacadefegdehijhklij');
```

**Expected JSON:**

```json
[
  9,
  7,
  8
]
```

**Case 2 — Alternate test case**

```js
return partitionLabels('eccbbbbdec');
```

**Expected JSON:**

```json
[
  10
]
```

**Case 3 — Edge/boundary case**

```js
return partitionLabels('a');
```

**Expected JSON:**

```json
[
  1
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/partition-string-into-disjoint-label-chunks.md)

**Hinglish:** Each character ka last index map. Current end=max(end,last[char]); i===end par partition finish.

### C444

**Boats to Save People (Weight Limit)**

Each boat carries max 2 people up to `limit`. Return minimum boats needed. Implement `numRescueBoats(people, limit)` and export `{ numRescueBoats }`.

Level: Intermediate

**English:** Sort weights; pair lightest with heaviest if they fit, otherwise seat heaviest alone.

**Sample solution**

```js
function numRescueBoats(people, limit) {
  const s = [...people].sort((a, b) => a - b);
  let l = 0,
    r = s.length - 1,
    boats = 0;
  while (l <= r) {
    if (s[l] + s[r] <= limit) l++;
    r--;
    boats++;
  }
  return boats;
}

module.exports = { numRescueBoats };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  numRescueBoats([1, 2], 3),
  numRescueBoats([3, 2, 2, 1], 3),
  numRescueBoats([3, 5, 3, 4], 5),
];
```

**Expected JSON:**

```json
[
  1,
  3,
  4
]
```

**Case 2 — Alternate test case**

```js
return numRescueBoats([2], 3);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return numRescueBoats([2, 2, 2], 4);
```

**Expected JSON:**

```json
2
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/boats-to-save-people-weight-limit.md)

**Hinglish:** Heaviest boat required; lightest allowed ho toh pair and consume both. Every iteration one boat count.

### C445

**Remove K Digits to Minimize Number**

Remove `k` digits from numeric string leaving smallest possible non-negative number string. Implement `removeKdigits(num, k)` and export `{ removeKdigits }`.

Level: Intermediate

**English:** Maintain increasing digit stack, removing larger previous digits while deletion budget remains; trim leading zeros.

**Sample solution**

```js
function removeKdigits(num, k) {
  const st = [];
  for (const d of num) {
    while (k > 0 && st.length && st[st.length - 1] > d) {
      st.pop();
      k--;
    }
    st.push(d);
  }
  while (k-- > 0) st.pop();
  return st.join('').replace(/^0+/, '') || '0';
}

module.exports = { removeKdigits };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  removeKdigits('1432219', 3),
  removeKdigits('10200', 1),
  removeKdigits('10', 2),
];
```

**Expected JSON:**

```json
[
  "1219",
  "200",
  "0"
]
```

**Case 2 — Alternate test case**

```js
return removeKdigits('9', 1);
```

**Expected JSON:**

```json
"0"
```

**Case 3 — Edge/boundary case**

```js
return removeKdigits('112', 1);
```

**Expected JSON:**

```json
"11"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/remove-k-digits-to-minimize-number.md)

**Hinglish:** Small incoming digit ke liye larger top pop with k budget. Leftover k tail remove, leading zeros strip.

### C446

**Score of Balanced Parentheses**

`()`=1, `AB`=A+B, `(A)`=2*A. Compute total score. Implement `scoreOfParentheses(s)` and export `{ scoreOfParentheses }`.

Level: Intermediate

**English:** Evaluate matched parenthesis score where empty pair scores one and nesting doubles inner score.

**Sample solution**

```js
function scoreOfParentheses(s) {
  const st = [0];
  for (const c of s) {
    if (c === '(') st.push(0);
    else {
      const v = st.pop();
      st[st.length - 1] += Math.max(2 * v, 1);
    }
  }
  return st[0];
}

module.exports = { scoreOfParentheses };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  scoreOfParentheses('()'),
  scoreOfParentheses('(())'),
  scoreOfParentheses('(()(()))'),
];
```

**Expected JSON:**

```json
[
  1,
  2,
  6
]
```

**Case 2 — Alternate test case**

```js
return scoreOfParentheses('()()');
```

**Expected JSON:**

```json
2
```

**Case 3 — Edge/boundary case**

```js
return scoreOfParentheses('((()))');
```

**Expected JSON:**

```json
4
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/score-of-balanced-parentheses.md)

**Hinglish:** () ka score 1 hai, adjacent pair scores add hote hain; nesting (A) score double karti hai. Balanced input assumption.

### C447

**Minimum Additions to Make Parentheses Valid**

Count minimum `(` or `)` insertions required to balance parentheses string. Implement `minAddToMakeValid(s)` and export `{ minAddToMakeValid }`.

Level: Intermediate

**English:** Track unmatched open parentheses and extra closing ones; their sum gives required insertions.

**Sample solution**

```js
function minAddToMakeValid(s) {
  let open = 0,
    add = 0;
  for (const c of s) {
    if (c === '(') open++;
    else if (open > 0) open--;
    else add++;
  }
  return open + add;
}

module.exports = { minAddToMakeValid };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  minAddToMakeValid('())'),
  minAddToMakeValid('((('),
  minAddToMakeValid('()'),
];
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
return minAddToMakeValid('()))((');
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return minAddToMakeValid('');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-additions-to-make-parentheses-valid.md)

**Hinglish:** ')' ke liye open available ho toh decrement, otherwise missing open count. End unmatched opens + missing opens.

### C448

**Check String Valid By Inserting 'abc'**

Return true if string can be formed by repeatedly inserting `'abc'`. Implement `isValidAbc(s)` and export `{ isValidAbc }`.

Level: Intermediate

**English:** Push characters and remove suffix abc whenever formed; accept empty residual stack.

**Sample solution**

```js
function isValidAbc(s) {
  const st = [];
  for (const c of s) {
    st.push(c);
    if (st.length >= 3 && st.slice(-3).join('') === 'abc') {
      st.pop();
      st.pop();
      st.pop();
    }
  }
  return st.length === 0;
}

module.exports = { isValidAbc };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [isValidAbc('aabcbc'), isValidAbc('abccba')];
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
return isValidAbc('abcabcababcc');
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return isValidAbc('ab');
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-string-valid-by-inserting-abc.md)

**Hinglish:** Repeated 'abc' patterns nesting se bhi emerge ho sakte hain; stack last three abc detect karke pop. Empty means valid.

### C449

**String to Integer (myAtoi)**

Parse leading whitespace, optional sign, digits, and clamp to 32-bit signed range. Implement `myAtoi(s)` and export `{ myAtoi }`.

Level: Intermediate

**English:** Trim whitespace, read optional sign and contiguous digits, then clamp result to signed 32-bit bounds.

**Sample solution**

```js
function myAtoi(s) {
  const m = /^\s*([+-]?\d+)/.exec(s);
  if (!m) return 0;
  const n = Number(m[1]);
  return Math.max(-2147483648, Math.min(2147483647, n));
}

module.exports = { myAtoi };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [myAtoi('   -42'), myAtoi('4193 with words'), myAtoi('words 987')];
```

**Expected JSON:**

```json
[
  -42,
  4193,
  0
]
```

**Case 2 — Alternate test case**

```js
return myAtoi('-91283472332');
```

**Expected JSON:**

```json
-2147483648
```

**Case 3 — Edge/boundary case**

```js
return myAtoi('');
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/string-to-integer-myatoi.md)

**Hinglish:** Atoi mein leading spaces skip, optional sign read, digits non-digit tak parse karo. Signed 32-bit bounds ke outside clamp.

### C450

**Multiply Two Non-Negative Numeric Strings**

Multiply two arbitrary-length decimal digit strings accurately. Implement `multiplyStrings(a, b)` and export `{ multiplyStrings }`.

Level: Intermediate

**English:** Multiply individual digit pairs into positional result array and propagate carries, removing leading zeros.

**Sample solution**

```js
function multiplyStrings(a, b) {
  if (a === '0' || b === '0') return '0';
  const res = new Array(a.length + b.length).fill(0);
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) {
      const p = +a[i] * +b[j] + res[i + j + 1];
      res[i + j + 1] = p % 10;
      res[i + j] += Math.floor(p / 10);
    }
  while (res[0] === 0) res.shift();
  return res.join('');
}

module.exports = { multiplyStrings };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [multiplyStrings('2', '3'), multiplyStrings('123', '456')];
```

**Expected JSON:**

```json
[
  "6",
  "56088"
]
```

**Case 2 — Alternate test case**

```js
return multiplyStrings('0', '999');
```

**Expected JSON:**

```json
"0"
```

**Case 3 — Edge/boundary case**

```js
return multiplyStrings('99', '99');
```

**Expected JSON:**

```json
"9801"
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/multiply-two-non-negative-numeric-strings.md)

**Hinglish:** Long multiplication har digit pair contribution positions i+j ke aas-paas add. Carry normalize aur zero formatting.

### C451

**Largest Perimeter Triangle**

Return largest valid triangle perimeter from 3 side lengths, or 0. Implement `largestPerimeter(nums)` and export `{ largestPerimeter }`.

Level: Beginner

**English:** Sort side lengths descending and find first triple satisfying triangle inequality; return its perimeter.

**Sample solution**

```js
function largestPerimeter(nums) {
  const s = [...nums].sort((a, b) => b - a);
  for (let i = 0; i < s.length - 2; i++)
    if (s[i] < s[i + 1] + s[i + 2]) return s[i] + s[i + 1] + s[i + 2];
  return 0;
}

module.exports = { largestPerimeter };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [largestPerimeter([2, 1, 2]), largestPerimeter([1, 2, 1, 10])];
```

**Expected JSON:**

```json
[
  5,
  0
]
```

**Case 2 — Alternate test case**

```js
return largestPerimeter([3, 6, 2, 3]);
```

**Expected JSON:**

```json
8
```

**Case 3 — Edge/boundary case**

```js
return largestPerimeter([1, 1, 2]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/largest-perimeter-triangle.md)

**Hinglish:** Largest sides se try karo; smaller two sum > largest ho toh valid triangle. First valid descending triple ka sum maximum perimeter.

### C452

**K-Diff Unique Pairs in Array**

Count unique `(a, b)` value pairs with `|a - b| === k` (`k >= 0`). Implement `findPairs(nums, k)` and export `{ findPairs }`.

Level: Intermediate

**English:** Use frequency or membership counts to count unique pairs with absolute difference k; handle k=0 duplicates separately.

**Sample solution**

```js
function findPairs(nums, k) {
  if (k < 0) return 0;
  const m = new Map();
  for (const n of nums) m.set(n, (m.get(n) || 0) + 1);
  let cnt = 0;
  for (const [n, v] of m) {
    if (k === 0) {
      if (v > 1) cnt++;
    } else if (m.has(n + k)) cnt++;
  }
  return cnt;
}

module.exports = { findPairs };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [findPairs([3, 1, 4, 1, 5], 2), findPairs([1, 3, 1, 5, 4], 0)];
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
return findPairs([1, 2, 3, 4, 5], 1);
```

**Expected JSON:**

```json
4
```

**Case 3 — Edge/boundary case**

```js
return findPairs([1], 0);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/k-diff-unique-pairs-in-array.md)

**Hinglish:** k>0 par x+k exists toh unique pair, k=0 par frequency>=2. Negative k invalid under contract.

### C453

**Subarray Sums Divisible by K**

Count contiguous subarrays whose sum is divisible by `k`. Implement `subarraysDivByK(nums, k)` and export `{ subarraysDivByK }`.

Level: Intermediate

**English:** Maintain normalized prefix remainders; equal remainders indicate subarray sum divisible by k.

**Sample solution**

```js
function subarraysDivByK(nums, k) {
  const remCnt = new Array(k).fill(0);
  remCnt[0] = 1;
  let sum = 0,
    ans = 0;
  for (const n of nums) {
    sum += n;
    const r = ((sum % k) + k) % k;
    ans += remCnt[r];
    remCnt[r]++;
  }
  return ans;
}

module.exports = { subarraysDivByK };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return subarraysDivByK([4, 5, 0, -2, -3, 1], 5);
```

**Expected JSON:**

```json
7
```

**Case 2 — Alternate test case**

```js
return subarraysDivByK([5], 9);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return subarraysDivByK([0, 0], 2);
```

**Expected JSON:**

```json
3
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/subarray-sums-divisible-by-k.md)

**Hinglish:** Prefix remainder k ke saath normalize karo, including negative sum. Pehle same remainder ki frequency add; initial zero remainder count 1.

### C454

**Max Length Equal 0s and 1s Subarray**

Find maximum length of contiguous subarray with equal number of 0 and 1. Implement `findMaxLengthBinary(nums)` and export `{ findMaxLengthBinary }`.

Level: Intermediate

**English:** Treat zero as minus one and one as plus one; equal prefix sums imply balanced subarray, track earliest index.

**Sample solution**

```js
function findMaxLengthBinary(nums) {
  const first = new Map([[0, -1]]);
  let bal = 0,
    best = 0;
  nums.forEach((n, i) => {
    bal += n === 1 ? 1 : -1;
    if (first.has(bal)) best = Math.max(best, i - first.get(bal));
    else first.set(bal, i);
  });
  return best;
}

module.exports = { findMaxLengthBinary };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [findMaxLengthBinary([0, 1]), findMaxLengthBinary([0, 1, 0])];
```

**Expected JSON:**

```json
[
  2,
  2
]
```

**Case 2 — Alternate test case**

```js
return findMaxLengthBinary([0, 0, 1, 0, 0, 0, 1, 1]);
```

**Expected JSON:**

```json
6
```

**Case 3 — Edge/boundary case**

```js
return findMaxLengthBinary([1]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/max-length-equal-0s-and-1s-subarray.md)

**Hinglish:** Zeros/ones count balance prefix; same balance repeat toh interval equal counts. First occurrence se longest gap.

### C455

**Find All Anagram Start Indices in String**

Return start indices of all anagrams of `p` inside `s`. Implement `findAnagrams(s, p)` and export `{ findAnagrams }`.

Level: Intermediate

**English:** Maintain a fixed-length character frequency window matching the pattern counts; return matching starts.

**Sample solution**

```js
function findAnagrams(s, p) {
  if (s.length < p.length) return [];
  const need = new Array(26).fill(0),
    cur = new Array(26).fill(0);
  for (const c of p) need[c.charCodeAt(0) - 97]++;
  const key = need.join(','),
    res = [];
  for (let i = 0; i < s.length; i++) {
    cur[s.charCodeAt(i) - 97]++;
    if (i >= p.length) cur[s.charCodeAt(i - p.length) - 97]--;
    if (i >= p.length - 1 && cur.join(',') === key) res.push(i - p.length + 1);
  }
  return res;
}

module.exports = { findAnagrams };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [findAnagrams('cbaebabacd', 'abc'), findAnagrams('abab', 'ab')];
```

**Expected JSON:**

```json
[
  [
    0,
    6
  ],
  [
    0,
    1,
    2
  ]
]
```

**Case 2 — Alternate test case**

```js
return findAnagrams('a', 'ab');
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return findAnagrams('abc', 'abc');
```

**Expected JSON:**

```json
[
  0
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-all-anagram-start-indices-in-string.md)

**Hinglish:** Pattern length jitni window. Incoming count add/outgoing remove, counts equal par starting index collect.

### C456

**Permutation in String (Sliding Window)**

Return true if `s2` contains any permutation of `s1`. Implement `checkInclusion(s1, s2)` and export `{ checkInclusion }`.

Level: Intermediate

**English:** Slide pattern-length window over text and check whether any window's character counts match target.

**Sample solution**

```js
function checkInclusion(s1, s2) {
  if (s2.length < s1.length) return false;
  const need = new Array(26).fill(0),
    cur = new Array(26).fill(0);
  for (const c of s1) need[c.charCodeAt(0) - 97]++;
  const t = need.join(',');
  for (let i = 0; i < s2.length; i++) {
    cur[s2.charCodeAt(i) - 97]++;
    if (i >= s1.length) cur[s2.charCodeAt(i - s1.length) - 97]--;
    if (i >= s1.length - 1 && cur.join(',') === t) return true;
  }
  return false;
}

module.exports = { checkInclusion };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [checkInclusion('ab', 'eidbaooo'), checkInclusion('ab', 'eidboaoo')];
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
return checkInclusion('adc', 'dcda');
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return checkInclusion('ab', 'a');
```

**Expected JSON:**

```json
false
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/permutation-in-string-sliding-window.md)

**Hinglish:** Permutation contiguous substring ke letter counts same hote hain. Fixed-size window match milte hi true.

### C457

**Check Straight Line Through Coordinates**

Check if all `(x, y)` coordinates lie on the same straight line. Implement `checkStraightLine(c)` and export `{ checkStraightLine }`.

Level: Beginner

**English:** Compare cross products relative to first segment for all remaining points, avoiding division by slope.

**Sample solution**

```js
function checkStraightLine(c) {
  const [x0, y0] = c[0],
    [x1, y1] = c[1];
  for (let i = 2; i < c.length; i++)
    if ((y1 - y0) * (c[i][0] - x0) !== (c[i][1] - y0) * (x1 - x0)) return false;
  return true;
}

module.exports = { checkStraightLine };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  checkStraightLine([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ]),
  checkStraightLine([
    [1, 1],
    [2, 2],
    [3, 4],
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
return checkStraightLine([
  [0, 0],
  [0, 1],
  [0, -1],
]);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return checkStraightLine([
  [1, 2],
  [2, 5],
]);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-straight-line-through-coordinates.md)

**Hinglish:** Vertical line bhi handle: dx*dy2===dy*dx2. Koi point relation mismatch toh not straight.

### C458

**Longest Mountain Subarray Length**

Return length of longest contiguous subarray that strictly increases then strictly decreases (length >= 3). Implement `longestMountain(a)` and export `{ longestMountain }`.

Level: Intermediate

**English:** Find strictly rising then strictly falling contiguous segments and retain longest mountain with both sides.

**Sample solution**

```js
function longestMountain(a) {
  let best = 0,
    i = 1;
  while (i < a.length - 1) {
    if (a[i] > a[i - 1] && a[i] > a[i + 1]) {
      let l = i - 1,
        r = i + 1;
      while (l > 0 && a[l] > a[l - 1]) l--;
      while (r < a.length - 1 && a[r] > a[r + 1]) r++;
      best = Math.max(best, r - l + 1);
      i = r + 1;
    } else i++;
  }
  return best;
}

module.exports = { longestMountain };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [longestMountain([2, 1, 4, 7, 3, 2, 5]), longestMountain([2, 2, 2])];
```

**Expected JSON:**

```json
[
  5,
  0
]
```

**Case 2 — Alternate test case**

```js
return longestMountain([0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0]);
```

**Expected JSON:**

```json
11
```

**Case 3 — Edge/boundary case**

```js
return longestMountain([1, 2]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-mountain-subarray-length.md)

**Hinglish:** Peak ke around left uphill/right downhill length; dono nonempty valid. Max contiguous mountain length.

### C459

**Delete Row Maxima and Sum Round Maximums**

Repeatedly delete each row’s greatest remaining value, and add the maximum of those deleted values per round. Implement deleteGreatestValue(grid).

Level: Beginner

**English:** Sort each row and sum the maximum across rows at every corresponding removal round.

**Sample solution**

```js
function deleteGreatestValue(grid) {
  const rows = grid.map((r) => [...r].sort((a, b) => a - b));
  let ans = 0;
  for (let c = 0; c < rows[0].length; c++)
    ans += Math.max(...rows.map((r) => r[c]));
  return ans;
}

module.exports = { deleteGreatestValue };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return deleteGreatestValue([
  [1, 2, 4],
  [3, 3, 1],
]);
```

**Expected JSON:**

```json
8
```

**Case 2 — Alternate test case**

```js
return deleteGreatestValue([[10]]);
```

**Expected JSON:**

```json
10
```

**Case 3 — Edge/boundary case**

```js
return deleteGreatestValue([
  [1, 2],
  [2, 1],
]);
```

**Expected JSON:**

```json
3
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-nesting-number-grid-row-max.md)

**Hinglish:** Har row ka greatest remove hota rehta hai. Rows sort karke aligned column maxima sum same score; original grid copy.

### C460

**Triangle Minimum Path Sum**

Find minimum top-to-bottom path sum on triangular array where step moves to `i` or `i+1`. Implement `minimumTotalTriangle(tri)` and export `{ minimumTotalTriangle }`.

Level: Intermediate

**English:** Run DP from bottom row upward, adding each cell to smaller of its two child path totals.

**Sample solution**

```js
function minimumTotalTriangle(tri) {
  const dp = [...tri[tri.length - 1]];
  for (let r = tri.length - 2; r >= 0; r--)
    for (let c = 0; c <= r; c++) dp[c] = tri[r][c] + Math.min(dp[c], dp[c + 1]);
  return dp[0];
}

module.exports = { minimumTotalTriangle };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return minimumTotalTriangle([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]);
```

**Expected JSON:**

```json
11
```

**Case 2 — Alternate test case**

```js
return minimumTotalTriangle([[-10]]);
```

**Expected JSON:**

```json
-10
```

**Case 3 — Edge/boundary case**

```js
return minimumTotalTriangle([[1], [2, 3]]);
```

**Expected JSON:**

```json
3
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/triangle-minimum-path-sum.md)

**Hinglish:** Triangle bottom row base lo, upper parent value + min(child1,child2) se update karo. Top cell lowest path sum hai.

### C461

**Unique Paths II With Obstacles**

Count paths from `(0,0)` to bottom-right avoiding `1` obstacle cells. Implement `uniquePathsWithObstacles(g)` and export `{ uniquePathsWithObstacles }`.

Level: Intermediate

**English:** Compute grid path counts from top/left, resetting blocked cells to zero.

**Sample solution**

```js
function uniquePathsWithObstacles(g) {
  if (g[0][0] === 1) return 0;
  const cols = g[0].length,
    dp = new Array(cols).fill(0);
  dp[0] = 1;
  for (const row of g)
    for (let c = 0; c < cols; c++) {
      if (row[c] === 1) dp[c] = 0;
      else if (c > 0) dp[c] += dp[c - 1];
    }
  return dp[cols - 1];
}

module.exports = { uniquePathsWithObstacles };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return uniquePathsWithObstacles([
  [0, 0, 0],
  [0, 1, 0],
  [0, 0, 0],
]);
```

**Expected JSON:**

```json
2
```

**Case 2 — Alternate test case**

```js
return uniquePathsWithObstacles([
  [0, 1],
  [0, 0],
]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return uniquePathsWithObstacles([[1]]);
```

**Expected JSON:**

```json
0
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/unique-paths-ii-with-obstacles.md)

**Hinglish:** Blocked grid cell par dp zero karo. Free cell ke liye above+left counts add, last cell total paths.

### C462

**Find Nth Ugly Number (Factors 2, 3, 5)**

Compute the `n`th ugly number (`1, 2, 3, 4, 5, 6, 8, ...`). Implement `nthUglyNumber(n)` and export `{ nthUglyNumber }`.

Level: Intermediate

**English:** Generate ugly numbers in increasing order using pointers for previously generated values times 2, 3 and 5.

**Sample solution**

```js
function nthUglyNumber(n) {
  const u = new Array(n);
  u[0] = 1;
  let i2 = 0,
    i3 = 0,
    i5 = 0;
  for (let i = 1; i < n; i++) {
    const nxt = Math.min(u[i2] * 2, u[i3] * 3, u[i5] * 5);
    u[i] = nxt;
    if (nxt === u[i2] * 2) i2++;
    if (nxt === u[i3] * 3) i3++;
    if (nxt === u[i5] * 5) i5++;
  }
  return u[n - 1];
}

module.exports = { nthUglyNumber };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [nthUglyNumber(10), nthUglyNumber(1)];
```

**Expected JSON:**

```json
[
  12,
  1
]
```

**Case 2 — Alternate test case**

```js
return nthUglyNumber(7);
```

**Expected JSON:**

```json
8
```

**Case 3 — Edge/boundary case**

```js
return nthUglyNumber(15);
```

**Expected JSON:**

```json
24
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/find-nth-ugly-number-factors-2-3-5.md)

**Hinglish:** Next min(2*a,3*b,5*c) generate karo; equal minimum dene wale pointers advance to avoid duplicates. nth sequence value answer.

### C463

**Maximal Square of 1s Area in Binary Matrix**

Find area of largest square containing only `1`s in 2D binary matrix. Implement `maximalSquare(m)` and export `{ maximalSquare }`.

Level: Intermediate

**English:** DP tracks largest square ending at each 1 cell using minimum of top, left and diagonal plus one.

**Sample solution**

```js
function maximalSquare(m) {
  const R = m.length,
    C = m[0].length;
  let dp = new Array(C + 1).fill(0),
    best = 0;
  for (let r = 1; r <= R; r++) {
    const ndp = new Array(C + 1).fill(0);
    for (let c = 1; c <= C; c++)
      if (m[r - 1][c - 1] === '1') {
        ndp[c] = 1 + Math.min(dp[c], ndp[c - 1], dp[c - 1]);
        best = Math.max(best, ndp[c]);
      }
    dp = ndp;
  }
  return best * best;
}

module.exports = { maximalSquare };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return maximalSquare([
  ['1', '0', '1', '0', '0'],
  ['1', '0', '1', '1', '1'],
  ['1', '1', '1', '1', '1'],
  ['1', '0', '0', '1', '0'],
]);
```

**Expected JSON:**

```json
4
```

**Case 2 — Alternate test case**

```js
return maximalSquare([['0']]);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return maximalSquare([
  ['1', '1'],
  ['1', '1'],
]);
```

**Expected JSON:**

```json
4
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/maximal-square-of-1s-area-in-binary-matrix.md)

**Hinglish:** 1 cell par min(upper,left,diagonal)+1 side length, zero resets. Max side squared area.

### C464

**Longest Palindromic Subsequence Length**

Return length of longest subsequence of `s` that is a palindrome. Implement `longestPalindromeSubseq(s)` and export `{ longestPalindromeSubseq }`.

Level: Intermediate

**English:** Use interval DP: matching endpoints extend inside palindrome, otherwise drop one endpoint optimally.

**Sample solution**

```js
function longestPalindromeSubseq(s) {
  const n = s.length;
  let dp = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const ndp = new Array(n).fill(0);
    ndp[i] = 1;
    for (let j = i + 1; j < n; j++)
      ndp[j] = s[i] === s[j] ? 2 + dp[j - 1] : Math.max(dp[j], ndp[j - 1]);
    dp = ndp;
  }
  return dp[n - 1];
}

module.exports = { longestPalindromeSubseq };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [longestPalindromeSubseq('bbbab'), longestPalindromeSubseq('cbbd')];
```

**Expected JSON:**

```json
[
  4,
  2
]
```

**Case 2 — Alternate test case**

```js
return longestPalindromeSubseq('a');
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return longestPalindromeSubseq('abcd');
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/longest-palindromic-subsequence-length.md)

**Hinglish:** s[l]===s[r] then 2+inner LPS; mismatch max LPS(l+1,r),LPS(l,r-1). Longest subsequence contiguous nahi.

### C465

**Letter Combinations of a Phone Number**

Return all letter combinations represented by keypad digits `2..9`. Implement `letterCombinations(digits)` and export `{ letterCombinations }`.

Level: Intermediate

**English:** Backtrack by choosing each keypad letter for each digit, collecting completed combinations.

**Sample solution**

```js
function letterCombinations(digits) {
  if (!digits) return [];
  const map = {
    2: 'abc',
    3: 'def',
    4: 'ghi',
    5: 'jkl',
    6: 'mno',
    7: 'pqrs',
    8: 'tuv',
    9: 'wxyz',
  };
  let out = [''];
  for (const d of digits) {
    const next = [];
    for (const p of out) for (const c of map[d]) next.push(p + c);
    out = next;
  }
  return out;
}

module.exports = { letterCombinations };
```

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return letterCombinations('23');
```

**Expected JSON:**

```json
[
  "ad",
  "ae",
  "af",
  "bd",
  "be",
  "bf",
  "cd",
  "ce",
  "cf"
]
```

**Case 2 — Alternate test case**

```js
return letterCombinations('');
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return letterCombinations('2');
```

**Expected JSON:**

```json
[
  "a",
  "b",
  "c"
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/letter-combinations-of-a-phone-number.md)

**Hinglish:** Digit->letters mapping. Har position available char choose, next recurse; all digits processed par string save.

### C466

**Coin Change II (Number of Combinations)**

Count number of combinations making up `amount` using infinite coins. Implement `coinWays(amount, coins)` and export `{ coinWays }`.

Level: Intermediate

**English:** Initialize one way for amount zero, loop coins outside amounts to count combinations without ordering duplicates.

**Sample solution**

```js
function coinWays(amount, coins) {
  const dp = new Array(amount + 1).fill(0);
  dp[0] = 1;
  for (const c of coins) for (let a = c; a <= amount; a++) dp[a] += dp[a - c];
  return dp[amount];
}

module.exports = { coinWays };
```

**Contract constraints:**

- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [coinWays(5, [1, 2, 5]), coinWays(3, [2])];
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
return coinWays(0, [1]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return coinWays(10, [10]);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/coin-change-ii-number-of-combinations.md)

**Hinglish:** dp[0]=1. Har coin outer loop mein process karo aur amount ascending update. Combination counting mein order duplicates avoid hote hain.

### C467

**Count Connected Components in Undirected Graph**

Given `n` vertices and undirected edges, return connected components count. Implement `countComponents(n, edges)` and export `{ countComponents }`.

Level: Intermediate

**English:** Build graph adjacency and traverse from each unvisited vertex to count connected components.

**Sample solution**

```js
function countComponents(n, edges) {
  const p = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
  let comp = n;
  for (const [u, v] of edges) {
    const pu = find(u),
      pv = find(v);
    if (pu !== pv) {
      p[pu] = pv;
      comp--;
    }
  }
  return comp;
}

module.exports = { countComponents };
```

**Contract constraints:**

- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  countComponents(5, [
    [0, 1],
    [1, 2],
    [3, 4],
  ]),
  countComponents(4, []),
];
```

**Expected JSON:**

```json
[
  2,
  4
]
```

**Case 2 — Alternate test case**

```js
return countComponents(3, [
  [0, 1],
  [1, 2],
  [0, 2],
]);
```

**Expected JSON:**

```json
1
```

**Case 3 — Edge/boundary case**

```js
return countComponents(1, []);
```

**Expected JSON:**

```json
1
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/count-connected-components-in-undirected-graph.md)

**Hinglish:** Undirected edges dono sides; unvisited vertex par DFS/BFS and count++. Isolated nodes bhi component.

### C468

**Check If Undirected Graph Is Bipartite**

Return true if adjacency list graph nodes can be 2-colored cleanly. Implement `isBipartite(adj)` and export `{ isBipartite }`.

Level: Intermediate

**English:** Two-color each connected component; reject an edge joining vertices assigned identical colors.

**Sample solution**

```js
function isBipartite(adj) {
  const n = adj.length,
    col = new Array(n).fill(0);
  for (let i = 0; i < n; i++)
    if (col[i] === 0) {
      col[i] = 1;
      const q = [i];
      while (q.length) {
        const u = q.shift();
        for (const v of adj[u]) {
          if (col[v] === col[u]) return false;
          if (col[v] === 0) {
            col[v] = -col[u];
            q.push(v);
          }
        }
      }
    }
  return true;
}

module.exports = { isBipartite };
```

**Contract constraints:**

- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return [
  isBipartite([
    [1, 3],
    [0, 2],
    [1, 3],
    [0, 2],
  ]),
  isBipartite([
    [1, 2, 3],
    [0, 2],
    [0, 1, 3],
    [0, 2],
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
return isBipartite([[]]);
```

**Expected JSON:**

```json
true
```

**Case 3 — Edge/boundary case**

```js
return isBipartite([[1], [0]]);
```

**Expected JSON:**

```json
true
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/check-if-undirected-graph-is-bipartite.md)

**Hinglish:** Graph ko 0/1 colors alternately assign karo. Already colored neighbor same color ho toh odd-cycle conflict, bipartite nahi.

### C469

**Sum All Node Values in Binary Tree**

Compute sum of every node `.val` inside binary tree. Implement `sumTreeVals(root)` and export `{ sumTreeVals }`.

Level: Beginner

**English:** Recursively add current node value and both child subtree sums.

**Sample solution**

```js
function sumTreeVals(root) {
  if (!root) return 0;
  return root.val + sumTreeVals(root.left) + sumTreeVals(root.right);
}

module.exports = { sumTreeVals };
```

**Contract constraints:**

- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return sumTreeVals({ val: 1, left: { val: 2 }, right: { val: 3 } });
```

**Expected JSON:**

```json
6
```

**Case 2 — Alternate test case**

```js
return sumTreeVals(null);
```

**Expected JSON:**

```json
0
```

**Case 3 — Edge/boundary case**

```js
return sumTreeVals({ val: -5 });
```

**Expected JSON:**

```json
-5
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/sum-all-node-values-in-binary-tree.md)

**Hinglish:** Null node contributes 0; root val + left sum + right sum se total tree values.

### C470

**Binary Tree Right Side View**

Return values visible from the right side top-to-bottom. Implement `rightSideView(root)` and export `{ rightSideView }`.

Level: Intermediate

**English:** Traverse tree level by level and record the final node value of each breadth-first layer.

**Sample solution**

```js
function rightSideView(root) {
  if (!root) return [];
  const q = [root],
    out = [];
  while (q.length) {
    const sz = q.length;
    for (let i = 0; i < sz; i++) {
      const n = q.shift();
      if (i === sz - 1) out.push(n.val);
      if (n.left) q.push(n.left);
      if (n.right) q.push(n.right);
    }
  }
  return out;
}

module.exports = { rightSideView };
```

**Contract constraints:**

- Handle empty and boundary inputs cleanly

**Worked test cases (actual verified input and result)**

**Case 1 — Standard example case**

```js
return rightSideView({
  val: 1,
  left: { val: 2, right: { val: 5 } },
  right: { val: 3, right: { val: 4 } },
});
```

**Expected JSON:**

```json
[
  1,
  3,
  4
]
```

**Case 2 — Alternate test case**

```js
return rightSideView(null);
```

**Expected JSON:**

```json
[]
```

**Case 3 — Edge/boundary case**

```js
return rightSideView({ val: 1, left: { val: 2 } });
```

**Expected JSON:**

```json
[
  1,
  2
]
```

The case bodies execute against the sample solution in the automated test suite.

[Problem, starter and full fixture contract](../../../exercises/problems/binary-tree-right-side-view.md)

**Hinglish:** BFS mein har level ka size pehle save karo; us level ke last visited node ki value right-side view mein add.
