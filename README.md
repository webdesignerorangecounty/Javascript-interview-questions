# JavaScript Interview Questions & Coding Practice — 2027 Edition

<p align="center">
  <strong>Mohit Decodes · Free Coding for All</strong><br>
  Beginner to Advanced · JavaScript · Browser APIs · Async · DSA
</p>

**1,043 interview preparation items**: 448 original theory answers + 125 executable output-prediction questions + 470 selected, tested coding exercises. No repeated numeric variants counted as separate questions by the exercise importer.

Use this repository as a searchable reference and a practical study companion. These are educational interview-style questions, not verified questions from any specific employer.

## Learning resources

- [**Complete question and coding index — all 1,043 items**](#question-index)
- [Theory chapters — 448 questions](#interview-theory)
- [Output prediction — 125 exercises](output-prediction/README.md)
- [Coding — 470 challenges](exercises/README.md)
- [30-day interview plan](STUDY-PLAN.md)
- [Coverage, provenance and limitations](SOURCES.md)
- [Contribution guidelines](CONTRIBUTING.md)

## More Mohit Decodes interview guides

[React](https://github.com/mohitdjcet/reactjs-Interview-questions) · [Node.js](https://github.com/mohitdjcet/nodejs-Interview-questions) · [Java](https://github.com/mohitdjcet/java-interview-question) · [Python](https://github.com/mohitdjcet/python-interview-question) · [Angular](https://github.com/mohitdjcet/angular-interview-questions)

## Interview theory

Detailed chapter answers are expandable. On this README page, answers and original sample solution code are visible for direct navigation. Coding tasks link to their complete contracts and files; sample solutions are bounded educational implementations. Use Ctrl/Cmd+F to search. Level is a study suggestion, not a formal assessment.

| Chapter | Questions |
|---|---:|
| [Language Fundamentals](questions/01-language-fundamentals.md) | 30 |
| [Type Conversion](questions/02-type-conversion.md) | 18 |
| [Functions Closures](questions/03-functions-closures.md) | 27 |
| [Objects Prototypes](questions/04-objects-prototypes.md) | 25 |
| [Classes Inheritance](questions/05-classes-inheritance.md) | 15 |
| [Arrays Collections](questions/06-arrays-collections.md) | 35 |
| [Numbers Bigint Math](questions/07-numbers-bigint-math.md) | 16 |
| [Strings Unicode RegExp](questions/08-strings-unicode-regexp.md) | 22 |
| [Promises Async](questions/09-promises-async.md) | 25 |
| [Event Loop Concurrency](questions/10-event-loop-concurrency.md) | 18 |
| [Modules Build Tooling](questions/11-modules-build-tooling.md) | 18 |
| [Iterators Generators](questions/12-iterators-generators.md) | 14 |
| [Date Intl Json](questions/13-date-intl-json.md) | 16 |
| [DOM Events](questions/14-dom-events.md) | 29 |
| [Network Browser Storage](questions/15-network-browser-storage.md) | 26 |
| [Security](questions/16-security.md) | 20 |
| [Performance Memory](questions/17-performance-memory.md) | 18 |
| [Testing Debugging](questions/18-testing-debugging.md) | 19 |
| [System Design Practices](questions/19-system-design-practices.md) | 20 |
| [Modern Ecmascript](questions/20-modern-ecmascript.md) | 25 |
| [Browser Runtime Scenarios](questions/21-browser-runtime-scenarios.md) | 12 |

<!-- SAME-PAGE:INDEX:START -->
## Question index

**1,043 questions and practice items** · Select any question below to jump directly to its visible answer **on this README page**.

[Jump to the answers section](#answers-on-this-page)

### 01. Language Fundamentals

- [Q001. What distinguishes JavaScript from ECMAScript?](#q001)
- [Q002. Which values are primitives?](#q002)
- [Q003. Why is JS dynamically typed?](#q003)
- [Q004. Why does typeof null return object?](#q004)
- [Q005. How should you check for an array?](#q005)
- [Q006. What does typeof a function yield?](#q006)
- [Q007. Why can a const object still be modified?](#q007)
- [Q008. What scope does var create?](#q008)
- [Q009. How does let differ from var in loops?](#q009)
- [Q010. What is the temporal dead zone?](#q010)
- [Q011. What happens if you read a var before assignment?](#q011)
- [Q012. What is declaration instantiation?](#q012)
- [Q013. When does a ReferenceError differ from a TypeError?](#q013)
- [Q014. Why can typeof undeclaredName be safe?](#q014)
- [Q015. What is strict mode useful for?](#q015)
- [Q016. What becomes of top-level this in a module?](#q016)
- [Q017. What is ASI and why can return surprise you?](#q017)
- [Q018. What is a block statement?](#q018)
- [Q019. Why add braces around switch cases with let?](#q019)
- [Q020. Is null the same as undefined?](#q020)
- [Q021. What is passed into a function when you pass an object?](#q021)
- [Q022. How does optional chaining short-circuit?](#q022)
- [Q023. When should you use nullish coalescing rather than logical OR?](#q023)
- [Q024. What is the effect of logical AND on nonboolean operands?](#q024)
- [Q025. Why do chained comparisons not work like mathematical notation?](#q025)
- [Q026. What is the difference between lexical environments and the call stack?](#q026)
- [Q027. What does the comma operator return?](#q027)
- [Q028. What is the purpose of a labeled break?](#q028)
- [Q029. Why are template literals more than quoted strings?](#q029)
- [Q030. What happens when a module binding is imported?](#q030)

### 02. Type Conversion

- [Q031. When does strict equality return true?](#q031)
- [Q032. How is Object.is different from ===?](#q032)
- [Q033. What equality algorithm does Set use?](#q033)
- [Q034. Which values become false in boolean conversion?](#q034)
- [Q035. How does + choose concatenation or arithmetic?](#q035)
- [Q036. Why does Number.isNaN differ from isNaN?](#q036)
- [Q037. Why is parseInt('42px', 10) not Number('42px')?](#q037)
- [Q038. Why specify a radix to parseInt?](#q038)
- [Q039. How do Number and parseFloat handle empty strings?](#q039)
- [Q040. What determines object-to-primitive conversion?](#q040)
- [Q041. Can you concatenate a Symbol implicitly?](#q041)
- [Q042. Why do identical-looking objects compare unequal?](#q042)
- [Q043. What does loose equality do for null and undefined?](#q043)
- [Q044. What is special about BigInt and Number arithmetic?](#q044)
- [Q045. How does an empty array become zero in arithmetic?](#q045)
- [Q046. Why does Boolean(\[\]) return true?](#q046)
- [Q047. What is a wrapper object?](#q047)
- [Q048. How can custom coercion become a security concern?](#q048)

### 03. Functions Closures

- [Q049. What makes functions first-class values?](#q049)
- [Q050. What is a higher-order function?](#q050)
- [Q051. What is a pure function?](#q051)
- [Q052. How does a closure retain a variable?](#q052)
- [Q053. Why might event listeners accidentally retain large objects?](#q053)
- [Q054. How does an ordinary function determine this?](#q054)
- [Q055. Why does extracting a method lose its receiver?](#q055)
- [Q056. What is lexical this in arrows?](#q056)
- [Q057. When can't an arrow be called using new?](#q057)
- [Q058. What does Function.prototype.call do?](#q058)
- [Q059. What problem does apply solve?](#q059)
- [Q060. What does bind return?](#q060)
- [Q061. Why use rest parameters instead of arguments?](#q061)
- [Q062. When are default parameter expressions evaluated?](#q062)
- [Q063. Why can a default parameter not read a body declaration?](#q063)
- [Q064. What is currying versus partial application?](#q064)
- [Q065. What is composition versus piping?](#q065)
- [Q066. What makes memoization unsafe for some functions?](#q066)
- [Q067. What is recursion?](#q067)
- [Q068. Does JavaScript guarantee deep tail recursion on every engine?](#q068)
- [Q069. What is an IIFE used for today?](#q069)
- [Q070. How can a factory provide private state?](#q070)
- [Q071. What is a reentrant function?](#q071)
- [Q072. What does Function.length count?](#q072)
- [Q073. Why can a callback execute later than expected?](#q073)
- [Q074. What is a function expression?](#q074)
- [Q075. What is the difference between a closure over a binding and over a value?](#q075)

### 04. Objects Prototypes

- [Q076. How can an object be created without Object.prototype?](#q076)
- [Q077. How does prototype delegation resolve a property?](#q077)
- [Q078. What is the distinction between constructor.prototype and an instance prototype?](#q078)
- [Q079. How do you test whether a key is an own property?](#q079)
- [Q080. How does the in operator differ from Object.hasOwn?](#q080)
- [Q081. What is a data property descriptor?](#q081)
- [Q082. What is an accessor property?](#q082)
- [Q083. How does Object.defineProperty initialize omitted flags?](#q083)
- [Q084. What does Object.preventExtensions prevent?](#q084)
- [Q085. How does Object.seal differ from freeze?](#q085)
- [Q086. Why is Object.freeze shallow?](#q086)
- [Q087. What is prototype pollution?](#q087)
- [Q088. What does Object.assign copy?](#q088)
- [Q089. How does object spread differ from Object.assign?](#q089)
- [Q090. Why can JSON serialization fail as a cloning technique?](#q090)
- [Q091. What can structuredClone preserve?](#q091)
- [Q092. What does transferring an ArrayBuffer do?](#q092)
- [Q093. What key order does Object.keys follow?](#q093)
- [Q094. How can you list own symbol keys?](#q094)
- [Q095. Why is for-in usually wrong for array values?](#q095)
- [Q096. When should you prefer Map over plain objects?](#q096)
- [Q097. How does a Proxy intercept operations?](#q097)
- [Q098. What does Reflect.get's receiver argument matter for?](#q098)
- [Q099. What is revocable proxy useful for?](#q099)
- [Q100. What is private ownership using a WeakMap?](#q100)

### 05. Classes Inheritance

- [Q101. What is a class in JavaScript?](#q101)
- [Q102. Why must derived constructors call super before accessing this?](#q102)
- [Q103. Where are ordinary instance methods stored?](#q103)
- [Q104. What is a static method?](#q104)
- [Q105. What makes private fields truly private?](#q105)
- [Q106. Why does a method using #private fail on some proxies?](#q106)
- [Q107. Can a derived class access its parent's private field directly?](#q107)
- [Q108. How do public class fields initialize?](#q108)
- [Q109. What is a static initialization block?](#q109)
- [Q110. How does super.method() choose a method and receiver?](#q110)
- [Q111. What does overriding an inherited method mean?](#q111)
- [Q112. What is composition as an alternative to class inheritance?](#q112)
- [Q113. How does instanceof behave across frames?](#q113)
- [Q114. Why can't a class declaration be used before its initialization?](#q114)
- [Q115. What does new.target identify?](#q115)

### 06. Arrays Collections

- [Q116. What is the difference between slice and splice?](#q116)
- [Q117. When should you use map?](#q117)
- [Q118. What does filter retain?](#q118)
- [Q119. Why can reduce fail on an empty array?](#q119)
- [Q120. Does forEach wait for async callbacks?](#q120)
- [Q121. What does find return when no match exists?](#q121)
- [Q122. Why does default Array.sort mishandle numeric order?](#q122)
- [Q123. What makes a comparator well formed?](#q123)
- [Q124. Is Array.sort stable?](#q124)
- [Q125. What does toSorted change?](#q125)
- [Q126. What does toReversed return?](#q126)
- [Q127. When would toSpliced replace splice?](#q127)
- [Q128. How does array.with help immutable updates?](#q128)
- [Q129. What does Array.prototype.at(-1) return?](#q129)
- [Q130. What does includes use for equality?](#q130)
- [Q131. Why do sparse holes behave differently than undefined elements?](#q131)
- [Q132. What does delete arr\[index\] do?](#q132)
- [Q133. How does Array.from treat an iterable?](#q133)
- [Q134. What distinction makes Array.of useful?](#q134)
- [Q135. What does flatMap combine?](#q135)
- [Q136. What does findLast do?](#q136)
- [Q137. How can you deduplicate primitive values with Set?](#q137)
- [Q138. Why doesn't Set deduplicate structurally equal objects?](#q138)
- [Q139. How does Map retain insertion history?](#q139)
- [Q140. Why does WeakMap not provide size or iteration?](#q140)
- [Q141. Which values can modern WeakMap use as keys?](#q141)
- [Q142. When would Set.intersection be convenient?](#q142)
- [Q143. What does Set.difference calculate?](#q143)
- [Q144. What does Set.symmetricDifference calculate?](#q144)
- [Q145. How does Object.groupBy differ from Map.groupBy?](#q145)
- [Q146. Why can Array.fromAsync improve asynchronous iteration?](#q146)
- [Q147. When does a typed array outperform a standard array?](#q147)
- [Q148. What is DataView used for?](#q148)
- [Q149. Why does Uint8Array assignment wrap numbers?](#q149)
- [Q150. Why is a typed array not interchangeable with Array?](#q150)

### 07. Numbers Bigint Math

- [Q151. Why does 0.1 + 0.2 differ from 0.3?](#q151)
- [Q152. When is Number.EPSILON useful?](#q152)
- [Q153. What makes a safe integer?](#q153)
- [Q154. What happens to a Number beyond the safe range?](#q154)
- [Q155. How can signed zero be detected?](#q155)
- [Q156. What does Number.isFinite reject?](#q156)
- [Q157. What happens when BigInt values are divided?](#q157)
- [Q158. Can Math functions consume BigInt directly?](#q158)
- [Q159. Why should money not be stored as floating-point major units?](#q159)
- [Q160. How do remainder and mathematical modulo differ with negative dividends?](#q160)
- [Q161. What is the difference between Math.floor and Math.trunc?](#q161)
- [Q162. Why avoid bitwise operators for large integer arithmetic?](#q162)
- [Q163. What does >>> accomplish?](#q163)
- [Q164. Why is Math.random inappropriate for secret tokens?](#q164)
- [Q165. How can inclusive random integer ranges avoid a common off-by-one?](#q165)
- [Q166. Why doesn't Number.prototype.toFixed solve financial precision?](#q166)

### 08. Strings Unicode RegExp

- [Q167. How do strings behave under mutation?](#q167)
- [Q168. Why can string.length count more than visible characters?](#q168)
- [Q169. What does for-of over a string iterate?](#q169)
- [Q170. What is the difference between charCodeAt and codePointAt?](#q170)
- [Q171. Why should an app normalize Unicode when comparing input?](#q171)
- [Q172. What is localeCompare designed for?](#q172)
- [Q173. When would Intl.Collator be preferable to repeated localeCompare?](#q173)
- [Q174. How do startsWith, endsWith and includes treat case?](#q174)
- [Q175. How does replaceAll differ from replace with a string search?](#q175)
- [Q176. What role does a replacement callback play?](#q176)
- [Q177. What distinguishes split with limit from slicing the result?](#q177)
- [Q178. What does padStart do with a multicharacter padding string?](#q178)
- [Q179. Why can RegExp.test alternate between true and false?](#q179)
- [Q180. What makes the sticky regex flag different from the global flag?](#q180)
- [Q181. What does the u flag change in regex?](#q181)
- [Q182. What is the purpose of the v regex flag?](#q182)
- [Q183. How does a named capture group improve a pattern?](#q183)
- [Q184. What makes catastrophic regex backtracking risky?](#q184)
- [Q185. When does RegExp.escape help?](#q185)
- [Q186. What is the benefit of matching indices via the d flag?](#q186)
- [Q187. How can you tell whether a string contains unpaired surrogates?](#q187)
- [Q188. Why is encoding user text different from escaping HTML?](#q188)

### 09. Promises Async

- [Q189. What three states does a promise have?](#q189)
- [Q190. What does it mean for a promise to be resolved but still pending?](#q190)
- [Q191. Does calling the Promise constructor defer its executor?](#q191)
- [Q192. Why does then always return a new promise?](#q192)
- [Q193. What does catch actually handle?](#q193)
- [Q194. How does finally influence settlement?](#q194)
- [Q195. How are thenables assimilated?](#q195)
- [Q196. What is Promise.all's ordering contract?](#q196)
- [Q197. When is Promise.allSettled the better choice?](#q197)
- [Q198. What does Promise.race resolve on?](#q198)
- [Q199. How does Promise.any treat rejection?](#q199)
- [Q200. What is Promise.withResolvers useful for?](#q200)
- [Q201. What does Promise.try simplify?](#q201)
- [Q202. What does an async function always return?](#q202)
- [Q203. What happens at an await expression?](#q203)
- [Q204. How should errors be handled across await calls?](#q204)
- [Q205. Why can sequential await calls waste time?](#q205)
- [Q206. Why can Promise.all launch too many requests?](#q206)
- [Q207. What is cooperative cancellation?](#q207)
- [Q208. What does AbortController.abort communicate?](#q208)
- [Q209. How can you prevent a stale fetch response from replacing newer state?](#q209)
- [Q210. Why should asynchronous retry have limits and backoff?](#q210)
- [Q211. What is a promise rejection that isn't handled?](#q211)
- [Q212. What is a deferred-value wrapper's principal risk?](#q212)
- [Q213. How does an asynchronous generator differ from an async function?](#q213)

### 10. Event Loop Concurrency

- [Q214. Is the browser's JavaScript engine the entire event loop?](#q214)
- [Q215. What is run-to-completion execution?](#q215)
- [Q216. When do promise reactions normally execute in a browser?](#q216)
- [Q217. What is queueMicrotask for?](#q217)
- [Q218. How can recursively scheduled microtasks starve the UI?](#q218)
- [Q219. Does setTimeout guarantee exact execution time?](#q219)
- [Q220. What is requestAnimationFrame useful for?](#q220)
- [Q221. What is the use case for a dedicated Web Worker?](#q221)
- [Q222. What tradeoff applies when transferring large worker buffers?](#q222)
- [Q223. What does SharedArrayBuffer enable?](#q223)
- [Q224. What is an atomic read-modify-write operation?](#q224)
- [Q225. Why can't Atomics.wait block the main browser thread?](#q225)
- [Q226. What is worker termination versus cooperative stop?](#q226)
- [Q227. How is the Node.js event loop different from a browser event loop?](#q227)
- [Q228. Why can process.nextTick cause Node I/O starvation?](#q228)
- [Q229. Why should nextTick versus Promise ordering examples identify module format?](#q229)
- [Q230. How can heavy work be split without a worker?](#q230)
- [Q231. What is the risk of a setInterval whose work takes longer than its period?](#q231)

### 11. Modules Build Tooling

- [Q232. What does an ECMAScript module provide?](#q232)
- [Q233. What distinguishes a named export from a default export?](#q233)
- [Q234. When is dynamic import appropriate?](#q234)
- [Q235. What happens when ESM modules form a cycle?](#q235)
- [Q236. How does top-level await affect dependents?](#q236)
- [Q237. What does import.meta.url represent?](#q237)
- [Q238. What is a bare module specifier?](#q238)
- [Q239. Why is CommonJS require not identical to import?](#q239)
- [Q240. What do package.json type and .mjs influence in Node?](#q240)
- [Q241. What is package exports used for?](#q241)
- [Q242. What is tree shaking meant to eliminate?](#q242)
- [Q243. Why must sideEffects metadata be accurate?](#q243)
- [Q244. What is code splitting?](#q244)
- [Q245. What does transpilation solve that polyfills do not?](#q245)
- [Q246. What are source maps used for?](#q246)
- [Q247. How do npm install and npm ci differ for reproducibility?](#q247)
- [Q248. Why should you audit distinct dependency environments?](#q248)
- [Q249. What is dependency confusion in package resolution?](#q249)

### 12. Iterators Generators

- [Q250. What makes an object iterable?](#q250)
- [Q251. What fields does iterator.next return?](#q251)
- [Q252. What does a generator function return?](#q252)
- [Q253. How can a value be passed into a suspended generator?](#q253)
- [Q254. How does yield* delegation differ from yielding an iterator itself?](#q254)
- [Q255. Why does a generator support return()?](#q255)
- [Q256. What is iterator closing?](#q256)
- [Q257. Why can generators reduce peak memory?](#q257)
- [Q258. How do iterator helpers differ from array methods?](#q258)
- [Q259. What does Iterator.from help with?](#q259)
- [Q260. What problem do explicit resource management declarations address?](#q260)
- [Q261. When would DisposableStack be useful?](#q261)
- [Q262. How does for-await-of deal with sync iterables?](#q262)
- [Q263. Why do async iterators express backpressure?](#q263)

### 13. Date Intl Json

- [Q264. What does a JavaScript Date represent internally?](#q264)
- [Q265. Why can parsing date strings cause cross-environment bugs?](#q265)
- [Q266. What is the difference between getFullYear and getUTCFullYear?](#q266)
- [Q267. Why is adding 24 hours not always adding a calendar day?](#q267)
- [Q268. How do you detect an invalid Date?](#q268)
- [Q269. What is Temporal intended to improve?](#q269)
- [Q270. What does Intl.DateTimeFormat control?](#q270)
- [Q271. How should a currency amount be formatted for display?](#q271)
- [Q272. What does Intl.PluralRules provide?](#q272)
- [Q273. How does Intl.RelativeTimeFormat help localization?](#q273)
- [Q274. Why won't JSON.stringify preserve BigInt by default?](#q274)
- [Q275. How does JSON.stringify treat undefined values?](#q275)
- [Q276. What is a JSON replacer function?](#q276)
- [Q277. What is a JSON.parse reviver?](#q277)
- [Q278. Why should you validate JSON.parse output?](#q278)
- [Q279. What happens to cyclic object graphs in JSON.stringify?](#q279)

### 14. DOM Events

- [Q280. What is the Document Object Model?](#q280)
- [Q281. How do querySelector and querySelectorAll differ?](#q281)
- [Q282. What distinguishes a live HTMLCollection from a static NodeList?](#q282)
- [Q283. Why prefer textContent for rendering user-provided text?](#q283)
- [Q284. What does innerText consider that textContent doesn't?](#q284)
- [Q285. How does DocumentFragment help DOM assembly?](#q285)
- [Q286. What happens when appendChild receives an existing node?](#q286)
- [Q287. What does cloneNode(true) include?](#q287)
- [Q288. What is DOM event capturing?](#q288)
- [Q289. Which nodes receive a bubbling event?](#q289)
- [Q290. How do event.target and event.currentTarget differ?](#q290)
- [Q291. What does preventDefault do?](#q291)
- [Q292. What is stopImmediatePropagation used for?](#q292)
- [Q293. What makes event delegation useful?](#q293)
- [Q294. Why specify passive: true on suitable scroll listeners?](#q294)
- [Q295. How can an event listener clean itself up?](#q295)
- [Q296. What does the composed flag on an event control?](#q296)
- [Q297. Why might event.composedPath be useful?](#q297)
- [Q298. How does focusin differ from focus?](#q298)
- [Q299. What is CustomEvent designed for?](#q299)
- [Q300. What is MutationObserver used for?](#q300)
- [Q301. What is ResizeObserver useful for?](#q301)
- [Q302. What is IntersectionObserver good at?](#q302)
- [Q303. What is the role of dataset?](#q303)
- [Q304. When should element.classList be preferred over rewriting className?](#q304)
- [Q305. What problem does getBoundingClientRect solve?](#q305)
- [Q306. What causes forced synchronous layout?](#q306)
- [Q307. Why should modal dialogs manage focus?](#q307)
- [Q308. How do aria-live regions support dynamic updates?](#q308)

### 15. Network Browser Storage

- [Q309. What does fetch return?](#q309)
- [Q310. Does fetch reject for a 404 or 500?](#q310)
- [Q311. Why can't a Response body simply be parsed twice?](#q311)
- [Q312. When is Response.clone useful?](#q312)
- [Q313. How can URLSearchParams help query strings?](#q313)
- [Q314. What does URL constructor resolve?](#q314)
- [Q315. What is FormData designed to represent?](#q315)
- [Q316. What is the difference between Blob and File?](#q316)
- [Q317. How can object URLs cause memory retention?](#q317)
- [Q318. What does localStorage provide?](#q318)
- [Q319. What distinguishes sessionStorage?](#q319)
- [Q320. What kind of browser data suits IndexedDB?](#q320)
- [Q321. Why can awaiting unrelated work inside an IndexedDB transaction be unsafe?](#q321)
- [Q322. What does a storage event communicate?](#q322)
- [Q323. What is BroadcastChannel used for?](#q323)
- [Q324. How does postMessage cross origin boundaries safely?](#q324)
- [Q325. What does a Service Worker do?](#q325)
- [Q326. How should a new service worker version update cached assets?](#q326)
- [Q327. How does Cache Storage differ from HTTP cache?](#q327)
- [Q328. What is stale-while-revalidate in application caching?](#q328)
- [Q329. How does a browser's History API avoid a full page reload?](#q329)
- [Q330. What is WebSocket useful for?](#q330)
- [Q331. When is EventSource simpler than WebSocket?](#q331)
- [Q332. What is a ReadableStream useful for?](#q332)
- [Q333. Why do streaming byte chunks need TextDecoder streaming mode?](#q333)
- [Q334. What is fetch credential behavior designed to control?](#q334)

### 16. Security

- [Q335. What is the same-origin policy protecting?](#q335)
- [Q336. What does CORS permit?](#q336)
- [Q337. When might a cross-origin request be preflighted?](#q337)
- [Q338. Why doesn't no-cors mode let you read an arbitrary third-party API?](#q338)
- [Q339. What is reflected XSS?](#q339)
- [Q340. What is DOM-based XSS?](#q340)
- [Q341. What does Content Security Policy mitigate?](#q341)
- [Q342. What is Trusted Types intended to reduce?](#q342)
- [Q343. What is CSRF?](#q343)
- [Q344. What does HttpOnly on a cookie prevent?](#q344)
- [Q345. What does Secure on a cookie communicate?](#q345)
- [Q346. What does SameSite control?](#q346)
- [Q347. Why shouldn't secrets be embedded in frontend builds?](#q347)
- [Q348. Why validate both client and server input?](#q348)
- [Q349. What is the danger in merging untrusted object paths?](#q349)
- [Q350. Why isn't URL encoding alone sufficient against XSS?](#q350)
- [Q351. What is Subresource Integrity?](#q351)
- [Q352. How should random session identifiers be generated?](#q352)
- [Q353. What is supply-chain risk for npm lifecycle scripts?](#q353)
- [Q354. Why avoid exposing user-sensitive data in analytics payloads?](#q354)

### 17. Performance Memory

- [Q355. What is garbage collection intended to reclaim?](#q355)
- [Q356. Why is a detached DOM node sometimes still retained?](#q356)
- [Q357. What is an unbounded cache problem?](#q357)
- [Q358. What distinguishes debounce from throttle?](#q358)
- [Q359. How do you decide whether memoization is beneficial?](#q359)
- [Q360. Why can a large synchronous JSON parse hurt responsiveness?](#q360)
- [Q361. What is critical rendering path optimization targeting?](#q361)
- [Q362. How does asynchronous script loading differ from defer?](#q362)
- [Q363. Why might splitting into too many chunks hurt performance?](#q363)
- [Q364. What does an LRU cache evict?](#q364)
- [Q365. Why is performance.now preferable for elapsed measurements?](#q365)
- [Q366. What does PerformanceObserver provide?](#q366)
- [Q367. What is layout thrashing and how can it be avoided?](#q367)
- [Q368. Why don't JavaScript engines promise a universal optimal data structure?](#q368)
- [Q369. Why shouldn't WeakRef be used for essential application state?](#q369)
- [Q370. What are FinalizationRegistry limitations?](#q370)
- [Q371. How can list virtualization improve UX?](#q371)
- [Q372. What is the benefit of capping concurrent image or data requests?](#q372)

### 18. Testing Debugging

- [Q373. What is a unit test?](#q373)
- [Q374. What is an integration test?](#q374)
- [Q375. Why test boundary inputs?](#q375)
- [Q376. What is an assertion in a test suite?](#q376)
- [Q377. How is a mock distinct from a fake implementation?](#q377)
- [Q378. Why avoid mocking every dependency?](#q378)
- [Q379. What is a deterministic test?](#q379)
- [Q380. How can asynchronous tests be made reliable?](#q380)
- [Q381. What does a debugger breakpoint help inspect?](#q381)
- [Q382. How can you debug a thrown error without adding console logs everywhere?](#q382)
- [Q383. What is a minimal reproducible example?](#q383)
- [Q384. Why is coverage percent not sufficient for correctness?](#q384)
- [Q385. What is property-based testing?](#q385)
- [Q386. What does strict deep equality in Node test utilities compare?](#q386)
- [Q387. How do you test an expected synchronous exception?](#q387)
- [Q388. Why use assert.rejects for promises?](#q388)
- [Q389. How should snapshot tests be updated?](#q389)
- [Q390. What is linting's role compared with tests?](#q390)
- [Q391. What does a TypeScript type check guarantee for plain runtime input?](#q391)

### 19. System Design Practices

- [Q392. Why make state transitions explicit in complex UI code?](#q392)
- [Q393. When should a module expose a small public interface?](#q393)
- [Q394. How can a pure reducer simplify application state updates?](#q394)
- [Q395. What is optimistic UI and its chief risk?](#q395)
- [Q396. Why need idempotency for retries of payment-like actions?](#q396)
- [Q397. What is eventual consistency in a distributed UI?](#q397)
- [Q398. Why use immutable update patterns for shared state?](#q398)
- [Q399. How should feature flags be treated?](#q399)
- [Q400. What is progressive enhancement?](#q400)
- [Q401. Why should an API have pagination and bounded page sizes?](#q401)
- [Q402. How can a client avoid inconsistent pagination during new writes?](#q402)
- [Q403. What makes a useful error response contract?](#q403)
- [Q404. Why use correlation identifiers?](#q404)
- [Q405. What does graceful degradation look like for unavailable APIs?](#q405)
- [Q406. Why separate browser/server API contracts from implementation?](#q406)
- [Q407. How should an app treat unsaved form input during navigation?](#q407)
- [Q408. How do locale and timezone affect end-user validation?](#q408)
- [Q409. Why are race conditions possible without multiple JavaScript threads?](#q409)
- [Q410. Why separate authentication from authorization?](#q410)
- [Q411. How would you design a cross-tab single-writer coordination mechanism?](#q411)

### 20. Modern Ecmascript

- [Q412. What does the year in ECMAScript 2026 mean?](#q412)
- [Q413. How should a reader classify TC39 proposals before using them?](#q413)
- [Q414. What is the benefit of feature detection for new methods?](#q414)
- [Q415. Why does the Temporal API distinguish Instant and PlainDate?](#q415)
- [Q416. What are import attributes intended to communicate?](#q416)
- [Q417. Why is JSON module import different from fetch followed by JSON.parse?](#q417)
- [Q418. What does Symbol.dispose express?](#q418)
- [Q419. Why does await using need asynchronous disposal semantics?](#q419)
- [Q420. What is a resizable ArrayBuffer intended to support?](#q420)
- [Q421. What is the risk of assuming a typed array's buffer length never changes?](#q421)
- [Q422. What is the purpose of Uint8Array base64 and hex helpers?](#q422)
- [Q423. Why can Error cause improve debugging?](#q423)
- [Q424. Why does Error.stack not form a stable machine-readable protocol?](#q424)
- [Q425. What does Math.sumPrecise improve over a simple floating-point loop?](#q425)
- [Q426. How can Iterator.concat connect separate data sources?](#q426)
- [Q427. Why use Error.isError instead of instanceof Error across realms?](#q427)
- [Q428. What does Map.getOrInsert return for an existing key holding undefined?](#q428)
- [Q429. How does Map.getOrInsertComputed avoid unnecessary work?](#q429)
- [Q430. When is WeakMap.getOrInsertComputed useful?](#q430)
- [Q431. How can the third JSON.parse reviver argument help decode a large integer?](#q431)
- [Q432. How does JSON.rawJSON change a serialization pipeline?](#q432)
- [Q433. What is Float16Array useful for and what does it sacrifice?](#q433)
- [Q434. How do inline RegExp flag modifiers differ from global regex flags?](#q434)
- [Q435. Why is Temporal not identical to a Date replacement available everywhere?](#q435)
- [Q436. What does Math.f16round simulate without storing a typed array?](#q436)

### 21. Browser Runtime Scenarios

- [Q437. What does event.stopPropagation not stop on the current target?](#q437)
- [Q438. Why can document.write erase a completed page?](#q438)
- [Q439. How does an import map resolve bare module specifiers in the browser?](#q439)
- [Q440. What is the distinction between the global object and global lexical bindings?](#q440)
- [Q441. Why can Promise.resolve not turn an expensive synchronous callback into background computation?](#q441)
- [Q442. How do web components separate a public API from internal DOM structure?](#q442)
- [Q443. How should requestIdleCallback be used on a busy page?](#q443)
- [Q444. How do transferable objects differ from shared memory between workers?](#q444)
- [Q445. What does the browser Permissions API tell an application?](#q445)
- [Q446. What is a Web Worker unable to access directly?](#q446)
- [Q447. Why do browser modules need a server during local testing?](#q447)
- [Q448. What is a JavaScript realm?](#q448)

### 22. Output prediction

- [O001. Default only for undefined](#o001)
- [O002. Sparse array membership](#o002)
- [O003. Array reference replacement](#o003)
- [O004. Numeric string sorting](#o004)
- [O005. Stable order under equal comparison](#o005)
- [O006. Sort copy mutation check](#o006)
- [O007. Remove versus copied splice](#o007)
- [O008. Negative with index](#o008)
- [O009. Array flattening depth](#o009)
- [O010. FlatMap with missing items](#o010)
- [O011. Reduce initial accumulator](#o011)
- [O012. Reduce sparse array without initial](#o012)
- [O013. Array.from map callback](#o013)
- [O014. Array constructor versus of](#o014)
- [O015. Map's NaN key equality](#o015)
- [O016. Set objects and primitive identities](#o016)
- [O017. Map reinsertion order](#o017)
- [O018. GroupBy key coercion](#o018)
- [O019. Map.groupBy identity](#o019)
- [O020. Set operations without mutation](#o020)
- [O021. Object integer-like key ordering](#o021)
- [O022. Own keys versus inherited keys](#o022)
- [O023. Object property descriptor flags](#o023)
- [O024. Symbol property enumeration](#o024)
- [O025. Assign invokes a setter](#o025)
- [O026. Spread converts getter to data property](#o026)
- [O027. Freeze shallow mutation](#o027)
- [O028. Structured graph clone](#o028)
- [O029. Private fields inherited methods](#o029)
- [O030. Static field initialization count](#o030)
- [O031. Subclass method receiver](#o031)
- [O032. Constructor return overrides instance](#o032)
- [O033. Bound constructor ignores bound receiver](#o033)
- [O034. Closure per factory](#o034)
- [O035. Shared outer binding](#o035)
- [O036. Loop lexical bindings](#o036)
- [O037. Named function expression recursion](#o037)
- [O038. Bound arguments precedence](#o038)
- [O039. Arrow call receiver ignored](#o039)
- [O040. Rest parameter length](#o040)
- [O041. Default parameter environment](#o041)
- [O042. Destructuring lazy default](#o042)
- [O043. Object rest drops specified keys](#o043)
- [O044. Rest and spread iteration](#o044)
- [O045. Nullish assignment lazy evaluation](#o045)
- [O046. Short-circuit with truthy data](#o046)
- [O047. Optional chaining side effects](#o047)
- [O048. Object string coercion hint](#o048)
- [O049. Loose equality empty string](#o049)
- [O050. Object.is signed zero](#o050)
- [O051. Boolean object truthiness](#o051)
- [O052. Safe integer boundary](#o052)
- [O053. BigInt quotient and remainder](#o053)
- [O054. Number conversion selection](#o054)
- [O055. Signed modulo correction](#o055)
- [O056. Unsigned shift](#o056)
- [O057. Floating rounding formatting](#o057)
- [O058. UTF-16 versus code points](#o058)
- [O059. Canonical Unicode forms](#o059)
- [O060. Well-formed string repair](#o060)
- [O061. Global regex state](#o061)
- [O062. Sticky regex position](#o062)
- [O063. Regex match indices](#o063)
- [O064. String replacement callback](#o064)
- [O065. String split limit](#o065)
- [O066. Intl grapheme clusters](#o066)
- [O067. JSON omission and array nulls](#o067)
- [O068. JSON replacer omit key](#o068)
- [O069. JSON reviver removes field](#o069)
- [O070. JSON date conversion](#o070)
- [O071. UTC calendar rollover](#o071)
- [O072. Invalid Date detection](#o072)
- [O073. Typed array wrap and clamp](#o073)
- [O074. DataView endian reading](#o074)
- [O075. Typed array view shares buffer](#o075)
- [O076. Typed array slice copies](#o076)
- [O077. ArrayBuffer transfer detaches](#o077)
- [O078. Generator receive value](#o078)
- [O079. Iterator close via break](#o079)
- [O080. Generator delegation result](#o080)
- [O081. Iterator laziness](#o081)
- [O082. Async iterator sequence](#o082)
- [O083. Promise executor scheduling](#o083)
- [O084. Promise continuation return](#o084)
- [O085. Recovering from rejected promise](#o085)
- [O086. Finally preserving result](#o086)
- [O087. Finally changing failure](#o087)
- [O088. All result input order](#o088)
- [O089. AllSettled records](#o089)
- [O090. Any tolerates early rejection](#o090)
- [O091. Any empty aggregate](#o091)
- [O092. Race's empty pending status](#o092)
- [O093. External resolver once only](#o093)
- [O094. Async returning promise identity](#o094)
- [O095. Await in try catches rejection](#o095)
- [O096. No await bypasses local catch](#o096)
- [O097. Microtask queued during reaction](#o097)
- [O098. Timer versus microtask](#o098)
- [O099. Abort reason state](#o099)
- [O100. URL relative resolution](#o100)
- [O101. Repeated query values](#o101)
- [O102. URLSearchParams space encoding](#o102)
- [O103. Response status handling](#o103)
- [O104. Response body consumed](#o104)
- [O105. TextDecoder split UTF-8](#o105)
- [O106. Error cause chain](#o106)
- [O107. Optional catch binding](#o107)
- [O108. Try return overridden by finally](#o108)
- [O109. Reflect.set readonly failure](#o109)
- [O110. Proxy receiver preservation](#o110)
- [O111. Revocable proxy state](#o111)
- [O112. Symbol registry identity](#o112)
- [O113. Symbol.iterator custom object](#o113)
- [O114. Symbol.hasInstance custom semantics](#o114)
- [O115. WeakMap object identity](#o115)
- [O116. Destructuring swap](#o116)
- [O117. Computed property with missing key](#o117)
- [O118. NaN sorting comparator pitfall](#o118)
- [O119. Delete object versus prototype](#o119)
- [O120. Freeze failure in strict code](#o120)
- [O121. Map callback parseInt radix trap](#o121)
- [O122. Function declaration duplicate in body](#o122)
- [O123. TDZ under typeof](#o123)
- [O124. JSON circular throw](#o124)
- [O125. Number.isInteger precision caveat](#o125)

### 23. Coding exercises and sample solutions

- [C001. Implement Debounce Utility](#c001)
- [C002. Two Sum (Indices)](#c002)
- [C003. Implement Throttle Utility](#c003)
- [C004. Maximum Subarray (Kadane's)](#c004)
- [C005. Flatten Deeply Nested Array](#c005)
- [C006. Valid Parentheses](#c006)
- [C007. Implement Promise.all Practice implementation of](#c007)
- [C008. Best Time to Buy and Sell Stock](#c008)
- [C009. Implement Deep Clone Object](#c009)
- [C010. Contains Duplicate Element](#c010)
- [C011. Implement Infinite/Fixed Currying](#c011)
- [C012. Product of Array Except Self](#c012)
- [C013. Implement Function Memoization](#c013)
- [C014. Move Zeroes to End In-Place](#c014)
- [C015. Implement Once Wrapper](#c015)
- [C016. Longest Substring Without Repeating Characters](#c016)
- [C017. Implement Pub/Sub EventEmitter](#c017)
- [C018. Container With Most Water](#c018)
- [C019. Implement LRU Cache (O(1))](#c019)
- [C020. Trapping Rain Water](#c020)
- [C021. Implement GroupBy Utility](#c021)
- [C022. Merge Overlapping Intervals](#c022)
- [C023. Chunk Array Into Sizes](#c023)
- [C024. Three Sum Unique Triplets](#c024)
- [C025. Implement Left-to-Right Pipe](#c025)
- [C026. Climbing Stairs Ways](#c026)
- [C027. Implement Right-to-Left Compose](#c027)
- [C028. Coin Change (Minimum Coins)](#c028)
- [C029. Deep Equal Comparison](#c029)
- [C030. House Robber Maximum Loot](#c030)
- [C031. Flatten Object to Dot Keys](#c031)
- [C032. Search in Rotated Sorted Array](#c032)
- [C033. Find Minimum in Rotated Sorted Array](#c033)
- [C034. Daily Temperatures Wait Days](#c034)
- [C035. Implement Pick Object Utility](#c035)
- [C036. Group Anagrams Together](#c036)
- [C037. Implement Omit Object Utility](#c037)
- [C038. Top K Frequent Elements](#c038)
- [C039. Array Intersection (Unique)](#c039)
- [C040. Subarray Sum Equals K Count](#c040)
- [C041. Array Difference](#c041)
- [C042. Longest Common Prefix](#c042)
- [C043. Unique Array Elements By Key](#c043)
- [C044. Find Missing Number in 0..N](#c044)
- [C045. Practice implementation of Array Map Function](#c045)
- [C046. Find Single Unique Element (XOR)](#c046)
- [C047. Practice implementation of Array Filter Function](#c047)
- [C048. Majority Element (> n/2 Times)](#c048)
- [C049. Practice implementation of Array Reduce Function](#c049)
- [C050. Remove Duplicates From Sorted Array Length](#c050)
- [C051. Two Sum II (1-Indexed Sorted Array)](#c051)
- [C052. Build URL Query String](#c052)
- [C053. Squares of a Sorted Array](#c053)
- [C054. Convert camelCase to snake_case](#c054)
- [C055. Evaluate Reverse Polish Notation](#c055)
- [C056. Convert snake_case to camelCase](#c056)
- [C057. Jump Game Reachability](#c057)
- [C058. Compact Array (Strip Falsy)](#c058)
- [C059. Spiral Matrix Traversal](#c059)
- [C060. Implement Array Zip](#c060)
- [C061. Rotate Square Matrix 90° Clockwise](#c061)
- [C062. Partition Array by Predicate](#c062)
- [C063. Set Matrix Zeroes In-Place](#c063)
- [C064. Clamp Number Within Bounds](#c064)
- [C065. Count Number of Islands (Grid DFS)](#c065)
- [C066. Count Occurrences (countBy)](#c066)
- [C067. Longest Consecutive Sequence](#c067)
- [C068. Invert Object Keys and Values](#c068)
- [C069. Convert Roman Numeral to Integer](#c069)
- [C070. Map Over Object Values](#c070)
- [C071. Convert Integer to Roman Numeral](#c071)
- [C072. Transform Object Keys](#c072)
- [C073. Find Kth Largest Element](#c073)
- [C074. Escape HTML Special Characters](#c074)
- [C075. Binary Search Insert Position](#c075)
- [C076. Format Bytes to Human Size](#c076)
- [C077. Find Peak Element Index](#c077)
- [C078. Mask Email Privacy Utility](#c078)
- [C079. Longest Palindromic Substring](#c079)
- [C080. Compare Semantic Versions](#c080)
- [C081. Word Break Dictionary Segmentation](#c081)
- [C082. Parse Hex Color to RGB](#c082)
- [C083. Unique Paths in M×N Grid](#c083)
- [C084. Convert RGB to Hex Color](#c084)
- [C085. Minimum Path Sum in Grid](#c085)
- [C086. Implement Array Paginator](#c086)
- [C087. Edit Distance (Levenshtein)](#c087)
- [C088. Count Leaf Values in Nested Object](#c088)
- [C089. Generate Valid Parentheses Combinations](#c089)
- [C090. Diff Changed Keys Between Objects](#c090)
- [C091. All Subsets (Power Set)](#c091)
- [C092. Run Async Tasks Sequentially](#c092)
- [C093. All Permutations of Distinct Array](#c093)
- [C094. Practice implementation of Promise.race](#c094)
- [C095. Combination Sum (Reuse Allowed)](#c095)
- [C096. Practice implementation of Promise.any](#c096)
- [C097. Maximum Product Subarray](#c097)
- [C098. Practice implementation of Promise.allSettled](#c098)
- [C099. House Robber II (Circular Street)](#c099)
- [C100. Wrap Promise With Timeout](#c100)
- [C101. Longest Increasing Subsequence (O(n log n))](#c101)
- [C102. Retry Async Operation N Times](#c102)
- [C103. Koko Eating Bananas (Binary Search Answer)](#c103)
- [C104. Concurrent Async Pool Limit](#c104)
- [C105. Minimum Ship Capacity Within D Days](#c105)
- [C106. Sliding Window Maximum](#c106)
- [C107. Sum All Numbers Recursively](#c107)
- [C108. Largest Rectangle in Histogram](#c108)
- [C109. Insert and Merge New Interval](#c109)
- [C110. Implement Practice implementation of myBind](#c110)
- [C111. Minimum Intervals to Erase](#c111)
- [C112. Can Attend All Meetings](#c112)
- [C113. Sort Objects By Property](#c113)
- [C114. Minimum Meeting Rooms Required](#c114)
- [C115. Capitalize First Letter of Each Word](#c115)
- [C116. Rotting Oranges Minimum Minutes](#c116)
- [C117. Truncate Text With Ellipsis](#c117)
- [C118. Course Schedule Cycle Detection](#c118)
- [C119. Count Vowels in String](#c119)
- [C120. Word Ladder Shortest Transformation](#c120)
- [C121. Reverse Words in Sentence](#c121)
- [C122. Find Duplicate Number (O(1) Space)](#c122)
- [C123. Find First Non-Repeating Character](#c123)
- [C124. Sort Colors (Dutch National Flag)](#c124)
- [C125. Split String Into Equal Chunks](#c125)
- [C126. Next Lexicographical Permutation](#c126)
- [C127. Safe JSON Validator](#c127)
- [C128. First Missing Positive Integer](#c128)
- [C129. Extract All Numbers From String](#c129)
- [C130. Minimum Window Substring](#c130)
- [C131. Convert Title to URL Slug](#c131)
- [C132. Longest Repeating Character Replacement](#c132)
- [C133. Union of Multiple Arrays](#c133)
- [C134. Decode Ways String Counter](#c134)
- [C135. Remove Specified Values From Array](#c135)
- [C136. Partition Equal Subset Sum](#c136)
- [C137. Take Last N Elements Safely](#c137)
- [C138. Median of Two Sorted Arrays](#c138)
- [C139. Drop First N Elements](#c139)
- [C140. Search Sorted 2D Matrix](#c140)
- [C141. Flatten Array Exactly One Level](#c141)
- [C142. Kth Smallest Element in Sorted Matrix](#c142)
- [C143. Compute Numeric Average](#c143)
- [C144. Maximum Depth of Binary Tree](#c144)
- [C145. Find Array Median](#c145)
- [C146. Invert Binary Tree](#c146)
- [C147. Create Numeric Range Array](#c147)
- [C148. Binary Tree Level Order Traversal (BFS)](#c148)
- [C149. Sum Array Objects By Key](#c149)
- [C150. Validate Binary Search Tree](#c150)
- [C151. Lowest Common Ancestor of BST](#c151)
- [C152. Diameter of Binary Tree](#c152)
- [C153. Index Object Array By Key](#c153)
- [C154. Same Binary Tree Check](#c154)
- [C155. Convert Key-Value Pairs to Object](#c155)
- [C156. Reverse Linked List Nodes](#c156)
- [C157. Check Whether Value Is Empty](#c157)
- [C158. Merge Two Sorted Linked Lists](#c158)
- [C159. Strip Null and Undefined From Object](#c159)
- [C160. Find Middle of Linked List](#c160)
- [C161. Recursively Freeze Object Tree](#c161)
- [C162. Count Palindromic Substrings](#c162)
- [C163. Merge Two Sorted Arrays](#c163)
- [C164. Counting Bits (0..N Popcount)](#c164)
- [C165. Binary Search Index Finder](#c165)
- [C166. Iterative Factorial Calculator](#c166)
- [C167. Happy Number Cycle Detection](#c167)
- [C168. Prime Number Checker](#c168)
- [C169. Plus One to Big Integer Array](#c169)
- [C170. Greatest Common Divisor (GCD)](#c170)
- [C171. Check Power of Two (O(1))](#c171)
- [C172. Least Common Multiple (LCM)](#c172)
- [C173. Generate N×N Spiral Matrix](#c173)
- [C174. Temperature Scale Converter](#c174)
- [C175. Longest Common Subsequence (LCS)](#c175)
- [C176. Run-Length String Encoding](#c176)
- [C177. Gas Station Circular Tour](#c177)
- [C178. Run-Length String Decoding](#c178)
- [C179. Minimum Jumps to Reach End](#c179)
- [C180. Find Pivot Equilibrium Index](#c180)
- [C181. Practice implementation of Array flatMap](#c181)
- [C182. Maximum Average Subarray of Length K](#c182)
- [C183. Practice implementation of Array Every](#c183)
- [C184. Practice implementation of Array Some](#c184)
- [C185. Asteroid Collision Simulation](#c185)
- [C186. Practice implementation of Array findIndex](#c186)
- [C187. Next Greater Element in Subset](#c187)
- [C188. Practice implementation of Object.entries](#c188)
- [C189. Decode `3\[a2\[c\]\]` Nested String](#c189)
- [C190. Practice implementation of Object.fromEntries](#c190)
- [C191. Check Isomorphic Strings](#c191)
- [C192. Negate Higher-Order Predicate](#c192)
- [C193. Word Pattern Bijection Match](#c193)
- [C194. Implement Partial Function Application](#c194)
- [C195. Rotate Array Right K Steps O(1) Space](#c195)
- [C196. Repeat Callback N Times](#c196)
- [C197. Maximum Sum Circular Subarray](#c197)
- [C198. Combine Keys and Values Arrays](#c198)
- [C199. Valid Anagram (O(n) Frequency)](#c199)
- [C200. Find First and Last Position in Sorted Array](#c200)
- [C201. Integer Square Root (Binary Search)](#c201)
- [C202. Check Prefix Match Against Array](#c202)
- [C203. Valid Perfect Square Check](#c203)
- [C204. Find Longest Word in Sentence](#c204)
- [C205. Reverse 32-bit Signed Integer](#c205)
- [C206. Word Frequency Map](#c206)
- [C207. Fibonacci Number (O(1) Space)](#c207)
- [C208. Alphanumeric Palindrome Check](#c208)
- [C209. N-th Tribonacci Number](#c209)
- [C210. Min Cost Climbing Stairs](#c210)
- [C211. Recursively Remove Undefined Keys](#c211)
- [C212. Target Sum With +/- Signs](#c212)
- [C213. Implement Promise Sleep Helper](#c213)
- [C214. Word Search in 2D Character Board](#c214)
- [C215. Memoize Concurrent Async Promises](#c215)
- [C216. Generate Pascal's Triangle Rows](#c216)
- [C217. Async Left-to-Right Pipe](#c217)
- [C218. Find All Numbers Appearing Twice](#c218)
- [C219. Process Items in Async Batches](#c219)
- [C220. Find All Missing Numbers in 1..N](#c220)
- [C221. Implement Prefix Trie Store](#c221)
- [C222. Max Sum of Subarray Size K](#c222)
- [C223. Minimum Size Subarray With Sum ≥ Target](#c223)
- [C224. Sliding Window Rate Limiter](#c224)
- [C225. Fruit Into Baskets (At Most 2 Types)](#c225)
- [C226. Resolve Task Dependency Order](#c226)
- [C227. Max Consecutive Ones III (Flip K Zeros)](#c227)
- [C228. Express-Style Async Middleware Runner](#c228)
- [C229. Check Subsequence Order](#c229)
- [C230. Finite State Machine Runner](#c230)
- [C231. Valid Palindrome After At Most 1 Deletion](#c231)
- [C232. Mini Dependency Injection Container](#c232)
- [C233. Backspace String Compare](#c233)
- [C234. Dynamic URL Path Param Matcher](#c234)
- [C235. Simplify Unix File Path](#c235)
- [C236. Validate Stack Push/Pop Sequences](#c236)
- [C237. Sliding Window Subarrays](#c237)
- [C238. Lemonade Change Exact Tender](#c238)
- [C239. Add Two Binary Strings](#c239)
- [C240. Assign Cookies Maximize Content Children](#c240)
- [C241. Implement Practice implementation of trimString](#c241)
- [C242. Can Place N Non-Adjacent Flowers](#c242)
- [C243. Implement String Repeat Practice implementation of](#c243)
- [C244. Car Fleet Arrival Groups](#c244)
- [C245. Implement String padStart Practice implementation of](#c245)
- [C246. Transpose 2D Matrix](#c246)
- [C247. Reverse Array In-Place Without .reverse()](#c247)
- [C248. Matrix Diagonal Sum](#c248)
- [C249. Sum Even Numbers in Nested Array](#c249)
- [C250. Flood Fill 2D Pixel Grid](#c250)
- [C251. Count Target Value Occurrences](#c251)
- [C252. Max Area of Island](#c252)
- [C253. Prefix All Keys in Object](#c253)
- [C254. Sum of Left Leaves in Binary Tree](#c254)
- [C255. Filter Object Keys By Predicate](#c255)
- [C256. Check Symmetric Mirror Tree](#c256)
- [C257. Count Total Keys Across Nested Objects](#c257)
- [C258. Root-to-Leaf Path Sum Equals Target](#c258)
- [C259. Async Retry With Delay Backoff](#c259)
- [C260. Kth Smallest Value in BST](#c260)
- [C261. Async Map With Order Preservation](#c261)
- [C262. Check Height-Balanced Binary Tree](#c262)
- [C263. Debounce Async Function Returning Promise](#c263)
- [C264. Maximum Length of Repeated Subarray](#c264)
- [C265. Implement Stoppable Counter Timer](#c265)
- [C266. Delete and Earn Points](#c266)
- [C267. Run Initializer Once Per Key](#c267)
- [C268. Minimum Perfect Squares Summing to N](#c268)
- [C269. EventBus Supporting Namespace Prefix](#c269)
- [C270. PubSub With Unsubscribe Function](#c270)
- [C271. Find Kth Largest Distinct String Integer](#c271)
- [C272. Toggle Item Presence in Array](#c272)
- [C273. Find the Town Judge (Graph In/Out Degree)](#c273)
- [C274. Move Array Element From Index To Index](#c274)
- [C275. Find Center of Star Graph](#c275)
- [C276. Group Consecutive Equal Items](#c276)
- [C277. Check If Path Exists in Undirected Graph](#c277)
- [C278. Count Connected Components (Provinces)](#c278)
- [C279. Shortest Path in Binary Matrix](#c279)
- [C280. Peak Index in a Mountain Array](#c280)
- [C281. Generate Two-Letter Avatar Initials](#c281)
- [C282. Single Element in a Sorted Array](#c282)
- [C283. Format Number in Indian Rupee Grouping](#c283)
- [C284. Arranging Coins Complete Staircase Rows](#c284)
- [C285. Collect All Values for a Deep Key](#c285)
- [C286. Check If N and Its Double Exist](#c286)
- [C287. Sort Numeric Array Descending Safely](#c287)
- [C288. Array Intersection With Frequencies](#c288)
- [C289. Find Nth Largest Unique Number](#c289)
- [C290. Ransom Note Letter Budget](#c290)
- [C291. Digital Root (Repeated Digit Sum)](#c291)
- [C292. Count Jewels Inside Stones](#c292)
- [C293. Fast Integer Power (x^n)](#c293)
- [C294. Classic FizzBuzz Sequence](#c294)
- [C295. Count Primes Strictly Less Than N](#c295)
- [C296. Remove All Adjacent Duplicate Chars](#c296)
- [C297. Check Ugly Number (Only Factors 2, 3, 5)](#c297)
- [C298. Implement Split Utility Without Regex](#c298)
- [C299. Check Power of Three](#c299)
- [C300. Convert Flat Array With parentId To Tree](#c300)
- [C301. Count Pairs With Difference K](#c301)
- [C302. Flatten Tree Into Preorder Array](#c302)
- [C303. Check Monotonic Array](#c303)
- [C304. Find Largest Lucky Integer in Array](#c304)
- [C305. Closures Countdown Stepper](#c305)
- [C306. Maximum Units on a Truck (Greedy)](#c306)
- [C307. Scoped Auto-Incrementing ID Maker](#c307)
- [C308. Minimum Time Visiting All 2D Points](#c308)
- [C309. Search Nested Objects For Predicate Match](#c309)
- [C310. Running Prefix Sum of 1D Array](#c310)
- [C311. Format Milliseconds to `mm:ss`](#c311)
- [C312. Kids With Greatest Number of Candies](#c312)
- [C313. Symmetric Difference Between Arrays](#c313)
- [C314. Shuffle Array `\[x1..xn, y1..yn\]` Interleaved](#c314)
- [C315. Toggle All Booleans in Config Object](#c315)
- [C316. Richest Customer Wealth in 2D Matrix](#c316)
- [C317. Number of Identical Good Pairs](#c317)
- [C318. Parse HTTP Cookie String Into Object](#c318)
- [C319. Check If Sentence Is Pangram](#c319)
- [C320. Reverse Only Alphabetical Letters](#c320)
- [C321. In-Memory Batch Buffer With Flush](#c321)
- [C322. Check String Rotation Match](#c322)
- [C323. Implement O(1) MinStack Helper](#c323)
- [C324. Detect Capital Usage Validity](#c324)
- [C325. Count Odd Numbers in Interval Range](#c325)
- [C326. Fixed-Size Circular Ring Buffer](#c326)
- [C327. Excel Sheet Column Title to Number](#c327)
- [C328. Mini Reactive Observable Stream](#c328)
- [C329. Hamming Distance Between Two Integers](#c329)
- [C330. Kebab & Space String to camelCase](#c330)
- [C331. Sort Array By Even-Odd Parity](#c331)
- [C332. Convert camelCase/Space to kebab-case](#c332)
- [C333. Count Indices Differing From Sorted Order](#c333)
- [C334. Maximum Product of Two Elements](#c334)
- [C335. Validate 10-Digit Indian Mobile Number](#c335)
- [C336. Find Highest Altitude Prefix Max](#c336)
- [C337. Count Non-Overlapping Substrings](#c337)
- [C338. Sum of All Odd-Length Subarrays](#c338)
- [C339. Sum All Numbers Between A and B](#c339)
- [C340. Minimum Operations to Make Array Strictly Increasing](#c340)
- [C341. Merge Multiple Arrays Sorted Unique](#c341)
- [C342. Maximum Nesting Depth of Parentheses](#c342)
- [C343. Resolve Object Values Async](#c343)
- [C344. Count Items Matching Filter Rule](#c344)
- [C345. Check If Two String Arrays Equal](#c345)
- [C346. Replace Target Value Deeply in JSON Tree](#c346)
- [C347. Truncate Sentence To K Words](#c347)
- [C348. Implement Pull-Based Next Stepper](#c348)
- [C349. Reconstruct Shuffled Indexed Sentence](#c349)
- [C350. List All Leaf Key Paths](#c350)
- [C351. Replace Digits With Shifted Characters](#c351)
- [C352. Debounce With Manual Flush Method](#c352)
- [C353. Remove Adjacent Opposite-Case Pairs](#c353)
- [C354. Retry Only When Predicate Allows](#c354)
- [C355. Count Strings Using Allowed Alphabet](#c355)
- [C356. Throttle Preserving Final Trailing Call](#c356)
- [C357. Find Final Destination City](#c357)
- [C358. Max 'balloon' Instances From Text](#c358)
- [C359. Credit Card Luhn Checksum Validator](#c359)
- [C360. Check Three Points Are Non-Collinear](#c360)
- [C361. Subtract Sum From Product of Digits](#c361)
- [C362. Maximum Distance Between Adjacent 1 Bits](#c362)
- [C363. Parse Single CSV Row Respecting Quotes](#c363)
- [C364. Distribute Candies Max Variety](#c364)
- [C365. Parse Key-Value Config String](#c365)
- [C366. Longest Harmonious Subsequence](#c366)
- [C367. Validate IPv4 Address Format](#c367)
- [C368. Shortest Subarray Matching Array Degree](#c368)
- [C369. Validate 3 or 6 Digit Hex Color Code](#c369)
- [C370. Array Partition Maximizing Pair Minimums](#c370)
- [C371. Compact Count Formatter (1.2K / 3.4M)](#c371)
- [C372. Baseball Game Score Stack](#c372)
- [C373. Crawler Log Folder Depth](#c373)
- [C374. Max Score Splitting Binary String](#c374)
- [C375. Min Flips for Alternating Binary String](#c375)
- [C376. Count Vowel Strings in Range](#c376)
- [C377. Implement Array-Backed Min Priority Queue](#c377)
- [C378. Sum of Unique Elements](#c378)
- [C379. Implement Bounded Call History Ring](#c379)
- [C380. Element Sum Minus Digit Sum](#c380)
- [C381. Left and Right Sum Differences](#c381)
- [C382. Invert Object Mapping Key -> Array of Tags](#c382)
- [C383. Buy Two Chocolates Leaving Non-Negative Money](#c383)
- [C384. K Weakest Rows in Binary Matrix](#c384)
- [C385. Build Numeric Frequency Histogram By Bucket Size](#c385)
- [C386. Count Negative Numbers in Sorted Matrix](#c386)
- [C387. Compute Weighted Average Value](#c387)
- [C388. Check Toeplitz Diagonal Matrix](#c388)
- [C389. Lucky Numbers in Matrix (Min Row, Max Col)](#c389)
- [C390. Sliding Window Average Array](#c390)
- [C391. Compute Island Perimeter in Grid](#c391)
- [C392. Reshape Matrix Dimensions Safely](#c392)
- [C393. Maximum Words Found in Sentences](#c393)
- [C394. Goal Parser Interpretation](#c394)
- [C395. Defang IPv4 Address Safely](#c395)
- [C396. Check All 'a' Appear Before 'b'](#c396)
- [C397. Count Pairs Whose Sum Less Than Target](#c397)
- [C398. Merge Strings Alternately](#c398)
- [C399. Reverse Only Vowels of a String](#c399)
- [C400. Apply Operations to Array (Merge & Shift Zeroes)](#c400)
- [C401. Find First Palindromic String in Array](#c401)
- [C402. Min Difference Between Highest and Lowest of K Scores](#c402)
- [C403. Contains Duplicate Within Distance K](#c403)
- [C404. Kth Missing Positive Integer](#c404)
- [C405. Special Array With X Elements >= X](#c405)
- [C406. Find Distance Value Between Two Arrays](#c406)
- [C407. Min Cost Move Chips Same Position](#c407)
- [C408. Maximum 69 Number Flip One Digit](#c408)
- [C409. Split Balanced L/R Strings](#c409)
- [C410. Reconstruct Permutation From I/D Pattern](#c410)
- [C411. Find Subsequence of Length K With Largest Sum](#c411)
- [C412. Sort Integers by Number of 1 Bits](#c412)
- [C413. Relative Sort Array by Reference Order](#c413)
- [C414. Minimum Absolute Difference Pairs](#c414)
- [C415. Max Product Difference Between Two Pairs](#c415)
- [C416. Average Value of Even Numbers Divisible By 3](#c416)
- [C417. Find Common Characters Across All Words](#c417)
- [C418. Most Common Non-Banned Word](#c418)
- [C419. Keyboard Row Single-Row Words](#c419)
- [C420. Reverse Each Word in Sentence Preserving Order](#c420)
- [C421. Dominant Index (>= Twice Every Other)](#c421)
- [C422. Third Distinct Maximum Number](#c422)
- [C423. Max Consecutive Ones Streak](#c423)
- [C424. Summary Ranges of Sorted Unique Ints](#c424)
- [C425. Binary Search Count Target Occurrences](#c425)
- [C426. Integer Break Maximum Product](#c426)
- [C427. Check If Two Numbers Have Same Sign](#c427)
- [C428. Check Strict Mountain Array](#c428)
- [C429. Equal Row and Column Pairs](#c429)
- [C430. Decode XORed Array](#c430)
- [C431. XOR Operation in Arithmetic Array](#c431)
- [C432. Number of Arithmetic Triplets](#c432)
- [C433. Numbers Present in At Least Two Arrays](#c433)
- [C434. Check All Characters Have Equal Frequency](#c434)
- [C435. Find Box With Maximum Count](#c435)
- [C436. Find Nearest Valid Point Sharing X or Y](#c436)
- [C437. Sign of the Product of an Array](#c437)
- [C438. Average Salary Excluding Min and Max](#c438)
- [C439. Can Form Arithmetic Progression](#c439)
- [C440. Sort Matrix Diagonally](#c440)
- [C441. Maximum Ice Cream Bars With Coins](#c441)
- [C442. Reduce Array Size to The Half](#c442)
- [C443. Partition String Into Disjoint Label Chunks](#c443)
- [C444. Boats to Save People (Weight Limit)](#c444)
- [C445. Remove K Digits to Minimize Number](#c445)
- [C446. Score of Balanced Parentheses](#c446)
- [C447. Minimum Additions to Make Parentheses Valid](#c447)
- [C448. Check String Valid By Inserting 'abc'](#c448)
- [C449. String to Integer (myAtoi)](#c449)
- [C450. Multiply Two Non-Negative Numeric Strings](#c450)
- [C451. Largest Perimeter Triangle](#c451)
- [C452. K-Diff Unique Pairs in Array](#c452)
- [C453. Subarray Sums Divisible by K](#c453)
- [C454. Max Length Equal 0s and 1s Subarray](#c454)
- [C455. Find All Anagram Start Indices in String](#c455)
- [C456. Permutation in String (Sliding Window)](#c456)
- [C457. Check Straight Line Through Coordinates](#c457)
- [C458. Longest Mountain Subarray Length](#c458)
- [C459. Maximum Nesting Number Grid Row Max](#c459)
- [C460. Triangle Minimum Path Sum](#c460)
- [C461. Unique Paths II With Obstacles](#c461)
- [C462. Find Nth Ugly Number (Factors 2, 3, 5)](#c462)
- [C463. Maximal Square of 1s Area in Binary Matrix](#c463)
- [C464. Longest Palindromic Subsequence Length](#c464)
- [C465. Letter Combinations of a Phone Number](#c465)
- [C466. Coin Change II (Number of Combinations)](#c466)
- [C467. Count Connected Components in Undirected Graph](#c467)
- [C468. Check If Undirected Graph Is Bipartite](#c468)
- [C469. Sum All Node Values in Binary Tree](#c469)
- [C470. Binary Tree Right Side View](#c470)

<!-- SAME-PAGE:INDEX:END -->

Theory + output difficulty: 65 beginner, 403 intermediate, 105 advanced. Coding tasks have their own source difficulty labels and executable fixtures.

## What is current in this edition?

The annual standard checked on **29 December 2026** is [ECMAScript 2026 / ECMA-262 17th edition](https://ecma-international.org/publications-and-standards/standards/ecma-262/), published June 2026. [TC39's rolling draft](https://tc39.es/ecma262/) is a different, evolving document currently labeled ECMAScript 2027. A standard's publication does not imply universal runtime support. New methods and syntax are discussed with support caveats. See [official specification archive](https://tc39.es/ecma262/2026/) and [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide).

## Run and test locally

Use a supported Node.js LTS release (locally verified v24.15.0 and v26.13.0); no external npm dependencies. See [version and benchmark audit](AUDIT.md). Newer features are tested separately with `npm run test:modern` and unavailable APIs are reported explicitly.

```bash
git clone https://github.com/mohitdjcet/Javascript-interview-questions.git
cd Javascript-interview-questions
npm test
```

- The QA command checks uniqueness of IDs/questions, the authored output expectations and each selected coding solution against its fixture cases.
- Try a coding problem by editing its starter file; use the individual command documented on that problem.
- `npm run build` regenerates the Markdown from source content.
- Educational exercises have limited stated contracts; passing fixtures is not proof of exhaustive correctness or production security.

## Learn with Mohit

- [Mohit Decodes website](https://mohitdecodes.in/)
- [Free Practice Lab](https://practice.mohitdecodes.in/)
- [YouTube tutorials](https://www.youtube.com/@mohitdecodes)
- [Report a content correction](https://github.com/mohitdjcet/Javascript-interview-questions/issues/new)

## Licensing and attribution

See [LICENSE.md](LICENSE.md) and [SOURCES.md](SOURCES.md). Original educational explanations are offered under CC BY 4.0 and original authored example/tooling code under MIT. Adapted Practice Lab items are separately marked. No text, code or media from the benchmark README is reproduced.

Made for learners preparing for real development interviews. If you find a factual error, open a reproducible issue with an official reference and runtime version.

<!-- SAME-PAGE:ANSWERS:START -->
## Answers on this page

Answers and sample solutions are expanded for direct navigation. Topic and exercise files remain available for focused study.

[↑ Index](#question-index)

## Answers · 01. Language Fundamentals

### Q001

**What distinguishes JavaScript from ECMAScript?**

**Level:** Beginner

ECMAScript is the language specification; JavaScript is an implementation that may also expose host capabilities. DOM and timers belong to host APIs rather than the core specification.

[↑ Index](#question-index)

### Q002

**Which values are primitives?**

**Level:** Beginner

Undefined, null, boolean, number, bigint, string and symbol are primitive values. All remaining language values are objects, including functions; primitive strings are immutable.

[↑ Index](#question-index)

### Q003

**Why is JS dynamically typed?**

**Level:** Beginner

A binding does not declare a fixed runtime type. It can refer to a number on one assignment and an object on the next; operations inspect runtime value types.

[↑ Index](#question-index)

### Q004

**Why does typeof null return object?**

**Level:** Beginner

It is a retained legacy behavior. Null has its own primitive type in the language; use value === null for a null test.

[↑ Index](#question-index)

### Q005

**How should you check for an array?**

**Level:** Beginner

Array.isArray(value) checks the array brand and works across realms. instanceof Array can fail when an array originated in another window or iframe.

[↑ Index](#question-index)

### Q006

**What does typeof a function yield?**

**Level:** Beginner

It returns the string function for callable objects. Functions are nevertheless objects and may have own properties and prototypes.

[↑ Index](#question-index)

### Q007

**Why can a const object still be modified?**

**Level:** Beginner

Const restricts reassignment of the binding, not mutation of the referenced object. Object.freeze is a separate, shallow protection.

[↑ Index](#question-index)

### Q008

**What scope does var create?**

**Level:** Beginner

In a function it belongs to the whole function; an ordinary block does not constrain it. At script top level, global environment rules apply, unlike module top level.

[↑ Index](#question-index)

### Q009

**How does let differ from var in loops?**

**Level:** Beginner

Let scoped to a loop can create a distinct binding per iteration, so callbacks capture individual values. Var has one shared function-scoped binding.

[↑ Index](#question-index)

### Q010

**What is the temporal dead zone?**

**Level:** Intermediate

A lexical binding exists once its scope starts but is inaccessible until its declaration initializes it. Access before initialization throws ReferenceError, even with typeof on that binding.

[↑ Index](#question-index)

### Q011

**What happens if you read a var before assignment?**

**Level:** Intermediate

The declaration is initialized with undefined before statements execute, but the assignment still occurs where written.

[↑ Index](#question-index)

### Q012

**What is declaration instantiation?**

**Level:** Intermediate

The engine establishes bindings before evaluating the corresponding statement sequence. Different declaration forms initialize those bindings at different moments; it is not a source-code rewrite.

[↑ Index](#question-index)

### Q013

**When does a ReferenceError differ from a TypeError?**

**Level:** Beginner

An unresolved or uninitialized binding causes ReferenceError. Applying an operation to an unsuitable value, such as calling a number, usually causes TypeError.

[↑ Index](#question-index)

### Q014

**Why can typeof undeclaredName be safe?**

**Level:** Intermediate

The operator returns undefined for a reference that cannot be resolved. It still throws for a lexical declaration in its temporal dead zone.

[↑ Index](#question-index)

### Q015

**What is strict mode useful for?**

**Level:** Beginner

It makes some silent mistakes throw, such as assigning to an undeclared identifier. Modules and class bodies are strict automatically.

[↑ Index](#question-index)

### Q016

**What becomes of top-level this in a module?**

**Level:** Intermediate

Module top-level this is undefined. Classic scripts have different global-this behavior; don't use top-level this as a portable global object reference.

[↑ Index](#question-index)

### Q017

**What is ASI and why can return surprise you?**

**Level:** Intermediate

Automatic semicolon insertion can terminate return when a line break follows it. Put the expression on the same line or use an opening parenthesis immediately after return.

[↑ Index](#question-index)

### Q018

**What is a block statement?**

**Level:** Beginner

Braces group statements and establish lexical scope for let, const and class declarations. They do not by themselves define a separate var scope.

[↑ Index](#question-index)

### Q019

**Why add braces around switch cases with let?**

**Level:** Intermediate

Cases share a single switch lexical scope unless you introduce nested blocks. Repeated lexical names across cases otherwise cause a syntax error.

[↑ Index](#question-index)

### Q020

**Is null the same as undefined?**

**Level:** Beginner

No. Undefined often denotes a missing initialization or value; null is an explicit primitive commonly used to represent deliberate absence.

[↑ Index](#question-index)

### Q021

**What is passed into a function when you pass an object?**

**Level:** Beginner

The argument value is copied, which may refer to the same object. Mutating that object is visible to the caller; reassigning the parameter is not.

[↑ Index](#question-index)

### Q022

**How does optional chaining short-circuit?**

**Level:** Intermediate

A null or undefined base causes the optional access to yield undefined rather than throw. It does not suppress exceptions from existing getters or arbitrary nested expressions.

[↑ Index](#question-index)

### Q023

**When should you use nullish coalescing rather than logical OR?**

**Level:** Intermediate

Use ?? when only null and undefined mean missing. Logical OR also replaces falsy values such as zero, false and an empty string.

[↑ Index](#question-index)

### Q024

**What is the effect of logical AND on nonboolean operands?**

**Level:** Intermediate

It returns the first falsy operand, or the final operand if none is falsy. It short-circuits and does not necessarily return a boolean.

[↑ Index](#question-index)

### Q025

**Why do chained comparisons not work like mathematical notation?**

**Level:** Intermediate

The first comparison produces a boolean that participates in the next comparison. Use two comparisons joined with && to express a bounded range.

[↑ Index](#question-index)

### Q026

**What is the difference between lexical environments and the call stack?**

**Level:** Advanced

Lexical environments hold bindings and outer references; stack frames represent active calls. An escaped closure may keep an environment alive after its creating call returns.

[↑ Index](#question-index)

### Q027

**What does the comma operator return?**

**Level:** Intermediate

It evaluates expressions from left to right and returns the final expression's value. Earlier expressions may have side effects; distinguish it from comma syntax in declarations and argument lists.

[↑ Index](#question-index)

### Q028

**What is the purpose of a labeled break?**

**Level:** Intermediate

It exits the statement with that label, useful when escaping nested loops. Prefer a helper function or clear loop conditions when labels become hard to follow.

[↑ Index](#question-index)

### Q029

**Why are template literals more than quoted strings?**

**Level:** Beginner

They permit interpolation and multiline source. Tagged templates also pass literal string segments and evaluated substitutions separately to a tag function.

[↑ Index](#question-index)

### Q030

**What happens when a module binding is imported?**

**Level:** Advanced

It becomes a read-only view of the exporting module's live binding, not a simple snapshot. The importer cannot assign to the imported name.

[↑ Index](#question-index)

## Answers · 02. Type Conversion

### Q031

**When does strict equality return true?**

**Level:** Beginner

Operands must have the same type; primitives compare by the corresponding value rules, objects by identity. Number NaN is unequal to itself and signed zero values compare equal.

[↑ Index](#question-index)

### Q032

**How is Object.is different from ===?**

**Level:** Intermediate

Object.is treats NaN as equal to NaN and distinguishes +0 from -0. Both compare object identities rather than deep contents.

[↑ Index](#question-index)

### Q033

**What equality algorithm does Set use?**

**Level:** Intermediate

SameValueZero considers NaN equal to itself and both signed zeros equal. Objects still match by identity, not by structure.

[↑ Index](#question-index)

### Q034

**Which values become false in boolean conversion?**

**Level:** Beginner

False, undefined, null, zero (including -0), 0n, NaN and the empty string are falsy. Ordinary objects are truthy; document.all is a historical browser exception.

[↑ Index](#question-index)

### Q035

**How does + choose concatenation or arithmetic?**

**Level:** Intermediate

It converts both operands to primitives. A string operand then selects concatenation; otherwise numeric arithmetic applies, with Number and BigInt mixing forbidden.

[↑ Index](#question-index)

### Q036

**Why does Number.isNaN differ from isNaN?**

**Level:** Intermediate

Number.isNaN is true only for the actual numeric NaN value. Global isNaN first coerces the argument to number, which can turn nonnumeric strings into NaN.

[↑ Index](#question-index)

### Q037

**Why is parseInt('42px', 10) not Number('42px')?**

**Level:** Beginner

parseInt consumes a valid prefix for the requested radix; Number requires the whole string to represent a number after whitespace handling.

[↑ Index](#question-index)

### Q038

**Why specify a radix to parseInt?**

**Level:** Intermediate

The radix expresses the intended digit base and avoids accidental handling of prefixed strings. For decimal input use 10.

[↑ Index](#question-index)

### Q039

**How do Number and parseFloat handle empty strings?**

**Level:** Intermediate

Number trims an empty string and produces zero. parseFloat does not find a numeric prefix and returns NaN.

[↑ Index](#question-index)

### Q040

**What determines object-to-primitive conversion?**

**Level:** Advanced

Symbol.toPrimitive can supply a primitive for a requested hint; otherwise valueOf and toString are tried in a hint-dependent order. Returning only objects ultimately throws TypeError.

[↑ Index](#question-index)

### Q041

**Can you concatenate a Symbol implicitly?**

**Level:** Intermediate

Ordinary string concatenation with a symbol may throw TypeError. String(symbol) explicitly produces its descriptive string; this distinction prevents accidental coercion.

[↑ Index](#question-index)

### Q042

**Why do identical-looking objects compare unequal?**

**Level:** Intermediate

Each object creation creates a separate identity. Compare selected fields or an explicit deep equality algorithm when content comparison is required.

[↑ Index](#question-index)

### Q043

**What does loose equality do for null and undefined?**

**Level:** Intermediate

They compare equal with ==, but neither equals other primitive values by this special rule. For ordinary application code use explicit conditions or ===.

[↑ Index](#question-index)

### Q044

**What is special about BigInt and Number arithmetic?**

**Level:** Advanced

Mixed arithmetic throws rather than silently narrowing precision. Explicitly convert based on range requirements; relational and loose equality comparisons have separate rules.

[↑ Index](#question-index)

### Q045

**How does an empty array become zero in arithmetic?**

**Level:** Intermediate

Array-to-primitive conversion normally produces an empty string, then numeric conversion yields zero. This explains coercion but isn't a recommended coding technique.

[↑ Index](#question-index)

### Q046

**Why does Boolean([]) return true?**

**Level:** Beginner

Array values are objects, and ordinary objects are truthy even if they have length zero. Test length explicitly.

[↑ Index](#question-index)

### Q047

**What is a wrapper object?**

**Level:** Intermediate

Object(3) or new Number(3) makes an object holding a primitive value internally. It is truthy and not strictly equal to 3; prefer primitives for ordinary data.

[↑ Index](#question-index)

### Q048

**How can custom coercion become a security concern?**

**Level:** Advanced

Coercion can invoke user-controlled methods and getters, leading to side effects or exceptions. Validate external data and avoid assuming object conversion is pure.

[↑ Index](#question-index)

## Answers · 03. Functions Closures

### Q049

**What makes functions first-class values?**

**Level:** Beginner

They can be assigned to bindings, passed as arguments and returned from other functions. A callback is simply a function handed to another operation.

[↑ Index](#question-index)

### Q050

**What is a higher-order function?**

**Level:** Beginner

It takes one or more functions, returns a function, or both. Array map and a function-wrapper factory are examples.

[↑ Index](#question-index)

### Q051

**What is a pure function?**

**Level:** Beginner

For the same inputs, it returns the same result without observable side effects. Reading changing external state or mutating a caller-owned object generally breaks purity.

[↑ Index](#question-index)

### Q052

**How does a closure retain a variable?**

**Level:** Intermediate

The created function carries a reference to its lexical environment. When invoked elsewhere, it resolves outer bindings according to where it was defined.

[↑ Index](#question-index)

### Q053

**Why might event listeners accidentally retain large objects?**

**Level:** Intermediate

A listener's closure can reference objects from its defining environment. Remove obsolete listeners and avoid capturing large state unnecessarily.

[↑ Index](#question-index)

### Q054

**How does an ordinary function determine this?**

**Level:** Intermediate

A plain call, method call, constructor call or explicit call/apply/bind establishes this according to the call form. An arrow function does not create its own this.

[↑ Index](#question-index)

### Q055

**Why does extracting a method lose its receiver?**

**Level:** Intermediate

An assignment such as const run = obj.run keeps the function value, not the property-reference receiver. Later run() follows ordinary standalone call rules.

[↑ Index](#question-index)

### Q056

**What is lexical this in arrows?**

**Level:** Intermediate

An arrow resolves this through its surrounding scope. call, apply and bind cannot change that captured this, although bind can prefill arguments.

[↑ Index](#question-index)

### Q057

**When can't an arrow be called using new?**

**Level:** Intermediate

Arrow functions lack a construct internal method. The attempt throws TypeError; use a constructor function or class for constructible behavior.

[↑ Index](#question-index)

### Q058

**What does Function.prototype.call do?**

**Level:** Beginner

It invokes a function immediately using the supplied receiver and individual arguments. It is not a wrapper or delayed execution.

[↑ Index](#question-index)

### Q059

**What problem does apply solve?**

**Level:** Beginner

It invokes a function with an explicit receiver and argument values drawn from an array-like object. Spread syntax is an alternative for iterable argument lists.

[↑ Index](#question-index)

### Q060

**What does bind return?**

**Level:** Intermediate

A new bound function with a stored target, receiver and initial arguments. Constructor calls on suitable bound functions use construction semantics instead of the bound receiver.

[↑ Index](#question-index)

### Q061

**Why use rest parameters instead of arguments?**

**Level:** Intermediate

Rest parameters create an actual array of remaining arguments and work in arrows. The arguments object is array-like and ordinary-function scoped.

[↑ Index](#question-index)

### Q062

**When are default parameter expressions evaluated?**

**Level:** Intermediate

At each invocation, when that parameter's value is undefined. Evaluation happens left to right, enabling defaults that refer to earlier parameters.

[↑ Index](#question-index)

### Q063

**Why can a default parameter not read a body declaration?**

**Level:** Advanced

Parameter initializers execute in a parameter environment that cannot see declarations in the later function body environment.

[↑ Index](#question-index)

### Q064

**What is currying versus partial application?**

**Level:** Intermediate

Currying converts a multi-argument function into successive single-argument functions. Partial application fixes some arguments of a function; it need not enforce single-argument calls.

[↑ Index](#question-index)

### Q065

**What is composition versus piping?**

**Level:** Intermediate

Composition combines functions so each result feeds the next; conventional compose applies right to left while pipe applies left to right. Pick and document one convention.

[↑ Index](#question-index)

### Q066

**What makes memoization unsafe for some functions?**

**Level:** Intermediate

Memoization reuses cached results for equivalent keys. Side effects, changing external state, mutable arguments or unbounded caches can make it incorrect or costly.

[↑ Index](#question-index)

### Q067

**What is recursion?**

**Level:** Beginner

A function solves a problem using calls on smaller inputs and a base case. Deep recursion may exhaust the call stack; iteration is often preferable for unbounded input.

[↑ Index](#question-index)

### Q068

**Does JavaScript guarantee deep tail recursion on every engine?**

**Level:** Advanced

No practical cross-engine stack-safety guarantee exists for ordinary application code. Do not rely on universal implementation of proper tail calls; use a loop if stack depth is untrusted.

[↑ Index](#question-index)

### Q069

**What is an IIFE used for today?**

**Level:** Intermediate

It runs a function immediately, introducing a scope for temporary declarations. Modules and block scope make many historical IIFE uses unnecessary.

[↑ Index](#question-index)

### Q070

**How can a factory provide private state?**

**Level:** Intermediate

Return methods that close over bindings declared inside the factory rather than returning those bindings directly. Each factory call can create independent state.

[↑ Index](#question-index)

### Q071

**What is a reentrant function?**

**Level:** Advanced

It remains correct if called again before an earlier invocation finishes, directly or indirectly. Avoid uncontrolled shared mutable temporary state or explicitly serialize work.

[↑ Index](#question-index)

### Q072

**What does Function.length count?**

**Level:** Intermediate

Formal parameters before the first parameter with a default; rest parameters are excluded. It is not proof of how many arguments callers actually supply.

[↑ Index](#question-index)

### Q073

**Why can a callback execute later than expected?**

**Level:** Intermediate

A host or library controls when the callback is called. It may be synchronous, enqueued as a task, scheduled as a microtask or never invoked after cancellation.

[↑ Index](#question-index)

### Q074

**What is a function expression?**

**Level:** Intermediate

It creates a function value as part of an expression. A named function expression can refer to its own name internally for recursion without adding an outer declaration.

[↑ Index](#question-index)

### Q075

**What is the difference between a closure over a binding and over a value?**

**Level:** Advanced

Closures normally access the current value of a shared captured binding. Capture another constant or pass a parameter if a snapshot of the value is needed.

[↑ Index](#question-index)

## Answers · 04. Objects Prototypes

### Q076

**How can an object be created without Object.prototype?**

**Level:** Beginner

Object.create(null) makes an object with null prototype, so inherited methods such as toString are absent. Use Object.hasOwn for property membership.

[↑ Index](#question-index)

### Q077

**How does prototype delegation resolve a property?**

**Level:** Intermediate

Lookup tries the object's own property, then walks the prototype links until it finds a matching descriptor or reaches null.

[↑ Index](#question-index)

### Q078

**What is the distinction between constructor.prototype and an instance prototype?**

**Level:** Intermediate

A constructible function's prototype property often supplies the internal prototype of newly constructed instances. It is not the internal prototype of the constructor function itself.

[↑ Index](#question-index)

### Q079

**How do you test whether a key is an own property?**

**Level:** Beginner

Object.hasOwn(obj, key) ignores inherited properties and works even for objects without Object.prototype methods.

[↑ Index](#question-index)

### Q080

**How does the in operator differ from Object.hasOwn?**

**Level:** Intermediate

The in operator finds own or inherited properties. Object.hasOwn reports only keys directly present on the object.

[↑ Index](#question-index)

### Q081

**What is a data property descriptor?**

**Level:** Intermediate

It has a stored value and flags for writable, enumerable and configurable. These flags govern assignment, enumeration and descriptor changes.

[↑ Index](#question-index)

### Q082

**What is an accessor property?**

**Level:** Intermediate

A descriptor with getter and/or setter functions instead of a stored value. Access can execute arbitrary logic and cause side effects.

[↑ Index](#question-index)

### Q083

**How does Object.defineProperty initialize omitted flags?**

**Level:** Intermediate

When defining a new property without specifying writable, enumerable and configurable, the flags default to false. Assignment-created properties usually have all three true.

[↑ Index](#question-index)

### Q084

**What does Object.preventExtensions prevent?**

**Level:** Intermediate

It prevents adding own properties and changing the prototype to a different value. Existing writable properties can still change, and configurable ones may be deleted.

[↑ Index](#question-index)

### Q085

**How does Object.seal differ from freeze?**

**Level:** Intermediate

Seal prevents extensions and makes existing properties nonconfigurable. Freeze additionally makes data properties nonwritable; accessors and nested objects may still perform mutation.

[↑ Index](#question-index)

### Q086

**Why is Object.freeze shallow?**

**Level:** Intermediate

It operates on the object's own descriptors but does not recursively freeze referenced objects. A nested array or object can remain mutable.

[↑ Index](#question-index)

### Q087

**What is prototype pollution?**

**Level:** Advanced

Untrusted input is used to write to dangerous inherited paths, modifying shared prototype behavior. Validate keys, use Map or null-prototype dictionaries and avoid unsafe generic path assignment.

[↑ Index](#question-index)

### Q088

**What does Object.assign copy?**

**Level:** Intermediate

Own enumerable string and symbol properties are read from sources and assigned to a target. It is shallow and may invoke source getters or target setters.

[↑ Index](#question-index)

### Q089

**How does object spread differ from Object.assign?**

**Level:** Intermediate

Both copy own enumerable properties shallowly. Spread defines data properties in a new object literal rather than invoking target setters as assign can.

[↑ Index](#question-index)

### Q090

**Why can JSON serialization fail as a cloning technique?**

**Level:** Intermediate

It cannot preserve functions, undefined, symbols, cyclic graphs, BigInt or custom prototypes. Dates become strings and some values are dropped or replaced.

[↑ Index](#question-index)

### Q091

**What can structuredClone preserve?**

**Level:** Intermediate

It handles cyclic graph references and many structured built-in types such as Date, Map and typed arrays. Functions and DOM nodes generally are not cloneable; it is not a custom prototype copier.

[↑ Index](#question-index)

### Q092

**What does transferring an ArrayBuffer do?**

**Level:** Advanced

A supported structured clone transfer moves ownership of its memory into the result. The original buffer is detached and should no longer be used.

[↑ Index](#question-index)

### Q093

**What key order does Object.keys follow?**

**Level:** Intermediate

Own enumerable string keys are reported in the specified property order: array-index keys numerically first, other string keys by creation order. Symbols are excluded.

[↑ Index](#question-index)

### Q094

**How can you list own symbol keys?**

**Level:** Intermediate

Object.getOwnPropertySymbols returns own symbol keys regardless of enumerability. Reflect.ownKeys combines all own string and symbol keys.

[↑ Index](#question-index)

### Q095

**Why is for-in usually wrong for array values?**

**Level:** Intermediate

It enumerates enumerable property names, potentially inherited and nonindex keys. Use for-of for iterable values or a dedicated indexed loop for index control.

[↑ Index](#question-index)

### Q096

**When should you prefer Map over plain objects?**

**Level:** Beginner

Map supports arbitrary key identity and has explicit size, iteration and mutation operations. Objects are valuable for fixed named records and JSON serialization.

[↑ Index](#question-index)

### Q097

**How does a Proxy intercept operations?**

**Level:** Advanced

A proxy wraps a target and handler; traps can customize operations such as get, set or ownKeys. The engine enforces invariants for some target descriptors.

[↑ Index](#question-index)

### Q098

**What does Reflect.get's receiver argument matter for?**

**Level:** Advanced

It specifies this for a getter and participates in normal property lookup behavior. A proxy get trap can pass the receiver through to preserve delegation semantics.

[↑ Index](#question-index)

### Q099

**What is revocable proxy useful for?**

**Level:** Advanced

Proxy.revocable returns a proxy and a revoke function. After revocation, operations on that proxy throw, enabling controlled termination of access.

[↑ Index](#question-index)

### Q100

**What is private ownership using a WeakMap?**

**Level:** Intermediate

Store metadata keyed by object identity in a WeakMap inaccessible to unrelated code. The map does not keep an otherwise unreachable object key alive.

[↑ Index](#question-index)

## Answers · 05. Classes Inheritance

### Q101

**What is a class in JavaScript?**

**Level:** Beginner

A class declaration defines a constructor and associated prototype methods using specific syntax and strict semantics, built on prototype delegation.

[↑ Index](#question-index)

### Q102

**Why must derived constructors call super before accessing this?**

**Level:** Intermediate

Super constructs and initializes the derived instance's this binding. Accessing this before initialization throws ReferenceError.

[↑ Index](#question-index)

### Q103

**Where are ordinary instance methods stored?**

**Level:** Intermediate

Methods declared in a class body normally reside on the prototype, so instances share the function. Public field functions are initialized individually on each instance.

[↑ Index](#question-index)

### Q104

**What is a static method?**

**Level:** Intermediate

A static method is a property of the class constructor, not the instance prototype. It often supplies factory or utility operations related to the class.

[↑ Index](#question-index)

### Q105

**What makes private fields truly private?**

**Level:** Intermediate

Names beginning with # are lexically scoped private elements enforced by language operations. They aren't ordinary string properties and cannot be reached with obj['#x'].

[↑ Index](#question-index)

### Q106

**Why does a method using #private fail on some proxies?**

**Level:** Advanced

The private access checks the actual object's class brand; a proxy wrapping an instance generally lacks the target's private brand. Avoid transparent proxy assumptions for private fields.

[↑ Index](#question-index)

### Q107

**Can a derived class access its parent's private field directly?**

**Level:** Intermediate

No, a private name is lexically limited to its declaring class. The parent can expose a controlled method to access its private state.

[↑ Index](#question-index)

### Q108

**How do public class fields initialize?**

**Level:** Intermediate

Fields initialize on each instance; a base class initializes them before its constructor body, a derived class after super returns. Initializers execute for each constructed instance.

[↑ Index](#question-index)

### Q109

**What is a static initialization block?**

**Level:** Intermediate

It runs during class evaluation and can initialize static state while accessing private static elements. It cannot use await in an ordinary static block.

[↑ Index](#question-index)

### Q110

**How does super.method() choose a method and receiver?**

**Level:** Advanced

It starts lookup at the prototype of the method's home object but invokes the method with the current this. It is not equivalent to simply calling a method on the parent constructor.

[↑ Index](#question-index)

### Q111

**What does overriding an inherited method mean?**

**Level:** Intermediate

A subclass's prototype defines the same key; ordinary lookup finds that method first. The method can delegate via super where appropriate.

[↑ Index](#question-index)

### Q112

**What is composition as an alternative to class inheritance?**

**Level:** Intermediate

Build behavior from collaborating objects or functions instead of relying on a single inheritance tree. It often improves substitutability and limits coupling.

[↑ Index](#question-index)

### Q113

**How does instanceof behave across frames?**

**Level:** Advanced

Default instanceof checks whether the constructor's prototype appears in an object's prototype chain, so cross-realm values may fail checks. Built-in brand checks or explicit interfaces can be better.

[↑ Index](#question-index)

### Q114

**Why can't a class declaration be used before its initialization?**

**Level:** Intermediate

Its lexical binding is in the temporal dead zone until class evaluation completes. Unlike many function declarations, the class constructor isn't available earlier.

[↑ Index](#question-index)

### Q115

**What does new.target identify?**

**Level:** Advanced

Inside construction it identifies the constructor originally targeted by new or Reflect.construct. It is undefined for ordinary calls.

[↑ Index](#question-index)

## Answers · 06. Arrays Collections

### Q116

**What is the difference between slice and splice?**

**Level:** Beginner

Slice returns a shallow copied range without changing the original. Splice changes the original by removing and/or inserting elements and returns removed elements.

[↑ Index](#question-index)

### Q117

**When should you use map?**

**Level:** Beginner

When each visited element should produce one result element in a new array. Avoid using map purely for side effects; forEach or a loop is clearer.

[↑ Index](#question-index)

### Q118

**What does filter retain?**

**Level:** Beginner

Elements whose predicate result converts to true, in original order. It creates a new shallow array, leaving referenced objects shared.

[↑ Index](#question-index)

### Q119

**Why can reduce fail on an empty array?**

**Level:** Intermediate

Without an initial accumulator, reduce searches for a present first element and throws if there is none. Pass an appropriate initial value.

[↑ Index](#question-index)

### Q120

**Does forEach wait for async callbacks?**

**Level:** Intermediate

No. It ignores callback return values and returns undefined; use for-of with await for serial work or Promise.all with map for concurrent work.

[↑ Index](#question-index)

### Q121

**What does find return when no match exists?**

**Level:** Beginner

Undefined. This can be ambiguous if undefined is itself a valid matching value; findIndex returns -1 when there is no match.

[↑ Index](#question-index)

### Q122

**Why does default Array.sort mishandle numeric order?**

**Level:** Intermediate

Without a comparator, values are compared as string representations. A numeric ascending comparator uses a-b for finite numbers.

[↑ Index](#question-index)

### Q123

**What makes a comparator well formed?**

**Level:** Intermediate

It should be consistent, transitive, antisymmetric in sign and free from side effects that change comparison outcomes. Otherwise ordering can differ across implementations.

[↑ Index](#question-index)

### Q124

**Is Array.sort stable?**

**Level:** Intermediate

Modern ECMAScript requires stable sorting, preserving the relative order of equal comparator results. Sort still mutates the original array.

[↑ Index](#question-index)

### Q125

**What does toSorted change?**

**Level:** Intermediate

It returns a sorted copy instead of changing the original array. It is useful for immutable updates and is available in modern engines.

[↑ Index](#question-index)

### Q126

**What does toReversed return?**

**Level:** Intermediate

A new array with reverse element order. Unlike reverse, it doesn't modify the input.

[↑ Index](#question-index)

### Q127

**When would toSpliced replace splice?**

**Level:** Intermediate

When you want an array with changed positions but need to preserve the original array. It returns the updated copy rather than an array of removed elements.

[↑ Index](#question-index)

### Q128

**How does array.with help immutable updates?**

**Level:** Intermediate

It returns a copy with one indexed position replaced, and supports negative indices. Out-of-range indices throw RangeError.

[↑ Index](#question-index)

### Q129

**What does Array.prototype.at(-1) return?**

**Level:** Intermediate

The last element, or undefined for an empty array. It provides relative indexing without using length-1.

[↑ Index](#question-index)

### Q130

**What does includes use for equality?**

**Level:** Intermediate

SameValueZero, allowing includes(NaN) to find NaN unlike indexOf. It doesn't recursively compare object contents.

[↑ Index](#question-index)

### Q131

**Why do sparse holes behave differently than undefined elements?**

**Level:** Intermediate

A hole lacks an own indexed property. Methods such as map skip many missing elements, while array iteration values can produce undefined for a hole.

[↑ Index](#question-index)

### Q132

**What does delete arr[index] do?**

**Level:** Intermediate

It removes that property but does not shift neighbors or shorten length. Splice removes and shifts when dense positional behavior is needed.

[↑ Index](#question-index)

### Q133

**How does Array.from treat an iterable?**

**Level:** Intermediate

It consumes iterable values into a new array and can apply a mapping function. It also supports array-like objects with length when no iterator is supplied.

[↑ Index](#question-index)

### Q134

**What distinction makes Array.of useful?**

**Level:** Intermediate

Array.of(3) creates [3], whereas new Array(3) creates an array with length three and holes. Of always treats arguments as elements.

[↑ Index](#question-index)

### Q135

**What does flatMap combine?**

**Level:** Intermediate

It maps visited elements and flattens returned arrays one level. It is useful when one input produces zero, one or several result elements.

[↑ Index](#question-index)

### Q136

**What does findLast do?**

**Level:** Intermediate

It searches from the end and returns the first matching value in that direction or undefined. findLastIndex supplies the index instead.

[↑ Index](#question-index)

### Q137

**How can you deduplicate primitive values with Set?**

**Level:** Intermediate

Construct new Set(values) and spread its iteration result into an array. It preserves initial insertion order and follows SameValueZero equality.

[↑ Index](#question-index)

### Q138

**Why doesn't Set deduplicate structurally equal objects?**

**Level:** Intermediate

The keys are object identities. Choose a stable identity key or explicit structural equivalence strategy for records.

[↑ Index](#question-index)

### Q139

**How does Map retain insertion history?**

**Level:** Intermediate

Iteration follows first insertion order for existing keys. Changing a key's value preserves position; deleting and reinserting moves it to the end.

[↑ Index](#question-index)

### Q140

**Why does WeakMap not provide size or iteration?**

**Level:** Advanced

The presence of weak keys is affected by garbage collection timing. Exposing membership enumeration would make reachability timing observable.

[↑ Index](#question-index)

### Q141

**Which values can modern WeakMap use as keys?**

**Level:** Intermediate

Objects and nonregistered symbols under modern ECMAScript. Check engine support for symbol weak keys; ordinary primitives and registered symbols are unsuitable.

[↑ Index](#question-index)

### Q142

**When would Set.intersection be convenient?**

**Level:** Intermediate

To return values appearing in two sets under Set equality. Method compatibility depends on the engine; feature detect for older runtimes.

[↑ Index](#question-index)

### Q143

**What does Set.difference calculate?**

**Level:** Intermediate

It returns a new set containing receiver elements absent from the supplied set-like object. Order follows the method's specification, and the receiver is not mutated.

[↑ Index](#question-index)

### Q144

**What does Set.symmetricDifference calculate?**

**Level:** Intermediate

It builds a new set of values present in exactly one of the two inputs. Useful when comparing selections; distinguish it from ordinary one-sided difference.

[↑ Index](#question-index)

### Q145

**How does Object.groupBy differ from Map.groupBy?**

**Level:** Intermediate

Object.groupBy groups under property keys in a null-prototype object, coercing keys; Map.groupBy preserves arbitrary key identities in a Map.

[↑ Index](#question-index)

### Q146

**Why can Array.fromAsync improve asynchronous iteration?**

**Level:** Advanced

It consumes sync or async iterable/array-like values and supports an async mapping function, producing a promise for the array; it isn't a parallel Promise.all replacement.

[↑ Index](#question-index)

### Q147

**When does a typed array outperform a standard array?**

**Level:** Intermediate

It provides fixed element-format storage backed by a binary buffer, making binary processing and predictable numeric layout convenient. Performance depends on workload and engine.

[↑ Index](#question-index)

### Q148

**What is DataView used for?**

**Level:** Intermediate

Reading and writing multi-byte numeric values in an ArrayBuffer with explicit offsets and endianness. Typed arrays use their own element layout.

[↑ Index](#question-index)

### Q149

**Why does Uint8Array assignment wrap numbers?**

**Level:** Advanced

Normal unsigned eight-bit conversion maps values modulo 256 after numeric conversion. Uint8ClampedArray instead clamps and rounds into the representable range.

[↑ Index](#question-index)

### Q150

**Why is a typed array not interchangeable with Array?**

**Level:** Intermediate

It has fixed binary element representation, doesn't support changing length using push/splice, and uses typed array-specific operations and brand rules.

[↑ Index](#question-index)

## Answers · 07. Numbers Bigint Math

### Q151

**Why does 0.1 + 0.2 differ from 0.3?**

**Level:** Beginner

Binary floating-point cannot represent all decimal fractions exactly. The sum and 0.3 round to nearby but different representable numbers.

[↑ Index](#question-index)

### Q152

**When is Number.EPSILON useful?**

**Level:** Intermediate

It represents the spacing between 1 and the next representable number greater than 1. Relative or scale-aware comparisons are usually better than a fixed epsilon for arbitrary magnitudes.

[↑ Index](#question-index)

### Q153

**What makes a safe integer?**

**Level:** Beginner

An integer in the inclusive range between -(2^53-1) and 2^53-1, where Number can represent consecutive integers exactly.

[↑ Index](#question-index)

### Q154

**What happens to a Number beyond the safe range?**

**Level:** Intermediate

Some distinct integer values round to the same Number, making exact counting or identifiers unsafe. Consider BigInt or strings instead.

[↑ Index](#question-index)

### Q155

**How can signed zero be detected?**

**Level:** Intermediate

Object.is(x, -0) distinguishes it. Division by zero also exposes the sign in Infinity, but Object.is is clearer.

[↑ Index](#question-index)

### Q156

**What does Number.isFinite reject?**

**Level:** Intermediate

It accepts only finite Number values; Infinity, -Infinity, NaN and nonnumbers return false. Global isFinite coerces first.

[↑ Index](#question-index)

### Q157

**What happens when BigInt values are divided?**

**Level:** Intermediate

Integer division truncates toward zero. Use Number arithmetic or rational representations if fractional results are required.

[↑ Index](#question-index)

### Q158

**Can Math functions consume BigInt directly?**

**Level:** Intermediate

Most Math operations expect Number and throw for BigInt. Use appropriate BigInt arithmetic or explicit safe conversions.

[↑ Index](#question-index)

### Q159

**Why should money not be stored as floating-point major units?**

**Level:** Intermediate

Fractions such as 0.1 can produce rounding errors across calculations. Integer minor units or a decimal library with explicit rounding are often safer.

[↑ Index](#question-index)

### Q160

**How do remainder and mathematical modulo differ with negative dividends?**

**Level:** Intermediate

JavaScript % is remainder with sign following the dividend. For positive modulus m, ((x % m) + m) % m provides a nonnegative modulo.

[↑ Index](#question-index)

### Q161

**What is the difference between Math.floor and Math.trunc?**

**Level:** Intermediate

Floor rounds toward negative infinity while trunc removes the fractional portion toward zero. They differ for negative nonintegers.

[↑ Index](#question-index)

### Q162

**Why avoid bitwise operators for large integer arithmetic?**

**Level:** Intermediate

Number bitwise operations generally convert to 32-bit integer representations, discarding high bits. BigInt supports arbitrary-width bitwise operations with different constraints.

[↑ Index](#question-index)

### Q163

**What does >>> accomplish?**

**Level:** Intermediate

Unsigned right shift interprets a Number's 32-bit representation as unsigned and inserts zero bits. BigInt does not define this unsigned shift.

[↑ Index](#question-index)

### Q164

**Why is Math.random inappropriate for secret tokens?**

**Level:** Intermediate

It is not specified as cryptographically secure. Use Web Crypto getRandomValues or crypto.randomUUID where suitable.

[↑ Index](#question-index)

### Q165

**How can inclusive random integer ranges avoid a common off-by-one?**

**Level:** Intermediate

For a small ordinary range, floor(random*(max-min+1))+min gives min through max. Use cryptographic random and unbiased rejection sampling when security matters.

[↑ Index](#question-index)

### Q166

**Why doesn't Number.prototype.toFixed solve financial precision?**

**Level:** Advanced

It formats an already rounded binary value and returns a string. It does not make earlier floating-point computations exact.

[↑ Index](#question-index)

## Answers · 08. Strings Unicode RegExp

### Q167

**How do strings behave under mutation?**

**Level:** Beginner

String values are immutable; methods return new values. Assigning to a character index doesn't rewrite the original primitive.

[↑ Index](#question-index)

### Q168

**Why can string.length count more than visible characters?**

**Level:** Intermediate

Length measures UTF-16 code units. Supplementary code points occupy two units and a displayed grapheme may contain multiple code points.

[↑ Index](#question-index)

### Q169

**What does for-of over a string iterate?**

**Level:** Intermediate

String iteration yields Unicode code points as strings, not necessarily complete grapheme clusters. Use Intl.Segmenter for user-perceived grapheme segmentation when supported.

[↑ Index](#question-index)

### Q170

**What is the difference between charCodeAt and codePointAt?**

**Level:** Intermediate

CharCodeAt returns the code unit at an index. CodePointAt may combine a valid surrogate pair beginning at that index into a full code point.

[↑ Index](#question-index)

### Q171

**Why should an app normalize Unicode when comparing input?**

**Level:** Advanced

Different code point sequences can display equivalent text, such as a letter with a combining mark. String.normalize can canonicalize forms, but choose normalization based on domain and avoid corrupting opaque tokens.

[↑ Index](#question-index)

### Q172

**What is localeCompare designed for?**

**Level:** Intermediate

Locale-sensitive string comparison with optional locale and collation options. Do not assume the result is exactly -1 or 1; only its sign matters.

[↑ Index](#question-index)

### Q173

**When would Intl.Collator be preferable to repeated localeCompare?**

**Level:** Intermediate

A reusable collator avoids repeating configuration and supports consistent locale-sensitive sort comparisons. Use the compare method as a comparator.

[↑ Index](#question-index)

### Q174

**How do startsWith, endsWith and includes treat case?**

**Level:** Intermediate

They compare exact string code-unit sequences and are case-sensitive. Normalize case or use locale-appropriate logic when case-insensitivity is a requirement.

[↑ Index](#question-index)

### Q175

**How does replaceAll differ from replace with a string search?**

**Level:** Intermediate

Replace changes the first matching occurrence when given a string; replaceAll changes every nonoverlapping occurrence. A regex argument to replaceAll must have the global flag.

[↑ Index](#question-index)

### Q176

**What role does a replacement callback play?**

**Level:** Intermediate

It receives match data and returns text for that match, allowing replacement logic rather than substitution string patterns. It can avoid accidental special dollar-token interpretation in user data.

[↑ Index](#question-index)

### Q177

**What distinguishes split with limit from slicing the result?**

**Level:** Intermediate

Split's limit caps the number of returned pieces during the operation. It does not necessarily preserve the unprocessed remainder as the last piece.

[↑ Index](#question-index)

### Q178

**What does padStart do with a multicharacter padding string?**

**Level:** Intermediate

It repeats and truncates the padding string so the result reaches the target code-unit length, unless the original is already long enough.

[↑ Index](#question-index)

### Q179

**Why can RegExp.test alternate between true and false?**

**Level:** Intermediate

A global or sticky regex updates lastIndex during matching. Reusing that stateful object without resetting lastIndex can surprise subsequent calls.

[↑ Index](#question-index)

### Q180

**What makes the sticky regex flag different from the global flag?**

**Level:** Intermediate

Sticky matching must start exactly at lastIndex. Global matching can scan forward to a later match; both track lastIndex.

[↑ Index](#question-index)

### Q181

**What does the u flag change in regex?**

**Level:** Intermediate

It enables Unicode-aware parsing and matching semantics, including code point handling for many escapes. It does not automatically normalize text or match grapheme clusters.

[↑ Index](#question-index)

### Q182

**What is the purpose of the v regex flag?**

**Level:** Advanced

Unicode sets mode adds set operations and additional string-oriented Unicode properties. It is mutually exclusive with u and requires a compatible engine.

[↑ Index](#question-index)

### Q183

**How does a named capture group improve a pattern?**

**Level:** Intermediate

It associates a name with a captured substring, making consumers less reliant on numeric group positions. Use the groups property of match results when groups exist.

[↑ Index](#question-index)

### Q184

**What makes catastrophic regex backtracking risky?**

**Level:** Advanced

Certain nested or ambiguous quantifiers cause search work to grow explosively for malicious input. Bound input length, simplify the expression, or use a nonbacktracking parser.

[↑ Index](#question-index)

### Q185

**When does RegExp.escape help?**

**Level:** Intermediate

It escapes arbitrary text for literal embedding into a dynamic pattern, including cases manual backslash replacement misses. Check engine support and never escape a pattern intended as regex syntax.

[↑ Index](#question-index)

### Q186

**What is the benefit of matching indices via the d flag?**

**Level:** Advanced

Match results include start and end offsets for captured groups. They support highlighting and parsing without separately searching captured text.

[↑ Index](#question-index)

### Q187

**How can you tell whether a string contains unpaired surrogates?**

**Level:** Intermediate

Modern String.prototype.isWellFormed checks for lone surrogate code units; toWellFormed replaces such units with the replacement character.

[↑ Index](#question-index)

### Q188

**Why is encoding user text different from escaping HTML?**

**Level:** Intermediate

URL encoding protects delimiters in a URL component; HTML escaping protects markup interpretation. Choose context-specific mechanisms and prefer DOM textContent for plain text.

[↑ Index](#question-index)

## Answers · 09. Promises Async

### Q189

**What three states does a promise have?**

**Level:** Beginner

Pending, fulfilled or rejected. Fulfilled and rejected are settled states; further attempts to settle the same promise do not change its result.

[↑ Index](#question-index)

### Q190

**What does it mean for a promise to be resolved but still pending?**

**Level:** Intermediate

Resolving to a pending thenable locks the promise to that outcome. It may remain pending until the adopted thenable settles.

[↑ Index](#question-index)

### Q191

**Does calling the Promise constructor defer its executor?**

**Level:** Intermediate

No. The executor runs synchronously during construction. Registered then handlers run asynchronously as promise reaction jobs.

[↑ Index](#question-index)

### Q192

**Why does then always return a new promise?**

**Level:** Intermediate

Its callback result determines a separate downstream promise, allowing independent continuations. A thrown exception rejects that returned promise.

[↑ Index](#question-index)

### Q193

**What does catch actually handle?**

**Level:** Intermediate

Catch is effectively then(undefined, onRejected) for the promise it follows. It handles upstream rejection, not errors thrown by an unrelated branch.

[↑ Index](#question-index)

### Q194

**How does finally influence settlement?**

**Level:** Intermediate

A normally completing cleanup preserves the original settlement. Throwing or returning a rejected promise from finally replaces the downstream rejection with the cleanup failure.

[↑ Index](#question-index)

### Q195

**How are thenables assimilated?**

**Level:** Intermediate

Promise resolution inspects and calls an object's callable then method under specified scheduling and guarding rules. This lets promises interoperate with other thenable implementations.

[↑ Index](#question-index)

### Q196

**What is Promise.all's ordering contract?**

**Level:** Intermediate

On success it returns fulfillment values in input iteration order, regardless of completion order. A rejection produces a rejection of the aggregate without canceling remaining operations.

[↑ Index](#question-index)

### Q197

**When is Promise.allSettled the better choice?**

**Level:** Intermediate

When every outcome must be reported even if some operations fail. It returns per-input status records with value or reason after all settle.

[↑ Index](#question-index)

### Q198

**What does Promise.race resolve on?**

**Level:** Intermediate

The first settled input determines fulfillment or rejection; racing an empty iterable remains pending. It does not cancel the losing operations.

[↑ Index](#question-index)

### Q199

**How does Promise.any treat rejection?**

**Level:** Intermediate

It fulfills on the first fulfillment. When every input rejects, including an empty iterable, it rejects with an AggregateError.

[↑ Index](#question-index)

### Q200

**What is Promise.withResolvers useful for?**

**Level:** Intermediate

It exposes a promise together with its resolve and reject functions without manually capturing them in an executor. Keep ownership clear to avoid unresolved work.

[↑ Index](#question-index)

### Q201

**What does Promise.try simplify?**

**Level:** Intermediate

In supporting engines it invokes a callback and captures synchronous throws or asynchronous results as a promise. It differs from scheduling the callback inside a later then job.

[↑ Index](#question-index)

### Q202

**What does an async function always return?**

**Level:** Beginner

A promise that fulfills with the returned value or rejects with an uncaught exception. Returning an existing promise adopts its settlement rather than returning the same identity.

[↑ Index](#question-index)

### Q203

**What happens at an await expression?**

**Level:** Intermediate

It performs promise resolution for the operand and suspends the current async evaluation until a continuation job can resume. It does not block the entire JS thread.

[↑ Index](#question-index)

### Q204

**How should errors be handled across await calls?**

**Level:** Intermediate

Wrap the await in try/catch if handling locally, and rethrow when callers should know about failure. Returning a promise without await inside try may skip local rejection handling.

[↑ Index](#question-index)

### Q205

**Why can sequential await calls waste time?**

**Level:** Advanced

Independent I/O waits can overlap if started before awaiting a combined result. Preserve sequential ordering when later operations require earlier results or concurrency is unsafe.

[↑ Index](#question-index)

### Q206

**Why can Promise.all launch too many requests?**

**Level:** Intermediate

Creating all the promises starts work without controlling in-flight count. A bounded worker pool can reduce resource exhaustion and honor service constraints.

[↑ Index](#question-index)

### Q207

**What is cooperative cancellation?**

**Level:** Advanced

An API observes an AbortSignal or equivalent cancellation state, then stops or declines further work. JavaScript promises do not cancel their underlying operations automatically.

[↑ Index](#question-index)

### Q208

**What does AbortController.abort communicate?**

**Level:** Intermediate

It marks the associated signal aborted and notifies listeners. APIs that honor the signal can reject or stop; unrelated operations continue.

[↑ Index](#question-index)

### Q209

**How can you prevent a stale fetch response from replacing newer state?**

**Level:** Advanced

Abort obsolete requests where supported and also associate each request with a current generation token. Only the latest valid request may commit results.

[↑ Index](#question-index)

### Q210

**Why should asynchronous retry have limits and backoff?**

**Level:** Intermediate

Immediate unlimited retries amplify failures. Retry transient errors selectively with capped exponential backoff, jitter and cancellation; avoid repeating non-idempotent operations unsafely.

[↑ Index](#question-index)

### Q211

**What is a promise rejection that isn't handled?**

**Level:** Intermediate

A rejection without an attached relevant handler can trigger host-specific diagnostics or events. Attach handling at the correct boundary rather than swallowing all errors globally.

[↑ Index](#question-index)

### Q212

**What is a deferred-value wrapper's principal risk?**

**Level:** Advanced

External resolve/reject ownership can become ambiguous, leaving pending promises forever or hiding errors. Prefer structured lifecycle ownership and guaranteed settlement or cancellation.

[↑ Index](#question-index)

### Q213

**How does an asynchronous generator differ from an async function?**

**Level:** Advanced

It produces an async iterator whose next calls return promises of iteration result objects. Values can arrive incrementally without accumulating an entire collection.

[↑ Index](#question-index)

## Answers · 10. Event Loop Concurrency

### Q214

**Is the browser's JavaScript engine the entire event loop?**

**Level:** Beginner

No. The host coordinates tasks, microtasks, input, timers and rendering. ECMAScript defines language execution and jobs, but browsers define scheduling rules.

[↑ Index](#question-index)

### Q215

**What is run-to-completion execution?**

**Level:** Intermediate

A JavaScript job executes synchronously until it returns or suspends. Other tasks do not interrupt ordinary same-agent synchronous code halfway through.

[↑ Index](#question-index)

### Q216

**When do promise reactions normally execute in a browser?**

**Level:** Intermediate

They are microtasks processed at a microtask checkpoint after the current synchronous work, before moving to a later ordinary task.

[↑ Index](#question-index)

### Q217

**What is queueMicrotask for?**

**Level:** Intermediate

It schedules a callback at the microtask checkpoint. It is useful for deferring work within an event-loop turn without the semantics of a promise rejection.

[↑ Index](#question-index)

### Q218

**How can recursively scheduled microtasks starve the UI?**

**Level:** Advanced

If each microtask adds another continuously, the queue may never drain. Rendering and ordinary tasks then cannot progress; yield bounded chunks to later tasks.

[↑ Index](#question-index)

### Q219

**Does setTimeout guarantee exact execution time?**

**Level:** Intermediate

It establishes a delay after which the callback becomes eligible, not an exact deadline. Busy code, throttling and host policies can postpone execution.

[↑ Index](#question-index)

### Q220

**What is requestAnimationFrame useful for?**

**Level:** Intermediate

It schedules visual updates before an upcoming repaint in a browser context. Use the provided timestamp and avoid assuming fixed 60Hz frames.

[↑ Index](#question-index)

### Q221

**What is the use case for a dedicated Web Worker?**

**Level:** Intermediate

Run substantial computational work away from the main UI thread. Workers lack direct DOM access and communicate via structured-clone messages or permitted shared memory.

[↑ Index](#question-index)

### Q222

**What tradeoff applies when transferring large worker buffers?**

**Level:** Advanced

Transfer avoids copying ownership of supported buffers but detaches the sender's buffer. Structured cloning leaves the original usable at greater potential copy cost.

[↑ Index](#question-index)

### Q223

**What does SharedArrayBuffer enable?**

**Level:** Advanced

Multiple agents can access the same backing memory. Correct coordination requires Atomics and applicable security isolation; sharing introduces race conditions.

[↑ Index](#question-index)

### Q224

**What is an atomic read-modify-write operation?**

**Level:** Advanced

An indivisible update such as Atomics.add on a supported shared integer typed array. It prevents lost updates for that operation, not arbitrary multi-step invariants.

[↑ Index](#question-index)

### Q225

**Why can't Atomics.wait block the main browser thread?**

**Level:** Advanced

Blocking UI execution would prevent user interaction, and browsers disallow the synchronous wait there. Worker coordination or Atomics.waitAsync where supported provides alternatives.

[↑ Index](#question-index)

### Q226

**What is worker termination versus cooperative stop?**

**Level:** Intermediate

Termination forces a worker to stop and may discard work; cooperative stop lets it clean up resources and report completion. Choose based on correctness needs.

[↑ Index](#question-index)

### Q227

**How is the Node.js event loop different from a browser event loop?**

**Level:** Advanced

Node uses libuv phases for timers, I/O, check and other callbacks plus microtasks and nextTick. Rendering is absent; don't assume browser scheduling examples apply unchanged.

[↑ Index](#question-index)

### Q228

**Why can process.nextTick cause Node I/O starvation?**

**Level:** Advanced

Repeatedly scheduling nextTick callbacks may prevent the loop from continuing to I/O phases. Use suitable scheduling boundaries and avoid unbounded recursion.

[↑ Index](#question-index)

### Q229

**Why should nextTick versus Promise ordering examples identify module format?**

**Level:** Advanced

Node ESM evaluation itself happens in a promise-related context, and scheduling observations can differ from CommonJS context. Test the stated environment.

[↑ Index](#question-index)

### Q230

**How can heavy work be split without a worker?**

**Level:** Intermediate

Break it into small bounded chunks, schedule subsequent chunks as tasks and allow user input and rendering between them. Measure frame time rather than selecting arbitrary chunk size.

[↑ Index](#question-index)

### Q231

**What is the risk of a setInterval whose work takes longer than its period?**

**Level:** Advanced

The jobs cannot overlap synchronously on one JS agent, but asynchronous work launched by successive callbacks can overlap and pile up. Track in-flight work or schedule after completion.

[↑ Index](#question-index)

## Answers · 11. Modules Build Tooling

### Q232

**What does an ECMAScript module provide?**

**Level:** Beginner

Explicit import/export bindings, module scope and strict semantics. The host handles module loading and resolution according to its environment.

[↑ Index](#question-index)

### Q233

**What distinguishes a named export from a default export?**

**Level:** Intermediate

Named exports use exported identifiers selected by importers; a default export uses the default export name and permits arbitrary local naming in imports.

[↑ Index](#question-index)

### Q234

**When is dynamic import appropriate?**

**Level:** Intermediate

When a module should load on demand or based on a runtime expression. It returns a promise for a module namespace; failures must be handled.

[↑ Index](#question-index)

### Q235

**What happens when ESM modules form a cycle?**

**Level:** Intermediate

Modules are linked before evaluation, allowing live references. Reading a dependency's lexical binding before initialization can throw; restructure cycles when initialization order matters.

[↑ Index](#question-index)

### Q236

**How does top-level await affect dependents?**

**Level:** Advanced

A dependent module's evaluation waits for required asynchronous dependency initialization. Cyclic asynchronous dependencies can complicate startup and may deadlock or fail.

[↑ Index](#question-index)

### Q237

**What does import.meta.url represent?**

**Level:** Intermediate

A host-provided URL identifying the module in common environments. It can help resolve module-relative resources without assuming the process working directory.

[↑ Index](#question-index)

### Q238

**What is a bare module specifier?**

**Level:** Intermediate

A specifier like a package name rather than a relative path or URL. Browsers usually require import-map resolution; Node and bundlers have their own resolution systems.

[↑ Index](#question-index)

### Q239

**Why is CommonJS require not identical to import?**

**Level:** Intermediate

Require is generally a synchronous runtime loader returning exports; static ESM imports are linked and expose live bindings. Interoperability depends on host and module format.

[↑ Index](#question-index)

### Q240

**What do package.json type and .mjs influence in Node?**

**Level:** Intermediate

They affect how Node interprets JavaScript files as ESM or CommonJS. Explicit .mjs is ESM, .cjs is CommonJS, and .js interpretation depends on package context and current Node rules.

[↑ Index](#question-index)

### Q241

**What is package exports used for?**

**Level:** Intermediate

It defines supported public package entry points and can provide condition-specific mappings. Consumers should avoid undeclared internal paths.

[↑ Index](#question-index)

### Q242

**What is tree shaking meant to eliminate?**

**Level:** Intermediate

Build-time analysis removes unused parts of modules when safe. Dynamic patterns and side effects can limit removal.

[↑ Index](#question-index)

### Q243

**Why must sideEffects metadata be accurate?**

**Level:** Intermediate

Bundlers may remove modules treated as side-effect free. Incorrect metadata can accidentally drop style imports, global registrations or polyfills.

[↑ Index](#question-index)

### Q244

**What is code splitting?**

**Level:** Intermediate

Producing separate bundles or chunks that can load when required. It reduces initial transfer but adds loading boundaries and possible network waterfalls.

[↑ Index](#question-index)

### Q245

**What does transpilation solve that polyfills do not?**

**Level:** Intermediate

Transpilation rewrites source syntax for target engines. Polyfills supply missing runtime features; transformed syntax alone cannot implement every absent API.

[↑ Index](#question-index)

### Q246

**What are source maps used for?**

**Level:** Intermediate

They map transformed code locations back to original sources for debugging. Publishing them can expose original source, so choose an appropriate error-reporting and deployment policy.

[↑ Index](#question-index)

### Q247

**How do npm install and npm ci differ for reproducibility?**

**Level:** Intermediate

Npm ci expects a synchronized lockfile and installs the locked dependency tree for clean environments. Npm install may update dependency selections or lockfile metadata.

[↑ Index](#question-index)

### Q248

**Why should you audit distinct dependency environments?**

**Level:** Advanced

Development, CI, browser bundles and server runtime can have different reachable dependency sets. Review actual exposure and update vulnerable packages without blindly applying breaking automatic fixes.

[↑ Index](#question-index)

### Q249

**What is dependency confusion in package resolution?**

**Level:** Advanced

A package manager may select a malicious public package with a name meant for a private registry. Use scoped names, configured registries and explicit trust controls.

[↑ Index](#question-index)

## Answers · 12. Iterators Generators

### Q250

**What makes an object iterable?**

**Level:** Intermediate

It has a callable Symbol.iterator method returning an iterator. Iterable protocols are used by for-of, spread and several collection constructors.

[↑ Index](#question-index)

### Q251

**What fields does iterator.next return?**

**Level:** Intermediate

An object with value and done, where done is converted to boolean. A done:true result represents completion; callers do not usually consume its value during for-of.

[↑ Index](#question-index)

### Q252

**What does a generator function return?**

**Level:** Intermediate

Calling a function* returns a suspended generator object. Its next method resumes execution until yield, return or an exception.

[↑ Index](#question-index)

### Q253

**How can a value be passed into a suspended generator?**

**Level:** Intermediate

A next(value) call supplies the value observed as the result of the current yield expression. The first next's input has no suspended yield to receive it.

[↑ Index](#question-index)

### Q254

**How does yield* delegation differ from yielding an iterator itself?**

**Level:** Advanced

Yield* forwards iteration operations to a delegate and yields its successive values. Ordinary yield returns the iterator object as a single yielded value.

[↑ Index](#question-index)

### Q255

**Why does a generator support return()?**

**Level:** Intermediate

It can request completion of a suspended generator, executing applicable finally cleanup. Cleanup may itself yield, so consumers should understand lifecycle semantics.

[↑ Index](#question-index)

### Q256

**What is iterator closing?**

**Level:** Advanced

Several consuming operations call an iterator's return method when ending early, allowing resource cleanup. Implement return for custom iterators owning resources.

[↑ Index](#question-index)

### Q257

**Why can generators reduce peak memory?**

**Level:** Intermediate

They generate values on demand instead of preallocating an entire collection. Resource retention and repeated work still matter.

[↑ Index](#question-index)

### Q258

**How do iterator helpers differ from array methods?**

**Level:** Advanced

Modern Iterator.prototype helpers operate lazily over iterators rather than eagerly creating arrays. Check runtime support and avoid expecting a consumed iterator to restart.

[↑ Index](#question-index)

### Q259

**What does Iterator.from help with?**

**Level:** Intermediate

It adapts an iterable or iterator into a suitable iterator-helper object in engines implementing the feature. The source can still be single-pass.

[↑ Index](#question-index)

### Q260

**What problem do explicit resource management declarations address?**

**Level:** Advanced

Using and await using provide structured disposal at scope exit for objects implementing disposal protocols. Verify engine support; they do not automatically manage arbitrary resources.

[↑ Index](#question-index)

### Q261

**When would DisposableStack be useful?**

**Level:** Advanced

It registers cleanup actions/resources and disposes in reverse order. It is an explicit resource lifecycle mechanism for supporting runtimes, not an automatic garbage collection replacement.

[↑ Index](#question-index)

### Q262

**How does for-await-of deal with sync iterables?**

**Level:** Intermediate

It can consume both asynchronous and synchronous iterables, adapting sync iteration to asynchronous consumption and awaiting produced values.

[↑ Index](#question-index)

### Q263

**Why do async iterators express backpressure?**

**Level:** Advanced

The consumer requests another value by calling or awaiting next when ready. A well-designed producer respects that demand instead of buffering unbounded data.

[↑ Index](#question-index)

## Answers · 13. Date Intl Json

### Q264

**What does a JavaScript Date represent internally?**

**Level:** Intermediate

A time value representing milliseconds relative to the Unix epoch, or an invalid value. Local display methods interpret the value using host time-zone rules.

[↑ Index](#question-index)

### Q265

**Why can parsing date strings cause cross-environment bugs?**

**Level:** Intermediate

Standard date-time forms have specified behavior; nonstandard inputs may be interpreted differently. Explicit timezone offsets and known formats avoid ambiguity.

[↑ Index](#question-index)

### Q266

**What is the difference between getFullYear and getUTCFullYear?**

**Level:** Intermediate

They extract year using local and UTC time respectively. The same instant may fall in different calendar years in different zones.

[↑ Index](#question-index)

### Q267

**Why is adding 24 hours not always adding a calendar day?**

**Level:** Advanced

Daylight-saving transitions can make a local day 23 or 25 hours. Choose instant duration versus calendar arithmetic deliberately, ideally using explicit zone-aware APIs.

[↑ Index](#question-index)

### Q268

**How do you detect an invalid Date?**

**Level:** Intermediate

Test Number.isNaN(date.getTime()) after verifying it is an appropriate Date. Invalid date formatting methods may throw or return special strings.

[↑ Index](#question-index)

### Q269

**What is Temporal intended to improve?**

**Level:** Intermediate

It separates plain calendar dates, instant values, timezone-aware times and durations. Check current standard and runtime support; use a tested polyfill where needed.

[↑ Index](#question-index)

### Q270

**What does Intl.DateTimeFormat control?**

**Level:** Intermediate

Locale-sensitive date/time rendering, including time zone and display fields. It formats a supplied date rather than changing the instant.

[↑ Index](#question-index)

### Q271

**How should a currency amount be formatted for display?**

**Level:** Intermediate

Use Intl.NumberFormat with the applicable locale, currency and style. Formatting doesn't change how the underlying quantity should be calculated.

[↑ Index](#question-index)

### Q272

**What does Intl.PluralRules provide?**

**Level:** Intermediate

Locale-specific plural category selection, such as one, few or other. It does not supply the translated phrase itself.

[↑ Index](#question-index)

### Q273

**How does Intl.RelativeTimeFormat help localization?**

**Level:** Intermediate

It formats values like elapsed days or hours relative to a reference in the chosen locale. Supply the numeric difference and unit rather than building English grammar.

[↑ Index](#question-index)

### Q274

**Why won't JSON.stringify preserve BigInt by default?**

**Level:** Intermediate

The JSON serialization algorithm throws for BigInt unless customized conversion handles it. Agree on a string-based representation or another protocol with consumers.

[↑ Index](#question-index)

### Q275

**How does JSON.stringify treat undefined values?**

**Level:** Intermediate

Undefined properties in objects are omitted and undefined array entries become null under ordinary serialization. A top-level undefined yields undefined rather than a JSON string.

[↑ Index](#question-index)

### Q276

**What is a JSON replacer function?**

**Level:** Intermediate

It lets the serializer transform or omit values as the traversal proceeds. Use it deliberately for supported data representations and never assume it makes all object graphs safe.

[↑ Index](#question-index)

### Q277

**What is a JSON.parse reviver?**

**Level:** Intermediate

It transforms parsed values in a bottom-up traversal. Returning undefined deletes the property or possibly the top-level result.

[↑ Index](#question-index)

### Q278

**Why should you validate JSON.parse output?**

**Level:** Advanced

Parsing only verifies JSON syntax. It provides no domain schema, type guarantees, trustworthy keys or business rules; validate before using external content.

[↑ Index](#question-index)

### Q279

**What happens to cyclic object graphs in JSON.stringify?**

**Level:** Advanced

Ordinary serialization throws for cycles. Use domain-specific references or structured cloning for compatible in-memory graphs, not ad hoc cycle stripping without documenting the information loss.

[↑ Index](#question-index)

## Answers · 14. DOM Events

### Q280

**What is the Document Object Model?**

**Level:** Beginner

A tree-oriented API representing a document's nodes and related properties. JavaScript can traverse and modify that tree; DOM is a web platform API, not core ECMAScript.

[↑ Index](#question-index)

### Q281

**How do querySelector and querySelectorAll differ?**

**Level:** Beginner

The first returns the first matching element or null. The latter returns a static NodeList of all matches; it isn't a live collection.

[↑ Index](#question-index)

### Q282

**What distinguishes a live HTMLCollection from a static NodeList?**

**Level:** Intermediate

A live collection reflects document mutations as they happen. A static list retains its original selection, which is often easier to iterate during DOM edits.

[↑ Index](#question-index)

### Q283

**Why prefer textContent for rendering user-provided text?**

**Level:** Intermediate

It inserts text rather than parsing markup. Setting innerHTML with unsanitized input can create attacker-controlled elements and execution paths.

[↑ Index](#question-index)

### Q284

**What does innerText consider that textContent doesn't?**

**Level:** Intermediate

InnerText reflects rendered text with layout-aware treatment of visibility and line breaks. Reading it can require layout work, whereas textContent reflects node text data.

[↑ Index](#question-index)

### Q285

**How does DocumentFragment help DOM assembly?**

**Level:** Intermediate

It groups detached nodes before insertion into a document. Inserting the fragment moves its children, which can simplify building a subtree.

[↑ Index](#question-index)

### Q286

**What happens when appendChild receives an existing node?**

**Level:** Intermediate

The node is moved to the destination, not automatically cloned. Clone explicitly if both positions must have distinct nodes.

[↑ Index](#question-index)

### Q287

**What does cloneNode(true) include?**

**Level:** Intermediate

It recursively clones descendants and attributes. Event listeners installed with addEventListener and arbitrary expando properties are not generally copied.

[↑ Index](#question-index)

### Q288

**What is DOM event capturing?**

**Level:** Intermediate

The capture phase traverses ancestors toward the event target, allowing ancestor handlers registered with capture to observe the event before target processing.

[↑ Index](#question-index)

### Q289

**Which nodes receive a bubbling event?**

**Level:** Intermediate

After target processing, bubbling events travel through applicable ancestors. Not every event bubbles; propagation can also be interrupted.

[↑ Index](#question-index)

### Q290

**How do event.target and event.currentTarget differ?**

**Level:** Intermediate

Target describes the event target as exposed to the current listener, potentially retargeted through shadow DOM. CurrentTarget is the object executing the listener.

[↑ Index](#question-index)

### Q291

**What does preventDefault do?**

**Level:** Intermediate

It asks the browser to cancel the event's default action if cancelable and the listener is allowed to cancel. It doesn't stop propagation.

[↑ Index](#question-index)

### Q292

**What is stopImmediatePropagation used for?**

**Level:** Intermediate

It prevents later listeners for that event on the current target as well as further propagation. StopPropagation alone doesn't stop same-target listeners.

[↑ Index](#question-index)

### Q293

**What makes event delegation useful?**

**Level:** Intermediate

An ancestor listens once and determines which descendant triggered a relevant event, supporting dynamic lists. Use closest and verify containment; respect nonbubbling and shadow boundaries.

[↑ Index](#question-index)

### Q294

**Why specify passive: true on suitable scroll listeners?**

**Level:** Intermediate

It tells the browser the handler won't cancel the event, potentially improving scrolling responsiveness. Calling preventDefault from a passive handler has no effect.

[↑ Index](#question-index)

### Q295

**How can an event listener clean itself up?**

**Level:** Intermediate

Use once for a one-time callback, removeEventListener with the original listener and matching capture flag, or an AbortSignal tied to the listener lifecycle.

[↑ Index](#question-index)

### Q296

**What does the composed flag on an event control?**

**Level:** Advanced

It determines whether an event is allowed to cross a shadow DOM boundary. Bubbling and composed are separate flags.

[↑ Index](#question-index)

### Q297

**Why might event.composedPath be useful?**

**Level:** Advanced

It returns the applicable invocation path including certain shadow-tree nodes, subject to encapsulation. It helps reason about event delegation in component trees.

[↑ Index](#question-index)

### Q298

**How does focusin differ from focus?**

**Level:** Intermediate

Focusin bubbles; focus ordinarily does not. A delegated focus listener may use focusin or a capture-phase listener.

[↑ Index](#question-index)

### Q299

**What is CustomEvent designed for?**

**Level:** Intermediate

Dispatching application-defined DOM events with optional detail data. Specify bubbling/composed behavior intentionally and avoid exposing sensitive details across boundaries.

[↑ Index](#question-index)

### Q300

**What is MutationObserver used for?**

**Level:** Intermediate

Observing selected DOM mutations asynchronously in batches. Disconnect when no longer needed; it isn't a replacement for layout measurements.

[↑ Index](#question-index)

### Q301

**What is ResizeObserver useful for?**

**Level:** Intermediate

Responding to observed element size changes. Avoid causing resize feedback loops by repeatedly changing the layout based on the reported dimensions.

[↑ Index](#question-index)

### Q302

**What is IntersectionObserver good at?**

**Level:** Intermediate

Asynchronous approximate detection of intersection with a viewport/root, useful for lazy loading or visibility thresholds. It isn't a precise pixel-hit-testing solution.

[↑ Index](#question-index)

### Q303

**What is the role of dataset?**

**Level:** Intermediate

It exposes data-* attributes via a DOMStringMap using transformed property names. Values are strings; parse or validate them before numeric or JSON use.

[↑ Index](#question-index)

### Q304

**When should element.classList be preferred over rewriting className?**

**Level:** Intermediate

It supports targeted token add/remove/toggle instead of replacing all classes. This reduces accidental loss of classes controlled by other behavior.

[↑ Index](#question-index)

### Q305

**What problem does getBoundingClientRect solve?**

**Level:** Intermediate

It gives the element's border-box geometry relative to the viewport, accounting for scrolling and transforms. Measure at a suitable time to avoid layout thrashing.

[↑ Index](#question-index)

### Q306

**What causes forced synchronous layout?**

**Level:** Advanced

Reading layout-dependent information after changing style or DOM can force the browser to calculate layout before returning. Batch reads and writes to reduce repeated work.

[↑ Index](#question-index)

### Q307

**Why should modal dialogs manage focus?**

**Level:** Intermediate

Keyboard users need a predictable initial focus point, containment when modal, escape behavior and restoration on close. Prefer accessible native dialog behavior where appropriate.

[↑ Index](#question-index)

### Q308

**How do aria-live regions support dynamic updates?**

**Level:** Intermediate

They announce relevant textual changes to assistive technologies without moving focus. Use suitable politeness levels and avoid excessively frequent announcements.

[↑ Index](#question-index)

## Answers · 15. Network Browser Storage

### Q309

**What does fetch return?**

**Level:** Beginner

A promise for a Response, usually once response headers become available. Reading the body requires another asynchronous operation.

[↑ Index](#question-index)

### Q310

**Does fetch reject for a 404 or 500?**

**Level:** Intermediate

Usually not merely because of HTTP status. Inspect response.ok or status; fetch rejects for failures such as network errors or an abort.

[↑ Index](#question-index)

### Q311

**Why can't a Response body simply be parsed twice?**

**Level:** Intermediate

The body stream is consumed by reading unless cloned or buffered before subsequent reads. Plan a single decoding path to avoid wasted memory.

[↑ Index](#question-index)

### Q312

**When is Response.clone useful?**

**Level:** Intermediate

It tees a response body for two independent consumers, such as cache and application processing. Uneven consumers may increase buffering, so avoid indiscriminate cloning of huge responses.

[↑ Index](#question-index)

### Q313

**How can URLSearchParams help query strings?**

**Level:** Intermediate

It provides query parameter construction and encoding with repeated-key support. Use append/getAll for multiple values rather than assuming keys are unique.

[↑ Index](#question-index)

### Q314

**What does URL constructor resolve?**

**Level:** Intermediate

It parses an absolute URL or resolves a relative reference against an explicit base. Validation of protocols and destination is still required.

[↑ Index](#question-index)

### Q315

**What is FormData designed to represent?**

**Level:** Intermediate

A collection of form fields including binary Blob/File values. When passing it to fetch, allow the browser to set the corresponding multipart boundary.

[↑ Index](#question-index)

### Q316

**What is the difference between Blob and File?**

**Level:** Intermediate

Blob represents immutable binary data with size/type. File extends Blob with file-related metadata such as name; do not trust the supplied filename/type for server validation.

[↑ Index](#question-index)

### Q317

**How can object URLs cause memory retention?**

**Level:** Intermediate

URL.createObjectURL makes a reference that can keep a Blob alive. Revoke it once consumers no longer need it.

[↑ Index](#question-index)

### Q318

**What does localStorage provide?**

**Level:** Intermediate

Synchronous origin-scoped string storage persisted across sessions subject to browser policies. Avoid large data, secrets and treating it as trusted input.

[↑ Index](#question-index)

### Q319

**What distinguishes sessionStorage?**

**Level:** Intermediate

It is scoped to an origin within a top-level browsing context, persisting through reloads but generally ending with that page session.

[↑ Index](#question-index)

### Q320

**What kind of browser data suits IndexedDB?**

**Level:** Intermediate

Larger structured datasets and asynchronous indexed transactions. Handle schema upgrades, transaction lifetimes, quota and failures rather than treating it as unlimited storage.

[↑ Index](#question-index)

### Q321

**Why can awaiting unrelated work inside an IndexedDB transaction be unsafe?**

**Level:** Advanced

The transaction can become inactive or commit when it has no pending operations. Structure database requests within the appropriate transaction lifecycle.

[↑ Index](#question-index)

### Q322

**What does a storage event communicate?**

**Level:** Intermediate

Other documents sharing a relevant storage area can receive updates when storage changes. Typically the writing document does not receive its own event.

[↑ Index](#question-index)

### Q323

**What is BroadcastChannel used for?**

**Level:** Intermediate

Same-origin browsing contexts can exchange messages through a named channel. Close unused channels; don't use channel names as authentication secrets.

[↑ Index](#question-index)

### Q324

**How does postMessage cross origin boundaries safely?**

**Level:** Intermediate

The sender constrains targetOrigin, and the recipient validates origin/source and message schema. Wildcard destinations should not carry sensitive data.

[↑ Index](#question-index)

### Q325

**What does a Service Worker do?**

**Level:** Intermediate

It can intercept applicable network requests within its scope and support background event handling and caches. It has its own lifecycle and no direct DOM access.

[↑ Index](#question-index)

### Q326

**How should a new service worker version update cached assets?**

**Level:** Advanced

Use versioned cache names, precache an intentional manifest, clean obsolete caches on activation and avoid serving incompatible old/new assets. Account for waiting clients.

[↑ Index](#question-index)

### Q327

**How does Cache Storage differ from HTTP cache?**

**Level:** Intermediate

Cache Storage allows programmatic request/response entries managed by scripts or service workers. HTTP cache obeys networking and response-header policies, independent of manual cache code.

[↑ Index](#question-index)

### Q328

**What is stale-while-revalidate in application caching?**

**Level:** Advanced

Serve a cached result promptly while updating it for future use. Never apply this blindly to personalized private or rapidly changing data.

[↑ Index](#question-index)

### Q329

**How does a browser's History API avoid a full page reload?**

**Level:** Intermediate

PushState and replaceState modify same-origin history entries without navigating the document. Handle popstate to restore route state.

[↑ Index](#question-index)

### Q330

**What is WebSocket useful for?**

**Level:** Intermediate

A persistent bidirectional message connection after a protocol handshake. Design reconnect, message validation, authentication and backpressure handling.

[↑ Index](#question-index)

### Q331

**When is EventSource simpler than WebSocket?**

**Level:** Intermediate

Server-sent events provide a one-way server-to-client stream with automatic reconnection mechanisms. Use a separate request path for client commands.

[↑ Index](#question-index)

### Q332

**What is a ReadableStream useful for?**

**Level:** Intermediate

Process data in chunks as it arrives instead of buffering the entire content. Coordinate consumption with cancellation, errors and backpressure.

[↑ Index](#question-index)

### Q333

**Why do streaming byte chunks need TextDecoder streaming mode?**

**Level:** Intermediate

A multibyte character can be split across chunks. Decode with stream:true between chunks and flush at completion to avoid corruption.

[↑ Index](#question-index)

### Q334

**What is fetch credential behavior designed to control?**

**Level:** Advanced

The credentials option controls whether credentials accompany relevant fetches and whether credential-related response handling applies. Cross-origin requests also depend on CORS and cookie policies.

[↑ Index](#question-index)

## Answers · 16. Security

### Q335

**What is the same-origin policy protecting?**

**Level:** Beginner

It limits cross-origin access to documents and responses based on scheme, host and port. It is a browser security boundary rather than a server authorization mechanism.

[↑ Index](#question-index)

### Q336

**What does CORS permit?**

**Level:** Intermediate

Servers use response headers to tell browsers which origins may read certain cross-origin responses. Nonbrowser clients aren't blocked in the same way, so enforce server-side authentication.

[↑ Index](#question-index)

### Q337

**When might a cross-origin request be preflighted?**

**Level:** Intermediate

When method or headers/content type fall outside CORS-safelisted conditions. The browser sends an OPTIONS request to check permission before the intended request.

[↑ Index](#question-index)

### Q338

**Why doesn't no-cors mode let you read an arbitrary third-party API?**

**Level:** Intermediate

It restricts request characteristics and generally yields an opaque response whose status/body aren't available to script. It does not bypass CORS.

[↑ Index](#question-index)

### Q339

**What is reflected XSS?**

**Level:** Intermediate

Untrusted request input is included in a response and interpreted as executable content. Contextual escaping and safe templates prevent code interpretation.

[↑ Index](#question-index)

### Q340

**What is DOM-based XSS?**

**Level:** Intermediate

Client code sends attacker-controlled data from a source such as location into a dangerous DOM sink. Use safe APIs and avoid unsafe sinks or rigorously sanitize HTML.

[↑ Index](#question-index)

### Q341

**What does Content Security Policy mitigate?**

**Level:** Intermediate

It can constrain script sources, inline execution and other resource loads, reducing exploit impact. It is defense in depth, not a substitute for input handling.

[↑ Index](#question-index)

### Q342

**What is Trusted Types intended to reduce?**

**Level:** Advanced

It helps restrict assignment to dangerous DOM injection sinks to values created by vetted policies where supported. Policies must be carefully designed to avoid merely blessing unsafe strings.

[↑ Index](#question-index)

### Q343

**What is CSRF?**

**Level:** Intermediate

A malicious site causes a victim's browser to send an authenticated action request to another site. SameSite policies and validated anti-CSRF tokens or origin checks can reduce risk.

[↑ Index](#question-index)

### Q344

**What does HttpOnly on a cookie prevent?**

**Level:** Intermediate

It prevents ordinary JavaScript from directly reading that cookie through document.cookie. It does not stop a compromised same-origin script from issuing authorized requests.

[↑ Index](#question-index)

### Q345

**What does Secure on a cookie communicate?**

**Level:** Intermediate

The browser should send the cookie over secure transport under applicable rules. It doesn't encrypt application data at rest or make arbitrary endpoints trustworthy.

[↑ Index](#question-index)

### Q346

**What does SameSite control?**

**Level:** Intermediate

It controls cookie sending in cross-site contexts according to Strict, Lax or None behavior and browser rules. It does not replace explicit authorization checks.

[↑ Index](#question-index)

### Q347

**Why shouldn't secrets be embedded in frontend builds?**

**Level:** Intermediate

Bundled code and browser-visible runtime configuration are delivered to users. Move privileged operations to authenticated server endpoints and expose only public configuration.

[↑ Index](#question-index)

### Q348

**Why validate both client and server input?**

**Level:** Intermediate

Client validation improves feedback but users can bypass it. Server-side validation and authorization enforce security and data integrity independently.

[↑ Index](#question-index)

### Q349

**What is the danger in merging untrusted object paths?**

**Level:** Advanced

Attacker-controlled keys can reach prototypes or alter unexpected application state. Restrict paths and keys against an explicit schema rather than accepting arbitrary deep merges.

[↑ Index](#question-index)

### Q350

**Why isn't URL encoding alone sufficient against XSS?**

**Level:** Intermediate

Encoding rules depend on the sink. A string encoded for URLs can still become executable in HTML or script contexts; use appropriate context-specific protection.

[↑ Index](#question-index)

### Q351

**What is Subresource Integrity?**

**Level:** Advanced

A declared cryptographic digest allows the browser to reject mismatched externally loaded resources. It helps detect content changes but doesn't establish trust in a deliberately chosen malicious resource.

[↑ Index](#question-index)

### Q352

**How should random session identifiers be generated?**

**Level:** Intermediate

Use a secure random generator and appropriate entropy on the server, or Web Crypto for applicable browser tokens. Never derive secrets from timestamps or Math.random alone.

[↑ Index](#question-index)

### Q353

**What is supply-chain risk for npm lifecycle scripts?**

**Level:** Advanced

Installation may run dependency or project scripts with access to the build environment. Review dependencies and lockfiles, minimize privileges and choose trusted registries and packages.

[↑ Index](#question-index)

### Q354

**Why avoid exposing user-sensitive data in analytics payloads?**

**Level:** Intermediate

Third-party scripts, logs and side channels may retain the data beyond intended use. Collect only necessary fields and redact identifiers according to consent and policy.

[↑ Index](#question-index)

## Answers · 17. Performance Memory

### Q355

**What is garbage collection intended to reclaim?**

**Level:** Beginner

Runtime memory that's no longer reachable in a way that requires retention. The exact time of collection is not guaranteed.

[↑ Index](#question-index)

### Q356

**Why is a detached DOM node sometimes still retained?**

**Level:** Advanced

A live JavaScript reference, listener, timer or cache may retain it even after removing it from the document. Inspect retaining paths and clear obsolete references.

[↑ Index](#question-index)

### Q357

**What is an unbounded cache problem?**

**Level:** Intermediate

Stored keys/results accumulate without a predictable limit and can cause increasing memory use. Use maximum capacity, expiry, weak identity metadata or explicit eviction as appropriate.

[↑ Index](#question-index)

### Q358

**What distinguishes debounce from throttle?**

**Level:** Intermediate

Debounce postpones action until input quiets down; throttle limits execution frequency while events continue. Specify leading/trailing semantics for the user interaction.

[↑ Index](#question-index)

### Q359

**How do you decide whether memoization is beneficial?**

**Level:** Intermediate

Measure repeated expensive equivalent work and cache hit rate against memory and key-computation costs. Cheap operations or mostly unique inputs may regress.

[↑ Index](#question-index)

### Q360

**Why can a large synchronous JSON parse hurt responsiveness?**

**Level:** Intermediate

Parsing and subsequent processing run on the executing thread. Large payloads may block input; reduce payload sizes, stream appropriate formats, or use workers.

[↑ Index](#question-index)

### Q361

**What is critical rendering path optimization targeting?**

**Level:** Intermediate

The resources and work required to produce initial visible content. Reduce unnecessary blocking assets, prioritize important data and measure user-visible improvements.

[↑ Index](#question-index)

### Q362

**How does asynchronous script loading differ from defer?**

**Level:** Intermediate

Classic async scripts execute when ready regardless of document order; deferred classic scripts execute after parsing in document order. Module behavior follows its own loading and evaluation rules.

[↑ Index](#question-index)

### Q363

**Why might splitting into too many chunks hurt performance?**

**Level:** Advanced

Extra request overhead and dependent load waterfalls can offset transferred-byte savings. Balance chunk size with cache reuse, concurrency and actual navigation paths.

[↑ Index](#question-index)

### Q364

**What does an LRU cache evict?**

**Level:** Intermediate

The least recently used entry when capacity is exceeded. A Map combined with recency ordering can implement a bounded cache efficiently.

[↑ Index](#question-index)

### Q365

**Why is performance.now preferable for elapsed measurements?**

**Level:** Intermediate

It provides a monotonic time source relative to an origin, avoiding many wall-clock adjustment problems of Date.now. It may be precision-reduced for privacy.

[↑ Index](#question-index)

### Q366

**What does PerformanceObserver provide?**

**Level:** Advanced

Asynchronous access to selected performance entry types such as resource timing or long tasks where supported. Limit retained entries and distinguish measurements from conclusions.

[↑ Index](#question-index)

### Q367

**What is layout thrashing and how can it be avoided?**

**Level:** Intermediate

Repeated alternating layout reads and DOM/style writes can trigger many synchronous layout calculations. Read values in a batch, write in another and measure changes.

[↑ Index](#question-index)

### Q368

**Why don't JavaScript engines promise a universal optimal data structure?**

**Level:** Advanced

Engine internals and workloads differ. A benchmark must use representative data, avoid dead-code artifacts and account for warmup, memory and browser constraints.

[↑ Index](#question-index)

### Q369

**Why shouldn't WeakRef be used for essential application state?**

**Level:** Advanced

Garbage collection availability and timing are nondeterministic. A weak dereference can fail; use it only when correctness does not depend on retention.

[↑ Index](#question-index)

### Q370

**What are FinalizationRegistry limitations?**

**Level:** Advanced

Finalization callbacks may occur later or not at all before shutdown. Use explicit cleanup for critical resources; registry cleanup is best-effort.

[↑ Index](#question-index)

### Q371

**How can list virtualization improve UX?**

**Level:** Intermediate

Render only the visible subset and a small overscan range. Preserve stable keys, focus behavior and scroll positioning, and test variable heights.

[↑ Index](#question-index)

### Q372

**What is the benefit of capping concurrent image or data requests?**

**Level:** Intermediate

It avoids exhausting connections, decoding capacity or memory and can prioritize visible content. Tune based on metrics rather than blindly serializing every resource.

[↑ Index](#question-index)

## Answers · 18. Testing Debugging

### Q373

**What is a unit test?**

**Level:** Beginner

A test of a small behavior with controlled inputs and assertions. Keep each test focused so failures point toward a clear contract violation.

[↑ Index](#question-index)

### Q374

**What is an integration test?**

**Level:** Intermediate

It exercises collaboration between components or boundaries such as persistence or HTTP handlers. It catches mismatches that isolated mocks can hide.

[↑ Index](#question-index)

### Q375

**Why test boundary inputs?**

**Level:** Intermediate

Off-by-one, empty collections, repeated values, invalid types and extreme sizes frequently expose incorrect assumptions missed by happy-path examples.

[↑ Index](#question-index)

### Q376

**What is an assertion in a test suite?**

**Level:** Intermediate

An explicit check that a result or behavior satisfies a contract. A test without meaningful assertions can pass despite incorrect logic.

[↑ Index](#question-index)

### Q377

**How is a mock distinct from a fake implementation?**

**Level:** Intermediate

A mock typically records or specifies interactions; a fake has a working simplified behavior like an in-memory store. Both should match the needed production contract.

[↑ Index](#question-index)

### Q378

**Why avoid mocking every dependency?**

**Level:** Intermediate

Excessive mocks can merely confirm implementation details and fail to detect real integration regressions. Use boundaries and observable outcomes intentionally.

[↑ Index](#question-index)

### Q379

**What is a deterministic test?**

**Level:** Intermediate

The same relevant inputs and environment produce the same result. Control clocks, randomness and external dependencies when possible.

[↑ Index](#question-index)

### Q380

**How can asynchronous tests be made reliable?**

**Level:** Advanced

Await the operation or use an explicit completion signal; avoid arbitrary sleeps and ensure rejected promises fail the test. Clean up timers and listeners afterward.

[↑ Index](#question-index)

### Q381

**What does a debugger breakpoint help inspect?**

**Level:** Intermediate

It pauses execution at a chosen location, allowing call stack, scope and value inspection. Conditional breakpoints narrow repetitive code to relevant cases.

[↑ Index](#question-index)

### Q382

**How can you debug a thrown error without adding console logs everywhere?**

**Level:** Intermediate

Enable pause on exceptions selectively and inspect the stack and local variables at the throw. Reproduce with minimal input to reduce noise.

[↑ Index](#question-index)

### Q383

**What is a minimal reproducible example?**

**Level:** Intermediate

The smallest runnable program and environment description that still exhibits the issue. Removing unrelated code makes diagnosis and regression testing easier.

[↑ Index](#question-index)

### Q384

**Why is coverage percent not sufficient for correctness?**

**Level:** Intermediate

Coverage shows executed code locations, not whether assertions are correct, boundaries explored or behavior requirements met. Pair it with purposeful test cases.

[↑ Index](#question-index)

### Q385

**What is property-based testing?**

**Level:** Advanced

Generate many inputs and assert a broad invariant, such as sorting preserving the multiset. Useful for detecting overlooked cases; use reproducible failing seeds.

[↑ Index](#question-index)

### Q386

**What does strict deep equality in Node test utilities compare?**

**Level:** Intermediate

It recursively compares supported structures under documented strict semantics, unlike === reference identity. Consult the current assert docs for edge cases and prototype handling.

[↑ Index](#question-index)

### Q387

**How do you test an expected synchronous exception?**

**Level:** Intermediate

Wrap the action in an assertion expecting a throw, matching the relevant constructor or documented property. Do not match fragile error wording unless it is part of the contract.

[↑ Index](#question-index)

### Q388

**Why use assert.rejects for promises?**

**Level:** Intermediate

It waits for rejection and validates the failure. A synchronous throws assertion won't capture a later async rejection.

[↑ Index](#question-index)

### Q389

**How should snapshot tests be updated?**

**Level:** Advanced

Inspect changes against what users should see, then approve the updated expected artifact. Blind snapshot updates can conceal regressions.

[↑ Index](#question-index)

### Q390

**What is linting's role compared with tests?**

**Level:** Intermediate

Linting statically reports selected code patterns and mistakes. Runtime tests exercise behavior; neither alone establishes full correctness.

[↑ Index](#question-index)

### Q391

**What does a TypeScript type check guarantee for plain runtime input?**

**Level:** Intermediate

It catches compatible source-level type problems but emitted JavaScript cannot assume external values conform. Validate input at runtime boundaries.

[↑ Index](#question-index)

## Answers · 19. System Design Practices

### Q392

**Why make state transitions explicit in complex UI code?**

**Level:** Intermediate

Explicit events and transition rules make behavior inspectable and testable, avoiding combinations of unrelated flags that represent impossible states.

[↑ Index](#question-index)

### Q393

**When should a module expose a small public interface?**

**Level:** Intermediate

When internal representation may evolve or multiple consumers need a stable contract. Keep private implementation details behind exported functions or objects.

[↑ Index](#question-index)

### Q394

**How can a pure reducer simplify application state updates?**

**Level:** Intermediate

It maps previous state and action to a new state without network calls or mutations. Side effects belong in separate orchestration so transitions are reproducible.

[↑ Index](#question-index)

### Q395

**What is optimistic UI and its chief risk?**

**Level:** Intermediate

Display a predicted success before server confirmation to improve feedback. Reconcile using server results and design rollback/conflict behavior on failure.

[↑ Index](#question-index)

### Q396

**Why need idempotency for retries of payment-like actions?**

**Level:** Intermediate

Retries may duplicate an operation if a response was lost after server success. A server-recognized idempotency key and durable outcome record protect against repetition.

[↑ Index](#question-index)

### Q397

**What is eventual consistency in a distributed UI?**

**Level:** Advanced

Different replicas or views may temporarily disagree before updates converge. Communicate pending states, handle revisions and don't assume read-your-write without a guarantee.

[↑ Index](#question-index)

### Q398

**Why use immutable update patterns for shared state?**

**Level:** Intermediate

They make change boundaries easier to observe and avoid accidental mutations across consumers. Structural sharing can retain unchanged subobjects efficiently.

[↑ Index](#question-index)

### Q399

**How should feature flags be treated?**

**Level:** Intermediate

They permit conditional rollout and rollback, but flags need ownership, cleanup, privacy rules and failure defaults. Client flags aren't access-control enforcement.

[↑ Index](#question-index)

### Q400

**What is progressive enhancement?**

**Level:** Intermediate

Start from essential functionality and layer improvements when browser capabilities support them. Test fallbacks instead of assuming all visitors have newest APIs.

[↑ Index](#question-index)

### Q401

**Why should an API have pagination and bounded page sizes?**

**Level:** Intermediate

Unbounded responses amplify transfer, memory and processing costs. Use a deterministic sorting strategy and choose cursor or offset semantics based on expected changes.

[↑ Index](#question-index)

### Q402

**How can a client avoid inconsistent pagination during new writes?**

**Level:** Advanced

Cursor pagination with a stable ordering key often avoids shifting offset windows. Snapshot/version semantics may be needed if exact repeatability matters.

[↑ Index](#question-index)

### Q403

**What makes a useful error response contract?**

**Level:** Intermediate

Use consistent categorization and actionable fields, avoid leaking internal stack traces, and preserve context for safe retry or correction.

[↑ Index](#question-index)

### Q404

**Why use correlation identifiers?**

**Level:** Intermediate

They connect related logs throughout an operation, making distributed diagnosis easier. Avoid placing secrets or unnecessary personal details into those identifiers.

[↑ Index](#question-index)

### Q405

**What does graceful degradation look like for unavailable APIs?**

**Level:** Intermediate

Preserve essential navigation and input, report an understandable failure, and provide a retry/fallback when safe. Don't silently display stale data as fresh.

[↑ Index](#question-index)

### Q406

**Why separate browser/server API contracts from implementation?**

**Level:** Advanced

A stable contract allows independent tests and changes while maintaining compatibility. Use versioning and deprecation policies when breaking existing consumers.

[↑ Index](#question-index)

### Q407

**How should an app treat unsaved form input during navigation?**

**Level:** Intermediate

Warn when meaningful edits may be lost, persist drafts locally only when appropriate, and avoid storing sensitive fields without explicit reason. Restore only the correct user's data.

[↑ Index](#question-index)

### Q408

**How do locale and timezone affect end-user validation?**

**Level:** Intermediate

Input formats, calendar conventions and comparison semantics vary. Parse explicit representations, handle display separately and avoid enforcing English-only assumptions.

[↑ Index](#question-index)

### Q409

**Why are race conditions possible without multiple JavaScript threads?**

**Level:** Advanced

Two asynchronous operations can both read old state, complete in different orders and commit conflicting updates. Use versioning, serialization or transactional boundaries as appropriate.

[↑ Index](#question-index)

### Q410

**Why separate authentication from authorization?**

**Level:** Intermediate

Authentication identifies the principal; authorization verifies allowed actions/resources. A verified login alone must not grant access to another user's records.

[↑ Index](#question-index)

### Q411

**How would you design a cross-tab single-writer coordination mechanism?**

**Level:** Advanced

Use a suitable host primitive such as Web Locks when supported or a server-side authoritative lock for shared data. Define ownership, timeout and recovery; localStorage flags alone are racy.

[↑ Index](#question-index)

## Answers · 20. Modern Ecmascript

### Q412

**What does the year in ECMAScript 2026 mean?**

**Level:** Intermediate

It refers to the annual ECMA-262 publication, not a JavaScript package version. The living specification may already reflect completed proposals for a subsequent edition.

[↑ Index](#question-index)

### Q413

**How should a reader classify TC39 proposals before using them?**

**Level:** Intermediate

Look at the official proposal stage and annual specification inclusion. A stage 4 feature is completed, but real engine support is a separate compatibility question.

[↑ Index](#question-index)

### Q414

**What is the benefit of feature detection for new methods?**

**Level:** Intermediate

Checking that a capability exists enables a compatible fallback on older runtimes. Avoid guessing support by user-agent string or assuming specification publication equals browser availability.

[↑ Index](#question-index)

### Q415

**Why does the Temporal API distinguish Instant and PlainDate?**

**Level:** Advanced

An instant represents an absolute timeline point while a plain date describes a calendar date without an implied timezone. This avoids converting date-only values into accidental instants.

[↑ Index](#question-index)

### Q416

**What are import attributes intended to communicate?**

**Level:** Intermediate

A module import may include attributes indicating properties such as a JSON module type. Hosts may enforce that interpretation and supported attributes; test deployment tooling.

[↑ Index](#question-index)

### Q417

**Why is JSON module import different from fetch followed by JSON.parse?**

**Level:** Intermediate

Module loading uses host module resolution, module evaluation/caching and import attributes where required. Fetch is a networking API returning a response whose body must be consumed.

[↑ Index](#question-index)

### Q418

**What does Symbol.dispose express?**

**Level:** Intermediate

A synchronous disposal method for resources participating in explicit resource management. Define cleanup and use supported syntax or an explicit disposal call.

[↑ Index](#question-index)

### Q419

**Why does await using need asynchronous disposal semantics?**

**Level:** Advanced

It permits awaiting asynchronous cleanup before leaving the scope. This matters when resource closing itself returns a promise; verify feature support.

[↑ Index](#question-index)

### Q420

**What is a resizable ArrayBuffer intended to support?**

**Level:** Intermediate

A buffer can have a maximum byte size and change its current length where supported, enabling dynamic binary storage. Views may track length or become out of bounds depending on construction.

[↑ Index](#question-index)

### Q421

**What is the risk of assuming a typed array's buffer length never changes?**

**Level:** Advanced

Resizable or growable backing memory can change lengths and view availability. Check supported buffer semantics and ensure operations handle current bounds safely.

[↑ Index](#question-index)

### Q422

**What is the purpose of Uint8Array base64 and hex helpers?**

**Level:** Intermediate

Supporting engines can encode/decode raw bytes to common textual representations directly. Such encodings are not encryption and do not conceal sensitive data.

[↑ Index](#question-index)

### Q423

**Why can Error cause improve debugging?**

**Level:** Intermediate

When wrapping a lower-level error, cause preserves the underlying value while providing additional context. Avoid leaking internal details to unauthorized clients.

[↑ Index](#question-index)

### Q424

**Why does Error.stack not form a stable machine-readable protocol?**

**Level:** Advanced

Stack formatting and support vary across engines and hosts. Use explicit error types, codes and context for durable program logic.

[↑ Index](#question-index)

### Q425

**What does Math.sumPrecise improve over a simple floating-point loop?**

**Level:** Intermediate

It accumulates an iterable of Number values with less loss caused by mixed magnitudes and cancellation. It still returns a floating-point result, not exact decimal arithmetic. Feature-detect before using it. An empty iterable returns negative zero.

[↑ Index](#question-index)

### Q426

**How can Iterator.concat connect separate data sources?**

**Level:** Intermediate

It lazily consumes iterables one after another instead of eagerly allocating a concatenated array. Iterators remain single-pass; closing or stopping iteration can release the active iterator.

[↑ Index](#question-index)

### Q427

**Why use Error.isError instead of instanceof Error across realms?**

**Level:** Advanced

The static check recognizes genuine Error objects, including those created in another realm. Prototype impersonation alone does not create an Error object. It is not a test that a value is safe to display.

[↑ Index](#question-index)

### Q428

**What does Map.getOrInsert return for an existing key holding undefined?**

**Level:** Intermediate

It returns the stored undefined rather than adding the proposed default because key presence, not the truthiness of the current value, controls insertion. The ordinary get method alone cannot distinguish this situation from a missing key.

[↑ Index](#question-index)

### Q429

**How does Map.getOrInsertComputed avoid unnecessary work?**

**Level:** Advanced

For an absent key it calls a supplied function to compute the value to insert. When the key is already present it returns the stored value and does not call the function. Avoid reentrant modifications to the same entry unless the semantics are intentional.

[↑ Index](#question-index)

### Q430

**When is WeakMap.getOrInsertComputed useful?**

**Level:** Advanced

It can lazily associate metadata with an eligible weak key without a separate presence check. The computed value is not an independent guarantee of the key staying reachable, and the collection still cannot be enumerated.

[↑ Index](#question-index)

### Q431

**How can the third JSON.parse reviver argument help decode a large integer?**

**Level:** Advanced

For primitive values newer engines expose original source text through the context argument. When a schema identifies an integer field, parse its original decimal text as BigInt instead of trusting a Number value which may already be rounded.

[↑ Index](#question-index)

### Q432

**How does JSON.rawJSON change a serialization pipeline?**

**Level:** Advanced

It makes a validated primitive JSON fragment available for direct insertion during stringification. For instance, a BigInt replacer can supply decimal digits instead of a quoted string. The recipient may still round that number if its own parser uses Number.

[↑ Index](#question-index)

### Q433

**What is Float16Array useful for and what does it sacrifice?**

**Level:** Intermediate

It stores binary16 floating-point values in two bytes each, useful for compact numeric data where supported. It has less range and precision than Float32Array; use the compatible DataView operations for explicit endianness.

[↑ Index](#question-index)

### Q434

**How do inline RegExp flag modifiers differ from global regex flags?**

**Level:** Intermediate

A modifier group such as (?i:abc) enables case-insensitive matching only within that group. Supported flag changes are scoped rather than applying to the entire expression. Test the syntax via a constructor on older engines.

[↑ Index](#question-index)

### Q435

**Why is Temporal not identical to a Date replacement available everywhere?**

**Level:** Advanced

Temporal distinguishes concepts such as calendar dates, durations and time-zone-aware timestamps. The rolling specification can contain completed proposals before annual publication; use feature detection or a compatible library and do not assume every engine supports the API.

[↑ Index](#question-index)

### Q436

**What does Math.f16round simulate without storing a typed array?**

**Level:** Intermediate

It returns the nearest binary16 value represented in a Number, so developers can inspect rounding or precision of half-precision data without an intermediate Float16Array.

[↑ Index](#question-index)

## Answers · 21. Browser Runtime Scenarios

### Q437

**What does event.stopPropagation not stop on the current target?**

**Level:** Intermediate

It prevents propagation to additional nodes, but other listeners on the same target still run unless stopImmediatePropagation is used. Neither method automatically cancels default browser behavior.

[↑ Index](#question-index)

### Q438

**Why can document.write erase a completed page?**

**Level:** Intermediate

When used after a document has finished loading, it can implicitly open a new document and replace existing content. It is also an injection-sensitive sink; ordinary DOM construction is safer.

[↑ Index](#question-index)

### Q439

**How does an import map resolve bare module specifiers in the browser?**

**Level:** Intermediate

A document can provide mappings from logical module specifier strings to module URLs. The map must be processed before imports depending on those mappings; it does not rewrite arbitrary fetch requests or provide bundling.

[↑ Index](#question-index)

### Q440

**What is the distinction between the global object and global lexical bindings?**

**Level:** Intermediate

In a classic browser script, top-level let and const are not properties of globalThis, unlike ordinary top-level var declarations under normal global property rules. Module-level declarations remain module-scoped.

[↑ Index](#question-index)

### Q441

**Why can Promise.resolve not turn an expensive synchronous callback into background computation?**

**Level:** Advanced

Promise microtasks still execute on the same JavaScript execution agent. Moving CPU-intensive work off that agent generally requires workers or another host mechanism; awaiting a promise alone cannot prevent UI stalls.

[↑ Index](#question-index)

### Q442

**How do web components separate a public API from internal DOM structure?**

**Level:** Intermediate

Custom elements expose a public interface such as properties, methods, events and slots. Shadow DOM can isolate tree structure and styling rules, but is not a security sandbox.

[↑ Index](#question-index)

### Q443

**How should requestIdleCallback be used on a busy page?**

**Level:** Advanced

Schedule noncritical, interruptible work and consult the deadline; it may be deferred if frames are busy. Supply a timeout when bounded scheduling is needed and feature-detect because support differs.

[↑ Index](#question-index)

### Q444

**How do transferable objects differ from shared memory between workers?**

**Level:** Advanced

A transferred ArrayBuffer changes ownership and its source becomes detached. A SharedArrayBuffer remains concurrently accessible; synchronization with Atomics and relevant host security requirements matters.

[↑ Index](#question-index)

### Q445

**What does the browser Permissions API tell an application?**

**Level:** Intermediate

Where supported, it reports the current permission state for an applicable permission descriptor. It does not itself grant access; actual prompts and API-specific policy still determine permission.

[↑ Index](#question-index)

### Q446

**What is a Web Worker unable to access directly?**

**Level:** Intermediate

A dedicated worker runs without direct access to the page DOM and communicates through messages or deliberately shared memory. It has a worker global context with a different API surface.

[↑ Index](#question-index)

### Q447

**Why do browser modules need a server during local testing?**

**Level:** Advanced

Loading a module graph directly from file URLs can run into origin and module fetch restrictions that differ from a served site. Use a local HTTP server and correct MIME types to model deployment accurately.

[↑ Index](#question-index)

### Q448

**What is a JavaScript realm?**

**Level:** Intermediate

It groups a global environment and intrinsic objects such as its own Array and Error constructors. Objects crossing realms can therefore fail constructor identity tests while retaining their underlying built-in brand.

[↑ Index](#question-index)

## Answers · 22. Output prediction

### O001

**Default only for undefined**

**Level:** Beginner

What value does this standalone async function return?

```js
const choose=(x=7)=>x; return [choose(),choose(null),choose(0)];
```

**Expected JSON:**

```json
[7,null,0]
```

The default is applied only to undefined, not all falsy or null values.

[↑ Index](#question-index)

### O002

**Sparse array membership**

**Level:** Intermediate

What value does this standalone async function return?

```js
const arr=[,9]; return [Object.hasOwn(arr,0),0 in arr,arr.includes(undefined),arr.indexOf(undefined)];
```

**Expected JSON:**

```json
[false,false,true,-1]
```

A hole is absent; includes reads it as undefined, whereas indexOf skips absent elements.

[↑ Index](#question-index)

### O003

**Array reference replacement**

**Level:** Beginner

What value does this standalone async function return?

```js
const a=[{n:5}]; const b=[...a]; b[0].n=8; b.push({n:2}); return [a[0].n,a.length,b.length];
```

**Expected JSON:**

```json
[8,1,2]
```

Spread copies the containing array, not nested objects.

[↑ Index](#question-index)

### O004

**Numeric string sorting**

**Level:** Beginner

What value does this standalone async function return?

```js
return [22,3,12,1].sort();
```

**Expected JSON:**

```json
[1,12,22,3]
```

Default sort compares the string representations lexicographically.

[↑ Index](#question-index)

### O005

**Stable order under equal comparison**

**Level:** Intermediate

What value does this standalone async function return?

```js
const rows=[{k:2,id:'a'},{k:1,id:'b'},{k:2,id:'c'}]; return rows.sort((a,b)=>a.k-b.k).map(r=>r.id);
```

**Expected JSON:**

```json
["b","a","c"]
```

Modern stable sort preserves relative order for equal comparator keys.

[↑ Index](#question-index)

### O006

**Sort copy mutation check**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=[4,1,3]; const b=a.toSorted((x,y)=>x-y); return [a,b];
```

**Expected JSON:**

```json
[[4,1,3],[1,3,4]]
```

ToSorted sorts a copy; the receiver remains unchanged.

[↑ Index](#question-index)

### O007

**Remove versus copied splice**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=['a','b','c']; const b=a.toSpliced(1,1,'x','y'); return [a,b];
```

**Expected JSON:**

```json
[["a","b","c"],["a","x","y","c"]]
```

ToSpliced returns the updated array instead of mutating the input.

[↑ Index](#question-index)

### O008

**Negative with index**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=[7,8,9]; return [a.with(-2,5),a];
```

**Expected JSON:**

```json
[[7,5,9],[7,8,9]]
```

A negative index counts from the end; with returns a fresh copy.

[↑ Index](#question-index)

### O009

**Array flattening depth**

**Level:** Beginner

What value does this standalone async function return?

```js
return [1,[2,[3,[4]]]].flat(2);
```

**Expected JSON:**

```json
[1,2,3,[4]]
```

Depth 2 removes at most two layers of nested arrays.

[↑ Index](#question-index)

### O010

**FlatMap with missing items**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [2,3,4].flatMap(n=>n%2?[n,n*10]:[]);
```

**Expected JSON:**

```json
[3,30]
```

Returning an empty array removes an item; one-element or multi-element arrays emit results.

[↑ Index](#question-index)

### O011

**Reduce initial accumulator**

**Level:** Beginner

What value does this standalone async function return?

```js
return [2,3,5].reduce((acc,n)=>acc+n,10);
```

**Expected JSON:**

```json
20
```

The initial accumulator participates before the first element.

[↑ Index](#question-index)

### O012

**Reduce sparse array without initial**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [,5,,2].reduce((a,b)=>a-b);
```

**Expected JSON:**

```json
3
```

Reduce chooses the first present element as its accumulator, then skips holes.

[↑ Index](#question-index)

### O013

**Array.from map callback**

**Level:** Beginner

What value does this standalone async function return?

```js
return Array.from({length:4},(_,i)=>2*i+1);
```

**Expected JSON:**

```json
[1,3,5,7]
```

Array.from reads the array-like length and invokes the mapper for successive indices.

[↑ Index](#question-index)

### O014

**Array constructor versus of**

**Level:** Beginner

What value does this standalone async function return?

```js
return [new Array(4).length,Array.of(4).length,Object.hasOwn(new Array(4),0)];
```

**Expected JSON:**

```json
[4,1,false]
```

A single numeric Array constructor argument establishes length, not an element.

[↑ Index](#question-index)

### O015

**Map's NaN key equality**

**Level:** Intermediate

What value does this standalone async function return?

```js
const m=new Map([[NaN,'first']]); m.set(Number('x'),'updated'); return [m.size,m.get(NaN)];
```

**Expected JSON:**

```json
[1,"updated"]
```

Map matches both NaN values using SameValueZero.

[↑ Index](#question-index)

### O016

**Set objects and primitive identities**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a={n:1}, b={n:1}; return [new Set([a,b,a]).size,new Set([+0,-0,NaN,NaN]).size];
```

**Expected JSON:**

```json
[2,2]
```

Object keys use identity, while signed zeros and NaN follow SameValueZero.

[↑ Index](#question-index)

### O017

**Map reinsertion order**

**Level:** Intermediate

What value does this standalone async function return?

```js
const m=new Map([['p',1],['q',2]]); m.set('p',3); m.delete('p'); m.set('p',4); return [...m];
```

**Expected JSON:**

```json
[["q",2],["p",4]]
```

Replacement preserves position, while deletion followed by insertion appends a key.

[↑ Index](#question-index)

### O018

**GroupBy key coercion**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=Object.groupBy([1,2,3],n=>n%2); return [Object.getPrototypeOf(a)===null,a['0'],a['1']];
```

**Expected JSON:**

```json
[true,[2],[1,3]]
```

Object.groupBy stores coerced keys in a null-prototype object.

[↑ Index](#question-index)

### O019

**Map.groupBy identity**

**Level:** Intermediate

What value does this standalone async function return?

```js
const keyA={}, keyB={}; const m=Map.groupBy([1,2,3],n=>n%2?keyA:keyB); return [m.size,m.get(keyA),m.get(keyB)];
```

**Expected JSON:**

```json
[2,[1,3],[2]]
```

Map.groupBy uses original key identities, not string coercion.

[↑ Index](#question-index)

### O020

**Set operations without mutation**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=new Set([1,2,3]),b=new Set([2,4]); return [[...a.intersection(b)],[...a.difference(b)],[...a]];
```

**Expected JSON:**

```json
[[2],[1,3],[1,2,3]]
```

These operations create new sets and do not mutate the input.

[↑ Index](#question-index)

### O021

**Object integer-like key ordering**

**Level:** Intermediate

What value does this standalone async function return?

```js
const o={z:0,'10':1,'2':2,a:3}; return Object.keys(o);
```

**Expected JSON:**

```json
["2","10","z","a"]
```

Index-like property names precede other string keys and are numerically ordered.

[↑ Index](#question-index)

### O022

**Own keys versus inherited keys**

**Level:** Intermediate

What value does this standalone async function return?

```js
const o=Object.create({x:1}); o.y=2; return [Object.keys(o),'x' in o,Object.hasOwn(o,'x')];
```

**Expected JSON:**

```json
[["y"],true,false]
```

Object.keys enumerates own enumerable keys; in traverses prototypes.

[↑ Index](#question-index)

### O023

**Object property descriptor flags**

**Level:** Intermediate

What value does this standalone async function return?

```js
const o={}; Object.defineProperty(o,'n',{value:2}); return [Object.keys(o),Object.getOwnPropertyDescriptor(o,'n').writable];
```

**Expected JSON:**

```json
[[],false]
```

New descriptor flags omitted in defineProperty default to false.

[↑ Index](#question-index)

### O024

**Symbol property enumeration**

**Level:** Intermediate

What value does this standalone async function return?

```js
const s=Symbol('k'),o={[s]:4,a:2}; return [Object.keys(o),Reflect.ownKeys(o).length,Object.getOwnPropertySymbols(o).length];
```

**Expected JSON:**

```json
[["a"],2,1]
```

Object.keys excludes symbols; Reflect.ownKeys and symbol-specific enumeration include them.

[↑ Index](#question-index)

### O025

**Assign invokes a setter**

**Level:** Intermediate

What value does this standalone async function return?

```js
let seen=[]; const target={set n(v){seen.push(v)}}; Object.assign(target,{n:6}); return seen;
```

**Expected JSON:**

```json
[6]
```

Assignment semantics can invoke the target's setter.

[↑ Index](#question-index)

### O026

**Spread converts getter to data property**

**Level:** Intermediate

What value does this standalone async function return?

```js
let count=0; const src={get n(){return ++count}}; const dst={...src}; return [dst.n,dst.n,count];
```

**Expected JSON:**

```json
[1,1,1]
```

Spread reads the getter once, then creates an ordinary data property.

[↑ Index](#question-index)

### O027

**Freeze shallow mutation**

**Level:** Beginner

What value does this standalone async function return?

```js
const a=Object.freeze({nested:{x:1}}); a.nested.x=9; return [Object.isFrozen(a),a.nested.x];
```

**Expected JSON:**

```json
[true,9]
```

Freeze prevents changing outer own properties, not referenced objects.

[↑ Index](#question-index)

### O028

**Structured graph clone**

**Level:** Intermediate

What value does this standalone async function return?

```js
const o={x:1}; o.self=o; const c=structuredClone(o); return [c!==o,c.self===c,c.x];
```

**Expected JSON:**

```json
[true,true,1]
```

Structured clone preserves graph cycles in the copied result.

[↑ Index](#question-index)

### O029

**Private fields inherited methods**

**Level:** Intermediate

What value does this standalone async function return?

```js
class A{#x=7; get(){return this.#x}} class B extends A{} return new B().get();
```

**Expected JSON:**

```json
7
```

The derived instance includes private elements initialized by the base constructor.

[↑ Index](#question-index)

### O030

**Static field initialization count**

**Level:** Intermediate

What value does this standalone async function return?

```js
let n=0; class Box{static total=++n; value=++n;} const a=new Box(),b=new Box(); return [Box.total,a.value,b.value];
```

**Expected JSON:**

```json
[1,2,3]
```

Static field evaluation runs once, instance field evaluation runs per construction.

[↑ Index](#question-index)

### O031

**Subclass method receiver**

**Level:** Advanced

What value does this standalone async function return?

```js
class A{show(){return this.label}} class B extends A{label='B'; show(){return super.show()+'!'}} return new B().show();
```

**Expected JSON:**

```json
"B!"
```

Super chooses the base method but uses the derived receiver.

[↑ Index](#question-index)

### O032

**Constructor return overrides instance**

**Level:** Intermediate

What value does this standalone async function return?

```js
function A(){this.n=1;return {n:2}} return new A().n;
```

**Expected JSON:**

```json
2
```

Ordinary constructor explicit object returns can replace the constructed instance.

[↑ Index](#question-index)

### O033

**Bound constructor ignores bound receiver**

**Level:** Advanced

What value does this standalone async function return?

```js
function User(name){this.name=name} const other={}; const Bound=User.bind(other,'Asha'); const u=new Bound(); return [u.name,other.name===undefined,u instanceof User];
```

**Expected JSON:**

```json
["Asha",true,true]
```

Construction uses a newly created receiver; bound leading arguments still apply.

[↑ Index](#question-index)

### O034

**Closure per factory**

**Level:** Beginner

What value does this standalone async function return?

```js
function make(){let n=0;return()=>++n} const a=make(),b=make(); return [a(),a(),b(),a()];
```

**Expected JSON:**

```json
[1,2,1,3]
```

Each factory invocation establishes a separate captured environment.

[↑ Index](#question-index)

### O035

**Shared outer binding**

**Level:** Intermediate

What value does this standalone async function return?

```js
let score=1; const get=()=>score; score=9; return get();
```

**Expected JSON:**

```json
9
```

Closures read the binding's current value, not its original snapshot.

[↑ Index](#question-index)

### O036

**Loop lexical bindings**

**Level:** Intermediate

What value does this standalone async function return?

```js
const v=[],l=[]; for(var i=0;i<3;i++){v.push(()=>i)} for(let j=0;j<3;j++){l.push(()=>j)} return [v.map(f=>f()),l.map(f=>f())];
```

**Expected JSON:**

```json
[[3,3,3],[0,1,2]]
```

Var shares a function binding while let provides per-iteration bindings.

[↑ Index](#question-index)

### O037

**Named function expression recursion**

**Level:** Intermediate

What value does this standalone async function return?

```js
const fib=function recur(n){return n<2?n:recur(n-1)+recur(n-2)};return [fib(6),typeof recur];
```

**Expected JSON:**

```json
[8,"undefined"]
```

The inner function name is available recursively but not as an outer binding.

[↑ Index](#question-index)

### O038

**Bound arguments precedence**

**Level:** Intermediate

What value does this standalone async function return?

```js
function add(a,b){return this.base+a+b} const f=add.bind({base:10},2); const g=f.bind({base:99},3); return [f(4),g()];
```

**Expected JSON:**

```json
[16,15]
```

Rebinding a bound function adds arguments but doesn't replace the originally bound receiver.

[↑ Index](#question-index)

### O039

**Arrow call receiver ignored**

**Level:** Intermediate

What value does this standalone async function return?

```js
const obj={n:4,make(){return ()=>this.n}}; const fn=obj.make(); return fn.call({n:9});
```

**Expected JSON:**

```json
4
```

The arrow captures the surrounding method call receiver.

[↑ Index](#question-index)

### O040

**Rest parameter length**

**Level:** Intermediate

What value does this standalone async function return?

```js
function f(a,b=2,...xs){return [f.length,a,b,xs]} return f(1,undefined,3,4);
```

**Expected JSON:**

```json
[1,1,2,[3,4]]
```

Function.length stops before the first default parameter and excludes rest parameters.

[↑ Index](#question-index)

### O041

**Default parameter environment**

**Level:** Advanced

What value does this standalone async function return?

```js
const x=4; function f(a=x){let x=8;return a} return f();
```

**Expected JSON:**

```json
4
```

Default evaluation sees its surrounding lexical environment, not later body bindings.

[↑ Index](#question-index)

### O042

**Destructuring lazy default**

**Level:** Intermediate

What value does this standalone async function return?

```js
let hits=0; const {x=++hits,y=++hits}={x:null}; return [x,y,hits];
```

**Expected JSON:**

```json
[null,1,1]
```

Null is retained; only the missing y triggers the default expression.

[↑ Index](#question-index)

### O043

**Object rest drops specified keys**

**Level:** Beginner

What value does this standalone async function return?

```js
const {a,...rest}={a:1,b:2,c:3}; return [a,rest];
```

**Expected JSON:**

```json
[1,{"b":2,"c":3}]
```

Object rest collects remaining own enumerable properties.

[↑ Index](#question-index)

### O044

**Rest and spread iteration**

**Level:** Intermediate

What value does this standalone async function return?

```js
function sum(...xs){return xs.reduce((a,b)=>a+b,0)} return sum(...new Set([2,2,4,5]));
```

**Expected JSON:**

```json
11
```

Set removes the duplicate and spread passes the iterable values as arguments.

[↑ Index](#question-index)

### O045

**Nullish assignment lazy evaluation**

**Level:** Intermediate

What value does this standalone async function return?

```js
let n=0; const o={a:0,b:null}; o.a??=++n; o.b??=++n; return [o.a,o.b,n];
```

**Expected JSON:**

```json
[0,1,1]
```

Only b is nullish, so the right operand is evaluated once.

[↑ Index](#question-index)

### O046

**Short-circuit with truthy data**

**Level:** Beginner

What value does this standalone async function return?

```js
return [0||8,0??8,'ok'&&6,false&&6];
```

**Expected JSON:**

```json
[8,0,6,false]
```

Logical operators can return their operands instead of a boolean.

[↑ Index](#question-index)

### O047

**Optional chaining side effects**

**Level:** Intermediate

What value does this standalone async function return?

```js
let n=0; const o=null; const v=o?.[++n]; return [v===undefined,n];
```

**Expected JSON:**

```json
[true,0]
```

The optional access short-circuits without evaluating its computed key.

[↑ Index](#question-index)

### O048

**Object string coercion hint**

**Level:** Advanced

What value does this standalone async function return?

```js
const seen=[]; const obj={[Symbol.toPrimitive](hint){seen.push(hint);return 3}}; return [obj+2,String(obj),seen];
```

**Expected JSON:**

```json
[5,"3",["default","string"]]
```

Addition requests default primitive conversion; String requests the string hint.

[↑ Index](#question-index)

### O049

**Loose equality empty string**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [''==0,''===0,null==undefined,null==0];
```

**Expected JSON:**

```json
[true,false,true,false]
```

Loose equality coerces the empty string to Number, and null/undefined have their own special equivalence.

[↑ Index](#question-index)

### O050

**Object.is signed zero**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [0===-0,Object.is(0,-0),Object.is(NaN,NaN),NaN===NaN];
```

**Expected JSON:**

```json
[true,false,true,false]
```

Object.is differs from strict equality for NaN and signed zero.

[↑ Index](#question-index)

### O051

**Boolean object truthiness**

**Level:** Intermediate

What value does this standalone async function return?

```js
const x=new Boolean(false); return [Boolean(x),x.valueOf(),x===false];
```

**Expected JSON:**

```json
[true,false,false]
```

The wrapper object is truthy even when its held primitive is false.

[↑ Index](#question-index)

### O052

**Safe integer boundary**

**Level:** Intermediate

What value does this standalone async function return?

```js
const n=Number.MAX_SAFE_INTEGER; return [n+1===n+2,Number.isSafeInteger(n),Number.isSafeInteger(n+1)];
```

**Expected JSON:**

```json
[true,true,false]
```

Beyond the safe boundary, distinct integer intentions can round to the same Number.

[↑ Index](#question-index)

### O053

**BigInt quotient and remainder**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [String(-11n/4n),String(-11n%4n)];
```

**Expected JSON:**

```json
["-2","-3"]
```

BigInt division truncates toward zero; its remainder retains the dividend's sign.

[↑ Index](#question-index)

### O054

**Number conversion selection**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [Number('  '),parseInt('16px',10),Number.isNaN(Number('16px')),parseInt('101',2)];
```

**Expected JSON:**

```json
[0,16,true,5]
```

Number requires complete numeric syntax while parseInt can stop at a nonmatching digit.

[↑ Index](#question-index)

### O055

**Signed modulo correction**

**Level:** Intermediate

What value does this standalone async function return?

```js
const n=-13,m=5; return [n%m,((n%m)+m)%m];
```

**Expected JSON:**

```json
[-3,2]
```

Remainder may be negative; the second expression normalizes it for positive m.

[↑ Index](#question-index)

### O056

**Unsigned shift**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [-2>>1,-2>>>1];
```

**Expected JSON:**

```json
[-1,2147483647]
```

Arithmetic shift preserves the sign bit; unsigned shift fills high bits with zeros.

[↑ Index](#question-index)

### O057

**Floating rounding formatting**

**Level:** Beginner

What value does this standalone async function return?

```js
return [0.1+0.2===0.3,(0.1+0.2).toFixed(2)];
```

**Expected JSON:**

```json
[false,"0.30"]
```

Formatting displays rounded text but doesn't change equality of underlying numeric results.

[↑ Index](#question-index)

### O058

**UTF-16 versus code points**

**Level:** Intermediate

What value does this standalone async function return?

```js
const s='A😀'; return [s.length,[...s].length,s.codePointAt(1)];
```

**Expected JSON:**

```json
[3,2,128512]
```

The emoji spans two UTF-16 code units but one Unicode code point.

[↑ Index](#question-index)

### O059

**Canonical Unicode forms**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a='e\u0301',b='\u00e9'; return [a===b,a.normalize()===b.normalize()];
```

**Expected JSON:**

```json
[false,true]
```

Visually equivalent strings may have different encodings; NFC normalization aligns this example.

[↑ Index](#question-index)

### O060

**Well-formed string repair**

**Level:** Intermediate

What value does this standalone async function return?

```js
const s='\ud800x'; return [s.isWellFormed(),s.toWellFormed()];
```

**Expected JSON:**

```json
[false,"�x"]
```

A lone surrogate is ill-formed and replaced by U+FFFD.

[↑ Index](#question-index)

### O061

**Global regex state**

**Level:** Intermediate

What value does this standalone async function return?

```js
const r=/a/g;return [r.test('a'),r.lastIndex,r.test('a'),r.lastIndex];
```

**Expected JSON:**

```json
[true,1,false,0]
```

The next search begins at lastIndex; a failed global match resets it.

[↑ Index](#question-index)

### O062

**Sticky regex position**

**Level:** Intermediate

What value does this standalone async function return?

```js
const r=/x/y;r.lastIndex=1;const a=r.test('abx');r.lastIndex=2;return [a,r.test('abx')];
```

**Expected JSON:**

```json
[false,true]
```

Sticky matching cannot scan ahead of lastIndex.

[↑ Index](#question-index)

### O063

**Regex match indices**

**Level:** Intermediate

What value does this standalone async function return?

```js
const m=/(?<item>tea)/d.exec('iced tea'); return m.indices.groups.item;
```

**Expected JSON:**

```json
[5,8]
```

The d flag exposes start and exclusive end offsets for captures.

[↑ Index](#question-index)

### O064

**String replacement callback**

**Level:** Beginner

What value does this standalone async function return?

```js
return 'x2 y9'.replace(/\d/g,d=>String(Number(d)+1));
```

**Expected JSON:**

```json
"x3 y10"
```

Each matched digit is converted and independently replaced by the callback.

[↑ Index](#question-index)

### O065

**String split limit**

**Level:** Beginner

What value does this standalone async function return?

```js
return 'a:b:c:d'.split(':',2);
```

**Expected JSON:**

```json
["a","b"]
```

Limit caps the returned substrings; it does not retain the unprocessed remainder.

[↑ Index](#question-index)

### O066

**Intl grapheme clusters**

**Level:** Intermediate

What value does this standalone async function return?

```js
const sg=new Intl.Segmenter('en',{granularity:'grapheme'});return [...sg.segment('e\u0301🙂')].map(p=>p.segment);
```

**Expected JSON:**

```json
["é","🙂"]
```

Grapheme segmentation retains the combining mark with its base letter.

[↑ Index](#question-index)

### O067

**JSON omission and array nulls**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [JSON.stringify({a:undefined,b:NaN,c:5}),JSON.stringify([undefined,NaN,5])];
```

**Expected JSON:**

```json
["{\"b\":null,\"c\":5}","[null,null,5]"]
```

Object undefined values are omitted; array positions and nonfinite numbers serialize as null.

[↑ Index](#question-index)

### O068

**JSON replacer omit key**

**Level:** Intermediate

What value does this standalone async function return?

```js
return JSON.stringify({id:7,token:'demo',active:true},(key,v)=>key==='token'?undefined:v);
```

**Expected JSON:**

```json
"{\"id\":7,\"active\":true}"
```

The replacer returns undefined to omit an object property.

[↑ Index](#question-index)

### O069

**JSON reviver removes field**

**Level:** Intermediate

What value does this standalone async function return?

```js
return JSON.parse('{"x":2,"y":4}',(k,v)=>k==='x'?undefined:v);
```

**Expected JSON:**

```json
{"y":4}
```

An undefined reviver return removes that property from the reconstructed object.

[↑ Index](#question-index)

### O070

**JSON date conversion**

**Level:** Intermediate

What value does this standalone async function return?

```js
const x=new Date('2027-01-01T00:00:00Z'); return [JSON.stringify(x),typeof JSON.parse(JSON.stringify(x))];
```

**Expected JSON:**

```json
["\"2027-01-01T00:00:00.000Z\"","string"]
```

Date.toJSON supplies a string; parsing alone doesn't reconstruct a Date instance.

[↑ Index](#question-index)

### O071

**UTC calendar rollover**

**Level:** Intermediate

What value does this standalone async function return?

```js
const d=new Date('2026-12-31T23:30:00-02:00'); return [d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()];
```

**Expected JSON:**

```json
[2027,0,1]
```

The explicit offset shifts the instant into January in UTC; months are zero-based.

[↑ Index](#question-index)

### O072

**Invalid Date detection**

**Level:** Beginner

What value does this standalone async function return?

```js
return Number.isNaN(new Date('not-a-date').getTime());
```

**Expected JSON:**

```json
true
```

An invalid date has a NaN time value.

[↑ Index](#question-index)

### O073

**Typed array wrap and clamp**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [[...new Uint8Array([260,-1,2.9])],[...new Uint8ClampedArray([260,-1,2.9])]];
```

**Expected JSON:**

```json
[[4,255,2],[255,0,3]]
```

Unsigned conversion truncates and wraps; clamped conversion bounds and rounds.

[↑ Index](#question-index)

### O074

**DataView endian reading**

**Level:** Intermediate

What value does this standalone async function return?

```js
const v=new DataView(new ArrayBuffer(2));v.setUint16(0,0x1234,false);return [v.getUint16(0,false),v.getUint16(0,true)];
```

**Expected JSON:**

```json
[4660,13330]
```

Little-endian reading reverses the byte significance for this two-byte value.

[↑ Index](#question-index)

### O075

**Typed array view shares buffer**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=new Uint8Array([4,5,6]);const b=a.subarray(1);b[0]=9;return [...a];
```

**Expected JSON:**

```json
[4,9,6]
```

Subarray creates another view over the same backing buffer.

[↑ Index](#question-index)

### O076

**Typed array slice copies**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=new Uint8Array([4,5,6]);const b=a.slice(1);b[0]=9;return [...a];
```

**Expected JSON:**

```json
[4,5,6]
```

Slice allocates new storage instead of preserving sharing.

[↑ Index](#question-index)

### O077

**ArrayBuffer transfer detaches**

**Level:** Advanced

What value does this standalone async function return?

```js
const b=new ArrayBuffer(4);const c=structuredClone(b,{transfer:[b]});return [b.byteLength,c.byteLength];
```

**Expected JSON:**

```json
[0,4]
```

Transfer moves the buffer's backing memory and detaches the original.

[↑ Index](#question-index)

### O078

**Generator receive value**

**Level:** Intermediate

What value does this standalone async function return?

```js
function* g(){const n=yield 2;return n*3} const it=g(); return [it.next(100),it.next(5)];
```

**Expected JSON:**

```json
[{"value":2,"done":false},{"value":15,"done":true}]
```

First next starts evaluation; the second supplies the suspended yield's result.

[↑ Index](#question-index)

### O079

**Iterator close via break**

**Level:** Advanced

What value does this standalone async function return?

```js
let closed=false;function* g(){try{yield 1;yield 2}finally{closed=true}}for(const n of g()){break}return closed;
```

**Expected JSON:**

```json
true
```

For-of early exit closes a generator, allowing its finally cleanup.

[↑ Index](#question-index)

### O080

**Generator delegation result**

**Level:** Intermediate

What value does this standalone async function return?

```js
function* a(){yield 1;return 9}function* b(){const n=yield* a();yield n}return [...b()];
```

**Expected JSON:**

```json
[1,9]
```

Yield* yields delegate values and evaluates to its completion value.

[↑ Index](#question-index)

### O081

**Iterator laziness**

**Level:** Advanced

What value does this standalone async function return?

```js
let visits=0;const it=Iterator.from([1,2,3]).map(x=>{visits++;return x*2});const before=visits,v=it.next().value;return [before,v,visits];
```

**Expected JSON:**

```json
[0,2,1]
```

Iterator helpers apply mapping on demand as next advances the pipeline.

[↑ Index](#question-index)

### O082

**Async iterator sequence**

**Level:** Intermediate

What value does this standalone async function return?

```js
async function* g(){yield 2;yield Promise.resolve(3)}const out=[];for await(const n of g())out.push(n);return out;
```

**Expected JSON:**

```json
[2,3]
```

Async iteration awaits the produced values in sequence.

[↑ Index](#question-index)

### O083

**Promise executor scheduling**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=[];const p=new Promise(r=>{a.push('executor');r(7)});p.then(n=>a.push(n));a.push('sync');await p;return a;
```

**Expected JSON:**

```json
["executor","sync",7]
```

The executor runs synchronously and then handlers are jobs queued after the current body.

[↑ Index](#question-index)

### O084

**Promise continuation return**

**Level:** Beginner

What value does this standalone async function return?

```js
return await Promise.resolve(3).then(n=>n+4).then(n=>n*2);
```

**Expected JSON:**

```json
14
```

A callback return determines the next promise's fulfillment value.

[↑ Index](#question-index)

### O085

**Recovering from rejected promise**

**Level:** Intermediate

What value does this standalone async function return?

```js
return await Promise.reject('missing').catch(x=>x.length).then(n=>n+1);
```

**Expected JSON:**

```json
8
```

The catch returns a fulfillment value, so the following then runs.

[↑ Index](#question-index)

### O086

**Finally preserving result**

**Level:** Intermediate

What value does this standalone async function return?

```js
return await Promise.resolve(4).finally(()=>99);
```

**Expected JSON:**

```json
4
```

Normal finally completion preserves the original fulfillment value.

[↑ Index](#question-index)

### O087

**Finally changing failure**

**Level:** Intermediate

What value does this standalone async function return?

```js
return await Promise.resolve(4).finally(()=>{throw Error('cleanup')}).catch(e=>e.message);
```

**Expected JSON:**

```json
"cleanup"
```

A thrown cleanup error rejects the downstream promise.

[↑ Index](#question-index)

### O088

**All result input order**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=new Promise(r=>setTimeout(()=>r('slow'),10));return await Promise.all([a,Promise.resolve('fast'),7]);
```

**Expected JSON:**

```json
["slow","fast",7]
```

All preserves input order even when one promise finishes later.

[↑ Index](#question-index)

### O089

**AllSettled records**

**Level:** Intermediate

What value does this standalone async function return?

```js
return await Promise.allSettled([Promise.resolve(2),Promise.reject('bad')]);
```

**Expected JSON:**

```json
[{"status":"fulfilled","value":2},{"status":"rejected","reason":"bad"}]
```

Each settled result describes its individual outcome.

[↑ Index](#question-index)

### O090

**Any tolerates early rejection**

**Level:** Intermediate

What value does this standalone async function return?

```js
return await Promise.any([Promise.reject('no'),Promise.resolve('yes')]);
```

**Expected JSON:**

```json
"yes"
```

Rejection does not decide Promise.any if another input fulfills.

[↑ Index](#question-index)

### O091

**Any empty aggregate**

**Level:** Advanced

What value does this standalone async function return?

```js
return await Promise.any([]).catch(e=>[e instanceof AggregateError,e.errors.length]);
```

**Expected JSON:**

```json
[true,0]
```

An empty collection has no fulfillment and rejects with an empty AggregateError.

[↑ Index](#question-index)

### O092

**Race's empty pending status**

**Level:** Intermediate

What value does this standalone async function return?

```js
const race=Promise.race([]);let settled=false;race.then(()=>settled=true,()=>settled=true);await Promise.resolve();return settled;
```

**Expected JSON:**

```json
false
```

Without inputs, no settlement can win.

[↑ Index](#question-index)

### O093

**External resolver once only**

**Level:** Intermediate

What value does this standalone async function return?

```js
const {promise,resolve,reject}=Promise.withResolvers();resolve(4);reject('later');resolve(5);return await promise;
```

**Expected JSON:**

```json
4
```

Only the first settlement attempt fixes the outcome.

[↑ Index](#question-index)

### O094

**Async returning promise identity**

**Level:** Intermediate

What value does this standalone async function return?

```js
const p=Promise.resolve(3);async function f(){return p} const q=f();return [q===p,await q];
```

**Expected JSON:**

```json
[false,3]
```

Async functions return their own promise adopting the result.

[↑ Index](#question-index)

### O095

**Await in try catches rejection**

**Level:** Intermediate

What value does this standalone async function return?

```js
async function f(){try{return await Promise.reject('fail')}catch(e){return 'caught '+e}}return await f();
```

**Expected JSON:**

```json
"caught fail"
```

Await converts rejection into a throw inside the surrounding try block.

[↑ Index](#question-index)

### O096

**No await bypasses local catch**

**Level:** Advanced

What value does this standalone async function return?

```js
async function f(){try{return Promise.reject('fail')}catch(e){return 'caught'}}return await f().catch(x=>x);
```

**Expected JSON:**

```json
"fail"
```

Returning the rejected promise adopts its eventual state after the local try body has returned.

[↑ Index](#question-index)

### O097

**Microtask queued during reaction**

**Level:** Advanced

What value does this standalone async function return?

```js
const a=[];Promise.resolve().then(()=>{a.push('first');queueMicrotask(()=>a.push('nested'))});queueMicrotask(()=>a.push('second'));await new Promise(r=>setTimeout(r,0));return a;
```

**Expected JSON:**

```json
["first","second","nested"]
```

A new microtask joins the tail after already queued jobs.

[↑ Index](#question-index)

### O098

**Timer versus microtask**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a=[];setTimeout(()=>a.push('timer'),0);queueMicrotask(()=>a.push('micro'));a.push('sync');await new Promise(r=>setTimeout(r,10));return a;
```

**Expected JSON:**

```json
["sync","micro","timer"]
```

Current synchronous work finishes, then pending microtasks run before later timers.

[↑ Index](#question-index)

### O099

**Abort reason state**

**Level:** Intermediate

What value does this standalone async function return?

```js
const c=new AbortController();let hits=0;c.signal.addEventListener('abort',()=>hits++);c.abort('done');c.abort('again');return [c.signal.aborted,c.signal.reason,hits];
```

**Expected JSON:**

```json
[true,"done",1]
```

Aborting fixes the signal's reason and dispatches the abort event once.

[↑ Index](#question-index)

### O100

**URL relative resolution**

**Level:** Beginner

What value does this standalone async function return?

```js
return new URL('../x','https://example.com/a/b/').href;
```

**Expected JSON:**

```json
"https://example.com/a/x"
```

The relative reference resolves against the base URL's path.

[↑ Index](#question-index)

### O101

**Repeated query values**

**Level:** Intermediate

What value does this standalone async function return?

```js
const p=new URLSearchParams('tag=js&tag=web');p.append('tag','api');return [p.get('tag'),p.getAll('tag')];
```

**Expected JSON:**

```json
["js",["js","web","api"]]
```

Get selects the first value; getAll returns every occurrence.

[↑ Index](#question-index)

### O102

**URLSearchParams space encoding**

**Level:** Intermediate

What value does this standalone async function return?

```js
const p=new URLSearchParams();p.set('q','a b+c');return p.toString();
```

**Expected JSON:**

```json
"q=a+b%2Bc"
```

Form-style serialization writes spaces as plus and encodes literal plus signs.

[↑ Index](#question-index)

### O103

**Response status handling**

**Level:** Intermediate

What value does this standalone async function return?

```js
const r=new Response('missing',{status:404});return [r.ok,r.status,await r.text()];
```

**Expected JSON:**

```json
[false,404,"missing"]
```

Response status is independent of successfully reading its body.

[↑ Index](#question-index)

### O104

**Response body consumed**

**Level:** Intermediate

What value does this standalone async function return?

```js
const r=new Response('ok');const a=await r.text();let second;try{await r.text();second=false}catch{second=true}return [a,r.bodyUsed,second];
```

**Expected JSON:**

```json
["ok",true,true]
```

The stream is consumed after the first read; a second direct read fails.

[↑ Index](#question-index)

### O105

**TextDecoder split UTF-8**

**Level:** Intermediate

What value does this standalone async function return?

```js
const bytes=new TextEncoder().encode('é');const d=new TextDecoder();const a=d.decode(bytes.slice(0,1),{stream:true});const b=d.decode(bytes.slice(1));return [a,b];
```

**Expected JSON:**

```json
["","é"]
```

Streaming decode buffers an incomplete multibyte sequence until the remaining bytes arrive.

[↑ Index](#question-index)

### O106

**Error cause chain**

**Level:** Intermediate

What value does this standalone async function return?

```js
const root=new Error('disk');const err=new Error('save failed',{cause:root});return [err.message,err.cause.message];
```

**Expected JSON:**

```json
["save failed","disk"]
```

Cause retains the original error while the outer error adds context.

[↑ Index](#question-index)

### O107

**Optional catch binding**

**Level:** Beginner

What value does this standalone async function return?

```js
let done=false;try{throw 7}catch{done=true}finally{done=done&&true}return done;
```

**Expected JSON:**

```json
true
```

A catch binding isn't required when the error value is not used; finally still runs.

[↑ Index](#question-index)

### O108

**Try return overridden by finally**

**Level:** Advanced

What value does this standalone async function return?

```js
function f(){try{return 1}finally{return 2}}return f();
```

**Expected JSON:**

```json
2
```

An abrupt completion of finally overrides the earlier return, often an unintended bug.

[↑ Index](#question-index)

### O109

**Reflect.set readonly failure**

**Level:** Intermediate

What value does this standalone async function return?

```js
const o={};Object.defineProperty(o,'x',{value:1,writable:false});return [Reflect.set(o,'x',9),o.x];
```

**Expected JSON:**

```json
[false,1]
```

Reflect.set reports inability to write without strict-assignment syntax throwing here.

[↑ Index](#question-index)

### O110

**Proxy receiver preservation**

**Level:** Advanced

What value does this standalone async function return?

```js
const target={x:2,get total(){return this.x*3}};const p=new Proxy(target,{get(t,k,r){if(k==='x')return 5;return Reflect.get(t,k,r)}});return [p.total,target.total];
```

**Expected JSON:**

```json
[15,6]
```

Reflect.get forwards the proxy receiver to the getter, whose this.x accesses the trap.

[↑ Index](#question-index)

### O111

**Revocable proxy state**

**Level:** Intermediate

What value does this standalone async function return?

```js
const {proxy,revoke}=Proxy.revocable({x:1},{});const a=proxy.x;revoke();let b;try{proxy.x;b=false}catch{b=true}return [a,b];
```

**Expected JSON:**

```json
[1,true]
```

After revocation, the proxy no longer delegates operations and access throws.

[↑ Index](#question-index)

### O112

**Symbol registry identity**

**Level:** Intermediate

What value does this standalone async function return?

```js
return [Symbol('x')===Symbol('x'),Symbol.for('x')===Symbol.for('x'),Symbol.keyFor(Symbol.for('x'))];
```

**Expected JSON:**

```json
[false,true,"x"]
```

Ordinary Symbol calls create fresh identities; Symbol.for reuses registry entries.

[↑ Index](#question-index)

### O113

**Symbol.iterator custom object**

**Level:** Intermediate

What value does this standalone async function return?

```js
const x={*[Symbol.iterator](){yield 4;yield 9}};return [...x];
```

**Expected JSON:**

```json
[4,9]
```

Spread invokes the iterable's iterator protocol.

[↑ Index](#question-index)

### O114

**Symbol.hasInstance custom semantics**

**Level:** Advanced

What value does this standalone async function return?

```js
class Even{static [Symbol.hasInstance](x){return typeof x==='number'&&x%2===0}}return [4 instanceof Even,3 instanceof Even];
```

**Expected JSON:**

```json
[true,false]
```

A custom hasInstance method controls the instanceof result.

[↑ Index](#question-index)

### O115

**WeakMap object identity**

**Level:** Intermediate

What value does this standalone async function return?

```js
const a={},b={};const m=new WeakMap([[a,6]]);return [m.has(a),m.has(b),m.get(a)];
```

**Expected JSON:**

```json
[true,false,6]
```

Different empty objects are different WeakMap keys.

[↑ Index](#question-index)

### O116

**Destructuring swap**

**Level:** Beginner

What value does this standalone async function return?

```js
let a=2,b=5;[a,b]=[b,a];return [a,b];
```

**Expected JSON:**

```json
[5,2]
```

The right-side array is evaluated before destructuring assignments.

[↑ Index](#question-index)

### O117

**Computed property with missing key**

**Level:** Intermediate

What value does this standalone async function return?

```js
const key='score';const o={[key]:8};const {missing=1,...rest}=o;return [missing,rest.score];
```

**Expected JSON:**

```json
[1,8]
```

Computed keys use evaluated values; missing binding gets a default.

[↑ Index](#question-index)

### O118

**NaN sorting comparator pitfall**

**Level:** Intermediate

What value does this standalone async function return?

```js
const vals=['3','x','2'];return vals.map(Number).map(Number.isNaN);
```

**Expected JSON:**

```json
[false,true,false]
```

One invalid numeric conversion produces NaN; handle invalid values explicitly before numeric sort.

[↑ Index](#question-index)

### O119

**Delete object versus prototype**

**Level:** Intermediate

What value does this standalone async function return?

```js
const o=Object.create({x:4});o.x=7;delete o.x;return [o.x,Object.hasOwn(o,'x')];
```

**Expected JSON:**

```json
[4,false]
```

Deleting the own property reveals the inherited value.

[↑ Index](#question-index)

### O120

**Freeze failure in strict code**

**Level:** Intermediate

What value does this standalone async function return?

```js
const o=Object.freeze({x:1});let threw=false;try{(function(){'use strict';o.x=2})()}catch{threw=true}return [o.x,threw];
```

**Expected JSON:**

```json
[1,true]
```

Strict code throws on writing the nonwritable frozen property.

[↑ Index](#question-index)

### O121

**Map callback parseInt radix trap**

**Level:** Intermediate

What value does this standalone async function return?

```js
return ['10','10','10'].map((x,i)=>{const n=parseInt(x,i);return Number.isNaN(n)?'NaN':n});
```

**Expected JSON:**

```json
[10,"NaN",2]
```

A mapping index used as radix changes parseInt behavior; explicitly choose decimal.

[↑ Index](#question-index)

### O122

**Function declaration duplicate in body**

**Level:** Intermediate

What value does this standalone async function return?

```js
function scope(){function f(){return 1} function f(){return 2}return f()}return scope();
```

**Expected JSON:**

```json
2
```

Same-scope function declarations at function-body level can resolve to the later declaration.

[↑ Index](#question-index)

### O123

**TDZ under typeof**

**Level:** Intermediate

What value does this standalone async function return?

```js
let out;try{{out=typeof n;let n=1}}catch(e){out=e.name}return out;
```

**Expected JSON:**

```json
"ReferenceError"
```

Typeof does not bypass a lexical binding's uninitialized state.

[↑ Index](#question-index)

### O124

**JSON circular throw**

**Level:** Intermediate

What value does this standalone async function return?

```js
const obj={};obj.self=obj;let n;try{JSON.stringify(obj)}catch(e){n=e.name}return n;
```

**Expected JSON:**

```json
"TypeError"
```

Ordinary JSON serialization cannot represent a cycle and throws.

[↑ Index](#question-index)

### O125

**Number.isInteger precision caveat**

**Level:** Advanced

What value does this standalone async function return?

```js
return [Number.isInteger(5.0000000000000001),Number.isSafeInteger(9007199254740992)];
```

**Expected JSON:**

```json
[true,false]
```

The first literal rounds to the representable integer 5; the second exceeds the safe range.

[↑ Index](#question-index)

## Answers · 23. Coding exercises and sample solutions

### C001

**Implement Debounce Utility**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-debounce-utility.md)

Write a `debounce(fn, delay)` function that returns a wrapped version of `fn`. Calling it repeatedly resets the timer so `fn` executes only once after `delay` milliseconds of inactivity, preserving `this` context and latest arguments.

**Solution:**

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

[↑ Index](#question-index)

### C002

**Two Sum (Indices)**

**Level:** Easy · [Task, tests & files](exercises/problems/two-sum-indices.md)

Return indices of two numbers adding up to `target`. Implement `twoSum(nums, target)` and export `{ twoSum }`.

**Solution:**

```js
function twoSum(nums, target) {
  const seen=new Map(); for(let i=0;i<nums.length;i++){ const need=target-nums[i]; if(seen.has(need)) return [seen.get(need), i]; seen.set(nums[i], i); } return [];
}

module.exports = { twoSum };
```

[↑ Index](#question-index)

### C003

**Implement Throttle Utility**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-throttle-utility.md)

Implement `throttle(fn, limit)` so `fn` executes immediately on the first call and then ignores subsequent calls until `limit` ms have passed.

**Solution:**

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

[↑ Index](#question-index)

### C004

**Maximum Subarray (Kadane's)**

**Level:** Medium · [Task, tests & files](exercises/problems/maximum-subarray-kadane-s.md)

Find the contiguous subarray with the largest sum. Implement `maxSubArray(nums)` and export `{ maxSubArray }`.

**Solution:**

```js
function maxSubArray(nums) {
  let cur=nums[0], best=nums[0]; for(let i=1;i<nums.length;i++){ cur=Math.max(nums[i], cur+nums[i]); best=Math.max(best, cur); } return best;
}

module.exports = { maxSubArray };
```

[↑ Index](#question-index)

### C005

**Flatten Deeply Nested Array**

**Level:** Easy · [Task, tests & files](exercises/problems/flatten-deeply-nested-array.md)

Write `flattenArray(arr, depth = Infinity)` that flattens nested arrays up to `depth` levels deep without calling `.flat()`.

**Solution:**

```js
function flattenArray(arr, depth = Infinity) {
  if (!Array.isArray(arr) || depth <= 0) return Array.isArray(arr) ? arr.slice() : [arr];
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

[↑ Index](#question-index)

### C006

**Valid Parentheses**

**Level:** Easy · [Task, tests & files](exercises/problems/valid-parentheses.md)

Determine if `()[]{}` brackets close in valid nested order. Implement `isValidBrackets(s)` and export `{ isValidBrackets }`.

**Solution:**

```js
function isValidBrackets(s) {
  const st=[], m={')':'(',']':'[','}':'{'}; for(const c of s){ if(c==='('||c==='['||c==='{') st.push(c); else if(st.pop()!==m[c]) return false; } return st.length===0;
}

module.exports = { isValidBrackets };
```

[↑ Index](#question-index)

### C007

**Implement Promise.all Practice implementation of**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-promise-all-practice-implementation-of.md)

Implement `myPromiseAll(promises)` that accepts an iterable of promises or plain values, resolves with an array in the **exact input order**, and rejects immediately if any promise rejects.

**Solution:**

```js
function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const items = Array.from(promises);
    if (items.length === 0) return resolve([]);
    const results = new Array(items.length);
    let completed = 0;
    items.forEach((p, index) => {
      Promise.resolve(p).then((val) => {
        results[index] = val;
        completed += 1;
        if (completed === items.length) resolve(results);
      }).catch(reject);
    });
  });
}

module.exports = { myPromiseAll };
```

[↑ Index](#question-index)

### C008

**Best Time to Buy and Sell Stock**

**Level:** Easy · [Task, tests & files](exercises/problems/best-time-to-buy-and-sell-stock.md)

Maximize single buy-sell stock profit from daily price array. Implement `maxProfit(prices)` and export `{ maxProfit }`.

**Solution:**

```js
function maxProfit(prices) {
  let min=Infinity, best=0; for(const p of prices){ min=Math.min(min,p); best=Math.max(best, p-min); } return best;
}

module.exports = { maxProfit };
```

[↑ Index](#question-index)

### C009

**Implement Deep Clone Object**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-deep-clone-object.md)

Write `deepClone(value)` that recursively clones plain objects, arrays, and Dates while keeping primitives intact.

**Solution:**

```js
function deepClone(value) {
  const seen = new WeakMap();
  function visit(v) {
    if (v === null || typeof v !== 'object') return v;
    if (seen.has(v)) return seen.get(v);
    if (v instanceof Date) {
      const date = new Date(v.getTime()); seen.set(v,date); return date;
    }
    const out = Array.isArray(v) ? new Array(v.length) : Object.create(Object.getPrototypeOf(v));
    seen.set(v,out);
    for (const key of Object.keys(v)) Object.defineProperty(out,key,{value:visit(v[key]),enumerable:true,writable:true,configurable:true});
    return out;
  }
  return visit(value);
}

module.exports = { deepClone };
```

[↑ Index](#question-index)

### C010

**Contains Duplicate Element**

**Level:** Easy · [Task, tests & files](exercises/problems/contains-duplicate-element.md)

Return true if any integer appears at least twice. Implement `containsDuplicate(nums)` and export `{ containsDuplicate }`.

**Solution:**

```js
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}

module.exports = { containsDuplicate };
```

[↑ Index](#question-index)

### C011

**Implement Infinite/Fixed Currying**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-infinite-fixed-currying.md)

Write `curry(fn)` so calling `curry((a, b, c) => a + b + c)(1)(2)(3)` or `(1, 2)(3)` returns `6` once `fn.length` arguments are collected.

**Solution:**

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);
  };
}
module.exports = { curry };
```

[↑ Index](#question-index)

### C012

**Product of Array Except Self**

**Level:** Medium · [Task, tests & files](exercises/problems/product-of-array-except-self.md)

Return array where `out[i]` equals product of all other elements without division. Implement `productExceptSelf(nums)` and export `{ productExceptSelf }`.

**Solution:**

```js
function productExceptSelf(nums) {
  const res=new Array(nums.length).fill(1); let pre=1; for(let i=0;i<nums.length;i++){ res[i]=pre; pre*=nums[i]; } let suf=1; for(let i=nums.length-1;i>=0;i--){ res[i]*=suf; suf*=nums[i]; } return res;
}

module.exports = { productExceptSelf };
```

[↑ Index](#question-index)

### C013

**Implement Function Memoization**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-function-memoization.md)

Create `memoize(fn)` that caches results based on serialized arguments so repeated calls with identical args return the cached output without re-executing `fn`.

**Solution:**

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

[↑ Index](#question-index)

### C014

**Move Zeroes to End In-Place**

**Level:** Easy · [Task, tests & files](exercises/problems/move-zeroes-to-end-in-place.md)

Move all 0s to the end while keeping relative order of non-zeros. Implement `moveZeroes(nums)` and export `{ moveZeroes }`.

**Solution:**

```js
function moveZeroes(nums) {
  let w=0; for(let i=0;i<nums.length;i++) if(nums[i]!==0) nums[w++]=nums[i]; while(w<nums.length) nums[w++]=0; return nums;
}

module.exports = { moveZeroes };
```

[↑ Index](#question-index)

### C015

**Implement Once Wrapper**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-once-wrapper.md)

Write `once(fn)` that calls `fn` at most once and caches its initial return value for all subsequent invocations.

**Solution:**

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

[↑ Index](#question-index)

### C016

**Longest Substring Without Repeating Characters**

**Level:** Medium · [Task, tests & files](exercises/problems/longest-substring-without-repeating-characters.md)

Find length of longest substring without duplicate characters. Implement `lengthOfLongestSubstring(s)` and export `{ lengthOfLongestSubstring }`.

**Solution:**

```js
function lengthOfLongestSubstring(s) {
  const seen=new Map(); let l=0, best=0; for(let r=0;r<s.length;r++){ if(seen.has(s[r])&&seen.get(s[r])>=l) l=seen.get(s[r])+1; seen.set(s[r], r); best=Math.max(best, r-l+1); } return best;
}

module.exports = { lengthOfLongestSubstring };
```

[↑ Index](#question-index)

### C017

**Implement Pub/Sub EventEmitter**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-pub-sub-eventemitter.md)

Implement `createEmitter()` returning `{ on, off, once, emit }` to subscribe, unsubscribe, emit arguments to listeners, and run `once` listeners only once.

**Solution:**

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

[↑ Index](#question-index)

### C018

**Container With Most Water**

**Level:** Medium · [Task, tests & files](exercises/problems/container-with-most-water.md)

Maximize area formed by two vertical lines and the x-axis. Implement `maxArea(height)` and export `{ maxArea }`.

**Solution:**

```js
function maxArea(height) {
  let l=0, r=height.length-1, best=0; while(l<r){ best=Math.max(best, Math.min(height[l],height[r])*(r-l)); if(height[l]<height[r]) l++; else r--; } return best;
}

module.exports = { maxArea };
```

[↑ Index](#question-index)

### C019

**Implement LRU Cache (O(1))**

**Level:** Hard · [Task, tests & files](exercises/problems/implement-lru-cache-o-1.md)

Write `createLRUCache(capacity)` with `get(key)` (returning `-1` if missing) and `put(key, value)` (evicting least recently used entry when over capacity).

**Solution:**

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

[↑ Index](#question-index)

### C020

**Trapping Rain Water**

**Level:** Hard · [Task, tests & files](exercises/problems/trapping-rain-water.md)

Compute total units of rainwater trapped between elevation bars. Implement `trap(height)` and export `{ trap }`.

**Solution:**

```js
function trap(height) {
  let l=0, r=height.length-1, lMax=0, rMax=0, water=0; while(l<r){ if(height[l]<height[r]){ lMax=Math.max(lMax,height[l]); water+=lMax-height[l++]; } else { rMax=Math.max(rMax,height[r]); water+=rMax-height[r--]; } } return water;
}

module.exports = { trap };
```

[↑ Index](#question-index)

### C021

**Implement GroupBy Utility**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-groupby-utility.md)

Group array items by a property name or iteratee function. Implement `groupBy(arr, key)` and export `{ groupBy }`.

**Solution:**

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

[↑ Index](#question-index)

### C022

**Merge Overlapping Intervals**

**Level:** Medium · [Task, tests & files](exercises/problems/merge-overlapping-intervals.md)

Merge all overlapping `[start, end]` intervals and return sorted result. Implement `mergeIntervals(intervals)` and export `{ mergeIntervals }`.

**Solution:**

```js
function mergeIntervals(intervals) {
  if(!intervals.length) return []; const s=[...intervals].sort((a,b)=>a[0]-b[0]); const out=[s[0].slice()]; for(let i=1;i<s.length;i++){ const last=out[out.length-1]; if(s[i][0]<=last[1]) last[1]=Math.max(last[1], s[i][1]); else out.push(s[i].slice()); } return out;
}

module.exports = { mergeIntervals };
```

[↑ Index](#question-index)

### C023

**Chunk Array Into Sizes**

**Level:** Easy · [Task, tests & files](exercises/problems/chunk-array-into-sizes.md)

Split an array into groups of length `size`. Implement `chunk(arr, size = 1)` and export `{ chunk }`.

**Solution:**

```js
function chunk(arr, size = 1) {
  if (size <= 0) return []; const res = []; for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size)); return res;
}

module.exports = { chunk };
```

[↑ Index](#question-index)

### C024

**Three Sum Unique Triplets**

**Level:** Medium · [Task, tests & files](exercises/problems/three-sum-unique-triplets.md)

Find all unique `[a,b,c]` triplets summing to 0. Implement `threeSum(nums)` and export `{ threeSum }`.

**Solution:**

```js
function threeSum(nums) {
  const s=[...nums].sort((a,b)=>a-b), out=[]; for(let i=0;i<s.length-2;i++){ if(i>0&&s[i]===s[i-1]) continue; let l=i+1, r=s.length-1; while(l<r){ const sum=s[i]+s[l]+s[r]; if(sum===0){ out.push([s[i],s[l],s[r]]); while(l<r&&s[l]===s[l+1])l++; while(l<r&&s[r]===s[r-1])r--; l++; r--; } else if(sum<0) l++; else r--; } } return out;
}

module.exports = { threeSum };
```

[↑ Index](#question-index)

### C025

**Implement Left-to-Right Pipe**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-left-to-right-pipe.md)

Compose functions from left to right starting with initial input. Implement `pipe(...fns)` and export `{ pipe }`.

**Solution:**

```js
function pipe(...fns) {
  return (val) => fns.reduce((acc, fn) => fn(acc), val);
}

module.exports = { pipe };
```

[↑ Index](#question-index)

### C026

**Climbing Stairs Ways**

**Level:** Easy · [Task, tests & files](exercises/problems/climbing-stairs-ways.md)

Count distinct ways to reach step `n` taking 1 or 2 steps at a time. Implement `climbStairs(n)` and export `{ climbStairs }`.

**Solution:**

```js
function climbStairs(n) {
  if(n<=2) return Math.max(0,n); let a=1,b=2; for(let i=3;i<=n;i++){ [a,b]=[b,a+b]; } return b;
}

module.exports = { climbStairs };
```

[↑ Index](#question-index)

### C027

**Implement Right-to-Left Compose**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-right-to-left-compose.md)

Compose functions from right to left. Implement `compose(...fns)` and export `{ compose }`.

**Solution:**

```js
function compose(...fns) {
  return (val) => fns.reduceRight((acc, fn) => fn(acc), val);
}

module.exports = { compose };
```

[↑ Index](#question-index)

### C028

**Coin Change (Minimum Coins)**

**Level:** Medium · [Task, tests & files](exercises/problems/coin-change-minimum-coins.md)

Return fewest coins required to make `amount`, or `-1` if impossible. Implement `coinChange(coins, amount)` and export `{ coinChange }`.

**Solution:**

```js
function coinChange(coins, amount) {
  const dp=new Array(amount+1).fill(Infinity); dp[0]=0; for(let a=1;a<=amount;a++) for(const c of coins) if(a>=c) dp[a]=Math.min(dp[a], dp[a-c]+1); return dp[amount]===Infinity ? -1 : dp[amount];
}

module.exports = { coinChange };
```

[↑ Index](#question-index)

### C029

**Deep Equal Comparison**

**Level:** Medium · [Task, tests & files](exercises/problems/deep-equal-comparison.md)

Compare two values deeply including arrays and nested objects. Implement `deepEqual(a, b)` and export `{ deepEqual }`.

**Solution:**

```js
function deepEqual(a, b) {
  const left=new WeakMap(), right=new WeakMap();
  function equal(x,y){
    if(Object.is(x,y))return true;
    if(!x||!y||typeof x!=='object'||typeof y!=='object')return false;
    if(Array.isArray(x)!==Array.isArray(y)||Object.getPrototypeOf(x)!==Object.getPrototypeOf(y))return false;
    if(x instanceof Date)return Object.is(x.getTime(),y.getTime());
    if(Array.isArray(x)&&x.length!==y.length)return false;
    if(!Array.isArray(x)&&Object.getPrototypeOf(x)!==Object.prototype&&Object.getPrototypeOf(x)!==null)return false;
    if(left.has(x)||right.has(y))return left.get(x)===y&&right.get(y)===x;
    left.set(x,y);right.set(y,x);
    const kx=Object.keys(x),ky=Object.keys(y);
    return kx.length===ky.length&&kx.every(k=>Object.hasOwn(y,k)&&equal(x[k],y[k]));
  }
  return equal(a,b);
}

module.exports = { deepEqual };
```

[↑ Index](#question-index)

### C030

**House Robber Maximum Loot**

**Level:** Medium · [Task, tests & files](exercises/problems/house-robber-maximum-loot.md)

Maximize sum of non-adjacent elements in array. Implement `rob(nums)` and export `{ rob }`.

**Solution:**

```js
function rob(nums) {
  let prev2=0, prev1=0; for(const n of nums){ const cur=Math.max(prev1, prev2+n); prev2=prev1; prev1=cur; } return prev1;
}

module.exports = { rob };
```

[↑ Index](#question-index)

### C031

**Flatten Object to Dot Keys**

**Level:** Medium · [Task, tests & files](exercises/problems/flatten-object-to-dot-keys.md)

Convert nested object into flat key-value pairs using dot notation. Implement `flattenObject(obj, prefix = '')` and export `{ flattenObject }`.

**Solution:**

```js
function flattenObject(obj, prefix = '') {
  const res = {}; for (const [k, v] of Object.entries(obj)) { const path = prefix ? prefix + '.' + k : k; if (v && typeof v === 'object' && !Array.isArray(v)) Object.assign(res, flattenObject(v, path)); else res[path] = v; } return res;
}

module.exports = { flattenObject };
```

[↑ Index](#question-index)

### C032

**Search in Rotated Sorted Array**

**Level:** Medium · [Task, tests & files](exercises/problems/search-in-rotated-sorted-array.md)

Find index of `target` in rotated sorted array in O(log n), else `-1`. Implement `searchRotated(nums, target)` and export `{ searchRotated }`.

**Solution:**

```js
function searchRotated(nums, target) {
  let l=0,r=nums.length-1; while(l<=r){ const m=(l+r)>>1; if(nums[m]===target) return m; if(nums[l]<=nums[m]){ if(target>=nums[l]&&target<nums[m]) r=m-1; else l=m+1; } else { if(target>nums[m]&&target<=nums[r]) l=m+1; else r=m-1; } } return -1;
}

module.exports = { searchRotated };
```

[↑ Index](#question-index)

### C033

**Find Minimum in Rotated Sorted Array**

**Level:** Medium · [Task, tests & files](exercises/problems/find-minimum-in-rotated-sorted-array.md)

Find minimum element in a rotated sorted array in O(log n). Implement `findMinRotated(nums)` and export `{ findMinRotated }`.

**Solution:**

```js
function findMinRotated(nums) {
  let l=0,r=nums.length-1; while(l<r){ const m=(l+r)>>1; if(nums[m]>nums[r]) l=m+1; else r=m; } return nums[l];
}

module.exports = { findMinRotated };
```

[↑ Index](#question-index)

### C034

**Daily Temperatures Wait Days**

**Level:** Medium · [Task, tests & files](exercises/problems/daily-temperatures-wait-days.md)

For each day, compute days until a warmer temperature. Implement `dailyTemperatures(temps)` and export `{ dailyTemperatures }`.

**Solution:**

```js
function dailyTemperatures(temps) {
  const res=new Array(temps.length).fill(0), st=[]; for(let i=0;i<temps.length;i++){ while(st.length && temps[i]>temps[st[st.length-1]]){ const idx=st.pop(); res[idx]=i-idx; } st.push(i); } return res;
}

module.exports = { dailyTemperatures };
```

[↑ Index](#question-index)

### C035

**Implement Pick Object Utility**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-pick-object-utility.md)

Return a shallow object composed of picked keys. Implement `pick(obj, keys)` and export `{ pick }`.

**Solution:**

```js
function pick(obj, keys) {
  const out = {}; for (const k of keys) if (Object.prototype.hasOwnProperty.call(obj, k)) out[k] = obj[k]; return out;
}

module.exports = { pick };
```

[↑ Index](#question-index)

### C036

**Group Anagrams Together**

**Level:** Medium · [Task, tests & files](exercises/problems/group-anagrams-together.md)

Group strings that are anagrams of each other. Implement `groupAnagrams(strs)` and export `{ groupAnagrams }`.

**Solution:**

```js
function groupAnagrams(strs) {
  const map=new Map(); for(const s of strs){ const k=s.split('').sort().join(''); if(!map.has(k)) map.set(k,[]); map.get(k).push(s); } return Array.from(map.values());
}

module.exports = { groupAnagrams };
```

[↑ Index](#question-index)

### C037

**Implement Omit Object Utility**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-omit-object-utility.md)

Return a new object omitting specified keys. Implement `omit(obj, keys)` and export `{ omit }`.

**Solution:**

```js
function omit(obj, keys) {
  const drop = new Set(keys); const out = {}; for (const [k, v] of Object.entries(obj)) if (!drop.has(k)) out[k] = v; return out;
}

module.exports = { omit };
```

[↑ Index](#question-index)

### C038

**Top K Frequent Elements**

**Level:** Medium · [Task, tests & files](exercises/problems/top-k-frequent-elements.md)

Return the `k` most frequent elements sorted by frequency descending. Implement `topKFrequent(nums, k)` and export `{ topKFrequent }`.

**Solution:**

```js
function topKFrequent(nums, k) {
  const freq=new Map(); for(const n of nums) freq.set(n,(freq.get(n)||0)+1); return [...freq.entries()].sort((a,b)=>b[1]-a[1]).slice(0,k).map(e=>e[0]);
}

module.exports = { topKFrequent };
```

[↑ Index](#question-index)

### C039

**Array Intersection (Unique)**

**Level:** Easy · [Task, tests & files](exercises/problems/array-intersection-unique.md)

Find unique elements shared by two arrays. Implement `intersection(a, b)` and export `{ intersection }`.

**Solution:**

```js
function intersection(a, b) {
  const setB = new Set(b); const out = []; const seen = new Set(); for (const x of a) if (setB.has(x) && !seen.has(x)) { seen.add(x); out.push(x); } return out;
}

module.exports = { intersection };
```

[↑ Index](#question-index)

### C040

**Subarray Sum Equals K Count**

**Level:** Medium · [Task, tests & files](exercises/problems/subarray-sum-equals-k-count.md)

Count total continuous subarrays whose sum equals `k`. Implement `subarraySum(nums, k)` and export `{ subarraySum }`.

**Solution:**

```js
function subarraySum(nums, k) {
  const map=new Map([[0,1]]); let sum=0, count=0; for(const n of nums){ sum+=n; count+=map.get(sum-k)||0; map.set(sum,(map.get(sum)||0)+1); } return count;
}

module.exports = { subarraySum };
```

[↑ Index](#question-index)

### C041

**Array Difference**

**Level:** Easy · [Task, tests & files](exercises/problems/array-difference.md)

Return values from array A not present in array B. Implement `difference(a, b)` and export `{ difference }`.

**Solution:**

```js
function difference(a, b) {
  const setB = new Set(b); return a.filter((x) => !setB.has(x));
}

module.exports = { difference };
```

[↑ Index](#question-index)

### C042

**Longest Common Prefix**

**Level:** Easy · [Task, tests & files](exercises/problems/longest-common-prefix.md)

Find longest shared prefix among an array of strings. Implement `longestCommonPrefix(strs)` and export `{ longestCommonPrefix }`.

**Solution:**

```js
function longestCommonPrefix(strs) {
  if(!strs.length) return ''; let pre=strs[0]; for(let i=1;i<strs.length;i++) while(!strs[i].startsWith(pre)) pre=pre.slice(0,-1); return pre;
}

module.exports = { longestCommonPrefix };
```

[↑ Index](#question-index)

### C043

**Unique Array Elements By Key**

**Level:** Easy · [Task, tests & files](exercises/problems/unique-array-elements-by-key.md)

Deduplicate an array using a selector key or callback. Implement `uniqBy(arr, by)` and export `{ uniqBy }`.

**Solution:**

```js
function uniqBy(arr, by) {
  const seen = new Set(); const res = []; for (const item of arr) { const k = typeof by === 'function' ? by(item) : item[by]; if (!seen.has(k)) { seen.add(k); res.push(item); } } return res;
}

module.exports = { uniqBy };
```

[↑ Index](#question-index)

### C044

**Find Missing Number in 0..N**

**Level:** Easy · [Task, tests & files](exercises/problems/find-missing-number-in-0-n.md)

Return the single missing number from range `[0, n]`. Implement `missingNumber(nums)` and export `{ missingNumber }`.

**Solution:**

```js
function missingNumber(nums) {
  const n=nums.length; let expected=(n*(n+1))/2; for(const x of nums) expected-=x; return expected;
}

module.exports = { missingNumber };
```

[↑ Index](#question-index)

### C045

**Practice implementation of Array Map Function**

**Level:** Easy · [Task, tests & files](exercises/problems/practice-implementation-of-array-map-function.md)

Write `myMap(arr, cb)` mirroring `Array.prototype.map` behavior. Implement `myMap(arr, cb)` and export `{ myMap }`.

**Solution:**

```js
function myMap(arr, cb) {
  const length = arr.length;
  const out = new Array(length);
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  for (let i=0;i<length;i++) if (i in arr) out[i]=cb(arr[i],i,arr);
  return out;
}

module.exports = { myMap };
```

[↑ Index](#question-index)

### C046

**Find Single Unique Element (XOR)**

**Level:** Easy · [Task, tests & files](exercises/problems/find-single-unique-element-xor.md)

Every element appears twice except one — find it in O(1) space. Implement `singleNumber(nums)` and export `{ singleNumber }`.

**Solution:**

```js
function singleNumber(nums) {
  return nums.reduce((a,b)=>a^b, 0);
}

module.exports = { singleNumber };
```

[↑ Index](#question-index)

### C047

**Practice implementation of Array Filter Function**

**Level:** Easy · [Task, tests & files](exercises/problems/practice-implementation-of-array-filter-function.md)

Write `myFilter(arr, cb)` returning matching items. Implement `myFilter(arr, cb)` and export `{ myFilter }`.

**Solution:**

```js
function myFilter(arr, cb) {
  const length=arr.length, out=[];
  if (typeof cb!=='function') throw new TypeError('Callback required');
  for(let i=0;i<length;i++) if(i in arr) { const v=arr[i]; if(cb(v,i,arr))out.push(v); }
  return out;
}

module.exports = { myFilter };
```

[↑ Index](#question-index)

### C048

**Majority Element (> n/2 Times)**

**Level:** Easy · [Task, tests & files](exercises/problems/majority-element-n-2-times.md)

Find the majority element appearing more than floor(n/2) times using Boyer-Moore. Implement `majorityElement(nums)` and export `{ majorityElement }`.

**Solution:**

```js
function majorityElement(nums) {
  let cand=null, cnt=0; for(const n of nums){ if(cnt===0) cand=n; cnt += (n===cand ? 1 : -1); } return cand;
}

module.exports = { majorityElement };
```

[↑ Index](#question-index)

### C049

**Practice implementation of Array Reduce Function**

**Level:** Medium · [Task, tests & files](exercises/problems/practice-implementation-of-array-reduce-function.md)

Implement `myReduce(arr, cb, initialValue)` handling omitted initialValue. Implement `myReduce(arr, cb, init)` and export `{ myReduce }`.

**Solution:**

```js
function myReduce(arr, cb, init) {
  const length = arr.length;
  if (typeof cb!=='function') throw new TypeError('Callback required');
  let i=0, acc=init;
  if (arguments.length<3) {
    while(i<length && !(i in arr)) i++;
    if(i===length) throw new TypeError('No initial or present element');
    acc=arr[i++];
  }
  for(;i<length;i++) if(i in arr) acc=cb(acc,arr[i],i,arr);
  return acc;
}

module.exports = { myReduce };
```

[↑ Index](#question-index)

### C050

**Remove Duplicates From Sorted Array Length**

**Level:** Easy · [Task, tests & files](exercises/problems/remove-duplicates-from-sorted-array-length.md)

Deduplicate sorted array in-place and return new unique length. Implement `removeDuplicates(nums)` and export `{ removeDuplicates }`.

**Solution:**

```js
function removeDuplicates(nums) {
  if(!nums.length) return 0; let w=1; for(let i=1;i<nums.length;i++) if(nums[i]!==nums[i-1]) nums[w++]=nums[i]; return w;
}

module.exports = { removeDuplicates };
```

[↑ Index](#question-index)

### C051

**Two Sum II (1-Indexed Sorted Array)**

**Level:** Medium · [Task, tests & files](exercises/problems/two-sum-ii-1-indexed-sorted-array.md)

Return 1-based indices `[i, j]` adding to `target` in sorted array. Implement `twoSumSorted(nums, target)` and export `{ twoSumSorted }`.

**Solution:**

```js
function twoSumSorted(nums, target) {
  let l=0,r=nums.length-1; while(l<r){ const s=nums[l]+nums[r]; if(s===target) return [l+1,r+1]; if(s<target) l++; else r--; } return [];
}

module.exports = { twoSumSorted };
```

[↑ Index](#question-index)

### C052

**Build URL Query String**

**Level:** Easy · [Task, tests & files](exercises/problems/build-url-query-string.md)

Serialize key-value object pairs into an encoded query string. Implement `buildQuery(obj)` and export `{ buildQuery }`.

**Solution:**

```js
function buildQuery(obj) {
  return Object.entries(obj).filter(([,v]) => v !== undefined && v !== null).map(([k,v]) => encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&');
}

module.exports = { buildQuery };
```

[↑ Index](#question-index)

### C053

**Squares of a Sorted Array**

**Level:** Easy · [Task, tests & files](exercises/problems/squares-of-a-sorted-array.md)

Return squares of sorted numbers (possibly negative) in sorted order in O(n). Implement `sortedSquares(nums)` and export `{ sortedSquares }`.

**Solution:**

```js
function sortedSquares(nums) {
  const res=new Array(nums.length); let l=0,r=nums.length-1,p=r; while(l<=r){ if(Math.abs(nums[l])>Math.abs(nums[r])) res[p--]=nums[l]*nums[l++]; else res[p--]=nums[r]*nums[r--]; } return res;
}

module.exports = { sortedSquares };
```

[↑ Index](#question-index)

### C054

**Convert camelCase to snake_case**

**Level:** Easy · [Task, tests & files](exercises/problems/convert-camelcase-to-snake-case.md)

Convert a camelCase identifier string into snake_case. Implement `toSnakeCase(str)` and export `{ toSnakeCase }`.

**Solution:**

```js
function toSnakeCase(str) {
  return String(str).replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
}

module.exports = { toSnakeCase };
```

[↑ Index](#question-index)

### C055

**Evaluate Reverse Polish Notation**

**Level:** Medium · [Task, tests & files](exercises/problems/evaluate-reverse-polish-notation.md)

Evaluate postfix arithmetic expression tokens array. Implement `evalRPN(tokens)` and export `{ evalRPN }`.

**Solution:**

```js
function evalRPN(tokens) {
  const st=[]; for(const t of tokens){ if(t==='+'||t==='-'||t==='*'||t==='/'){ const b=st.pop(), a=st.pop(); if(t==='+') st.push(a+b); else if(t==='-') st.push(a-b); else if(t==='*') st.push(a*b); else st.push(Math.trunc(a/b)); } else st.push(Number(t)); } return st[0];
}

module.exports = { evalRPN };
```

[↑ Index](#question-index)

### C056

**Convert snake_case to camelCase**

**Level:** Easy · [Task, tests & files](exercises/problems/convert-snake-case-to-camelcase.md)

Convert a snake_case identifier into camelCase. Implement `toCamelCase(str)` and export `{ toCamelCase }`.

**Solution:**

```js
function toCamelCase(str) {
  return String(str).replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
}

module.exports = { toCamelCase };
```

[↑ Index](#question-index)

### C057

**Jump Game Reachability**

**Level:** Medium · [Task, tests & files](exercises/problems/jump-game-reachability.md)

Determine if you can reach the last index from index 0. Implement `canJump(nums)` and export `{ canJump }`.

**Solution:**

```js
function canJump(nums) {
  let reach=0; for(let i=0;i<nums.length;i++){ if(i>reach) return false; reach=Math.max(reach, i+nums[i]); } return true;
}

module.exports = { canJump };
```

[↑ Index](#question-index)

### C058

**Compact Array (Strip Falsy)**

**Level:** Easy · [Task, tests & files](exercises/problems/compact-array-strip-falsy.md)

Remove `false`, `null`, `0`, `""`, `undefined`, and `NaN` from an array. Implement `compact(arr)` and export `{ compact }`.

**Solution:**

```js
function compact(arr) {
  return arr.filter(Boolean);
}

module.exports = { compact };
```

[↑ Index](#question-index)

### C059

**Spiral Matrix Traversal**

**Level:** Medium · [Task, tests & files](exercises/problems/spiral-matrix-traversal.md)

Return elements of an m×n matrix in clockwise spiral order. Implement `spiralOrder(mat)` and export `{ spiralOrder }`.

**Solution:**

```js
function spiralOrder(mat) {
  if(!mat.length) return []; const out=[]; let top=0, bot=mat.length-1, left=0, right=mat[0].length-1; while(top<=bot&&left<=right){ for(let c=left;c<=right;c++) out.push(mat[top][c]); top++; for(let r=top;r<=bot;r++) out.push(mat[r][right]); right--; if(top<=bot){ for(let c=right;c>=left;c--) out.push(mat[bot][c]); bot--; } if(left<=right){ for(let r=bot;r>=top;r--) out.push(mat[r][left]); left++; } } return out;
}

module.exports = { spiralOrder };
```

[↑ Index](#question-index)

### C060

**Implement Array Zip**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-array-zip.md)

Combine elements from two arrays index-by-index into pairs. Implement `zip(a, b)` and export `{ zip }`.

**Solution:**

```js
function zip(a, b) {
  const len = Math.max(a.length, b.length); const out = []; for (let i = 0; i < len; i++) out.push([a[i] ?? null, b[i] ?? null]); return out;
}

module.exports = { zip };
```

[↑ Index](#question-index)

### C061

**Rotate Square Matrix 90° Clockwise**

**Level:** Medium · [Task, tests & files](exercises/problems/rotate-square-matrix-90-clockwise.md)

Rotate an n×n 2D matrix 90 degrees clockwise in-place. Implement `rotateMatrix(m)` and export `{ rotateMatrix }`.

**Solution:**

```js
function rotateMatrix(m) {
  const n=m.length; for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) [m[i][j],m[j][i]]=[m[j][i],m[i][j]]; for(let i=0;i<n;i++) m[i].reverse(); return m;
}

module.exports = { rotateMatrix };
```

[↑ Index](#question-index)

### C062

**Partition Array by Predicate**

**Level:** Easy · [Task, tests & files](exercises/problems/partition-array-by-predicate.md)

Split array into `[truthyItems, falsyItems]` using a predicate. Implement `partition(arr, pred)` and export `{ partition }`.

**Solution:**

```js
function partition(arr, pred) {
  const pass = [], fail = []; for (const x of arr) (pred(x) ? pass : fail).push(x); return [pass, fail];
}

module.exports = { partition };
```

[↑ Index](#question-index)

### C063

**Set Matrix Zeroes In-Place**

**Level:** Medium · [Task, tests & files](exercises/problems/set-matrix-zeroes-in-place.md)

If an element is 0, set its entire row and column to 0. Implement `setZeroes(m)` and export `{ setZeroes }`.

**Solution:**

```js
function setZeroes(m) {
  const rows=new Set(), cols=new Set(); for(let r=0;r<m.length;r++) for(let c=0;c<m[0].length;c++) if(m[r][c]===0){rows.add(r);cols.add(c);} for(let r=0;r<m.length;r++) for(let c=0;c<m[0].length;c++) if(rows.has(r)||cols.has(c)) m[r][c]=0; return m;
}

module.exports = { setZeroes };
```

[↑ Index](#question-index)

### C064

**Clamp Number Within Bounds**

**Level:** Easy · [Task, tests & files](exercises/problems/clamp-number-within-bounds.md)

Clamp a number inside inclusive `[min, max]` bounds. Implement `clamp(n, min, max)` and export `{ clamp }`.

**Solution:**

```js
function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

module.exports = { clamp };
```

[↑ Index](#question-index)

### C065

**Count Number of Islands (Grid DFS)**

**Level:** Medium · [Task, tests & files](exercises/problems/count-number-of-islands-grid-dfs.md)

Count islands of `'1'` connected horizontally/vertically in 2D grid. Implement `numIslands(grid)` and export `{ numIslands }`.

**Solution:**

```js
function numIslands(grid) {
  const g=grid.map(r=>[...r]); let cnt=0; function dfs(r,c){ if(r<0||c<0||r>=g.length||c>=g[0].length||g[r][c]!=='1') return; g[r][c]='0'; dfs(r+1,c);dfs(r-1,c);dfs(r,c+1);dfs(r,c-1); } for(let r=0;r<g.length;r++) for(let c=0;c<g[0].length;c++) if(g[r][c]==='1'){cnt++; dfs(r,c);} return cnt;
}

module.exports = { numIslands };
```

[↑ Index](#question-index)

### C066

**Count Occurrences (countBy)**

**Level:** Easy · [Task, tests & files](exercises/problems/count-occurrences-countby.md)

Count frequencies grouped by property or callback. Implement `countBy(arr, by)` and export `{ countBy }`.

**Solution:**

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

[↑ Index](#question-index)

### C067

**Longest Consecutive Sequence**

**Level:** Medium · [Task, tests & files](exercises/problems/longest-consecutive-sequence.md)

Find length of longest consecutive integer sequence in O(n). Implement `longestConsecutive(nums)` and export `{ longestConsecutive }`.

**Solution:**

```js
function longestConsecutive(nums) {
  const set=new Set(nums); let best=0; for(const n of set){ if(!set.has(n-1)){ let cur=n, len=1; while(set.has(cur+1)){ cur++; len++; } best=Math.max(best, len); } } return best;
}

module.exports = { longestConsecutive };
```

[↑ Index](#question-index)

### C068

**Invert Object Keys and Values**

**Level:** Easy · [Task, tests & files](exercises/problems/invert-object-keys-and-values.md)

Swap keys and values of a plain object. Implement `invertObject(obj)` and export `{ invertObject }`.

**Solution:**

```js
function invertObject(obj) {
  const out = {}; for (const [k, v] of Object.entries(obj)) out[String(v)] = k; return out;
}

module.exports = { invertObject };
```

[↑ Index](#question-index)

### C069

**Convert Roman Numeral to Integer**

**Level:** Easy · [Task, tests & files](exercises/problems/convert-roman-numeral-to-integer.md)

Parse Roman numeral string `I, V, X, L, C, D, M` into integer. Implement `romanToInt(s)` and export `{ romanToInt }`.

**Solution:**

```js
function romanToInt(s) {
  const m={I:1,V:5,X:10,L:50,C:100,D:500,M:1000}; let tot=0; for(let i=0;i<s.length;i++) tot += m[s[i]] < (m[s[i+1]]||0) ? -m[s[i]] : m[s[i]]; return tot;
}

module.exports = { romanToInt };
```

[↑ Index](#question-index)

### C070

**Map Over Object Values**

**Level:** Easy · [Task, tests & files](exercises/problems/map-over-object-values.md)

Create a new object transforming every value with callback `(val, key)`. Implement `mapValues(obj, fn)` and export `{ mapValues }`.

**Solution:**

```js
function mapValues(obj, fn) {
  const out = {}; for (const [k, v] of Object.entries(obj)) out[k] = fn(v, k); return out;
}

module.exports = { mapValues };
```

[↑ Index](#question-index)

### C071

**Convert Integer to Roman Numeral**

**Level:** Medium · [Task, tests & files](exercises/problems/convert-integer-to-roman-numeral.md)

Convert positive integer (1..3999) into Roman numeral representation. Implement `intToRoman(num)` and export `{ intToRoman }`.

**Solution:**

```js
function intToRoman(num) {
  const pairs=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]; let out=''; for(const [v,sym] of pairs) while(num>=v){ out+=sym; num-=v; } return out;
}

module.exports = { intToRoman };
```

[↑ Index](#question-index)

### C072

**Transform Object Keys**

**Level:** Easy · [Task, tests & files](exercises/problems/transform-object-keys.md)

Transform every key in a plain object using callback `(val, key)`. Implement `mapKeys(obj, fn)` and export `{ mapKeys }`.

**Solution:**

```js
function mapKeys(obj, fn) {
  const out = {}; for (const [k, v] of Object.entries(obj)) out[fn(v, k)] = v; return out;
}

module.exports = { mapKeys };
```

[↑ Index](#question-index)

### C073

**Find Kth Largest Element**

**Level:** Medium · [Task, tests & files](exercises/problems/find-kth-largest-element.md)

Return the `k`th largest element (not distinct) in unsorted array. Implement `findKthLargest(nums, k)` and export `{ findKthLargest }`.

**Solution:**

```js
function findKthLargest(nums, k) {
  return [...nums].sort((a,b)=>b-a)[k-1];
}

module.exports = { findKthLargest };
```

[↑ Index](#question-index)

### C074

**Escape HTML Special Characters**

**Level:** Easy · [Task, tests & files](exercises/problems/escape-html-special-characters.md)

Escape `&`, `<`, `>`, `"`, and `'` to safe HTML entities. Implement `escapeHtml(str)` and export `{ escapeHtml }`.

**Solution:**

```js
function escapeHtml(str) {
  const map = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}; return String(str).replace(/[&<>"']/g, (m)=>map[m]);
}

module.exports = { escapeHtml };
```

[↑ Index](#question-index)

### C075

**Binary Search Insert Position**

**Level:** Easy · [Task, tests & files](exercises/problems/binary-search-insert-position.md)

Return index of `target` in sorted array, or sorted insertion index. Implement `searchInsert(nums, target)` and export `{ searchInsert }`.

**Solution:**

```js
function searchInsert(nums, target) {
  let l=0,r=nums.length; while(l<r){ const m=(l+r)>>1; if(nums[m]<target) l=m+1; else r=m; } return l;
}

module.exports = { searchInsert };
```

[↑ Index](#question-index)

### C076

**Format Bytes to Human Size**

**Level:** Easy · [Task, tests & files](exercises/problems/format-bytes-to-human-size.md)

Format byte counts into KB, MB, or GB with 1 decimal. Implement `formatBytes(bytes)` and export `{ formatBytes }`.

**Solution:**

```js
function formatBytes(bytes) {
  if(!Number.isFinite(bytes)||bytes<0)throw new RangeError('Expected nonnegative finite bytes');
  const units=['B','KB','MB','GB','TB','PB','EB','ZB','YB'];
  let n=bytes,i=0;
  while(n>=1024&&i<units.length-1){n/=1024;i++;}
  return n.toFixed(i===0?0:1)+' '+units[i];
}

module.exports = { formatBytes };
```

[↑ Index](#question-index)

### C077

**Find Peak Element Index**

**Level:** Medium · [Task, tests & files](exercises/problems/find-peak-element-index.md)

Return index of any peak element strictly greater than neighbors. Implement `findPeakElement(nums)` and export `{ findPeakElement }`.

**Solution:**

```js
function findPeakElement(nums) {
  let l=0,r=nums.length-1; while(l<r){ const m=(l+r)>>1; if(nums[m]<nums[m+1]) l=m+1; else r=m; } return l;
}

module.exports = { findPeakElement };
```

[↑ Index](#question-index)

### C078

**Mask Email Privacy Utility**

**Level:** Easy · [Task, tests & files](exercises/problems/mask-email-privacy-utility.md)

Mask email usernames while keeping first/last character and domain visible. Implement `maskEmail(email)` and export `{ maskEmail }`.

**Solution:**

```js
function maskEmail(email) {
  const [user, domain] = String(email).split('@'); if (!domain) return email; if (user.length <= 2) return user[0] + '*@' + domain; return user[0] + '*'.repeat(user.length - 2) + user[user.length - 1] + '@' + domain;
}

module.exports = { maskEmail };
```

[↑ Index](#question-index)

### C079

**Longest Palindromic Substring**

**Level:** Medium · [Task, tests & files](exercises/problems/longest-palindromic-substring.md)

Return the longest palindromic substring in `s`. Implement `longestPalindrome(s)` and export `{ longestPalindrome }`.

**Solution:**

```js
function longestPalindrome(s) {
  let start=0, len=0; const expand=(l,r)=>{ while(l>=0&&r<s.length&&s[l]===s[r]){ if(r-l+1>len){start=l;len=r-l+1;} l--;r++; } }; for(let i=0;i<s.length;i++){ expand(i,i); expand(i,i+1); } return s.slice(start, start+len);
}

module.exports = { longestPalindrome };
```

[↑ Index](#question-index)

### C080

**Compare Semantic Versions**

**Level:** Medium · [Task, tests & files](exercises/problems/compare-semantic-versions.md)

Compare `v1` and `v2` (`1.10.0` vs `1.2.0`), returning `-1`, `0`, or `1`. Implement `compareSemver(a, b)` and export `{ compareSemver }`.

**Solution:**

```js
function compareSemver(a,b) {
  function parse(s) {
    const m=/^(0|[1-9]\d*)(?:\.(0|[1-9]\d*))?(?:\.(0|[1-9]\d*))?(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/.exec(s);
    if(!m)throw new SyntaxError('Invalid version');
    const pre=m[4]?.split('.')??[];
    if(pre.some(v=>/^\d+$/.test(v)&&v.length>1&&v[0]==='0'))throw new SyntaxError('Invalid numeric prerelease identifier');
    return {core:[BigInt(m[1]),BigInt(m[2]??0),BigInt(m[3]??0)],pre};
  }
  const x=parse(a),y=parse(b);
  const cmp=(u,v)=>u===v?0:u>v?1:-1;
  for(let i=0;i<3;i++){const d=cmp(x.core[i],y.core[i]);if(d)return d;}
  if(!x.pre.length||!y.pre.length)return cmp(!x.pre.length,!y.pre.length);
  for(let i=0;i<Math.min(x.pre.length,y.pre.length);i++){
    const u=x.pre[i],v=y.pre[i],un=/^\d+$/.test(u),vn=/^\d+$/.test(v);
    const d=un&&vn?cmp(BigInt(u),BigInt(v)):un!==vn?(un?-1:1):cmp(u,v);
    if(d)return d;
  }
  return cmp(x.pre.length,y.pre.length);
}

module.exports = { compareSemver };
```

[↑ Index](#question-index)

### C081

**Word Break Dictionary Segmentation**

**Level:** Medium · [Task, tests & files](exercises/problems/word-break-dictionary-segmentation.md)

Return true if string `s` can be segmented into dictionary words. Implement `wordBreak(s, wordDict)` and export `{ wordBreak }`.

**Solution:**

```js
function wordBreak(s, wordDict) {
  const set=new Set(wordDict), dp=new Array(s.length+1).fill(false); dp[0]=true; for(let i=1;i<=s.length;i++) for(let j=0;j<i;j++) if(dp[j]&&set.has(s.slice(j,i))){dp[i]=true; break;} return dp[s.length];
}

module.exports = { wordBreak };
```

[↑ Index](#question-index)

### C082

**Parse Hex Color to RGB**

**Level:** Easy · [Task, tests & files](exercises/problems/parse-hex-color-to-rgb.md)

Convert `#rrggbb` or `#rgb` hex color string into `{ r, g, b }`. Implement `hexToRgb(hex)` and export `{ hexToRgb }`.

**Solution:**

```js
function hexToRgb(hex) {
  let c = String(hex).replace(/^#/, ''); if (c.length === 3) c = c.split('').map(x=>x+x).join(''); const num = parseInt(c, 16); return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

module.exports = { hexToRgb };
```

[↑ Index](#question-index)

### C083

**Unique Paths in M×N Grid**

**Level:** Medium · [Task, tests & files](exercises/problems/unique-paths-in-m-n-grid.md)

Count unique right/down paths from top-left to bottom-right of m×n grid. Implement `uniquePaths(m, n)` and export `{ uniquePaths }`.

**Solution:**

```js
function uniquePaths(m, n) {
  const dp=new Array(n).fill(1); for(let r=1;r<m;r++) for(let c=1;c<n;c++) dp[c]+=dp[c-1]; return dp[n-1];
}

module.exports = { uniquePaths };
```

[↑ Index](#question-index)

### C084

**Convert RGB to Hex Color**

**Level:** Easy · [Task, tests & files](exercises/problems/convert-rgb-to-hex-color.md)

Convert `r, g, b` integers (0–255) into lowercase `#rrggbb` hex. Implement `rgbToHex(r, g, b)` and export `{ rgbToHex }`.

**Solution:**

```js
function rgbToHex(r, g, b) {
  const toH = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0'); return '#' + toH(r) + toH(g) + toH(b);
}

module.exports = { rgbToHex };
```

[↑ Index](#question-index)

### C085

**Minimum Path Sum in Grid**

**Level:** Medium · [Task, tests & files](exercises/problems/minimum-path-sum-in-grid.md)

Find path from top-left to bottom-right minimizing sum of visited cells. Implement `minPathSum(grid)` and export `{ minPathSum }`.

**Solution:**

```js
function minPathSum(grid) {
  const r=grid.length, c=grid[0].length, dp=[...grid[0]]; for(let j=1;j<c;j++) dp[j]+=dp[j-1]; for(let i=1;i<r;i++){ dp[0]+=grid[i][0]; for(let j=1;j<c;j++) dp[j]=grid[i][j]+Math.min(dp[j], dp[j-1]); } return dp[c-1];
}

module.exports = { minPathSum };
```

[↑ Index](#question-index)

### C086

**Implement Array Paginator**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-array-paginator.md)

Return `{ items, page, totalPages }` for a given `page` and `pageSize`. Implement `paginate(arr, page = 1, pageSize = 5)` and export `{ paginate }`.

**Solution:**

```js
function paginate(arr, page = 1, pageSize = 5) {
  const totalPages = Math.max(1, Math.ceil(arr.length / pageSize)); const p = Math.min(Math.max(1, page), totalPages); const start = (p - 1) * pageSize; return { items: arr.slice(start, start + pageSize), page: p, totalPages };
}

module.exports = { paginate };
```

[↑ Index](#question-index)

### C087

**Edit Distance (Levenshtein)**

**Level:** Hard · [Task, tests & files](exercises/problems/edit-distance-levenshtein.md)

Compute minimum insert/delete/replace operations to convert `a` into `b`. Implement `minDistance(a, b)` and export `{ minDistance }`.

**Solution:**

```js
function minDistance(a, b) {
  const m=a.length, n=b.length; let dp=Array.from({length:n+1}, (_,j)=>j); for(let i=1;i<=m;i++){ const ndp=[i]; for(let j=1;j<=n;j++) ndp[j] = a[i-1]===b[j-1] ? dp[j-1] : 1+Math.min(dp[j], ndp[j-1], dp[j-1]); dp=ndp; } return dp[n];
}

module.exports = { minDistance };
```

[↑ Index](#question-index)

### C088

**Count Leaf Values in Nested Object**

**Level:** Medium · [Task, tests & files](exercises/problems/count-leaf-values-in-nested-object.md)

Count total primitive leaf values inside a nested object. Implement `countLeaves(obj)` and export `{ countLeaves }`.

**Solution:**

```js
function countLeaves(obj) {
  if (obj === null || typeof obj !== 'object') return 1; let sum = 0; for (const v of Object.values(obj)) sum += countLeaves(v); return sum;
}

module.exports = { countLeaves };
```

[↑ Index](#question-index)

### C089

**Generate Valid Parentheses Combinations**

**Level:** Medium · [Task, tests & files](exercises/problems/generate-valid-parentheses-combinations.md)

Generate all well-formed combinations of `n` pairs of parentheses. Implement `generateParenthesis(n)` and export `{ generateParenthesis }`.

**Solution:**

```js
function generateParenthesis(n) {
  const out=[]; function dfs(s, open, close){ if(s.length===2*n) return out.push(s); if(open<n) dfs(s+'(', open+1, close); if(close<open) dfs(s+')', open, close+1); } dfs('',0,0); return out;
}

module.exports = { generateParenthesis };
```

[↑ Index](#question-index)

### C090

**Diff Changed Keys Between Objects**

**Level:** Medium · [Task, tests & files](exercises/problems/diff-changed-keys-between-objects.md)

Return keys whose values differ between `prev` and `next`. Implement `diffObjects(prev, next)` and export `{ diffObjects }`.

**Solution:**

```js
function diffObjects(prev, next) {
  const keys = new Set([...Object.keys(prev), ...Object.keys(next)]); const diff = {}; for (const k of keys) if (prev[k] !== next[k]) diff[k] = next[k]; return diff;
}

module.exports = { diffObjects };
```

[↑ Index](#question-index)

### C091

**All Subsets (Power Set)**

**Level:** Medium · [Task, tests & files](exercises/problems/all-subsets-power-set.md)

Return all subsets of a distinct integer array. Implement `subsets(nums)` and export `{ subsets }`.

**Solution:**

```js
function subsets(nums) {
  const out=[[]]; for(const n of nums){ const len=out.length; for(let i=0;i<len;i++) out.push([...out[i], n]); } return out;
}

module.exports = { subsets };
```

[↑ Index](#question-index)

### C092

**Run Async Tasks Sequentially**

**Level:** Medium · [Task, tests & files](exercises/problems/run-async-tasks-sequentially.md)

Execute an array of async factory functions one after another and return results array. Implement `runSequential(tasks)` and export `{ runSequential }`.

**Solution:**

```js
async function runSequential(tasks) {
  const out = []; for (const t of tasks) out.push(await t()); return out;
}

module.exports = { runSequential };
```

[↑ Index](#question-index)

### C093

**All Permutations of Distinct Array**

**Level:** Medium · [Task, tests & files](exercises/problems/all-permutations-of-distinct-array.md)

Generate all possible permutations of an array of distinct numbers. Implement `permute(nums)` and export `{ permute }`.

**Solution:**

```js
function permute(nums) {
  const out=[]; function dfs(cur, used){ if(cur.length===nums.length) return out.push([...cur]); for(let i=0;i<nums.length;i++){ if(used[i]) continue; used[i]=true; cur.push(nums[i]); dfs(cur,used); cur.pop(); used[i]=false; } } dfs([],[]); return out;
}

module.exports = { permute };
```

[↑ Index](#question-index)

### C094

**Practice implementation of Promise.race**

**Level:** Medium · [Task, tests & files](exercises/problems/practice-implementation-of-promise-race.md)

Resolve or reject with the first settled promise in iterable. Implement `myPromiseRace(promises)` and export `{ myPromiseRace }`.

**Solution:**

```js
async function myPromiseRace(promises) {
  return new Promise((resolve, reject) => { for (const p of promises) Promise.resolve(p).then(resolve, reject); });
}

module.exports = { myPromiseRace };
```

[↑ Index](#question-index)

### C095

**Combination Sum (Reuse Allowed)**

**Level:** Medium · [Task, tests & files](exercises/problems/combination-sum-reuse-allowed.md)

Find unique combinations summing to `target` where numbers can be reused. Implement `combinationSum(cands, target)` and export `{ combinationSum }`.

**Solution:**

```js
function combinationSum(cands, target) {
  const out=[]; function dfs(idx, rem, cur){ if(rem===0) return out.push([...cur]); if(rem<0) return; for(let i=idx;i<cands.length;i++){ cur.push(cands[i]); dfs(i, rem-cands[i], cur); cur.pop(); } } dfs(0, target, []); return out;
}

module.exports = { combinationSum };
```

[↑ Index](#question-index)

### C096

**Practice implementation of Promise.any**

**Level:** Hard · [Task, tests & files](exercises/problems/practice-implementation-of-promise-any.md)

Resolve with the first fulfilled promise; reject with AggregateError only if all fail. Implement `myPromiseAny(promises)` and export `{ myPromiseAny }`.

**Solution:**

```js
async function myPromiseAny(promises) {
  return new Promise((resolve, reject) => { const list = Array.from(promises); if (!list.length) return reject(new AggregateError([], 'All rejected')); const errs = []; let failed = 0; list.forEach((p, i) => Promise.resolve(p).then(resolve, (e) => { errs[i] = e; failed++; if (failed === list.length) reject(new AggregateError(errs, 'All rejected')); })); });
}

module.exports = { myPromiseAny };
```

[↑ Index](#question-index)

### C097

**Maximum Product Subarray**

**Level:** Medium · [Task, tests & files](exercises/problems/maximum-product-subarray.md)

Find contiguous subarray with largest product. Implement `maxProduct(nums)` and export `{ maxProduct }`.

**Solution:**

```js
function maxProduct(nums) {
  let min=nums[0], max=nums[0], best=nums[0]; for(let i=1;i<nums.length;i++){ const x=nums[i]; const cands=[x, x*max, x*min]; max=Math.max(...cands); min=Math.min(...cands); best=Math.max(best, max); } return best;
}

module.exports = { maxProduct };
```

[↑ Index](#question-index)

### C098

**Practice implementation of Promise.allSettled**

**Level:** Medium · [Task, tests & files](exercises/problems/practice-implementation-of-promise-allsettled.md)

Return an array of `{ status: 'fulfilled'|'rejected', value|reason }` for all promises. Implement `myAllSettled(promises)` and export `{ myAllSettled }`.

**Solution:**

```js
async function myAllSettled(promises) {
  return Promise.all(Array.from(promises).map((p) => Promise.resolve(p).then((value) => ({ status: 'fulfilled', value }), (reason) => ({ status: 'rejected', reason }))));
}

module.exports = { myAllSettled };
```

[↑ Index](#question-index)

### C099

**House Robber II (Circular Street)**

**Level:** Medium · [Task, tests & files](exercises/problems/house-robber-ii-circular-street.md)

Maximize loot when first and last houses are adjacent. Implement `robCircle(nums)` and export `{ robCircle }`.

**Solution:**

```js
function robCircle(nums) {
  if(nums.length===1) return nums[0]; const line=a=>{ let p2=0,p1=0; for(const n of a){const c=Math.max(p1,p2+n);p2=p1;p1=c;} return p1; }; return Math.max(line(nums.slice(0,-1)), line(nums.slice(1)));
}

module.exports = { robCircle };
```

[↑ Index](#question-index)

### C100

**Wrap Promise With Timeout**

**Level:** Medium · [Task, tests & files](exercises/problems/wrap-promise-with-timeout.md)

Reject with `'Timeout'` if promise does not settle within `ms`. Implement `withTimeout(promise, ms)` and export `{ withTimeout }`.

**Solution:**

```js
async function withTimeout(promise, ms) {
  return Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error('Timeout')), ms))]);
}

module.exports = { withTimeout };
```

[↑ Index](#question-index)

### C101

**Longest Increasing Subsequence (O(n log n))**

**Level:** Medium · [Task, tests & files](exercises/problems/longest-increasing-subsequence-o-n-log-n.md)

Return length of strictly longest increasing subsequence. Implement `lengthOfLIS(nums)` and export `{ lengthOfLIS }`.

**Solution:**

```js
function lengthOfLIS(nums) {
  const tails=[]; for(const x of nums){ let l=0,r=tails.length; while(l<r){ const m=(l+r)>>1; if(tails[m]<x) l=m+1; else r=m; } tails[l]=x; } return tails.length;
}

module.exports = { lengthOfLIS };
```

[↑ Index](#question-index)

### C102

**Retry Async Operation N Times**

**Level:** Medium · [Task, tests & files](exercises/problems/retry-async-operation-n-times.md)

Retry an async function up to `retries` times until it resolves. Implement `retryAsync(fn, retries = 3)` and export `{ retryAsync }`.

**Solution:**

```js
async function retryAsync(fn, retries = 3) {
  let lastErr; for (let i = 0; i <= retries; i++) { try { return await fn(); } catch (e) { lastErr = e; } } throw lastErr;
}

module.exports = { retryAsync };
```

[↑ Index](#question-index)

### C103

**Koko Eating Bananas (Binary Search Answer)**

**Level:** Medium · [Task, tests & files](exercises/problems/koko-eating-bananas-binary-search-answer.md)

Find minimum integer eating speed `k` to finish all piles within `h` hours. Implement `minEatingSpeed(piles, h)` and export `{ minEatingSpeed }`.

**Solution:**

```js
function minEatingSpeed(piles, h) {
  let l=1, r=Math.max(...piles); while(l<r){ const m=(l+r)>>1; let hrs=0; for(const p of piles) hrs+=Math.ceil(p/m); if(hrs<=h) r=m; else l=m+1; } return l;
}

module.exports = { minEatingSpeed };
```

[↑ Index](#question-index)

### C104

**Concurrent Async Pool Limit**

**Level:** Hard · [Task, tests & files](exercises/problems/concurrent-async-pool-limit.md)

Execute async task functions with at most `concurrency` running at once. Implement `promisePool(tasks, concurrency = 2)` and export `{ promisePool }`.

**Solution:**

```js
async function promisePool(tasks, concurrency=2) {
  if(!Number.isInteger(concurrency)||concurrency<1)throw new RangeError('Positive integer concurrency required');
  const results=new Array(tasks.length);let idx=0;
  async function worker(){while(idx<tasks.length){const cur=idx++;results[cur]=await tasks[cur]();}}
  await Promise.all(Array.from({length:Math.min(concurrency,tasks.length)},worker));
  return results;
}

module.exports = { promisePool };
```

[↑ Index](#question-index)

### C105

**Minimum Ship Capacity Within D Days**

**Level:** Medium · [Task, tests & files](exercises/problems/minimum-ship-capacity-within-d-days.md)

Binary search minimum weight capacity of ship to deliver weights in order within `days`. Implement `shipWithinDays(weights, days)` and export `{ shipWithinDays }`.

**Solution:**

```js
function shipWithinDays(weights, days) {
  let l=Math.max(...weights), r=weights.reduce((a,b)=>a+b,0); while(l<r){ const m=(l+r)>>1; let d=1, cur=0; for(const w of weights){ if(cur+w>m){ d++; cur=0; } cur+=w; } if(d<=days) r=m; else l=m+1; } return l;
}

module.exports = { shipWithinDays };
```

[↑ Index](#question-index)

### C106

**Sliding Window Maximum**

**Level:** Hard · [Task, tests & files](exercises/problems/sliding-window-maximum.md)

Return maximum value in every contiguous window of size `k` in O(n). Implement `maxSlidingWindow(nums, k)` and export `{ maxSlidingWindow }`.

**Solution:**

```js
function maxSlidingWindow(nums, k) {
  const dq=[], res=[]; for(let i=0;i<nums.length;i++){ while(dq.length&&dq[0]<=i-k) dq.shift(); while(dq.length&&nums[dq[dq.length-1]]<=nums[i]) dq.pop(); dq.push(i); if(i>=k-1) res.push(nums[dq[0]]); } return res;
}

module.exports = { maxSlidingWindow };
```

[↑ Index](#question-index)

### C107

**Sum All Numbers Recursively**

**Level:** Easy · [Task, tests & files](exercises/problems/sum-all-numbers-recursively.md)

Sum every number nested at any depth inside arrays/objects. Implement `sumNested(val)` and export `{ sumNested }`.

**Solution:**

```js
function sumNested(val) {
  if (typeof val === 'number') return val; if (!val || typeof val !== 'object') return 0; const items = Array.isArray(val) ? val : Object.values(val); return items.reduce((s, x) => s + sumNested(x), 0);
}

module.exports = { sumNested };
```

[↑ Index](#question-index)

### C108

**Largest Rectangle in Histogram**

**Level:** Hard · [Task, tests & files](exercises/problems/largest-rectangle-in-histogram.md)

Find maximum rectangular area under histogram bar heights. Implement `largestRectangleArea(heights)` and export `{ largestRectangleArea }`.

**Solution:**

```js
function largestRectangleArea(heights) {
  const st=[-1]; let max=0; for(let i=0;i<=heights.length;i++){ const h=i===heights.length?0:heights[i]; while(st.length>1&&heights[st[st.length-1]]>h){ const ht=heights[st.pop()]; max=Math.max(max, ht*(i-st[st.length-1]-1)); } st.push(i); } return max;
}

module.exports = { largestRectangleArea };
```

[↑ Index](#question-index)

### C109

**Insert and Merge New Interval**

**Level:** Medium · [Task, tests & files](exercises/problems/insert-and-merge-new-interval.md)

Insert `newInterval` into sorted non-overlapping `intervals` and merge. Implement `insertInterval(intervals, iv)` and export `{ insertInterval }`.

**Solution:**

```js
function insertInterval(intervals, iv) {
  const out=[]; let i=0, [s,e]=iv; while(i<intervals.length&&intervals[i][1]<s) out.push(intervals[i++]); while(i<intervals.length&&intervals[i][0]<=e){ s=Math.min(s,intervals[i][0]); e=Math.max(e,intervals[i][1]); i++; } out.push([s,e]); while(i<intervals.length) out.push(intervals[i++]); return out;
}

module.exports = { insertInterval };
```

[↑ Index](#question-index)

### C110

**Implement Practice implementation of myBind**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-practice-implementation-of-mybind.md)

Implement `myBind(fn, ctx, ...preset)` returning a context-bound function. Implement `myBind(fn, ctx, ...preset)` and export `{ myBind }`.

**Solution:**

```js
function myBind(fn, ctx, ...preset) {
  return (...later) => fn.apply(ctx, [...preset, ...later]);
}

module.exports = { myBind };
```

[↑ Index](#question-index)

### C111

**Minimum Intervals to Erase**

**Level:** Medium · [Task, tests & files](exercises/problems/minimum-intervals-to-erase.md)

Return minimum number of intervals to remove so rest do not overlap. Implement `eraseOverlap(intervals)` and export `{ eraseOverlap }`.

**Solution:**

```js
function eraseOverlap(intervals) {
  if(!intervals.length) return 0; const s=[...intervals].sort((a,b)=>a[1]-b[1]); let end=s[0][1], drop=0; for(let i=1;i<s.length;i++){ if(s[i][0]<end) drop++; else end=s[i][1]; } return drop;
}

module.exports = { eraseOverlap };
```

[↑ Index](#question-index)

### C112

**Can Attend All Meetings**

**Level:** Easy · [Task, tests & files](exercises/problems/can-attend-all-meetings.md)

Return true if no two `[start, end]` meeting intervals overlap. Implement `canAttendMeetings(intervals)` and export `{ canAttendMeetings }`.

**Solution:**

```js
function canAttendMeetings(intervals) {
  const s=[...intervals].sort((a,b)=>a[0]-b[0]); for(let i=1;i<s.length;i++) if(s[i][0]<s[i-1][1]) return false; return true;
}

module.exports = { canAttendMeetings };
```

[↑ Index](#question-index)

### C113

**Sort Objects By Property**

**Level:** Easy · [Task, tests & files](exercises/problems/sort-objects-by-property.md)

Return a new sorted copy of an object array by `key` ascending. Implement `sortBy(arr, key)` and export `{ sortBy }`.

**Solution:**

```js
function sortBy(arr, key) {
  return [...arr].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0));
}

module.exports = { sortBy };
```

[↑ Index](#question-index)

### C114

**Minimum Meeting Rooms Required**

**Level:** Medium · [Task, tests & files](exercises/problems/minimum-meeting-rooms-required.md)

Find minimum conference rooms required for overlapping meetings. Implement `minMeetingRooms(intervals)` and export `{ minMeetingRooms }`.

**Solution:**

```js
function minMeetingRooms(intervals) {
  const starts=intervals.map(x=>x[0]).sort((a,b)=>a-b), ends=intervals.map(x=>x[1]).sort((a,b)=>a-b); let rooms=0, e=0; for(const s of starts){ if(s<ends[e]) rooms++; else e++; } return rooms;
}

module.exports = { minMeetingRooms };
```

[↑ Index](#question-index)

### C115

**Capitalize First Letter of Each Word**

**Level:** Easy · [Task, tests & files](exercises/problems/capitalize-first-letter-of-each-word.md)

Implement `capitalizeWords(str)` and export `{ capitalizeWords }`.

**Solution:**

```js
function capitalizeWords(str) {
  return String(str).split(/\s+/).map(w => w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : '').join(' ').trim();
}

module.exports = { capitalizeWords };
```

[↑ Index](#question-index)

### C116

**Rotting Oranges Minimum Minutes**

**Level:** Medium · [Task, tests & files](exercises/problems/rotting-oranges-minimum-minutes.md)

Find minimum minutes for all fresh oranges (1) to rot (2), or -1. Implement `orangesRotting(grid)` and export `{ orangesRotting }`.

**Solution:**

```js
function orangesRotting(grid) {
  const g=grid.map(r=>[...r]), q=[]; let fresh=0, mins=0; for(let r=0;r<g.length;r++) for(let c=0;c<g[0].length;c++){ if(g[r][c]===2) q.push([r,c]); else if(g[r][c]===1) fresh++; } while(q.length&&fresh>0){ mins++; const sz=q.length; for(let k=0;k<sz;k++){ const [r,c]=q.shift(); for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nr=r+dr,nc=c+dc; if(nr>=0&&nc>=0&&nr<g.length&&nc<g[0].length&&g[nr][nc]===1){ g[nr][nc]=2; fresh--; q.push([nr,nc]); } } } } return fresh===0?mins:-1;
}

module.exports = { orangesRotting };
```

[↑ Index](#question-index)

### C117

**Truncate Text With Ellipsis**

**Level:** Easy · [Task, tests & files](exercises/problems/truncate-text-with-ellipsis.md)

Implement `truncate(str, maxLen)` and export `{ truncate }`.

**Solution:**

```js
function truncate(str, maxLen) {
  return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;
}

module.exports = { truncate };
```

[↑ Index](#question-index)

### C118

**Course Schedule Cycle Detection**

**Level:** Medium · [Task, tests & files](exercises/problems/course-schedule-cycle-detection.md)

Return true if all `numCourses` can be finished given `[course, prereq]` edges. Implement `canFinish(n, prereqs)` and export `{ canFinish }`.

**Solution:**

```js
function canFinish(n, prereqs) {
  const adj=Array.from({length:n},()=>[]), ind=new Array(n).fill(0); for(const [a,b] of prereqs){ adj[b].push(a); ind[a]++; } const q=[]; for(let i=0;i<n;i++) if(!ind[i]) q.push(i); let done=0; while(q.length){ const u=q.shift(); done++; for(const v of adj[u]) if(--ind[v]===0) q.push(v); } return done===n;
}

module.exports = { canFinish };
```

[↑ Index](#question-index)

### C119

**Count Vowels in String**

**Level:** Easy · [Task, tests & files](exercises/problems/count-vowels-in-string.md)

Implement `countVowels(str)` and export `{ countVowels }`.

**Solution:**

```js
function countVowels(str) {
  return (String(str).match(/[aeiou]/gi) || []).length;
}

module.exports = { countVowels };
```

[↑ Index](#question-index)

### C120

**Word Ladder Shortest Transformation**

**Level:** Hard · [Task, tests & files](exercises/problems/word-ladder-shortest-transformation.md)

Return shortest transformation length from `begin` to `end` changing 1 char per step. Implement `ladderLength(begin, end, wordList)` and export `{ ladderLength }`.

**Solution:**

```js
function ladderLength(begin, end, wordList) {
  const set=new Set(wordList); if(!set.has(end)) return 0; const q=[[begin,1]]; while(q.length){ const [w,steps]=q.shift(); if(w===end) return steps; for(let i=0;i<w.length;i++) for(let c=97;c<=122;c++){ const nw=w.slice(0,i)+String.fromCharCode(c)+w.slice(i+1); if(set.has(nw)){ set.delete(nw); q.push([nw, steps+1]); } } } return 0;
}

module.exports = { ladderLength };
```

[↑ Index](#question-index)

### C121

**Reverse Words in Sentence**

**Level:** Easy · [Task, tests & files](exercises/problems/reverse-words-in-sentence.md)

Implement `reverseWords(str)` and export `{ reverseWords }`.

**Solution:**

```js
function reverseWords(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).reverse().join(' ');
}

module.exports = { reverseWords };
```

[↑ Index](#question-index)

### C122

**Find Duplicate Number (O(1) Space)**

**Level:** Medium · [Task, tests & files](exercises/problems/find-duplicate-number-o-1-space.md)

Find repeated number in `n+1` integers in `[1..n]` without extra space. Implement `findDuplicate(nums)` and export `{ findDuplicate }`.

**Solution:**

```js
function findDuplicate(nums) {
  let s=nums[0], f=nums[0]; do{ s=nums[s]; f=nums[nums[f]]; }while(s!==f); s=nums[0]; while(s!==f){ s=nums[s]; f=nums[f]; } return s;
}

module.exports = { findDuplicate };
```

[↑ Index](#question-index)

### C123

**Find First Non-Repeating Character**

**Level:** Easy · [Task, tests & files](exercises/problems/find-first-non-repeating-character.md)

Implement `firstUniqueChar(str)` and export `{ firstUniqueChar }`.

**Solution:**

```js
function firstUniqueChar(str) {
  const m = new Map(); for (const c of str) m.set(c, (m.get(c)||0)+1); for (const c of str) if (m.get(c)===1) return c; return null;
}

module.exports = { firstUniqueChar };
```

[↑ Index](#question-index)

### C124

**Sort Colors (Dutch National Flag)**

**Level:** Medium · [Task, tests & files](exercises/problems/sort-colors-dutch-national-flag.md)

Sort array containing only `0`, `1`, and `2` in a single O(n) pass. Implement `sortColors(nums)` and export `{ sortColors }`.

**Solution:**

```js
function sortColors(nums) {
  let l=0,m=0,h=nums.length-1; while(m<=h){ if(nums[m]===0){ [nums[l],nums[m]]=[nums[m],nums[l]]; l++; m++; } else if(nums[m]===1) m++; else { [nums[m],nums[h]]=[nums[h],nums[m]]; h--; } } return nums;
}

module.exports = { sortColors };
```

[↑ Index](#question-index)

### C125

**Split String Into Equal Chunks**

**Level:** Easy · [Task, tests & files](exercises/problems/split-string-into-equal-chunks.md)

Implement `chunkString(str, size)` and export `{ chunkString }`.

**Solution:**

```js
function chunkString(str, size) {
  const out = []; for (let i=0;i<str.length;i+=size) out.push(str.slice(i,i+size)); return out;
}

module.exports = { chunkString };
```

[↑ Index](#question-index)

### C126

**Next Lexicographical Permutation**

**Level:** Medium · [Task, tests & files](exercises/problems/next-lexicographical-permutation.md)

Rearrange `nums` into the next lexicographically greater permutation in-place. Implement `nextPermutation(nums)` and export `{ nextPermutation }`.

**Solution:**

```js
function nextPermutation(nums) {
  let i=nums.length-2; while(i>=0&&nums[i]>=nums[i+1]) i--; if(i>=0){ let j=nums.length-1; while(nums[j]<=nums[i]) j--; [nums[i],nums[j]]=[nums[j],nums[i]]; } let l=i+1, r=nums.length-1; while(l<r){ [nums[l],nums[r]]=[nums[r],nums[l]]; l++; r--; } return nums;
}

module.exports = { nextPermutation };
```

[↑ Index](#question-index)

### C127

**Safe JSON Validator**

**Level:** Easy · [Task, tests & files](exercises/problems/safe-json-validator.md)

Implement `isValidJson(str)` and export `{ isValidJson }`.

**Solution:**

```js
function isValidJson(str) {
  try { JSON.parse(str); return true; } catch { return false; }
}

module.exports = { isValidJson };
```

[↑ Index](#question-index)

### C128

**First Missing Positive Integer**

**Level:** Hard · [Task, tests & files](exercises/problems/first-missing-positive-integer.md)

Find smallest missing positive integer in O(n) time & O(1) space. Implement `firstMissingPositive(nums)` and export `{ firstMissingPositive }`.

**Solution:**

```js
function firstMissingPositive(nums) {
  const n=nums.length; for(let i=0;i<n;i++) while(nums[i]>0&&nums[i]<=n&&nums[nums[i]-1]!==nums[i]){ const j=nums[i]-1; [nums[i],nums[j]]=[nums[j],nums[i]]; } for(let i=0;i<n;i++) if(nums[i]!==i+1) return i+1; return n+1;
}

module.exports = { firstMissingPositive };
```

[↑ Index](#question-index)

### C129

**Extract All Numbers From String**

**Level:** Easy · [Task, tests & files](exercises/problems/extract-all-numbers-from-string.md)

Implement `extractNumbers(str)` and export `{ extractNumbers }`.

**Solution:**

```js
function extractNumbers(str) {
  return (String(str).match(/-?\d+/g) || []).map(Number);
}

module.exports = { extractNumbers };
```

[↑ Index](#question-index)

### C130

**Minimum Window Substring**

**Level:** Hard · [Task, tests & files](exercises/problems/minimum-window-substring.md)

Find smallest substring of `s` containing all characters of `t`. Implement `minWindow(s, t)` and export `{ minWindow }`.

**Solution:**

```js
function minWindow(s, t) {
  if(!t||s.length<t.length) return ''; const need=new Map(); for(const c of t) need.set(c,(need.get(c)||0)+1); let missing=t.length, l=0, best=[0,Infinity]; for(let r=0;r<s.length;r++){ if(need.has(s[r])){ if(need.get(s[r])>0) missing--; need.set(s[r], need.get(s[r])-1); } while(missing===0){ if(r-l+1<best[1]) best=[l, r-l+1]; if(need.has(s[l])){ need.set(s[l], need.get(s[l])+1); if(need.get(s[l])>0) missing++; } l++; } } return best[1]===Infinity ? '' : s.slice(best[0], best[0]+best[1]);
}

module.exports = { minWindow };
```

[↑ Index](#question-index)

### C131

**Convert Title to URL Slug**

**Level:** Easy · [Task, tests & files](exercises/problems/convert-title-to-url-slug.md)

Implement `slugify(str)` and export `{ slugify }`.

**Solution:**

```js
function slugify(str) {
  return String(str).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

module.exports = { slugify };
```

[↑ Index](#question-index)

### C132

**Longest Repeating Character Replacement**

**Level:** Medium · [Task, tests & files](exercises/problems/longest-repeating-character-replacement.md)

Longest substring after replacing at most `k` characters to make all equal. Implement `characterReplacement(s, k)` and export `{ characterReplacement }`.

**Solution:**

```js
function characterReplacement(s, k) {
  const cnt=new Array(26).fill(0); let l=0, maxC=0, best=0; for(let r=0;r<s.length;r++){ const idx=s.charCodeAt(r)-65; maxC=Math.max(maxC, ++cnt[idx]); while(r-l+1-maxC>k) cnt[s.charCodeAt(l++)-65]--; best=Math.max(best, r-l+1); } return best;
}

module.exports = { characterReplacement };
```

[↑ Index](#question-index)

### C133

**Union of Multiple Arrays**

**Level:** Easy · [Task, tests & files](exercises/problems/union-of-multiple-arrays.md)

Implement `union(...arrays)` and export `{ union }`.

**Solution:**

```js
function union(...arrays) {
  return Array.from(new Set(arrays.flat()));
}

module.exports = { union };
```

[↑ Index](#question-index)

### C134

**Decode Ways String Counter**

**Level:** Medium · [Task, tests & files](exercises/problems/decode-ways-string-counter.md)

Count ways to decode numeric string where `'1'->A .. '26'->Z`. Implement `numDecodings(s)` and export `{ numDecodings }`.

**Solution:**

```js
function numDecodings(s) {
  if(!s||s[0]==='0') return 0; let p2=1, p1=1; for(let i=1;i<s.length;i++){ let cur=0; if(s[i]!=='0') cur+=p1; const two=Number(s.slice(i-1,i+1)); if(two>=10&&two<=26) cur+=p2; p2=p1; p1=cur; } return p1;
}

module.exports = { numDecodings };
```

[↑ Index](#question-index)

### C135

**Remove Specified Values From Array**

**Level:** Easy · [Task, tests & files](exercises/problems/remove-specified-values-from-array.md)

Implement `without(arr, ...drop)` and export `{ without }`.

**Solution:**

```js
function without(arr, ...drop) {
  const s = new Set(drop); return arr.filter(x => !s.has(x));
}

module.exports = { without };
```

[↑ Index](#question-index)

### C136

**Partition Equal Subset Sum**

**Level:** Medium · [Task, tests & files](exercises/problems/partition-equal-subset-sum.md)

Return true if array can be partitioned into two subsets with equal sum. Implement `canPartition(nums)` and export `{ canPartition }`.

**Solution:**

```js
function canPartition(nums) {
  const sum=nums.reduce((a,b)=>a+b,0); if(sum%2) return false; const t=sum/2, dp=new Set([0]); for(const n of nums) for(const v of [...dp]) if(v+n<=t) dp.add(v+n); return dp.has(t);
}

module.exports = { canPartition };
```

[↑ Index](#question-index)

### C137

**Take Last N Elements Safely**

**Level:** Easy · [Task, tests & files](exercises/problems/take-last-n-elements-safely.md)

Implement `takeRight(arr, n = 1)` and export `{ takeRight }`.

**Solution:**

```js
function takeRight(arr, n = 1) {
  if (n <= 0) return []; return arr.slice(-n);
}

module.exports = { takeRight };
```

[↑ Index](#question-index)

### C138

**Median of Two Sorted Arrays**

**Level:** Hard · [Task, tests & files](exercises/problems/median-of-two-sorted-arrays.md)

Find median of two sorted arrays cleanly. Implement `findMedianSortedArrays(a, b)` and export `{ findMedianSortedArrays }`.

**Solution:**

```js
function findMedianSortedArrays(a, b) {
  if(a.length>b.length) [a,b]=[b,a]; const m=a.length,n=b.length; let l=0,r=m; while(l<=r){ const i=(l+r)>>1, j=Math.floor((m+n+1)/2)-i; const aL=i===0?-Infinity:a[i-1], aR=i===m?Infinity:a[i]; const bL=j===0?-Infinity:b[j-1], bR=j===n?Infinity:b[j]; if(aL<=bR&&bL<=aR) return (m+n)%2 ? Math.max(aL,bL) : (Math.max(aL,bL)+Math.min(aR,bR))/2; if(aL>bR) r=i-1; else l=i+1; } return 0;
}

module.exports = { findMedianSortedArrays };
```

[↑ Index](#question-index)

### C139

**Drop First N Elements**

**Level:** Easy · [Task, tests & files](exercises/problems/drop-first-n-elements.md)

Implement `drop(arr, n = 1)` and export `{ drop }`.

**Solution:**

```js
function drop(arr, n = 1) {
  return arr.slice(Math.max(0, n));
}

module.exports = { drop };
```

[↑ Index](#question-index)

### C140

**Search Sorted 2D Matrix**

**Level:** Medium · [Task, tests & files](exercises/problems/search-sorted-2d-matrix.md)

Search `target` in row-sorted matrix where next row exceeds previous row. Implement `searchMatrix(m, target)` and export `{ searchMatrix }`.

**Solution:**

```js
function searchMatrix(m, target) {
  if(!m.length) return false; const rows=m.length, cols=m[0].length; let l=0,r=rows*cols-1; while(l<=r){ const mid=(l+r)>>1, val=m[Math.floor(mid/cols)][mid%cols]; if(val===target) return true; if(val<target) l=mid+1; else r=mid-1; } return false;
}

module.exports = { searchMatrix };
```

[↑ Index](#question-index)

### C141

**Flatten Array Exactly One Level**

**Level:** Easy · [Task, tests & files](exercises/problems/flatten-array-exactly-one-level.md)

Implement `flattenOnce(arr)` and export `{ flattenOnce }`.

**Solution:**

```js
function flattenOnce(arr) {
  const out = []; for (const x of arr) if (Array.isArray(x)) out.push(...x); else out.push(x); return out;
}

module.exports = { flattenOnce };
```

[↑ Index](#question-index)

### C142

**Kth Smallest Element in Sorted Matrix**

**Level:** Medium · [Task, tests & files](exercises/problems/kth-smallest-element-in-sorted-matrix.md)

Find the `k`th smallest element in row/col sorted matrix. Implement `kthSmallestMatrix(mat, k)` and export `{ kthSmallestMatrix }`.

**Solution:**

```js
function kthSmallestMatrix(mat, k) {
  return mat.flat().sort((a,b)=>a-b)[k-1];
}

module.exports = { kthSmallestMatrix };
```

[↑ Index](#question-index)

### C143

**Compute Numeric Average**

**Level:** Easy · [Task, tests & files](exercises/problems/compute-numeric-average.md)

Implement `average(arr)` and export `{ average }`.

**Solution:**

```js
function average(arr) {
  if (!arr.length) return 0; return arr.reduce((a,b)=>a+b, 0) / arr.length;
}

module.exports = { average };
```

[↑ Index](#question-index)

### C144

**Maximum Depth of Binary Tree**

**Level:** Easy · [Task, tests & files](exercises/problems/maximum-depth-of-binary-tree.md)

Compute depth of tree node objects `{ val, left, right }`. Implement `maxDepth(root)` and export `{ maxDepth }`.

**Solution:**

```js
function maxDepth(root) {
  if(!root) return 0; return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

module.exports = { maxDepth };
```

[↑ Index](#question-index)

### C145

**Find Array Median**

**Level:** Easy · [Task, tests & files](exercises/problems/find-array-median.md)

Implement `median(arr)` and export `{ median }`.

**Solution:**

```js
function median(arr) {
  if (!arr.length) return null; const s = [...arr].sort((a,b)=>a-b); const m = Math.floor(s.length/2); return s.length%2 ? s[m] : (s[m-1]+s[m])/2;
}

module.exports = { median };
```

[↑ Index](#question-index)

### C146

**Invert Binary Tree**

**Level:** Easy · [Task, tests & files](exercises/problems/invert-binary-tree.md)

Mirror a binary tree `{ val, left, right }` recursively. Implement `invertTree(root)` and export `{ invertTree }`.

**Solution:**

```js
function invertTree(root) {
  if(!root) return null; return { val: root.val, left: invertTree(root.right), right: invertTree(root.left) };
}

module.exports = { invertTree };
```

[↑ Index](#question-index)

### C147

**Create Numeric Range Array**

**Level:** Easy · [Task, tests & files](exercises/problems/create-numeric-range-array.md)

Implement `range(start, end, step = 1)` and export `{ range }`.

**Solution:**

```js
function range(start, end, step = 1) {
  const out = []; if (step === 0) return out; if (step > 0) for (let i=start;i<end;i+=step) out.push(i); else for (let i=start;i>end;i+=step) out.push(i); return out;
}

module.exports = { range };
```

[↑ Index](#question-index)

### C148

**Binary Tree Level Order Traversal (BFS)**

**Level:** Medium · [Task, tests & files](exercises/problems/binary-tree-level-order-traversal-bfs.md)

Return level-by-level values array from tree `{ val, left, right }`. Implement `levelOrder(root)` and export `{ levelOrder }`.

**Solution:**

```js
function levelOrder(root) {
  if(!root) return []; const q=[root], out=[]; while(q.length){ const sz=q.length, lvl=[]; for(let i=0;i<sz;i++){ const n=q.shift(); lvl.push(n.val); if(n.left) q.push(n.left); if(n.right) q.push(n.right); } out.push(lvl); } return out;
}

module.exports = { levelOrder };
```

[↑ Index](#question-index)

### C149

**Sum Array Objects By Key**

**Level:** Easy · [Task, tests & files](exercises/problems/sum-array-objects-by-key.md)

Implement `sumBy(arr, key)` and export `{ sumBy }`.

**Solution:**

```js
function sumBy(arr, key) {
  return arr.reduce((s, item) => s + (typeof key === 'function' ? key(item) : item[key] || 0), 0);
}

module.exports = { sumBy };
```

[↑ Index](#question-index)

### C150

**Validate Binary Search Tree**

**Level:** Medium · [Task, tests & files](exercises/problems/validate-binary-search-tree.md)

Check whether binary tree `{ val, left, right }` satisfies BST ordering. Implement `isValidBST(root, min=-Infinity, max=Infinity)` and export `{ isValidBST }`.

**Solution:**

```js
function isValidBST(root, min=-Infinity, max=Infinity) {
  if(!root) return true; if(root.val<=min||root.val>=max) return false; return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}

module.exports = { isValidBST };
```

[↑ Index](#question-index)

### C151

**Lowest Common Ancestor of BST**

**Level:** Medium · [Task, tests & files](exercises/problems/lowest-common-ancestor-of-bst.md)

Find lowest common ancestor value of nodes `p` and `q` in BST. Implement `lowestCommonAncestorBST(root, p, q)` and export `{ lowestCommonAncestorBST }`.

**Solution:**

```js
function lowestCommonAncestorBST(root, p, q) {
  let cur=root; while(cur){ if(p<cur.val&&q<cur.val) cur=cur.left; else if(p>cur.val&&q>cur.val) cur=cur.right; else return cur.val; } return null;
}

module.exports = { lowestCommonAncestorBST };
```

[↑ Index](#question-index)

### C152

**Diameter of Binary Tree**

**Level:** Easy · [Task, tests & files](exercises/problems/diameter-of-binary-tree.md)

Return edge length of longest path between any two tree nodes. Implement `diameterOfTree(root)` and export `{ diameterOfTree }`.

**Solution:**

```js
function diameterOfTree(root) {
  let best=0; function h(n){ if(!n) return 0; const l=h(n.left), r=h(n.right); best=Math.max(best, l+r); return 1+Math.max(l,r); } h(root); return best;
}

module.exports = { diameterOfTree };
```

[↑ Index](#question-index)

### C153

**Index Object Array By Key**

**Level:** Easy · [Task, tests & files](exercises/problems/index-object-array-by-key.md)

Implement `keyBy(arr, key)` and export `{ keyBy }`.

**Solution:**

```js
function keyBy(arr, key) {
  const out = Object.create(null);
  for (const item of arr) out[typeof key === 'function' ? key(item) : item[key]] = item;
  return out;
}

module.exports = { keyBy };
```

[↑ Index](#question-index)

### C154

**Same Binary Tree Check**

**Level:** Easy · [Task, tests & files](exercises/problems/same-binary-tree-check.md)

Return true if two binary trees have identical structure and values. Implement `isSameTree(a, b)` and export `{ isSameTree }`.

**Solution:**

```js
function isSameTree(a, b) {
  if(!a&&!b) return true; if(!a||!b||a.val!==b.val) return false; return isSameTree(a.left,b.left) && isSameTree(a.right,b.right);
}

module.exports = { isSameTree };
```

[↑ Index](#question-index)

### C155

**Convert Key-Value Pairs to Object**

**Level:** Easy · [Task, tests & files](exercises/problems/convert-key-value-pairs-to-object.md)

Implement `fromPairs(pairs)` and export `{ fromPairs }`.

**Solution:**

```js
function fromPairs(pairs) {
  const out = {}; for (const [k, v] of pairs) out[k] = v; return out;
}

module.exports = { fromPairs };
```

[↑ Index](#question-index)

### C156

**Reverse Linked List Nodes**

**Level:** Easy · [Task, tests & files](exercises/problems/reverse-linked-list-nodes.md)

Reverse a singly linked list `{ val, next }` iteratively. Implement `reverseList(head)` and export `{ reverseList }`.

**Solution:**

```js
function reverseList(head) {
  let prev=null, cur=head; while(cur){ const next=cur.next; cur.next=prev; prev=cur; cur=next; } return prev;
}

module.exports = { reverseList };
```

[↑ Index](#question-index)

### C157

**Check Whether Value Is Empty**

**Level:** Easy · [Task, tests & files](exercises/problems/check-whether-value-is-empty.md)

Implement `isEmpty(val)` and export `{ isEmpty }`.

**Solution:**

```js
function isEmpty(val) {
  if (val == null) return true; if (Array.isArray(val) || typeof val === 'string') return val.length === 0; if (val instanceof Map || val instanceof Set) return val.size === 0; if (typeof val === 'object') return Object.keys(val).length === 0; return false;
}

module.exports = { isEmpty };
```

[↑ Index](#question-index)

### C158

**Merge Two Sorted Linked Lists**

**Level:** Easy · [Task, tests & files](exercises/problems/merge-two-sorted-linked-lists.md)

Merge two sorted singly linked lists `{ val, next }` into one sorted list. Implement `mergeTwoLists(l1, l2)` and export `{ mergeTwoLists }`.

**Solution:**

```js
function mergeTwoLists(l1, l2) {
  const dummy={val:0,next:null}; let tail=dummy; while(l1&&l2){ if(l1.val<=l2.val){tail.next=l1; l1=l1.next;} else {tail.next=l2; l2=l2.next;} tail=tail.next; } tail.next=l1||l2; return dummy.next;
}

module.exports = { mergeTwoLists };
```

[↑ Index](#question-index)

### C159

**Strip Null and Undefined From Object**

**Level:** Easy · [Task, tests & files](exercises/problems/strip-null-and-undefined-from-object.md)

Implement `cleanObject(obj)` and export `{ cleanObject }`.

**Solution:**

```js
function cleanObject(obj) {
  const out = {}; for (const [k, v] of Object.entries(obj)) if (v !== null && v !== undefined) out[k] = v; return out;
}

module.exports = { cleanObject };
```

[↑ Index](#question-index)

### C160

**Find Middle of Linked List**

**Level:** Easy · [Task, tests & files](exercises/problems/find-middle-of-linked-list.md)

Return middle node value using slow/fast pointers (second middle if even). Implement `middleNodeVal(head)` and export `{ middleNodeVal }`.

**Solution:**

```js
function middleNodeVal(head) {
  let s=head, f=head; while(f&&f.next){ s=s.next; f=f.next.next; } return s?s.val:null;
}

module.exports = { middleNodeVal };
```

[↑ Index](#question-index)

### C161

**Recursively Freeze Object Tree**

**Level:** Medium · [Task, tests & files](exercises/problems/recursively-freeze-object-tree.md)

Implement `deepFreeze(obj)` and export `{ deepFreeze }`.

**Solution:**

```js
function deepFreeze(obj) {
  if (obj && typeof obj === 'object') { Object.freeze(obj); for (const v of Object.values(obj)) deepFreeze(v); } return obj;
}

module.exports = { deepFreeze };
```

[↑ Index](#question-index)

### C162

**Count Palindromic Substrings**

**Level:** Medium · [Task, tests & files](exercises/problems/count-palindromic-substrings.md)

Count how many substrings of `s` are palindromes. Implement `countSubstrings(s)` and export `{ countSubstrings }`.

**Solution:**

```js
function countSubstrings(s) {
  let cnt=0; const exp=(l,r)=>{ while(l>=0&&r<s.length&&s[l]===s[r]){cnt++;l--;r++;} }; for(let i=0;i<s.length;i++){exp(i,i);exp(i,i+1);} return cnt;
}

module.exports = { countSubstrings };
```

[↑ Index](#question-index)

### C163

**Merge Two Sorted Arrays**

**Level:** Easy · [Task, tests & files](exercises/problems/merge-two-sorted-arrays.md)

Implement `mergeSorted(a, b)` and export `{ mergeSorted }`.

**Solution:**

```js
function mergeSorted(a, b) {
  const out = []; let i=0, j=0; while(i<a.length && j<b.length) out.push(a[i]<=b[j] ? a[i++] : b[j++]); while(i<a.length) out.push(a[i++]); while(j<b.length) out.push(b[j++]); return out;
}

module.exports = { mergeSorted };
```

[↑ Index](#question-index)

### C164

**Counting Bits (0..N Popcount)**

**Level:** Easy · [Task, tests & files](exercises/problems/counting-bits-0-n-popcount.md)

Return array of number of `1` bits for every `i` from `0` to `n`. Implement `countBits(n)` and export `{ countBits }`.

**Solution:**

```js
function countBits(n) {
  const dp=new Array(n+1).fill(0); for(let i=1;i<=n;i++) dp[i]=dp[i>>1]+(i&1); return dp;
}

module.exports = { countBits };
```

[↑ Index](#question-index)

### C165

**Binary Search Index Finder**

**Level:** Easy · [Task, tests & files](exercises/problems/binary-search-index-finder.md)

Implement `binarySearch(arr, target)` and export `{ binarySearch }`.

**Solution:**

```js
function binarySearch(arr, target) {
  let l=0, r=arr.length-1; while(l<=r){ const m=(l+r)>>1; if(arr[m]===target) return m; if(arr[m]<target) l=m+1; else r=m-1; } return -1;
}

module.exports = { binarySearch };
```

[↑ Index](#question-index)

### C166

**Iterative Factorial Calculator**

**Level:** Easy · [Task, tests & files](exercises/problems/iterative-factorial-calculator.md)

Implement `factorial(n)` and export `{ factorial }`.

**Solution:**

```js
function factorial(n) {
  let res = 1; for (let i=2; i<=n; i++) res *= i; return res;
}

module.exports = { factorial };
```

[↑ Index](#question-index)

### C167

**Happy Number Cycle Detection**

**Level:** Easy · [Task, tests & files](exercises/problems/happy-number-cycle-detection.md)

Return true if repeatedly summing squared digits eventually reaches `1`. Implement `isHappy(n)` and export `{ isHappy }`.

**Solution:**

```js
function isHappy(n) {
  const seen=new Set(); while(n!==1&&!seen.has(n)){ seen.add(n); let s=0; while(n>0){ const d=n%10; s+=d*d; n=Math.floor(n/10); } n=s; } return n===1;
}

module.exports = { isHappy };
```

[↑ Index](#question-index)

### C168

**Prime Number Checker**

**Level:** Easy · [Task, tests & files](exercises/problems/prime-number-checker.md)

Implement `isPrime(n)` and export `{ isPrime }`.

**Solution:**

```js
function isPrime(n) {
  if (n < 2) return false; for (let i=2; i*i<=n; i++) if (n%i===0) return false; return true;
}

module.exports = { isPrime };
```

[↑ Index](#question-index)

### C169

**Plus One to Big Integer Array**

**Level:** Easy · [Task, tests & files](exercises/problems/plus-one-to-big-integer-array.md)

Increment integer represented as array of decimal digits by 1. Implement `plusOne(digits)` and export `{ plusOne }`.

**Solution:**

```js
function plusOne(digits) {
  const d=[...digits]; for(let i=d.length-1;i>=0;i--){ if(d[i]<9){d[i]++; return d;} d[i]=0; } d.unshift(1); return d;
}

module.exports = { plusOne };
```

[↑ Index](#question-index)

### C170

**Greatest Common Divisor (GCD)**

**Level:** Easy · [Task, tests & files](exercises/problems/greatest-common-divisor-gcd.md)

Implement `gcd(a, b)` and export `{ gcd }`.

**Solution:**

```js
function gcd(a, b) {
  a=Math.abs(a); b=Math.abs(b); while(b){ [a,b]=[b,a%b]; } return a;
}

module.exports = { gcd };
```

[↑ Index](#question-index)

### C171

**Check Power of Two (O(1))**

**Level:** Easy · [Task, tests & files](exercises/problems/check-power-of-two-o-1.md)

Return true if `n` is a positive power of 2 using bit operations. Implement `isPowerOfTwo(n)` and export `{ isPowerOfTwo }`.

**Solution:**

```js
function isPowerOfTwo(n) {
  if (!Number.isSafeInteger(n) || n<=0) return false;
  const x=BigInt(n);
  return (x & (x-1n))===0n;
}

module.exports = { isPowerOfTwo };
```

[↑ Index](#question-index)

### C172

**Least Common Multiple (LCM)**

**Level:** Easy · [Task, tests & files](exercises/problems/least-common-multiple-lcm.md)

Implement `lcm(a, b)` and export `{ lcm }`.

**Solution:**

```js
function lcm(a, b) {
  if (!a || !b) return 0; let x=Math.abs(a), y=Math.abs(b); while(y){ [x,y]=[y,x%y]; } return Math.abs(a*b)/x;
}

module.exports = { lcm };
```

[↑ Index](#question-index)

### C173

**Generate N×N Spiral Matrix**

**Level:** Medium · [Task, tests & files](exercises/problems/generate-n-n-spiral-matrix.md)

Fill an n×n matrix with integers `1..n^2` in clockwise spiral order. Implement `generateSpiral(n)` and export `{ generateSpiral }`.

**Solution:**

```js
function generateSpiral(n) {
  const m=Array.from({length:n},()=>new Array(n).fill(0)); let top=0,bot=n-1,left=0,right=n-1,v=1; while(top<=bot&&left<=right){ for(let c=left;c<=right;c++) m[top][c]=v++; top++; for(let r=top;r<=bot;r++) m[r][right]=v++; right--; for(let c=right;c>=left;c--) m[bot][c]=v++; bot--; for(let r=bot;r>=top;r--) m[r][left]=v++; left++; } return m;
}

module.exports = { generateSpiral };
```

[↑ Index](#question-index)

### C174

**Temperature Scale Converter**

**Level:** Easy · [Task, tests & files](exercises/problems/temperature-scale-converter.md)

Implement `cToF(c)` and export `{ cToF }`.

**Solution:**

```js
function cToF(c) {
  return Number(((c * 9/5) + 32).toFixed(2));
}

module.exports = { cToF };
```

[↑ Index](#question-index)

### C175

**Longest Common Subsequence (LCS)**

**Level:** Medium · [Task, tests & files](exercises/problems/longest-common-subsequence-lcs.md)

Return length of longest common subsequence between strings `a` and `b`. Implement `lcs(a, b)` and export `{ lcs }`.

**Solution:**

```js
function lcs(a, b) {
  const m=a.length,n=b.length; let dp=new Array(n+1).fill(0); for(let i=1;i<=m;i++){ const ndp=new Array(n+1).fill(0); for(let j=1;j<=n;j++) ndp[j]=a[i-1]===b[j-1]?dp[j-1]+1:Math.max(dp[j],ndp[j-1]); dp=ndp; } return dp[n];
}

module.exports = { lcs };
```

[↑ Index](#question-index)

### C176

**Run-Length String Encoding**

**Level:** Medium · [Task, tests & files](exercises/problems/run-length-string-encoding.md)

Implement `rleEncode(str)` and export `{ rleEncode }`.

**Solution:**

```js
function rleEncode(str) {
  if (!str) return ''; let out='', count=1; for (let i=1;i<=str.length;i++) { if (str[i]===str[i-1]) count++; else { out += str[i-1]+count; count=1; } } return out;
}

module.exports = { rleEncode };
```

[↑ Index](#question-index)

### C177

**Gas Station Circular Tour**

**Level:** Medium · [Task, tests & files](exercises/problems/gas-station-circular-tour.md)

Find starting gas station index to complete circular route, or `-1`. Implement `canCompleteCircuit(gas, cost)` and export `{ canCompleteCircuit }`.

**Solution:**

```js
function canCompleteCircuit(gas, cost) {
  let tot=0, cur=0, start=0; for(let i=0;i<gas.length;i++){ const diff=gas[i]-cost[i]; tot+=diff; cur+=diff; if(cur<0){start=i+1; cur=0;} } return tot>=0 ? start : -1;
}

module.exports = { canCompleteCircuit };
```

[↑ Index](#question-index)

### C178

**Run-Length String Decoding**

**Level:** Medium · [Task, tests & files](exercises/problems/run-length-string-decoding.md)

Implement `rleDecode(str)` and export `{ rleDecode }`.

**Solution:**

```js
function rleDecode(str) {
  return String(str).replace(/([a-zA-Z])(\d+)/g, (_, c, n) => c.repeat(Number(n)));
}

module.exports = { rleDecode };
```

[↑ Index](#question-index)

### C179

**Minimum Jumps to Reach End**

**Level:** Medium · [Task, tests & files](exercises/problems/minimum-jumps-to-reach-end.md)

Return minimum number of jumps to reach last index. Implement `minJumps(nums)` and export `{ minJumps }`.

**Solution:**

```js
function minJumps(nums) {
  if(nums.length<2)return 0;
  let jumps=0,end=0,far=0;
  for(let i=0;i<nums.length-1;i++){
    if(i>far)return -1;
    far=Math.max(far,i+nums[i]);
    if(i===end){if(far===end)return -1;jumps++;end=far;if(end>=nums.length-1)return jumps;}
  }
  return -1;
}

module.exports = { minJumps };
```

[↑ Index](#question-index)

### C180

**Find Pivot Equilibrium Index**

**Level:** Easy · [Task, tests & files](exercises/problems/find-pivot-equilibrium-index.md)

Return leftmost index where left sum equals right sum, else `-1`. Implement `pivotIndex(nums)` and export `{ pivotIndex }`.

**Solution:**

```js
function pivotIndex(nums) {
  const tot=nums.reduce((a,b)=>a+b,0); let left=0; for(let i=0;i<nums.length;i++){ if(left===tot-left-nums[i]) return i; left+=nums[i]; } return -1;
}

module.exports = { pivotIndex };
```

[↑ Index](#question-index)

### C181

**Practice implementation of Array flatMap**

**Level:** Easy · [Task, tests & files](exercises/problems/practice-implementation-of-array-flatmap.md)

Implement `myFlatMap(arr, fn)` and export `{ myFlatMap }`.

**Solution:**

```js
function myFlatMap(arr, fn) {
  const out = []; for (let i=0;i<arr.length;i++) { const r = fn(arr[i], i, arr); if (Array.isArray(r)) out.push(...r); else out.push(r); } return out;
}

module.exports = { myFlatMap };
```

[↑ Index](#question-index)

### C182

**Maximum Average Subarray of Length K**

**Level:** Easy · [Task, tests & files](exercises/problems/maximum-average-subarray-of-length-k.md)

Find contiguous subarray of length `k` having maximum average value. Implement `findMaxAverage(nums, k)` and export `{ findMaxAverage }`.

**Solution:**

```js
function findMaxAverage(nums, k) {
  let sum=0; for(let i=0;i<k;i++) sum+=nums[i]; let best=sum; for(let i=k;i<nums.length;i++){ sum+=nums[i]-nums[i-k]; best=Math.max(best, sum); } return best/k;
}

module.exports = { findMaxAverage };
```

[↑ Index](#question-index)

### C183

**Practice implementation of Array Every**

**Level:** Easy · [Task, tests & files](exercises/problems/practice-implementation-of-array-every.md)

Implement `myEvery(arr, pred)` and export `{ myEvery }`.

**Solution:**

```js
function myEvery(arr, pred) {
  const length=arr.length;
  if(typeof pred!=='function') throw new TypeError('Callback required');
  for(let i=0;i<length;i++) if(i in arr && !pred(arr[i],i,arr)) return false;
  return true;
}

module.exports = { myEvery };
```

[↑ Index](#question-index)

### C184

**Practice implementation of Array Some**

**Level:** Easy · [Task, tests & files](exercises/problems/practice-implementation-of-array-some.md)

Implement `mySome(arr, pred)` and export `{ mySome }`.

**Solution:**

```js
function mySome(arr, pred) {
  const length=arr.length;
  if(typeof pred!=='function') throw new TypeError('Callback required');
  for(let i=0;i<length;i++) if(i in arr && pred(arr[i],i,arr)) return true;
  return false;
}

module.exports = { mySome };
```

[↑ Index](#question-index)

### C185

**Asteroid Collision Simulation**

**Level:** Medium · [Task, tests & files](exercises/problems/asteroid-collision-simulation.md)

Simulate positive (right) and negative (left) asteroids colliding by magnitude. Implement `asteroidCollision(asts)` and export `{ asteroidCollision }`.

**Solution:**

```js
function asteroidCollision(asts) {
  const st=[]; for(const a of asts){ let alive=true; while(alive && a<0 && st.length && st[st.length-1]>0){ if(st[st.length-1]<-a) st.pop(); else if(st[st.length-1]===-a){ st.pop(); alive=false; } else alive=false; } if(alive) st.push(a); } return st;
}

module.exports = { asteroidCollision };
```

[↑ Index](#question-index)

### C186

**Practice implementation of Array findIndex**

**Level:** Easy · [Task, tests & files](exercises/problems/practice-implementation-of-array-findindex.md)

Implement `myFindIndex(arr, pred)` and export `{ myFindIndex }`.

**Solution:**

```js
function myFindIndex(arr, pred) {
  for (let i=0;i<arr.length;i++) if (pred(arr[i], i, arr)) return i; return -1;
}

module.exports = { myFindIndex };
```

[↑ Index](#question-index)

### C187

**Next Greater Element in Subset**

**Level:** Easy · [Task, tests & files](exercises/problems/next-greater-element-in-subset.md)

For each element in `sub`, find its next greater element in `nums`, else `-1`. Implement `nextGreaterElement(sub, nums)` and export `{ nextGreaterElement }`.

**Solution:**

```js
function nextGreaterElement(sub, nums) {
  const map=new Map(), st=[]; for(const n of nums){ while(st.length&&st[st.length-1]<n) map.set(st.pop(), n); st.push(n); } return sub.map(x=>map.get(x)??-1);
}

module.exports = { nextGreaterElement };
```

[↑ Index](#question-index)

### C188

**Practice implementation of Object.entries**

**Level:** Easy · [Task, tests & files](exercises/problems/practice-implementation-of-object-entries.md)

Implement `myEntries(obj)` and export `{ myEntries }`.

**Solution:**

```js
function myEntries(obj) {
  const out = []; for (const k of Object.keys(obj)) out.push([k, obj[k]]); return out;
}

module.exports = { myEntries };
```

[↑ Index](#question-index)

### C189

**Decode `3[a2[c]]` Nested String**

**Level:** Medium · [Task, tests & files](exercises/problems/decode-3-a2-c-nested-string.md)

Decode nested `k[encoded_string]` format strings. Implement `decodeString(s)` and export `{ decodeString }`.

**Solution:**

```js
function decodeString(s) {
  const st=[]; let cur='', k=0; for(const c of s){ if(c>='0'&&c<='9') k=k*10+Number(c); else if(c==='['){ st.push([cur,k]); cur=''; k=0; } else if(c===']'){ const [prev,n]=st.pop(); cur=prev+cur.repeat(n); } else cur+=c; } return cur;
}

module.exports = { decodeString };
```

[↑ Index](#question-index)

### C190

**Practice implementation of Object.fromEntries**

**Level:** Easy · [Task, tests & files](exercises/problems/practice-implementation-of-object-fromentries.md)

Implement `myFromEntries(iter)` and export `{ myFromEntries }`.

**Solution:**

```js
function myFromEntries(iter) {
  const out = {};
  for (const entry of iter) {
    if (entry===null || (typeof entry!=='object' && typeof entry!=='function')) throw new TypeError('Expected an entry object');
    Object.defineProperty(out, entry[0], {value:entry[1], writable:true, enumerable:true, configurable:true});
  }
  return out;
}

module.exports = { myFromEntries };
```

[↑ Index](#question-index)

### C191

**Check Isomorphic Strings**

**Level:** Easy · [Task, tests & files](exercises/problems/check-isomorphic-strings.md)

Return true if characters in `s` map one-to-one preserving order to `t`. Implement `isIsomorphic(s, t)` and export `{ isIsomorphic }`.

**Solution:**

```js
function isIsomorphic(s, t) {
  if(s.length!==t.length) return false; const m1=new Map(), m2=new Map(); for(let i=0;i<s.length;i++){ if(m1.get(s[i])!==m2.get(t[i])) return false; m1.set(s[i],i); m2.set(t[i],i); } return true;
}

module.exports = { isIsomorphic };
```

[↑ Index](#question-index)

### C192

**Negate Higher-Order Predicate**

**Level:** Easy · [Task, tests & files](exercises/problems/negate-higher-order-predicate.md)

Implement `negate(pred)` and export `{ negate }`.

**Solution:**

```js
function negate(pred) {
  return function(...args){ return !pred.apply(this, args); };
}

module.exports = { negate };
```

[↑ Index](#question-index)

### C193

**Word Pattern Bijection Match**

**Level:** Easy · [Task, tests & files](exercises/problems/word-pattern-bijection-match.md)

Verify bijection between pattern letters and space-separated words. Implement `wordPattern(pat, s)` and export `{ wordPattern }`.

**Solution:**

```js
function wordPattern(pat, s) {
  const w=s.split(' '); if(pat.length!==w.length) return false; const m1=new Map(), m2=new Map(); for(let i=0;i<pat.length;i++){ const ch=pat[i], wd=w[i]; if((m1.has(ch)&&m1.get(ch)!==wd)||(m2.has(wd)&&m2.get(wd)!==ch)) return false; m1.set(ch,wd); m2.set(wd,ch); } return true;
}

module.exports = { wordPattern };
```

[↑ Index](#question-index)

### C194

**Implement Partial Function Application**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-partial-function-application.md)

Implement `partial(fn, ...bound)` and export `{ partial }`.

**Solution:**

```js
function partial(fn, ...bound) {
  return function(...rest){ return fn.apply(this, [...bound, ...rest]); };
}

module.exports = { partial };
```

[↑ Index](#question-index)

### C195

**Rotate Array Right K Steps O(1) Space**

**Level:** Medium · [Task, tests & files](exercises/problems/rotate-array-right-k-steps-o-1-space.md)

Rotate array right by `k` steps using reversal trick. Implement `rotateArr(nums, k)` and export `{ rotateArr }`.

**Solution:**

```js
function rotateArr(nums, k) {
  if(!nums.length) return nums; k%=nums.length; const rev=(l,r)=>{while(l<r){[nums[l],nums[r]]=[nums[r],nums[l]];l++;r--;}}; rev(0,nums.length-1); rev(0,k-1); rev(k,nums.length-1); return nums;
}

module.exports = { rotateArr };
```

[↑ Index](#question-index)

### C196

**Repeat Callback N Times**

**Level:** Easy · [Task, tests & files](exercises/problems/repeat-callback-n-times.md)

Implement `times(n, fn)` and export `{ times }`.

**Solution:**

```js
function times(n, fn) {
  const out = []; for (let i=0;i<n;i++) out.push(fn(i)); return out;
}

module.exports = { times };
```

[↑ Index](#question-index)

### C197

**Maximum Sum Circular Subarray**

**Level:** Medium · [Task, tests & files](exercises/problems/maximum-sum-circular-subarray.md)

Find maximum possible sum of a non-empty circular subarray. Implement `maxSubarraySumCircular(nums)` and export `{ maxSubarraySumCircular }`.

**Solution:**

```js
function maxSubarraySumCircular(nums) {
  let tot=0,curMax=0,maxS=-Infinity,curMin=0,minS=Infinity; for(const n of nums){ curMax=Math.max(curMax+n,n); maxS=Math.max(maxS,curMax); curMin=Math.min(curMin+n,n); minS=Math.min(minS,curMin); tot+=n; } return maxS>0 ? Math.max(maxS, tot-minS) : maxS;
}

module.exports = { maxSubarraySumCircular };
```

[↑ Index](#question-index)

### C198

**Combine Keys and Values Arrays**

**Level:** Easy · [Task, tests & files](exercises/problems/combine-keys-and-values-arrays.md)

Implement `zipObject(keys, vals)` and export `{ zipObject }`.

**Solution:**

```js
function zipObject(keys, vals) {
  const out = {}; keys.forEach((k, i) => { out[k] = vals[i] ?? null; }); return out;
}

module.exports = { zipObject };
```

[↑ Index](#question-index)

### C199

**Valid Anagram (O(n) Frequency)**

**Level:** Easy · [Task, tests & files](exercises/problems/valid-anagram-o-n-frequency.md)

Return true if `t` is an anagram of `s`. Implement `isAnagram(s, t)` and export `{ isAnagram }`.

**Solution:**

```js
function isAnagram(s, t) {
  if(s.length!==t.length) return false; const cnt={}; for(const c of s) cnt[c]=(cnt[c]||0)+1; for(const c of t){ if(!cnt[c]) return false; cnt[c]--; } return true;
}

module.exports = { isAnagram };
```

[↑ Index](#question-index)

### C200

**Find First and Last Position in Sorted Array**

**Level:** Medium · [Task, tests & files](exercises/problems/find-first-and-last-position-in-sorted-array.md)

Return `[firstIdx, lastIdx]` of `target`, or `[-1,-1]`. Implement `searchRange(nums, target)` and export `{ searchRange }`.

**Solution:**

```js
function searchRange(nums, target) {
  const find=first=>{ let l=0,r=nums.length-1,ans=-1; while(l<=r){ const m=(l+r)>>1; if(nums[m]===target){ ans=m; if(first) r=m-1; else l=m+1; } else if(nums[m]<target) l=m+1; else r=m-1; } return ans; }; return [find(true), find(false)];
}

module.exports = { searchRange };
```

[↑ Index](#question-index)

### C201

**Integer Square Root (Binary Search)**

**Level:** Easy · [Task, tests & files](exercises/problems/integer-square-root-binary-search.md)

Compute `Math.floor(sqrt(x))` without calling `Math.sqrt`. Implement `mySqrt(x)` and export `{ mySqrt }`.

**Solution:**

```js
function mySqrt(x) {
  if(x<2) return x; let l=1,r=Math.floor(x/2),ans=1; while(l<=r){ const m=Math.floor((l+r)/2); if(m*m<=x){ans=m;l=m+1;} else r=m-1; } return ans;
}

module.exports = { mySqrt };
```

[↑ Index](#question-index)

### C202

**Check Prefix Match Against Array**

**Level:** Easy · [Task, tests & files](exercises/problems/check-prefix-match-against-array.md)

Implement `startsWithAny(str, prefixes)` and export `{ startsWithAny }`.

**Solution:**

```js
function startsWithAny(str, prefixes) {
  return prefixes.some(p => str.startsWith(p));
}

module.exports = { startsWithAny };
```

[↑ Index](#question-index)

### C203

**Valid Perfect Square Check**

**Level:** Easy · [Task, tests & files](exercises/problems/valid-perfect-square-check.md)

Return true if positive integer `num` is a perfect square without `Math.sqrt`. Implement `isPerfectSquare(n)` and export `{ isPerfectSquare }`.

**Solution:**

```js
function isPerfectSquare(n) {
  let l=1,r=n; while(l<=r){ const m=Math.floor((l+r)/2), sq=m*m; if(sq===n) return true; if(sq<n) l=m+1; else r=m-1; } return false;
}

module.exports = { isPerfectSquare };
```

[↑ Index](#question-index)

### C204

**Find Longest Word in Sentence**

**Level:** Easy · [Task, tests & files](exercises/problems/find-longest-word-in-sentence.md)

Implement `longestWord(str)` and export `{ longestWord }`.

**Solution:**

```js
function longestWord(str) {
  const words = String(str).match(/[a-zA-Z0-9]+/g) || []; return words.reduce((best, w) => w.length > best.length ? w : best, '');
}

module.exports = { longestWord };
```

[↑ Index](#question-index)

### C205

**Reverse 32-bit Signed Integer**

**Level:** Medium · [Task, tests & files](exercises/problems/reverse-32-bit-signed-integer.md)

Reverse decimal digits of signed integer `x`, returning `0` on 32-bit overflow. Implement `reverseInt(x)` and export `{ reverseInt }`.

**Solution:**

```js
function reverseInt(x) {
  const sign=x<0?-1:1; const r=Number(String(Math.abs(x)).split('').reverse().join(''))*sign; return (r < -2147483648 || r > 2147483647) ? 0 : r;
}

module.exports = { reverseInt };
```

[↑ Index](#question-index)

### C206

**Word Frequency Map**

**Level:** Easy · [Task, tests & files](exercises/problems/word-frequency-map.md)

Implement `wordFrequency(str)` and export `{ wordFrequency }`.

**Solution:**

```js
function wordFrequency(str) {
  const out = {}; for (const w of String(str).toLowerCase().match(/[a-z0-9]+/g) || []) out[w] = (out[w]||0)+1; return out;
}

module.exports = { wordFrequency };
```

[↑ Index](#question-index)

### C207

**Fibonacci Number (O(1) Space)**

**Level:** Easy · [Task, tests & files](exercises/problems/fibonacci-number-o-1-space.md)

Compute the Nth Fibonacci number cleanly in O(n) time & O(1) space. Implement `fib(n)` and export `{ fib }`.

**Solution:**

```js
function fib(n) {
  if(n<=1) return n; let a=0,b=1; for(let i=2;i<=n;i++) [a,b]=[b,a+b]; return b;
}

module.exports = { fib };
```

[↑ Index](#question-index)

### C208

**Alphanumeric Palindrome Check**

**Level:** Easy · [Task, tests & files](exercises/problems/alphanumeric-palindrome-check.md)

Implement `isPalindromeStr(str)` and export `{ isPalindromeStr }`.

**Solution:**

```js
function isPalindromeStr(str) {
  const clean = String(str).toLowerCase().replace(/[^a-z0-9]/g, ''); return clean === clean.split('').reverse().join('');
}

module.exports = { isPalindromeStr };
```

[↑ Index](#question-index)

### C209

**N-th Tribonacci Number**

**Level:** Easy · [Task, tests & files](exercises/problems/n-th-tribonacci-number.md)

T(n) = T(n-1) + T(n-2) + T(n-3) starting `0, 1, 1`. Implement `tribonacci(n)` and export `{ tribonacci }`.

**Solution:**

```js
function tribonacci(n) {
  if(n===0) return 0; if(n<=2) return 1; let a=0,b=1,c=1; for(let i=3;i<=n;i++){ const d=a+b+c; a=b; b=c; c=d; } return c;
}

module.exports = { tribonacci };
```

[↑ Index](#question-index)

### C210

**Min Cost Climbing Stairs**

**Level:** Easy · [Task, tests & files](exercises/problems/min-cost-climbing-stairs.md)

Compute minimum cost to reach top of stair array starting at index 0 or 1. Implement `minCostClimbingStairs(cost)` and export `{ minCostClimbingStairs }`.

**Solution:**

```js
function minCostClimbingStairs(cost) {
  let a=0,b=0; for(let i=2;i<=cost.length;i++){ const c=Math.min(b+cost[i-1], a+cost[i-2]); a=b; b=c; } return b;
}

module.exports = { minCostClimbingStairs };
```

[↑ Index](#question-index)

### C211

**Recursively Remove Undefined Keys**

**Level:** Medium · [Task, tests & files](exercises/problems/recursively-remove-undefined-keys.md)

Implement `stripUndefinedDeep(obj)` and export `{ stripUndefinedDeep }`.

**Solution:**

```js
function stripUndefinedDeep(obj) {
  if (Array.isArray(obj)) return obj.map(stripUndefinedDeep); if (!obj || typeof obj !== 'object') return obj; const out = {}; for (const [k, v] of Object.entries(obj)) if (v !== undefined) out[k] = stripUndefinedDeep(v); return out;
}

module.exports = { stripUndefinedDeep };
```

[↑ Index](#question-index)

### C212

**Target Sum With +/- Signs**

**Level:** Medium · [Task, tests & files](exercises/problems/target-sum-with-signs.md)

Count ways to assign `+` or `-` before each element to sum to `target`. Implement `findTargetSumWays(nums, target)` and export `{ findTargetSumWays }`.

**Solution:**

```js
function findTargetSumWays(nums, target) {
  let dp=new Map([[0,1]]); for(const n of nums){ const next=new Map(); for(const [s,cnt] of dp){ next.set(s+n,(next.get(s+n)||0)+cnt); next.set(s-n,(next.get(s-n)||0)+cnt); } dp=next; } return dp.get(target)||0;
}

module.exports = { findTargetSumWays };
```

[↑ Index](#question-index)

### C213

**Implement Promise Sleep Helper**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-promise-sleep-helper.md)

Implement `sleep(ms)` and export `{ sleep }`.

**Solution:**

```js
async function sleep(ms) {
  return new Promise(r => setTimeout(() => r(ms), ms));
}

module.exports = { sleep };
```

[↑ Index](#question-index)

### C214

**Word Search in 2D Character Board**

**Level:** Medium · [Task, tests & files](exercises/problems/word-search-in-2d-character-board.md)

Return true if `word` exists sequentially in adjacent horizontal/vertical grid cells. Implement `existWord(board, word)` and export `{ existWord }`.

**Solution:**

```js
function existWord(board, word) {
  const R=board.length,C=board[0].length; function dfs(r,c,i){ if(i===word.length) return true; if(r<0||c<0||r>=R||c>=C||board[r][c]!==word[i]) return false; const tmp=board[r][c]; board[r][c]='#'; const ok=dfs(r+1,c,i+1)||dfs(r-1,c,i+1)||dfs(r,c+1,i+1)||dfs(r,c-1,i+1); board[r][c]=tmp; return ok; } for(let r=0;r<R;r++) for(let c=0;c<C;c++) if(dfs(r,c,0)) return true; return false;
}

module.exports = { existWord };
```

[↑ Index](#question-index)

### C215

**Memoize Concurrent Async Promises**

**Level:** Hard · [Task, tests & files](exercises/problems/memoize-concurrent-async-promises.md)

Implement `memoizeAsync(fn)` and export `{ memoizeAsync }`.

**Solution:**

```js
function memoizeAsync(fn) {
  const cache = new Map(); return (...args) => { const k = JSON.stringify(args); if (!cache.has(k)) { const p = Promise.resolve().then(() => fn(...args)).catch((e) => { cache.delete(k); throw e; }); cache.set(k, p); } return cache.get(k); };
}

module.exports = { memoizeAsync };
```

[↑ Index](#question-index)

### C216

**Generate Pascal's Triangle Rows**

**Level:** Easy · [Task, tests & files](exercises/problems/generate-pascal-s-triangle-rows.md)

Return the first `numRows` of Pascal's triangle. Implement `generatePascal(rows)` and export `{ generatePascal }`.

**Solution:**

```js
function generatePascal(rows) {
  const out=[]; for(let i=0;i<rows;i++){ const r=new Array(i+1).fill(1); for(let j=1;j<i;j++) r[j]=out[i-1][j-1]+out[i-1][j]; out.push(r); } return out;
}

module.exports = { generatePascal };
```

[↑ Index](#question-index)

### C217

**Async Left-to-Right Pipe**

**Level:** Medium · [Task, tests & files](exercises/problems/async-left-to-right-pipe.md)

Implement `pipeAsync(...fns)` and export `{ pipeAsync }`.

**Solution:**

```js
function pipeAsync(...fns) {
  return async (init) => { let acc = init; for (const fn of fns) acc = await fn(acc); return acc; };
}

module.exports = { pipeAsync };
```

[↑ Index](#question-index)

### C218

**Find All Numbers Appearing Twice**

**Level:** Medium · [Task, tests & files](exercises/problems/find-all-numbers-appearing-twice.md)

Given values in `[1..n]`, return integers that appear twice. Implement `findDuplicates(nums)` and export `{ findDuplicates }`.

**Solution:**

```js
function findDuplicates(nums) {
  const res=[]; for(let i=0;i<nums.length;i++){ const idx=Math.abs(nums[i])-1; if(nums[idx]<0) res.push(idx+1); else nums[idx]=-nums[idx]; } return res;
}

module.exports = { findDuplicates };
```

[↑ Index](#question-index)

### C219

**Process Items in Async Batches**

**Level:** Medium · [Task, tests & files](exercises/problems/process-items-in-async-batches.md)

Implement `batchAsync(items, size, fn)` and export `{ batchAsync }`.

**Solution:**

```js
async function batchAsync(items, size, fn) {
  const out = []; for (let i=0;i<items.length;i+=size) { const part = await Promise.all(items.slice(i,i+size).map(fn)); out.push(...part); } return out;
}

module.exports = { batchAsync };
```

[↑ Index](#question-index)

### C220

**Find All Missing Numbers in 1..N**

**Level:** Easy · [Task, tests & files](exercises/problems/find-all-missing-numbers-in-1-n.md)

Return all integers in `[1..n]` absent from array. Implement `findDisappearedNumbers(nums)` and export `{ findDisappearedNumbers }`.

**Solution:**

```js
function findDisappearedNumbers(nums) {
  const set=new Set(nums), out=[]; for(let i=1;i<=nums.length;i++) if(!set.has(i)) out.push(i); return out;
}

module.exports = { findDisappearedNumbers };
```

[↑ Index](#question-index)

### C221

**Implement Prefix Trie Store**

**Level:** Hard · [Task, tests & files](exercises/problems/implement-prefix-trie-store.md)

Implement `createTrie()` and export `{ createTrie }`.

**Solution:**

```js
function createTrie() {
  const root = {}; return { insert(w){ let n=root; for(const c of w){ n[c]||={}; n=n[c]; } n.$=true; }, startsWith(p){ let n=root; for(const c of p){ if(!n[c]) return false; n=n[c]; } return true; }, has(w){ let n=root; for(const c of w){ if(!n[c]) return false; n=n[c]; } return !!n.$; } };
}

module.exports = { createTrie };
```

[↑ Index](#question-index)

### C222

**Max Sum of Subarray Size K**

**Level:** Easy · [Task, tests & files](exercises/problems/max-sum-of-subarray-size-k.md)

Find maximum sum of any contiguous subarray of exact size `k`. Implement `maxSumSubarrayK(nums, k)` and export `{ maxSumSubarrayK }`.

**Solution:**

```js
function maxSumSubarrayK(nums, k) {
  if(nums.length<k) return 0; let s=0; for(let i=0;i<k;i++) s+=nums[i]; let best=s; for(let i=k;i<nums.length;i++){ s+=nums[i]-nums[i-k]; best=Math.max(best,s); } return best;
}

module.exports = { maxSumSubarrayK };
```

[↑ Index](#question-index)

### C223

**Minimum Size Subarray With Sum ≥ Target**

**Level:** Medium · [Task, tests & files](exercises/problems/minimum-size-subarray-with-sum-target.md)

Return minimal length of contiguous subarray summing to `>= target`, else `0`. Implement `minSubArrayLen(target, nums)` and export `{ minSubArrayLen }`.

**Solution:**

```js
function minSubArrayLen(target, nums) {
  let l=0,sum=0,best=Infinity; for(let r=0;r<nums.length;r++){ sum+=nums[r]; while(sum>=target){ best=Math.min(best,r-l+1); sum-=nums[l++]; } } return best===Infinity?0:best;
}

module.exports = { minSubArrayLen };
```

[↑ Index](#question-index)

### C224

**Sliding Window Rate Limiter**

**Level:** Hard · [Task, tests & files](exercises/problems/sliding-window-rate-limiter.md)

Implement `createRateLimiter(limit, windowMs)` and export `{ createRateLimiter }`.

**Solution:**

```js
function createRateLimiter(limit, windowMs) {
  const hits = new Map(); return (id, now = Date.now()) => { const list = (hits.get(id) || []).filter(t => now - t < windowMs); if (list.length >= limit) { hits.set(id, list); return false; } list.push(now); hits.set(id, list); return true; };
}

module.exports = { createRateLimiter };
```

[↑ Index](#question-index)

### C225

**Fruit Into Baskets (At Most 2 Types)**

**Level:** Medium · [Task, tests & files](exercises/problems/fruit-into-baskets-at-most-2-types.md)

Find longest contiguous subarray containing at most 2 distinct values. Implement `totalFruit(fruits)` and export `{ totalFruit }`.

**Solution:**

```js
function totalFruit(fruits) {
  const map=new Map(); let l=0,best=0; for(let r=0;r<fruits.length;r++){ map.set(fruits[r],(map.get(fruits[r])||0)+1); while(map.size>2){ const v=fruits[l++]; map.set(v,map.get(v)-1); if(!map.get(v)) map.delete(v); } best=Math.max(best,r-l+1); } return best;
}

module.exports = { totalFruit };
```

[↑ Index](#question-index)

### C226

**Resolve Task Dependency Order**

**Level:** Hard · [Task, tests & files](exercises/problems/resolve-task-dependency-order.md)

Implement `resolveOrder(deps)` and export `{ resolveOrder }`.

**Solution:**

```js
function resolveOrder(deps) {
  const res = [], visited = new Set(), visiting = new Set(); function dfs(n){ if(visiting.has(n)) throw new Error('Cycle'); if(visited.has(n)) return; visiting.add(n); for(const d of (deps[n]||[])) dfs(d); visiting.delete(n); visited.add(n); res.push(n); } for(const k of Object.keys(deps)) dfs(k); return res;
}

module.exports = { resolveOrder };
```

[↑ Index](#question-index)

### C227

**Max Consecutive Ones III (Flip K Zeros)**

**Level:** Medium · [Task, tests & files](exercises/problems/max-consecutive-ones-iii-flip-k-zeros.md)

Return longest subarray of 1s possible by flipping at most `k` zeros. Implement `longestOnes(nums, k)` and export `{ longestOnes }`.

**Solution:**

```js
function longestOnes(nums, k) {
  let l=0,zeros=0,best=0; for(let r=0;r<nums.length;r++){ if(nums[r]===0) zeros++; while(zeros>k) if(nums[l++]===0) zeros--; best=Math.max(best,r-l+1); } return best;
}

module.exports = { longestOnes };
```

[↑ Index](#question-index)

### C228

**Express-Style Async Middleware Runner**

**Level:** Hard · [Task, tests & files](exercises/problems/express-style-async-middleware-runner.md)

Implement `runMiddlewares(ctx, mws)` and export `{ runMiddlewares }`.

**Solution:**

```js
async function runMiddlewares(ctx, mws) {
  let index = -1; async function dispatch(i) { if (i <= index) throw new Error('next called twice'); index = i; const fn = mws[i]; if (!fn) return ctx; await fn(ctx, () => dispatch(i + 1)); return ctx; } return dispatch(0);
}

module.exports = { runMiddlewares };
```

[↑ Index](#question-index)

### C229

**Check Subsequence Order**

**Level:** Easy · [Task, tests & files](exercises/problems/check-subsequence-order.md)

Return true if `s` is a subsequence of `t`. Implement `isSubsequence(s, t)` and export `{ isSubsequence }`.

**Solution:**

```js
function isSubsequence(s, t) {
  let i=0,j=0; while(i<s.length&&j<t.length){ if(s[i]===t[j]) i++; j++; } return i===s.length;
}

module.exports = { isSubsequence };
```

[↑ Index](#question-index)

### C230

**Finite State Machine Runner**

**Level:** Medium · [Task, tests & files](exercises/problems/finite-state-machine-runner.md)

Implement `createMachine(config)` and export `{ createMachine }`.

**Solution:**

```js
function createMachine(config) {
  let state = config.initial; return { get: ()=>state, send: (ev)=>{ const next = config.states[state]?.on?.[ev]; if (next) state = next; return state; } };
}

module.exports = { createMachine };
```

[↑ Index](#question-index)

### C231

**Valid Palindrome After At Most 1 Deletion**

**Level:** Easy · [Task, tests & files](exercises/problems/valid-palindrome-after-at-most-1-deletion.md)

Check if `s` can become palindrome by deleting at most one character. Implement `validPalindromeII(s)` and export `{ validPalindromeII }`.

**Solution:**

```js
function validPalindromeII(s) {
  const chk=(l,r)=>{while(l<r)if(s[l++]!==s[r--])return false;return true;}; let l=0,r=s.length-1; while(l<r){ if(s[l]!==s[r]) return chk(l+1,r)||chk(l,r-1); l++;r--; } return true;
}

module.exports = { validPalindromeII };
```

[↑ Index](#question-index)

### C232

**Mini Dependency Injection Container**

**Level:** Medium · [Task, tests & files](exercises/problems/mini-dependency-injection-container.md)

Implement `createContainer()` and export `{ createContainer }`.

**Solution:**

```js
function createContainer() {
  const regs = new Map(), inst = new Map(); return { register:(k, fn)=>regs.set(k, fn), resolve(k){ if(!inst.has(k)){ const fn = regs.get(k); if(!fn) throw new Error('Missing '+k); inst.set(k, fn(this)); } return inst.get(k); } };
}

module.exports = { createContainer };
```

[↑ Index](#question-index)

### C233

**Backspace String Compare**

**Level:** Easy · [Task, tests & files](exercises/problems/backspace-string-compare.md)

Compare two strings where `#` represents backspace deletion. Implement `backspaceCompare(s, t)` and export `{ backspaceCompare }`.

**Solution:**

```js
function backspaceCompare(s, t) {
  const build=x=>{const st=[];for(const c of x) if(c==='#') st.pop(); else st.push(c); return st.join('');}; return build(s)===build(t);
}

module.exports = { backspaceCompare };
```

[↑ Index](#question-index)

### C234

**Dynamic URL Path Param Matcher**

**Level:** Medium · [Task, tests & files](exercises/problems/dynamic-url-path-param-matcher.md)

Implement `matchRoute(pattern, path)` and export `{ matchRoute }`.

**Solution:**

```js
function matchRoute(pattern, path) {
  const pParts = pattern.split('/').filter(Boolean), uParts = path.split('/').filter(Boolean); if (pParts.length !== uParts.length) return null; const params = {}; for (let i=0;i<pParts.length;i++) { if (pParts[i].startsWith(':')) params[pParts[i].slice(1)] = uParts[i]; else if (pParts[i] !== uParts[i]) return null; } return params;
}

module.exports = { matchRoute };
```

[↑ Index](#question-index)

### C235

**Simplify Unix File Path**

**Level:** Medium · [Task, tests & files](exercises/problems/simplify-unix-file-path.md)

Convert absolute Unix path into canonical simplified path. Implement `simplifyPath(path)` and export `{ simplifyPath }`.

**Solution:**

```js
function simplifyPath(path) {
  const st=[]; for(const p of path.split('/')){ if(p==='..') st.pop(); else if(p&&p!=='.') st.push(p); } return '/' + st.join('/');
}

module.exports = { simplifyPath };
```

[↑ Index](#question-index)

### C236

**Validate Stack Push/Pop Sequences**

**Level:** Medium · [Task, tests & files](exercises/problems/validate-stack-push-pop-sequences.md)

Return true if `popped` sequence can result from pushing `pushed`. Implement `validateStackSequences(pushed, popped)` and export `{ validateStackSequences }`.

**Solution:**

```js
function validateStackSequences(pushed, popped) {
  const st=[]; let j=0; for(const x of pushed){ st.push(x); while(st.length&&st[st.length-1]===popped[j]){st.pop(); j++;} } return j===popped.length;
}

module.exports = { validateStackSequences };
```

[↑ Index](#question-index)

### C237

**Sliding Window Subarrays**

**Level:** Easy · [Task, tests & files](exercises/problems/sliding-window-subarrays.md)

Implement `windows(arr, k)` and export `{ windows }`.

**Solution:**

```js
function windows(arr, k) {
  if (k <= 0 || k > arr.length) return []; const out = []; for (let i=0;i<=arr.length-k;i++) out.push(arr.slice(i, i+k)); return out;
}

module.exports = { windows };
```

[↑ Index](#question-index)

### C238

**Lemonade Change Exact Tender**

**Level:** Easy · [Task, tests & files](exercises/problems/lemonade-change-exact-tender.md)

Determine if exact change can be returned to every $5/$10/$20 customer. Implement `lemonadeChange(bills)` and export `{ lemonadeChange }`.

**Solution:**

```js
function lemonadeChange(bills) {
  let fives=0, tens=0; for(const b of bills){ if(b===5) fives++; else if(b===10){ if(!fives--) return false; tens++; } else { if(tens>0&&fives>0){tens--;fives--;} else if(fives>=3) fives-=3; else return false; } } return true;
}

module.exports = { lemonadeChange };
```

[↑ Index](#question-index)

### C239

**Add Two Binary Strings**

**Level:** Medium · [Task, tests & files](exercises/problems/add-two-binary-strings.md)

Implement `addBinary(a, b)` and export `{ addBinary }`.

**Solution:**

```js
function addBinary(a, b) {
  let i=a.length-1, j=b.length-1, carry=0, res=''; while(i>=0||j>=0||carry){ const sum=(i>=0?+a[i--]:0)+(j>=0?+b[j--]:0)+carry; res=(sum%2)+res; carry=Math.floor(sum/2); } return res;
}

module.exports = { addBinary };
```

[↑ Index](#question-index)

### C240

**Assign Cookies Maximize Content Children**

**Level:** Easy · [Task, tests & files](exercises/problems/assign-cookies-maximize-content-children.md)

Maximize children satisfied when cookie `s[j] >= g[i]`. Implement `findContentChildren(g, s)` and export `{ findContentChildren }`.

**Solution:**

```js
function findContentChildren(g, s) {
  const sg=[...g].sort((a,b)=>a-b), ss=[...s].sort((a,b)=>a-b); let i=0,j=0; while(i<sg.length&&j<ss.length){ if(ss[j]>=sg[i]) i++; j++; } return i;
}

module.exports = { findContentChildren };
```

[↑ Index](#question-index)

### C241

**Implement Practice implementation of trimString**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-practice-implementation-of-trimstring.md)

Implement `trimStr(s)` and export `{ trimStr }`.

**Solution:**

```js
function trimStr(s) {
  return String(s).replace(/^\s+|\s+$/g, '');
}

module.exports = { trimStr };
```

[↑ Index](#question-index)

### C242

**Can Place N Non-Adjacent Flowers**

**Level:** Easy · [Task, tests & files](exercises/problems/can-place-n-non-adjacent-flowers.md)

Return true if `n` new flowers can be planted without two adjacent 1s. Implement `canPlaceFlowers(bed, n)` and export `{ canPlaceFlowers }`.

**Solution:**

```js
function canPlaceFlowers(bed, n) {
  const a=[...bed]; let cnt=0; for(let i=0;i<a.length;i++) if(a[i]===0&&(i===0||a[i-1]===0)&&(i===a.length-1||a[i+1]===0)){a[i]=1;cnt++;} return cnt>=n;
}

module.exports = { canPlaceFlowers };
```

[↑ Index](#question-index)

### C243

**Implement String Repeat Practice implementation of**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-string-repeat-practice-implementation-of.md)

Implement `repeatStr(s, count)` and export `{ repeatStr }`.

**Solution:**

```js
function repeatStr(s, count) {
  let out=''; for(let i=0;i<count;i++) out+=s; return out;
}

module.exports = { repeatStr };
```

[↑ Index](#question-index)

### C244

**Car Fleet Arrival Groups**

**Level:** Medium · [Task, tests & files](exercises/problems/car-fleet-arrival-groups.md)

Count car fleets arriving at `target` given positions and speeds. Implement `carFleet(target, pos, speed)` and export `{ carFleet }`.

**Solution:**

```js
function carFleet(target, pos, speed) {
  const cars=pos.map((p,i)=>[p,(target-p)/speed[i]]).sort((a,b)=>b[0]-a[0]); let fleets=0, slow=0; for(const [,t] of cars) if(t>slow){fleets++; slow=t;} return fleets;
}

module.exports = { carFleet };
```

[↑ Index](#question-index)

### C245

**Implement String padStart Practice implementation of**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-string-padstart-practice-implementation-of.md)

Implement `padLeft(s, targetLen, fill = ' ')` and export `{ padLeft }`.

**Solution:**

```js
function padLeft(s, targetLen, fill = ' ') {
  let str = String(s); if (str.length >= targetLen) return str; const padLen = targetLen - str.length; let prefix = ''; while (prefix.length < padLen) prefix += fill; return prefix.slice(0, padLen) + str;
}

module.exports = { padLeft };
```

[↑ Index](#question-index)

### C246

**Transpose 2D Matrix**

**Level:** Easy · [Task, tests & files](exercises/problems/transpose-2d-matrix.md)

Return transpose of an m×n 2D matrix. Implement `transpose(m)` and export `{ transpose }`.

**Solution:**

```js
function transpose(m) {
  const R=m.length, C=m[0].length, out=Array.from({length:C},()=>new Array(R)); for(let r=0;r<R;r++) for(let c=0;c<C;c++) out[c][r]=m[r][c]; return out;
}

module.exports = { transpose };
```

[↑ Index](#question-index)

### C247

**Reverse Array In-Place Without .reverse()**

**Level:** Easy · [Task, tests & files](exercises/problems/reverse-array-in-place-without-reverse.md)

Implement `reverseInPlace(arr)` and export `{ reverseInPlace }`.

**Solution:**

```js
function reverseInPlace(arr) {
  let l=0, r=arr.length-1; while(l<r){ [arr[l],arr[r]]=[arr[r],arr[l]]; l++; r--; } return arr;
}

module.exports = { reverseInPlace };
```

[↑ Index](#question-index)

### C248

**Matrix Diagonal Sum**

**Level:** Easy · [Task, tests & files](exercises/problems/matrix-diagonal-sum.md)

Sum primary and secondary diagonals of square matrix without double counting center. Implement `diagonalSum(m)` and export `{ diagonalSum }`.

**Solution:**

```js
function diagonalSum(m) {
  let s=0, n=m.length; for(let i=0;i<n;i++){ s+=m[i][i]; if(i!==n-1-i) s+=m[i][n-1-i]; } return s;
}

module.exports = { diagonalSum };
```

[↑ Index](#question-index)

### C249

**Sum Even Numbers in Nested Array**

**Level:** Easy · [Task, tests & files](exercises/problems/sum-even-numbers-in-nested-array.md)

Implement `sumNestedEvens(arr)` and export `{ sumNestedEvens }`.

**Solution:**

```js
function sumNestedEvens(arr) {
  let s=0; for(const x of arr) s += Array.isArray(x) ? sumNestedEvens(x) : (typeof x==='number' && x%2===0 ? x : 0); return s;
}

module.exports = { sumNestedEvens };
```

[↑ Index](#question-index)

### C250

**Flood Fill 2D Pixel Grid**

**Level:** Easy · [Task, tests & files](exercises/problems/flood-fill-2d-pixel-grid.md)

Recolor connected 4-directional region starting at `(sr, sc)` to `color`. Implement `floodFill(img, sr, sc, color)` and export `{ floodFill }`.

**Solution:**

```js
function floodFill(img, sr, sc, color) {
  const g=img.map(r=>[...r]), orig=g[sr][sc]; if(orig===color) return g; function dfs(r,c){ if(r<0||c<0||r>=g.length||c>=g[0].length||g[r][c]!==orig) return; g[r][c]=color; dfs(r+1,c);dfs(r-1,c);dfs(r,c+1);dfs(r,c-1); } dfs(sr,sc); return g;
}

module.exports = { floodFill };
```

[↑ Index](#question-index)

### C251

**Count Target Value Occurrences**

**Level:** Easy · [Task, tests & files](exercises/problems/count-target-value-occurrences.md)

Implement `countVal(arr, target)` and export `{ countVal }`.

**Solution:**

```js
function countVal(arr, target) {
  return arr.reduce((c, x) => c + (Object.is(x, target) ? 1 : 0), 0);
}

module.exports = { countVal };
```

[↑ Index](#question-index)

### C252

**Max Area of Island**

**Level:** Medium · [Task, tests & files](exercises/problems/max-area-of-island.md)

Find area of largest island of 1s in binary grid. Implement `maxAreaOfIsland(grid)` and export `{ maxAreaOfIsland }`.

**Solution:**

```js
function maxAreaOfIsland(grid) {
  const g=grid.map(r=>[...r]); let best=0; function dfs(r,c){ if(r<0||c<0||r>=g.length||c>=g[0].length||g[r][c]!==1) return 0; g[r][c]=0; return 1+dfs(r+1,c)+dfs(r-1,c)+dfs(r,c+1)+dfs(r,c-1); } for(let r=0;r<g.length;r++) for(let c=0;c<g[0].length;c++) if(g[r][c]===1) best=Math.max(best,dfs(r,c)); return best;
}

module.exports = { maxAreaOfIsland };
```

[↑ Index](#question-index)

### C253

**Prefix All Keys in Object**

**Level:** Easy · [Task, tests & files](exercises/problems/prefix-all-keys-in-object.md)

Implement `prefixKeys(obj, prefix)` and export `{ prefixKeys }`.

**Solution:**

```js
function prefixKeys(obj, prefix) {
  const out={}; for(const [k,v] of Object.entries(obj)) out[prefix+k]=v; return out;
}

module.exports = { prefixKeys };
```

[↑ Index](#question-index)

### C254

**Sum of Left Leaves in Binary Tree**

**Level:** Easy · [Task, tests & files](exercises/problems/sum-of-left-leaves-in-binary-tree.md)

Sum values of all left leaves in binary tree `{ val, left, right }`. Implement `sumOfLeftLeaves(root)` and export `{ sumOfLeftLeaves }`.

**Solution:**

```js
function sumOfLeftLeaves(root) {
  if(!root) return 0; let s=0; if(root.left&&!root.left.left&&!root.left.right) s+=root.left.val; return s+sumOfLeftLeaves(root.left)+sumOfLeftLeaves(root.right);
}

module.exports = { sumOfLeftLeaves };
```

[↑ Index](#question-index)

### C255

**Filter Object Keys By Predicate**

**Level:** Easy · [Task, tests & files](exercises/problems/filter-object-keys-by-predicate.md)

Implement `filterObject(obj, pred)` and export `{ filterObject }`.

**Solution:**

```js
function filterObject(obj, pred) {
  const out={}; for(const [k,v] of Object.entries(obj)) if(pred(v,k)) out[k]=v; return out;
}

module.exports = { filterObject };
```

[↑ Index](#question-index)

### C256

**Check Symmetric Mirror Tree**

**Level:** Easy · [Task, tests & files](exercises/problems/check-symmetric-mirror-tree.md)

Determine if binary tree `{ val, left, right }` is a mirror of itself. Implement `isSymmetric(root)` and export `{ isSymmetric }`.

**Solution:**

```js
function isSymmetric(root) {
  const mir=(a,b)=>{ if(!a&&!b) return true; if(!a||!b||a.val!==b.val) return false; return mir(a.left,b.right)&&mir(a.right,b.left); }; return !root || mir(root.left, root.right);
}

module.exports = { isSymmetric };
```

[↑ Index](#question-index)

### C257

**Count Total Keys Across Nested Objects**

**Level:** Medium · [Task, tests & files](exercises/problems/count-total-keys-across-nested-objects.md)

Implement `countAllKeys(obj)` and export `{ countAllKeys }`.

**Solution:**

```js
function countAllKeys(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return 0; let c = 0; for (const [k, v] of Object.entries(obj)) c += 1 + countAllKeys(v); return c;
}

module.exports = { countAllKeys };
```

[↑ Index](#question-index)

### C258

**Root-to-Leaf Path Sum Equals Target**

**Level:** Easy · [Task, tests & files](exercises/problems/root-to-leaf-path-sum-equals-target.md)

Return true if tree has a root-to-leaf path summing to `target`. Implement `hasPathSum(root, target)` and export `{ hasPathSum }`.

**Solution:**

```js
function hasPathSum(root, target) {
  if(!root) return false; if(!root.left&&!root.right) return root.val===target; return hasPathSum(root.left, target-root.val) || hasPathSum(root.right, target-root.val);
}

module.exports = { hasPathSum };
```

[↑ Index](#question-index)

### C259

**Async Retry With Delay Backoff**

**Level:** Medium · [Task, tests & files](exercises/problems/async-retry-with-delay-backoff.md)

Implement `retryDelay(fn, retries, delayMs)` and export `{ retryDelay }`.

**Solution:**

```js
async function retryDelay(fn, retries, delayMs) {
  return (async()=>{ for(let i=0;;i++){ try{return await fn();}catch(e){ if(i>=retries) throw e; await new Promise(r=>setTimeout(r, delayMs)); } } })();
}

module.exports = { retryDelay };
```

[↑ Index](#question-index)

### C260

**Kth Smallest Value in BST**

**Level:** Medium · [Task, tests & files](exercises/problems/kth-smallest-value-in-bst.md)

Find the `k`th smallest value in BST `{ val, left, right }` using inorder traversal. Implement `kthSmallestBST(root, k)` and export `{ kthSmallestBST }`.

**Solution:**

```js
function kthSmallestBST(root, k) {
  const st=[]; let cur=root; while(cur||st.length){ while(cur){st.push(cur); cur=cur.left;} cur=st.pop(); if(--k===0) return cur.val; cur=cur.right; } return null;
}

module.exports = { kthSmallestBST };
```

[↑ Index](#question-index)

### C261

**Async Map With Order Preservation**

**Level:** Medium · [Task, tests & files](exercises/problems/async-map-with-order-preservation.md)

Implement `mapAsync(arr, fn)` and export `{ mapAsync }`.

**Solution:**

```js
async function mapAsync(arr, fn) {
  return Promise.all(arr.map((x, i) => fn(x, i)));
}

module.exports = { mapAsync };
```

[↑ Index](#question-index)

### C262

**Check Height-Balanced Binary Tree**

**Level:** Easy · [Task, tests & files](exercises/problems/check-height-balanced-binary-tree.md)

Return true if left and right subtrees of every node differ in height by at most 1. Implement `isBalancedTree(root)` and export `{ isBalancedTree }`.

**Solution:**

```js
function isBalancedTree(root) {
  function h(n){ if(!n) return 0; const l=h(n.left); if(l===-1) return -1; const r=h(n.right); if(r===-1||Math.abs(l-r)>1) return -1; return 1+Math.max(l,r); } return h(root)!==-1;
}

module.exports = { isBalancedTree };
```

[↑ Index](#question-index)

### C263

**Debounce Async Function Returning Promise**

**Level:** Hard · [Task, tests & files](exercises/problems/debounce-async-function-returning-promise.md)

Implement `debouncePromise(fn, ms)` and export `{ debouncePromise }`.

**Solution:**

```js
function debouncePromise(fn, ms) {
  let timer, waiters = []; return (...args) => new Promise((resolve, reject) => { clearTimeout(timer); waiters.push({resolve, reject}); timer = setTimeout(async () => { const cur = waiters; waiters = []; try { const v = await fn(...args); cur.forEach(w => w.resolve(v)); } catch (e) { cur.forEach(w => w.reject(e)); } }, ms); });
}

module.exports = { debouncePromise };
```

[↑ Index](#question-index)

### C264

**Maximum Length of Repeated Subarray**

**Level:** Medium · [Task, tests & files](exercises/problems/maximum-length-of-repeated-subarray.md)

Return max length of subarray appearing identically in both `a` and `b`. Implement `findLengthSubarray(a, b)` and export `{ findLengthSubarray }`.

**Solution:**

```js
function findLengthSubarray(a, b) {
  let dp=new Array(b.length+1).fill(0), best=0; for(let i=1;i<=a.length;i++){ const ndp=new Array(b.length+1).fill(0); for(let j=1;j<=b.length;j++) if(a[i-1]===b[j-1]){ndp[j]=dp[j-1]+1; best=Math.max(best,ndp[j]);} dp=ndp; } return best;
}

module.exports = { findLengthSubarray };
```

[↑ Index](#question-index)

### C265

**Implement Stoppable Counter Timer**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-stoppable-counter-timer.md)

Implement `startTick(limit, ms)` and export `{ startTick }`.

**Solution:**

```js
async function startTick(limit, ms) {
  return new Promise((resolve) => { const ticks = []; const id = setInterval(() => { ticks.push(ticks.length + 1); if (ticks.length >= limit) { clearInterval(id); resolve(ticks); } }, ms); });
}

module.exports = { startTick };
```

[↑ Index](#question-index)

### C266

**Delete and Earn Points**

**Level:** Medium · [Task, tests & files](exercises/problems/delete-and-earn-points.md)

Picking value `x` earns `x` points and deletes `x-1` and `x+1`. Maximize points. Implement `deleteAndEarn(nums)` and export `{ deleteAndEarn }`.

**Solution:**

```js
function deleteAndEarn(nums) {
  if(!nums.length) return 0; const max=Math.max(...nums), sum=new Array(max+1).fill(0); for(const n of nums) sum[n]+=n; let p2=0,p1=0; for(const v of sum){ const c=Math.max(p1,p2+v); p2=p1; p1=c; } return p1;
}

module.exports = { deleteAndEarn };
```

[↑ Index](#question-index)

### C267

**Run Initializer Once Per Key**

**Level:** Easy · [Task, tests & files](exercises/problems/run-initializer-once-per-key.md)

Implement `onceByKey(fn)` and export `{ onceByKey }`.

**Solution:**

```js
function onceByKey(fn) {
  const seen = new Map(); return (k, ...rest) => { if (!seen.has(k)) seen.set(k, fn(k, ...rest)); return seen.get(k); };
}

module.exports = { onceByKey };
```

[↑ Index](#question-index)

### C268

**Minimum Perfect Squares Summing to N**

**Level:** Medium · [Task, tests & files](exercises/problems/minimum-perfect-squares-summing-to-n.md)

Return fewest perfect squares (`1, 4, 9, ...`) that sum to `n`. Implement `numSquares(n)` and export `{ numSquares }`.

**Solution:**

```js
function numSquares(n) {
  const dp=new Array(n+1).fill(Infinity); dp[0]=0; for(let i=1;i<=n;i++) for(let s=1;s*s<=i;s++) dp[i]=Math.min(dp[i], dp[i-s*s]+1); return dp[n];
}

module.exports = { numSquares };
```

[↑ Index](#question-index)

### C269

**EventBus Supporting Namespace Prefix**

**Level:** Medium · [Task, tests & files](exercises/problems/eventbus-supporting-namespace-prefix.md)

Implement `createBus()` and export `{ createBus }`.

**Solution:**

```js
function createBus() {
  const subs = []; return { on:(p, cb)=>subs.push({p,cb}), emit:(ev, data)=>subs.forEach(s=>{ if(s.p===ev || (s.p.endsWith('*') && ev.startsWith(s.p.slice(0,-1)))) s.cb(ev, data); }) };
}

module.exports = { createBus };
```

[↑ Index](#question-index)

### C270

**PubSub With Unsubscribe Function**

**Level:** Easy · [Task, tests & files](exercises/problems/pubsub-with-unsubscribe-function.md)

Implement `createPubSub()` and export `{ createPubSub }`.

**Solution:**

```js
function createPubSub() {
  const map = {}; return { sub(ev, fn){ (map[ev] ||= new Set()).add(fn); return ()=>map[ev].delete(fn); }, pub(ev, v){ (map[ev] || []).forEach(fn=>fn(v)); } };
}

module.exports = { createPubSub };
```

[↑ Index](#question-index)

### C271

**Find Kth Largest Distinct String Integer**

**Level:** Easy · [Task, tests & files](exercises/problems/find-kth-largest-distinct-string-integer.md)

Return element with maximum frequency difference (max freq - min freq) in array. Implement `maxMinFreqDiff(nums)` and export `{ maxMinFreqDiff }`.

**Solution:**

```js
function maxMinFreqDiff(nums) {
  if(!nums.length) return 0; const m=new Map(); for(const n of nums) m.set(n,(m.get(n)||0)+1); const vals=[...m.values()]; return Math.max(...vals)-Math.min(...vals);
}

module.exports = { maxMinFreqDiff };
```

[↑ Index](#question-index)

### C272

**Toggle Item Presence in Array**

**Level:** Easy · [Task, tests & files](exercises/problems/toggle-item-presence-in-array.md)

Implement `toggleItem(arr, val)` and export `{ toggleItem }`.

**Solution:**

```js
function toggleItem(arr, val) {
  return arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];
}

module.exports = { toggleItem };
```

[↑ Index](#question-index)

### C273

**Find the Town Judge (Graph In/Out Degree)**

**Level:** Easy · [Task, tests & files](exercises/problems/find-the-town-judge-graph-in-out-degree.md)

Judge trusts nobody (`out=0`) and everyone else trusts judge (`in=n-1`). Find label or -1. Implement `findJudge(n, trust)` and export `{ findJudge }`.

**Solution:**

```js
function findJudge(n, trust) {
  const score=new Array(n+1).fill(0); for(const [a,b] of trust){score[a]--; score[b]++;} for(let i=1;i<=n;i++) if(score[i]===n-1) return i; return -1;
}

module.exports = { findJudge };
```

[↑ Index](#question-index)

### C274

**Move Array Element From Index To Index**

**Level:** Easy · [Task, tests & files](exercises/problems/move-array-element-from-index-to-index.md)

Implement `moveItem(arr, from, to)` and export `{ moveItem }`.

**Solution:**

```js
function moveItem(arr, from, to) {
  const copy = [...arr]; const [item] = copy.splice(from, 1); copy.splice(to, 0, item); return copy;
}

module.exports = { moveItem };
```

[↑ Index](#question-index)

### C275

**Find Center of Star Graph**

**Level:** Easy · [Task, tests & files](exercises/problems/find-center-of-star-graph.md)

Find center node shared across star graph edges in O(1). Implement `findCenter(edges)` and export `{ findCenter }`.

**Solution:**

```js
function findCenter(edges) {
  return edges[0][0]===edges[1][0]||edges[0][0]===edges[1][1] ? edges[0][0] : edges[0][1];
}

module.exports = { findCenter };
```

[↑ Index](#question-index)

### C276

**Group Consecutive Equal Items**

**Level:** Medium · [Task, tests & files](exercises/problems/group-consecutive-equal-items.md)

Implement `groupConsecutive(arr)` and export `{ groupConsecutive }`.

**Solution:**

```js
function groupConsecutive(arr) {
  if (!arr.length) return []; const out=[[arr[0]]]; for(let i=1;i<arr.length;i++){ if(arr[i]===arr[i-1]) out[out.length-1].push(arr[i]); else out.push([arr[i]]); } return out;
}

module.exports = { groupConsecutive };
```

[↑ Index](#question-index)

### C277

**Check If Path Exists in Undirected Graph**

**Level:** Medium · [Task, tests & files](exercises/problems/check-if-path-exists-in-undirected-graph.md)

Determine if valid path exists between `src` and `dst` in `n` vertices. Implement `validPath(n, edges, src, dst)` and export `{ validPath }`.

**Solution:**

```js
function validPath(n, edges, src, dst) {
  const adj=Array.from({length:n},()=>[]); for(const [u,v] of edges){adj[u].push(v);adj[v].push(u);} const seen=new Set([src]), q=[src]; while(q.length){ const u=q.shift(); if(u===dst) return true; for(const v of adj[u]) if(!seen.has(v)){seen.add(v);q.push(v);} } return false;
}

module.exports = { validPath };
```

[↑ Index](#question-index)

### C278

**Count Connected Components (Provinces)**

**Level:** Medium · [Task, tests & files](exercises/problems/count-connected-components-provinces.md)

Count connected city groups from n×n adjacency matrix `isConnected`. Implement `findProvinces(mat)` and export `{ findProvinces }`.

**Solution:**

```js
function findProvinces(mat) {
  const n=mat.length, seen=new Set(); let cnt=0; function dfs(i){ seen.add(i); for(let j=0;j<n;j++) if(mat[i][j]&&!seen.has(j)) dfs(j); } for(let i=0;i<n;i++) if(!seen.has(i)){cnt++; dfs(i);} return cnt;
}

module.exports = { findProvinces };
```

[↑ Index](#question-index)

### C279

**Shortest Path in Binary Matrix**

**Level:** Medium · [Task, tests & files](exercises/problems/shortest-path-in-binary-matrix.md)

Find shortest 8-directional clear (0) path from `(0,0)` to `(n-1,n-1)` or `-1`. Implement `shortestPathBinaryMatrix(grid)` and export `{ shortestPathBinaryMatrix }`.

**Solution:**

```js
function shortestPathBinaryMatrix(grid) {
  const n=grid.length; if(grid[0][0]||grid[n-1][n-1]) return -1; const g=grid.map(r=>[...r]), q=[[0,0,1]]; g[0][0]=1; while(q.length){ const [r,c,d]=q.shift(); if(r===n-1&&c===n-1) return d; for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++){ const nr=r+dr,nc=c+dc; if(nr>=0&&nc>=0&&nr<n&&nc<n&&g[nr][nc]===0){g[nr][nc]=1;q.push([nr,nc,d+1]);} } } return -1;
}

module.exports = { shortestPathBinaryMatrix };
```

[↑ Index](#question-index)

### C280

**Peak Index in a Mountain Array**

**Level:** Easy · [Task, tests & files](exercises/problems/peak-index-in-a-mountain-array.md)

Return peak index `i` of strictly increasing-then-decreasing array. Implement `peakIndexInMountain(arr)` and export `{ peakIndexInMountain }`.

**Solution:**

```js
function peakIndexInMountain(arr) {
  let l=0,r=arr.length-1; while(l<r){ const m=(l+r)>>1; if(arr[m]<arr[m+1]) l=m+1; else r=m; } return l;
}

module.exports = { peakIndexInMountain };
```

[↑ Index](#question-index)

### C281

**Generate Two-Letter Avatar Initials**

**Level:** Easy · [Task, tests & files](exercises/problems/generate-two-letter-avatar-initials.md)

Implement `getInitials(name)` and export `{ getInitials }`.

**Solution:**

```js
function getInitials(name) {
  const parts = String(name).trim().split(/\s+/).filter(Boolean); if (!parts.length) return ''; if (parts.length === 1) return parts[0].slice(0,2).toUpperCase(); return (parts[0][0] + parts[parts.length-1][0]).toUpperCase();
}

module.exports = { getInitials };
```

[↑ Index](#question-index)

### C282

**Single Element in a Sorted Array**

**Level:** Medium · [Task, tests & files](exercises/problems/single-element-in-a-sorted-array.md)

Every element appears twice except one in sorted array. Find it in O(log n). Implement `singleNonDuplicate(nums)` and export `{ singleNonDuplicate }`.

**Solution:**

```js
function singleNonDuplicate(nums) {
  let l=0,r=nums.length-1; while(l<r){ let m=(l+r)>>1; if(m%2) m--; if(nums[m]===nums[m+1]) l=m+2; else r=m; } return nums[l];
}

module.exports = { singleNonDuplicate };
```

[↑ Index](#question-index)

### C283

**Format Number in Indian Rupee Grouping**

**Level:** Easy · [Task, tests & files](exercises/problems/format-number-in-indian-rupee-grouping.md)

Implement `formatInr(num)` and export `{ formatInr }`.

**Solution:**

```js
function formatInr(num) {
  return '₹' + new Intl.NumberFormat('en-IN').format(num);
}

module.exports = { formatInr };
```

[↑ Index](#question-index)

### C284

**Arranging Coins Complete Staircase Rows**

**Level:** Easy · [Task, tests & files](exercises/problems/arranging-coins-complete-staircase-rows.md)

Count complete rows of `1+2+...+k <= n` coins. Implement `arrangeCoins(n)` and export `{ arrangeCoins }`.

**Solution:**

```js
function arrangeCoins(n) {
  let l=0,r=n; while(l<=r){ const m=Math.floor((l+r)/2), need=(m*(m+1))/2; if(need===n) return m; if(need<n) l=m+1; else r=m-1; } return r;
}

module.exports = { arrangeCoins };
```

[↑ Index](#question-index)

### C285

**Collect All Values for a Deep Key**

**Level:** Medium · [Task, tests & files](exercises/problems/collect-all-values-for-a-deep-key.md)

Implement `collectKey(obj, targetKey)` and export `{ collectKey }`.

**Solution:**

```js
function collectKey(obj, targetKey) {
  const out=[]; function walk(x){ if(!x||typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(walk); for(const [k,v] of Object.entries(x)){ if(k===targetKey) out.push(v); walk(v); } } walk(obj); return out;
}

module.exports = { collectKey };
```

[↑ Index](#question-index)

### C286

**Check If N and Its Double Exist**

**Level:** Easy · [Task, tests & files](exercises/problems/check-if-n-and-its-double-exist.md)

Return true if indices `i != j` exist such that `arr[i] == 2 * arr[j]`. Implement `checkIfDoubleExist(arr)` and export `{ checkIfDoubleExist }`.

**Solution:**

```js
function checkIfDoubleExist(arr) {
  const seen=new Set(); for(const x of arr){ if(seen.has(x*2)||(x%2===0&&seen.has(x/2))) return true; seen.add(x); } return false;
}

module.exports = { checkIfDoubleExist };
```

[↑ Index](#question-index)

### C287

**Sort Numeric Array Descending Safely**

**Level:** Easy · [Task, tests & files](exercises/problems/sort-numeric-array-descending-safely.md)

Implement `sortDesc(arr)` and export `{ sortDesc }`.

**Solution:**

```js
function sortDesc(arr) {
  return [...arr].sort((a,b) => b - a);
}

module.exports = { sortDesc };
```

[↑ Index](#question-index)

### C288

**Array Intersection With Frequencies**

**Level:** Easy · [Task, tests & files](exercises/problems/array-intersection-with-frequencies.md)

Return intersection preserving minimum duplicate counts. Implement `intersectMultiset(a, b)` and export `{ intersectMultiset }`.

**Solution:**

```js
function intersectMultiset(a, b) {
  const m=new Map(), out=[]; for(const x of a) m.set(x,(m.get(x)||0)+1); for(const y of b) if(m.get(y)>0){out.push(y); m.set(y,m.get(y)-1);} return out;
}

module.exports = { intersectMultiset };
```

[↑ Index](#question-index)

### C289

**Find Nth Largest Unique Number**

**Level:** Easy · [Task, tests & files](exercises/problems/find-nth-largest-unique-number.md)

Implement `nthLargest(arr, n)` and export `{ nthLargest }`.

**Solution:**

```js
function nthLargest(arr, n) {
  const u = Array.from(new Set(arr)).sort((a,b)=>b-a); return u[n-1] ?? null;
}

module.exports = { nthLargest };
```

[↑ Index](#question-index)

### C290

**Ransom Note Letter Budget**

**Level:** Easy · [Task, tests & files](exercises/problems/ransom-note-letter-budget.md)

Return true if `note` can be constructed from characters of `magazine`. Implement `canConstruct(note, mag)` and export `{ canConstruct }`.

**Solution:**

```js
function canConstruct(note, mag) {
  const cnt={}; for(const c of mag) cnt[c]=(cnt[c]||0)+1; for(const c of note){ if(!cnt[c]) return false; cnt[c]--; } return true;
}

module.exports = { canConstruct };
```

[↑ Index](#question-index)

### C291

**Digital Root (Repeated Digit Sum)**

**Level:** Easy · [Task, tests & files](exercises/problems/digital-root-repeated-digit-sum.md)

Implement `digitalRoot(n)` and export `{ digitalRoot }`.

**Solution:**

```js
function digitalRoot(n) {
  if (n === 0) return 0; return 1 + ((n - 1) % 9);
}

module.exports = { digitalRoot };
```

[↑ Index](#question-index)

### C292

**Count Jewels Inside Stones**

**Level:** Easy · [Task, tests & files](exercises/problems/count-jewels-inside-stones.md)

Count how many characters in `stones` exist in `jewels`. Implement `numJewelsInStones(jewels, stones)` and export `{ numJewelsInStones }`.

**Solution:**

```js
function numJewelsInStones(jewels, stones) {
  const s=new Set(jewels); let c=0; for(const ch of stones) if(s.has(ch)) c++; return c;
}

module.exports = { numJewelsInStones };
```

[↑ Index](#question-index)

### C293

**Fast Integer Power (x^n)**

**Level:** Medium · [Task, tests & files](exercises/problems/fast-integer-power-x-n.md)

Implement `fastPow(x, n)` and export `{ fastPow }`.

**Solution:**

```js
function fastPow(x, n) {
  if (n===0) return 1; if (n<0) return 1/fastPow(x, -n); let res=1, base=x; while(n>0){ if(n%2===1) res*=base; base*=base; n=Math.floor(n/2); } return res;
}

module.exports = { fastPow };
```

[↑ Index](#question-index)

### C294

**Classic FizzBuzz Sequence**

**Level:** Easy · [Task, tests & files](exercises/problems/classic-fizzbuzz-sequence.md)

Return array from `1..n` replacing multiples of 3 (`Fizz`), 5 (`Buzz`), 15 (`FizzBuzz`). Implement `fizzBuzz(n)` and export `{ fizzBuzz }`.

**Solution:**

```js
function fizzBuzz(n) {
  const out=[]; for(let i=1;i<=n;i++) out.push(i%15===0?'FizzBuzz':i%3===0?'Fizz':i%5===0?'Buzz':String(i)); return out;
}

module.exports = { fizzBuzz };
```

[↑ Index](#question-index)

### C295

**Count Primes Strictly Less Than N**

**Level:** Medium · [Task, tests & files](exercises/problems/count-primes-strictly-less-than-n.md)

Use Sieve of Eratosthenes to count primes strictly less than `n`. Implement `countPrimes(n)` and export `{ countPrimes }`.

**Solution:**

```js
function countPrimes(n) {
  if(n<3) return 0; const isP=new Uint8Array(n).fill(1); isP[0]=isP[1]=0; for(let i=2;i*i<n;i++) if(isP[i]) for(let j=i*i;j<n;j+=i) isP[j]=0; let c=0; for(let i=2;i<n;i++) c+=isP[i]; return c;
}

module.exports = { countPrimes };
```

[↑ Index](#question-index)

### C296

**Remove All Adjacent Duplicate Chars**

**Level:** Easy · [Task, tests & files](exercises/problems/remove-all-adjacent-duplicate-chars.md)

Implement `removeAdjDups(s)` and export `{ removeAdjDups }`.

**Solution:**

```js
function removeAdjDups(s) {
  const st=[]; for(const c of s){ if(st[st.length-1]===c) st.pop(); else st.push(c); } return st.join('');
}

module.exports = { removeAdjDups };
```

[↑ Index](#question-index)

### C297

**Check Ugly Number (Only Factors 2, 3, 5)**

**Level:** Easy · [Task, tests & files](exercises/problems/check-ugly-number-only-factors-2-3-5.md)

Return true if positive integer's prime factors only include 2, 3, and 5. Implement `isUgly(n)` and export `{ isUgly }`.

**Solution:**

```js
function isUgly(n) {
  if(n<=0) return false; for(const p of [2,3,5]) while(n%p===0) n/=p; return n===1;
}

module.exports = { isUgly };
```

[↑ Index](#question-index)

### C298

**Implement Split Utility Without Regex**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-split-utility-without-regex.md)

Implement `splitBy(str, sep)` and export `{ splitBy }`.

**Solution:**

```js
function splitBy(str, sep) {
  if (sep==='') return [...str]; const out=[]; let idx=0; while(true){ const found=str.indexOf(sep, idx); if(found===-1){ out.push(str.slice(idx)); break; } out.push(str.slice(idx, found)); idx=found+sep.length; } return out;
}

module.exports = { splitBy };
```

[↑ Index](#question-index)

### C299

**Check Power of Three**

**Level:** Easy · [Task, tests & files](exercises/problems/check-power-of-three.md)

Return true if `n` is an integer power of 3. Implement `isPowerOfThree(n)` and export `{ isPowerOfThree }`.

**Solution:**

```js
function isPowerOfThree(n) {
  if(n<1) return false; while(n%3===0) n/=3; return n===1;
}

module.exports = { isPowerOfThree };
```

[↑ Index](#question-index)

### C300

**Convert Flat Array With parentId To Tree**

**Level:** Hard · [Task, tests & files](exercises/problems/convert-flat-array-with-parentid-to-tree.md)

Implement `buildTree(nodes)` and export `{ buildTree }`.

**Solution:**

```js
function buildTree(nodes) {
  const map={}, roots=[]; nodes.forEach(n=>{ map[n.id]={...n, children:[]}; }); nodes.forEach(n=>{ if(n.parentId==null) roots.push(map[n.id]); else map[n.parentId]?.children.push(map[n.id]); }); return roots;
}

module.exports = { buildTree };
```

[↑ Index](#question-index)

### C301

**Count Pairs With Difference K**

**Level:** Easy · [Task, tests & files](exercises/problems/count-pairs-with-difference-k.md)

Count distinct pairs `(a,b)` with `|a-b| == k`. Implement `countKDifference(nums, k)` and export `{ countKDifference }`.

**Solution:**

```js
function countKDifference(nums, k) {
  let c=0; for(let i=0;i<nums.length;i++) for(let j=i+1;j<nums.length;j++) if(Math.abs(nums[i]-nums[j])===k) c++; return c;
}

module.exports = { countKDifference };
```

[↑ Index](#question-index)

### C302

**Flatten Tree Into Preorder Array**

**Level:** Medium · [Task, tests & files](exercises/problems/flatten-tree-into-preorder-array.md)

Implement `flattenTree(roots)` and export `{ flattenTree }`.

**Solution:**

```js
function flattenTree(roots) {
  const out=[]; function walk(list){ for(const n of list){ out.push(n.id); if(n.children?.length) walk(n.children); } } walk(roots); return out;
}

module.exports = { flattenTree };
```

[↑ Index](#question-index)

### C303

**Check Monotonic Array**

**Level:** Easy · [Task, tests & files](exercises/problems/check-monotonic-array.md)

Return true if array is entirely non-decreasing or non-increasing. Implement `isMonotonic(nums)` and export `{ isMonotonic }`.

**Solution:**

```js
function isMonotonic(nums) {
  let inc=true, dec=true; for(let i=1;i<nums.length;i++){ if(nums[i]>nums[i-1]) dec=false; if(nums[i]<nums[i-1]) inc=false; } return inc||dec;
}

module.exports = { isMonotonic };
```

[↑ Index](#question-index)

### C304

**Find Largest Lucky Integer in Array**

**Level:** Easy · [Task, tests & files](exercises/problems/find-largest-lucky-integer-in-array.md)

Return largest integer whose value equals its frequency, or `-1`. Implement `findLucky(arr)` and export `{ findLucky }`.

**Solution:**

```js
function findLucky(arr) {
  const m=new Map(); for(const x of arr) m.set(x,(m.get(x)||0)+1); let best=-1; for(const [k,v] of m) if(k===v) best=Math.max(best,k); return best;
}

module.exports = { findLucky };
```

[↑ Index](#question-index)

### C305

**Closures Countdown Stepper**

**Level:** Easy · [Task, tests & files](exercises/problems/closures-countdown-stepper.md)

Implement `countdownFrom(n)` and export `{ countdownFrom }`.

**Solution:**

```js
function countdownFrom(n) {
  let cur = n; return () => cur > 0 ? cur-- : 0;
}

module.exports = { countdownFrom };
```

[↑ Index](#question-index)

### C306

**Maximum Units on a Truck (Greedy)**

**Level:** Easy · [Task, tests & files](exercises/problems/maximum-units-on-a-truck-greedy.md)

Given `[boxes, unitsPerBox]`, pick up to `truckSize` boxes maximizing total units. Implement `maximumUnits(boxTypes, truckSize)` and export `{ maximumUnits }`.

**Solution:**

```js
function maximumUnits(boxTypes, truckSize) {
  const s=[...boxTypes].sort((a,b)=>b[1]-a[1]); let units=0, rem=truckSize; for(const [b,u] of s){ const take=Math.min(b,rem); units+=take*u; rem-=take; if(!rem) break; } return units;
}

module.exports = { maximumUnits };
```

[↑ Index](#question-index)

### C307

**Scoped Auto-Incrementing ID Maker**

**Level:** Easy · [Task, tests & files](exercises/problems/scoped-auto-incrementing-id-maker.md)

Implement `idMaker(prefix = 'id')` and export `{ idMaker }`.

**Solution:**

```js
function idMaker(prefix = 'id') {
  let n=0; return () => prefix + '_' + (++n);
}

module.exports = { idMaker };
```

[↑ Index](#question-index)

### C308

**Minimum Time Visiting All 2D Points**

**Level:** Easy · [Task, tests & files](exercises/problems/minimum-time-visiting-all-2d-points.md)

Using horizontal/vertical/diagonal 1-unit steps, compute min time across points. Implement `minTimeToVisitAllPoints(pts)` and export `{ minTimeToVisitAllPoints }`.

**Solution:**

```js
function minTimeToVisitAllPoints(pts) {
  let t=0; for(let i=1;i<pts.length;i++) t+=Math.max(Math.abs(pts[i][0]-pts[i-1][0]), Math.abs(pts[i][1]-pts[i-1][1])); return t;
}

module.exports = { minTimeToVisitAllPoints };
```

[↑ Index](#question-index)

### C309

**Search Nested Objects For Predicate Match**

**Level:** Medium · [Task, tests & files](exercises/problems/search-nested-objects-for-predicate-match.md)

Implement `findDeep(obj, pred)` and export `{ findDeep }`.

**Solution:**

```js
function findDeep(obj, pred) {
  if (pred(obj)) return obj; if (!obj || typeof obj !== 'object') return null; const vals = Array.isArray(obj) ? obj : Object.values(obj); for (const v of vals) { const found = findDeep(v, pred); if (found !== null) return found; } return null;
}

module.exports = { findDeep };
```

[↑ Index](#question-index)

### C310

**Running Prefix Sum of 1D Array**

**Level:** Easy · [Task, tests & files](exercises/problems/running-prefix-sum-of-1d-array.md)

Return cumulative running sum array. Implement `runningSum(nums)` and export `{ runningSum }`.

**Solution:**

```js
function runningSum(nums) {
  let s=0; return nums.map(x=>(s+=x));
}

module.exports = { runningSum };
```

[↑ Index](#question-index)

### C311

**Format Milliseconds to `mm:ss`**

**Level:** Easy · [Task, tests & files](exercises/problems/format-milliseconds-to-mm-ss.md)

Implement `formatMs(ms)` and export `{ formatMs }`.

**Solution:**

```js
function formatMs(ms) {
  const tot = Math.floor(ms/1000); const m = String(Math.floor(tot/60)).padStart(2,'0'); const s = String(tot%60).padStart(2,'0'); return m+':'+s;
}

module.exports = { formatMs };
```

[↑ Index](#question-index)

### C312

**Kids With Greatest Number of Candies**

**Level:** Easy · [Task, tests & files](exercises/problems/kids-with-greatest-number-of-candies.md)

For each kid, return whether `candies[i] + extra >= max(candies)`. Implement `kidsWithCandies(candies, extra)` and export `{ kidsWithCandies }`.

**Solution:**

```js
function kidsWithCandies(candies, extra) {
  const max=Math.max(...candies); return candies.map(c=>c+extra>=max);
}

module.exports = { kidsWithCandies };
```

[↑ Index](#question-index)

### C313

**Symmetric Difference Between Arrays**

**Level:** Easy · [Task, tests & files](exercises/problems/symmetric-difference-between-arrays.md)

Implement `symDiff(a, b)` and export `{ symDiff }`.

**Solution:**

```js
function symDiff(a, b) {
  const sa=new Set(a), sb=new Set(b); return [...a.filter(x=>!sb.has(x)), ...b.filter(x=>!sa.has(x))];
}

module.exports = { symDiff };
```

[↑ Index](#question-index)

### C314

**Shuffle Array `[x1..xn, y1..yn]` Interleaved**

**Level:** Easy · [Task, tests & files](exercises/problems/shuffle-array-x1-xn-y1-yn-interleaved.md)

Interleave first half and second half `[x1, y1, x2, y2, ...]`. Implement `shufflePairs(nums, n)` and export `{ shufflePairs }`.

**Solution:**

```js
function shufflePairs(nums, n) {
  const out=[]; for(let i=0;i<n;i++) out.push(nums[i], nums[i+n]); return out;
}

module.exports = { shufflePairs };
```

[↑ Index](#question-index)

### C315

**Toggle All Booleans in Config Object**

**Level:** Easy · [Task, tests & files](exercises/problems/toggle-all-booleans-in-config-object.md)

Implement `invertFlags(obj)` and export `{ invertFlags }`.

**Solution:**

```js
function invertFlags(obj) {
  const out={}; for(const [k,v] of Object.entries(obj)) out[k] = typeof v==='boolean' ? !v : v; return out;
}

module.exports = { invertFlags };
```

[↑ Index](#question-index)

### C316

**Richest Customer Wealth in 2D Matrix**

**Level:** Easy · [Task, tests & files](exercises/problems/richest-customer-wealth-in-2d-matrix.md)

Return largest row sum across all customer bank accounts. Implement `maximumWealth(accounts)` and export `{ maximumWealth }`.

**Solution:**

```js
function maximumWealth(accounts) {
  return Math.max(0, ...accounts.map(r=>r.reduce((a,b)=>a+b,0)));
}

module.exports = { maximumWealth };
```

[↑ Index](#question-index)

### C317

**Number of Identical Good Pairs**

**Level:** Easy · [Task, tests & files](exercises/problems/number-of-identical-good-pairs.md)

Count pairs `i < j` such that `nums[i] === nums[j]`. Implement `numIdenticalPairs(nums)` and export `{ numIdenticalPairs }`.

**Solution:**

```js
function numIdenticalPairs(nums) {
  const m=new Map(); let ans=0; for(const x of nums){ const c=m.get(x)||0; ans+=c; m.set(x,c+1); } return ans;
}

module.exports = { numIdenticalPairs };
```

[↑ Index](#question-index)

### C318

**Parse HTTP Cookie String Into Object**

**Level:** Easy · [Task, tests & files](exercises/problems/parse-http-cookie-string-into-object.md)

Implement `parseCookies(header)` and export `{ parseCookies }`.

**Solution:**

```js
function parseCookies(header) {
  const out=Object.create(null);
  if (!header) return out;
  for(const p of header.split(';')){
    const idx=p.indexOf('=');if(idx===-1)continue;
    const key=p.slice(0,idx).trim(), raw=p.slice(idx+1).trim();
    if(!key)continue;
    try{out[key]=decodeURIComponent(raw);}catch{out[key]=raw;}
  }
  return out;
}

module.exports = { parseCookies };
```

[↑ Index](#question-index)

### C319

**Check If Sentence Is Pangram**

**Level:** Easy · [Task, tests & files](exercises/problems/check-if-sentence-is-pangram.md)

Return true if string contains every English letter `a..z` at least once. Implement `checkIfPangram(s)` and export `{ checkIfPangram }`.

**Solution:**

```js
function checkIfPangram(s) {
  return new Set(s.toLowerCase().replace(/[^a-z]/g,'')).size === 26;
}

module.exports = { checkIfPangram };
```

[↑ Index](#question-index)

### C320

**Reverse Only Alphabetical Letters**

**Level:** Easy · [Task, tests & files](exercises/problems/reverse-only-alphabetical-letters.md)

Reverse English letters while keeping non-letters in original positions. Implement `reverseOnlyLetters(s)` and export `{ reverseOnlyLetters }`.

**Solution:**

```js
function reverseOnlyLetters(s) {
  const a=s.split(''); const isL=c=>/[a-zA-Z]/.test(c); let l=0,r=a.length-1; while(l<r){ if(!isL(a[l])) l++; else if(!isL(a[r])) r--; else { [a[l],a[r]]=[a[r],a[l]]; l++; r--; } } return a.join('');
}

module.exports = { reverseOnlyLetters };
```

[↑ Index](#question-index)

### C321

**In-Memory Batch Buffer With Flush**

**Level:** Medium · [Task, tests & files](exercises/problems/in-memory-batch-buffer-with-flush.md)

Implement `createBatcher(size)` and export `{ createBatcher }`.

**Solution:**

```js
function createBatcher(size) {
  let buf=[], flushed=[]; return { push(x){ buf.push(x); if(buf.length>=size){ flushed.push(buf); buf=[]; } }, flush(){ if(buf.length){ flushed.push(buf); buf=[]; } return flushed; } };
}

module.exports = { createBatcher };
```

[↑ Index](#question-index)

### C322

**Check String Rotation Match**

**Level:** Easy · [Task, tests & files](exercises/problems/check-string-rotation-match.md)

Return true if `s` can become `goal` after cyclic shifts. Implement `rotateString(s, goal)` and export `{ rotateString }`.

**Solution:**

```js
function rotateString(s, goal) {
  return s.length === goal.length && (s + s).includes(goal);
}

module.exports = { rotateString };
```

[↑ Index](#question-index)

### C323

**Implement O(1) MinStack Helper**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-o-1-minstack-helper.md)

Implement `createMinStack()` and export `{ createMinStack }`.

**Solution:**

```js
function createMinStack() {
  const st=[], mins=[]; return { push(v){ st.push(v); mins.push(mins.length?Math.min(v, mins[mins.length-1]):v); }, pop(){ mins.pop(); return st.pop(); }, min(){ return mins[mins.length-1]; } };
}

module.exports = { createMinStack };
```

[↑ Index](#question-index)

### C324

**Detect Capital Usage Validity**

**Level:** Easy · [Task, tests & files](exercises/problems/detect-capital-usage-validity.md)

Return true if word is all caps, all lowercase, or Titlecase. Implement `detectCapitalUse(w)` and export `{ detectCapitalUse }`.

**Solution:**

```js
function detectCapitalUse(w) {
  return w===w.toUpperCase() || w===w.toLowerCase() || (w[0]===w[0]?.toUpperCase() && w.slice(1)===w.slice(1).toLowerCase());
}

module.exports = { detectCapitalUse };
```

[↑ Index](#question-index)

### C325

**Count Odd Numbers in Interval Range**

**Level:** Easy · [Task, tests & files](exercises/problems/count-odd-numbers-in-interval-range.md)

Count odd integers between inclusive `[low, high]` in O(1). Implement `countOdds(low, high)` and export `{ countOdds }`.

**Solution:**

```js
function countOdds(low, high) {
  return Math.floor((high + 1) / 2) - Math.floor(low / 2);
}

module.exports = { countOdds };
```

[↑ Index](#question-index)

### C326

**Fixed-Size Circular Ring Buffer**

**Level:** Medium · [Task, tests & files](exercises/problems/fixed-size-circular-ring-buffer.md)

Implement `createRingBuffer(cap)` and export `{ createRingBuffer }`.

**Solution:**

```js
function createRingBuffer(cap) {
  const buf = []; return { write(v){ if(buf.length>=cap) buf.shift(); buf.push(v); }, items: ()=>[...buf] };
}

module.exports = { createRingBuffer };
```

[↑ Index](#question-index)

### C327

**Excel Sheet Column Title to Number**

**Level:** Easy · [Task, tests & files](exercises/problems/excel-sheet-column-title-to-number.md)

Convert Excel column header (`A`->1, `AB`->28) to integer. Implement `titleToNumber(col)` and export `{ titleToNumber }`.

**Solution:**

```js
function titleToNumber(col) {
  let ans=0; for(const c of col) ans = ans*26 + (c.charCodeAt(0)-64); return ans;
}

module.exports = { titleToNumber };
```

[↑ Index](#question-index)

### C328

**Mini Reactive Observable Stream**

**Level:** Hard · [Task, tests & files](exercises/problems/mini-reactive-observable-stream.md)

Implement `fromArray(arr)` and export `{ fromArray }`.

**Solution:**

```js
function fromArray(arr) {
  return { map(fn){ return fromArray(arr.map(fn)); }, filter(pred){ return fromArray(arr.filter(pred)); }, subscribe(cb){ arr.forEach(cb); } };
}

module.exports = { fromArray };
```

[↑ Index](#question-index)

### C329

**Hamming Distance Between Two Integers**

**Level:** Easy · [Task, tests & files](exercises/problems/hamming-distance-between-two-integers.md)

Count differing bit positions between integers `x` and `y`. Implement `hammingDistance(x, y)` and export `{ hammingDistance }`.

**Solution:**

```js
function hammingDistance(x, y) {
  let v=x^y, c=0; while(v>0){ c+=v&1; v>>>=1; } return c;
}

module.exports = { hammingDistance };
```

[↑ Index](#question-index)

### C330

**Kebab & Space String to camelCase**

**Level:** Easy · [Task, tests & files](exercises/problems/kebab-space-string-to-camelcase.md)

Implement `camelize(str)` and export `{ camelize }`.

**Solution:**

```js
function camelize(str) {
  return String(str).trim().replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '');
}

module.exports = { camelize };
```

[↑ Index](#question-index)

### C331

**Sort Array By Even-Odd Parity**

**Level:** Easy · [Task, tests & files](exercises/problems/sort-array-by-even-odd-parity.md)

Move all even integers before all odd integers. Implement `sortArrayByParity(nums)` and export `{ sortArrayByParity }`.

**Solution:**

```js
function sortArrayByParity(nums) {
  return [...nums.filter(x=>x%2===0), ...nums.filter(x=>x%2!==0)];
}

module.exports = { sortArrayByParity };
```

[↑ Index](#question-index)

### C332

**Convert camelCase/Space to kebab-case**

**Level:** Easy · [Task, tests & files](exercises/problems/convert-camelcase-space-to-kebab-case.md)

Implement `kebabCase(str)` and export `{ kebabCase }`.

**Solution:**

```js
function kebabCase(str) {
  return String(str).replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[\s_]+/g, '-').toLowerCase();
}

module.exports = { kebabCase };
```

[↑ Index](#question-index)

### C333

**Count Indices Differing From Sorted Order**

**Level:** Easy · [Task, tests & files](exercises/problems/count-indices-differing-from-sorted-order.md)

Count positions where `heights[i]` differs from sorted `heights`. Implement `heightChecker(heights)` and export `{ heightChecker }`.

**Solution:**

```js
function heightChecker(heights) {
  const s=[...heights].sort((a,b)=>a-b); let c=0; for(let i=0;i<heights.length;i++) if(heights[i]!==s[i]) c++; return c;
}

module.exports = { heightChecker };
```

[↑ Index](#question-index)

### C334

**Maximum Product of Two Elements**

**Level:** Easy · [Task, tests & files](exercises/problems/maximum-product-of-two-elements.md)

Choose `i != j` maximizing `(nums[i]-1) * (nums[j]-1)`. Implement `maxProductTwo(nums)` and export `{ maxProductTwo }`.

**Solution:**

```js
function maxProductTwo(nums) {
  let m1=0,m2=0; for(const n of nums){ if(n>m1){m2=m1;m1=n;} else if(n>m2) m2=n; } return (m1-1)*(m2-1);
}

module.exports = { maxProductTwo };
```

[↑ Index](#question-index)

### C335

**Validate 10-Digit Indian Mobile Number**

**Level:** Easy · [Task, tests & files](exercises/problems/validate-10-digit-indian-mobile-number.md)

Implement `isValidIndianMobile(phone)` and export `{ isValidIndianMobile }`.

**Solution:**

```js
function isValidIndianMobile(phone) {
  const digits = String(phone).replace(/[^\d]/g, '').replace(/^91(?=[6-9]\d{9}$)/, '').replace(/^0(?=[6-9]\d{9}$)/, ''); return /^[6-9]\d{9}$/.test(digits);
}

module.exports = { isValidIndianMobile };
```

[↑ Index](#question-index)

### C336

**Find Highest Altitude Prefix Max**

**Level:** Easy · [Task, tests & files](exercises/problems/find-highest-altitude-prefix-max.md)

Given net altitude gains starting from `0`, return highest reached altitude. Implement `largestAltitude(gain)` and export `{ largestAltitude }`.

**Solution:**

```js
function largestAltitude(gain) {
  let cur=0, best=0; for(const g of gain){ cur+=g; best=Math.max(best,cur); } return best;
}

module.exports = { largestAltitude };
```

[↑ Index](#question-index)

### C337

**Count Non-Overlapping Substrings**

**Level:** Easy · [Task, tests & files](exercises/problems/count-non-overlapping-substrings.md)

Implement `countSubstr(str, sub)` and export `{ countSubstr }`.

**Solution:**

```js
function countSubstr(str, sub) {
  if (!sub) return 0; let c=0, i=0; while((i=str.indexOf(sub, i))!==-1){ c++; i+=sub.length; } return c;
}

module.exports = { countSubstr };
```

[↑ Index](#question-index)

### C338

**Sum of All Odd-Length Subarrays**

**Level:** Easy · [Task, tests & files](exercises/problems/sum-of-all-odd-length-subarrays.md)

Compute sum of every contiguous subarray with odd length. Implement `sumOddLengthSubarrays(arr)` and export `{ sumOddLengthSubarrays }`.

**Solution:**

```js
function sumOddLengthSubarrays(arr) {
  const n=arr.length; let ans=0; for(let i=0;i<n;i++) ans += Math.ceil(((i+1)*(n-i))/2) * arr[i]; return ans;
}

module.exports = { sumOddLengthSubarrays };
```

[↑ Index](#question-index)

### C339

**Sum All Numbers Between A and B**

**Level:** Easy · [Task, tests & files](exercises/problems/sum-all-numbers-between-a-and-b.md)

Implement `sumBetween(a, b)` and export `{ sumBetween }`.

**Solution:**

```js
function sumBetween(a, b) {
  const lo=Math.min(a,b), hi=Math.max(a,b); return ((hi - lo + 1) * (lo + hi)) / 2;
}

module.exports = { sumBetween };
```

[↑ Index](#question-index)

### C340

**Minimum Operations to Make Array Strictly Increasing**

**Level:** Easy · [Task, tests & files](exercises/problems/minimum-operations-to-make-array-strictly-increasing.md)

Return min increments (+1) needed so `nums[i] > nums[i-1]`. Implement `minOperationsInc(nums)` and export `{ minOperationsInc }`.

**Solution:**

```js
function minOperationsInc(nums) {
  let ops=0, prev=-Infinity; for(const n of nums){ if(n<=prev){ const nxt=prev+1; ops+=nxt-n; prev=nxt; } else prev=n; } return ops;
}

module.exports = { minOperationsInc };
```

[↑ Index](#question-index)

### C341

**Merge Multiple Arrays Sorted Unique**

**Level:** Easy · [Task, tests & files](exercises/problems/merge-multiple-arrays-sorted-unique.md)

Implement `mergeUniqueSorted(...arrays)` and export `{ mergeUniqueSorted }`.

**Solution:**

```js
function mergeUniqueSorted(...arrays) {
  return Array.from(new Set(arrays.flat())).sort((a,b)=>a-b);
}

module.exports = { mergeUniqueSorted };
```

[↑ Index](#question-index)

### C342

**Maximum Nesting Depth of Parentheses**

**Level:** Easy · [Task, tests & files](exercises/problems/maximum-nesting-depth-of-parentheses.md)

Find max nesting parenthesis depth inside balanced string. Implement `maxDepthParens(s)` and export `{ maxDepthParens }`.

**Solution:**

```js
function maxDepthParens(s) {
  let d=0, best=0; for(const c of s){ if(c==='('){d++; best=Math.max(best,d);} else if(c===')') d--; } return best;
}

module.exports = { maxDepthParens };
```

[↑ Index](#question-index)

### C343

**Resolve Object Values Async**

**Level:** Medium · [Task, tests & files](exercises/problems/resolve-object-values-async.md)

Implement `resolveObjectPromises(obj)` and export `{ resolveObjectPromises }`.

**Solution:**

```js
async function resolveObjectPromises(obj) {
  return Promise.all(Object.entries(obj).map(async ([k, v]) => [k, await v])).then(Object.fromEntries);
}

module.exports = { resolveObjectPromises };
```

[↑ Index](#question-index)

### C344

**Count Items Matching Filter Rule**

**Level:** Easy · [Task, tests & files](exercises/problems/count-items-matching-filter-rule.md)

Count `[type, color, name]` items matching `ruleKey` (`type`/`color`/`name`) == `ruleValue`. Implement `countMatches(items, key, val)` and export `{ countMatches }`.

**Solution:**

```js
function countMatches(items, key, val) {
  const idx={type:0,color:1,name:2}[key]; return items.filter(x=>x[idx]===val).length;
}

module.exports = { countMatches };
```

[↑ Index](#question-index)

### C345

**Check If Two String Arrays Equal**

**Level:** Easy · [Task, tests & files](exercises/problems/check-if-two-string-arrays-equal.md)

Return true if concatenating `word1` equals concatenating `word2`. Implement `arrayStringsAreEqual(w1, w2)` and export `{ arrayStringsAreEqual }`.

**Solution:**

```js
function arrayStringsAreEqual(w1, w2) {
  return w1.join('') === w2.join('');
}

module.exports = { arrayStringsAreEqual };
```

[↑ Index](#question-index)

### C346

**Replace Target Value Deeply in JSON Tree**

**Level:** Medium · [Task, tests & files](exercises/problems/replace-target-value-deeply-in-json-tree.md)

Implement `replaceDeep(node, fromVal, toVal)` and export `{ replaceDeep }`.

**Solution:**

```js
function replaceDeep(node, fromVal, toVal) {
  if (node === fromVal) return toVal; if (!node || typeof node !== 'object') return node; if (Array.isArray(node)) return node.map(x => replaceDeep(x, fromVal, toVal)); const out={}; for(const [k,v] of Object.entries(node)) out[k]=replaceDeep(v, fromVal, toVal); return out;
}

module.exports = { replaceDeep };
```

[↑ Index](#question-index)

### C347

**Truncate Sentence To K Words**

**Level:** Easy · [Task, tests & files](exercises/problems/truncate-sentence-to-k-words.md)

Keep only the first `k` space-separated words. Implement `truncateSentence(s, k)` and export `{ truncateSentence }`.

**Solution:**

```js
function truncateSentence(s, k) {
  return s.split(' ').slice(0, k).join(' ');
}

module.exports = { truncateSentence };
```

[↑ Index](#question-index)

### C348

**Implement Pull-Based Next Stepper**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-pull-based-next-stepper.md)

Implement `createStepper(start, end, step = 1)` and export `{ createStepper }`.

**Solution:**

```js
function createStepper(start, end, step = 1) {
  let cur = start; return () => { if (cur >= end) return { done: true, value: null }; const value = cur; cur += step; return { done: false, value }; };
}

module.exports = { createStepper };
```

[↑ Index](#question-index)

### C349

**Reconstruct Shuffled Indexed Sentence**

**Level:** Easy · [Task, tests & files](exercises/problems/reconstruct-shuffled-indexed-sentence.md)

Reconstruct words ending with 1-based position index (e.g., `is2 sentence4 This1 a3`). Implement `sortSentence(s)` and export `{ sortSentence }`.

**Solution:**

```js
function sortSentence(s) {
  return s.split(' ').sort((a,b)=>a.slice(-1)-b.slice(-1)).map(w=>w.slice(0,-1)).join(' ');
}

module.exports = { sortSentence };
```

[↑ Index](#question-index)

### C350

**List All Leaf Key Paths**

**Level:** Medium · [Task, tests & files](exercises/problems/list-all-leaf-key-paths.md)

Implement `listPaths(obj, prefix = '')` and export `{ listPaths }`.

**Solution:**

```js
function listPaths(obj, prefix = '') {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return prefix ? [prefix] : []; const out=[]; for(const [k,v] of Object.entries(obj)) out.push(...listPaths(v, prefix ? prefix+'.'+k : k)); return out;
}

module.exports = { listPaths };
```

[↑ Index](#question-index)

### C351

**Replace Digits With Shifted Characters**

**Level:** Easy · [Task, tests & files](exercises/problems/replace-digits-with-shifted-characters.md)

Replace odd-indexed digit `d` with character shifted `d` ahead of previous letter. Implement `replaceDigits(s)` and export `{ replaceDigits }`.

**Solution:**

```js
function replaceDigits(s) {
  let out=''; for(let i=0;i<s.length;i++) out += i%2 ? String.fromCharCode(s.charCodeAt(i-1)+Number(s[i])) : s[i]; return out;
}

module.exports = { replaceDigits };
```

[↑ Index](#question-index)

### C352

**Debounce With Manual Flush Method**

**Level:** Medium · [Task, tests & files](exercises/problems/debounce-with-manual-flush-method.md)

Implement `flushDebounce(fn, ms)` and export `{ flushDebounce }`.

**Solution:**

```js
function flushDebounce(fn, ms) {
  let t, lastArgs; const d = (...args) => { lastArgs = args; clearTimeout(t); t = setTimeout(() => { t = null; fn(...lastArgs); }, ms); }; d.flush = () => { if (t) { clearTimeout(t); t = null; fn(...lastArgs); } }; return d;
}

module.exports = { flushDebounce };
```

[↑ Index](#question-index)

### C353

**Remove Adjacent Opposite-Case Pairs**

**Level:** Easy · [Task, tests & files](exercises/problems/remove-adjacent-opposite-case-pairs.md)

Remove adjacent lowercase/uppercase pairs of same letter until none remain. Implement `makeGood(s)` and export `{ makeGood }`.

**Solution:**

```js
function makeGood(s) {
  const st=[]; for(const c of s){ const top=st[st.length-1]; if(top && top!==c && top.toLowerCase()===c.toLowerCase()) st.pop(); else st.push(c); } return st.join('');
}

module.exports = { makeGood };
```

[↑ Index](#question-index)

### C354

**Retry Only When Predicate Allows**

**Level:** Medium · [Task, tests & files](exercises/problems/retry-only-when-predicate-allows.md)

Implement `retryIf(fn, shouldRetry, max)` and export `{ retryIf }`.

**Solution:**

```js
function retryIf(fn, shouldRetry, max) {
  return (async()=>{ for(let i=0;;i++){ try{return await fn();}catch(e){ if(i>=max || !shouldRetry(e)) throw e; } } })();
}

module.exports = { retryIf };
```

[↑ Index](#question-index)

### C355

**Count Strings Using Allowed Alphabet**

**Level:** Easy · [Task, tests & files](exercises/problems/count-strings-using-allowed-alphabet.md)

Count words whose characters all exist inside `allowed`. Implement `countConsistentStrings(allowed, words)` and export `{ countConsistentStrings }`.

**Solution:**

```js
function countConsistentStrings(allowed, words) {
  const set=new Set(allowed); return words.filter(w=>[...w].every(c=>set.has(c))).length;
}

module.exports = { countConsistentStrings };
```

[↑ Index](#question-index)

### C356

**Throttle Preserving Final Trailing Call**

**Level:** Hard · [Task, tests & files](exercises/problems/throttle-preserving-final-trailing-call.md)

Implement `throttleTrailing(fn, ms)` and export `{ throttleTrailing }`.

**Solution:**

```js
function throttleTrailing(fn, ms) {
  let wait=false, queued=null; return function(...args){ if(!wait){ fn.apply(this,args); wait=true; const step=()=>{ if(queued){ const a=queued; queued=null; fn.apply(this,a); setTimeout(step, ms); } else wait=false; }; setTimeout(step, ms); } else queued=args; };
}

module.exports = { throttleTrailing };
```

[↑ Index](#question-index)

### C357

**Find Final Destination City**

**Level:** Easy · [Task, tests & files](exercises/problems/find-final-destination-city.md)

Given `[from, to]` path pairs with no loops, return destination city with no outgoing path. Implement `destCity(paths)` and export `{ destCity }`.

**Solution:**

```js
function destCity(paths) {
  const from=new Set(paths.map(p=>p[0])); for(const [,to] of paths) if(!from.has(to)) return to; return '';
}

module.exports = { destCity };
```

[↑ Index](#question-index)

### C358

**Max 'balloon' Instances From Text**

**Level:** Easy · [Task, tests & files](exercises/problems/max-balloon-instances-from-text.md)

Count max times word `'balloon'` can be formed using letters of `text`. Implement `maxNumberOfBalloons(text)` and export `{ maxNumberOfBalloons }`.

**Solution:**

```js
function maxNumberOfBalloons(text) {
  const c={}; for(const ch of text) c[ch]=(c[ch]||0)+1; return Math.min(c.b||0, c.a||0, Math.floor((c.l||0)/2), Math.floor((c.o||0)/2), c.n||0);
}

module.exports = { maxNumberOfBalloons };
```

[↑ Index](#question-index)

### C359

**Credit Card Luhn Checksum Validator**

**Level:** Medium · [Task, tests & files](exercises/problems/credit-card-luhn-checksum-validator.md)

Validate numeric card string against the Luhn mod-10 checksum algorithm. Implement `isValidLuhn(num)` and export `{ isValidLuhn }`.

**Solution:**

```js
function isValidLuhn(num) {
  const s=String(num).replace(/\D/g,''); if(s.length<2) return false; let sum=0, dbl=false; for(let i=s.length-1;i>=0;i--){ let d=+s[i]; if(dbl){ d*=2; if(d>9) d-=9; } sum+=d; dbl=!dbl; } return sum%10===0;
}

module.exports = { isValidLuhn };
```

[↑ Index](#question-index)

### C360

**Check Three Points Are Non-Collinear**

**Level:** Easy · [Task, tests & files](exercises/problems/check-three-points-are-non-collinear.md)

Return true if 3 `(x, y)` points are distinct and not on one straight line. Implement `isBoomerang(p)` and export `{ isBoomerang }`.

**Solution:**

```js
function isBoomerang(p) {
  return (p[1][0]-p[0][0])*(p[2][1]-p[0][1]) !== (p[2][0]-p[0][0])*(p[1][1]-p[0][1]);
}

module.exports = { isBoomerang };
```

[↑ Index](#question-index)

### C361

**Subtract Sum From Product of Digits**

**Level:** Easy · [Task, tests & files](exercises/problems/subtract-sum-from-product-of-digits.md)

Compute `(product of digits) - (sum of digits)` for integer `n`. Implement `subtractProductAndSum(n)` and export `{ subtractProductAndSum }`.

**Solution:**

```js
function subtractProductAndSum(n) {
  let p=1,s=0; while(n>0){ const d=n%10; p*=d; s+=d; n=Math.floor(n/10); } return p-s;
}

module.exports = { subtractProductAndSum };
```

[↑ Index](#question-index)

### C362

**Maximum Distance Between Adjacent 1 Bits**

**Level:** Easy · [Task, tests & files](exercises/problems/maximum-distance-between-adjacent-1-bits.md)

Return longest distance between consecutive 1 bits in binary representation of `n`. Implement `binaryGap(n)` and export `{ binaryGap }`.

**Solution:**

```js
function binaryGap(n) {
  let last=-1, best=0, idx=0; while(n>0){ if(n&1){ if(last!==-1) best=Math.max(best, idx-last); last=idx; } idx++; n>>>=1; } return best;
}

module.exports = { binaryGap };
```

[↑ Index](#question-index)

### C363

**Parse Single CSV Row Respecting Quotes**

**Level:** Hard · [Task, tests & files](exercises/problems/parse-single-csv-row-respecting-quotes.md)

Split a CSV row by comma while keeping quoted commas intact. Implement `parseCsvLine(line)` and export `{ parseCsvLine }`.

**Solution:**

```js
function parseCsvLine(line) {
  const out=[];let cur='',quoted=false,closed=false;
  for(let i=0;i<line.length;i++){
    const c=line[i];
    if(quoted){
      if(c!=='"')cur+=c;
      else if(line[i+1]==='"'){cur+='"';i++;}
      else{quoted=false;closed=true;}
    } else if(c===','){out.push(cur);cur='';closed=false;}
    else if(closed)throw new SyntaxError('Unexpected character after closing quote');
    else if(c==='"'){if(cur)throw new SyntaxError('Unexpected quote');quoted=true;}
    else cur+=c;
  }
  if(quoted)throw new SyntaxError('Unclosed quote');
  out.push(cur);return out;
}

module.exports = { parseCsvLine };
```

[↑ Index](#question-index)

### C364

**Distribute Candies Max Variety**

**Level:** Easy · [Task, tests & files](exercises/problems/distribute-candies-max-variety.md)

Alice eats `n/2` candies. Return max distinct candy types she can eat. Implement `distributeCandies(candyType)` and export `{ distributeCandies }`.

**Solution:**

```js
function distributeCandies(candyType) {
  return Math.min(new Set(candyType).size, candyType.length / 2);
}

module.exports = { distributeCandies };
```

[↑ Index](#question-index)

### C365

**Parse Key-Value Config String**

**Level:** Medium · [Task, tests & files](exercises/problems/parse-key-value-config-string.md)

Parse lines like `PORT=3000` ignoring `#` comments and blank lines. Implement `parseEnvText(txt)` and export `{ parseEnvText }`.

**Solution:**

```js
function parseEnvText(txt) {
  const out={}; for(const raw of txt.split(/\r?\n/)){ const line=raw.trim(); if(!line||line.startsWith('#')) continue; const idx=line.indexOf('='); if(idx!==-1) out[line.slice(0,idx).trim()]=line.slice(idx+1).trim(); } return out;
}

module.exports = { parseEnvText };
```

[↑ Index](#question-index)

### C366

**Longest Harmonious Subsequence**

**Level:** Easy · [Task, tests & files](exercises/problems/longest-harmonious-subsequence.md)

Find longest subsequence where `max - min === 1`. Implement `findLHS(nums)` and export `{ findLHS }`.

**Solution:**

```js
function findLHS(nums) {
  const m=new Map(); for(const x of nums) m.set(x,(m.get(x)||0)+1); let best=0; for(const [k,v] of m) if(m.has(k+1)) best=Math.max(best, v+m.get(k+1)); return best;
}

module.exports = { findLHS };
```

[↑ Index](#question-index)

### C367

**Validate IPv4 Address Format**

**Level:** Medium · [Task, tests & files](exercises/problems/validate-ipv4-address-format.md)

Verify IPv4 string has 4 decimal octets `0..255` with no leading zeroes. Implement `isValidIPv4(ip)` and export `{ isValidIPv4 }`.

**Solution:**

```js
function isValidIPv4(ip) {
  const parts=String(ip).split('.'); if(parts.length!==4) return false; return parts.every(p=>/^(0|[1-9]\d*)$/.test(p)&&Number(p)<=255);
}

module.exports = { isValidIPv4 };
```

[↑ Index](#question-index)

### C368

**Shortest Subarray Matching Array Degree**

**Level:** Medium · [Task, tests & files](exercises/problems/shortest-subarray-matching-array-degree.md)

Find shortest contiguous subarray sharing maximum frequency degree of `nums`. Implement `findShortestSubArray(nums)` and export `{ findShortestSubArray }`.

**Solution:**

```js
function findShortestSubArray(nums) {
  const cnt=new Map(), first=new Map(); let deg=0, best=0; nums.forEach((n,i)=>{ if(!first.has(n)) first.set(n,i); const c=(cnt.get(n)||0)+1; cnt.set(n,c); if(c>deg){deg=c; best=i-first.get(n)+1;} else if(c===deg) best=Math.min(best, i-first.get(n)+1); }); return best;
}

module.exports = { findShortestSubArray };
```

[↑ Index](#question-index)

### C369

**Validate 3 or 6 Digit Hex Color Code**

**Level:** Easy · [Task, tests & files](exercises/problems/validate-3-or-6-digit-hex-color-code.md)

Return true if string matches `#fff` or `#7c3aed` case-insensitively. Implement `isHexColor(s)` and export `{ isHexColor }`.

**Solution:**

```js
function isHexColor(s) {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(s));
}

module.exports = { isHexColor };
```

[↑ Index](#question-index)

### C370

**Array Partition Maximizing Pair Minimums**

**Level:** Easy · [Task, tests & files](exercises/problems/array-partition-maximizing-pair-minimums.md)

Group `2n` numbers into pairs maximizing sum of pair minimums. Implement `arrayPairSum(nums)` and export `{ arrayPairSum }`.

**Solution:**

```js
function arrayPairSum(nums) {
  const s=[...nums].sort((a,b)=>a-b); let sum=0; for(let i=0;i<s.length;i+=2) sum+=s[i]; return sum;
}

module.exports = { arrayPairSum };
```

[↑ Index](#question-index)

### C371

**Compact Count Formatter (1.2K / 3.4M)**

**Level:** Easy · [Task, tests & files](exercises/problems/compact-count-formatter-1-2k-3-4m.md)

Format count into compact string (`K`, `M`) rounded to 1 decimal. Implement `formatCompact(n)` and export `{ formatCompact }`.

**Solution:**

```js
function formatCompact(n) {
  if(n>=1e6) return Number((n/1e6).toFixed(1))+'M'; if(n>=1e3) return Number((n/1e3).toFixed(1))+'K'; return String(n);
}

module.exports = { formatCompact };
```

[↑ Index](#question-index)

### C372

**Baseball Game Score Stack**

**Level:** Easy · [Task, tests & files](exercises/problems/baseball-game-score-stack.md)

Simulate score ops (`+` sum prev two, `D` double prev, `C` invalidate prev, number add). Implement `calPoints(ops)` and export `{ calPoints }`.

**Solution:**

```js
function calPoints(ops) {
  const st=[]; for(const o of ops){ if(o==='+') st.push(st[st.length-1]+st[st.length-2]); else if(o==='D') st.push(st[st.length-1]*2); else if(o==='C') st.pop(); else st.push(Number(o)); } return st.reduce((a,b)=>a+b,0);
}

module.exports = { calPoints };
```

[↑ Index](#question-index)

### C373

**Crawler Log Folder Depth**

**Level:** Easy · [Task, tests & files](exercises/problems/crawler-log-folder-depth.md)

Compute minimum steps back to main folder given `../`, `./`, `dir/` ops. Implement `minOperationsFolder(logs)` and export `{ minOperationsFolder }`.

**Solution:**

```js
function minOperationsFolder(logs) {
  let d=0; for(const l of logs){ if(l==='../') d=Math.max(0,d-1); else if(l!=='./') d++; } return d;
}

module.exports = { minOperationsFolder };
```

[↑ Index](#question-index)

### C374

**Max Score Splitting Binary String**

**Level:** Easy · [Task, tests & files](exercises/problems/max-score-splitting-binary-string.md)

Split `0`/`1` string into two non-empty halves maximizing zerosLeft + onesRight. Implement `maxScoreSplit(s)` and export `{ maxScoreSplit }`.

**Solution:**

```js
function maxScoreSplit(s) {
  let ones=0; for(const c of s) if(c==='1') ones++; let zeros=0, best=0; for(let i=0;i<s.length-1;i++){ if(s[i]==='0') zeros++; else ones--; best=Math.max(best, zeros+ones); } return best;
}

module.exports = { maxScoreSplit };
```

[↑ Index](#question-index)

### C375

**Min Flips for Alternating Binary String**

**Level:** Easy · [Task, tests & files](exercises/problems/min-flips-for-alternating-binary-string.md)

Find min flips to make `0`/`1` string alternate (`0101...` or `1010...`). Implement `minOperationsAlt(s)` and export `{ minOperationsAlt }`.

**Solution:**

```js
function minOperationsAlt(s) {
  let f0=0; for(let i=0;i<s.length;i++) if(Number(s[i]) !== i%2) f0++; return Math.min(f0, s.length-f0);
}

module.exports = { minOperationsAlt };
```

[↑ Index](#question-index)

### C376

**Count Vowel Strings in Range**

**Level:** Easy · [Task, tests & files](exercises/problems/count-vowel-strings-in-range.md)

Count strings in `[left..right]` starting and ending with a vowel. Implement `vowelStrings(words, l, r)` and export `{ vowelStrings }`.

**Solution:**

```js
function vowelStrings(words, l, r) {
  const v=new Set('aeiou'); let c=0; for(let i=l;i<=r;i++){ const w=words[i]; if(v.has(w[0])&&v.has(w[w.length-1])) c++; } return c;
}

module.exports = { vowelStrings };
```

[↑ Index](#question-index)

### C377

**Implement Array-Backed Min Priority Queue**

**Level:** Medium · [Task, tests & files](exercises/problems/implement-array-backed-min-priority-queue.md)

Support `push(v)` and `pop()` always removing minimum element cleanly. Implement `createMinPQ()` and export `{ createMinPQ }`.

**Solution:**

```js
function createMinPQ() {
  const h=[]; return { push(v){ h.push(v); let i=h.length-1; while(i>0){ const p=(i-1)>>1; if(h[p]<=h[i]) break; [h[p],h[i]]=[h[i],h[p]]; i=p; } }, pop(){ if(!h.length) return null; const top=h[0], last=h.pop(); if(h.length){ h[0]=last; let i=0; while(true){ let l=2*i+1,r=2*i+2,s=i; if(l<h.length&&h[l]<h[s])s=l; if(r<h.length&&h[r]<h[s])s=r; if(s===i)break; [h[i],h[s]]=[h[s],h[i]]; i=s; } } return top; }, size:()=>h.length };
}

module.exports = { createMinPQ };
```

[↑ Index](#question-index)

### C378

**Sum of Unique Elements**

**Level:** Easy · [Task, tests & files](exercises/problems/sum-of-unique-elements.md)

Sum integers appearing exactly once in `nums`. Implement `sumOfUnique(nums)` and export `{ sumOfUnique }`.

**Solution:**

```js
function sumOfUnique(nums) {
  const m=new Map(); for(const x of nums) m.set(x,(m.get(x)||0)+1); let s=0; for(const [k,v] of m) if(v===1) s+=k; return s;
}

module.exports = { sumOfUnique };
```

[↑ Index](#question-index)

### C379

**Implement Bounded Call History Ring**

**Level:** Easy · [Task, tests & files](exercises/problems/implement-bounded-call-history-ring.md)

Keep at most latest `cap` entries via `log(item)` and `recent()`. Implement `createHistory(cap)` and export `{ createHistory }`.

**Solution:**

```js
function createHistory(cap) {
  const arr=[]; return { log(x){ arr.push(x); if(arr.length>cap) arr.shift(); }, recent:()=>[...arr] };
}

module.exports = { createHistory };
```

[↑ Index](#question-index)

### C380

**Element Sum Minus Digit Sum**

**Level:** Easy · [Task, tests & files](exercises/problems/element-sum-minus-digit-sum.md)

Return `|sum(elements) - sum(all digits)|`. Implement `differenceOfSum(nums)` and export `{ differenceOfSum }`.

**Solution:**

```js
function differenceOfSum(nums) {
  let es=0, ds=0; for(let n of nums){ es+=n; while(n>0){ds+=n%10; n=Math.floor(n/10);} } return Math.abs(es-ds);
}

module.exports = { differenceOfSum };
```

[↑ Index](#question-index)

### C381

**Left and Right Sum Differences**

**Level:** Easy · [Task, tests & files](exercises/problems/left-and-right-sum-differences.md)

For each index `i`, compute `|leftSum[i] - rightSum[i]|`. Implement `leftRightDifference(nums)` and export `{ leftRightDifference }`.

**Solution:**

```js
function leftRightDifference(nums) {
  const tot=nums.reduce((a,b)=>a+b,0); let l=0; return nums.map(x=>{ const r=tot-l-x; const d=Math.abs(l-r); l+=x; return d; });
}

module.exports = { leftRightDifference };
```

[↑ Index](#question-index)

### C382

**Invert Object Mapping Key -> Array of Tags**

**Level:** Medium · [Task, tests & files](exercises/problems/invert-object-mapping-key-array-of-tags.md)

Convert `{ u1: ['js','react'], u2: ['js'] }` into `{ js: ['u1','u2'], react: ['u1'] }`. Implement `invertGroups(obj)` and export `{ invertGroups }`.

**Solution:**

```js
function invertGroups(obj) {
  const out={}; for(const [k,list] of Object.entries(obj)) for(const tag of list) (out[tag]||=[]).push(k); return out;
}

module.exports = { invertGroups };
```

[↑ Index](#question-index)

### C383

**Buy Two Chocolates Leaving Non-Negative Money**

**Level:** Easy · [Task, tests & files](exercises/problems/buy-two-chocolates-leaving-non-negative-money.md)

If two cheapest chocolates cost `<= money`, return leftover money; else return `money`. Implement `buyChoco(prices, money)` and export `{ buyChoco }`.

**Solution:**

```js
function buyChoco(prices, money) {
  let m1=Infinity, m2=Infinity; for(const p of prices){ if(p<m1){m2=m1;m1=p;} else if(p<m2) m2=p; } return m1+m2<=money ? money-m1-m2 : money;
}

module.exports = { buyChoco };
```

[↑ Index](#question-index)

### C384

**K Weakest Rows in Binary Matrix**

**Level:** Medium · [Task, tests & files](exercises/problems/k-weakest-rows-in-binary-matrix.md)

Rank matrix rows by number of 1s ascending, tie-breaking by row index. Implement `kWeakestRows(mat, k)` and export `{ kWeakestRows }`.

**Solution:**

```js
function kWeakestRows(mat, k) {
  return mat.map((r,i)=>[r.reduce((a,b)=>a+b,0), i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,k).map(x=>x[1]);
}

module.exports = { kWeakestRows };
```

[↑ Index](#question-index)

### C385

**Build Numeric Frequency Histogram By Bucket Size**

**Level:** Medium · [Task, tests & files](exercises/problems/build-numeric-frequency-histogram-by-bucket-size.md)

Count items grouped into bucket floor intervals (`Math.floor(n/size)*size`). Implement `bucketHistogram(nums, size)` and export `{ bucketHistogram }`.

**Solution:**

```js
function bucketHistogram(nums, size) {
  const out={}; for(const n of nums){ const b=Math.floor(n/size)*size; out[b]=(out[b]||0)+1; } return out;
}

module.exports = { bucketHistogram };
```

[↑ Index](#question-index)

### C386

**Count Negative Numbers in Sorted Matrix**

**Level:** Easy · [Task, tests & files](exercises/problems/count-negative-numbers-in-sorted-matrix.md)

Count negative numbers in row/col descending sorted matrix. Implement `countNegatives(grid)` and export `{ countNegatives }`.

**Solution:**

```js
function countNegatives(grid) {
  let cnt=0, r=0, c=grid[0].length-1; while(r<grid.length&&c>=0){ if(grid[r][c]<0){ cnt+=grid.length-r; c--; } else r++; } return cnt;
}

module.exports = { countNegatives };
```

[↑ Index](#question-index)

### C387

**Compute Weighted Average Value**

**Level:** Easy · [Task, tests & files](exercises/problems/compute-weighted-average-value.md)

Compute weighted average `sum(v * w) / sum(w)` rounded to 2 decimals. Implement `weightedAvg(items)` and export `{ weightedAvg }`.

**Solution:**

```js
function weightedAvg(items) {
  const tw=items.reduce((s,x)=>s+x.w,0); if(!tw) return 0; const sum=items.reduce((s,x)=>s+x.v*x.w,0); return Number((sum/tw).toFixed(2));
}

module.exports = { weightedAvg };
```

[↑ Index](#question-index)

### C388

**Check Toeplitz Diagonal Matrix**

**Level:** Easy · [Task, tests & files](exercises/problems/check-toeplitz-diagonal-matrix.md)

Return true if every top-left to bottom-right diagonal holds identical values. Implement `isToeplitzMatrix(m)` and export `{ isToeplitzMatrix }`.

**Solution:**

```js
function isToeplitzMatrix(m) {
  for(let r=1;r<m.length;r++) for(let c=1;c<m[0].length;c++) if(m[r][c]!==m[r-1][c-1]) return false; return true;
}

module.exports = { isToeplitzMatrix };
```

[↑ Index](#question-index)

### C389

**Lucky Numbers in Matrix (Min Row, Max Col)**

**Level:** Easy · [Task, tests & files](exercises/problems/lucky-numbers-in-matrix-min-row-max-col.md)

Return elements minimum in their row and maximum in their column. Implement `luckyNumbers(m)` and export `{ luckyNumbers }`.

**Solution:**

```js
function luckyNumbers(m) {
  const rowMins=m.map(r=>Math.min(...r)); const out=[]; for(let c=0;c<m[0].length;c++){ let colMax=-Infinity; for(let r=0;r<m.length;r++) colMax=Math.max(colMax,m[r][c]); if(rowMins.includes(colMax)) out.push(colMax); } return out;
}

module.exports = { luckyNumbers };
```

[↑ Index](#question-index)

### C390

**Sliding Window Average Array**

**Level:** Medium · [Task, tests & files](exercises/problems/sliding-window-average-array.md)

Compute averages of each contiguous `k`-length subarray rounded to 2 decimals. Implement `movingAvg(nums, k)` and export `{ movingAvg }`.

**Solution:**

```js
function movingAvg(nums, k) {
  if(k<=0||k>nums.length) return []; let win=0; const out=[]; for(let i=0;i<nums.length;i++){ win+=nums[i]; if(i>=k) win-=nums[i-k]; if(i>=k-1) out.push(Number((win/k).toFixed(2))); } return out;
}

module.exports = { movingAvg };
```

[↑ Index](#question-index)

### C391

**Compute Island Perimeter in Grid**

**Level:** Easy · [Task, tests & files](exercises/problems/compute-island-perimeter-in-grid.md)

Compute total perimeter of connected 1 cells in binary matrix. Implement `islandPerimeter(g)` and export `{ islandPerimeter }`.

**Solution:**

```js
function islandPerimeter(g) {
  let p=0; for(let r=0;r<g.length;r++) for(let c=0;c<g[0].length;c++) if(g[r][c]===1){ p+=4; if(r>0&&g[r-1][c]) p-=2; if(c>0&&g[r][c-1]) p-=2; } return p;
}

module.exports = { islandPerimeter };
```

[↑ Index](#question-index)

### C392

**Reshape Matrix Dimensions Safely**

**Level:** Easy · [Task, tests & files](exercises/problems/reshape-matrix-dimensions-safely.md)

Reshape `m` into `r × c` matrix in row-major order if element count matches, else return original. Implement `matrixReshape(m, r, c)` and export `{ matrixReshape }`.

**Solution:**

```js
function matrixReshape(m, r, c) {
  const flat=m.flat(); if(flat.length!==r*c) return m; const out=[]; for(let i=0;i<flat.length;i+=c) out.push(flat.slice(i,i+c)); return out;
}

module.exports = { matrixReshape };
```

[↑ Index](#question-index)

### C393

**Maximum Words Found in Sentences**

**Level:** Easy · [Task, tests & files](exercises/problems/maximum-words-found-in-sentences.md)

Return max number of space-separated words in any single sentence. Implement `mostWordsFound(sentences)` and export `{ mostWordsFound }`.

**Solution:**

```js
function mostWordsFound(sentences) {
  return Math.max(0, ...sentences.map(s=>s.trim().split(/\s+/).length));
}

module.exports = { mostWordsFound };
```

[↑ Index](#question-index)

### C394

**Goal Parser Interpretation**

**Level:** Easy · [Task, tests & files](exercises/problems/goal-parser-interpretation.md)

Interpret `G`->`G`, `()`->`o`, `(al)`->`al`. Implement `interpretGoal(cmd)` and export `{ interpretGoal }`.

**Solution:**

```js
function interpretGoal(cmd) {
  return cmd.replace(/\(\)/g, 'o').replace(/\(al\)/g, 'al');
}

module.exports = { interpretGoal };
```

[↑ Index](#question-index)

### C395

**Defang IPv4 Address Safely**

**Level:** Easy · [Task, tests & files](exercises/problems/defang-ipv4-address-safely.md)

Replace every `.` in IPv4 string with `[.]`. Implement `defangIPaddr(ip)` and export `{ defangIPaddr }`.

**Solution:**

```js
function defangIPaddr(ip) {
  return ip.split('.').join('[.]');
}

module.exports = { defangIPaddr };
```

[↑ Index](#question-index)

### C396

**Check All 'a' Appear Before 'b'**

**Level:** Easy · [Task, tests & files](exercises/problems/check-all-a-appear-before-b.md)

Return true if every `'a'` comes before every `'b'` in string. Implement `checkABeforeB(s)` and export `{ checkABeforeB }`.

**Solution:**

```js
function checkABeforeB(s) {
  return !s.includes('ba');
}

module.exports = { checkABeforeB };
```

[↑ Index](#question-index)

### C397

**Count Pairs Whose Sum Less Than Target**

**Level:** Easy · [Task, tests & files](exercises/problems/count-pairs-whose-sum-less-than-target.md)

Count `i < j` pairs where `nums[i] + nums[j] < target`. Implement `countPairsLess(nums, target)` and export `{ countPairsLess }`.

**Solution:**

```js
function countPairsLess(nums, target) {
  const s=[...nums].sort((a,b)=>a-b); let l=0,r=s.length-1,c=0; while(l<r){ if(s[l]+s[r]<target){ c+=r-l; l++; } else r--; } return c;
}

module.exports = { countPairsLess };
```

[↑ Index](#question-index)

### C398

**Merge Strings Alternately**

**Level:** Easy · [Task, tests & files](exercises/problems/merge-strings-alternately.md)

Interleave characters from `word1` and `word2`, appending remaining suffix. Implement `mergeAlternately(w1, w2)` and export `{ mergeAlternately }`.

**Solution:**

```js
function mergeAlternately(w1, w2) {
  let out='', n=Math.max(w1.length,w2.length); for(let i=0;i<n;i++){ if(i<w1.length) out+=w1[i]; if(i<w2.length) out+=w2[i]; } return out;
}

module.exports = { mergeAlternately };
```

[↑ Index](#question-index)

### C399

**Reverse Only Vowels of a String**

**Level:** Easy · [Task, tests & files](exercises/problems/reverse-only-vowels-of-a-string.md)

Reverse only vowels `a,e,i,o,u` (upper or lower) in string. Implement `reverseVowels(s)` and export `{ reverseVowels }`.

**Solution:**

```js
function reverseVowels(s) {
  const v=new Set('aeiouAEIOU'), a=s.split(''); let l=0,r=a.length-1; while(l<r){ if(!v.has(a[l])) l++; else if(!v.has(a[r])) r--; else { [a[l],a[r]]=[a[r],a[l]]; l++;r--; } } return a.join('');
}

module.exports = { reverseVowels };
```

[↑ Index](#question-index)

### C400

**Apply Operations to Array (Merge & Shift Zeroes)**

**Level:** Easy · [Task, tests & files](exercises/problems/apply-operations-to-array-merge-shift-zeroes.md)

Double adjacent equals (`nums[i]*=2, nums[i+1]=0`) then push zeroes right. Implement `applyArrayOps(nums)` and export `{ applyArrayOps }`.

**Solution:**

```js
function applyArrayOps(nums) {
  const a=[...nums]; for(let i=0;i<a.length-1;i++) if(a[i]===a[i+1]&&a[i]!==0){a[i]*=2;a[i+1]=0;} const non=a.filter(Boolean); return [...non, ...new Array(a.length-non.length).fill(0)];
}

module.exports = { applyArrayOps };
```

[↑ Index](#question-index)

### C401

**Find First Palindromic String in Array**

**Level:** Easy · [Task, tests & files](exercises/problems/find-first-palindromic-string-in-array.md)

Return the first string inside `words` that reads identically forwards and backwards. Implement `firstPalindrome(words)` and export `{ firstPalindrome }`.

**Solution:**

```js
function firstPalindrome(words) {
  const isP=w=>{let l=0,r=w.length-1;while(l<r)if(w[l++]!==w[r--])return false;return true;}; return words.find(isP) || '';
}

module.exports = { firstPalindrome };
```

[↑ Index](#question-index)

### C402

**Min Difference Between Highest and Lowest of K Scores**

**Level:** Easy · [Task, tests & files](exercises/problems/min-difference-between-highest-and-lowest-of-k-scores.md)

Pick `k` scores minimizing `max - min` difference. Implement `minimumDifferenceK(nums, k)` and export `{ minimumDifferenceK }`.

**Solution:**

```js
function minimumDifferenceK(nums, k) {
  const s=[...nums].sort((a,b)=>a-b); let best=Infinity; for(let i=0;i<=s.length-k;i++) best=Math.min(best, s[i+k-1]-s[i]); return best===Infinity?0:best;
}

module.exports = { minimumDifferenceK };
```

[↑ Index](#question-index)

### C403

**Contains Duplicate Within Distance K**

**Level:** Easy · [Task, tests & files](exercises/problems/contains-duplicate-within-distance-k.md)

Return true if two equal elements have `|i - j| <= k`. Implement `containsNearbyDuplicate(nums, k)` and export `{ containsNearbyDuplicate }`.

**Solution:**

```js
function containsNearbyDuplicate(nums, k) {
  const m=new Map(); for(let i=0;i<nums.length;i++){ if(m.has(nums[i])&&i-m.get(nums[i])<=k) return true; m.set(nums[i],i); } return false;
}

module.exports = { containsNearbyDuplicate };
```

[↑ Index](#question-index)

### C404

**Kth Missing Positive Integer**

**Level:** Medium · [Task, tests & files](exercises/problems/kth-missing-positive-integer.md)

Find the `k`th missing positive integer not present in sorted array. Implement `findKthPositive(arr, k)` and export `{ findKthPositive }`.

**Solution:**

```js
function findKthPositive(arr, k) {
  let l=0,r=arr.length-1; while(l<=r){ const m=(l+r)>>1; if(arr[m]-(m+1)<k) l=m+1; else r=m-1; } return l+k;
}

module.exports = { findKthPositive };
```

[↑ Index](#question-index)

### C405

**Special Array With X Elements >= X**

**Level:** Easy · [Task, tests & files](exercises/problems/special-array-with-x-elements-x.md)

Return `x` if exactly `x` values in `nums` are `>= x`, else `-1`. Implement `specialArray(nums)` and export `{ specialArray }`.

**Solution:**

```js
function specialArray(nums) {
  const s=[...nums].sort((a,b)=>a-b), n=s.length; for(let x=1;x<=n;x++){ const idx=s.findIndex(v=>v>=x); if(idx!==-1 && n-idx===x) return x; } return -1;
}

module.exports = { specialArray };
```

[↑ Index](#question-index)

### C406

**Find Distance Value Between Two Arrays**

**Level:** Easy · [Task, tests & files](exercises/problems/find-distance-value-between-two-arrays.md)

Count elements `x` in `a` where no `y` in `b` satisfies `|x - y| <= d`. Implement `findTheDistanceValue(a, b, d)` and export `{ findTheDistanceValue }`.

**Solution:**

```js
function findTheDistanceValue(a, b, d) {
  return a.filter(x => b.every(y => Math.abs(x - y) > d)).length;
}

module.exports = { findTheDistanceValue };
```

[↑ Index](#question-index)

### C407

**Min Cost Move Chips Same Position**

**Level:** Easy · [Task, tests & files](exercises/problems/min-cost-move-chips-same-position.md)

Moving +/-2 costs 0, +/-1 costs 1. Find minimum cost to stack all chips. Implement `minCostToMoveChips(pos)` and export `{ minCostToMoveChips }`.

**Solution:**

```js
function minCostToMoveChips(pos) {
  let odd=0,even=0; for(const p of pos) if(p%2) odd++; else even++; return Math.min(odd,even);
}

module.exports = { minCostToMoveChips };
```

[↑ Index](#question-index)

### C408

**Maximum 69 Number Flip One Digit**

**Level:** Easy · [Task, tests & files](exercises/problems/maximum-69-number-flip-one-digit.md)

Change at most one `6` to `9` to maximize integer. Implement `maximum69Number(n)` and export `{ maximum69Number }`.

**Solution:**

```js
function maximum69Number(n) {
  return Number(String(n).replace('6', '9'));
}

module.exports = { maximum69Number };
```

[↑ Index](#question-index)

### C409

**Split Balanced L/R Strings**

**Level:** Easy · [Task, tests & files](exercises/problems/split-balanced-l-r-strings.md)

Maximize balanced substrings containing equal `L` and `R` counts. Implement `balancedStringSplit(s)` and export `{ balancedStringSplit }`.

**Solution:**

```js
function balancedStringSplit(s) {
  let bal=0,cnt=0; for(const c of s){ bal += c==='L'?1:-1; if(bal===0) cnt++; } return cnt;
}

module.exports = { balancedStringSplit };
```

[↑ Index](#question-index)

### C410

**Reconstruct Permutation From I/D Pattern**

**Level:** Medium · [Task, tests & files](exercises/problems/reconstruct-permutation-from-i-d-pattern.md)

Given `I` (increase) and `D` (decrease) pattern of length `n`, return valid `0..n` permutation. Implement `diStringMatch(s)` and export `{ diStringMatch }`.

**Solution:**

```js
function diStringMatch(s) {
  let l=0, r=s.length, out=[]; for(const c of s) out.push(c==='I'?l++:r--); out.push(l); return out;
}

module.exports = { diStringMatch };
```

[↑ Index](#question-index)

### C411

**Find Subsequence of Length K With Largest Sum**

**Level:** Easy · [Task, tests & files](exercises/problems/find-subsequence-of-length-k-with-largest-sum.md)

Pick `k` elements preserving original order maximizing total sum. Implement `maxSubsequenceK(nums, k)` and export `{ maxSubsequenceK }`.

**Solution:**

```js
function maxSubsequenceK(nums, k) {
  return nums.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).slice(0,k).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
}

module.exports = { maxSubsequenceK };
```

[↑ Index](#question-index)

### C412

**Sort Integers by Number of 1 Bits**

**Level:** Easy · [Task, tests & files](exercises/problems/sort-integers-by-number-of-1-bits.md)

Sort array ascending by popcount (`1` bits), breaking ties numerically. Implement `sortByBits(arr)` and export `{ sortByBits }`.

**Solution:**

```js
function sortByBits(arr) {
  const bits=n=>{let c=0;while(n){c+=n&1;n>>>=1;}return c;}; return [...arr].sort((a,b)=>bits(a)-bits(b)||a-b);
}

module.exports = { sortByBits };
```

[↑ Index](#question-index)

### C413

**Relative Sort Array by Reference Order**

**Level:** Easy · [Task, tests & files](exercises/problems/relative-sort-array-by-reference-order.md)

Sort `arr1` matching relative order in `arr2`; append remaining elements ascending. Implement `relativeSortArray(a1, a2)` and export `{ relativeSortArray }`.

**Solution:**

```js
function relativeSortArray(a1, a2) {
  const rank=new Map(a2.map((v,i)=>[v,i])); return [...a1].sort((a,b)=>{ const ra=rank.has(a)?rank.get(a):Infinity, rb=rank.has(b)?rank.get(b):Infinity; return ra!==rb ? ra-rb : a-b; });
}

module.exports = { relativeSortArray };
```

[↑ Index](#question-index)

### C414

**Minimum Absolute Difference Pairs**

**Level:** Easy · [Task, tests & files](exercises/problems/minimum-absolute-difference-pairs.md)

Find all sorted pairs `[a, b]` sharing the minimum absolute difference. Implement `minimumAbsDifference(arr)` and export `{ minimumAbsDifference }`.

**Solution:**

```js
function minimumAbsDifference(arr) {
  const s=[...arr].sort((a,b)=>a-b); let min=Infinity, out=[]; for(let i=1;i<s.length;i++){ const d=s[i]-s[i-1]; if(d<min){min=d; out=[[s[i-1],s[i]]];} else if(d===min) out.push([s[i-1],s[i]]); } return out;
}

module.exports = { minimumAbsDifference };
```

[↑ Index](#question-index)

### C415

**Max Product Difference Between Two Pairs**

**Level:** Easy · [Task, tests & files](exercises/problems/max-product-difference-between-two-pairs.md)

Maximize `(a*b) - (c*d)` selecting 4 distinct indices from `nums`. Implement `maxProductDifference(nums)` and export `{ maxProductDifference }`.

**Solution:**

```js
function maxProductDifference(nums) {
  const s=[...nums].sort((a,b)=>a-b), n=s.length; return s[n-1]*s[n-2] - s[0]*s[1];
}

module.exports = { maxProductDifference };
```

[↑ Index](#question-index)

### C416

**Average Value of Even Numbers Divisible By 3**

**Level:** Easy · [Task, tests & files](exercises/problems/average-value-of-even-numbers-divisible-by-3.md)

Return `Math.floor` average of numbers divisible by 6 (even and divisible by 3), else 0. Implement `averageEvenDiv3(nums)` and export `{ averageEvenDiv3 }`.

**Solution:**

```js
function averageEvenDiv3(nums) {
  const f=nums.filter(x=>x%6===0); return f.length ? Math.floor(f.reduce((a,b)=>a+b,0)/f.length) : 0;
}

module.exports = { averageEvenDiv3 };
```

[↑ Index](#question-index)

### C417

**Find Common Characters Across All Words**

**Level:** Easy · [Task, tests & files](exercises/problems/find-common-characters-across-all-words.md)

Return array of characters appearing in every word including duplicates. Implement `commonChars(words)` and export `{ commonChars }`.

**Solution:**

```js
function commonChars(words) {
  let base=[...words[0]]; for(let i=1;i<words.length;i++){ const pool=[...words[i]], next=[]; for(const ch of base){ const idx=pool.indexOf(ch); if(idx!==-1){next.push(ch); pool.splice(idx,1);} } base=next; } return base;
}

module.exports = { commonChars };
```

[↑ Index](#question-index)

### C418

**Most Common Non-Banned Word**

**Level:** Easy · [Task, tests & files](exercises/problems/most-common-non-banned-word.md)

Find most frequent lowercase word in paragraph not present in `banned`. Implement `mostCommonWord(p, banned)` and export `{ mostCommonWord }`.

**Solution:**

```js
function mostCommonWord(p, banned) {
  const ban=new Set(banned.map(w=>w.toLowerCase())), m=new Map(); let best='', max=0; for(const w of p.toLowerCase().match(/[a-z]+/g)||[]){ if(!ban.has(w)){ const c=(m.get(w)||0)+1; m.set(w,c); if(c>max){max=c;best=w;} } } return best;
}

module.exports = { mostCommonWord };
```

[↑ Index](#question-index)

### C419

**Keyboard Row Single-Row Words**

**Level:** Easy · [Task, tests & files](exercises/problems/keyboard-row-single-row-words.md)

Return words typeable using letters of only one American keyboard row. Implement `findWordsRow(words)` and export `{ findWordsRow }`.

**Solution:**

```js
function findWordsRow(words) {
  const rows=[new Set('qwertyuiop'), new Set('asdfghjkl'), new Set('zxcvbnm')]; return words.filter(w=>{ const ls=[...w.toLowerCase()]; return rows.some(r=>ls.every(c=>r.has(c))); });
}

module.exports = { findWordsRow };
```

[↑ Index](#question-index)

### C420

**Reverse Each Word in Sentence Preserving Order**

**Level:** Easy · [Task, tests & files](exercises/problems/reverse-each-word-in-sentence-preserving-order.md)

Reverse characters inside every individual word keeping word order. Implement `reverseWordsChars(s)` and export `{ reverseWordsChars }`.

**Solution:**

```js
function reverseWordsChars(s) {
  return s.split(' ').map(w=>w.split('').reverse().join('')).join(' ');
}

module.exports = { reverseWordsChars };
```

[↑ Index](#question-index)

### C421

**Dominant Index (>= Twice Every Other)**

**Level:** Easy · [Task, tests & files](exercises/problems/dominant-index-twice-every-other.md)

Return index of largest integer if it is `>= 2 * every other`, else `-1`. Implement `dominantIndex(nums)` and export `{ dominantIndex }`.

**Solution:**

```js
function dominantIndex(nums) {
  let max=-Infinity, idx=-1, sec=-Infinity; nums.forEach((n,i)=>{ if(n>max){sec=max; max=n; idx=i;} else if(n>sec) sec=n; }); return max >= 2 * sec ? idx : -1;
}

module.exports = { dominantIndex };
```

[↑ Index](#question-index)

### C422

**Third Distinct Maximum Number**

**Level:** Easy · [Task, tests & files](exercises/problems/third-distinct-maximum-number.md)

Return 3rd distinct max if present, otherwise return overall max. Implement `thirdMax(nums)` and export `{ thirdMax }`.

**Solution:**

```js
function thirdMax(nums) {
  const u=[...new Set(nums)].sort((a,b)=>b-a); return u.length>=3 ? u[2] : u[0];
}

module.exports = { thirdMax };
```

[↑ Index](#question-index)

### C423

**Max Consecutive Ones Streak**

**Level:** Easy · [Task, tests & files](exercises/problems/max-consecutive-ones-streak.md)

Return longest contiguous run of `1`s in binary array. Implement `findMaxConsecutiveOnes(nums)` and export `{ findMaxConsecutiveOnes }`.

**Solution:**

```js
function findMaxConsecutiveOnes(nums) {
  let c=0, best=0; for(const n of nums){ c = n===1 ? c+1 : 0; best=Math.max(best,c); } return best;
}

module.exports = { findMaxConsecutiveOnes };
```

[↑ Index](#question-index)

### C424

**Summary Ranges of Sorted Unique Ints**

**Level:** Medium · [Task, tests & files](exercises/problems/summary-ranges-of-sorted-unique-ints.md)

Format consecutive integer runs as `['a->b', 'c']`. Implement `summaryRanges(nums)` and export `{ summaryRanges }`.

**Solution:**

```js
function summaryRanges(nums) {
  const out=[]; for(let i=0;i<nums.length;i++){ const start=nums[i]; while(i+1<nums.length&&nums[i+1]===nums[i]+1) i++; out.push(start===nums[i] ? String(start) : start+'->'+nums[i]); } return out;
}

module.exports = { summaryRanges };
```

[↑ Index](#question-index)

### C425

**Binary Search Count Target Occurrences**

**Level:** Easy · [Task, tests & files](exercises/problems/binary-search-count-target-occurrences.md)

Count total occurrences of `target` in sorted array in O(log n). Implement `countOccurrencesSorted(nums, target)` and export `{ countOccurrencesSorted }`.

**Solution:**

```js
function countOccurrencesSorted(nums, target) {
  const b=f=>{let l=0,r=nums.length-1,ans=-1;while(l<=r){const m=(l+r)>>1;if(nums[m]===target){ans=m;if(f)r=m-1;else l=m+1;}else if(nums[m]<target)l=m+1;else r=m-1;}return ans;}; const first=b(true); return first===-1?0:b(false)-first+1;
}

module.exports = { countOccurrencesSorted };
```

[↑ Index](#question-index)

### C426

**Integer Break Maximum Product**

**Level:** Medium · [Task, tests & files](exercises/problems/integer-break-maximum-product.md)

Split positive integer `n >= 2` into `k >= 2` positive integers maximizing product. Implement `integerBreak(n)` and export `{ integerBreak }`.

**Solution:**

```js
function integerBreak(n) {
  if(n<=3) return n-1; let p=1; while(n>4){p*=3; n-=3;} return p*n;
}

module.exports = { integerBreak };
```

[↑ Index](#question-index)

### C427

**Check If Two Numbers Have Same Sign**

**Level:** Easy · [Task, tests & files](exercises/problems/check-if-two-numbers-have-same-sign.md)

Return true if non-zero integers `a` and `b` share the same sign using bitwise XOR. Implement `sameSign(a, b)` and export `{ sameSign }`.

**Solution:**

```js
function sameSign(a, b) {
  return (a ^ b) >= 0;
}

module.exports = { sameSign };
```

[↑ Index](#question-index)

### C428

**Check Strict Mountain Array**

**Level:** Easy · [Task, tests & files](exercises/problems/check-strict-mountain-array.md)

Return true if array strictly rises then strictly falls with peak not at ends. Implement `validMountainArray(a)` and export `{ validMountainArray }`.

**Solution:**

```js
function validMountainArray(a) {
  const n=a.length; if(n<3) return false; let i=0; while(i+1<n&&a[i]<a[i+1]) i++; if(i===0||i===n-1) return false; while(i+1<n&&a[i]>a[i+1]) i++; return i===n-1;
}

module.exports = { validMountainArray };
```

[↑ Index](#question-index)

### C429

**Equal Row and Column Pairs**

**Level:** Medium · [Task, tests & files](exercises/problems/equal-row-and-column-pairs.md)

Count `(r, c)` pairs where row `r` equals column `c` identically. Implement `equalPairs(g)` and export `{ equalPairs }`.

**Solution:**

```js
function equalPairs(g) {
  const n=g.length, rm=new Map(); for(const r of g){ const k=r.join(','); rm.set(k,(rm.get(k)||0)+1); } let ans=0; for(let c=0;c<n;c++){ const col=[]; for(let r=0;r<n;r++) col.push(g[r][c]); ans+=rm.get(col.join(','))||0; } return ans;
}

module.exports = { equalPairs };
```

[↑ Index](#question-index)

### C430

**Decode XORed Array**

**Level:** Easy · [Task, tests & files](exercises/problems/decode-xored-array.md)

Given `encoded[i] = arr[i] ^ arr[i+1]` and `first`, reconstruct `arr`. Implement `decodeXor(enc, first)` and export `{ decodeXor }`.

**Solution:**

```js
function decodeXor(enc, first) {
  const res=[first]; for(const x of enc) res.push(res[res.length-1]^x); return res;
}

module.exports = { decodeXor };
```

[↑ Index](#question-index)

### C431

**XOR Operation in Arithmetic Array**

**Level:** Easy · [Task, tests & files](exercises/problems/xor-operation-in-arithmetic-array.md)

Compute XOR of `start + 2*i` for `0 <= i < n`. Implement `xorOperation(n, start)` and export `{ xorOperation }`.

**Solution:**

```js
function xorOperation(n, start) {
  let ans=0; for(let i=0;i<n;i++) ans ^= start + 2*i; return ans;
}

module.exports = { xorOperation };
```

[↑ Index](#question-index)

### C432

**Number of Arithmetic Triplets**

**Level:** Easy · [Task, tests & files](exercises/problems/number-of-arithmetic-triplets.md)

Count triplets in strictly increasing array with constant `diff`. Implement `arithmeticTriplets(nums, diff)` and export `{ arithmeticTriplets }`.

**Solution:**

```js
function arithmeticTriplets(nums, diff) {
  const s=new Set(nums); return nums.filter(x=>s.has(x+diff)&&s.has(x+2*diff)).length;
}

module.exports = { arithmeticTriplets };
```

[↑ Index](#question-index)

### C433

**Numbers Present in At Least Two Arrays**

**Level:** Easy · [Task, tests & files](exercises/problems/numbers-present-in-at-least-two-arrays.md)

Return distinct values present in at least 2 of the 3 arrays. Implement `twoOutOfThree(a, b, c)` and export `{ twoOutOfThree }`.

**Solution:**

```js
function twoOutOfThree(a, b, c) {
  const s1=new Set(a),s2=new Set(b),s3=new Set(c), all=new Set([...s1,...s2,...s3]); return [...all].filter(x=>(s1.has(x)+s2.has(x)+s3.has(x))>=2);
}

module.exports = { twoOutOfThree };
```

[↑ Index](#question-index)

### C434

**Check All Characters Have Equal Frequency**

**Level:** Easy · [Task, tests & files](exercises/problems/check-all-characters-have-equal-frequency.md)

Return true if every occurring character appears the exact same number of times. Implement `areOccurrencesEqual(s)` and export `{ areOccurrencesEqual }`.

**Solution:**

```js
function areOccurrencesEqual(s) {
  const m=new Map(); for(const c of s) m.set(c,(m.get(c)||0)+1); return new Set(m.values()).size <= 1;
}

module.exports = { areOccurrencesEqual };
```

[↑ Index](#question-index)

### C435

**Find Box With Maximum Count**

**Level:** Easy · [Task, tests & files](exercises/problems/find-box-with-maximum-count.md)

Ball `i` (`low..high`) goes to box `digitSum(i)`. Return max balls in any box. Implement `countBalls(low, high)` and export `{ countBalls }`.

**Solution:**

```js
function countBalls(low, high) {
  const m=new Map(); let best=0; for(let i=low;i<=high;i++){ let x=i,s=0; while(x){s+=x%10;x=Math.floor(x/10);} const c=(m.get(s)||0)+1; m.set(s,c); best=Math.max(best,c); } return best;
}

module.exports = { countBalls };
```

[↑ Index](#question-index)

### C436

**Find Nearest Valid Point Sharing X or Y**

**Level:** Easy · [Task, tests & files](exercises/problems/find-nearest-valid-point-sharing-x-or-y.md)

Among points sharing `x` or `y`, return index with smallest Manhattan distance, else `-1`. Implement `nearestValidPoint(x, y, pts)` and export `{ nearestValidPoint }`.

**Solution:**

```js
function nearestValidPoint(x, y, pts) {
  let best=Infinity, idx=-1; pts.forEach(([px,py],i)=>{ if(px===x||py===y){ const d=Math.abs(px-x)+Math.abs(py-y); if(d<best){best=d;idx=i;} } }); return idx;
}

module.exports = { nearestValidPoint };
```

[↑ Index](#question-index)

### C437

**Sign of the Product of an Array**

**Level:** Easy · [Task, tests & files](exercises/problems/sign-of-the-product-of-an-array.md)

Return `1`, `-1`, or `0` for product sign without overflowing. Implement `arraySign(nums)` and export `{ arraySign }`.

**Solution:**

```js
function arraySign(nums) {
  let s=1; for(const n of nums){ if(n===0) return 0; if(n<0) s=-s; } return s;
}

module.exports = { arraySign };
```

[↑ Index](#question-index)

### C438

**Average Salary Excluding Min and Max**

**Level:** Easy · [Task, tests & files](exercises/problems/average-salary-excluding-min-and-max.md)

Compute average excluding lowest and highest unique salary values. Implement `averageSalary(sal)` and export `{ averageSalary }`.

**Solution:**

```js
function averageSalary(sal) {
  const min=Math.min(...sal), max=Math.max(...sal), sum=sal.reduce((a,b)=>a+b,0); return (sum-min-max)/(sal.length-2);
}

module.exports = { averageSalary };
```

[↑ Index](#question-index)

### C439

**Can Form Arithmetic Progression**

**Level:** Easy · [Task, tests & files](exercises/problems/can-form-arithmetic-progression.md)

Return true if array can be rearranged into constant-difference arithmetic sequence. Implement `canMakeAP(arr)` and export `{ canMakeAP }`.

**Solution:**

```js
function canMakeAP(arr) {
  const s=[...arr].sort((a,b)=>a-b), d=s[1]-s[0]; for(let i=2;i<s.length;i++) if(s[i]-s[i-1]!==d) return false; return true;
}

module.exports = { canMakeAP };
```

[↑ Index](#question-index)

### C440

**Sort Matrix Diagonally**

**Level:** Medium · [Task, tests & files](exercises/problems/sort-matrix-diagonally.md)

Sort every top-left to bottom-right diagonal ascending. Implement `diagonalSort(mat)` and export `{ diagonalSort }`.

**Solution:**

```js
function diagonalSort(mat) {
  const R=mat.length, C=mat[0].length, m=new Map(); for(let r=0;r<R;r++) for(let c=0;c<C;c++){ if(!m.has(r-c)) m.set(r-c,[]); m.get(r-c).push(mat[r][c]); } for(const arr of m.values()) arr.sort((a,b)=>b-a); const out=mat.map(r=>[...r]); for(let r=0;r<R;r++) for(let c=0;c<C;c++) out[r][c]=m.get(r-c).pop(); return out;
}

module.exports = { diagonalSort };
```

[↑ Index](#question-index)

### C441

**Maximum Ice Cream Bars With Coins**

**Level:** Medium · [Task, tests & files](exercises/problems/maximum-ice-cream-bars-with-coins.md)

Buy max number of items from `costs` array within `coins` budget. Implement `maxIceCream(costs, coins)` and export `{ maxIceCream }`.

**Solution:**

```js
function maxIceCream(costs, coins) {
  const s=[...costs].sort((a,b)=>a-b); let c=0; for(const p of s){ if(coins<p) break; coins-=p; c++; } return c;
}

module.exports = { maxIceCream };
```

[↑ Index](#question-index)

### C442

**Reduce Array Size to The Half**

**Level:** Medium · [Task, tests & files](exercises/problems/reduce-array-size-to-the-half.md)

Pick minimum distinct numbers whose removal leaves `<= n/2` elements. Implement `minSetSize(arr)` and export `{ minSetSize }`.

**Solution:**

```js
function minSetSize(arr) {
  const m=new Map(); for(const x of arr) m.set(x,(m.get(x)||0)+1); const freqs=[...m.values()].sort((a,b)=>b-a); let removed=0, cnt=0; for(const f of freqs){ removed+=f; cnt++; if(removed>=arr.length/2) return cnt; } return cnt;
}

module.exports = { minSetSize };
```

[↑ Index](#question-index)

### C443

**Partition String Into Disjoint Label Chunks**

**Level:** Medium · [Task, tests & files](exercises/problems/partition-string-into-disjoint-label-chunks.md)

Partition string into max chunks so each letter appears in at most one chunk. Implement `partitionLabels(s)` and export `{ partitionLabels }`.

**Solution:**

```js
function partitionLabels(s) {
  const last={}; for(let i=0;i<s.length;i++) last[s[i]]=i; const out=[]; let start=0, end=0; for(let i=0;i<s.length;i++){ end=Math.max(end, last[s[i]]); if(i===end){ out.push(end-start+1); start=i+1; } } return out;
}

module.exports = { partitionLabels };
```

[↑ Index](#question-index)

### C444

**Boats to Save People (Weight Limit)**

**Level:** Medium · [Task, tests & files](exercises/problems/boats-to-save-people-weight-limit.md)

Each boat carries max 2 people up to `limit`. Return minimum boats needed. Implement `numRescueBoats(people, limit)` and export `{ numRescueBoats }`.

**Solution:**

```js
function numRescueBoats(people, limit) {
  const s=[...people].sort((a,b)=>a-b); let l=0,r=s.length-1, boats=0; while(l<=r){ if(s[l]+s[r]<=limit) l++; r--; boats++; } return boats;
}

module.exports = { numRescueBoats };
```

[↑ Index](#question-index)

### C445

**Remove K Digits to Minimize Number**

**Level:** Medium · [Task, tests & files](exercises/problems/remove-k-digits-to-minimize-number.md)

Remove `k` digits from numeric string leaving smallest possible non-negative number string. Implement `removeKdigits(num, k)` and export `{ removeKdigits }`.

**Solution:**

```js
function removeKdigits(num, k) {
  const st=[]; for(const d of num){ while(k>0&&st.length&&st[st.length-1]>d){st.pop();k--;} st.push(d); } while(k-->0) st.pop(); return st.join('').replace(/^0+/, '') || '0';
}

module.exports = { removeKdigits };
```

[↑ Index](#question-index)

### C446

**Score of Balanced Parentheses**

**Level:** Medium · [Task, tests & files](exercises/problems/score-of-balanced-parentheses.md)

`()`=1, `AB`=A+B, `(A)`=2*A. Compute total score. Implement `scoreOfParentheses(s)` and export `{ scoreOfParentheses }`.

**Solution:**

```js
function scoreOfParentheses(s) {
  const st=[0]; for(const c of s){ if(c==='(') st.push(0); else { const v=st.pop(); st[st.length-1]+=Math.max(2*v, 1); } } return st[0];
}

module.exports = { scoreOfParentheses };
```

[↑ Index](#question-index)

### C447

**Minimum Additions to Make Parentheses Valid**

**Level:** Medium · [Task, tests & files](exercises/problems/minimum-additions-to-make-parentheses-valid.md)

Count minimum `(` or `)` insertions required to balance parentheses string. Implement `minAddToMakeValid(s)` and export `{ minAddToMakeValid }`.

**Solution:**

```js
function minAddToMakeValid(s) {
  let open=0, add=0; for(const c of s){ if(c==='(') open++; else if(open>0) open--; else add++; } return open+add;
}

module.exports = { minAddToMakeValid };
```

[↑ Index](#question-index)

### C448

**Check String Valid By Inserting 'abc'**

**Level:** Medium · [Task, tests & files](exercises/problems/check-string-valid-by-inserting-abc.md)

Return true if string can be formed by repeatedly inserting `'abc'`. Implement `isValidAbc(s)` and export `{ isValidAbc }`.

**Solution:**

```js
function isValidAbc(s) {
  const st=[]; for(const c of s){ st.push(c); if(st.length>=3&&st.slice(-3).join('')==='abc'){st.pop();st.pop();st.pop();} } return st.length===0;
}

module.exports = { isValidAbc };
```

[↑ Index](#question-index)

### C449

**String to Integer (myAtoi)**

**Level:** Medium · [Task, tests & files](exercises/problems/string-to-integer-myatoi.md)

Parse leading whitespace, optional sign, digits, and clamp to 32-bit signed range. Implement `myAtoi(s)` and export `{ myAtoi }`.

**Solution:**

```js
function myAtoi(s) {
  const m = /^\s*([+-]?\d+)/.exec(s); if(!m) return 0; const n = Number(m[1]); return Math.max(-2147483648, Math.min(2147483647, n));
}

module.exports = { myAtoi };
```

[↑ Index](#question-index)

### C450

**Multiply Two Non-Negative Numeric Strings**

**Level:** Medium · [Task, tests & files](exercises/problems/multiply-two-non-negative-numeric-strings.md)

Multiply two arbitrary-length decimal digit strings accurately. Implement `multiplyStrings(a, b)` and export `{ multiplyStrings }`.

**Solution:**

```js
function multiplyStrings(a, b) {
  if(a==='0'||b==='0') return '0'; const res=new Array(a.length+b.length).fill(0); for(let i=a.length-1;i>=0;i--) for(let j=b.length-1;j>=0;j--){ const p=(+a[i])*(+b[j])+res[i+j+1]; res[i+j+1]=p%10; res[i+j]+=Math.floor(p/10); } while(res[0]===0) res.shift(); return res.join('');
}

module.exports = { multiplyStrings };
```

[↑ Index](#question-index)

### C451

**Largest Perimeter Triangle**

**Level:** Easy · [Task, tests & files](exercises/problems/largest-perimeter-triangle.md)

Return largest valid triangle perimeter from 3 side lengths, or 0. Implement `largestPerimeter(nums)` and export `{ largestPerimeter }`.

**Solution:**

```js
function largestPerimeter(nums) {
  const s=[...nums].sort((a,b)=>b-a); for(let i=0;i<s.length-2;i++) if(s[i]<s[i+1]+s[i+2]) return s[i]+s[i+1]+s[i+2]; return 0;
}

module.exports = { largestPerimeter };
```

[↑ Index](#question-index)

### C452

**K-Diff Unique Pairs in Array**

**Level:** Medium · [Task, tests & files](exercises/problems/k-diff-unique-pairs-in-array.md)

Count unique `(a, b)` value pairs with `|a - b| === k` (`k >= 0`). Implement `findPairs(nums, k)` and export `{ findPairs }`.

**Solution:**

```js
function findPairs(nums, k) {
  if(k<0) return 0; const m=new Map(); for(const n of nums) m.set(n,(m.get(n)||0)+1); let cnt=0; for(const [n,v] of m){ if(k===0){ if(v>1) cnt++; } else if(m.has(n+k)) cnt++; } return cnt;
}

module.exports = { findPairs };
```

[↑ Index](#question-index)

### C453

**Subarray Sums Divisible by K**

**Level:** Medium · [Task, tests & files](exercises/problems/subarray-sums-divisible-by-k.md)

Count contiguous subarrays whose sum is divisible by `k`. Implement `subarraysDivByK(nums, k)` and export `{ subarraysDivByK }`.

**Solution:**

```js
function subarraysDivByK(nums, k) {
  const remCnt=new Array(k).fill(0); remCnt[0]=1; let sum=0, ans=0; for(const n of nums){ sum+=n; const r=((sum%k)+k)%k; ans+=remCnt[r]; remCnt[r]++; } return ans;
}

module.exports = { subarraysDivByK };
```

[↑ Index](#question-index)

### C454

**Max Length Equal 0s and 1s Subarray**

**Level:** Medium · [Task, tests & files](exercises/problems/max-length-equal-0s-and-1s-subarray.md)

Find maximum length of contiguous subarray with equal number of 0 and 1. Implement `findMaxLengthBinary(nums)` and export `{ findMaxLengthBinary }`.

**Solution:**

```js
function findMaxLengthBinary(nums) {
  const first=new Map([[0,-1]]); let bal=0, best=0; nums.forEach((n,i)=>{ bal+=n===1?1:-1; if(first.has(bal)) best=Math.max(best, i-first.get(bal)); else first.set(bal,i); }); return best;
}

module.exports = { findMaxLengthBinary };
```

[↑ Index](#question-index)

### C455

**Find All Anagram Start Indices in String**

**Level:** Medium · [Task, tests & files](exercises/problems/find-all-anagram-start-indices-in-string.md)

Return start indices of all anagrams of `p` inside `s`. Implement `findAnagrams(s, p)` and export `{ findAnagrams }`.

**Solution:**

```js
function findAnagrams(s, p) {
  if(s.length<p.length) return []; const need=new Array(26).fill(0), cur=new Array(26).fill(0); for(const c of p) need[c.charCodeAt(0)-97]++; const key=need.join(','), res=[]; for(let i=0;i<s.length;i++){ cur[s.charCodeAt(i)-97]++; if(i>=p.length) cur[s.charCodeAt(i-p.length)-97]--; if(i>=p.length-1&&cur.join(',')===key) res.push(i-p.length+1); } return res;
}

module.exports = { findAnagrams };
```

[↑ Index](#question-index)

### C456

**Permutation in String (Sliding Window)**

**Level:** Medium · [Task, tests & files](exercises/problems/permutation-in-string-sliding-window.md)

Return true if `s2` contains any permutation of `s1`. Implement `checkInclusion(s1, s2)` and export `{ checkInclusion }`.

**Solution:**

```js
function checkInclusion(s1, s2) {
  if(s2.length<s1.length) return false; const need=new Array(26).fill(0), cur=new Array(26).fill(0); for(const c of s1) need[c.charCodeAt(0)-97]++; const t=need.join(','); for(let i=0;i<s2.length;i++){ cur[s2.charCodeAt(i)-97]++; if(i>=s1.length) cur[s2.charCodeAt(i-s1.length)-97]--; if(i>=s1.length-1&&cur.join(',')===t) return true; } return false;
}

module.exports = { checkInclusion };
```

[↑ Index](#question-index)

### C457

**Check Straight Line Through Coordinates**

**Level:** Easy · [Task, tests & files](exercises/problems/check-straight-line-through-coordinates.md)

Check if all `(x, y)` coordinates lie on the same straight line. Implement `checkStraightLine(c)` and export `{ checkStraightLine }`.

**Solution:**

```js
function checkStraightLine(c) {
  const [x0,y0]=c[0], [x1,y1]=c[1]; for(let i=2;i<c.length;i++) if((y1-y0)*(c[i][0]-x0)!==(c[i][1]-y0)*(x1-x0)) return false; return true;
}

module.exports = { checkStraightLine };
```

[↑ Index](#question-index)

### C458

**Longest Mountain Subarray Length**

**Level:** Medium · [Task, tests & files](exercises/problems/longest-mountain-subarray-length.md)

Return length of longest contiguous subarray that strictly increases then strictly decreases (length >= 3). Implement `longestMountain(a)` and export `{ longestMountain }`.

**Solution:**

```js
function longestMountain(a) {
  let best=0, i=1; while(i<a.length-1){ if(a[i]>a[i-1]&&a[i]>a[i+1]){ let l=i-1,r=i+1; while(l>0&&a[l]>a[l-1])l--; while(r<a.length-1&&a[r]>a[r+1])r++; best=Math.max(best,r-l+1); i=r+1; } else i++; } return best;
}

module.exports = { longestMountain };
```

[↑ Index](#question-index)

### C459

**Maximum Nesting Number Grid Row Max**

**Level:** Easy · [Task, tests & files](exercises/problems/maximum-nesting-number-grid-row-max.md)

Repeatedly delete largest element from each row and add maximum deleted per round. Implement `deleteGreatestValue(grid)` and export `{ deleteGreatestValue }`.

**Solution:**

```js
function deleteGreatestValue(grid) {
  const rows=grid.map(r=>[...r].sort((a,b)=>a-b)); let ans=0; for(let c=0;c<rows[0].length;c++) ans+=Math.max(...rows.map(r=>r[c])); return ans;
}

module.exports = { deleteGreatestValue };
```

[↑ Index](#question-index)

### C460

**Triangle Minimum Path Sum**

**Level:** Medium · [Task, tests & files](exercises/problems/triangle-minimum-path-sum.md)

Find minimum top-to-bottom path sum on triangular array where step moves to `i` or `i+1`. Implement `minimumTotalTriangle(tri)` and export `{ minimumTotalTriangle }`.

**Solution:**

```js
function minimumTotalTriangle(tri) {
  const dp=[...tri[tri.length-1]]; for(let r=tri.length-2;r>=0;r--) for(let c=0;c<=r;c++) dp[c]=tri[r][c]+Math.min(dp[c], dp[c+1]); return dp[0];
}

module.exports = { minimumTotalTriangle };
```

[↑ Index](#question-index)

### C461

**Unique Paths II With Obstacles**

**Level:** Medium · [Task, tests & files](exercises/problems/unique-paths-ii-with-obstacles.md)

Count paths from `(0,0)` to bottom-right avoiding `1` obstacle cells. Implement `uniquePathsWithObstacles(g)` and export `{ uniquePathsWithObstacles }`.

**Solution:**

```js
function uniquePathsWithObstacles(g) {
  if(g[0][0]===1) return 0; const cols=g[0].length, dp=new Array(cols).fill(0); dp[0]=1; for(const row of g) for(let c=0;c<cols;c++){ if(row[c]===1) dp[c]=0; else if(c>0) dp[c]+=dp[c-1]; } return dp[cols-1];
}

module.exports = { uniquePathsWithObstacles };
```

[↑ Index](#question-index)

### C462

**Find Nth Ugly Number (Factors 2, 3, 5)**

**Level:** Medium · [Task, tests & files](exercises/problems/find-nth-ugly-number-factors-2-3-5.md)

Compute the `n`th ugly number (`1, 2, 3, 4, 5, 6, 8, ...`). Implement `nthUglyNumber(n)` and export `{ nthUglyNumber }`.

**Solution:**

```js
function nthUglyNumber(n) {
  const u=new Array(n); u[0]=1; let i2=0,i3=0,i5=0; for(let i=1;i<n;i++){ const nxt=Math.min(u[i2]*2, u[i3]*3, u[i5]*5); u[i]=nxt; if(nxt===u[i2]*2)i2++; if(nxt===u[i3]*3)i3++; if(nxt===u[i5]*5)i5++; } return u[n-1];
}

module.exports = { nthUglyNumber };
```

[↑ Index](#question-index)

### C463

**Maximal Square of 1s Area in Binary Matrix**

**Level:** Medium · [Task, tests & files](exercises/problems/maximal-square-of-1s-area-in-binary-matrix.md)

Find area of largest square containing only `1`s in 2D binary matrix. Implement `maximalSquare(m)` and export `{ maximalSquare }`.

**Solution:**

```js
function maximalSquare(m) {
  const R=m.length,C=m[0].length; let dp=new Array(C+1).fill(0), best=0; for(let r=1;r<=R;r++){ const ndp=new Array(C+1).fill(0); for(let c=1;c<=C;c++) if(m[r-1][c-1]==='1'){ ndp[c]=1+Math.min(dp[c], ndp[c-1], dp[c-1]); best=Math.max(best, ndp[c]); } dp=ndp; } return best*best;
}

module.exports = { maximalSquare };
```

[↑ Index](#question-index)

### C464

**Longest Palindromic Subsequence Length**

**Level:** Medium · [Task, tests & files](exercises/problems/longest-palindromic-subsequence-length.md)

Return length of longest subsequence of `s` that is a palindrome. Implement `longestPalindromeSubseq(s)` and export `{ longestPalindromeSubseq }`.

**Solution:**

```js
function longestPalindromeSubseq(s) {
  const n=s.length; let dp=new Array(n).fill(0); for(let i=n-1;i>=0;i--){ const ndp=new Array(n).fill(0); ndp[i]=1; for(let j=i+1;j<n;j++) ndp[j]=s[i]===s[j]?2+dp[j-1]:Math.max(dp[j],ndp[j-1]); dp=ndp; } return dp[n-1];
}

module.exports = { longestPalindromeSubseq };
```

[↑ Index](#question-index)

### C465

**Letter Combinations of a Phone Number**

**Level:** Medium · [Task, tests & files](exercises/problems/letter-combinations-of-a-phone-number.md)

Return all letter combinations represented by keypad digits `2..9`. Implement `letterCombinations(digits)` and export `{ letterCombinations }`.

**Solution:**

```js
function letterCombinations(digits) {
  if(!digits) return []; const map={2:'abc',3:'def',4:'ghi',5:'jkl',6:'mno',7:'pqrs',8:'tuv',9:'wxyz'}; let out=['']; for(const d of digits){ const next=[]; for(const p of out) for(const c of map[d]) next.push(p+c); out=next; } return out;
}

module.exports = { letterCombinations };
```

[↑ Index](#question-index)

### C466

**Coin Change II (Number of Combinations)**

**Level:** Medium · [Task, tests & files](exercises/problems/coin-change-ii-number-of-combinations.md)

Count number of combinations making up `amount` using infinite coins. Implement `coinWays(amount, coins)` and export `{ coinWays }`.

**Solution:**

```js
function coinWays(amount, coins) {
  const dp=new Array(amount+1).fill(0); dp[0]=1; for(const c of coins) for(let a=c;a<=amount;a++) dp[a]+=dp[a-c]; return dp[amount];
}

module.exports = { coinWays };
```

[↑ Index](#question-index)

### C467

**Count Connected Components in Undirected Graph**

**Level:** Medium · [Task, tests & files](exercises/problems/count-connected-components-in-undirected-graph.md)

Given `n` vertices and undirected edges, return connected components count. Implement `countComponents(n, edges)` and export `{ countComponents }`.

**Solution:**

```js
function countComponents(n, edges) {
  const p=Array.from({length:n},(_,i)=>i); const find=x=>p[x]===x?x:(p[x]=find(p[x])); let comp=n; for(const [u,v] of edges){ const pu=find(u),pv=find(v); if(pu!==pv){p[pu]=pv;comp--;} } return comp;
}

module.exports = { countComponents };
```

[↑ Index](#question-index)

### C468

**Check If Undirected Graph Is Bipartite**

**Level:** Medium · [Task, tests & files](exercises/problems/check-if-undirected-graph-is-bipartite.md)

Return true if adjacency list graph nodes can be 2-colored cleanly. Implement `isBipartite(adj)` and export `{ isBipartite }`.

**Solution:**

```js
function isBipartite(adj) {
  const n=adj.length, col=new Array(n).fill(0); for(let i=0;i<n;i++)if(col[i]===0){ col[i]=1; const q=[i]; while(q.length){ const u=q.shift(); for(const v of adj[u]){ if(col[v]===col[u])return false; if(col[v]===0){col[v]=-col[u];q.push(v);} } } } return true;
}

module.exports = { isBipartite };
```

[↑ Index](#question-index)

### C469

**Sum All Node Values in Binary Tree**

**Level:** Easy · [Task, tests & files](exercises/problems/sum-all-node-values-in-binary-tree.md)

Compute sum of every node `.val` inside binary tree. Implement `sumTreeVals(root)` and export `{ sumTreeVals }`.

**Solution:**

```js
function sumTreeVals(root) {
  if(!root)return 0; return root.val + sumTreeVals(root.left) + sumTreeVals(root.right);
}

module.exports = { sumTreeVals };
```

[↑ Index](#question-index)

### C470

**Binary Tree Right Side View**

**Level:** Medium · [Task, tests & files](exercises/problems/binary-tree-right-side-view.md)

Return values visible from the right side top-to-bottom. Implement `rightSideView(root)` and export `{ rightSideView }`.

**Solution:**

```js
function rightSideView(root) {
  if(!root)return []; const q=[root],out=[]; while(q.length){ const sz=q.length; for(let i=0;i<sz;i++){ const n=q.shift(); if(i===sz-1)out.push(n.val); if(n.left)q.push(n.left); if(n.right)q.push(n.right); } } return out;
}

module.exports = { rightSideView };
```

[↑ Index](#question-index)

<!-- SAME-PAGE:ANSWERS:END -->
