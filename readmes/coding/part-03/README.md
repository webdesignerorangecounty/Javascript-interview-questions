# Coding solutions · C201–C300

[All questions](../../../README.md#question-index) · [Exercise index](../../../exercises/README.md)

## Questions

- [C201 · Integer Square Root (Binary Search)](#c201)

- [C202 · Check Prefix Match Against Array](#c202)

- [C203 · Valid Perfect Square Check](#c203)

- [C204 · Find Longest Word in Sentence](#c204)

- [C205 · Reverse 32-bit Signed Integer](#c205)

- [C206 · Word Frequency Map](#c206)

- [C207 · Fibonacci Number (O(1) Space)](#c207)

- [C208 · Alphanumeric Palindrome Check](#c208)

- [C209 · N-th Tribonacci Number](#c209)

- [C210 · Min Cost Climbing Stairs](#c210)

- [C211 · Recursively Remove Undefined Keys](#c211)

- [C212 · Target Sum With +/- Signs](#c212)

- [C213 · Implement Promise Sleep Helper](#c213)

- [C214 · Word Search in 2D Character Board](#c214)

- [C215 · Memoize Concurrent Async Promises](#c215)

- [C216 · Generate Pascal's Triangle Rows](#c216)

- [C217 · Async Left-to-Right Pipe](#c217)

- [C218 · Find All Numbers Appearing Twice](#c218)

- [C219 · Process Items in Async Batches](#c219)

- [C220 · Find All Missing Numbers in 1..N](#c220)

- [C221 · Implement Prefix Trie Store](#c221)

- [C222 · Max Sum of Subarray Size K](#c222)

- [C223 · Minimum Size Subarray With Sum ≥ Target](#c223)

- [C224 · Sliding Window Rate Limiter](#c224)

- [C225 · Fruit Into Baskets (At Most 2 Types)](#c225)

- [C226 · Resolve Task Dependency Order](#c226)

- [C227 · Max Consecutive Ones III (Flip K Zeros)](#c227)

- [C228 · Express-Style Async Middleware Runner](#c228)

- [C229 · Check Subsequence Order](#c229)

- [C230 · Finite State Machine Runner](#c230)

- [C231 · Valid Palindrome After At Most 1 Deletion](#c231)

- [C232 · Mini Dependency Injection Container](#c232)

- [C233 · Backspace String Compare](#c233)

- [C234 · Dynamic URL Path Param Matcher](#c234)

- [C235 · Simplify Unix File Path](#c235)

- [C236 · Validate Stack Push/Pop Sequences](#c236)

- [C237 · Sliding Window Subarrays](#c237)

- [C238 · Lemonade Change Exact Tender](#c238)

- [C239 · Add Two Binary Strings](#c239)

- [C240 · Assign Cookies Maximize Content Children](#c240)

- [C241 · Implement Practice implementation of trimString](#c241)

- [C242 · Can Place N Non-Adjacent Flowers](#c242)

- [C243 · Implement String Repeat Practice implementation of](#c243)

- [C244 · Car Fleet Arrival Groups](#c244)

- [C245 · Implement String padStart Practice implementation of](#c245)

- [C246 · Transpose 2D Matrix](#c246)

- [C247 · Reverse Array In-Place Without .reverse()](#c247)

- [C248 · Matrix Diagonal Sum](#c248)

- [C249 · Sum Even Numbers in Nested Array](#c249)

- [C250 · Flood Fill 2D Pixel Grid](#c250)

- [C251 · Count Target Value Occurrences](#c251)

- [C252 · Max Area of Island](#c252)

- [C253 · Prefix All Keys in Object](#c253)

- [C254 · Sum of Left Leaves in Binary Tree](#c254)

- [C255 · Filter Object Keys By Predicate](#c255)

- [C256 · Check Symmetric Mirror Tree](#c256)

- [C257 · Count Total Keys Across Nested Objects](#c257)

- [C258 · Root-to-Leaf Path Sum Equals Target](#c258)

- [C259 · Async Retry With Fixed Delay](#c259)

- [C260 · Kth Smallest Value in BST](#c260)

- [C261 · Async Map With Order Preservation](#c261)

- [C262 · Check Height-Balanced Binary Tree](#c262)

- [C263 · Debounce Async Function Returning Promise](#c263)

- [C264 · Maximum Length of Repeated Subarray](#c264)

- [C265 · Implement Stoppable Counter Timer](#c265)

- [C266 · Delete and Earn Points](#c266)

- [C267 · Run Initializer Once Per Key](#c267)

- [C268 · Minimum Perfect Squares Summing to N](#c268)

- [C269 · EventBus Supporting Namespace Prefix](#c269)

- [C270 · PubSub With Unsubscribe Function](#c270)

- [C271 · Maximum Difference Between Observed Frequencies](#c271)

- [C272 · Toggle Item Presence in Array](#c272)

- [C273 · Find the Town Judge (Graph In/Out Degree)](#c273)

- [C274 · Move Array Element From Index To Index](#c274)

- [C275 · Find Center of Star Graph](#c275)

- [C276 · Group Consecutive Equal Items](#c276)

- [C277 · Check If Path Exists in Undirected Graph](#c277)

- [C278 · Count Connected Components (Provinces)](#c278)

- [C279 · Shortest Path in Binary Matrix](#c279)

- [C280 · Peak Index in a Mountain Array](#c280)

- [C281 · Generate Two-Letter Avatar Initials](#c281)

- [C282 · Single Element in a Sorted Array](#c282)

- [C283 · Format Number in Indian Rupee Grouping](#c283)

- [C284 · Arranging Coins Complete Staircase Rows](#c284)

- [C285 · Collect All Values for a Deep Key](#c285)

- [C286 · Check If N and Its Double Exist](#c286)

- [C287 · Sort Numeric Array Descending Safely](#c287)

- [C288 · Array Intersection With Frequencies](#c288)

- [C289 · Find Nth Largest Unique Number](#c289)

- [C290 · Ransom Note Letter Budget](#c290)

- [C291 · Digital Root (Repeated Digit Sum)](#c291)

- [C292 · Count Jewels Inside Stones](#c292)

- [C293 · Fast Integer Power (x^n)](#c293)

- [C294 · Classic FizzBuzz Sequence](#c294)

- [C295 · Count Primes Strictly Less Than N](#c295)

- [C296 · Remove All Adjacent Duplicate Chars](#c296)

- [C297 · Check Ugly Number (Only Factors 2, 3, 5)](#c297)

- [C298 · Implement Split Utility Without Regex](#c298)

- [C299 · Check Power of Three](#c299)

- [C300 · Convert Flat Array With parentId To Tree](#c300)

## Answers

### C201

**Integer Square Root (Binary Search)**

Compute `Math.floor(sqrt(x))` without calling `Math.sqrt`. Implement `mySqrt(x)` and export `{ mySqrt }`.

Level: Beginner

**English:** Binary-search largest integer whose square is no greater than the input.

**Sample solution**

```js
function mySqrt(x) {
  if (x < 2) return x;
  let l = 1,
    r = Math.floor(x / 2),
    ans = 1;
  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (m * m <= x) {
      ans = m;
      l = m + 1;
    } else r = m - 1;
  }
  return ans;
}

module.exports = { mySqrt };
```

[Problem, starter and full fixture contract](../../../exercises/problems/integer-square-root-binary-search.md)

**Hinglish:** Mid squared ko n se compare karo. Feasible mid store karke higher search karo; otherwise lower. Integer floor root milega.

### C202

**Check Prefix Match Against Array**

Implement `startsWithAny(str, prefixes)` and export `{ startsWithAny }`.

Level: Beginner

**English:** Use some over prefixes with startsWith, testing whether any candidate matches the beginning.

**Sample solution**

```js
function startsWithAny(str, prefixes) {
  return prefixes.some((p) => str.startsWith(p));
}

module.exports = { startsWithAny };
```

[Problem, starter and full fixture contract](../../../exercises/problems/check-prefix-match-against-array.md)

**Hinglish:** Prefixes list mein at least ek str.startsWith(prefix) true ho toh success; empty list false.

### C203

**Valid Perfect Square Check**

Return true if positive integer `num` is a perfect square without `Math.sqrt`. Implement `isPerfectSquare(n)` and export `{ isPerfectSquare }`.

Level: Beginner

**English:** Binary-search positive integer candidates, comparing their square with n until equal or exhausted.

**Sample solution**

```js
function isPerfectSquare(n) {
  let l = 1,
    r = n;
  while (l <= r) {
    const m = Math.floor((l + r) / 2),
      sq = m * m;
    if (sq === n) return true;
    if (sq < n) l = m + 1;
    else r = m - 1;
  }
  return false;
}

module.exports = { isPerfectSquare };
```

[Problem, starter and full fixture contract](../../../exercises/problems/valid-perfect-square-check.md)

**Hinglish:** Mid ka square compare karo; chhota toh higher candidate, bada toh lower. Exact match true, otherwise false.

### C204

**Find Longest Word in Sentence**

Implement `longestWord(str)` and export `{ longestWord }`.

Level: Beginner

**English:** Match alphanumeric word tokens and retain the first strictly longest one.

**Sample solution**

```js
function longestWord(str) {
  const words = String(str).match(/[a-zA-Z0-9]+/g) || [];
  return words.reduce((best, w) => (w.length > best.length ? w : best), '');
}

module.exports = { longestWord };
```

[Problem, starter and full fixture contract](../../../exercises/problems/find-longest-word-in-sentence.md)

**Hinglish:** Regex letters/digits wale words nikalti hai, reduce mein strict longer word hi replace karta hai. Tie pe pehla word.

### C205

**Reverse 32-bit Signed Integer**

Reverse decimal digits of signed integer `x`, returning `0` on 32-bit overflow. Implement `reverseInt(x)` and export `{ reverseInt }`.

Level: Intermediate

**English:** Reverse signed integer digits, reapply sign and reject results outside the 32-bit signed range.

**Sample solution**

```js
function reverseInt(x) {
  const sign = x < 0 ? -1 : 1;
  const r = Number(String(Math.abs(x)).split('').reverse().join('')) * sign;
  return r < -2147483648 || r > 2147483647 ? 0 : r;
}

module.exports = { reverseInt };
```

[Problem, starter and full fixture contract](../../../exercises/problems/reverse-32-bit-signed-integer.md)

**Hinglish:** Absolute digits reverse aur sign restore; -2^31..2^31-1 ke outside result 0 contract.

### C206

**Word Frequency Map**

Implement `wordFrequency(str)` and export `{ wordFrequency }`.

Level: Beginner

**English:** Lowercase text, tokenize alphanumeric words, and count occurrences by word.

**Sample solution**

```js
function wordFrequency(str) {
  const out = {};
  for (const w of String(str)
    .toLowerCase()
    .match(/[a-z0-9]+/g) || [])
    out[w] = (out[w] || 0) + 1;
  return out;
}

module.exports = { wordFrequency };
```

[Problem, starter and full fixture contract](../../../exercises/problems/word-frequency-map.md)

**Hinglish:** Text lowercase aur regex words extract; frequency dictionary each word +1. Punctuation separate hota hai.

### C207

**Fibonacci Number (O(1) Space)**

Compute the Nth Fibonacci number cleanly in O(n) time & O(1) space. Implement `fib(n)` and export `{ fib }`.

Level: Beginner

**English:** Start with the two base Fibonacci values and roll the pair n times.

**Sample solution**

```js
function fib(n) {
  if (n <= 1) return n;
  let a = 0,
    b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

module.exports = { fib };
```

[Problem, starter and full fixture contract](../../../exercises/problems/fibonacci-number-o-1-space.md)

**Hinglish:** Previous a,b se next a+b; pair update se O(1) variables mein nth Fibonacci.

### C208

**Alphanumeric Palindrome Check**

Implement `isPalindromeStr(str)` and export `{ isPalindromeStr }`.

Level: Beginner

**English:** Normalize to lowercase alphanumeric characters and compare from both ends.

**Sample solution**

```js
function isPalindromeStr(str) {
  const clean = String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}

module.exports = { isPalindromeStr };
```

[Problem, starter and full fixture contract](../../../exercises/problems/alphanumeric-palindrome-check.md)

**Hinglish:** Punctuation/spaces hatao aur case normalize karo. Left/right se chars match till center; dono match hon toh palindrome.

### C209

**N-th Tribonacci Number**

T(n) = T(n-1) + T(n-2) + T(n-3) starting `0, 1, 1`. Implement `tribonacci(n)` and export `{ tribonacci }`.

Level: Beginner

**English:** Track previous three Tribonacci values and replace them with next total.

**Sample solution**

```js
function tribonacci(n) {
  if (n === 0) return 0;
  if (n <= 2) return 1;
  let a = 0,
    b = 1,
    c = 1;
  for (let i = 3; i <= n; i++) {
    const d = a + b + c;
    a = b;
    b = c;
    c = d;
  }
  return c;
}

module.exports = { tribonacci };
```

[Problem, starter and full fixture contract](../../../exercises/problems/n-th-tribonacci-number.md)

**Hinglish:** T(n)=T(n-1)+T(n-2)+T(n-3); fixed three variables se nth result.

### C210

**Min Cost Climbing Stairs**

Compute minimum cost to reach top of stair array starting at index 0 or 1. Implement `minCostClimbingStairs(cost)` and export `{ minCostClimbingStairs }`.

Level: Beginner

**English:** For each stair endpoint, choose the cheaper arrival from previous one or two paid stairs.

**Sample solution**

```js
function minCostClimbingStairs(cost) {
  let a = 0,
    b = 0;
  for (let i = 2; i <= cost.length; i++) {
    const c = Math.min(b + cost[i - 1], a + cost[i - 2]);
    a = b;
    b = c;
  }
  return b;
}

module.exports = { minCostClimbingStairs };
```

[Problem, starter and full fixture contract](../../../exercises/problems/min-cost-climbing-stairs.md)

**Hinglish:** DP mein cost to reach step previous two path costs plus respective step fee ka min. Top tak min cost.

### C211

**Recursively Remove Undefined Keys**

Implement `stripUndefinedDeep(obj)` and export `{ stripUndefinedDeep }`.

Level: Intermediate

**English:** Walk arrays and records recursively, omitting undefined record properties while retaining other values.

**Sample solution**

```js
function stripUndefinedDeep(obj) {
  if (Array.isArray(obj)) return obj.map(stripUndefinedDeep);
  if (!obj || typeof obj !== 'object') return obj;
  const out = {};
  for (const [k, v] of Object.entries(obj))
    if (v !== undefined) out[k] = stripUndefinedDeep(v);
  return out;
}

module.exports = { stripUndefinedDeep };
```

[Problem, starter and full fixture contract](../../../exercises/problems/recursively-remove-undefined-keys.md)

**Hinglish:** Undefined object fields drop, nested object/array recursively transform. Array positions remove karne ki claim nahi.

### C212

**Target Sum With +/- Signs**

Count ways to assign `+` or `-` before each element to sum to `target`. Implement `findTargetSumWays(nums, target)` and export `{ findTargetSumWays }`.

Level: Intermediate

**English:** Count reachable signed sums by extending each prior sum with both +n and -n.

**Sample solution**

```js
function findTargetSumWays(nums, target) {
  let dp = new Map([[0, 1]]);
  for (const n of nums) {
    const next = new Map();
    for (const [s, cnt] of dp) {
      next.set(s + n, (next.get(s + n) || 0) + cnt);
      next.set(s - n, (next.get(s - n) || 0) + cnt);
    }
    dp = next;
  }
  return dp.get(target) || 0;
}

module.exports = { findTargetSumWays };
```

[Problem, starter and full fixture contract](../../../exercises/problems/target-sum-with-signs.md)

**Hinglish:** DP Map sum->ways. Har number se plus aur minus new sums, same sum ke ways accumulate; target count.

### C213

**Implement Promise Sleep Helper**

Implement `sleep(ms)` and export `{ sleep }`.

Level: Beginner

**English:** Wrap setTimeout in a promise resolving after the given delay.

**Sample solution**

```js
async function sleep(ms) {
  return new Promise((r) => setTimeout(() => r(ms), ms));
}

module.exports = { sleep };
```

[Problem, starter and full fixture contract](../../../exercises/problems/implement-promise-sleep-helper.md)

**Hinglish:** Promise executor timer set karta hai; await sleep se current async function pause, thread block nahi.

### C214

**Word Search in 2D Character Board**

Return true if `word` exists sequentially in adjacent horizontal/vertical grid cells. Implement `existWord(board, word)` and export `{ existWord }`.

Level: Intermediate

**English:** Search board with DFS from candidate first-letter cells, remembering visited cells and backtracking.

**Sample solution**

```js
function existWord(board, word) {
  const R = board.length,
    C = board[0].length;
  function dfs(r, c, i) {
    if (i === word.length) return true;
    if (r < 0 || c < 0 || r >= R || c >= C || board[r][c] !== word[i]) return false;
    const tmp = board[r][c];
    board[r][c] = '#';
    const ok =
      dfs(r + 1, c, i + 1) ||
      dfs(r - 1, c, i + 1) ||
      dfs(r, c + 1, i + 1) ||
      dfs(r, c - 1, i + 1);
    board[r][c] = tmp;
    return ok;
  }
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) if (dfs(r, c, 0)) return true;
  return false;
}

module.exports = { existWord };
```

[Problem, starter and full fixture contract](../../../exercises/problems/word-search-in-2d-character-board.md)

**Hinglish:** Word char match par four neighbors recurse without reusing cell. Fail par visited undo; full word matched true.

### C215

**Memoize Concurrent Async Promises**

Implement `memoizeAsync(fn)` and export `{ memoizeAsync }`.

Level: Advanced

**English:** Cache in-flight promises keyed by serialized arguments and remove rejected entries for retry.

**Sample solution**

```js
function memoizeAsync(fn) {
  const cache = new Map();
  return (...args) => {
    const k = JSON.stringify(args);
    if (!cache.has(k)) {
      const p = Promise.resolve()
        .then(() => fn(...args))
        .catch((e) => {
          cache.delete(k);
          throw e;
        });
      cache.set(k, p);
    }
    return cache.get(k);
  };
}

module.exports = { memoizeAsync };
```

[Problem, starter and full fixture contract](../../../exercises/problems/memoize-concurrent-async-promises.md)

**Hinglish:** Concurrent same args same promise share karte hain; failure par cache delete so future retry possible.

### C216

**Generate Pascal's Triangle Rows**

Return the first `numRows` of Pascal's triangle. Implement `generatePascal(rows)` and export `{ generatePascal }`.

Level: Beginner

**English:** Build each Pascal row from adjacent values in the previous row, keeping edge ones.

**Sample solution**

```js
function generatePascal(rows) {
  const out = [];
  for (let i = 0; i < rows; i++) {
    const r = new Array(i + 1).fill(1);
    for (let j = 1; j < i; j++) r[j] = out[i - 1][j - 1] + out[i - 1][j];
    out.push(r);
  }
  return out;
}

module.exports = { generatePascal };
```

[Problem, starter and full fixture contract](../../../exercises/problems/generate-pascal-s-triangle-rows.md)

**Hinglish:** First/last 1; interior previous row ke do adjacent terms sum. Requested rows collect.

### C217

**Async Left-to-Right Pipe**

Implement `pipeAsync(...fns)` and export `{ pipeAsync }`.

Level: Intermediate

**English:** Pass resolved output from each asynchronous step into the next using await.

**Sample solution**

```js
function pipeAsync(...fns) {
  return async (init) => {
    let acc = init;
    for (const fn of fns) acc = await fn(acc);
    return acc;
  };
}

module.exports = { pipeAsync };
```

[Problem, starter and full fixture contract](../../../exercises/problems/async-left-to-right-pipe.md)

**Hinglish:** Async pipe har fn(current) ko sequentially await karta hai. Previous step ka resolved result agle step ka input banta hai.

### C218

**Find All Numbers Appearing Twice**

Given values in `[1..n]`, return integers that appear twice. Implement `findDuplicates(nums)` and export `{ findDuplicates }`.

Level: Intermediate

**English:** Use values in 1..n as indices; negate their indexed markers, reporting a value when its marker is already negative.

**Sample solution**

```js
function findDuplicates(nums) {
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    const idx = Math.abs(nums[i]) - 1;
    if (nums[idx] < 0) res.push(idx + 1);
    else nums[idx] = -nums[idx];
  }
  return res;
}

module.exports = { findDuplicates };
```

[Problem, starter and full fixture contract](../../../exercises/problems/find-all-numbers-appearing-twice.md)

**Hinglish:** Absolute value se index=value-1 nikalo. Marker pehle negative ho toh repeated value, warna negate karo. Input in-place mutate hota hai.

### C219

**Process Items in Async Batches**

Implement `batchAsync(items, size, fn)` and export `{ batchAsync }`.

Level: Intermediate

**English:** Split items into fixed-size groups, await parallel results within each group, and append in order.

**Sample solution**

```js
async function batchAsync(items, size, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += size) {
    const part = await Promise.all(items.slice(i, i + size).map(fn));
    out.push(...part);
  }
  return out;
}

module.exports = { batchAsync };
```

[Problem, starter and full fixture contract](../../../exercises/problems/process-items-in-async-batches.md)

**Hinglish:** Batch slice par Promise.all simultaneous mapping; next batch tab start jab current complete, output original order.

### C220

**Find All Missing Numbers in 1..N**

Return all integers in `[1..n]` absent from array. Implement `findDisappearedNumbers(nums)` and export `{ findDisappearedNumbers }`.

Level: Beginner

**English:** Identify expected numbers in 1..n not present in input using membership or marked positions.

**Sample solution**

```js
function findDisappearedNumbers(nums) {
  const set = new Set(nums),
    out = [];
  for (let i = 1; i <= nums.length; i++) if (!set.has(i)) out.push(i);
  return out;
}

module.exports = { findDisappearedNumbers };
```

[Problem, starter and full fixture contract](../../../exercises/problems/find-all-missing-numbers-in-1-n.md)

**Hinglish:** Input presence track karo; 1 se n tak absent values output list. Duplicate visits missing count alter nahi.

### C221

**Implement Prefix Trie Store**

Implement `createTrie()` and export `{ createTrie }`.

Level: Advanced

**English:** Insert characters along nested trie nodes and mark word ends; prefix queries stop after traversed prefix.

**Sample solution**

```js
function createTrie() {
  const root = {};
  return {
    insert(w) {
      let n = root;
      for (const c of w) {
        n[c] ||= {};
        n = n[c];
      }
      n.$ = true;
    },
    startsWith(p) {
      let n = root;
      for (const c of p) {
        if (!n[c]) return false;
        n = n[c];
      }
      return true;
    },
    has(w) {
      let n = root;
      for (const c of w) {
        if (!n[c]) return false;
        n = n[c];
      }
      return !!n.$;
    },
  };
}

module.exports = { createTrie };
```

[Problem, starter and full fixture contract](../../../exercises/problems/implement-prefix-trie-store.md)

**Hinglish:** Har char child node, complete word terminal marker. Prefix exists means traversal success, exact word ke liye marker.

### C222

**Max Sum of Subarray Size K**

Find maximum sum of any contiguous subarray of exact size `k`. Implement `maxSumSubarrayK(nums, k)` and export `{ maxSumSubarrayK }`.

Level: Beginner

**English:** Use a fixed k-length rolling window to maintain maximum sum.

**Sample solution**

```js
function maxSumSubarrayK(nums, k) {
  if (nums.length < k) return 0;
  let s = 0;
  for (let i = 0; i < k; i++) s += nums[i];
  let best = s;
  for (let i = k; i < nums.length; i++) {
    s += nums[i] - nums[i - k];
    best = Math.max(best, s);
  }
  return best;
}

module.exports = { maxSumSubarrayK };
```

[Problem, starter and full fixture contract](../../../exercises/problems/max-sum-of-subarray-size-k.md)

**Hinglish:** First k sum, next value add aur outgoing subtract; har window ka largest sum compare.

### C223

**Minimum Size Subarray With Sum ≥ Target**

Return minimal length of contiguous subarray summing to `>= target`, else `0`. Implement `minSubArrayLen(target, nums)` and export `{ minSubArrayLen }`.

Level: Intermediate

**English:** Expand positive-number window until sum reaches target, then shrink to minimize length.

**Sample solution**

```js
function minSubArrayLen(target, nums) {
  let l = 0,
    sum = 0,
    best = Infinity;
  for (let r = 0; r < nums.length; r++) {
    sum += nums[r];
    while (sum >= target) {
      best = Math.min(best, r - l + 1);
      sum -= nums[l++];
    }
  }
  return best === Infinity ? 0 : best;
}

module.exports = { minSubArrayLen };
```

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-size-subarray-with-sum-target.md)

**Hinglish:** Right add; sum >=target par left remove karte hue shortest length save. No valid window contract 0.

### C224

**Sliding Window Rate Limiter**

Implement `createRateLimiter(limit, windowMs)` and export `{ createRateLimiter }`.

Level: Advanced

**English:** Maintain recent timestamps per ID; discard expired ones and reject calls at the limit.

**Sample solution**

```js
function createRateLimiter(limit, windowMs) {
  const hits = new Map();
  return (id, now = Date.now()) => {
    const list = (hits.get(id) || []).filter((t) => now - t < windowMs);
    if (list.length >= limit) {
      hits.set(id, list);
      return false;
    }
    list.push(now);
    hits.set(id, list);
    return true;
  };
}

module.exports = { createRateLimiter };
```

[Problem, starter and full fixture contract](../../../exercises/problems/sliding-window-rate-limiter.md)

**Hinglish:** Har key ke timestamps window se purane filter; count limit reach toh false, allowed par current time store.

### C225

**Fruit Into Baskets (At Most 2 Types)**

Find longest contiguous subarray containing at most 2 distinct values. Implement `totalFruit(fruits)` and export `{ totalFruit }`.

Level: Intermediate

**English:** Keep a sliding window with counts of at most two value types, removing from left on third type.

**Sample solution**

```js
function totalFruit(fruits) {
  const map = new Map();
  let l = 0,
    best = 0;
  for (let r = 0; r < fruits.length; r++) {
    map.set(fruits[r], (map.get(fruits[r]) || 0) + 1);
    while (map.size > 2) {
      const v = fruits[l++];
      map.set(v, map.get(v) - 1);
      if (!map.get(v)) map.delete(v);
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { totalFruit };
```

[Problem, starter and full fixture contract](../../../exercises/problems/fruit-into-baskets-at-most-2-types.md)

**Hinglish:** Fruit types frequency Map; third unique aaye toh left shrink until only two. Largest valid length.

### C226

**Resolve Task Dependency Order**

Implement `resolveOrder(deps)` and export `{ resolveOrder }`.

Level: Advanced

**English:** Depth-first visit each dependency before its task using visited and visiting sets; throw on a back edge.

**Sample solution**

```js
function resolveOrder(deps) {
  const res = [],
    visited = new Set(),
    visiting = new Set();
  function dfs(n) {
    if (visiting.has(n)) throw new Error('Cycle');
    if (visited.has(n)) return;
    visiting.add(n);
    for (const d of deps[n] || []) dfs(d);
    visiting.delete(n);
    visited.add(n);
    res.push(n);
  }
  for (const k of Object.keys(deps)) dfs(k);
  return res;
}

module.exports = { resolveOrder };
```

[Problem, starter and full fixture contract](../../../exercises/problems/resolve-task-dependency-order.md)

**Hinglish:** DFS mein dependency pehle resolve karo. visiting Set mein current node dobara mila toh cycle error; visited task repeat mat karo.

### C227

**Max Consecutive Ones III (Flip K Zeros)**

Return longest subarray of 1s possible by flipping at most `k` zeros. Implement `longestOnes(nums, k)` and export `{ longestOnes }`.

Level: Intermediate

**English:** Count zeroes in a moving window, shrink whenever more than k zeroes require flipping.

**Sample solution**

```js
function longestOnes(nums, k) {
  let l = 0,
    zeros = 0,
    best = 0;
  for (let r = 0; r < nums.length; r++) {
    if (nums[r] === 0) zeros++;
    while (zeros > k) if (nums[l++] === 0) zeros--;
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { longestOnes };
```

[Problem, starter and full fixture contract](../../../exercises/problems/max-consecutive-ones-iii-flip-k-zeros.md)

**Hinglish:** Ones streak with up to k zero flips: right expand, zeros>k par left remove, max valid window.

### C228

**Express-Style Async Middleware Runner**

Implement `runMiddlewares(ctx, mws)` and export `{ runMiddlewares }`.

Level: Advanced

**English:** Compose middleware through recursive dispatch with a guarded next callback.

**Sample solution**

```js
async function runMiddlewares(ctx, mws) {
  let index = -1;
  async function dispatch(i) {
    if (i <= index) throw new Error('next called twice');
    index = i;
    const fn = mws[i];
    if (!fn) return ctx;
    await fn(ctx, () => dispatch(i + 1));
    return ctx;
  }
  return dispatch(0);
}

module.exports = { runMiddlewares };
```

[Problem, starter and full fixture contract](../../../exercises/problems/express-style-async-middleware-runner.md)

**Hinglish:** Middleware ctx aur next accept karta hai; await next se downstream run, repeated next same dispatch index error.

### C229

**Check Subsequence Order**

Return true if `s` is a subsequence of `t`. Implement `isSubsequence(s, t)` and export `{ isSubsequence }`.

Level: Beginner

**English:** Advance subsequence pointer only when a matching character is encountered in the larger string.

**Sample solution**

```js
function isSubsequence(s, t) {
  let i = 0,
    j = 0;
  while (i < s.length && j < t.length) {
    if (s[i] === t[j]) i++;
    j++;
  }
  return i === s.length;
}

module.exports = { isSubsequence };
```

[Problem, starter and full fixture contract](../../../exercises/problems/check-subsequence-order.md)

**Hinglish:** Main string scan, desired next char match toh pointer++. All target chars order mein mile toh true.

### C230

**Finite State Machine Runner**

Implement `createMachine(config)` and export `{ createMachine }`.

Level: Intermediate

**English:** Store current state and lookup an allowed next-state transition for each event.

**Sample solution**

```js
function createMachine(config) {
  let state = config.initial;
  return {
    get: () => state,
    send: (ev) => {
      const next = config.states[state]?.on?.[ev];
      if (next) state = next;
      return state;
    },
  };
}

module.exports = { createMachine };
```

[Problem, starter and full fixture contract](../../../exercises/problems/finite-state-machine-runner.md)

**Hinglish:** Machine initial state closure mein, event send par config[state].on[event] valid ho toh update; unknown event state same.

### C231

**Valid Palindrome After At Most 1 Deletion**

Check if `s` can become palindrome by deleting at most one character. Implement `validPalindromeII(s)` and export `{ validPalindromeII }`.

Level: Beginner

**English:** Scan inward and at first mismatch test whether skipping either offending character leaves a palindrome.

**Sample solution**

```js
function validPalindromeII(s) {
  const chk = (l, r) => {
    while (l < r) if (s[l++] !== s[r--]) return false;
    return true;
  };
  let l = 0,
    r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) return chk(l + 1, r) || chk(l, r - 1);
    l++;
    r--;
  }
  return true;
}

module.exports = { validPalindromeII };
```

[Problem, starter and full fixture contract](../../../exercises/problems/valid-palindrome-after-at-most-1-deletion.md)

**Hinglish:** Two pointers match. Ek mismatch par left+1 ya right-1 substring palindrome check; at most one deletion.

### C232

**Mini Dependency Injection Container**

Implement `createContainer()` and export `{ createContainer }`.

Level: Intermediate

**English:** Register factories in a Map and lazily cache their resolved instances.

**Sample solution**

```js
function createContainer() {
  const regs = new Map(),
    inst = new Map();
  return {
    register: (k, fn) => regs.set(k, fn),
    resolve(k) {
      if (!inst.has(k)) {
        const fn = regs.get(k);
        if (!fn) throw new Error('Missing ' + k);
        inst.set(k, fn(this));
      }
      return inst.get(k);
    },
  };
}

module.exports = { createContainer };
```

[Problem, starter and full fixture contract](../../../exercises/problems/mini-dependency-injection-container.md)

**Hinglish:** resolve key missing instance par registered factory run, result cache. Missing registration error; singleton-style simplified container.

### C233

**Backspace String Compare**

Compare two strings where `#` represents backspace deletion. Implement `backspaceCompare(s, t)` and export `{ backspaceCompare }`.

Level: Beginner

**English:** Process each string using a stack where backspace removes previous surviving character, then compare results.

**Sample solution**

```js
function backspaceCompare(s, t) {
  const build = (x) => {
    const st = [];
    for (const c of x)
      if (c === '#') st.pop();
      else st.push(c);
    return st.join('');
  };
  return build(s) === build(t);
}

module.exports = { backspaceCompare };
```

[Problem, starter and full fixture contract](../../../exercises/problems/backspace-string-compare.md)

**Hinglish:** '#' aate hi stack pop; normal char push. End strings compare toh same edited text check.

### C234

**Dynamic URL Path Param Matcher**

Implement `matchRoute(pattern, path)` and export `{ matchRoute }`.

Level: Intermediate

**English:** Split path and pattern into segments; static segments must match and colon segments capture params.

**Sample solution**

```js
function matchRoute(pattern, path) {
  const pParts = pattern.split('/').filter(Boolean),
    uParts = path.split('/').filter(Boolean);
  if (pParts.length !== uParts.length) return null;
  const params = {};
  for (let i = 0; i < pParts.length; i++) {
    if (pParts[i].startsWith(':')) params[pParts[i].slice(1)] = uParts[i];
    else if (pParts[i] !== uParts[i]) return null;
  }
  return params;
}

module.exports = { matchRoute };
```

[Problem, starter and full fixture contract](../../../exercises/problems/dynamic-url-path-param-matcher.md)

**Hinglish:** Segments ki count same chahiye; :id se parameter value capture karo. Static segment mismatch ho toh null, otherwise params object.

### C235

**Simplify Unix File Path**

Convert absolute Unix path into canonical simplified path. Implement `simplifyPath(path)` and export `{ simplifyPath }`.

Level: Intermediate

**English:** Use a stack of path components, ignoring dot/empty and popping for dot-dot.

**Sample solution**

```js
function simplifyPath(path) {
  const st = [];
  for (const p of path.split('/')) {
    if (p === '..') st.pop();
    else if (p && p !== '.') st.push(p);
  }
  return '/' + st.join('/');
}

module.exports = { simplifyPath };
```

[Problem, starter and full fixture contract](../../../exercises/problems/simplify-unix-file-path.md)

**Hinglish:** Unix path split '/'; '.' ignore, '..' previous directory pop, others push. Root slash se rebuild normalized path.

### C236

**Validate Stack Push/Pop Sequences**

Return true if `popped` sequence can result from pushing `pushed`. Implement `validateStackSequences(pushed, popped)` and export `{ validateStackSequences }`.

Level: Intermediate

**English:** Simulate pushes and pop matching desired sequence items as soon as stack top agrees.

**Sample solution**

```js
function validateStackSequences(pushed, popped) {
  const st = [];
  let j = 0;
  for (const x of pushed) {
    st.push(x);
    while (st.length && st[st.length - 1] === popped[j]) {
      st.pop();
      j++;
    }
  }
  return j === popped.length;
}

module.exports = { validateStackSequences };
```

[Problem, starter and full fixture contract](../../../exercises/problems/validate-stack-push-pop-sequences.md)

**Hinglish:** Each pushed value stack par, while top equals next popped value pop. Entire sequence processed toh valid.

### C237

**Sliding Window Subarrays**

Implement `windows(arr, k)` and export `{ windows }`.

Level: Beginner

**English:** Enumerate each consecutive k-element slice; reject window sizes outside the array bounds.

**Sample solution**

```js
function windows(arr, k) {
  if (k <= 0 || k > arr.length) return [];
  const out = [];
  for (let i = 0; i <= arr.length - k; i++) out.push(arr.slice(i, i + k));
  return out;
}

module.exports = { windows };
```

[Problem, starter and full fixture contract](../../../exercises/problems/sliding-window-subarrays.md)

**Hinglish:** i=0..length-k tak k-length slices push. k<=0 ya k>length par [].

### C238

**Lemonade Change Exact Tender**

Determine if exact change can be returned to every $5/$10/$20 customer. Implement `lemonadeChange(bills)` and export `{ lemonadeChange }`.

Level: Beginner

**English:** Track five- and ten-dollar bills; make change for each payment greedily with available denominations.

**Sample solution**

```js
function lemonadeChange(bills) {
  let fives = 0,
    tens = 0;
  for (const b of bills) {
    if (b === 5) fives++;
    else if (b === 10) {
      if (!fives--) return false;
      tens++;
    } else {
      if (tens > 0 && fives > 0) {
        tens--;
        fives--;
      } else if (fives >= 3) fives -= 3;
      else return false;
    }
  }
  return true;
}

module.exports = { lemonadeChange };
```

[Problem, starter and full fixture contract](../../../exercises/problems/lemonade-change-exact-tender.md)

**Hinglish:** Queue payment order maintain. 10 ke liye 5 return; 20 par 10+5 prefer else 3 five; unavailable false.

### C239

**Add Two Binary Strings**

Implement `addBinary(a, b)` and export `{ addBinary }`.

Level: Intermediate

**English:** Add binary digits from right to left with carry, building reversed result then correcting order.

**Sample solution**

```js
function addBinary(a, b) {
  let i = a.length - 1,
    j = b.length - 1,
    carry = 0,
    res = '';
  while (i >= 0 || j >= 0 || carry) {
    const sum = (i >= 0 ? +a[i--] : 0) + (j >= 0 ? +b[j--] : 0) + carry;
    res = (sum % 2) + res;
    carry = Math.floor(sum / 2);
  }
  return res;
}

module.exports = { addBinary };
```

[Problem, starter and full fixture contract](../../../exercises/problems/add-two-binary-strings.md)

**Hinglish:** Last bits plus carry sum, sum%2 output bit aur floor(sum/2) carry. Dono strings aur carry finish tak.

### C240

**Assign Cookies Maximize Content Children**

Maximize children satisfied when cookie `s[j] >= g[i]`. Implement `findContentChildren(g, s)` and export `{ findContentChildren }`.

Level: Beginner

**English:** Sort appetites and cookies ascending; match the smallest satisfying cookie to each child.

**Sample solution**

```js
function findContentChildren(g, s) {
  const sg = [...g].sort((a, b) => a - b),
    ss = [...s].sort((a, b) => a - b);
  let i = 0,
    j = 0;
  while (i < sg.length && j < ss.length) {
    if (ss[j] >= sg[i]) i++;
    j++;
  }
  return i;
}

module.exports = { findContentChildren };
```

[Problem, starter and full fixture contract](../../../exercises/problems/assign-cookies-maximize-content-children.md)

**Hinglish:** Smallest acceptable cookie se child satisfy karo; too-small cookies skip. Har satisfied child ka count badhao, greedy maximum milega.

### C241

**Implement Practice implementation of trimString**

Implement `trimStr(s)` and export `{ trimStr }`.

Level: Beginner

**English:** Remove leading and trailing whitespace with anchored regex replacements.

**Sample solution**

```js
function trimStr(s) {
  return String(s).replace(/^\s+|\s+$/g, '');
}

module.exports = { trimStr };
```

[Problem, starter and full fixture contract](../../../exercises/problems/implement-practice-implementation-of-trimstring.md)

**Hinglish:** Regex start/end whitespace remove; beech ke spaces preserved. String conversion se input contract.

### C242

**Can Place N Non-Adjacent Flowers**

Return true if `n` new flowers can be planted without two adjacent 1s. Implement `canPlaceFlowers(bed, n)` and export `{ canPlaceFlowers }`.

Level: Beginner

**English:** Scan flowerbed, planting only if current and adjacent positions free; count possible placements.

**Sample solution**

```js
function canPlaceFlowers(bed, n) {
  const a = [...bed];
  let cnt = 0;
  for (let i = 0; i < a.length; i++)
    if (
      a[i] === 0 &&
      (i === 0 || a[i - 1] === 0) &&
      (i === a.length - 1 || a[i + 1] === 0)
    ) {
      a[i] = 1;
      cnt++;
    }
  return cnt >= n;
}

module.exports = { canPlaceFlowers };
```

[Problem, starter and full fixture contract](../../../exercises/problems/can-place-n-non-adjacent-flowers.md)

**Hinglish:** Empty spot aur neighbors 0/out-of-bound hon toh plant mark. Immediate adjacent future placement prevented.

### C243

**Implement String Repeat Practice implementation of**

Implement `repeatStr(s, count)` and export `{ repeatStr }`.

Level: Beginner

**English:** Repeat-string implementation concatenates the original text count times.

**Sample solution**

```js
function repeatStr(s, count) {
  let out = '';
  for (let i = 0; i < count; i++) out += s;
  return out;
}

module.exports = { repeatStr };
```

[Problem, starter and full fixture contract](../../../exercises/problems/implement-string-repeat-practice-implementation-of.md)

**Hinglish:** Loop count baar s append. Valid nonnegative integer count contract; built-in repeat ki full RangeError semantics nahi.

### C244

**Car Fleet Arrival Groups**

Count car fleets arriving at `target` given positions and speeds. Implement `carFleet(target, pos, speed)` and export `{ carFleet }`.

Level: Intermediate

**English:** Sort cars by decreasing starting position and compare arrival times to the fleet in front.

**Sample solution**

```js
function carFleet(target, pos, speed) {
  const cars = pos
    .map((p, i) => [p, (target - p) / speed[i]])
    .sort((a, b) => b[0] - a[0]);
  let fleets = 0,
    slow = 0;
  for (const [, t] of cars)
    if (t > slow) {
      fleets++;
      slow = t;
    }
  return fleets;
}

module.exports = { carFleet };
```

[Problem, starter and full fixture contract](../../../exercises/problems/car-fleet-arrival-groups.md)

**Hinglish:** Target ke nearest se scan; current arrival time front fleet se late ho toh new fleet, else catch existing.

### C245

**Implement String padStart Practice implementation of**

Implement `padLeft(s, targetLen, fill = ' ')` and export `{ padLeft }`.

Level: Beginner

**English:** Build enough repeated fill text, slice exact required prefix, prepend to original string.

**Sample solution**

```js
function padLeft(s, targetLen, fill = ' ') {
  let str = String(s);
  if (str.length >= targetLen) return str;
  const padLen = targetLen - str.length;
  let prefix = '';
  while (prefix.length < padLen) prefix += fill;
  return prefix.slice(0, padLen) + str;
}

module.exports = { padLeft };
```

[Problem, starter and full fixture contract](../../../exercises/problems/implement-string-padstart-practice-implementation-of.md)

**Hinglish:** TargetLen-currentLen pad length; fill repeat until sufficient aur exact prefix slice. Nonempty fill contract.

### C246

**Transpose 2D Matrix**

Return transpose of an m×n 2D matrix. Implement `transpose(m)` and export `{ transpose }`.

Level: Beginner

**English:** Build columns as rows by reading matrix[row][column] for every coordinate.

**Sample solution**

```js
function transpose(m) {
  const R = m.length,
    C = m[0].length,
    out = Array.from({ length: C }, () => new Array(R));
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) out[c][r] = m[r][c];
  return out;
}

module.exports = { transpose };
```

[Problem, starter and full fixture contract](../../../exercises/problems/transpose-2d-matrix.md)

**Hinglish:** Transpose mein positions swap: new row corresponding original column. Rectangular dimension reverse ho jati hai.

### C247

**Reverse Array In-Place Without .reverse()**

Implement `reverseInPlace(arr)` and export `{ reverseInPlace }`.

Level: Beginner

**English:** Swap symmetric array positions with two pointers until they meet.

**Sample solution**

```js
function reverseInPlace(arr) {
  let l = 0,
    r = arr.length - 1;
  while (l < r) {
    [arr[l], arr[r]] = [arr[r], arr[l]];
    l++;
    r--;
  }
  return arr;
}

module.exports = { reverseInPlace };
```

[Problem, starter and full fixture contract](../../../exercises/problems/reverse-array-in-place-without-reverse.md)

**Hinglish:** Left/right end elements swap karo aur pointers andar move karo. Same array reverse ho jayegi bina reverse method ke.

### C248

**Matrix Diagonal Sum**

Sum primary and secondary diagonals of square matrix without double counting center. Implement `diagonalSum(m)` and export `{ diagonalSum }`.

Level: Beginner

**English:** Sum both diagonal index positions while ensuring odd center contributes only once.

**Sample solution**

```js
function diagonalSum(m) {
  let s = 0,
    n = m.length;
  for (let i = 0; i < n; i++) {
    s += m[i][i];
    if (i !== n - 1 - i) s += m[i][n - 1 - i];
  }
  return s;
}

module.exports = { diagonalSum };
```

[Problem, starter and full fixture contract](../../../exercises/problems/matrix-diagonal-sum.md)

**Hinglish:** Primary [i][i], secondary [i][n-1-i]. Same center index ho toh once add.

### C249

**Sum Even Numbers in Nested Array**

Implement `sumNestedEvens(arr)` and export `{ sumNestedEvens }`.

Level: Beginner

**English:** Recursively traverse nested arrays, accumulating only even numeric leaves.

**Sample solution**

```js
function sumNestedEvens(arr) {
  let s = 0;
  for (const x of arr)
    s += Array.isArray(x)
      ? sumNestedEvens(x)
      : typeof x === 'number' && x % 2 === 0
        ? x
        : 0;
  return s;
}

module.exports = { sumNestedEvens };
```

[Problem, starter and full fixture contract](../../../exercises/problems/sum-even-numbers-in-nested-array.md)

**Hinglish:** Array nested ho toh values recursively process; number divisible by 2 sum mein, others ignore.

### C250

**Flood Fill 2D Pixel Grid**

Recolor connected 4-directional region starting at `(sr, sc)` to `color`. Implement `floodFill(img, sr, sc, color)` and export `{ floodFill }`.

Level: Beginner

**English:** Flood-fill connected cells of the original color using traversal, marking them new color.

**Sample solution**

```js
function floodFill(img, sr, sc, color) {
  const g = img.map((r) => [...r]),
    orig = g[sr][sc];
  if (orig === color) return g;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] !== orig)
      return;
    g[r][c] = color;
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }
  dfs(sr, sc);
  return g;
}

module.exports = { floodFill };
```

[Problem, starter and full fixture contract](../../../exercises/problems/flood-fill-2d-pixel-grid.md)

**Hinglish:** Starting color save karo; matching four-neighbor cells nayi color se recolor. Old aur new same hon toh repeat traversal avoid.

### C251

**Count Target Value Occurrences**

Implement `countVal(arr, target)` and export `{ countVal }`.

Level: Beginner

**English:** Count array values strictly matching the target.

**Sample solution**

```js
function countVal(arr, target) {
  return arr.reduce((c, x) => c + (Object.is(x, target) ? 1 : 0), 0);
}

module.exports = { countVal };
```

[Problem, starter and full fixture contract](../../../exercises/problems/count-target-value-occurrences.md)

**Hinglish:** Every occurrence scan karke value===target par counter increment; nonmatches ignore.

### C252

**Max Area of Island**

Find area of largest island of 1s in binary grid. Implement `maxAreaOfIsland(grid)` and export `{ maxAreaOfIsland }`.

Level: Intermediate

**English:** Traverse each unseen land component, count its cells and retain maximum area.

**Sample solution**

```js
function maxAreaOfIsland(grid) {
  const g = grid.map((r) => [...r]);
  let best = 0;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] !== 1)
      return 0;
    g[r][c] = 0;
    return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);
  }
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++)
      if (g[r][c] === 1) best = Math.max(best, dfs(r, c));
  return best;
}

module.exports = { maxAreaOfIsland };
```

[Problem, starter and full fixture contract](../../../exercises/problems/max-area-of-island.md)

**Hinglish:** Four-neighbor connected 1s ko visit mark karo aur size count. Har island ka largest count area answer hai.

### C253

**Prefix All Keys in Object**

Implement `prefixKeys(obj, prefix)` and export `{ prefixKeys }`.

Level: Beginner

**English:** Build a new shallow object with the supplied prefix prepended to each own enumerable string key.

**Sample solution**

```js
function prefixKeys(obj, prefix) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[prefix + k] = v;
  return out;
}

module.exports = { prefixKeys };
```

[Problem, starter and full fixture contract](../../../exercises/problems/prefix-all-keys-in-object.md)

**Hinglish:** Object.entries ke har top-level key ke aage prefix jodo. Value same reference rehti hai; nested keys change nahi.

### C254

**Sum of Left Leaves in Binary Tree**

Sum values of all left leaves in binary tree `{ val, left, right }`. Implement `sumOfLeftLeaves(root)` and export `{ sumOfLeftLeaves }`.

Level: Beginner

**English:** Walk the binary tree, adding a leaf value only when it is reached as a left child.

**Sample solution**

```js
function sumOfLeftLeaves(root) {
  if (!root) return 0;
  let s = 0;
  if (root.left && !root.left.left && !root.left.right) s += root.left.val;
  return s + sumOfLeftLeaves(root.left) + sumOfLeftLeaves(root.right);
}

module.exports = { sumOfLeftLeaves };
```

[Problem, starter and full fixture contract](../../../exercises/problems/sum-of-left-leaves-in-binary-tree.md)

**Hinglish:** Left child leaf check (no child). Root/rightness ke leaves add nahi, remaining subtrees traverse.

### C255

**Filter Object Keys By Predicate**

Implement `filterObject(obj, pred)` and export `{ filterObject }`.

Level: Beginner

**English:** Use an entry predicate to copy matching object properties into a new record.

**Sample solution**

```js
function filterObject(obj, pred) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) if (pred(v, k)) out[k] = v;
  return out;
}

module.exports = { filterObject };
```

[Problem, starter and full fixture contract](../../../exercises/problems/filter-object-keys-by-predicate.md)

**Hinglish:** Callback key/value decide kare retain ya skip. Matching properties output mein same values.

### C256

**Check Symmetric Mirror Tree**

Determine if binary tree `{ val, left, right }` is a mirror of itself. Implement `isSymmetric(root)` and export `{ isSymmetric }`.

Level: Beginner

**English:** Check two subtrees as mirrors: left-left against right-right and left-right against right-left.

**Sample solution**

```js
function isSymmetric(root) {
  const mir = (a, b) => {
    if (!a && !b) return true;
    if (!a || !b || a.val !== b.val) return false;
    return mir(a.left, b.right) && mir(a.right, b.left);
  };
  return !root || mir(root.left, root.right);
}

module.exports = { isSymmetric };
```

[Problem, starter and full fixture contract](../../../exercises/problems/check-symmetric-mirror-tree.md)

**Hinglish:** Symmetry ke liye roots same value aur opposite sides mirrored; null shapes bhi match.

### C257

**Count Total Keys Across Nested Objects**

Implement `countAllKeys(obj)` and export `{ countAllKeys }`.

Level: Intermediate

**English:** Count keys of plain records recursively; return zero for arrays and primitive values under this contract.

**Sample solution**

```js
function countAllKeys(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return 0;
  let c = 0;
  for (const [k, v] of Object.entries(obj)) c += 1 + countAllKeys(v);
  return c;
}

module.exports = { countAllKeys };
```

[Problem, starter and full fixture contract](../../../exercises/problems/count-total-keys-across-nested-objects.md)

**Hinglish:** Object keys count mein 1 add per entry aur record-valued child recurse. Arrays aur primitives ko skip karta hai.

### C258

**Root-to-Leaf Path Sum Equals Target**

Return true if tree has a root-to-leaf path summing to `target`. Implement `hasPathSum(root, target)` and export `{ hasPathSum }`.

Level: Beginner

**English:** Subtract node value from remaining target and accept only at a leaf with zero remainder.

**Sample solution**

```js
function hasPathSum(root, target) {
  if (!root) return false;
  if (!root.left && !root.right) return root.val === target;
  return (
    hasPathSum(root.left, target - root.val) ||
    hasPathSum(root.right, target - root.val)
  );
}

module.exports = { hasPathSum };
```

[Problem, starter and full fixture contract](../../../exercises/problems/root-to-leaf-path-sum-equals-target.md)

**Hinglish:** Root-to-leaf path mein node values target se subtract; leaf par balance zero toh true. Intermediate zero enough nahi.

### C259

**Async Retry With Fixed Delay**

Retry an asynchronous operation up to the requested retry count, waiting the fixed delay between failures. Implement retryDelay(fn, retries, delayMs).

Level: Intermediate

**English:** Retry after a fixed timer delay until attempts are exhausted; propagate final rejection.

**Sample solution**

```js
async function retryDelay(fn, retries, delayMs) {
  return (async () => {
    for (let i = 0; ; i++) {
      try {
        return await fn();
      } catch (e) {
        if (i >= retries) throw e;
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  })();
}

module.exports = { retryDelay };
```

[Problem, starter and full fixture contract](../../../exercises/problems/async-retry-with-delay-backoff.md)

**Hinglish:** fn fail ho toh configured delay await, phir next try. Ye fixed delay implementation hai, exponential backoff nahi.

### C260

**Kth Smallest Value in BST**

Find the `k`th smallest value in BST `{ val, left, right }` using inorder traversal. Implement `kthSmallestBST(root, k)` and export `{ kthSmallestBST }`.

Level: Intermediate

**English:** Inorder traverse BST in ascending order and identify kth visited node.

**Sample solution**

```js
function kthSmallestBST(root, k) {
  const st = [];
  let cur = root;
  while (cur || st.length) {
    while (cur) {
      st.push(cur);
      cur = cur.left;
    }
    cur = st.pop();
    if (--k === 0) return cur.val;
    cur = cur.right;
  }
  return null;
}

module.exports = { kthSmallestBST };
```

[Problem, starter and full fixture contract](../../../exercises/problems/kth-smallest-value-in-bst.md)

**Hinglish:** Left-root-right BST sorted values deta hai. k-th visit par required smallest element.

### C261

**Async Map With Order Preservation**

Implement `mapAsync(arr, fn)` and export `{ mapAsync }`.

Level: Intermediate

**English:** Map tasks to promises and collect with Promise.all, retaining input order.

**Sample solution**

```js
async function mapAsync(arr, fn) {
  return Promise.all(arr.map((x, i) => fn(x, i)));
}

module.exports = { mapAsync };
```

[Problem, starter and full fixture contract](../../../exercises/problems/async-map-with-order-preservation.md)

**Hinglish:** Async callback operations parallel start, Promise.all result input indices maintain karta hai, not completion order.

### C262

**Check Height-Balanced Binary Tree**

Return true if left and right subtrees of every node differ in height by at most 1. Implement `isBalancedTree(root)` and export `{ isBalancedTree }`.

Level: Beginner

**English:** Compute height while detecting any subtree height difference beyond one.

**Sample solution**

```js
function isBalancedTree(root) {
  function h(n) {
    if (!n) return 0;
    const l = h(n.left);
    if (l === -1) return -1;
    const r = h(n.right);
    if (r === -1 || Math.abs(l - r) > 1) return -1;
    return 1 + Math.max(l, r);
  }
  return h(root) !== -1;
}

module.exports = { isBalancedTree };
```

[Problem, starter and full fixture contract](../../../exercises/problems/check-height-balanced-binary-tree.md)

**Hinglish:** Recursive left/right heights compare karo. Difference ek se bada ho toh subtree unbalanced hai, failure parent tak propagate karo.

### C263

**Debounce Async Function Returning Promise**

Implement `debouncePromise(fn, ms)` and export `{ debouncePromise }`.

Level: Advanced

**English:** Debounce asynchronous invocations and settle all waiters for the burst with the latest call result.

**Sample solution**

```js
function debouncePromise(fn, ms) {
  let timer,
    waiters = [];
  return (...args) =>
    new Promise((resolve, reject) => {
      clearTimeout(timer);
      waiters.push({ resolve, reject });
      timer = setTimeout(async () => {
        const cur = waiters;
        waiters = [];
        try {
          const v = await fn(...args);
          cur.forEach((w) => w.resolve(v));
        } catch (e) {
          cur.forEach((w) => w.reject(e));
        }
      }, ms);
    });
}

module.exports = { debouncePromise };
```

[Problem, starter and full fixture contract](../../../exercises/problems/debounce-async-function-returning-promise.md)

**Hinglish:** Each call promise waiter register aur timer reset. Latest args se fn run, burst ke all promises same value/error receive.

### C264

**Maximum Length of Repeated Subarray**

Return max length of subarray appearing identically in both `a` and `b`. Implement `findLengthSubarray(a, b)` and export `{ findLengthSubarray }`.

Level: Intermediate

**English:** Dynamic programming tracks matching suffix lengths for pairs of positions, retaining the maximum contiguous match.

**Sample solution**

```js
function findLengthSubarray(a, b) {
  let dp = new Array(b.length + 1).fill(0),
    best = 0;
  for (let i = 1; i <= a.length; i++) {
    const ndp = new Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++)
      if (a[i - 1] === b[j - 1]) {
        ndp[j] = dp[j - 1] + 1;
        best = Math.max(best, ndp[j]);
      }
    dp = ndp;
  }
  return best;
}

module.exports = { findLengthSubarray };
```

[Problem, starter and full fixture contract](../../../exercises/problems/maximum-length-of-repeated-subarray.md)

**Hinglish:** A[i]===B[j] toh diagonal previous length+1, else zero. Maximum contiguous repeated subarray length.

### C265

**Implement Stoppable Counter Timer**

Implement `startTick(limit, ms)` and export `{ startTick }`.

Level: Intermediate

**English:** Start an interval that accumulates tick numbers and clears itself at the requested limit.

**Sample solution**

```js
async function startTick(limit, ms) {
  return new Promise((resolve) => {
    const ticks = [];
    const id = setInterval(() => {
      ticks.push(ticks.length + 1);
      if (ticks.length >= limit) {
        clearInterval(id);
        resolve(ticks);
      }
    }, ms);
  });
}

module.exports = { startTick };
```

[Problem, starter and full fixture contract](../../../exercises/problems/implement-stoppable-counter-timer.md)

**Hinglish:** Timer har tick number push karta hai, count limit reach par clearInterval aur promise resolve result list.

### C266

**Delete and Earn Points**

Picking value `x` earns `x` points and deletes `x-1` and `x+1`. Maximize points. Implement `deleteAndEarn(nums)` and export `{ deleteAndEarn }`.

Level: Intermediate

**English:** Aggregate points by value, then apply nonadjacent-value dynamic programming to choose maximum earnings.

**Sample solution**

```js
function deleteAndEarn(nums) {
  if (!nums.length) return 0;
  const max = Math.max(...nums),
    sum = new Array(max + 1).fill(0);
  for (const n of nums) sum[n] += n;
  let p2 = 0,
    p1 = 0;
  for (const v of sum) {
    const c = Math.max(p1, p2 + v);
    p2 = p1;
    p1 = c;
  }
  return p1;
}

module.exports = { deleteAndEarn };
```

[Problem, starter and full fixture contract](../../../exercises/problems/delete-and-earn-points.md)

**Hinglish:** Same values total points combine; value n pick se n-1,n+1 conflict, house robber jaisa select/skip.

### C267

**Run Initializer Once Per Key**

Implement `onceByKey(fn)` and export `{ onceByKey }`.

Level: Beginner

**English:** Memoize initializer result separately per key; future calls for that key return stored value.

**Sample solution**

```js
function onceByKey(fn) {
  const seen = new Map();
  return (k, ...rest) => {
    if (!seen.has(k)) seen.set(k, fn(k, ...rest));
    return seen.get(k);
  };
}

module.exports = { onceByKey };
```

[Problem, starter and full fixture contract](../../../exercises/problems/run-initializer-once-per-key.md)

**Hinglish:** Map key missing par fn(key,rest) execute, stored result later reuse. Different keys independent initialize.

### C268

**Minimum Perfect Squares Summing to N**

Return fewest perfect squares (`1, 4, 9, ...`) that sum to `n`. Implement `numSquares(n)` and export `{ numSquares }`.

Level: Intermediate

**English:** Use dp[i] as minimum square count and minimize over subtracting each square not exceeding i.

**Sample solution**

```js
function numSquares(n) {
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++)
    for (let s = 1; s * s <= i; s++) dp[i] = Math.min(dp[i], dp[i - s * s] + 1);
  return dp[n];
}

module.exports = { numSquares };
```

[Problem, starter and full fixture contract](../../../exercises/problems/minimum-perfect-squares-summing-to-n.md)

**Hinglish:** Perfect squares 1,4,9... candidate subtract; dp[i-square]+1 ka minimum. Base dp[0]=0.

### C269

**EventBus Supporting Namespace Prefix**

Implement `createBus()` and export `{ createBus }`.

Level: Intermediate

**English:** Store subscriptions and invoke exact or trailing-wildcard prefix matches when emitting events.

**Sample solution**

```js
function createBus() {
  const subs = [];
  return {
    on: (p, cb) => subs.push({ p, cb }),
    emit: (ev, data) =>
      subs.forEach((s) => {
        if (s.p === ev || (s.p.endsWith('*') && ev.startsWith(s.p.slice(0, -1))))
          s.cb(ev, data);
      }),
  };
}

module.exports = { createBus };
```

[Problem, starter and full fixture contract](../../../exercises/problems/eventbus-supporting-namespace-prefix.md)

**Hinglish:** Event name exact match ya prefix ending '*' ho toh callback deliver. Simple prefix matching, arbitrary glob support nahi.

### C270

**PubSub With Unsubscribe Function**

Implement `createPubSub()` and export `{ createPubSub }`.

Level: Beginner

**English:** Maintain listener sets per event and return a closure removing the subscriber.

**Sample solution**

```js
function createPubSub() {
  const map = {};
  return {
    sub(ev, fn) {
      (map[ev] ||= new Set()).add(fn);
      return () => map[ev].delete(fn);
    },
    pub(ev, v) {
      (map[ev] || []).forEach((fn) => fn(v));
    },
  };
}

module.exports = { createPubSub };
```

[Problem, starter and full fixture contract](../../../exercises/problems/pubsub-with-unsubscribe-function.md)

**Hinglish:** Subscription Set mein callback add; returned unsubscribe callback delete karta hai. Publish registered listeners ko notification.

### C271

**Maximum Difference Between Observed Frequencies**

Return the maximum observed frequency minus the minimum observed frequency (zero for an empty array). Implement maxMinFreqDiff(nums).

Level: Beginner

**English:** Count number frequencies and subtract the minimum observed frequency from the maximum.

**Sample solution**

```js
function maxMinFreqDiff(nums) {
  if (!nums.length) return 0;
  const m = new Map();
  for (const n of nums) m.set(n, (m.get(n) || 0) + 1);
  const vals = [...m.values()];
  return Math.max(...vals) - Math.min(...vals);
}

module.exports = { maxMinFreqDiff };
```

[Problem, starter and full fixture contract](../../../exercises/problems/find-kth-largest-distinct-string-integer.md)

**Hinglish:** Map mein frequencies count karo, highest count minus lowest observed count return. Empty array par zero.

### C272

**Toggle Item Presence in Array**

Implement `toggleItem(arr, val)` and export `{ toggleItem }`.

Level: Beginner

**English:** If present remove matching items; otherwise append value to a new array.

**Sample solution**

```js
function toggleItem(arr, val) {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

module.exports = { toggleItem };
```

[Problem, starter and full fixture contract](../../../exercises/problems/toggle-item-presence-in-array.md)

**Hinglish:** Membership includes check; already present toh filter remove, absent toh spread se append without mutation.

### C273

**Find the Town Judge (Graph In/Out Degree)**

Judge trusts nobody (`out=0`) and everyone else trusts judge (`in=n-1`). Find label or -1. Implement `findJudge(n, trust)` and export `{ findJudge }`.

Level: Beginner

**English:** Count incoming and outgoing trust edges; find a person trusted by all others who trusts nobody.

**Sample solution**

```js
function findJudge(n, trust) {
  const score = new Array(n + 1).fill(0);
  for (const [a, b] of trust) {
    score[a]--;
    score[b]++;
  }
  for (let i = 1; i <= n; i++) if (score[i] === n - 1) return i;
  return -1;
}

module.exports = { findJudge };
```

[Problem, starter and full fixture contract](../../../exercises/problems/find-the-town-judge-graph-in-out-degree.md)

**Hinglish:** Judge indegree n-1 aur outdegree 0 hona chahiye. Aisa candidate mile toh label, nahi toh -1.

### C274

**Move Array Element From Index To Index**

Implement `moveItem(arr, from, to)` and export `{ moveItem }`.

Level: Beginner

**English:** Copy array, remove element at source index, insert it at target index with splice.

**Sample solution**

```js
function moveItem(arr, from, to) {
  const copy = [...arr];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

module.exports = { moveItem };
```

[Problem, starter and full fixture contract](../../../exercises/problems/move-array-element-from-index-to-index.md)

**Hinglish:** Original copy karo, from index se item extract, to index par insert. Remaining values relative order retain.

### C275

**Find Center of Star Graph**

Find center node shared across star graph edges in O(1). Implement `findCenter(edges)` and export `{ findCenter }`.

Level: Beginner

**English:** Inspect the shared endpoint in first two edges of a valid star graph.

**Sample solution**

```js
function findCenter(edges) {
  return edges[0][0] === edges[1][0] || edges[0][0] === edges[1][1]
    ? edges[0][0]
    : edges[0][1];
}

module.exports = { findCenter };
```

[Problem, starter and full fixture contract](../../../exercises/problems/find-center-of-star-graph.md)

**Hinglish:** Star graph ki har edge center share karti hai; first two edges ka common vertex center.

### C276

**Group Consecutive Equal Items**

Implement `groupConsecutive(arr)` and export `{ groupConsecutive }`.

Level: Intermediate

**English:** Accumulate adjacent equal values into consecutive groups, starting a new bucket when value changes.

**Sample solution**

```js
function groupConsecutive(arr) {
  if (!arr.length) return [];
  const out = [[arr[0]]];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) out[out.length - 1].push(arr[i]);
    else out.push([arr[i]]);
  }
  return out;
}

module.exports = { groupConsecutive };
```

[Problem, starter and full fixture contract](../../../exercises/problems/group-consecutive-equal-items.md)

**Hinglish:** Current group ke last value se compare, equal toh same group; different toh new group. Global grouping nahi.

### C277

**Check If Path Exists in Undirected Graph**

Determine if valid path exists between `src` and `dst` in `n` vertices. Implement `validPath(n, edges, src, dst)` and export `{ validPath }`.

Level: Intermediate

**English:** Build undirected adjacency and perform graph traversal from source to destination.

**Sample solution**

```js
function validPath(n, edges, src, dst) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const seen = new Set([src]),
    q = [src];
  while (q.length) {
    const u = q.shift();
    if (u === dst) return true;
    for (const v of adj[u])
      if (!seen.has(v)) {
        seen.add(v);
        q.push(v);
      }
  }
  return false;
}

module.exports = { validPath };
```

[Problem, starter and full fixture contract](../../../exercises/problems/check-if-path-exists-in-undirected-graph.md)

**Hinglish:** Dono directions edges store, visited nodes mark karke BFS/DFS. Destination reachable true.

### C278

**Count Connected Components (Provinces)**

Count connected city groups from n×n adjacency matrix `isConnected`. Implement `findProvinces(mat)` and export `{ findProvinces }`.

Level: Intermediate

**English:** Traverse each unseen node in adjacency matrix; increment component count at each starting point.

**Sample solution**

```js
function findProvinces(mat) {
  const n = mat.length,
    seen = new Set();
  let cnt = 0;
  function dfs(i) {
    seen.add(i);
    for (let j = 0; j < n; j++) if (mat[i][j] && !seen.has(j)) dfs(j);
  }
  for (let i = 0; i < n; i++)
    if (!seen.has(i)) {
      cnt++;
      dfs(i);
    }
  return cnt;
}

module.exports = { findProvinces };
```

[Problem, starter and full fixture contract](../../../exercises/problems/count-connected-components-provinces.md)

**Hinglish:** Unvisited city par traversal connected cities mark, one new province count. Repeat all nodes until visited.

### C279

**Shortest Path in Binary Matrix**

Find shortest 8-directional clear (0) path from `(0,0)` to `(n-1,n-1)` or `-1`. Implement `shortestPathBinaryMatrix(grid)` and export `{ shortestPathBinaryMatrix }`.

Level: Intermediate

**English:** BFS through open grid cells with permitted eight-direction neighbors to find shortest path length.

**Sample solution**

```js
function shortestPathBinaryMatrix(grid) {
  const n = grid.length;
  if (grid[0][0] || grid[n - 1][n - 1]) return -1;
  const g = grid.map((r) => [...r]),
    q = [[0, 0, 1]];
  g[0][0] = 1;
  while (q.length) {
    const [r, c, d] = q.shift();
    if (r === n - 1 && c === n - 1) return d;
    for (let dr = -1; dr <= 1; dr++)
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr,
          nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && g[nr][nc] === 0) {
          g[nr][nc] = 1;
          q.push([nr, nc, d + 1]);
        }
      }
  }
  return -1;
}

module.exports = { shortestPathBinaryMatrix };
```

[Problem, starter and full fixture contract](../../../exercises/problems/shortest-path-in-binary-matrix.md)

**Hinglish:** Open start aur end validate karo, phir BFS level-wise eight neighbors visit. Destination pehli baar mile toh shortest path; impossible par -1.

### C280

**Peak Index in a Mountain Array**

Return peak index `i` of strictly increasing-then-decreasing array. Implement `peakIndexInMountain(arr)` and export `{ peakIndexInMountain }`.

Level: Beginner

**English:** Binary-search the rising and falling sides to locate mountain peak.

**Sample solution**

```js
function peakIndexInMountain(arr) {
  let l = 0,
    r = arr.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (arr[m] < arr[m + 1]) l = m + 1;
    else r = m;
  }
  return l;
}

module.exports = { peakIndexInMountain };
```

[Problem, starter and full fixture contract](../../../exercises/problems/peak-index-in-a-mountain-array.md)

**Hinglish:** Mid value next se smaller toh uphill -> right. Else downhill -> left incl mid. Meet at maximum.

### C281

**Generate Two-Letter Avatar Initials**

Implement `getInitials(name)` and export `{ getInitials }`.

Level: Beginner

**English:** Trim and split name; use first two letters of single word or first and last initials.

**Sample solution**

```js
function getInitials(name) {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

module.exports = { getInitials };
```

[Problem, starter and full fixture contract](../../../exercises/problems/generate-two-letter-avatar-initials.md)

**Hinglish:** Single name first 2 uppercase; multi-word first word aur last word ka initial uppercase, empty returns ''.

### C282

**Single Element in a Sorted Array**

Every element appears twice except one in sorted array. Find it in O(log n). Implement `singleNonDuplicate(nums)` and export `{ singleNonDuplicate }`.

Level: Intermediate

**English:** Binary-search sorted paired values where pairs shift after singleton.

**Sample solution**

```js
function singleNonDuplicate(nums) {
  let l = 0,
    r = nums.length - 1;
  while (l < r) {
    let m = (l + r) >> 1;
    if (m % 2) m--;
    if (nums[m] === nums[m + 1]) l = m + 2;
    else r = m;
  }
  return nums[l];
}

module.exports = { singleNonDuplicate };
```

[Problem, starter and full fixture contract](../../../exercises/problems/single-element-in-a-sorted-array.md)

**Hinglish:** Mid even index ko pair boundary banao; matching pair toh singleton right, nahi toh left incl mid.

### C283

**Format Number in Indian Rupee Grouping**

Implement `formatInr(num)` and export `{ formatInr }`.

Level: Beginner

**English:** Use Indian English number grouping and prepend rupee symbol.

**Sample solution**

```js
function formatInr(num) {
  return '₹' + new Intl.NumberFormat('en-IN').format(num);
}

module.exports = { formatInr };
```

[Problem, starter and full fixture contract](../../../exercises/problems/format-number-in-indian-rupee-grouping.md)

**Hinglish:** Intl.NumberFormat('en-IN') lakhs/crores grouping apply, '₹' prepend. Ye display formatter, currency conversion nahi.

### C284

**Arranging Coins Complete Staircase Rows**

Count complete rows of `1+2+...+k <= n` coins. Implement `arrangeCoins(n)` and export `{ arrangeCoins }`.

Level: Beginner

**English:** Determine the largest k with triangular coin count k(k+1)/2 not exceeding available coins.

**Sample solution**

```js
function arrangeCoins(n) {
  let l = 0,
    r = n;
  while (l <= r) {
    const m = Math.floor((l + r) / 2),
      need = (m * (m + 1)) / 2;
    if (need === n) return m;
    if (need < n) l = m + 1;
    else r = m - 1;
  }
  return r;
}

module.exports = { arrangeCoins };
```

[Problem, starter and full fixture contract](../../../exercises/problems/arranging-coins-complete-staircase-rows.md)

**Hinglish:** Row lengths 1..k ka sum triangular number. Coins enough hone wale maximum complete rows calculate.

### C285

**Collect All Values for a Deep Key**

Implement `collectKey(obj, targetKey)` and export `{ collectKey }`.

Level: Intermediate

**English:** Recursively visit nested records and arrays, gathering each property value with the target key.

**Sample solution**

```js
function collectKey(obj, targetKey) {
  const out = [];
  function walk(x) {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    for (const [k, v] of Object.entries(x)) {
      if (k === targetKey) out.push(v);
      walk(v);
    }
  }
  walk(obj);
  return out;
}

module.exports = { collectKey };
```

[Problem, starter and full fixture contract](../../../exercises/problems/collect-all-values-for-a-deep-key.md)

**Hinglish:** Object entries mein target key equality par value collect, child objects/arrays recurse. Multiple matches output.

### C286

**Check If N and Its Double Exist**

Return true if indices `i != j` exist such that `arr[i] == 2 * arr[j]`. Implement `checkIfDoubleExist(arr)` and export `{ checkIfDoubleExist }`.

Level: Beginner

**English:** Use membership tracking to find two distinct positions whose values are double/half of each other.

**Sample solution**

```js
function checkIfDoubleExist(arr) {
  const seen = new Set();
  for (const x of arr) {
    if (seen.has(x * 2) || (x % 2 === 0 && seen.has(x / 2))) return true;
    seen.add(x);
  }
  return false;
}

module.exports = { checkIfDoubleExist };
```

[Problem, starter and full fixture contract](../../../exercises/problems/check-if-n-and-its-double-exist.md)

**Hinglish:** Current x ke liye prior 2*x ya x/2 check, then current add. Two zeroes special valid pair.

### C287

**Sort Numeric Array Descending Safely**

Implement `sortDesc(arr)` and export `{ sortDesc }`.

Level: Beginner

**English:** Sort a copied numeric array with descending comparator.

**Sample solution**

```js
function sortDesc(arr) {
  return [...arr].sort((a, b) => b - a);
}

module.exports = { sortDesc };
```

[Problem, starter and full fixture contract](../../../exercises/problems/sort-numeric-array-descending-safely.md)

**Hinglish:** b-a comparator se high-to-low numerical order; copy use karke source untouched.

### C288

**Array Intersection With Frequencies**

Return intersection preserving minimum duplicate counts. Implement `intersectMultiset(a, b)` and export `{ intersectMultiset }`.

Level: Beginner

**English:** Count frequencies of one array and consume a count for every match from the other.

**Sample solution**

```js
function intersectMultiset(a, b) {
  const m = new Map(),
    out = [];
  for (const x of a) m.set(x, (m.get(x) || 0) + 1);
  for (const y of b)
    if (m.get(y) > 0) {
      out.push(y);
      m.set(y, m.get(y) - 1);
    }
  return out;
}

module.exports = { intersectMultiset };
```

[Problem, starter and full fixture contract](../../../exercises/problems/array-intersection-with-frequencies.md)

**Hinglish:** Duplicate common values min frequency tak retain. Match par count decrement, zero par skip.

### C289

**Find Nth Largest Unique Number**

Implement `nthLargest(arr, n)` and export `{ nthLargest }`.

Level: Beginner

**English:** Deduplicate numbers, sort descending and return the requested distinct rank.

**Sample solution**

```js
function nthLargest(arr, n) {
  const u = Array.from(new Set(arr)).sort((a, b) => b - a);
  return u[n - 1] ?? null;
}

module.exports = { nthLargest };
```

[Problem, starter and full fixture contract](../../../exercises/problems/find-nth-largest-unique-number.md)

**Hinglish:** Set se unique numbers banao, descending sort aur n-th distinct index n-1 choose karo. Invalid rank contract alag hai.

### C290

**Ransom Note Letter Budget**

Return true if `note` can be constructed from characters of `magazine`. Implement `canConstruct(note, mag)` and export `{ canConstruct }`.

Level: Beginner

**English:** Count available characters and decrement when constructing the requested note; fail on insufficient supply.

**Sample solution**

```js
function canConstruct(note, mag) {
  const cnt = {};
  for (const c of mag) cnt[c] = (cnt[c] || 0) + 1;
  for (const c of note) {
    if (!cnt[c]) return false;
    cnt[c]--;
  }
  return true;
}

module.exports = { canConstruct };
```

[Problem, starter and full fixture contract](../../../exercises/problems/ransom-note-letter-budget.md)

**Hinglish:** Magazine letters ki frequency count karo, note ke each letter par available count decrease. Missing count zero ho toh false.

### C291

**Digital Root (Repeated Digit Sum)**

Implement `digitalRoot(n)` and export `{ digitalRoot }`.

Level: Beginner

**English:** Use the arithmetic digital-root identity 1+((n-1)%9) for positive integers, with zero handled separately.

**Sample solution**

```js
function digitalRoot(n) {
  if (n === 0) return 0;
  return 1 + ((n - 1) % 9);
}

module.exports = { digitalRoot };
```

[Problem, starter and full fixture contract](../../../exercises/problems/digital-root-repeated-digit-sum.md)

**Hinglish:** Digits repeated sum ka equivalent remainder-9 formula hai. n=0 par 0; positive n ke liye 1+((n-1)%9).

### C292

**Count Jewels Inside Stones**

Count how many characters in `stones` exist in `jewels`. Implement `numJewelsInStones(jewels, stones)` and export `{ numJewelsInStones }`.

Level: Beginner

**English:** Build Set of jewel symbols and count each matching stone occurrence.

**Sample solution**

```js
function numJewelsInStones(jewels, stones) {
  const s = new Set(jewels);
  let c = 0;
  for (const ch of stones) if (s.has(ch)) c++;
  return c;
}

module.exports = { numJewelsInStones };
```

[Problem, starter and full fixture contract](../../../exercises/problems/count-jewels-inside-stones.md)

**Hinglish:** Jewel types ko Set mein rakho, stones scan karo. Har matching stone par count increment, duplicate occurrences included hain.

### C293

**Fast Integer Power (x^n)**

Implement `fastPow(x, n)` and export `{ fastPow }`.

Level: Intermediate

**English:** Exponentiation by squaring halves exponent and multiplies selected powers; invert for negative exponent.

**Sample solution**

```js
function fastPow(x, n) {
  if (n === 0) return 1;
  if (n < 0) return 1 / fastPow(x, -n);
  let res = 1,
    base = x;
  while (n > 0) {
    if (n % 2 === 1) res *= base;
    base *= base;
    n = Math.floor(n / 2);
  }
  return res;
}

module.exports = { fastPow };
```

[Problem, starter and full fixture contract](../../../exercises/problems/fast-integer-power-x-n.md)

**Hinglish:** Power binary decomposition se repeatedly square base; odd exponent par product multiply. Negative power reciprocal.

### C294

**Classic FizzBuzz Sequence**

Return array from `1..n` replacing multiples of 3 (`Fizz`), 5 (`Buzz`), 15 (`FizzBuzz`). Implement `fizzBuzz(n)` and export `{ fizzBuzz }`.

Level: Beginner

**English:** Generate integers 1 through n, preferring divisibility by both 3 and 5, then individual rules.

**Sample solution**

```js
function fizzBuzz(n) {
  const out = [];
  for (let i = 1; i <= n; i++)
    out.push(
      i % 15 === 0
        ? 'FizzBuzz'
        : i % 3 === 0
          ? 'Fizz'
          : i % 5 === 0
            ? 'Buzz'
            : String(i)
    );
  return out;
}

module.exports = { fizzBuzz };
```

[Problem, starter and full fixture contract](../../../exercises/problems/classic-fizzbuzz-sequence.md)

**Hinglish:** 15 ke multiples FizzBuzz, 3 ke Fizz, 5 ke Buzz; warna numeric string. Combined check pehle karna zaroori hai.

### C295

**Count Primes Strictly Less Than N**

Use Sieve of Eratosthenes to count primes strictly less than `n`. Implement `countPrimes(n)` and export `{ countPrimes }`.

Level: Intermediate

**English:** Use sieve marking multiples of primes below n, then count unmarked candidates.

**Sample solution**

```js
function countPrimes(n) {
  if (n < 3) return 0;
  const isP = new Uint8Array(n).fill(1);
  isP[0] = isP[1] = 0;
  for (let i = 2; i * i < n; i++)
    if (isP[i]) for (let j = i * i; j < n; j += i) isP[j] = 0;
  let c = 0;
  for (let i = 2; i < n; i++) c += isP[i];
  return c;
}

module.exports = { countPrimes };
```

[Problem, starter and full fixture contract](../../../exercises/problems/count-primes-strictly-less-than-n.md)

**Hinglish:** 2 se prime candidates, each prime multiples composite mark. n strictly exclude, remaining count primes.

### C296

**Remove All Adjacent Duplicate Chars**

Implement `removeAdjDups(s)` and export `{ removeAdjDups }`.

Level: Beginner

**English:** Use stack to cancel adjacent equal characters, including new adjacency formed after removals.

**Sample solution**

```js
function removeAdjDups(s) {
  const st = [];
  for (const c of s) {
    if (st[st.length - 1] === c) st.pop();
    else st.push(c);
  }
  return st.join('');
}

module.exports = { removeAdjDups };
```

[Problem, starter and full fixture contract](../../../exercises/problems/remove-all-adjacent-duplicate-chars.md)

**Hinglish:** Current char top equal ho toh pop pair; otherwise push. End stack join after all cascading removals.

### C297

**Check Ugly Number (Only Factors 2, 3, 5)**

Return true if positive integer's prime factors only include 2, 3, and 5. Implement `isUgly(n)` and export `{ isUgly }`.

Level: Beginner

**English:** Repeatedly divide positive number by 2,3,5 until no such factor remains; check for one.

**Sample solution**

```js
function isUgly(n) {
  if (n <= 0) return false;
  for (const p of [2, 3, 5]) while (n % p === 0) n /= p;
  return n === 1;
}

module.exports = { isUgly };
```

[Problem, starter and full fixture contract](../../../exercises/problems/check-ugly-number-only-factors-2-3-5.md)

**Hinglish:** Allowed prime factors remove karte jao, final n=1 ugly number. Nonpositive false.

### C298

**Implement Split Utility Without Regex**

Implement `splitBy(str, sep)` and export `{ splitBy }`.

Level: Beginner

**English:** Find successive separator positions with indexOf and slice segments, handling empty separator separately.

**Sample solution**

```js
function splitBy(str, sep) {
  if (sep === '') return [...str];
  const out = [];
  let idx = 0;
  while (true) {
    const found = str.indexOf(sep, idx);
    if (found === -1) {
      out.push(str.slice(idx));
      break;
    }
    out.push(str.slice(idx, found));
    idx = found + sep.length;
  }
  return out;
}

module.exports = { splitBy };
```

[Problem, starter and full fixture contract](../../../exercises/problems/implement-split-utility-without-regex.md)

**Hinglish:** Regex ke bina separator search, previous index se match tak substring push. Match missing par remainder; empty separator spread.

### C299

**Check Power of Three**

Return true if `n` is an integer power of 3. Implement `isPowerOfThree(n)` and export `{ isPowerOfThree }`.

Level: Beginner

**English:** Divide positive integer repeatedly by three while divisible; accept final one.

**Sample solution**

```js
function isPowerOfThree(n) {
  if (n < 1) return false;
  while (n % 3 === 0) n /= 3;
  return n === 1;
}

module.exports = { isPowerOfThree };
```

[Problem, starter and full fixture contract](../../../exercises/problems/check-power-of-three.md)

**Hinglish:** n>0 and divisible by 3 toh n/=3 repeat. Remaining 1 power of three, other false.

### C300

**Convert Flat Array With parentId To Tree**

Implement `buildTree(nodes)` and export `{ buildTree }`.

Level: Advanced

**English:** Create all ID-indexed nodes first, then attach children to parents and collect root objects.

**Sample solution**

```js
function buildTree(nodes) {
  const map = {},
    roots = [];
  nodes.forEach((n) => {
    map[n.id] = { ...n, children: [] };
  });
  nodes.forEach((n) => {
    if (n.parentId == null) roots.push(map[n.id]);
    else map[n.parentId]?.children.push(map[n.id]);
  });
  return roots;
}

module.exports = { buildTree };
```

[Problem, starter and full fixture contract](../../../exercises/problems/convert-flat-array-with-parentid-to-tree.md)

**Hinglish:** Pehle har id ke liye node aur empty children banao; parentId se child attach karo. Null parentId root list mein jata hai.
