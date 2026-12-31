# JavaScript Interview Questions & Coding Practice — 2027 Edition

<p align="center">
  <strong>Mohit Decodes · Free Coding for All</strong><br>
  Beginner to Advanced · JavaScript · Browser APIs · Async · DSA
</p>

[![Mohit Decodes YouTube channel](assets/mohit-decodes-youtube-banner.jpg)](https://www.youtube.com/@MohitDecodes)

**1,044 interview preparation items**: 448 original theory answers + 126 executable output-prediction questions + 470 selected, tested coding exercises. No repeated numeric variants counted as separate questions by the exercise importer.

Every English question includes English reasoning, relevant code/output, then Roman-script Hinglish. Educational interview preparation; no employer question claims.

## Learning resources

- [**Complete question and coding index — all 1,044 items**](#question-index)
- [Theory chapters — 448 questions](#interview-theory)
- [Expanded code & diagram library (all chapter READMEs)](readmes/README.md)
- [Output prediction — 126 exercises](output-prediction/README.md)
- [Coding — 470 challenges](exercises/README.md)
- [30-day interview plan](STUDY-PLAN.md)
- [Coverage, provenance and limitations](SOURCES.md)
- [Contribute a correction or original example](CONTRIBUTING.md) · [Good first issues](https://github.com/mohitdjcet/Javascript-interview-questions/labels/good%20first%20issue)

## More Mohit Decodes interview guides

[React](https://github.com/mohitdjcet/reactjs-Interview-questions) · [Node.js](https://github.com/mohitdjcet/nodejs-Interview-questions) · [Java](https://github.com/mohitdjcet/java-interview-question) · [Python](https://github.com/mohitdjcet/python-interview-question) · [Angular](https://github.com/mohitdjcet/angular-interview-questions)

## Interview theory

Chapter library: original bilingual use cases, pitfalls, output reasoning and 1,428 worked coding fixtures. This root includes compact answers, 126 output snippets, 102 tested theory illustrations, five concept diagrams and 105 complete coding solutions are inline here. Coding items link to complete solutions, fixtures and starter files. Search with Ctrl/Cmd+F. Levels are study suggestions.

| Chapter | Questions |
|---|---:|
| [Language Fundamentals](questions/01-language-fundamentals.md) · [Deep dive](readmes/theory/01-language-fundamentals/README.md) | 30 |
| [Type Conversion](questions/02-type-conversion.md) · [Deep dive](readmes/theory/02-type-conversion/README.md) | 18 |
| [Functions Closures](questions/03-functions-closures.md) · [Deep dive](readmes/theory/03-functions-closures/README.md) | 27 |
| [Objects Prototypes](questions/04-objects-prototypes.md) · [Deep dive](readmes/theory/04-objects-prototypes/README.md) | 25 |
| [Classes Inheritance](questions/05-classes-inheritance.md) · [Deep dive](readmes/theory/05-classes-inheritance/README.md) | 15 |
| [Arrays Collections](questions/06-arrays-collections.md) · [Deep dive](readmes/theory/06-arrays-collections/README.md) | 35 |
| [Numbers Bigint Math](questions/07-numbers-bigint-math.md) · [Deep dive](readmes/theory/07-numbers-bigint-math/README.md) | 16 |
| [Strings Unicode RegExp](questions/08-strings-unicode-regexp.md) · [Deep dive](readmes/theory/08-strings-unicode-regexp/README.md) | 22 |
| [Promises Async](questions/09-promises-async.md) · [Deep dive](readmes/theory/09-promises-async/README.md) | 25 |
| [Event Loop Concurrency](questions/10-event-loop-concurrency.md) · [Deep dive](readmes/theory/10-event-loop-concurrency/README.md) | 18 |
| [Modules Build Tooling](questions/11-modules-build-tooling.md) · [Deep dive](readmes/theory/11-modules-build-tooling/README.md) | 18 |
| [Iterators Generators](questions/12-iterators-generators.md) · [Deep dive](readmes/theory/12-iterators-generators/README.md) | 14 |
| [Date Intl Json](questions/13-date-intl-json.md) · [Deep dive](readmes/theory/13-date-intl-json/README.md) | 16 |
| [DOM Events](questions/14-dom-events.md) · [Deep dive](readmes/theory/14-dom-events/README.md) | 29 |
| [Network Browser Storage](questions/15-network-browser-storage.md) · [Deep dive](readmes/theory/15-network-browser-storage/README.md) | 26 |
| [Security](questions/16-security.md) · [Deep dive](readmes/theory/16-security/README.md) | 20 |
| [Performance Memory](questions/17-performance-memory.md) · [Deep dive](readmes/theory/17-performance-memory/README.md) | 18 |
| [Testing Debugging](questions/18-testing-debugging.md) · [Deep dive](readmes/theory/18-testing-debugging/README.md) | 19 |
| [System Design Practices](questions/19-system-design-practices.md) · [Deep dive](readmes/theory/19-system-design-practices/README.md) | 20 |
| [Modern Ecmascript](questions/20-modern-ecmascript.md) · [Deep dive](readmes/theory/20-modern-ecmascript/README.md) | 25 |
| [Browser Runtime Scenarios](questions/21-browser-runtime-scenarios.md) · [Deep dive](readmes/theory/21-browser-runtime-scenarios/README.md) | 12 |

<!-- SAME-PAGE:INDEX:START -->
## Question index

**1,044 questions and practice items** · Select any question below to jump directly to its visible answer **on this README page**.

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
- [O126. Inherited getter with explicit receiver](#o126)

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
- [C259. Async Retry With Fixed Delay](#c259)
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
- [C271. Maximum Difference Between Observed Frequencies](#c271)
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
- [C459. Delete Row Maxima and Sum Round Maximums](#c459)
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

Theory + output difficulty: 65 beginner, 403 intermediate, 106 advanced. Coding tasks have their own source difficulty labels and executable fixtures.

## What is current in this edition?

As of **29 December 2026**, the annual standard is [ECMAScript 2026 / ECMA-262 17th edition](https://ecma-international.org/publications-and-standards/standards/ecma-262/), published June 2026. [TC39's rolling draft](https://tc39.es/ecma262/) is a different, evolving document currently labeled ECMAScript 2027. Publication does not imply universal runtime support. See [official specification archive](https://tc39.es/ecma262/2026/) and [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide).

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

English and Hinglish explanations are expanded for direct navigation. Code examples are embedded wherever the root file has space. Every coding question links to a rendered section containing its complete inline solution, explanation and fixture links.

[↑ Index](#question-index)

## Answers · 01. Language Fundamentals

[↑ Index](#question-index)

### Q001

**What distinguishes JavaScript from ECMAScript?**

**English:** ECMAScript is the language specification; JavaScript is an implementation that may also expose host capabilities. DOM and timers belong to host APIs rather than the core specification.

**Hinglish:** ECMAScript language ke rules define karta hai, JavaScript un rules ko implement karti hai. DOM aur setTimeout jaise features browser ya runtime se aate hain.

### Q002

**Which values are primitives?**

**English:** Undefined, null, boolean, number, bigint, string and symbol are primitive values. All remaining language values are objects, including functions; primitive strings are immutable.

**Hinglish:** Primitive values undefined, null, boolean, number, bigint, string aur symbol hain. Function bhi object hai; string ko directly mutate nahi kar sakte.

### Q003

**Why is JS dynamically typed?**

**English:** A binding does not declare a fixed runtime type. It can refer to a number on one assignment and an object on the next; operations inspect runtime value types.

**Hinglish:** JS mein variable ka type permanently fix nahi hota. Jaise pehle x mein 5 aur baad mein 'hello' assign kar sakte hain.

### Q004

**Why does typeof null return object?**

**English:** It is a retained legacy behavior. Null has its own primitive type in the language; use value === null for a null test.

**Hinglish:** typeof null ka 'object' result purana compatibility behavior hai. Null actually primitive hai; usko check karne ke liye x === null use karo.

### Q005

**How should you check for an array?**

**English:** Array.isArray(value) checks the array brand and works across realms. instanceof Array can fail when an array originated in another window or iframe.

**Hinglish:** Array.isArray(x) actual array ko identify karta hai, doosre iframe se aaye array ko bhi. instanceof Array doosre realm mein fail ho sakta hai.

### Q006

**What does typeof a function yield?**

**English:** It returns the string function for callable objects. Functions are nevertheless objects and may have own properties and prototypes.

**Hinglish:** Callable object ke liye typeof 'function' deta hai. Fir bhi function ke properties ho sakte hain, kyunki woh object bhi hai.

### Q007

**Why can a const object still be modified?**

**English:** Const restricts reassignment of the binding, not mutation of the referenced object. Object.freeze is a separate, shallow protection.

**Illustration:** Freeze shallow mutation

```js
const a = Object.freeze({ nested: { x: 1 } });
a.nested.x = 9;
return [Object.isFrozen(a), a.nested.x];
```

**Expected JSON:** [true,9]

[Chapter](readmes/theory/01-language-fundamentals/README.md#q007)

**Hinglish:** const sirf binding ko reassign hone se rokta hai; object ke andar ki property badal sakti hai. Freeze alag operation hai aur shallow hota hai.

### Q008

**What scope does var create?**

**English:** In a function it belongs to the whole function; an ordinary block does not constrain it. At script top level, global environment rules apply, unlike module top level.

**Hinglish:** var ka scope nearest function ya script global environment hota hai, simple braces ka block nahi. Module mein top-level var module-scoped hai.

### Q009

**How does let differ from var in loops?**

**English:** Let scoped to a loop can create a distinct binding per iteration, so callbacks capture individual values. Var has one shared function-scoped binding.

**Illustration:** Loop lexical bindings

```js
const v = [],
  l = [];
for (var i = 0; i < 3; i++) {
  v.push(() => i);
}
for (let j = 0; j < 3; j++) {
  l.push(() => j);
}
return [v.map((f) => f()), l.map((f) => f())];
```

**Expected JSON:** [[3,3,3],[0,1,2]]

[Chapter](readmes/theory/01-language-fundamentals/README.md#q009)

**Hinglish:** Loop ke har iteration mein let ki nayi binding mil sakti hai, isliye closure sahi iteration value padhta hai. var ek hi binding share karta hai.

### Q010

**What is the temporal dead zone?**

**English:** A lexical binding exists once its scope starts but is inaccessible until its declaration initializes it. Access before initialization throws ReferenceError, even with typeof on that binding.

**Illustration:** TDZ under typeof

```js
let out;
try {
  {
    out = typeof n;
    let n = 1;
  }
} catch (e) {
  out = e.name;
}
return out;
```

**Expected JSON:** "ReferenceError"

[Chapter](readmes/theory/01-language-fundamentals/README.md#q010)

**Hinglish:** let aur const block mein declare toh hote hain, lekin initialization se pehle access karoge toh ReferenceError milega. Isi interval ko TDZ kehte hain.

### Q011

**What happens if you read a var before assignment?**

**English:** The declaration is initialized with undefined before statements execute, but the assignment still occurs where written.

**Hinglish:** var binding execution se pehle undefined se initialize hoti hai. Assignment se pehle use read karne par undefined milega, assigned value nahi.

### Q012

**What is declaration instantiation?**

**English:** The engine establishes bindings before evaluating the corresponding statement sequence. Different declaration forms initialize those bindings at different moments; it is not a source-code rewrite.

**Hinglish:** Code evaluate hone se pehle engine declarations ke liye bindings prepare karta hai. Function, var aur lexical declarations ka initialization behavior alag hai.

### Q013

**When does a ReferenceError differ from a TypeError?**

**English:** An unresolved or uninitialized binding causes ReferenceError. Applying an operation to an unsuitable value, such as calling a number, usually causes TypeError.

**Hinglish:** Naam resolve nahi hua ya TDZ mein hai toh ReferenceError. Value mil gayi lekin operation invalid hai, jaise null.foo, toh TypeError.

### Q014

**Why can typeof undeclaredName be safe?**

**English:** The operator returns undefined for a reference that cannot be resolved. It still throws for a lexical declaration in its temporal dead zone.

**Illustration:** TDZ under typeof

```js
let out;
try {
  {
    out = typeof n;
    let n = 1;
  }
} catch (e) {
  out = e.name;
}
return out;
```

**Expected JSON:** "ReferenceError"

[Chapter](readmes/theory/01-language-fundamentals/README.md#q014)

**Hinglish:** Undeclared identifier par typeof usually 'undefined' deta hai, lekin lexical binding TDZ mein ho toh ReferenceError aata hai.

### Q015

**What is strict mode useful for?**

**English:** It makes some silent mistakes throw, such as assigning to an undeclared identifier. Modules and class bodies are strict automatically.

**Hinglish:** Strict mode silent mistakes ko error mein badal sakta hai aur accidental globals rokta hai. ES modules aur class bodies automatically strict hote hain.

### Q016

**What becomes of top-level this in a module?**

**English:** Module top-level this is undefined. Classic scripts have different global-this behavior; don't use top-level this as a portable global object reference.

**Hinglish:** ES module ke top level par this undefined hota hai; classic script ka global this assume mat karo.

### Q017

**What is ASI and why can return surprise you?**

**English:** Automatic semicolon insertion can terminate return when a line break follows it. Put the expression on the same line or use an opening parenthesis immediately after return.

**Hinglish:** ASI kuch jagah semicolon insert karti hai. return ke immediately baad newline ho toh expression return ki jagah undefined mil sakta hai.

### Q018

**What is a block statement?**

**English:** Braces group statements and establish lexical scope for let, const and class declarations. They do not by themselves define a separate var scope.

**Hinglish:** Braces ke andar statements ka group block hai. let aur const us block ke bahar accessible nahi hote.

### Q019

**Why add braces around switch cases with let?**

**English:** Cases share a single switch lexical scope unless you introduce nested blocks. Repeated lexical names across cases otherwise cause a syntax error.

**Hinglish:** Switch ke cases ek lexical scope share karte hain. Case ke andar braces lagane se let declarations alag scope mein rehti hain aur redeclaration conflict nahi hota.

### Q020

**Is null the same as undefined?**

**English:** No. Undefined often denotes a missing initialization or value; null is an explicit primitive commonly used to represent deliberate absence.

**Hinglish:** null usually intentionally absent value hai, undefined default missing/uninitialized-style result. Strict equality mein ye alag values hain.

### Q021

**What is passed into a function when you pass an object?**

**English:** The argument value is copied, which may refer to the same object. Mutating that object is visible to the caller; reassigning the parameter is not.

**Illustration:** Array reference replacement

```js
const a = [{ n: 5 }];
const b = [...a];
b[0].n = 8;
b.push({ n: 2 });
return [a[0].n, a.length, b.length];
```

**Expected JSON:** [8,1,2]

[Chapter](readmes/theory/01-language-fundamentals/README.md#q021)

**Hinglish:** Object ka reference-value copy pass hota hai. Function property badal sakta hai, lekin parameter ko naye object se assign karne par caller ki binding nahi badalti.

### Q022

**How does optional chaining short-circuit?**

**English:** A null or undefined base causes the optional access to yield undefined rather than throw. It does not suppress exceptions from existing getters or arbitrary nested expressions.

**Illustration:** Optional chaining side effects

```js
let n = 0;
const o = null;
const v = o?.[++n];
return [v === undefined, n];
```

**Expected JSON:** [true,0]

[Chapter](readmes/theory/01-language-fundamentals/README.md#q022)

**Hinglish:** ?. chain mein receiver null ya undefined ho toh evaluation short-circuit karke undefined milta hai. False aur zero par chain rukti nahi.

### Q023

**When should you use nullish coalescing rather than logical OR?**

**English:** Use ?? when only null and undefined mean missing. Logical OR also replaces falsy values such as zero, false and an empty string.

**Illustration:** Short-circuit with truthy data

```js
return [0 || 8, 0 ?? 8, 'ok' && 6, false && 6];
```

**Expected JSON:** [8,0,6,false]

[Chapter](readmes/theory/01-language-fundamentals/README.md#q023)

**Hinglish:** ?? sirf null aur undefined ko fallback karta hai, jabki logical OR zero, false aur empty string ko bhi replace karta hai.

### Q024

**What is the effect of logical AND on nonboolean operands?**

**English:** It returns the first falsy operand, or the final operand if none is falsy. It short-circuits and does not necessarily return a boolean.

**Illustration:** Short-circuit with truthy data

```js
return [0 || 8, 0 ?? 8, 'ok' && 6, false && 6];
```

**Expected JSON:** [8,0,6,false]

[Chapter](readmes/theory/01-language-fundamentals/README.md#q024)

**Hinglish:** AND pehli falsy value return karta hai, ya agar sab truthy hain toh aakhri operand. Result hamesha boolean nahi hota.

### Q025

**Why do chained comparisons not work like mathematical notation?**

**English:** The first comparison produces a boolean that participates in the next comparison. Use two comparisons joined with && to express a bounded range.

**Hinglish:** 1 < 2 < 3 mein pehla comparison boolean deta hai aur agla comparison us boolean ko number bana sakta hai. Range ke liye dono comparisons explicitly likho.

### Q026

**What is the difference between lexical environments and the call stack?**

**English:** Lexical environments hold bindings and outer references; stack frames represent active calls. An escaped closure may keep an environment alive after its creating call returns.

**Hinglish:** Lexical environment bindings aur outer references rakhta hai; call stack active function calls rakhta hai. Closure call khatam hone ke baad bhi environment retain kar sakta hai.

### Q027

**What does the comma operator return?**

**English:** It evaluates expressions from left to right and returns the final expression's value. Earlier expressions may have side effects; distinguish it from comma syntax in declarations and argument lists.

**Hinglish:** Comma operator operands ko left se right evaluate karta hai aur last expression ka value return karta hai.

### Q028

**What is the purpose of a labeled break?**

**English:** It exits the statement with that label, useful when escaping nested loops. Prefer a helper function or clear loop conditions when labels become hard to follow.

**Hinglish:** Label ke saath break nested loops se specified labeled statement ke bahar exit kar sakta hai; normal break nearest loop/switch se nikalta hai.

### Q029

**Why are template literals more than quoted strings?**

**English:** They permit interpolation and multiline source. Tagged templates also pass literal string segments and evaluated substitutions separately to a tag function.

**Hinglish:** Template literal backticks mein interpolation, multiline text aur tagged templates support karta hai. Expression ko interpolation syntax mein directly evaluate kar sakte ho.

### Q030

**What happens when a module binding is imported?**

**English:** It becomes a read-only view of the exporting module's live binding, not a simple snapshot. The importer cannot assign to the imported name.

**Hinglish:** Import binding exporter ki live binding ko refer karti hai. Importer us naam ko reassign nahi kar sakta, lekin exporter ka update dekh sakta hai.

## Answers · 02. Type Conversion

[↑ Index](#question-index)

### Q031

**When does strict equality return true?**

**English:** Operands must have the same type; primitives compare by the corresponding value rules, objects by identity. Number NaN is unequal to itself and signed zero values compare equal.

**Hinglish:** Strict equality type coercion nahi karti. Same primitive value match karta hai, objects reference identity se compare hote hain; NaN khud se equal nahi.

### Q032

**How is Object.is different from ===?**

**English:** Object.is treats NaN as equal to NaN and distinguishes +0 from -0. Both compare object identities rather than deep contents.

**Illustration:** Object.is signed zero

```js
return [0 === -0, Object.is(0, -0), Object.is(NaN, NaN), NaN === NaN];
```

**Expected JSON:** [true,false,true,false]

[Chapter](readmes/theory/02-type-conversion/README.md#q032)

**Hinglish:** Object.is NaN ko NaN ke equal aur +0 ko -0 se different maanta hai. Normal strict comparison in dono cases mein ulta behavior deta hai.

### Q033

**What equality algorithm does Set use?**

**English:** SameValueZero considers NaN equal to itself and both signed zeros equal. Objects still match by identity, not by structure.

**Illustration:** Set objects and primitive identities

```js
const a = { n: 1 },
  b = { n: 1 };
return [new Set([a, b, a]).size, new Set([+0, -0, NaN, NaN]).size];
```

**Expected JSON:** [2,2]

[Chapter](readmes/theory/02-type-conversion/README.md#q033)

**Hinglish:** Set SameValueZero use karta hai: NaN duplicates aur signed zeros merge hote hain, par alag object references distinct rehte hain.

### Q034

**Which values become false in boolean conversion?**

**English:** False, undefined, null, zero (including -0), 0n, NaN and the empty string are falsy. Ordinary objects are truthy; document.all is a historical browser exception.

**Hinglish:** false, null, undefined, numeric zero, 0n, NaN aur empty string falsy hain. Normal objects truthy hote hain; document.all legacy exception hai.

### Q035

**How does + choose concatenation or arithmetic?**

**English:** It converts both operands to primitives. A string operand then selects concatenation; otherwise numeric arithmetic applies, with Number and BigInt mixing forbidden.

**Hinglish:** Plus operator pehle primitive conversion karta hai. Koi operand string hai toh concatenation, otherwise numeric addition; BigInt aur Number mixing error deta hai.

### Q036

**Why does Number.isNaN differ from isNaN?**

**English:** Number.isNaN is true only for the actual numeric NaN value. Global isNaN first coerces the argument to number, which can turn nonnumeric strings into NaN.

**Illustration:** Number conversion selection

```js
return [
  Number('  '),
  parseInt('16px', 10),
  Number.isNaN(Number('16px')),
  parseInt('101', 2),
];
```

**Expected JSON:** [0,16,true,5]

[Chapter](readmes/theory/02-type-conversion/README.md#q036)

**Hinglish:** Number.isNaN sirf actual numeric NaN par true deta hai. Global isNaN pehle coercion karta hai, isliye text inputs ke results surprising ho sakte hain.

### Q037

**Why is parseInt('42px', 10) not Number('42px')?**

**English:** parseInt consumes a valid prefix for the requested radix; Number requires the whole string to represent a number after whitespace handling.

**Illustration:** Number conversion selection

```js
return [
  Number('  '),
  parseInt('16px', 10),
  Number.isNaN(Number('16px')),
  parseInt('101', 2),
];
```

**Expected JSON:** [0,16,true,5]

[Chapter](readmes/theory/02-type-conversion/README.md#q037)

**Hinglish:** parseInt valid numeric prefix 42 read karta hai. Number ko poori string valid number chahiye, isliye '42px' NaN hai.

### Q038

**Why specify a radix to parseInt?**

**English:** The radix expresses the intended digit base and avoids accidental handling of prefixed strings. For decimal input use 10.

**Hinglish:** Radix parsing ka base explicitly batata hai. parseInt('10', 2) ka result 2 hai aur radix 10 decimal intention clear karta hai.

### Q039

**How do Number and parseFloat handle empty strings?**

**English:** Number trims an empty string and produces zero. parseFloat does not find a numeric prefix and returns NaN.

**Hinglish:** Number empty ya whitespace-only string ko zero karta hai. parseFloat ko valid number prefix na mile toh NaN deta hai.

### Q040

**What determines object-to-primitive conversion?**

**English:** Symbol.toPrimitive can supply a primitive for a requested hint; otherwise valueOf and toString are tried in a hint-dependent order. Returning only objects ultimately throws TypeError.

**Illustration:** Object string coercion hint

```js
const seen = [];
const obj = {
  [Symbol.toPrimitive](hint) {
    seen.push(hint);
    return 3;
  },
};
return [obj + 2, String(obj), seen];
```

**Expected JSON:** [5,"3",["default","string"]]

[Chapter](readmes/theory/02-type-conversion/README.md#q040)

**Hinglish:** Object primitive banate waqt Symbol.toPrimitive aur hint ke hisab se valueOf/toString use ho sakte hain. Custom method result primitive hona chahiye.

### Q041

**Can you concatenate a Symbol implicitly?**

**English:** Ordinary string concatenation with a symbol may throw TypeError. String(symbol) explicitly produces its descriptive string; this distinction prevents accidental coercion.

**Hinglish:** Symbol ko implicit string concatenation mein convert karne par TypeError aa sakta hai. Explicit String(symbol) description-based representation deta hai.

### Q042

**Why do identical-looking objects compare unequal?**

**English:** Each object creation creates a separate identity. Compare selected fields or an explicit deep equality algorithm when content comparison is required.

**Illustration:** Set objects and primitive identities

```js
const a = { n: 1 },
  b = { n: 1 };
return [new Set([a, b, a]).size, new Set([+0, -0, NaN, NaN]).size];
```

**Expected JSON:** [2,2]

[Chapter](readmes/theory/02-type-conversion/README.md#q042)

**Hinglish:** Do separately created objects same fields rakh sakte hain, fir bhi identity alag hoti hai. Structural equality ke liye properties compare karni padti hain.

### Q043

**What does loose equality do for null and undefined?**

**English:** They compare equal with ==, but neither equals other primitive values by this special rule. For ordinary application code use explicit conditions or ===.

**Illustration:** Loose equality empty string

```js
return ['' == 0, '' === 0, null == undefined, null == 0];
```

**Expected JSON:** [true,false,true,false]

[Chapter](readmes/theory/02-type-conversion/README.md#q043)

**Hinglish:** Loose equality null aur undefined ko equal maanta hai, jabki strict equality nahi. Is behavior ko intentional nullish check mein use kar sakte ho.

### Q044

**What is special about BigInt and Number arithmetic?**

**English:** Mixed arithmetic throws rather than silently narrowing precision. Explicitly convert based on range requirements; relational and loose equality comparisons have separate rules.

**Hinglish:** BigInt exact integers represent karta hai, Number floating-point. Arithmetic mein dono ko direct mix nahi kar sakte; conversion precision ke saath choose karo.

### Q045

**How does an empty array become zero in arithmetic?**

**English:** Array-to-primitive conversion normally produces an empty string, then numeric conversion yields zero. This explains coercion but isn't a recommended coding technique.

**Hinglish:** Empty array primitive conversion mein empty string ban sakta hai, jo numeric conversion mein zero hai. Isi wajah se subtraction jaise operations surprising lag sakte hain.

### Q046

**Why does Boolean([]) return true?**

**English:** Array values are objects, and ordinary objects are truthy even if they have length zero. Test length explicitly.

**Hinglish:** Array object hai, aur empty object bhi truthy hota hai. Empty check ke liye length === 0 use karo.

### Q047

**What is a wrapper object?**

**English:** Object(3) or new Number(3) makes an object holding a primitive value internally. It is truthy and not strictly equal to 3; prefer primitives for ordinary data.

**Illustration:** Boolean object truthiness

```js
const x = new Boolean(false);
return [Boolean(x), x.valueOf(), x === false];
```

**Expected JSON:** [true,false,false]

[Chapter](readmes/theory/02-type-conversion/README.md#q047)

**Hinglish:** String, number jaise primitive values property access par temporary object-like wrapper behavior dikhate hain. Explicit new Boolean(false) object truthy hota hai.

### Q048

**How can custom coercion become a security concern?**

**English:** Coercion can invoke user-controlled methods and getters, leading to side effects or exceptions. Validate external data and avoid assuming object conversion is pure.

**Hinglish:** Untrusted object ka custom conversion hook code chala sakta hai. Implicit stringification aur comparison se pehle input ko trusted plain values tak restrict karo.

## Answers · 03. Functions Closures

[↑ Index](#question-index)

### Q049

**What makes functions first-class values?**

**English:** They can be assigned to bindings, passed as arguments and returned from other functions. A callback is simply a function handed to another operation.

**Hinglish:** Functions ko variable mein rakh sakte ho, argument bana sakte ho aur return bhi. Ye ordinary values ki tarah pass hote hain.

### Q050

**What is a higher-order function?**

**English:** It takes one or more functions, returns a function, or both. Array map and a function-wrapper factory are examples.

**Hinglish:** Higher-order function koi function accept karta hai ya function return karta hai. Array.map aur debounce common examples hain.

### Q051

**What is a pure function?**

**English:** For the same inputs, it returns the same result without observable side effects. Reading changing external state or mutating a caller-owned object generally breaks purity.

**Hinglish:** Pure function same input par same output deta hai aur external state mutate nahi karta. Isko independent test aur compose karna aasan hota hai.

### Q052

**How does a closure retain a variable?**

**English:** The created function carries a reference to its lexical environment. When invoked elsewhere, it resolves outer bindings according to where it was defined.

**Concept diagram**

```text
factory() executes
  binding count = 0 <------- returned increment()
  factory frame returns     closure retains binding
  increment() -> count becomes 1 -> later call sees 1
```

**Illustration:** Closure per factory

```js
function make() {
  let n = 0;
  return () => ++n;
}
const a = make(),
  b = make();
return [a(), a(), b(), a()];
```

**Expected JSON:** [1,2,1,3]

[Chapter](readmes/theory/03-functions-closures/README.md#q052)

**Hinglish:** Closure apne lexical environment ki binding access karta hai, even outer function return ho gaya ho. Counter factory mein private count isi tarah retain hota hai.

### Q053

**Why might event listeners accidentally retain large objects?**

**English:** A listener's closure can reference objects from its defining environment. Remove obsolete listeners and avoid capturing large state unnecessarily.

**Hinglish:** Attached listener closure ke through large objects reachable rakh sakta hai. Component teardown par listener remove ya AbortSignal se cleanup karo.

### Q054

**How does an ordinary function determine this?**

**English:** A plain call, method call, constructor call or explicit call/apply/bind establishes this according to the call form. An arrow function does not create its own this.

**Hinglish:** Ordinary function ka this call-site se decide hota hai: method receiver, call/apply, new ya standalone invocation. Strict standalone call mein this undefined hota hai.

### Q055

**Why does extracting a method lose its receiver?**

**English:** An assignment such as const run = obj.run keeps the function value, not the property-reference receiver. Later run() follows ordinary standalone call rules.

**Hinglish:** const f = obj.method karne par obj receiver preserve nahi hota. f() standalone call hai; bind ya wrapper se receiver retain kar sakte ho.

### Q056

**What is lexical this in arrows?**

**English:** An arrow resolves this through its surrounding scope. call, apply and bind cannot change that captured this, although bind can prefill arguments.

**Illustration:** Arrow call receiver ignored

```js
const obj = {
  n: 4,
  make() {
    return () => this.n;
  },
};
const fn = obj.make();
return fn.call({ n: 9 });
```

**Expected JSON:** 4

[Chapter](readmes/theory/03-functions-closures/README.md#q056)

**Hinglish:** Arrow function apna this create nahi karta; surrounding lexical this capture karta hai. call/bind se arrow ka this change nahi hoga.

### Q057

**When can't an arrow be called using new?**

**English:** Arrow functions lack a construct internal method. The attempt throws TypeError; use a constructor function or class for constructible behavior.

**Hinglish:** Arrow constructable nahi hota aur constructor prototype provide nahi karta. new arrow() TypeError dega.

### Q058

**What does Function.prototype.call do?**

**English:** It invokes a function immediately using the supplied receiver and individual arguments. It is not a wrapper or delayed execution.

**Hinglish:** fn.call(receiver, a, b) function abhi invoke karta hai aur explicit this/individual arguments deta hai.

### Q059

**What problem does apply solve?**

**English:** It invokes a function with an explicit receiver and argument values drawn from an array-like object. Spread syntax is an alternative for iterable argument lists.

**Hinglish:** apply explicit receiver ke saath existing array-like arguments pass karne deta hai. call mein arguments individually dene padte hain.

### Q060

**What does bind return?**

**English:** A new bound function with a stored target, receiver and initial arguments. Constructor calls on suitable bound functions use construction semantics instead of the bound receiver.

**Illustration:** Bound arguments precedence

```js
function add(a, b) {
  return this.base + a + b;
}
const f = add.bind({ base: 10 }, 2);
const g = f.bind({ base: 99 }, 3);
return [f(4), g()];
```

**Expected JSON:** [16,15]

[Chapter](readmes/theory/03-functions-closures/README.md#q060)

**Hinglish:** bind naya wrapper function return karta hai jo receiver aur optional starting arguments remember karta hai. Original function immediately execute nahi hota.

### Q061

**Why use rest parameters instead of arguments?**

**English:** Rest parameters create an actual array of remaining arguments and work in arrows. The arguments object is array-like and ordinary-function scoped.

**Hinglish:** Rest parameter actual array hai aur named parameters ke baad ke arguments leta hai. arguments array-like hai aur arrow ka apna arguments nahi.

### Q062

**When are default parameter expressions evaluated?**

**English:** At each invocation, when that parameter's value is undefined. Evaluation happens left to right, enabling defaults that refer to earlier parameters.

**Illustration:** Destructuring lazy default

```js
let hits = 0;
const { x = ++hits, y = ++hits } = { x: null };
return [x, y, hits];
```

**Expected JSON:** [null,1,1]

[Chapter](readmes/theory/03-functions-closures/README.md#q062)

**Hinglish:** Default expressions har call mein evaluate hoti hain jab corresponding argument undefined hai. Isliye default object har invocation mein fresh ho sakta hai.

### Q063

**Why can a default parameter not read a body declaration?**

**English:** Parameter initializers execute in a parameter environment that cannot see declarations in the later function body environment.

**Illustration:** Default parameter environment

```js
const x = 4;
function f(a = x) {
  let x = 8;
  return a;
}
return f();
```

**Expected JSON:** 4

[Chapter](readmes/theory/03-functions-closures/README.md#q063)

**Hinglish:** Parameter defaults ka apna evaluation environment function body se pehle hota hai. Body ke local declarations default expression ko visible nahi hote.

### Q064

**What is currying versus partial application?**

**English:** Currying converts a multi-argument function into successive single-argument functions. Partial application fixes some arguments of a function; it need not enforce single-argument calls.

**Hinglish:** Currying multi-argument function ko chained single-argument calls mein badalti hai; partial application kuch arguments pehle fix karti hai.

### Q065

**What is composition versus piping?**

**English:** Composition combines functions so each result feeds the next; conventional compose applies right to left while pipe applies left to right. Pick and document one convention.

**Hinglish:** Compose functions right se left apply karta hai; pipe left se right. Har step ka output agle ka input hota hai.

### Q066

**What makes memoization unsafe for some functions?**

**English:** Memoization reuses cached results for equivalent keys. Side effects, changing external state, mutable arguments or unbounded caches can make it incorrect or costly.

**Hinglish:** Memoization tab unsafe hai jab output external state, side effects ya badalne wale objects par depend kare. Cache keys aur eviction soch samajhkar choose karo.

### Q067

**What is recursion?**

**English:** A function solves a problem using calls on smaller inputs and a base case. Deep recursion may exhaust the call stack; iteration is often preferable for unbounded input.

**Hinglish:** Recursion function ka khud ko smaller subproblem par call karna hai. Base case zaroori hai, warna stack overflow ho sakta hai.

### Q068

**Does JavaScript guarantee deep tail recursion on every engine?**

**English:** No practical cross-engine stack-safety guarantee exists for ordinary application code. Do not rely on universal implementation of proper tail calls; use a loop if stack depth is untrusted.

**Hinglish:** Spec ke proper tail calls har popular engine mein reliably supported nahi. Deep recursion ke liye iterative algorithm ya explicit stack consider karo.

### Q069

**What is an IIFE used for today?**

**English:** It runs a function immediately, introducing a scope for temporary declarations. Modules and block scope make many historical IIFE uses unnecessary.

**Hinglish:** IIFE expression immediately call hota hai, useful temporary scope aur initialization ke liye. Aaj modules block isolation ka alternative bhi dete hain.

### Q070

**How can a factory provide private state?**

**English:** Return methods that close over bindings declared inside the factory rather than returning those bindings directly. Each factory call can create independent state.

**Hinglish:** Factory local variable ko closure methods se expose kar sakti hai bina direct field banaye. Har factory call ka state separate hota hai.

### Q071

**What is a reentrant function?**

**English:** It remains correct if called again before an earlier invocation finishes, directly or indirectly. Avoid uncontrolled shared mutable temporary state or explicitly serialize work.

**Hinglish:** Reentrant function ongoing call ke beech dobara safely call ho sakta hai. Shared mutable singleton state callbacks ke through corruption la sakta hai.

### Q072

**What does Function.length count?**

**English:** Formal parameters before the first parameter with a default; rest parameters are excluded. It is not proof of how many arguments callers actually supply.

**Illustration:** Rest parameter length

```js
function f(a, b = 2, ...xs) {
  return [f.length, a, b, xs];
}
return f(1, undefined, 3, 4);
```

**Expected JSON:** [1,1,2,[3,4]]

[Chapter](readmes/theory/03-functions-closures/README.md#q072)

**Hinglish:** Function.length pehle default parameter se pehle tak declared parameters count karta hai; rest parameter count nahi hota.

### Q073

**Why can a callback execute later than expected?**

**English:** A host or library controls when the callback is called. It may be synchronous, enqueued as a task, scheduled as a microtask or never invoked after cancellation.

**Hinglish:** Callback registration aur execution alag waqt par ho sakte hain, jaise timer ya event. Queue aur current task completion delay decide karte hain.

### Q074

**What is a function expression?**

**English:** It creates a function value as part of an expression. A named function expression can refer to its own name internally for recursion without adding an outer declaration.

**Hinglish:** Function expression function value banata hai, jise variable ya argument mein use kar sakte ho. Binding ki initialization declaration expression se alag hai.

### Q075

**What is the difference between a closure over a binding and over a value?**

**English:** Closures normally access the current value of a shared captured binding. Capture another constant or pass a parameter if a snapshot of the value is needed.

**Hinglish:** Closure live binding refer karta hai, snapshot automatically nahi. Snapshot chahiye toh separate immutable local copy create karo.

## Answers · 04. Objects Prototypes

[↑ Index](#question-index)

### Q076

**How can an object be created without Object.prototype?**

**English:** Object.create(null) makes an object with null prototype, so inherited methods such as toString are absent. Use Object.hasOwn for property membership.

**Hinglish:** Object.create(null) prototype-less dictionary banata hai. Isme inherited toString ya hasOwnProperty nahi, so Object.hasOwn use karo.

### Q077

**How does prototype delegation resolve a property?**

**English:** Lookup tries the object's own property, then walks the prototype links until it finds a matching descriptor or reaches null.

**Concept diagram**

```text
Lookup obj.key
  obj (own properties) --miss--> prototype
       --miss--> prototype of prototype --miss--> null
       First matching descriptor wins; receiver remains obj.
```

[Chapter](readmes/theory/04-objects-prototypes/README.md#q077)

**Hinglish:** Property pehle object ke own keys mein search hoti hai, phir prototype chain mein. Accessor ho toh receiver ka context relevant hota hai.

### Q078

**What is the distinction between constructor.prototype and an instance prototype?**

**English:** A constructible function's prototype property often supplies the internal prototype of newly constructed instances. It is not the internal prototype of the constructor function itself.

**Hinglish:** Constructor.prototype object future instances ke internal prototype ke liye use hota hai. Constructor function ka khud ka prototype chain alag cheez hai.

### Q079

**How do you test whether a key is an own property?**

**English:** Object.hasOwn(obj, key) ignores inherited properties and works even for objects without Object.prototype methods.

**Illustration:** Own keys versus inherited keys

```js
const o = Object.create({ x: 1 });
o.y = 2;
return [Object.keys(o), 'x' in o, Object.hasOwn(o, 'x')];
```

**Expected JSON:** [["y"],true,false]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q079)

**Hinglish:** Object.hasOwn(obj,key) own property test karta hai, even property value undefined ho. Prototype se inherited key own nahi hai.

### Q080

**How does the in operator differ from Object.hasOwn?**

**English:** The in operator finds own or inherited properties. Object.hasOwn reports only keys directly present on the object.

**Illustration:** Own keys versus inherited keys

```js
const o = Object.create({ x: 1 });
o.y = 2;
return [Object.keys(o), 'x' in o, Object.hasOwn(o, 'x')];
```

**Expected JSON:** [["y"],true,false]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q080)

**Hinglish:** in operator own aur inherited dono keys check karta hai. Object.hasOwn sirf directly stored property check karta hai.

### Q081

**What is a data property descriptor?**

**English:** It has a stored value and flags for writable, enumerable and configurable. These flags govern assignment, enumeration and descriptor changes.

**Hinglish:** Data descriptor value, writable, enumerable aur configurable flags batata hai; ye decide karte hain property kaise read/write/enumerate ho sakti hai.

### Q082

**What is an accessor property?**

**English:** A descriptor with getter and/or setter functions instead of a stored value. Access can execute arbitrary logic and cause side effects.

**Hinglish:** Accessor descriptor getter/setter functions define karta hai; stored value ki jagah access par logic invoke ho sakta hai.

### Q083

**How does Object.defineProperty initialize omitted flags?**

**English:** When defining a new property without specifying writable, enumerable and configurable, the flags default to false. Assignment-created properties usually have all three true.

**Illustration:** Object property descriptor flags

```js
const o = {};
Object.defineProperty(o, 'n', { value: 2 });
return [Object.keys(o), Object.getOwnPropertyDescriptor(o, 'n').writable];
```

**Expected JSON:** [[],false]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q083)

**Hinglish:** Nayi Object.defineProperty descriptor mein omitted boolean flags false hote hain. Normal literal properties ke defaults in se alag hote hain.

### Q084

**What does Object.preventExtensions prevent?**

**English:** It prevents adding own properties and changing the prototype to a different value. Existing writable properties can still change, and configurable ones may be deleted.

**Hinglish:** preventExtensions naye own properties add karne se rokta hai, lekin existing writable properties ko change aur configurable ko delete kar sakte ho.

### Q085

**How does Object.seal differ from freeze?**

**English:** Seal prevents extensions and makes existing properties nonconfigurable. Freeze additionally makes data properties nonwritable; accessors and nested objects may still perform mutation.

**Hinglish:** Seal additions/deletions rokta hai, existing writable fields update ho sakte hain. Freeze data properties ko bhi non-writable karta hai.

### Q086

**Why is Object.freeze shallow?**

**English:** It operates on the object's own descriptors but does not recursively freeze referenced objects. A nested array or object can remain mutable.

**Illustration:** Freeze shallow mutation

```js
const a = Object.freeze({ nested: { x: 1 } });
a.nested.x = 9;
return [Object.isFrozen(a), a.nested.x];
```

**Expected JSON:** [true,9]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q086)

**Hinglish:** Freeze direct object properties ko lock karta hai; nested object still mutable ho sakta hai. Deep freeze ko recursive traversal aur cycle handling chahiye.

### Q087

**What is prototype pollution?**

**English:** Untrusted input is used to write to dangerous inherited paths, modifying shared prototype behavior. Validate keys, use Map or null-prototype dictionaries and avoid unsafe generic path assignment.

**Hinglish:** Unsafe object merging prototype chain ko change kar sakti hai aur unrelated lookups affect ho sakte hain. Allowed keys validate karo aur safe dictionary use karo.

### Q088

**What does Object.assign copy?**

**English:** Own enumerable string and symbol properties are read from sources and assigned to a target. It is shallow and may invoke source getters or target setters.

**Illustration:** Assign invokes a setter

```js
let seen = [];
const target = {
  set n(v) {
    seen.push(v);
  },
};
Object.assign(target, { n: 6 });
return seen;
```

**Expected JSON:** [6]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q088)

**Hinglish:** Object.assign source ke enumerable own string aur symbol keys read karke target par assign karta hai. Nested objects references hi rehte hain.

### Q089

**How does object spread differ from Object.assign?**

**English:** Both copy own enumerable properties shallowly. Spread defines data properties in a new object literal rather than invoking target setters as assign can.

**Illustration:** Spread converts getter to data property

```js
let count = 0;
const src = {
  get n() {
    return ++count;
  },
};
const dst = { ...src };
return [dst.n, dst.n, count];
```

**Expected JSON:** [1,1,1]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q089)

**Hinglish:** Object spread fresh own properties create karta hai; assign existing target setter ko invoke kar sakta hai. Dono shallow aur source accessors read karte hain.

### Q090

**Why can JSON serialization fail as a cloning technique?**

**English:** It cannot preserve functions, undefined, symbols, cyclic graphs, BigInt or custom prototypes. Dates become strings and some values are dropped or replaced.

**Hinglish:** JSON round trip BigInt/cycles par fail kar sakta hai aur Date, undefined, function, Map ki original semantics lose karta hai. General clone nahi hai.

### Q091

**What can structuredClone preserve?**

**English:** It handles cyclic graph references and many structured built-in types such as Date, Map and typed arrays. Functions and DOM nodes generally are not cloneable; it is not a custom prototype copier.

**Illustration:** Structured graph clone

```js
const o = { x: 1 };
o.self = o;
const c = structuredClone(o);
return [c !== o, c.self === c, c.x];
```

**Expected JSON:** [true,true,1]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q091)

**Hinglish:** structuredClone supported object graphs ke cycles, arrays, Map, Set aur Date preserve kar sakta hai. Functions aur DOM nodes jaise unsupported types clone nahi hote.

### Q092

**What does transferring an ArrayBuffer do?**

**English:** A supported structured clone transfer moves ownership of its memory into the result. The original buffer is detached and should no longer be used.

**Illustration:** ArrayBuffer transfer detaches

```js
const b = new ArrayBuffer(4);
const c = structuredClone(b, { transfer: [b] });
return [b.byteLength, c.byteLength];
```

**Expected JSON:** [0,4]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q092)

**Hinglish:** Transfer ArrayBuffer ka backing data destination ko move karta hai aur original buffer detached ho jata hai. Old views use karna safe nahi.

### Q093

**What key order does Object.keys follow?**

**English:** Own enumerable string keys are reported in the specified property order: array-index keys numerically first, other string keys by creation order. Symbols are excluded.

**Illustration:** Object integer-like key ordering

```js
const o = { z: 0, 10: 1, 2: 2, a: 3 };
return Object.keys(o);
```

**Expected JSON:** ["2","10","z","a"]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q093)

**Hinglish:** Object.keys own enumerable string keys deta hai: array-index keys pehle numeric order mein, phir baaki strings insertion order mein.

### Q094

**How can you list own symbol keys?**

**English:** Object.getOwnPropertySymbols returns own symbol keys regardless of enumerability. Reflect.ownKeys combines all own string and symbol keys.

**Illustration:** Symbol property enumeration

```js
const s = Symbol('k'),
  o = { [s]: 4, a: 2 };
return [
  Object.keys(o),
  Reflect.ownKeys(o).length,
  Object.getOwnPropertySymbols(o).length,
];
```

**Expected JSON:** [["a"],2,1]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q094)

**Hinglish:** Object.getOwnPropertySymbols own symbol keys deta hai; Reflect.ownKeys strings aur symbols dono deta hai including non-enumerable.

### Q095

**Why is for-in usually wrong for array values?**

**English:** It enumerates enumerable property names, potentially inherited and nonindex keys. Use for-of for iterable values or a dedicated indexed loop for index control.

**Hinglish:** for-in keys iterate karta hai aur inherited enumerable keys bhi la sakta hai. Array values ke liye for-of ya appropriate array method use karo.

### Q096

**When should you prefer Map over plain objects?**

**English:** Map supports arbitrary key identity and has explicit size, iteration and mutation operations. Objects are valuable for fixed named records and JSON serialization.

**Hinglish:** Map arbitrary key types aur convenient size/iteration support karta hai. String-oriented records aur JSON interchange ke liye plain object simpler ho sakta hai.

### Q097

**How does a Proxy intercept operations?**

**English:** A proxy wraps a target and handler; traps can customize operations such as get, set or ownKeys. The engine enforces invariants for some target descriptors.

**Hinglish:** Proxy traps property reads, writes, calls aur doosre operations intercept karte hain. Handler ko target invariants respect karne padte hain.

### Q098

**What does Reflect.get's receiver argument matter for?**

**English:** It specifies this for a getter and participates in normal property lookup behavior. A proxy get trap can pass the receiver through to preserve delegation semantics.

**Illustration:** Inherited getter with explicit receiver

```js
const proto = {
  get name() {
    return this.firstName;
  },
};
const obj = Object.create(proto);
obj.firstName = 'Ali';
const receiver = { firstName: 'Sara' };
return [obj.name, Reflect.get(obj, 'name', receiver)];
```

**Expected JSON:** ["Ali","Sara"]

[Chapter](readmes/theory/04-objects-prototypes/README.md#q098)

**Hinglish:** Reflect.get mein receiver specify karne se getter ka this control hota hai, even property prototype par ho. Proxy forwarding mein useful hai.

### Q099

**What is revocable proxy useful for?**

**English:** Proxy.revocable returns a proxy and a revoke function. After revocation, operations on that proxy throw, enabling controlled termination of access.

**Hinglish:** Revocable proxy temporary access deta hai; revoke ke baad proxy operations throw karte hain. Target ko separately reference karne wala code still access kar sakta hai.

### Q100

**What is private ownership using a WeakMap?**

**English:** Store metadata keyed by object identity in a WeakMap inaccessible to unrelated code. The map does not keep an otherwise unreachable object key alive.

**Hinglish:** WeakMap object ke saath metadata associate karta hai, bina key ko independently alive rakhne ke. Map private closure mein rakhna encapsulation de sakta hai.

## Answers · 05. Classes Inheritance

[↑ Index](#question-index)

### Q101

**What is a class in JavaScript?**

**English:** A class declaration defines a constructor and associated prototype methods using specific syntax and strict semantics, built on prototype delegation.

**Hinglish:** Class syntax constructors, methods, inheritance aur private fields organize karti hai; underlying delegation prototype-based hi hai.

### Q102

**Why must derived constructors call super before accessing this?**

**English:** Super constructs and initializes the derived instance's this binding. Accessing this before initialization throws ReferenceError.

**Hinglish:** Derived constructor mein super base construction se this initialize karta hai. Usse pehle this access ReferenceError de sakta hai.

### Q103

**Where are ordinary instance methods stored?**

**English:** Methods declared in a class body normally reside on the prototype, so instances share the function. Public field functions are initialized individually on each instance.

**Hinglish:** Ordinary instance methods Class.prototype par shared hote hain, har object mein duplicate nahi. Arrow fields usually per-instance function banate hain.

### Q104

**What is a static method?**

**English:** A static method is a property of the class constructor, not the instance prototype. It often supplies factory or utility operations related to the class.

**Hinglish:** Static method class constructor par stored hota hai, instance par nahi. Factory aur utility behavior ke liye class name se call karo.

### Q105

**What makes private fields truly private?**

**English:** Names beginning with # are lexically scoped private elements enforced by language operations. They aren't ordinary string properties and cannot be reached with obj['#x'].

**Illustration:** Private fields inherited methods

```js
class A {
  #x = 7;
  get() {
    return this.#x;
  }
}
class B extends A {}
return new B().get();
```

**Expected JSON:** 7

[Chapter](readmes/theory/05-classes-inheritance/README.md#q105)

**Hinglish:** #private field lexical class declaration se bound hai; outside code ordinary property names ki tarah access nahi kar sakta.

### Q106

**Why does a method using #private fail on some proxies?**

**English:** The private access checks the actual object's class brand; a proxy wrapping an instance generally lacks the target's private brand. Avoid transparent proxy assumptions for private fields.

**Hinglish:** Private field ka brand check proxy receiver par fail ho sakta hai, kyunki proxy itself original class instance ke private slots nahi rakhta.

### Q107

**Can a derived class access its parent's private field directly?**

**English:** No, a private name is lexically limited to its declaring class. The parent can expose a controlled method to access its private state.

**Hinglish:** Subclass parent ka #private naam directly use nahi kar sakti. Parent ke exposed methods se controlled access lo.

### Q108

**How do public class fields initialize?**

**English:** Fields initialize on each instance; a base class initializes them before its constructor body, a derived class after super returns. Initializers execute for each constructed instance.

**Hinglish:** Public field instance ki own property ke roop mein initialize hota hai. Base fields constructor body se pehle; derived fields super return ke baad.

### Q109

**What is a static initialization block?**

**English:** It runs during class evaluation and can initialize static state while accessing private static elements. It cannot use await in an ordinary static block.

**Illustration:** Static field initialization count

```js
let n = 0;
class Box {
  static total = ++n;
  value = ++n;
}
const a = new Box(),
  b = new Box();
return [Box.total, a.value, b.value];
```

**Expected JSON:** [1,2,3]

[Chapter](readmes/theory/05-classes-inheritance/README.md#q109)

**Hinglish:** Static initialization block class definition ke waqt run hota hai. Complex static setup aur private static fields ke liye useful hai.

### Q110

**How does super.method() choose a method and receiver?**

**English:** It starts lookup at the prototype of the method's home object but invokes the method with the current this. It is not equivalent to simply calling a method on the parent constructor.

**Illustration:** Subclass method receiver

```js
class A {
  show() {
    return this.label;
  }
}
class B extends A {
  label = 'B';
  show() {
    return super.show() + '!';
  }
}
return new B().show();
```

**Expected JSON:** "B!"

[Chapter](readmes/theory/05-classes-inheritance/README.md#q110)

**Hinglish:** super.method lookup parent prototype se start karta hai, lekin current this receiver remain karta hai. Method ka home object lookup base decide karta hai.

### Q111

**What does overriding an inherited method mean?**

**English:** A subclass's prototype defines the same key; ordinary lookup finds that method first. The method can delegate via super where appropriate.

**Hinglish:** Override mein subclass same name ka method provide karti hai, jisse lookup derived method tak pahunchta hai. super se inherited behavior call kar sakte ho.

### Q112

**What is composition as an alternative to class inheritance?**

**English:** Build behavior from collaborating objects or functions instead of relying on a single inheritance tree. It often improves substitutability and limits coupling.

**Hinglish:** Composition behavior ko collaborating objects/functions se assemble karti hai. Inheritance hierarchy ke tight coupling ko reduce kar sakti hai.

### Q113

**How does instanceof behave across frames?**

**English:** Default instanceof checks whether the constructor's prototype appears in an object's prototype chain, so cross-realm values may fail checks. Built-in brand checks or explicit interfaces can be better.

**Hinglish:** Do iframes ke Array/Object constructors alag ho sakte hain. instanceof prototype identity test karta hai, isliye cross-realm brand checks prefer karo.

### Q114

**Why can't a class declaration be used before its initialization?**

**English:** Its lexical binding is in the temporal dead zone until class evaluation completes. Unlike many function declarations, the class constructor isn't available earlier.

**Hinglish:** Class lexical binding declaration se pehle TDZ mein hoti hai. Definition evaluate hone se pehle class access mat karo.

### Q115

**What does new.target identify?**

**English:** Inside construction it identifies the constructor originally targeted by new or Reflect.construct. It is undefined for ordinary calls.

**Hinglish:** new.target construction mein actual constructor identify karta hai; normal function call mein undefined. Base constructor subclass identify kar sakta hai.

## Answers · 06. Arrays Collections

[↑ Index](#question-index)

### Q116

**What is the difference between slice and splice?**

**English:** Slice returns a shallow copied range without changing the original. Splice changes the original by removing and/or inserting elements and returns removed elements.

**Illustration:** Remove versus copied splice

```js
const a = ['a', 'b', 'c'];
const b = a.toSpliced(1, 1, 'x', 'y');
return [a, b];
```

**Expected JSON:** [["a","b","c"],["a","x","y","c"]]

[Chapter](readmes/theory/06-arrays-collections/README.md#q116)

**Hinglish:** slice selected elements ki shallow copy return karta hai; splice original array se remove/insert karke removed elements return karta hai.

### Q117

**When should you use map?**

**English:** When each visited element should produce one result element in a new array. Avoid using map purely for side effects; forEach or a loop is clearer.

**Hinglish:** map tab use karo jab har present element ko transformed result mein badalna hai. Original array structure directly change nahi hota.

### Q118

**What does filter retain?**

**English:** Elements whose predicate result converts to true, in original order. It creates a new shallow array, leaving referenced objects shared.

**Hinglish:** filter callback ke truthy result wale existing elements retain karta hai; output array mein original selected values aate hain.

### Q119

**Why can reduce fail on an empty array?**

**English:** Without an initial accumulator, reduce searches for a present first element and throws if there is none. Pass an appropriate initial value.

**Illustration:** Reduce sparse array without initial

```js
return [, 5, , 2].reduce((a, b) => a - b);
```

**Expected JSON:** 3

[Chapter](readmes/theory/06-arrays-collections/README.md#q119)

**Hinglish:** Empty array aur missing initial accumulator mein reduce start value nahi dhoondh sakta, so TypeError. Initial value dene se contract clear hota hai.

### Q120

**Does forEach wait for async callbacks?**

**English:** No. It ignores callback return values and returns undefined; use for-of with await for serial work or Promise.all with map for concurrent work.

**Hinglish:** forEach async callback ke promise ko await nahi karta. Sequential ke liye for-of + await, parallel controlled work ke liye Promise.all.

### Q121

**What does find return when no match exists?**

**English:** Undefined. This can be ambiguous if undefined is itself a valid matching value; findIndex returns -1 when there is no match.

**Hinglish:** find first matching element return karta hai. Match na ho toh undefined; agar undefined actual element ho sakta hai toh findIndex better.

### Q122

**Why does default Array.sort mishandle numeric order?**

**English:** Without a comparator, values are compared as string representations. A numeric ascending comparator uses a-b for finite numbers.

**Illustration:** Numeric string sorting

```js
return [22, 3, 12, 1].sort();
```

**Expected JSON:** [1,12,22,3]

[Chapter](readmes/theory/06-arrays-collections/README.md#q122)

**Hinglish:** Default sort values ko strings ki tarah compare karta hai. Numeric array ke liye (a,b)=>a-b comparator use karo.

### Q123

**What makes a comparator well formed?**

**English:** It should be consistent, transitive, antisymmetric in sign and free from side effects that change comparison outcomes. Otherwise ordering can differ across implementations.

**Hinglish:** Comparator consistent, antisymmetric aur transitive hona chahiye, same values par zero. Random comparator se results unpredictable ho sakte hain.

### Q124

**Is Array.sort stable?**

**English:** Modern ECMAScript requires stable sorting, preserving the relative order of equal comparator results. Sort still mutates the original array.

**Illustration:** Stable order under equal comparison

```js
const rows = [
  { k: 2, id: 'a' },
  { k: 1, id: 'b' },
  { k: 2, id: 'c' },
];
return rows.sort((a, b) => a.k - b.k).map((r) => r.id);
```

**Expected JSON:** ["b","a","c"]

[Chapter](readmes/theory/06-arrays-collections/README.md#q124)

**Hinglish:** Stable sort mein comparator zero dene par elements ka previous relative order preserve hota hai. Modern ECMAScript stable sort require karta hai.

### Q125

**What does toSorted change?**

**English:** It returns a sorted copy instead of changing the original array. It is useful for immutable updates and is available in modern engines.

**Illustration:** Sort copy mutation check

```js
const a = [4, 1, 3];
const b = a.toSorted((x, y) => x - y);
return [a, b];
```

**Expected JSON:** [[4,1,3],[1,3,4]]

[Chapter](readmes/theory/06-arrays-collections/README.md#q125)

**Hinglish:** toSorted sorted fresh array return karta hai aur receiver intact rakhta hai. Nested objects references fir bhi shared ho sakte hain.

### Q126

**What does toReversed return?**

**English:** A new array with reverse element order. Unlike reverse, it doesn't modify the input.

**Hinglish:** toReversed opposite order ki new array deta hai, unlike reverse jo original mutate karta hai.

### Q127

**When would toSpliced replace splice?**

**English:** When you want an array with changed positions but need to preserve the original array. It returns the updated copy rather than an array of removed elements.

**Illustration:** Remove versus copied splice

```js
const a = ['a', 'b', 'c'];
const b = a.toSpliced(1, 1, 'x', 'y');
return [a, b];
```

**Expected JSON:** [["a","b","c"],["a","x","y","c"]]

[Chapter](readmes/theory/06-arrays-collections/README.md#q127)

**Hinglish:** toSpliced update ka copy result deta hai jab state mutation avoid karna ho. splice original ko edit karta hai.

### Q128

**How does array.with help immutable updates?**

**English:** It returns a copy with one indexed position replaced, and supports negative indices. Out-of-range indices throw RangeError.

**Illustration:** Negative with index

```js
const a = [7, 8, 9];
return [a.with(-2, 5), a];
```

**Expected JSON:** [[7,5,9],[7,8,9]]

[Chapter](readmes/theory/06-arrays-collections/README.md#q128)

**Hinglish:** array.with(index,value) ek position replace karke new array deta hai. Negative index end se count aur invalid index RangeError.

### Q129

**What does Array.prototype.at(-1) return?**

**English:** The last element, or undefined for an empty array. It provides relative indexing without using length-1.

**Hinglish:** at(-1) array ke last element ko return karta hai. Empty array mein undefined; normal arr[-1] named property lookup hai.

### Q130

**What does includes use for equality?**

**English:** SameValueZero, allowing includes(NaN) to find NaN unlike indexOf. It doesn't recursively compare object contents.

**Illustration:** Sparse array membership

```js
const arr = [, 9];
return [
  Object.hasOwn(arr, 0),
  0 in arr,
  arr.includes(undefined),
  arr.indexOf(undefined),
];
```

**Expected JSON:** [false,false,true,-1]

[Chapter](readmes/theory/06-arrays-collections/README.md#q130)

**Hinglish:** includes SameValueZero equality use karta hai. Isliye [NaN].includes(NaN) true aur signed zeros equal hote hain.

### Q131

**Why do sparse holes behave differently than undefined elements?**

**English:** A hole lacks an own indexed property. Methods such as map skip many missing elements, while array iteration values can produce undefined for a hole.

**Illustration:** Sparse array membership

```js
const arr = [, 9];
return [
  Object.hasOwn(arr, 0),
  0 in arr,
  arr.includes(undefined),
  arr.indexOf(undefined),
];
```

**Expected JSON:** [false,false,true,-1]

[Chapter](readmes/theory/06-arrays-collections/README.md#q131)

**Hinglish:** Sparse hole actual absent property hai, undefined stored value nahi. map hole skip aur includes usse undefined read kar sakta hai.

### Q132

**What does delete arr[index] do?**

**English:** It removes that property but does not shift neighbors or shorten length. Splice removes and shifts when dense positional behavior is needed.

**Hinglish:** delete arr[i] index ki property hata deta hai lekin length same rehti hai. Compact removal chahiye toh splice.

### Q133

**How does Array.from treat an iterable?**

**English:** It consumes iterable values into a new array and can apply a mapping function. It also supports array-like objects with length when no iterator is supplied.

**Illustration:** Array.from map callback

```js
return Array.from({ length: 4 }, (_, i) => 2 * i + 1);
```

**Expected JSON:** [1,3,5,7]

[Chapter](readmes/theory/06-arrays-collections/README.md#q133)

**Hinglish:** Array.from iterable consume karke values ki array banata hai. Optional mapper conversion ke waqt transform kar sakta hai.

### Q134

**What distinction makes Array.of useful?**

**English:** Array.of(3) creates [3], whereas new Array(3) creates an array with length three and holes. Of always treats arguments as elements.

**Illustration:** Array constructor versus of

```js
return [new Array(4).length, Array.of(4).length, Object.hasOwn(new Array(4), 0)];
```

**Expected JSON:** [4,1,false]

[Chapter](readmes/theory/06-arrays-collections/README.md#q134)

**Hinglish:** Array.of(4) single element 4 banata hai; new Array(4) length 4 with holes banata hai. Number input ambiguity avoid hoti hai.

### Q135

**What does flatMap combine?**

**English:** It maps visited elements and flattens returned arrays one level. It is useful when one input produces zero, one or several result elements.

**Illustration:** FlatMap with missing items

```js
return [2, 3, 4].flatMap((n) => (n % 2 ? [n, n * 10] : []));
```

**Expected JSON:** [3,30]

[Chapter](readmes/theory/06-arrays-collections/README.md#q135)

**Hinglish:** flatMap ek mapping ke baad one-level flatten karta hai; callback empty array return karke item omit bhi kar sakta hai.

### Q136

**What does findLast do?**

**English:** It searches from the end and returns the first matching value in that direction or undefined. findLastIndex supplies the index instead.

**Hinglish:** findLast end se reverse search karke last matching value return karta hai, array ko reverse/mutate nahi karta.

### Q137

**How can you deduplicate primitive values with Set?**

**English:** Construct new Set(values) and spread its iteration result into an array. It preserves initial insertion order and follows SameValueZero equality.

**Illustration:** Set objects and primitive identities

```js
const a = { n: 1 },
  b = { n: 1 };
return [new Set([a, b, a]).size, new Set([+0, -0, NaN, NaN]).size];
```

**Expected JSON:** [2,2]

[Chapter](readmes/theory/06-arrays-collections/README.md#q137)

**Hinglish:** Set primitive duplicates ko equality rules ke hisab se remove karta hai. Spread se unique values insertion order mein wapas array bana lo.

### Q138

**Why doesn't Set deduplicate structurally equal objects?**

**English:** The keys are object identities. Choose a stable identity key or explicit structural equivalence strategy for records.

**Hinglish:** Set object content compare nahi karta, reference compare karta hai. ID-based dedup ke liye Map ya explicit key derive karo.

### Q139

**How does Map retain insertion history?**

**English:** Iteration follows first insertion order for existing keys. Changing a key's value preserves position; deleting and reinserting moves it to the end.

**Illustration:** Map reinsertion order

```js
const m = new Map([
  ['p', 1],
  ['q', 2],
]);
m.set('p', 3);
m.delete('p');
m.set('p', 4);
return [...m];
```

**Expected JSON:** [["q",2],["p",4]]

[Chapter](readmes/theory/06-arrays-collections/README.md#q139)

**Hinglish:** Map insertion order retain karta hai; existing key update position same rakhta hai, delete aur reinsert end mein append karta hai.

### Q140

**Why does WeakMap not provide size or iteration?**

**English:** The presence of weak keys is affected by garbage collection timing. Exposing membership enumeration would make reachability timing observable.

**Hinglish:** WeakMap key reachability GC-dependent hai. Enumeration/size expose karna nondeterministic collection state reveal karega, isliye API nahi deta.

### Q141

**Which values can modern WeakMap use as keys?**

**English:** Objects and nonregistered symbols under modern ECMAScript. Check engine support for symbol weak keys; ordinary primitives and registered symbols are unsuitable.

**Hinglish:** Modern WeakMap object aur nonregistered symbols accept kar sakta hai; registered symbols, string/number keys nahi. Runtime support check karo.

### Q142

**When would Set.intersection be convenient?**

**English:** To return values appearing in two sets under Set equality. Method compatibility depends on the engine; feature detect for older runtimes.

**Hinglish:** intersection dono sets mein common values ka new set deta hai, jaise selected users aur eligible users ka overlap.

### Q143

**What does Set.difference calculate?**

**English:** It returns a new set containing receiver elements absent from the supplied set-like object. Order follows the method's specification, and the receiver is not mutated.

**Hinglish:** difference receiver set mein woh values rakhta hai jo doosre set mein nahi. Direction matters: A-B aur B-A alag hain.

### Q144

**What does Set.symmetricDifference calculate?**

**English:** It builds a new set of values present in exactly one of the two inputs. Useful when comparing selections; distinguish it from ordinary one-sided difference.

**Hinglish:** symmetricDifference values leta hai jo exactly ek set mein present hain. Common values exclude hoti hain, result new set hai.

### Q145

**How does Object.groupBy differ from Map.groupBy?**

**English:** Object.groupBy groups under property keys in a null-prototype object, coercing keys; Map.groupBy preserves arbitrary key identities in a Map.

**Illustration:** GroupBy key coercion

```js
const a = Object.groupBy([1, 2, 3], (n) => n % 2);
return [Object.getPrototypeOf(a) === null, a['0'], a['1']];
```

**Expected JSON:** [true,[2],[1,3]]

[Chapter](readmes/theory/06-arrays-collections/README.md#q145)

**Hinglish:** Object.groupBy keys property strings/symbols mein convert karta hai; Map.groupBy actual key identity preserve karta hai. Object result null-prototype hota hai.

### Q146

**Why can Array.fromAsync improve asynchronous iteration?**

**English:** It consumes sync or async iterable/array-like values and supports an async mapping function, producing a promise for the array; it isn't a parallel Promise.all replacement.

**Hinglish:** Array.fromAsync async iterable ko sequentially await karke array accumulate kar sakta hai. Large stream ke liye full collection memory cost samjho.

### Q147

**When does a typed array outperform a standard array?**

**English:** It provides fixed element-format storage backed by a binary buffer, making binary processing and predictable numeric layout convenient. Performance depends on workload and engine.

**Hinglish:** Typed array fixed binary element representation use karta hai, numeric buffer work mein compact storage aur predictable layout milta hai. Har case faster ho zaroori nahi.

### Q148

**What is DataView used for?**

**English:** Reading and writing multi-byte numeric values in an ArrayBuffer with explicit offsets and endianness. Typed arrays use their own element layout.

**Illustration:** DataView endian reading

```js
const v = new DataView(new ArrayBuffer(2));
v.setUint16(0, 0x1234, false);
return [v.getUint16(0, false), v.getUint16(0, true)];
```

**Expected JSON:** [4660,13330]

[Chapter](readmes/theory/06-arrays-collections/README.md#q148)

**Hinglish:** DataView raw buffer par mixed binary types read/write karta hai; explicit endianness aur byte offsets binary protocol parsing mein useful hain.

### Q149

**Why does Uint8Array assignment wrap numbers?**

**English:** Normal unsigned eight-bit conversion maps values modulo 256 after numeric conversion. Uint8ClampedArray instead clamps and rounds into the representable range.

**Illustration:** Typed array wrap and clamp

```js
return [
  [...new Uint8Array([260, -1, 2.9])],
  [...new Uint8ClampedArray([260, -1, 2.9])],
];
```

**Expected JSON:** [[4,255,2],[255,0,3]]

[Chapter](readmes/theory/06-arrays-collections/README.md#q149)

**Hinglish:** Uint8Array unsigned 8-bit conversion karti hai, so 256 zero aur -1 255 ban sakta hai. Clamped array ka behavior different hai.

### Q150

**Why is a typed array not interchangeable with Array?**

**English:** It has fixed binary element representation, doesn't support changing length using push/splice, and uses typed array-specific operations and brand rules.

**Hinglish:** Typed array normal Array nahi, binary buffer view hai. Numeric elements ka fixed representation aur length semantics alag; push/splice available nahi.

## Answers · 07. Numbers Bigint Math

[↑ Index](#question-index)

### Q151

**Why does 0.1 + 0.2 differ from 0.3?**

**English:** Binary floating-point cannot represent all decimal fractions exactly. The sum and 0.3 round to nearby but different representable numbers.

**Illustration:** Floating rounding formatting

```js
return [0.1 + 0.2 === 0.3, (0.1 + 0.2).toFixed(2)];
```

**Expected JSON:** [false,"0.30"]

[Chapter](readmes/theory/07-numbers-bigint-math/README.md#q151)

**Hinglish:** Number binary floating-point use karta hai, decimal 0.1 aur 0.2 exactly represent nahi hote. Addition mein chhota rounding difference aa sakta hai.

### Q152

**When is Number.EPSILON useful?**

**English:** It represents the spacing between 1 and the next representable number greater than 1. Relative or scale-aware comparisons are usually better than a fixed epsilon for arbitrary magnitudes.

**Hinglish:** Number.EPSILON 1 ke aas-paas representable numbers ka gap hai. Approx comparison mein magnitude ke hisab se tolerance choose karo.

### Q153

**What makes a safe integer?**

**English:** An integer in the inclusive range between -(2^53-1) and 2^53-1, where Number can represent consecutive integers exactly.

**Illustration:** Safe integer boundary

```js
const n = Number.MAX_SAFE_INTEGER;
return [n + 1 === n + 2, Number.isSafeInteger(n), Number.isSafeInteger(n + 1)];
```

**Expected JSON:** [true,true,false]

[Chapter](readmes/theory/07-numbers-bigint-math/README.md#q153)

**Hinglish:** Safe integer Number range -(2^53-1) se +(2^53-1) tak hai, jahan integers ki exact representation distinguish hoti hai.

### Q154

**What happens to a Number beyond the safe range?**

**English:** Some distinct integer values round to the same Number, making exact counting or identifiers unsafe. Consider BigInt or strings instead.

**Illustration:** Safe integer boundary

```js
const n = Number.MAX_SAFE_INTEGER;
return [n + 1 === n + 2, Number.isSafeInteger(n), Number.isSafeInteger(n + 1)];
```

**Expected JSON:** [true,true,false]

[Chapter](readmes/theory/07-numbers-bigint-math/README.md#q154)

**Hinglish:** Safe range ke bahar adjacent integer values same Number tak round ho sakti hain. Exact large integer ke liye BigInt use karo.

### Q155

**How can signed zero be detected?**

**English:** Object.is(x, -0) distinguishes it. Division by zero also exposes the sign in Infinity, but Object.is is clearer.

**Illustration:** Object.is signed zero

```js
return [0 === -0, Object.is(0, -0), Object.is(NaN, NaN), NaN === NaN];
```

**Expected JSON:** [true,false,true,false]

[Chapter](readmes/theory/07-numbers-bigint-math/README.md#q155)

**Hinglish:** Object.is(value,-0) negative zero detect karta hai, normal === nahi. 1/-0 negative Infinity bhi deta hai.

### Q156

**What does Number.isFinite reject?**

**English:** It accepts only finite Number values; Infinity, -Infinity, NaN and nonnumbers return false. Global isFinite coerces first.

**Hinglish:** Number.isFinite actual finite numbers accept karta hai, Infinity, NaN aur numeric strings reject; global isFinite coercion karta hai.

### Q157

**What happens when BigInt values are divided?**

**English:** Integer division truncates toward zero. Use Number arithmetic or rational representations if fractional results are required.

**Illustration:** BigInt quotient and remainder

```js
return [String(-11n / 4n), String(-11n % 4n)];
```

**Expected JSON:** ["-2","-3"]

[Chapter](readmes/theory/07-numbers-bigint-math/README.md#q157)

**Hinglish:** BigInt division fractional part truncate karke integer deta hai; 5n/2n ka 2n. Zero divisor RangeError deta hai.

### Q158

**Can Math functions consume BigInt directly?**

**English:** Most Math operations expect Number and throw for BigInt. Use appropriate BigInt arithmetic or explicit safe conversions.

**Hinglish:** Math methods BigInt accept nahi karte; explicit Number conversion precision lose kar sakti hai. Integer algorithm ya BigInt operations use karo.

### Q159

**Why should money not be stored as floating-point major units?**

**English:** Fractions such as 0.1 can produce rounding errors across calculations. Integer minor units or a decimal library with explicit rounding are often safer.

**Hinglish:** Floating-point currency totals rounding errors accumulate kar sakte hain. Smallest units jaise paise integers mein store karo aur rounding policy explicit rakho.

### Q160

**How do remainder and mathematical modulo differ with negative dividends?**

**English:** JavaScript % is remainder with sign following the dividend. For positive modulus m, ((x % m) + m) % m provides a nonnegative modulo.

**Illustration:** Signed modulo correction

```js
const n = -13,
  m = 5;
return [n % m, ((n % m) + m) % m];
```

**Expected JSON:** [-3,2]

[Chapter](readmes/theory/07-numbers-bigint-math/README.md#q160)

**Hinglish:** JS % remainder ka sign dividend se aata hai. Positive m ke saath ((n % m)+m)%m mathematical nonnegative modulo deta hai.

### Q161

**What is the difference between Math.floor and Math.trunc?**

**English:** Floor rounds toward negative infinity while trunc removes the fractional portion toward zero. They differ for negative nonintegers.

**Hinglish:** floor neeche integer ki taraf round karta hai, trunc zero ki taraf. Negative -2.7 par floor -3 aur trunc -2 hoga.

### Q162

**Why avoid bitwise operators for large integer arithmetic?**

**English:** Number bitwise operations generally convert to 32-bit integer representations, discarding high bits. BigInt supports arbitrary-width bitwise operations with different constraints.

**Hinglish:** Number bitwise operations operands ko 32-bit representation tak convert karte hain. Large integer bits lose ho sakte hain; BigInt operations suitable ho sakte hain.

### Q163

**What does >>> accomplish?**

**English:** Unsigned right shift interprets a Number's 32-bit representation as unsigned and inserts zero bits. BigInt does not define this unsigned shift.

**Illustration:** Unsigned shift

```js
return [-2 >> 1, -2 >>> 1];
```

**Expected JSON:** [-1,2147483647]

[Chapter](readmes/theory/07-numbers-bigint-math/README.md#q163)

**Hinglish:** Unsigned right shift Number ko unsigned 32-bit representation mein shift karta hai aur left bits zero fill karta hai. BigInt ke liye >>> nahi.

### Q164

**Why is Math.random inappropriate for secret tokens?**

**English:** It is not specified as cryptographically secure. Use Web Crypto getRandomValues or crypto.randomUUID where suitable.

**Hinglish:** Math.random cryptographic unpredictability guarantee nahi karta. Secret tokens ke liye host secure random API jaise crypto.getRandomValues use karo.

### Q165

**How can inclusive random integer ranges avoid a common off-by-one?**

**English:** For a small ordinary range, floor(random*(max-min+1))+min gives min through max. Use cryptographic random and unbiased rejection sampling when security matters.

**Hinglish:** Inclusive integer range mein min aur max dono count karne ke liye floor(random*(max-min+1))+min, reasonable numeric bounds ke andar use karo.

### Q166

**Why doesn't Number.prototype.toFixed solve financial precision?**

**English:** It formats an already rounded binary value and returns a string. It does not make earlier floating-point computations exact.

**Illustration:** Floating rounding formatting

```js
return [0.1 + 0.2 === 0.3, (0.1 + 0.2).toFixed(2)];
```

**Expected JSON:** [false,"0.30"]

[Chapter](readmes/theory/07-numbers-bigint-math/README.md#q166)

**Hinglish:** toFixed rounded text return karta hai, underlying binary representation aur earlier arithmetic errors fix nahi karta. Exact units/decimal arithmetic use karo.

## Answers · 08. Strings Unicode RegExp

[↑ Index](#question-index)

### Q167

**How do strings behave under mutation?**

**English:** String values are immutable; methods return new values. Assigning to a character index doesn't rewrite the original primitive.

**Hinglish:** String immutable primitive hai. s[0] change karne se original string update nahi; replace ya slice se new string banti hai.

### Q168

**Why can string.length count more than visible characters?**

**English:** Length measures UTF-16 code units. Supplementary code points occupy two units and a displayed grapheme may contain multiple code points.

**Illustration:** UTF-16 versus code points

```js
const s = 'A😀';
return [s.length, [...s].length, s.codePointAt(1)];
```

**Expected JSON:** [3,2,128512]

[Chapter](readmes/theory/08-strings-unicode-regexp/README.md#q168)

**Hinglish:** length UTF-16 code units count karta hai, visual glyphs nahi. Emoji multiple units aur combining characters multiple code points ho sakte hain.

### Q169

**What does for-of over a string iterate?**

**English:** String iteration yields Unicode code points as strings, not necessarily complete grapheme clusters. Use Intl.Segmenter for user-perceived grapheme segmentation when supported.

**Illustration:** UTF-16 versus code points

```js
const s = 'A😀';
return [s.length, [...s].length, s.codePointAt(1)];
```

**Expected JSON:** [3,2,128512]

[Chapter](readmes/theory/08-strings-unicode-regexp/README.md#q169)

**Hinglish:** for-of string ke Unicode code points iterate karta hai, har visible grapheme nahi. Grapheme segmentation ke liye Intl.Segmenter useful hai.

### Q170

**What is the difference between charCodeAt and codePointAt?**

**English:** CharCodeAt returns the code unit at an index. CodePointAt may combine a valid surrogate pair beginning at that index into a full code point.

**Hinglish:** charCodeAt ek UTF-16 code unit return karta hai; codePointAt valid surrogate pair se full code point read kar sakta hai.

### Q171

**Why should an app normalize Unicode when comparing input?**

**English:** Different code point sequences can display equivalent text, such as a letter with a combining mark. String.normalize can canonicalize forms, but choose normalization based on domain and avoid corrupting opaque tokens.

**Illustration:** Canonical Unicode forms

```js
const a = 'e\u0301',
  b = '\u00e9';
return [a === b, a.normalize() === b.normalize()];
```

**Expected JSON:** [false,true]

[Chapter](readmes/theory/08-strings-unicode-regexp/README.md#q171)

**Hinglish:** Visually same accented text different code point sequences mein ho sakta hai. normalize('NFC') comparison consistent bana sakta hai, case folding alag hai.

### Q172

**What is localeCompare designed for?**

**English:** Locale-sensitive string comparison with optional locale and collation options. Do not assume the result is exactly -1 or 1; only its sign matters.

**Hinglish:** localeCompare locale-specific ordering ke liye hai. Result ka sign relevant hai, exact -1 ya 1 assume nahi.

### Q173

**When would Intl.Collator be preferable to repeated localeCompare?**

**English:** A reusable collator avoids repeating configuration and supports consistent locale-sensitive sort comparisons. Use the compare method as a comparator.

**Hinglish:** Intl.Collator ek reusable comparator banata hai, jo large repeated sorting mein locale/options consistently apply karne ke liye convenient hai.

### Q174

**How do startsWith, endsWith and includes treat case?**

**English:** They compare exact string code-unit sequences and are case-sensitive. Normalize case or use locale-appropriate logic when case-insensitivity is a requirement.

**Hinglish:** startsWith, endsWith aur includes ordinarily case-sensitive string comparisons karte hain. Case-insensitive search ke liye appropriate normalization choose karo.

### Q175

**How does replaceAll differ from replace with a string search?**

**English:** Replace changes the first matching occurrence when given a string; replaceAll changes every nonoverlapping occurrence. A regex argument to replaceAll must have the global flag.

**Hinglish:** String search ke saath replace sirf pehla match replace karta hai, replaceAll har match. Regex replaceAll ke liye global flag required hai.

### Q176

**What role does a replacement callback play?**

**English:** It receives match data and returns text for that match, allowing replacement logic rather than substitution string patterns. It can avoid accidental special dollar-token interpretation in user data.

**Illustration:** String replacement callback

```js
return 'x2 y9'.replace(/\d/g, (d) => String(Number(d) + 1));
```

**Expected JSON:** "x3 y10"

[Chapter](readmes/theory/08-strings-unicode-regexp/README.md#q176)

**Hinglish:** Replacement function match ke details le kar dynamic replacement string calculate karta hai. Dollar substitution syntax ki jagah actual callback result insert hota hai.

### Q177

**What distinguishes split with limit from slicing the result?**

**English:** Split's limit caps the number of returned pieces during the operation. It does not necessarily preserve the unprocessed remainder as the last piece.

**Illustration:** String split limit

```js
return 'a:b:c:d'.split(':', 2);
```

**Expected JSON:** ["a","b"]

[Chapter](readmes/theory/08-strings-unicode-regexp/README.md#q177)

**Hinglish:** split limit output pieces ki count cap karta hai aur leftover necessarily preserve nahi. Puri split karke slice ka allocation aur semantics differ kar sakte hain.

### Q178

**What does padStart do with a multicharacter padding string?**

**English:** It repeats and truncates the padding string so the result reaches the target code-unit length, unless the original is already long enough.

**Hinglish:** padStart needed length tak padding repeat karta hai aur extra characters truncate karta hai. Original string immutable rehti hai.

### Q179

**Why can RegExp.test alternate between true and false?**

**English:** A global or sticky regex updates lastIndex during matching. Reusing that stateful object without resetting lastIndex can surprise subsequent calls.

**Illustration:** Global regex state

```js
const r = /a/g;
return [r.test('a'), r.lastIndex, r.test('a'), r.lastIndex];
```

**Expected JSON:** [true,1,false,0]

[Chapter](readmes/theory/08-strings-unicode-regexp/README.md#q179)

**Hinglish:** Global ya sticky RegExp test lastIndex update karta hai. Same string repeatedly test karne par matching starting position badalti hai.

### Q180

**What makes the sticky regex flag different from the global flag?**

**English:** Sticky matching must start exactly at lastIndex. Global matching can scan forward to a later match; both track lastIndex.

**Illustration:** Sticky regex position

```js
const r = /x/y;
r.lastIndex = 1;
const a = r.test('abx');
r.lastIndex = 2;
return [a, r.test('abx')];
```

**Expected JSON:** [false,true]

[Chapter](readmes/theory/08-strings-unicode-regexp/README.md#q180)

**Hinglish:** Sticky y flag exactly lastIndex position se match demand karta hai. Global g flag wahan se aage bhi valid match dhoondh sakta hai.

### Q181

**What does the u flag change in regex?**

**English:** It enables Unicode-aware parsing and matching semantics, including code point handling for many escapes. It does not automatically normalize text or match grapheme clusters.

**Hinglish:** u regex flag Unicode code-point semantics aur stricter escaping enable karta hai. Surrogate pairs ko ek code point maana ja sakta hai.

### Q182

**What is the purpose of the v regex flag?**

**English:** Unicode sets mode adds set operations and additional string-oriented Unicode properties. It is mutually exclusive with u and requires a compatible engine.

**Hinglish:** v flag Unicode sets aur intersection/subtraction jaise richer character-class operations support karta hai. u aur v mutually exclusive hain.

### Q183

**How does a named capture group improve a pattern?**

**English:** It associates a name with a captured substring, making consumers less reliant on numeric group positions. Use the groups property of match results when groups exist.

**Hinglish:** Named group match data ko readable label se access karne deta hai, jaise groups.year, instead numeric group positions ya fragile ordering.

### Q184

**What makes catastrophic regex backtracking risky?**

**English:** Certain nested or ambiguous quantifiers cause search work to grow explosively for malicious input. Bound input length, simplify the expression, or use a nonbacktracking parser.

**Hinglish:** Nested ambiguous repetition regex engine ko bahut saare alternatives try karwa sakti hai. Long adversarial strings UI/server CPU block kar sakti hain.

### Q185

**When does RegExp.escape help?**

**English:** It escapes arbitrary text for literal embedding into a dynamic pattern, including cases manual backslash replacement misses. Check engine support and never escape a pattern intended as regex syntax.

**Hinglish:** RegExp.escape user string ko pattern mein literal match ke liye escape karta hai. Har runtime mein available nahi, feature-detect karo.

### Q186

**What is the benefit of matching indices via the d flag?**

**English:** Match results include start and end offsets for captured groups. They support highlighting and parsing without separately searching captured text.

**Illustration:** Regex match indices

```js
const m = /(?<item>tea)/d.exec('iced tea');
return m.indices.groups.item;
```

**Expected JSON:** [5,8]

[Chapter](readmes/theory/08-strings-unicode-regexp/README.md#q186)

**Hinglish:** d flag match/capture ke start aur end offsets indices result mein provide karta hai, useful highlighting aur parsing without manually offset calculation.

### Q187

**How can you tell whether a string contains unpaired surrogates?**

**English:** Modern String.prototype.isWellFormed checks for lone surrogate code units; toWellFormed replaces such units with the replacement character.

**Illustration:** Well-formed string repair

```js
const s = '\ud800x';
return [s.isWellFormed(), s.toWellFormed()];
```

**Expected JSON:** [false,"�x"]

[Chapter](readmes/theory/08-strings-unicode-regexp/README.md#q187)

**Hinglish:** isWellFormed unpaired UTF-16 surrogates detect karne mein help karta hai; toWellFormed invalid units ko replacement character deta hai.

### Q188

**Why is encoding user text different from escaping HTML?**

**English:** URL encoding protects delimiters in a URL component; HTML escaping protects markup interpretation. Choose context-specific mechanisms and prefer DOM textContent for plain text.

**Hinglish:** URL encoding, JSON escaping aur HTML escaping contexts alag hain. HTML text display ke liye textContent prefer karo; encoding alone safe DOM injection nahi banata.

## Answers · 09. Promises Async

[↑ Index](#question-index)

### Q189

**What three states does a promise have?**

**English:** Pending, fulfilled or rejected. Fulfilled and rejected are settled states; further attempts to settle the same promise do not change its result.

**Concept diagram**

```text
pending --fulfill(value)--> fulfilled(value)
        \--reject(reason)--> rejected(reason)
fulfilled/rejected are settled; subsequent attempts cannot change outcome.
```

[Chapter](readmes/theory/09-promises-async/README.md#q189)

**Hinglish:** Promise pending, fulfilled ya rejected state mein hota hai. Fulfilled/rejected collectively settled hain aur settlement once happens.

### Q190

**What does it mean for a promise to be resolved but still pending?**

**English:** Resolving to a pending thenable locks the promise to that outcome. It may remain pending until the adopted thenable settles.

**Hinglish:** Promise kisi pending thenable ke result se locked ho sakta hai. Resolve ho gaya, lekin underlying value settle hone tak state pending rahega.

### Q191

**Does calling the Promise constructor defer its executor?**

**English:** No. The executor runs synchronously during construction. Registered then handlers run asynchronously as promise reaction jobs.

**Illustration:** Promise executor scheduling

```js
const a = [];
const p = new Promise((r) => {
  a.push('executor');
  r(7);
});
p.then((n) => a.push(n));
a.push('sync');
await p;
return a;
```

**Expected JSON:** ["executor","sync",7]

[Chapter](readmes/theory/09-promises-async/README.md#q191)

**Hinglish:** Promise constructor executor synchronously run karta hai. then reactions later microtask mein run hoti hain; creation automatically work defer nahi karti.

### Q192

**Why does then always return a new promise?**

**English:** Its callback result determines a separate downstream promise, allowing independent continuations. A thrown exception rejects that returned promise.

**Illustration:** Promise continuation return

```js
return await Promise.resolve(3)
  .then((n) => n + 4)
  .then((n) => n * 2);
```

**Expected JSON:** 14

[Chapter](readmes/theory/09-promises-async/README.md#q192)

**Hinglish:** then ka resulting promise callback result adopt karta hai, thrown exception ko rejection banata hai. Isliye chaining mein har step naya promise hai.

### Q193

**What does catch actually handle?**

**English:** Catch is effectively then(undefined, onRejected) for the promise it follows. It handles upstream rejection, not errors thrown by an unrelated branch.

**Illustration:** Recovering from rejected promise

```js
return await Promise.reject('missing')
  .catch((x) => x.length)
  .then((n) => n + 1);
```

**Expected JSON:** 8

[Chapter](readmes/theory/09-promises-async/README.md#q193)

**Hinglish:** catch rejection handler hai; preceding chain ki rejection ya thrown error handle karta hai. Handler return value se chain recover bhi ho sakti hai.

### Q194

**How does finally influence settlement?**

**English:** A normally completing cleanup preserves the original settlement. Throwing or returning a rejected promise from finally replaces the downstream rejection with the cleanup failure.

**Illustration:** Finally preserving result

```js
return await Promise.resolve(4).finally(() => 99);
```

**Expected JSON:** 4

[Chapter](readmes/theory/09-promises-async/README.md#q194)

**Hinglish:** finally cleanup run karta hai regardless settlement. Normal completion original state pass through, throw/reject original outcome replace kar sakta hai.

### Q195

**How are thenables assimilated?**

**English:** Promise resolution inspects and calls an object's callable then method under specified scheduling and guarding rules. This lets promises interoperate with other thenable implementations.

**Hinglish:** Promise resolution thenable ka then method obtain/call karke uski eventual settlement adopt karti hai, multiple settlement attempts ignore hote hain.

### Q196

**What is Promise.all's ordering contract?**

**English:** On success it returns fulfillment values in input iteration order, regardless of completion order. A rejection produces a rejection of the aggregate without canceling remaining operations.

**Illustration:** All result input order

```js
const a = new Promise((r) => setTimeout(() => r('slow'), 10));
return await Promise.all([a, Promise.resolve('fast'), 7]);
```

**Expected JSON:** ["slow","fast",7]

[Chapter](readmes/theory/09-promises-async/README.md#q196)

**Hinglish:** Promise.all input order mein values return karta hai, finishing order mein nahi. Kisi input ki rejection overall result reject karti hai.

### Q197

**When is Promise.allSettled the better choice?**

**English:** When every outcome must be reported even if some operations fail. It returns per-input status records with value or reason after all settle.

**Illustration:** AllSettled records

```js
return await Promise.allSettled([Promise.resolve(2), Promise.reject('bad')]);
```

**Expected JSON:** [{"status":"fulfilled","value":2},{"status":"rejected","reason":"bad"}]

[Chapter](readmes/theory/09-promises-async/README.md#q197)

**Hinglish:** allSettled use karo jab har task ka success/failure status chahiye, even kuch fail ho jaaye. Result records input order mein aate hain.

### Q198

**What does Promise.race resolve on?**

**English:** The first settled input determines fulfillment or rejection; racing an empty iterable remains pending. It does not cancel the losing operations.

**Illustration:** Race's empty pending status

```js
const race = Promise.race([]);
let settled = false;
race.then(
  () => (settled = true),
  () => (settled = true)
);
await Promise.resolve();
return settled;
```

**Expected JSON:** false

[Chapter](readmes/theory/09-promises-async/README.md#q198)

**Hinglish:** race first settle hone wale input ka value ya rejection leta hai. Empty iterable pending forever; remaining tasks cancel nahi hote.

### Q199

**How does Promise.any treat rejection?**

**English:** It fulfills on the first fulfillment. When every input rejects, including an empty iterable, it rejects with an AggregateError.

**Illustration:** Any tolerates early rejection

```js
return await Promise.any([Promise.reject('no'), Promise.resolve('yes')]);
```

**Expected JSON:** "yes"

[Chapter](readmes/theory/09-promises-async/README.md#q199)

**Hinglish:** any first fulfilled promise leta hai. Sirf sab reject hone par AggregateError milta hai jisme errors input order mein hain.

### Q200

**What is Promise.withResolvers useful for?**

**English:** It exposes a promise together with its resolve and reject functions without manually capturing them in an executor. Keep ownership clear to avoid unresolved work.

**Illustration:** External resolver once only

```js
const { promise, resolve, reject } = Promise.withResolvers();
resolve(4);
reject('later');
resolve(5);
return await promise;
```

**Expected JSON:** 4

[Chapter](readmes/theory/09-promises-async/README.md#q200)

**Hinglish:** withResolvers ek object mein promise, resolve aur reject provide karta hai. External event ko future promise settlement se link karna simpler hota hai.

### Q201

**What does Promise.try simplify?**

**English:** In supporting engines it invokes a callback and captures synchronous throws or asynchronous results as a promise. It differs from scheduling the callback inside a later then job.

**Hinglish:** Promise.try callback ki sync return, throw aur promise output ko uniform promise result mein wrap karta hai. Legacy runtime support check karo.

### Q202

**What does an async function always return?**

**English:** A promise that fulfills with the returned value or rejects with an uncaught exception. Returning an existing promise adopts its settlement rather than returning the same identity.

**Illustration:** Async returning promise identity

```js
const p = Promise.resolve(3);
async function f() {
  return p;
}
const q = f();
return [q === p, await q];
```

**Expected JSON:** [false,3]

[Chapter](readmes/theory/09-promises-async/README.md#q202)

**Hinglish:** Async function always promise return karti hai, even normal return value ho. Thrown error rejected promise ban jata hai.

### Q203

**What happens at an await expression?**

**English:** It performs promise resolution for the operand and suspends the current async evaluation until a continuation job can resume. It does not block the entire JS thread.

**Hinglish:** await operand ko promise resolution se process karta hai aur current async function suspend hota hai. Whole JS thread block nahi hota.

### Q204

**How should errors be handled across await calls?**

**English:** Wrap the await in try/catch if handling locally, and rethrow when callers should know about failure. Returning a promise without await inside try may skip local rejection handling.

**Illustration:** Await in try catches rejection

```js
async function f() {
  try {
    return await Promise.reject('fail');
  } catch (e) {
    return 'caught ' + e;
  }
}
return await f();
```

**Expected JSON:** "caught fail"

[Chapter](readmes/theory/09-promises-async/README.md#q204)

**Hinglish:** Related awaited operations ko try/catch mein wrap karo aur expected failure handle karo. Catch mein meaningful recovery ya rethrow choose karo.

### Q205

**Why can sequential await calls waste time?**

**English:** Independent I/O waits can overlap if started before awaiting a combined result. Preserve sequential ordering when later operations require earlier results or concurrency is unsafe.

**Hinglish:** Independent tasks ko ek-ek await karna total latency add kar sakta hai. Concurrent start karke await Promise.all useful hai unless dependency hai.

### Q206

**Why can Promise.all launch too many requests?**

**English:** Creating all the promises starts work without controlling in-flight count. A bounded worker pool can reduce resource exhaustion and honor service constraints.

**Hinglish:** Promise.all already-created promises ko observe karta hai; map se hazaar requests start karna server overload kar sakta hai. Bounded concurrency use karo.

### Q207

**What is cooperative cancellation?**

**English:** An API observes an AbortSignal or equivalent cancellation state, then stops or declines further work. JavaScript promises do not cancel their underlying operations automatically.

**Hinglish:** Cooperative cancellation mein operation regularly cancel signal inspect karke cleanly stop karta hai; signal arbitrary running code forcibly interrupt nahi karta.

### Q208

**What does AbortController.abort communicate?**

**English:** It marks the associated signal aborted and notifies listeners. APIs that honor the signal can reject or stop; unrelated operations continue.

**Hinglish:** AbortController.abort signal aborted state aur reason communicate karta hai. Fetch jaise APIs signal respect karte hain, custom task ko implement karna padega.

### Q209

**How can you prevent a stale fetch response from replacing newer state?**

**English:** Abort obsolete requests where supported and also associate each request with a current generation token. Only the latest valid request may commit results.

**Hinglish:** Request ID/version store karo ya previous request abort karo; response apply se pehle current version verify karne par old response newer state overwrite nahi karega.

### Q210

**Why should asynchronous retry have limits and backoff?**

**English:** Immediate unlimited retries amplify failures. Retry transient errors selectively with capped exponential backoff, jitter and cancellation; avoid repeating non-idempotent operations unsafely.

**Hinglish:** Retry infinite loop downstream overload kar sakta hai. Maximum attempts, delay/backoff aur retryable error classification rakho; non-idempotent actions carefully handle karo.

### Q211

**What is a promise rejection that isn't handled?**

**English:** A rejection without an attached relevant handler can trigger host-specific diagnostics or events. Attach handling at the correct boundary rather than swallowing all errors globally.

**Hinglish:** Rejection handler timely attach na ho toh runtime unhandled rejection report kar sakta hai. Host policies differ; promise chains properly return/await karo.

### Q212

**What is a deferred-value wrapper's principal risk?**

**English:** External resolve/reject ownership can become ambiguous, leaving pending promises forever or hiding errors. Prefer structured lifecycle ownership and guaranteed settlement or cancellation.

**Hinglish:** Deferred wrapper resolve/reject external code mein expose karta hai, jisse double-settle attempts ignored aur forgot settlement se hanging work ho sakta hai.

### Q213

**How does an asynchronous generator differ from an async function?**

**English:** It produces an async iterator whose next calls return promises of iteration result objects. Values can arrive incrementally without accumulating an entire collection.

**Hinglish:** Async generator multiple asynchronously produced values yield karta hai aur async iterator return karta hai. Async function single promise result return karti hai.

## Answers · 10. Event Loop Concurrency

[↑ Index](#question-index)

### Q214

**Is the browser's JavaScript engine the entire event loop?**

**English:** No. The host coordinates tasks, microtasks, input, timers and rendering. ECMAScript defines language execution and jobs, but browsers define scheduling rules.

**Concept diagram**

```text
Browser event loop (simplified)
  Task (timer, input, script) -> JS call stack runs
                  | stack becomes empty
                  v
  Microtask checkpoint -> drain promise reactions / queueMicrotask
                  | when applicable
                  v
  Rendering opportunity -> next task
```

[Chapter](readmes/theory/10-event-loop-concurrency/README.md#q214)

**Hinglish:** JS engine language execution karta hai, browser host event loop tasks, rendering aur APIs coordinate karta hai. Dono layers identify karo.

### Q215

**What is run-to-completion execution?**

**English:** A JavaScript job executes synchronously until it returns or suspends. Other tasks do not interrupt ordinary same-agent synchronous code halfway through.

**Hinglish:** Ek running JS task apna stack complete karta hai before another queued task enters same agent. Callbacks synchronous invocation ke through reenter kar sakte hain.

### Q216

**When do promise reactions normally execute in a browser?**

**English:** They are microtasks processed at a microtask checkpoint after the current synchronous work, before moving to a later ordinary task.

**Illustration:** Microtask queued during reaction

```js
const a = [];
Promise.resolve().then(() => {
  a.push('first');
  queueMicrotask(() => a.push('nested'));
});
queueMicrotask(() => a.push('second'));
await new Promise((r) => setTimeout(r, 0));
return a;
```

**Expected JSON:** ["first","second","nested"]

[Chapter](readmes/theory/10-event-loop-concurrency/README.md#q216)

**Hinglish:** Promise reactions microtasks mein queue hoti hain; current JS stack complete hone par checkpoint mein normally run, next task se pehle.

### Q217

**What is queueMicrotask for?**

**English:** It schedules a callback at the microtask checkpoint. It is useful for deferring work within an event-loop turn without the semantics of a promise rejection.

**Hinglish:** queueMicrotask callback ko microtask queue mein schedule karta hai. Promise bridge ke bina post-current synchronous work organize kar sakte ho.

### Q218

**How can recursively scheduled microtasks starve the UI?**

**English:** If each microtask adds another continuously, the queue may never drain. Rendering and ordinary tasks then cannot progress; yield bounded chunks to later tasks.

**Hinglish:** Microtask checkpoint queue empty hone tak run karta hai. Agar har microtask nayi microtask queue kare, rendering aur timers delay ho sakte hain.

### Q219

**Does setTimeout guarantee exact execution time?**

**English:** It establishes a delay after which the callback becomes eligible, not an exact deadline. Busy code, throttling and host policies can postpone execution.

**Illustration:** Timer versus microtask

```js
const a = [];
setTimeout(() => a.push('timer'), 0);
queueMicrotask(() => a.push('micro'));
a.push('sync');
await new Promise((r) => setTimeout(r, 10));
return a;
```

**Expected JSON:** ["sync","micro","timer"]

[Chapter](readmes/theory/10-event-loop-concurrency/README.md#q219)

**Hinglish:** setTimeout delay minimum scheduling threshold hai, exact clock guarantee nahi. Busy stack, throttling aur host policies callback delay kar sakti hain.

### Q220

**What is requestAnimationFrame useful for?**

**English:** It schedules visual updates before an upcoming repaint in a browser context. Use the provided timestamp and avoid assuming fixed 60Hz frames.

**Hinglish:** requestAnimationFrame rendering se pehle callback schedule karta hai. Animation progress timestamp se calculate karo, fixed frame interval assume mat karo.

### Q221

**What is the use case for a dedicated Web Worker?**

**English:** Run substantial computational work away from the main UI thread. Workers lack direct DOM access and communicate via structured-clone messages or permitted shared memory.

**Hinglish:** Dedicated worker CPU-heavy work separate agent mein chala sakta hai. Main DOM responsive rahe, messages ke through results exchange karo.

### Q222

**What tradeoff applies when transferring large worker buffers?**

**English:** Transfer avoids copying ownership of supported buffers but detaches the sender's buffer. Structured cloning leaves the original usable at greater potential copy cost.

**Hinglish:** Transferable buffers large copies avoid kar sakte hain, but source ownership relinquish hoti hai aur old buffer detached. Shared memory different tradeoff hai.

### Q223

**What does SharedArrayBuffer enable?**

**English:** Multiple agents can access the same backing memory. Correct coordination requires Atomics and applicable security isolation; sharing introduces race conditions.

**Hinglish:** SharedArrayBuffer agents ko same underlying bytes access karne deta hai. Data races avoid karne ke liye Atomics aur proper synchronization chahiye.

### Q224

**What is an atomic read-modify-write operation?**

**English:** An indivisible update such as Atomics.add on a supported shared integer typed array. It prevents lost updates for that operation, not arbitrary multi-step invariants.

**Hinglish:** Atomics.add jaise operation read aur update ko single indivisible step banata hai, jisse concurrent increments lost update nahi karte.

### Q225

**Why can't Atomics.wait block the main browser thread?**

**English:** Blocking UI execution would prevent user interaction, and browsers disallow the synchronous wait there. Worker coordination or Atomics.waitAsync where supported provides alternatives.

**Hinglish:** Browser main thread blocking UI freeze karega; Atomics.wait wahan disallowed hai. Workers ya supported waitAsync API consider karo.

### Q226

**What is worker termination versus cooperative stop?**

**English:** Termination forces a worker to stop and may discard work; cooperative stop lets it clean up resources and report completion. Choose based on correctness needs.

**Hinglish:** terminate worker immediately stop karta hai, cleanup guaranteed nahi. Cooperative stop message worker ko state flush aur resource release ka chance deta hai.

### Q227

**How is the Node.js event loop different from a browser event loop?**

**English:** Node uses libuv phases for timers, I/O, check and other callbacks plus microtasks and nextTick. Rendering is absent; don't assume browser scheduling examples apply unchanged.

**Hinglish:** Node libuv event-loop phases, filesystem/network I/O aur nextTick queue use karta hai; browser rendering aur Web API tasks focus karta hai.

### Q228

**Why can process.nextTick cause Node I/O starvation?**

**English:** Repeatedly scheduling nextTick callbacks may prevent the loop from continuing to I/O phases. Use suitable scheduling boundaries and avoid unbounded recursion.

**Hinglish:** nextTick recursive scheduling Node ke I/O phases ko starve kar sakti hai. Long work chunks ko appropriate yielding mechanism se break karo.

### Q229

**Why should nextTick versus Promise ordering examples identify module format?**

**English:** Node ESM evaluation itself happens in a promise-related context, and scheduling observations can differ from CommonJS context. Test the stated environment.

**Hinglish:** CommonJS aur ESM evaluation contexts microtask scheduling differ kar sakte hain. nextTick vs promise ordering predict karne se pehle runtime/module format specify karo.

### Q230

**How can heavy work be split without a worker?**

**English:** Break it into small bounded chunks, schedule subsequent chunks as tasks and allow user input and rendering between them. Measure frame time rather than selecting arbitrary chunk size.

**Hinglish:** Work small batches mein divide karo aur task scheduler/timer through yield karo, jisse browser render aur input process kar sake.

### Q231

**What is the risk of a setInterval whose work takes longer than its period?**

**English:** The jobs cannot overlap synchronously on one JS agent, but asynchronous work launched by successive callbacks can overlap and pile up. Track in-flight work or schedule after completion.

**Hinglish:** Interval callback work period se lamba ho toh callbacks delay ya bunch ho sakte hain. Async overlap prevent karne ke liye recursive timeout/guard use karo.

## Answers · 11. Modules Build Tooling

[↑ Index](#question-index)

### Q232

**What does an ECMAScript module provide?**

**English:** Explicit import/export bindings, module scope and strict semantics. The host handles module loading and resolution according to its environment.

**Hinglish:** ES module reusable exports/imports, module scope, strict mode aur statically analyzable dependency declarations provide karta hai.

### Q233

**What distinguishes a named export from a default export?**

**English:** Named exports use exported identifiers selected by importers; a default export uses the default export name and permits arbitrary local naming in imports.

**Hinglish:** Named exports multiple names provide karte hain, import name match ya alias hota hai. Default ek distinguished export hai jiska local import name choose kar sakte ho.

### Q234

**When is dynamic import appropriate?**

**English:** When a module should load on demand or based on a runtime expression. It returns a promise for a module namespace; failures must be handled.

**Hinglish:** import() asynchronous module loading karta hai. Optional feature, route ya expensive module ko user demand par load karna initial bundle reduce karta hai.

### Q235

**What happens when ESM modules form a cycle?**

**English:** Modules are linked before evaluation, allowing live references. Reading a dependency's lexical binding before initialization can throw; restructure cycles when initialization order matters.

**Hinglish:** ESM cycles allowed hain via live bindings, lekin initialization se pehle dependent binding access TDZ error de sakta hai. Cycle simplify karo.

### Q236

**How does top-level await affect dependents?**

**English:** A dependent module's evaluation waits for required asynchronous dependency initialization. Cyclic asynchronous dependencies can complicate startup and may deadlock or fail.

**Hinglish:** Top-level await async module evaluation banata hai; dependent modules ko completion tak wait karna pad sakta hai. Startup chain aur cycles watch karo.

### Q237

**What does import.meta.url represent?**

**English:** A host-provided URL identifying the module in common environments. It can help resolve module-relative resources without assuming the process working directory.

**Hinglish:** import.meta.url current module ka host-provided URL hai. Relative resource lookup mein new URL(path,import.meta.url) useful hai.

### Q238

**What is a bare module specifier?**

**English:** A specifier like a package name rather than a relative path or URL. Browsers usually require import-map resolution; Node and bundlers have their own resolution systems.

**Hinglish:** Bare specifier package-style name hai jaise 'react', relative URL nahi. Node resolver, bundler ya browser import map isko resolve karta hai.

### Q239

**Why is CommonJS require not identical to import?**

**English:** Require is generally a synchronous runtime loader returning exports; static ESM imports are linked and expose live bindings. Interoperability depends on host and module format.

**Hinglish:** CommonJS require historical synchronous module loader hai; ESM static imports, live bindings aur async graph rules use karta hai. Interop host-specific hai.

### Q240

**What do package.json type and .mjs influence in Node?**

**English:** They affect how Node interprets JavaScript files as ESM or CommonJS. Explicit .mjs is ESM, .cjs is CommonJS, and .js interpretation depends on package context and current Node rules.

**Hinglish:** Node .mjs ko ESM aur .cjs ko CommonJS treat karta hai; .js interpretation package type aur supported detection rules par depend kar sakti hai.

### Q241

**What is package exports used for?**

**English:** It defines supported public package entry points and can provide condition-specific mappings. Consumers should avoid undeclared internal paths.

**Hinglish:** Package exports allowed entry points/subpaths aur conditional targets declare karta hai. Internal paths unintentionally public expose hone se rokte hain.

### Q242

**What is tree shaking meant to eliminate?**

**English:** Build-time analysis removes unused parts of modules when safe. Dynamic patterns and side effects can limit removal.

**Hinglish:** Tree shaking statically unused export code remove karne ka build optimization hai; dynamic references aur side effects elimination limit kar sakte hain.

### Q243

**Why must sideEffects metadata be accurate?**

**English:** Bundlers may remove modules treated as side-effect free. Incorrect metadata can accidentally drop style imports, global registrations or polyfills.

**Hinglish:** sideEffects false galat mark karoge toh bundler needed import initialization/CSS hata sakta hai. Metadata only accurate side-effect-free modules ke liye rakho.

### Q244

**What is code splitting?**

**English:** Producing separate bundles or chunks that can load when required. It reduces initial transfer but adds loading boundaries and possible network waterfalls.

**Hinglish:** Code splitting bundle ko chunks mein todta hai, route/feature demand par load hota hai. Too many small chunks network overhead badha sakte hain.

### Q245

**What does transpilation solve that polyfills do not?**

**English:** Transpilation rewrites source syntax for target engines. Polyfills supply missing runtime features; transformed syntax alone cannot implement every absent API.

**Hinglish:** Transpilation unsupported syntax ko compatible code mein transform karta hai. Polyfill missing runtime method provide karta hai; dono different problems solve karte hain.

### Q246

**What are source maps used for?**

**English:** They map transformed code locations back to original sources for debugging. Publishing them can expose original source, so choose an appropriate error-reporting and deployment policy.

**Hinglish:** Source maps transformed/minified stack line ko original source location se map karte hain. Production mein exposure aur privacy policy consider karo.

### Q247

**How do npm install and npm ci differ for reproducibility?**

**English:** Npm ci expects a synchronized lockfile and installs the locked dependency tree for clean environments. Npm install may update dependency selections or lockfile metadata.

**Hinglish:** npm ci existing lockfile ke exact dependency graph install karta hai aur mismatch fail karta hai. npm install lockfile update kar sakta hai.

### Q248

**Why should you audit distinct dependency environments?**

**English:** Development, CI, browser bundles and server runtime can have different reachable dependency sets. Review actual exposure and update vulnerable packages without blindly applying breaking automatic fixes.

**Hinglish:** Build-time dependencies aur production runtime dependencies ki risk surface alag hai. CI scripts, deployment artifact aur dependency usage separately audit karo.

### Q249

**What is dependency confusion in package resolution?**

**English:** A package manager may select a malicious public package with a name meant for a private registry. Use scoped names, configured registries and explicit trust controls.

**Hinglish:** Dependency confusion wrong registry se same package name install kara sakti hai. Scoped private packages aur trusted registry configuration maintain karo.

## Answers · 12. Iterators Generators

[↑ Index](#question-index)

### Q250

**What makes an object iterable?**

**English:** It has a callable Symbol.iterator method returning an iterator. Iterable protocols are used by for-of, spread and several collection constructors.

**Hinglish:** Iterable object Symbol.iterator method provide karta hai jo iterator return karta hai. for-of isi protocol se values consume karta hai.

### Q251

**What fields does iterator.next return?**

**English:** An object with value and done, where done is converted to boolean. A done:true result represents completion; callers do not usually consume its value during for-of.

**Illustration:** Generator receive value

```js
function* g() {
  const n = yield 2;
  return n * 3;
}
const it = g();
return [it.next(100), it.next(5)];
```

**Expected JSON:** [{"value":2,"done":false},{"value":15,"done":true}]

[Chapter](readmes/theory/12-iterators-generators/README.md#q251)

**Hinglish:** next() object deta hai jisme value aur done boolean hota hai. done true exhaustion indicate karta hai; terminal value alag ho sakta hai.

### Q252

**What does a generator function return?**

**English:** Calling a function* returns a suspended generator object. Its next method resumes execution until yield, return or an exception.

**Hinglish:** Generator function call iterator/generator object create karta hai, body execution first next par start hoti hai. yield par pause aur resume hota hai.

### Q253

**How can a value be passed into a suspended generator?**

**English:** A next(value) call supplies the value observed as the result of the current yield expression. The first next's input has no suspended yield to receive it.

**Illustration:** Generator receive value

```js
function* g() {
  const n = yield 2;
  return n * 3;
}
const it = g();
return [it.next(100), it.next(5)];
```

**Expected JSON:** [{"value":2,"done":false},{"value":15,"done":true}]

[Chapter](readmes/theory/12-iterators-generators/README.md#q253)

**Hinglish:** Suspended yield expression ka result next(value) se supply kar sakte ho. First next ka argument generally ignored hota hai because no yield yet.

### Q254

**How does yield* delegation differ from yielding an iterator itself?**

**English:** Yield* forwards iteration operations to a delegate and yields its successive values. Ordinary yield returns the iterator object as a single yielded value.

**Illustration:** Generator delegation result

```js
function* a() {
  yield 1;
  return 9;
}
function* b() {
  const n = yield* a();
  yield n;
}
return [...b()];
```

**Expected JSON:** [1,9]

[Chapter](readmes/theory/12-iterators-generators/README.md#q254)

**Hinglish:** yield* delegated iterator ki values forward karta hai, while yield iterator object ko single value ki tarah emit karta hai.

### Q255

**Why does a generator support return()?**

**English:** It can request completion of a suspended generator, executing applicable finally cleanup. Cleanup may itself yield, so consumers should understand lifecycle semantics.

**Hinglish:** generator.return() iteration early close karta hai aur finally cleanup trigger kar sakta hai; finally mein aur yields hon toh behavior inspect karo.

### Q256

**What is iterator closing?**

**English:** Several consuming operations call an iterator's return method when ending early, allowing resource cleanup. Implement return for custom iterators owning resources.

**Illustration:** Iterator close via break

```js
let closed = false;
function* g() {
  try {
    yield 1;
    yield 2;
  } finally {
    closed = true;
  }
}
for (const n of g()) {
  break;
}
return closed;
```

**Expected JSON:** true

[Chapter](readmes/theory/12-iterators-generators/README.md#q256)

**Hinglish:** for-of early break ya certain errors par iterator.return() invoke karke cleanup attempt karta hai. Resource-based iterator ko return implement karna useful hai.

### Q257

**Why can generators reduce peak memory?**

**English:** They generate values on demand instead of preallocating an entire collection. Resource retention and repeated work still matter.

**Hinglish:** Generator values lazily one at a time produce karta hai, full result array store nahi karta. Consumer sab collect kare toh memory saving kam ho sakti hai.

### Q258

**How do iterator helpers differ from array methods?**

**English:** Modern Iterator.prototype helpers operate lazily over iterators rather than eagerly creating arrays. Check runtime support and avoid expecting a consumed iterator to restart.

**Illustration:** Iterator laziness

```js
let visits = 0;
const it = Iterator.from([1, 2, 3]).map((x) => {
  visits++;
  return x * 2;
});
const before = visits,
  v = it.next().value;
return [before, v, visits];
```

**Expected JSON:** [0,2,1]

[Chapter](readmes/theory/12-iterators-generators/README.md#q258)

**Hinglish:** Iterator helpers lazy transformations combine karte hain; arrays generally eager result arrays allocate karte hain. Terminal consume operation par values evaluate hoti hain.

### Q259

**What does Iterator.from help with?**

**English:** It adapts an iterable or iterator into a suitable iterator-helper object in engines implementing the feature. The source can still be single-pass.

**Hinglish:** Iterator.from compatible iterator/iterable ko helper methods access wale iterator mein wrap karta hai. Runtime support feature-detect karo.

### Q260

**What problem do explicit resource management declarations address?**

**English:** Using and await using provide structured disposal at scope exit for objects implementing disposal protocols. Verify engine support; they do not automatically manage arbitrary resources.

**Hinglish:** using declarations scope exit par registered disposable resources release karne ka structured mechanism hain; cleanup success aur exceptions mein handle hota hai.

### Q261

**When would DisposableStack be useful?**

**English:** It registers cleanup actions/resources and disposes in reverse order. It is an explicit resource lifecycle mechanism for supporting runtimes, not an automatic garbage collection replacement.

**Hinglish:** DisposableStack multiple cleanup operations register karke reverse order mein release kar sakta hai. Manual resource acquisition with consistent cleanup useful case hai.

### Q262

**How does for-await-of deal with sync iterables?**

**English:** It can consume both asynchronous and synchronous iterables, adapting sync iteration to asynchronous consumption and awaiting produced values.

**Illustration:** Async iterator sequence

```js
async function* g() {
  yield 2;
  yield Promise.resolve(3);
}
const out = [];
for await (const n of g()) out.push(n);
return out;
```

**Expected JSON:** [2,3]

[Chapter](readmes/theory/12-iterators-generators/README.md#q262)

**Hinglish:** for-await-of sync iterable ko async iterator-compatible wrapper se consume kar sakta hai, promise-valued entries await hoti hain.

### Q263

**Why do async iterators express backpressure?**

**English:** The consumer requests another value by calling or awaiting next when ready. A well-designed producer respects that demand instead of buffering unbounded data.

**Hinglish:** Async iterator consumer next request tab bhejta hai jab ready ho, so producer-consumer pull-based flow express ho sakta hai. Internal buffering still possible hai.

## Answers · 13. Date Intl Json

[↑ Index](#question-index)

### Q264

**What does a JavaScript Date represent internally?**

**English:** A time value representing milliseconds relative to the Unix epoch, or an invalid value. Local display methods interpret the value using host time-zone rules.

**Illustration:** JSON date conversion

```js
const x = new Date('2027-01-01T00:00:00Z');
return [JSON.stringify(x), typeof JSON.parse(JSON.stringify(x))];
```

**Expected JSON:** ["\"2027-01-01T00:00:00.000Z\"","string"]

[Chapter](readmes/theory/13-date-intl-json/README.md#q264)

**Hinglish:** Date internally UTC epoch se milliseconds timestamp number store karta hai, timezone label nahi. Local getters runtime timezone apply karte hain.

### Q265

**Why can parsing date strings cause cross-environment bugs?**

**English:** Standard date-time forms have specified behavior; nonstandard inputs may be interpreted differently. Explicit timezone offsets and known formats avoid ambiguity.

**Hinglish:** Nonstandard date strings engine/locale dependent parse ho sakti hain. Explicit ISO timestamps with offset ya calendar-only parser use karo.

### Q266

**What is the difference between getFullYear and getUTCFullYear?**

**English:** They extract year using local and UTC time respectively. The same instant may fall in different calendar years in different zones.

**Illustration:** UTC calendar rollover

```js
const d = new Date('2026-12-31T23:30:00-02:00');
return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()];
```

**Expected JSON:** [2027,0,1]

[Chapter](readmes/theory/13-date-intl-json/README.md#q266)

**Hinglish:** getFullYear local timezone ka year return karta hai; getUTCFullYear UTC interpretation. Midnight boundary ke aas-paas results differ ho sakte hain.

### Q267

**Why is adding 24 hours not always adding a calendar day?**

**English:** Daylight-saving transitions can make a local day 23 or 25 hours. Choose instant duration versus calendar arithmetic deliberately, ideally using explicit zone-aware APIs.

**Hinglish:** DST transition par local calendar day 23 ya 25 hours ho sakta hai. Date-time API mein calendar addition aur fixed duration addition separate rakho.

### Q268

**How do you detect an invalid Date?**

**English:** Test Number.isNaN(date.getTime()) after verifying it is an appropriate Date. Invalid date formatting methods may throw or return special strings.

**Illustration:** Invalid Date detection

```js
return Number.isNaN(new Date('not-a-date').getTime());
```

**Expected JSON:** true

[Chapter](readmes/theory/13-date-intl-json/README.md#q268)

**Hinglish:** Invalid Date object bhi object hai, so instance check enough nahi. Number.isNaN(date.getTime()) use karke invalid timestamp detect karo.

### Q269

**What is Temporal intended to improve?**

**English:** It separates plain calendar dates, instant values, timezone-aware times and durations. Check current standard and runtime support; use a tested polyfill where needed.

**Hinglish:** Temporal instant, calendar date, duration aur zoned date-time ko alag types se model karta hai. Date ki timezone ambiguity kam hoti hai; support check karo.

### Q270

**What does Intl.DateTimeFormat control?**

**English:** Locale-sensitive date/time rendering, including time zone and display fields. It formats a supplied date rather than changing the instant.

**Hinglish:** Intl.DateTimeFormat locale, calendar, timezone aur requested date/time fields ke according display format create karta hai.

### Q271

**How should a currency amount be formatted for display?**

**English:** Use Intl.NumberFormat with the applicable locale, currency and style. Formatting doesn't change how the underlying quantity should be calculated.

**Hinglish:** Currency code, locale aur amount ke saath Intl.NumberFormat currency style use karo. Storage precision aur display rounding ko separate rakho.

### Q272

**What does Intl.PluralRules provide?**

**English:** Locale-specific plural category selection, such as one, few or other. It does not supply the translated phrase itself.

**Hinglish:** Intl.PluralRules numeric value ke locale-specific plural category return karta hai; translated sentence template select karne mein utility hai.

### Q273

**How does Intl.RelativeTimeFormat help localization?**

**English:** It formats values like elapsed days or hours relative to a reference in the chosen locale. Supply the numeric difference and unit rather than building English grammar.

**Hinglish:** RelativeTimeFormat localized phrasing deta hai jaise 'yesterday' ya 'in 3 days'. Caller time difference aur desired unit calculate karta hai.

### Q274

**Why won't JSON.stringify preserve BigInt by default?**

**English:** The JSON serialization algorithm throws for BigInt unless customized conversion handles it. Agree on a string-based representation or another protocol with consumers.

**Hinglish:** JSON mein BigInt type standard nahi, default JSON.stringify throws. Explicit conversion to decimal string ya supported raw JSON plus agreed schema use karo.

### Q275

**How does JSON.stringify treat undefined values?**

**English:** Undefined properties in objects are omitted and undefined array entries become null under ordinary serialization. A top-level undefined yields undefined rather than a JSON string.

**Illustration:** JSON omission and array nulls

```js
return [
  JSON.stringify({ a: undefined, b: NaN, c: 5 }),
  JSON.stringify([undefined, NaN, 5]),
];
```

**Expected JSON:** ["{\"b\":null,\"c\":5}","[null,null,5]"]

[Chapter](readmes/theory/13-date-intl-json/README.md#q275)

**Hinglish:** Object mein undefined property omit hoti hai; array mein undefined null ban jata hai; standalone undefined ka stringify undefined return kar sakta hai.

### Q276

**What is a JSON replacer function?**

**English:** It lets the serializer transform or omit values as the traversal proceeds. Use it deliberately for supported data representations and never assume it makes all object graphs safe.

**Illustration:** JSON replacer omit key

```js
return JSON.stringify({ id: 7, token: 'demo', active: true }, (key, v) =>
  key === 'token' ? undefined : v
);
```

**Expected JSON:** "{\"id\":7,\"active\":true}"

[Chapter](readmes/theory/13-date-intl-json/README.md#q276)

**Hinglish:** Replacer stringify ke dauran key/value transform ya omit karne deta hai. Root key empty string hoti hai; output valid JSON representable values hona chahiye.

### Q277

**What is a JSON.parse reviver?**

**English:** It transforms parsed values in a bottom-up traversal. Returning undefined deletes the property or possibly the top-level result.

**Illustration:** JSON reviver removes field

```js
return JSON.parse('{"x":2,"y":4}', (k, v) => (k === 'x' ? undefined : v));
```

**Expected JSON:** {"y":4}

[Chapter](readmes/theory/13-date-intl-json/README.md#q277)

**Hinglish:** Reviver parsed JSON values ko bottom-up transform karta hai. undefined return property delete kar sakta hai; use schema-based restoration mein carefully karo.

### Q278

**Why should you validate JSON.parse output?**

**English:** Parsing only verifies JSON syntax. It provides no domain schema, type guarantees, trustworthy keys or business rules; validate before using external content.

**Hinglish:** JSON.parse valid syntax check karta hai, application schema nahi. Fields, types, lengths aur allowed keys validate karke hi downstream logic use karo.

### Q279

**What happens to cyclic object graphs in JSON.stringify?**

**English:** Ordinary serialization throws for cycles. Use domain-specific references or structured cloning for compatible in-memory graphs, not ad hoc cycle stripping without documenting the information loss.

**Illustration:** JSON circular throw

```js
const obj = {};
obj.self = obj;
let n;
try {
  JSON.stringify(obj);
} catch (e) {
  n = e.name;
}
return n;
```

**Expected JSON:** "TypeError"

[Chapter](readmes/theory/13-date-intl-json/README.md#q279)

**Hinglish:** JSON.stringify cyclic reference graph par TypeError throw karta hai, kyunki JSON tree representation mein reference cycles express nahi hote.

## Answers · 14. DOM Events

[↑ Index](#question-index)

### Q280

**What is the Document Object Model?**

**English:** A tree-oriented API representing a document's nodes and related properties. JavaScript can traverse and modify that tree; DOM is a web platform API, not core ECMAScript.

**Hinglish:** DOM web document ko node tree ki tarah represent karta hai, jise APIs se read, traverse aur modify kar sakte ho.

### Q281

**How do querySelector and querySelectorAll differ?**

**English:** The first returns the first matching element or null. The latter returns a static NodeList of all matches; it isn't a live collection.

**Hinglish:** querySelector pehla CSS matching element ya null deta hai. querySelectorAll static NodeList of all matches deta hai.

### Q282

**What distinguishes a live HTMLCollection from a static NodeList?**

**English:** A live collection reflects document mutations as they happen. A static list retains its original selection, which is often easier to iterate during DOM edits.

**Hinglish:** Live HTMLCollection DOM changes reflect karte hain; querySelectorAll ka static NodeList initial selection retain karta hai. Sab NodeLists static nahi.

### Q283

**Why prefer textContent for rendering user-provided text?**

**English:** It inserts text rather than parsing markup. Setting innerHTML with unsanitized input can create attacker-controlled elements and execution paths.

**Hinglish:** textContent text ko markup parsing ke bina set karta hai. User input ko innerHTML mein direct concatenate karne se injection risk hota hai.

### Q284

**What does innerText consider that textContent doesn't?**

**English:** InnerText reflects rendered text with layout-aware treatment of visibility and line breaks. Reading it can require layout work, whereas textContent reflects node text data.

**Hinglish:** innerText rendered appearance, hidden content aur line breaks consider karta hai. textContent DOM text data direct collect karta hai.

### Q285

**How does DocumentFragment help DOM assembly?**

**English:** It groups detached nodes before insertion into a document. Inserting the fragment moves its children, which can simplify building a subtree.

**Hinglish:** DocumentFragment detached container mein nodes assemble karo, phir insert par uske children target mein move ho jaate hain. Fragment wrapper insert nahi hota.

### Q286

**What happens when appendChild receives an existing node?**

**English:** The node is moved to the destination, not automatically cloned. Clone explicitly if both positions must have distinct nodes.

**Hinglish:** appendChild existing node ko clone nahi karta; previous parent se remove karke naye parent mein move karta hai.

### Q287

**What does cloneNode(true) include?**

**English:** It recursively clones descendants and attributes. Event listeners installed with addEventListener and arbitrary expando properties are not generally copied.

**Hinglish:** cloneNode(true) descendant nodes/attributes copy karta hai, but addEventListener handlers aur arbitrary JS properties generally copy nahi hote.

### Q288

**What is DOM event capturing?**

**English:** The capture phase traverses ancestors toward the event target, allowing ancestor handlers registered with capture to observe the event before target processing.

**Hinglish:** Capture event propagation root ancestors se target ki taraf hoti hai. addEventListener capture true se ancestor pre-target stage notice kar sakta hai.

### Q289

**Which nodes receive a bubbling event?**

**English:** After target processing, bubbling events travel through applicable ancestors. Not every event bubbles; propagation can also be interrupted.

**Hinglish:** Bubble-enabled event target ke baad ancestors ki taraf propagate karta hai. Non-bubbling event ke liye capture ya direct listener use karo.

### Q290

**How do event.target and event.currentTarget differ?**

**English:** Target describes the event target as exposed to the current listener, potentially retargeted through shadow DOM. CurrentTarget is the object executing the listener.

**Hinglish:** event.target original/retargeted event source identify karta hai. currentTarget woh node hai jiska handler abhi execute ho raha hai.

### Q291

**What does preventDefault do?**

**English:** It asks the browser to cancel the event's default action if cancelable and the listener is allowed to cancel. It doesn't stop propagation.

**Hinglish:** preventDefault cancelable event ki browser default action cancel karne ka request hai. Propagation automatic stop nahi hoti; passive listeners prevent nahi karte.

### Q292

**What is stopImmediatePropagation used for?**

**English:** It prevents later listeners for that event on the current target as well as further propagation. StopPropagation alone doesn't stop same-target listeners.

**Hinglish:** stopImmediatePropagation current target par baaki listeners aur further propagation stop karta hai. Normal stopPropagation same-target baaki listeners stop nahi karta.

### Q293

**What makes event delegation useful?**

**English:** An ancestor listens once and determines which descendant triggered a relevant event, supporting dynamic lists. Use closest and verify containment; respect nonbubbling and shadow boundaries.

**Hinglish:** Parent listener child events inspect karke dynamic items handle kar sakta hai. Har child par separate listener attach karne ki zarurat kam hoti hai.

### Q294

**Why specify passive: true on suitable scroll listeners?**

**English:** It tells the browser the handler won't cancel the event, potentially improving scrolling responsiveness. Calling preventDefault from a passive handler has no effect.

**Hinglish:** Passive listener browser ko batata hai default scrolling cancel nahi hogi, jisse scroll processing optimize ho sakti hai. preventDefault passive handler mein effective nahi.

### Q295

**How can an event listener clean itself up?**

**English:** Use once for a one-time callback, removeEventListener with the original listener and matching capture flag, or an AbortSignal tied to the listener lifecycle.

**Hinglish:** once option automatic one-call removal, AbortSignal explicit group cleanup, ya same callback/capture se removeEventListener use kar sakte ho.

### Q296

**What does the composed flag on an event control?**

**English:** It determines whether an event is allowed to cross a shadow DOM boundary. Bubbling and composed are separate flags.

**Hinglish:** composed event ko shadow DOM boundary cross karne ki permission deta hai. Bubbling flag alag decide karta hai propagation behavior.

### Q297

**Why might event.composedPath be useful?**

**English:** It returns the applicable invocation path including certain shadow-tree nodes, subject to encapsulation. It helps reason about event delegation in component trees.

**Hinglish:** composedPath actual propagation chain ke exposed nodes deta hai, shadow boundary retargeting mein target alone se zyada context. Closed root concealment rules apply.

### Q298

**How does focusin differ from focus?**

**English:** Focusin bubbles; focus ordinarily does not. A delegated focus listener may use focusin or a capture-phase listener.

**Hinglish:** focusin bubbles karta hai, focus generally bubble nahi karta. Delegated form focus interactions ke liye focusin convenient hai.

### Q299

**What is CustomEvent designed for?**

**English:** Dispatching application-defined DOM events with optional detail data. Specify bubbling/composed behavior intentionally and avoid exposing sensitive details across boundaries.

**Hinglish:** CustomEvent detail field ke saath app-defined events dispatch karne deta hai. Event name, bubbling aur composed options intentional choose karo.

### Q300

**What is MutationObserver used for?**

**English:** Observing selected DOM mutations asynchronously in batches. Disconnect when no longer needed; it isn't a replacement for layout measurements.

**Hinglish:** MutationObserver DOM changes observe karta hai aur records batch mein asynchronous callback mein milte hain. Use remove/cleanup when no longer needed.

### Q301

**What is ResizeObserver useful for?**

**English:** Responding to observed element size changes. Avoid causing resize feedback loops by repeatedly changing the layout based on the reported dimensions.

**Hinglish:** ResizeObserver element ke size changes observe karta hai, not just viewport resize. Responsive component layout react kar sakta hai; feedback loops avoid karo.

### Q302

**What is IntersectionObserver good at?**

**English:** Asynchronous approximate detection of intersection with a viewport/root, useful for lazy loading or visibility thresholds. It isn't a precise pixel-hit-testing solution.

**Hinglish:** IntersectionObserver element ka viewport/root se intersection async report karta hai. Lazy loading aur visibility threshold tracking ke liye useful, pixel-perfect continuous tracker nahi.

### Q303

**What is the role of dataset?**

**English:** It exposes data-* attributes via a DOMStringMap using transformed property names. Values are strings; parse or validate them before numeric or JSON use.

**Hinglish:** dataset DOM element ke data-* attributes ko camelCase property names se expose karta hai. Values strings hote hain; numeric conversion explicit karo.

### Q304

**When should element.classList be preferred over rewriting className?**

**English:** It supports targeted token add/remove/toggle instead of replacing all classes. This reduces accidental loss of classes controlled by other behavior.

**Hinglish:** classList individual classes add/remove/toggle karta hai without unrelated classes replace kiye. Direct className rewrite tab karo jab complete desired string known ho.

### Q305

**What problem does getBoundingClientRect solve?**

**English:** It gives the element's border-box geometry relative to the viewport, accounting for scrolling and transforms. Measure at a suitable time to avoid layout thrashing.

**Hinglish:** getBoundingClientRect viewport-relative box bounds deta hai, scrolling offsets affect hote hain. Positioning aur visible area calculate karne mein convenient hai.

### Q306

**What causes forced synchronous layout?**

**English:** Reading layout-dependent information after changing style or DOM can force the browser to calculate layout before returning. Batch reads and writes to reduce repeated work.

**Hinglish:** DOM style write ke turant baad layout-dependent read browser ko pending layout synchronously calculate karwa sakta hai. Reads aur writes batch karo.

### Q307

**Why should modal dialogs manage focus?**

**English:** Keyboard users need a predictable initial focus point, containment when modal, escape behavior and restoration on close. Prefer accessible native dialog behavior where appropriate.

**Hinglish:** Modal open par focus andar le jao, keyboard focus interaction contain karo, close par trigger restore karo. Screen reader aur keyboard users otherwise lose context.

### Q308

**How do aria-live regions support dynamic updates?**

**English:** They announce relevant textual changes to assistive technologies without moving focus. Use suitable politeness levels and avoid excessively frequent announcements.

**Hinglish:** aria-live region updates assistive technology announce kar sakti hai, bina focus move kiye. Appropriate politeness aur concise text use karo.

## Answers · 15. Network Browser Storage

[↑ Index](#question-index)

### Q309

**What does fetch return?**

**English:** A promise for a Response, usually once response headers become available. Reading the body requires another asynchronous operation.

**Hinglish:** fetch Response ka promise return karta hai; body separately stream/read/parse hoti hai. Request complete and body fully consumed ek hi cheez nahi.

### Q310

**Does fetch reject for a 404 or 500?**

**English:** Usually not merely because of HTTP status. Inspect response.ok or status; fetch rejects for failures such as network errors or an abort.

**Illustration:** Response status handling

```js
const r = new Response('missing', { status: 404 });
return [r.ok, r.status, await r.text()];
```

**Expected JSON:** [false,404,"missing"]

[Chapter](readmes/theory/15-network-browser-storage/README.md#q310)

**Hinglish:** 404/500 HTTP response par fetch usually fulfill karta hai, reject nahi. response.ok/status inspect karo; network/cancellation errors reject kar sakte hain.

### Q311

**Why can't a Response body simply be parsed twice?**

**English:** The body stream is consumed by reading unless cloned or buffered before subsequent reads. Plan a single decoding path to avoid wasted memory.

**Illustration:** Response body consumed

```js
const r = new Response('ok');
const a = await r.text();
let second;
try {
  await r.text();
  second = false;
} catch {
  second = true;
}
return [a, r.bodyUsed, second];
```

**Expected JSON:** ["ok",true,true]

[Chapter](readmes/theory/15-network-browser-storage/README.md#q311)

**Hinglish:** Response body stream once consume ho jaati hai. Dobara json/text parse karne par already used error; clone before reading ya parsed value reuse karo.

### Q312

**When is Response.clone useful?**

**English:** It tees a response body for two independent consumers, such as cache and application processing. Uneven consumers may increase buffering, so avoid indiscriminate cloning of huge responses.

**Hinglish:** Response.clone body ko separate readers use karne deta hai, jaise cache aur UI. Large slow branch buffering memory consume kar sakti hai.

### Q313

**How can URLSearchParams help query strings?**

**English:** It provides query parameter construction and encoding with repeated-key support. Use append/getAll for multiple values rather than assuming keys are unique.

**Illustration:** Repeated query values

```js
const p = new URLSearchParams('tag=js&tag=web');
p.append('tag', 'api');
return [p.get('tag'), p.getAll('tag')];
```

**Expected JSON:** ["js",["js","web","api"]]

[Chapter](readmes/theory/15-network-browser-storage/README.md#q313)

**Hinglish:** URLSearchParams query parameter names/values encode aur parse karta hai, repeated keys support karta hai. Manual string concatenation se escaping bugs kam hote hain.

### Q314

**What does URL constructor resolve?**

**English:** It parses an absolute URL or resolves a relative reference against an explicit base. Validation of protocols and destination is still required.

**Illustration:** URL relative resolution

```js
return new URL('../x', 'https://example.com/a/b/').href;
```

**Expected JSON:** "https://example.com/a/x"

[Chapter](readmes/theory/15-network-browser-storage/README.md#q314)

**Hinglish:** new URL(relative, base) host URL resolution rules se absolute URL banata hai; invalid input throw ho sakta hai. Trusted origin policy separately verify karo.

### Q315

**What is FormData designed to represent?**

**English:** A collection of form fields including binary Blob/File values. When passing it to fetch, allow the browser to set the corresponding multipart boundary.

**Hinglish:** FormData form fields aur binary file parts represent karta hai, multipart upload ke liye. Browser-generated Content-Type boundary manually overwrite mat karo.

### Q316

**What is the difference between Blob and File?**

**English:** Blob represents immutable binary data with size/type. File extends Blob with file-related metadata such as name; do not trust the supplied filename/type for server validation.

**Hinglish:** Blob raw binary/text bytes with size/type represent karta hai; File blob ke saath filename aur lastModified metadata add karta hai.

### Q317

**How can object URLs cause memory retention?**

**English:** URL.createObjectURL makes a reference that can keep a Blob alive. Revoke it once consumers no longer need it.

**Hinglish:** createObjectURL browser resource ko address assign karta hai. Use ke baad revokeObjectURL karna chahiye, warna backing data longer live reh sakta hai.

### Q318

**What does localStorage provide?**

**English:** Synchronous origin-scoped string storage persisted across sessions subject to browser policies. Avoid large data, secrets and treating it as trusted input.

**Hinglish:** localStorage same-origin synchronous string key-value store hai, sessions ke across persist ho sakta hai. Quota/security constraints aur sensitive data risk hai.

### Q319

**What distinguishes sessionStorage?**

**English:** It is scoped to an origin within a top-level browsing context, persisting through reloads but generally ending with that page session.

**Hinglish:** sessionStorage origin aur top-level browsing context ke hisab se scoped hota hai. Tab reload survive kar sakta hai, normal close par session end.

### Q320

**What kind of browser data suits IndexedDB?**

**English:** Larger structured datasets and asynchronous indexed transactions. Handle schema upgrades, transaction lifetimes, quota and failures rather than treating it as unlimited storage.

**Hinglish:** IndexedDB larger structured records, indexes aur transactions ke liye asynchronous store hai. Offline cache aur local datasets use cases hain.

### Q321

**Why can awaiting unrelated work inside an IndexedDB transaction be unsafe?**

**English:** The transaction can become inactive or commit when it has no pending operations. Structure database requests within the appropriate transaction lifecycle.

**Hinglish:** IndexedDB transaction unrelated promise await ke beech inactive/auto-commit ho sakti hai. Requests transaction lifetime mein sequence karo, unrelated network await outside rakho.

### Q322

**What does a storage event communicate?**

**English:** Other documents sharing a relevant storage area can receive updates when storage changes. Typically the writing document does not receive its own event.

**Hinglish:** storage event doosre compatible browsing context ko storage key/value change notify karta hai. Change karne wali same window par generally event nahi fire.

### Q323

**What is BroadcastChannel used for?**

**English:** Same-origin browsing contexts can exchange messages through a named channel. Close unused channels; don't use channel names as authentication secrets.

**Hinglish:** BroadcastChannel same-origin/partition-compatible contexts ke beech structured messages pass karta hai. Delivery queue ko durable database ya reliable lock na samjho.

### Q324

**How does postMessage cross origin boundaries safely?**

**English:** The sender constrains targetOrigin, and the recipient validates origin/source and message schema. Wildcard destinations should not carry sensitive data.

**Hinglish:** postMessage mein exact targetOrigin choose karo; receiver event.origin, expected source aur data schema validate kare. Sensitive payload wildcard par mat bhejo.

### Q325

**What does a Service Worker do?**

**English:** It can intercept applicable network requests within its scope and support background event handling and caches. It has its own lifecycle and no direct DOM access.

**Hinglish:** Service worker browser background event-driven worker hai jo applicable requests intercept, cache aur offline responses manage kar sakta hai; secure context required.

### Q326

**How should a new service worker version update cached assets?**

**English:** Use versioned cache names, precache an intentional manifest, clean obsolete caches on activation and avoid serving incompatible old/new assets. Account for waiting clients.

**Hinglish:** New cache version prepare karo, activation par only owned stale caches clean karo. Existing clients ko mixed-version assets serve karne se breakage avoid karo.

### Q327

**How does Cache Storage differ from HTTP cache?**

**English:** Cache Storage allows programmatic request/response entries managed by scripts or service workers. HTTP cache obeys networking and response-header policies, independent of manual cache code.

**Hinglish:** Cache Storage explicit request-response storage hai service worker/app code control karta hai. HTTP cache browser protocol headers aur freshness rules handle karta hai.

### Q328

**What is stale-while-revalidate in application caching?**

**English:** Serve a cached result promptly while updating it for future use. Never apply this blindly to personalized private or rapidly changing data.

**Hinglish:** Cached response immediately show karo, background refresh se next view update karo. Personalized/stale-sensitive data ke liye freshness and isolation policy essential hai.

### Q329

**How does a browser's History API avoid a full page reload?**

**English:** PushState and replaceState modify same-origin history entries without navigating the document. Handle popstate to restore route state.

**Hinglish:** pushState URL/history entry modify karta hai without full navigation. App route render khud manage karta hai aur back/forward popstate handle karta hai.

### Q330

**What is WebSocket useful for?**

**English:** A persistent bidirectional message connection after a protocol handshake. Design reconnect, message validation, authentication and backpressure handling.

**Hinglish:** WebSocket long-lived bidirectional message channel hai, chat/live state updates ke liye. Reconnect, authorization aur message limits define karo.

### Q331

**When is EventSource simpler than WebSocket?**

**English:** Server-sent events provide a one-way server-to-client stream with automatic reconnection mechanisms. Use a separate request path for client commands.

**Hinglish:** Server-only streaming text updates ke liye EventSource simple HTTP event stream aur reconnect behavior deta hai. Client bidirectional messages chahiye toh WebSocket.

### Q332

**What is a ReadableStream useful for?**

**English:** Process data in chunks as it arrives instead of buffering the entire content. Coordinate consumption with cancellation, errors and backpressure.

**Hinglish:** ReadableStream pieces mein data consume karta hai, full response memory mein collect karna compulsory nahi. Reader backpressure/cancellation respect karo.

### Q333

**Why do streaming byte chunks need TextDecoder streaming mode?**

**English:** A multibyte character can be split across chunks. Decode with stream:true between chunks and flush at completion to avoid corruption.

**Illustration:** TextDecoder split UTF-8

```js
const bytes = new TextEncoder().encode('é');
const d = new TextDecoder();
const a = d.decode(bytes.slice(0, 1), { stream: true });
const b = d.decode(bytes.slice(1));
return [a, b];
```

**Expected JSON:** ["","é"]

[Chapter](readmes/theory/15-network-browser-storage/README.md#q333)

**Hinglish:** Multibyte code point chunk boundary par split ho sakta hai. TextDecoder streaming mode incomplete bytes retain karta hai aur final flush complete decoding karta hai.

### Q334

**What is fetch credential behavior designed to control?**

**English:** The credentials option controls whether credentials accompany relevant fetches and whether credential-related response handling applies. Cross-origin requests also depend on CORS and cookie policies.

**Hinglish:** Fetch credentials option decide karta hai applicable cookies/auth info request mein include ho aur response cookies respect hon. CORS aur SameSite policies still apply.

## Answers · 16. Security

[↑ Index](#question-index)

### Q335

**What is the same-origin policy protecting?**

**English:** It limits cross-origin access to documents and responses based on scheme, host and port. It is a browser security boundary rather than a server authorization mechanism.

**Hinglish:** Same-origin policy malicious site ko doosre origin ki sensitive DOM/data read karne se restrict karti hai. Origin scheme, host aur port se determine hota hai.

### Q336

**What does CORS permit?**

**English:** Servers use response headers to tell browsers which origins may read certain cross-origin responses. Nonbrowser clients aren't blocked in the same way, so enforce server-side authentication.

**Hinglish:** CORS server headers ke through selected cross-origin response reading allow karta hai. Ye authentication nahi aur non-browser clients ko restrict nahi karta.

### Q337

**When might a cross-origin request be preflighted?**

**English:** When method or headers/content type fall outside CORS-safelisted conditions. The browser sends an OPTIONS request to check permission before the intended request.

**Hinglish:** Non-simple method, non-safelisted headers/content-type etc browser OPTIONS preflight trigger kar sakte hain, jisse server permission check hoti hai.

### Q338

**Why doesn't no-cors mode let you read an arbitrary third-party API?**

**English:** It restricts request characteristics and generally yields an opaque response whose status/body aren't available to script. It does not bypass CORS.

**Hinglish:** no-cors arbitrary response data access nahi deta; response opaque hota hai. Request bhi restricted methods/headers ke saath ja sakti hai.

### Q339

**What is reflected XSS?**

**English:** Untrusted request input is included in a response and interpreted as executable content. Contextual escaping and safe templates prevent code interpretation.

**Hinglish:** Reflected XSS mein untrusted request data unsafe output mein reflect hoke executable browser context banata hai. Contextual escaping aur safe templating use karo.

### Q340

**What is DOM-based XSS?**

**English:** Client code sends attacker-controlled data from a source such as location into a dangerous DOM sink. Use safe APIs and avoid unsafe sinks or rigorously sanitize HTML.

**Hinglish:** DOM XSS client-side code untrusted input ko dangerous DOM sink mein daalne se hota hai. Safe text/API use aur sanitization protection hai.

### Q341

**What does Content Security Policy mitigate?**

**English:** It can constrain script sources, inline execution and other resource loads, reducing exploit impact. It is defense in depth, not a substitute for input handling.

**Hinglish:** CSP allowed script/resource locations aur execution patterns restrict karke injection impact reduce karta hai. Input handling ka replacement nahi.

### Q342

**What is Trusted Types intended to reduce?**

**English:** It helps restrict assignment to dangerous DOM injection sinks to values created by vetted policies where supported. Policies must be carefully designed to avoid merely blessing unsafe strings.

**Hinglish:** Trusted Types supported browsers mein injection-sensitive sinks ko approved typed values require karne de sakta hai. Policies audited sanitization enforce karein.

### Q343

**What is CSRF?**

**English:** A malicious site causes a victim's browser to send an authenticated action request to another site. SameSite policies and validated anti-CSRF tokens or origin checks can reduce risk.

**Hinglish:** CSRF attacker-controlled site victim ke browser credentials ke saath unintended action trigger kara sakti hai. Anti-CSRF token/origin checks/SameSite layered protections hain.

### Q344

**What does HttpOnly on a cookie prevent?**

**English:** It prevents ordinary JavaScript from directly reading that cookie through document.cookie. It does not stop a compromised same-origin script from issuing authorized requests.

**Hinglish:** HttpOnly script APIs se cookie value read karna restrict karta hai. Browser eligible requests par still cookie bhej sakta hai; XSS actions fully prevent nahi.

### Q345

**What does Secure on a cookie communicate?**

**English:** The browser should send the cookie over secure transport under applicable rules. It doesn't encrypt application data at rest or make arbitrary endpoints trustworthy.

**Hinglish:** Secure cookies normally secure connection par hi transmit hoti hain. HttpOnly, SameSite aur server authorization separate security controls hain.

### Q346

**What does SameSite control?**

**English:** It controls cookie sending in cross-site contexts according to Strict, Lax or None behavior and browser rules. It does not replace explicit authorization checks.

**Hinglish:** SameSite cross-site requests mein cookie sending behavior control karta hai. Strict/Lax/None choice app flow aur CSRF mitigations se match karo.

### Q347

**Why shouldn't secrets be embedded in frontend builds?**

**English:** Bundled code and browser-visible runtime configuration are delivered to users. Move privileged operations to authenticated server endpoints and expose only public configuration.

**Hinglish:** Frontend bundles users inspect/download kar sakte hain, so API secrets hidden nahi. Privileged secret server-side store karo.

### Q348

**Why validate both client and server input?**

**English:** Client validation improves feedback but users can bypass it. Server-side validation and authorization enforce security and data integrity independently.

**Hinglish:** Client validation UX improve karti hai, but direct API request bypass kar sakti hai. Server validation authoritative aur authorization mandatory hai.

### Q349

**What is the danger in merging untrusted object paths?**

**English:** Attacker-controlled keys can reach prototypes or alter unexpected application state. Restrict paths and keys against an explicit schema rather than accepting arbitrary deep merges.

**Hinglish:** Untrusted nested keys merge karne se prototype properties affect ho sakti hain. Schema allowlist, safe own-property handling aur bounded object creation use karo.

### Q350

**Why isn't URL encoding alone sufficient against XSS?**

**English:** Encoding rules depend on the sink. A string encoded for URLs can still become executable in HTML or script contexts; use appropriate context-specific protection.

**Hinglish:** URL encoding URL context ke liye hai, HTML/JS context ke liye sufficient nahi. Sink-specific escaping, safe DOM methods aur URL allowlist use karo.

### Q351

**What is Subresource Integrity?**

**English:** A declared cryptographic digest allows the browser to reject mismatched externally loaded resources. It helps detect content changes but doesn't establish trust in a deliberately chosen malicious resource.

**Hinglish:** SRI resource bytes ko expected cryptographic hash se verify karta hai, modified CDN asset reject ho sakta hai. Correct crossorigin handling aur trusted hash management chahiye.

### Q352

**How should random session identifiers be generated?**

**English:** Use a secure random generator and appropriate entropy on the server, or Web Crypto for applicable browser tokens. Never derive secrets from timestamps or Math.random alone.

**Hinglish:** Session IDs secure random generator se enough entropy ke saath banao, predictability remove karo. Rotation, expiry aur transport protection also important.

### Q353

**What is supply-chain risk for npm lifecycle scripts?**

**English:** Installation may run dependency or project scripts with access to the build environment. Review dependencies and lockfiles, minimize privileges and choose trusted registries and packages.

**Hinglish:** Package install scripts local/CI permissions se code run kar sakti hain. Dependencies and lockfiles review, minimal privileges, registry integrity aur sandboxing consider karo.

### Q354

**Why avoid exposing user-sensitive data in analytics payloads?**

**English:** Third-party scripts, logs and side channels may retain the data beyond intended use. Collect only necessary fields and redact identifiers according to consent and policy.

**Hinglish:** Analytics payload third-party processing aur long retention mein ja sakte hain. Sensitive values collect mat karo; data minimization and informed consent important.

## Answers · 17. Performance Memory

[↑ Index](#question-index)

### Q355

**What is garbage collection intended to reclaim?**

**English:** Runtime memory that's no longer reachable in a way that requires retention. The exact time of collection is not guaranteed.

**Concept diagram**

```text
GC roots (reachable globals, active bindings, etc.)
  |
  +--> object A --> object B     reachable: retain

  object X <-----> object Y     unreachable cycle: collectible
  Reclamation timing is engine-dependent.
```

[Chapter](readmes/theory/17-performance-memory/README.md#q355)

**Hinglish:** GC unreachable memory reclaim karta hai. Object still reachable ho toh automatically free nahi, chahe business logic usko unnecessary maan le.

### Q356

**Why is a detached DOM node sometimes still retained?**

**English:** A live JavaScript reference, listener, timer or cache may retain it even after removing it from the document. Inspect retaining paths and clear obsolete references.

**Hinglish:** DOM se remove node JS closure, collection ya listener ke reference mein reachable ho sakta hai. Retaining references cleanup karke memory release allow karo.

### Q357

**What is an unbounded cache problem?**

**English:** Stored keys/results accumulate without a predictable limit and can cause increasing memory use. Use maximum capacity, expiry, weak identity metadata or explicit eviction as appropriate.

**Hinglish:** Cache without size/expiry continuously entries retain kar sakta hai. Eviction policy, memory bounds aur stale invalidation maintain karo.

### Q358

**What distinguishes debounce from throttle?**

**English:** Debounce postpones action until input quiets down; throttle limits execution frequency while events continue. Specify leading/trailing semantics for the user interaction.

**Hinglish:** Debounce inactivity ke baad latest call run karta hai; throttle calls frequency restrict karta hai. Input search vs scroll handling alag choice hai.

### Q359

**How do you decide whether memoization is beneficial?**

**English:** Measure repeated expensive equivalent work and cache hit rate against memory and key-computation costs. Cheap operations or mostly unique inputs may regress.

**Hinglish:** Memoization useful jab repeated expensive pure computation savings cache memory aur key lookup cost se zyada ho. Measure rather than assume.

### Q360

**Why can a large synchronous JSON parse hurt responsiveness?**

**English:** Parsing and subsequent processing run on the executing thread. Large payloads may block input; reduce payload sizes, stream appropriate formats, or use workers.

**Hinglish:** Large JSON.parse synchronous CPU work main thread occupy karta hai; parsing during interaction frame drops cause kar sakti hai. Chunked/server/worker options consider karo.

### Q361

**What is critical rendering path optimization targeting?**

**English:** The resources and work required to produce initial visible content. Reduce unnecessary blocking assets, prioritize important data and measure user-visible improvements.

**Hinglish:** Critical rendering path optimization initial visible render tak required markup, styles, scripts aur resources minimize/prioritize karta hai.

### Q362

**How does asynchronous script loading differ from defer?**

**English:** Classic async scripts execute when ready regardless of document order; deferred classic scripts execute after parsing in document order. Module behavior follows its own loading and evaluation rules.

**Hinglish:** Async external classic scripts download complete hone par execute kar sakti hain, order guaranteed nahi. Defer parsing ke baad ordered execution karta hai.

### Q363

**Why might splitting into too many chunks hurt performance?**

**English:** Extra request overhead and dependent load waterfalls can offset transferred-byte savings. Balance chunk size with cache reuse, concurrency and actual navigation paths.

**Hinglish:** Too many chunks requests, dependency waterfalls, scheduling aur metadata overhead create karte hain. Split boundaries actual usage aur performance measurements se tune karo.

### Q364

**What does an LRU cache evict?**

**English:** The least recently used entry when capacity is exceeded. A Map combined with recency ordering can implement a bounded cache efficiently.

**Hinglish:** LRU cache capacity meet karne ke liye least recently accessed entry remove karta hai; access/insert par recency update hoti hai.

### Q365

**Why is performance.now preferable for elapsed measurements?**

**English:** It provides a monotonic time source relative to an origin, avoiding many wall-clock adjustment problems of Date.now. It may be precision-reduced for privacy.

**Hinglish:** performance.now monotonic timing measure deta hai, wall-clock adjustment se elapsed measurement suffer nahi karta. Date.now calendar timestamp ke liye hai.

### Q366

**What does PerformanceObserver provide?**

**English:** Asynchronous access to selected performance entry types such as resource timing or long tasks where supported. Limit retained entries and distinguish measurements from conclusions.

**Hinglish:** PerformanceObserver supported performance entries asynchronous observe karta hai. Metrics vary across browsers, entryType support check karo.

### Q367

**What is layout thrashing and how can it be avoided?**

**English:** Repeated alternating layout reads and DOM/style writes can trigger many synchronous layout calculations. Read values in a batch, write in another and measure changes.

**Hinglish:** Repeated layout read/write alternating forced layout cause kar sakta hai. Needed measurements pehle collect karo, updates batch karo.

### Q368

**Why don't JavaScript engines promise a universal optimal data structure?**

**English:** Engine internals and workloads differ. A benchmark must use representative data, avoid dead-code artifacts and account for warmup, memory and browser constraints.

**Hinglish:** Engine implementation details, data sizes, access patterns aur optimization change hote hain. Algorithmic complexity aur actual representative benchmarks use karo.

### Q369

**Why shouldn't WeakRef be used for essential application state?**

**English:** Garbage collection availability and timing are nondeterministic. A weak dereference can fail; use it only when correctness does not depend on retention.

**Hinglish:** WeakRef target GC kab collect karega guarantee nahi. Essential state weak reference se depend karega toh unexpectedly unavailable ho sakta hai.

### Q370

**What are FinalizationRegistry limitations?**

**English:** Finalization callbacks may occur later or not at all before shutdown. Use explicit cleanup for critical resources; registry cleanup is best-effort.

**Hinglish:** FinalizationRegistry callbacks timing uncertain hai aur kabhi execute na bhi hon. Durable cleanup, persistence aur critical resource release is par depend nahi hona chahiye.

### Q371

**How can list virtualization improve UX?**

**English:** Render only the visible subset and a small overscan range. Preserve stable keys, focus behavior and scroll positioning, and test variable heights.

**Hinglish:** Virtualization visible plus nearby list items render karti hai, thousands offscreen elements avoid. Scroll position, dynamic heights aur accessibility maintain karo.

### Q372

**What is the benefit of capping concurrent image or data requests?**

**English:** It avoids exhausting connections, decoding capacity or memory and can prioritize visible content. Tune based on metrics rather than blindly serializing every resource.

**Hinglish:** Concurrency cap CPU/memory/network spikes reduce karta hai aur server pressure control karta hai. User-critical requests prioritize aur cancellation implement karo.

## Answers · 18. Testing Debugging

[↑ Index](#question-index)

### Q373

**What is a unit test?**

**English:** A test of a small behavior with controlled inputs and assertions. Keep each test focused so failures point toward a clear contract violation.

**Hinglish:** Unit test small function/component behavior isolated check karta hai, predictable inputs aur assertions ke saath. External dependencies controlled rakho.

### Q374

**What is an integration test?**

**English:** It exercises collaboration between components or boundaries such as persistence or HTTP handlers. It catches mismatches that isolated mocks can hide.

**Hinglish:** Integration test collaborating components ka actual interaction verify karta hai, jaise API aur persistence. Unit test pass hone se integration correctness guaranteed nahi.

### Q375

**Why test boundary inputs?**

**English:** Off-by-one, empty collections, repeated values, invalid types and extreme sizes frequently expose incorrect assumptions missed by happy-path examples.

**Hinglish:** Boundary inputs empty collection, first/last index, invalid range aur max size bugs expose karte hain. Typical happy path alone enough nahi.

### Q376

**What is an assertion in a test suite?**

**English:** An explicit check that a result or behavior satisfies a contract. A test without meaningful assertions can pass despite incorrect logic.

**Hinglish:** Assertion expected behavior ko actual result se compare karti hai aur mismatch par test fail. Clear meaningful message debugging aasan banata hai.

### Q377

**How is a mock distinct from a fake implementation?**

**English:** A mock typically records or specifies interactions; a fake has a working simplified behavior like an in-memory store. Both should match the needed production contract.

**Hinglish:** Mock calls aur expected interaction verify karta hai; fake alternate working simplified implementation provide karta hai. Terminology frameworks mein vary karti hai.

### Q378

**Why avoid mocking every dependency?**

**English:** Excessive mocks can merely confirm implementation details and fail to detect real integration regressions. Use boundaries and observable outcomes intentionally.

**Hinglish:** Sab dependencies mock karne se real integration mismatches unnoticed rehte hain. Critical boundary mein real or realistic test bhi rakho.

### Q379

**What is a deterministic test?**

**English:** The same relevant inputs and environment produce the same result. Control clocks, randomness and external dependencies when possible.

**Hinglish:** Deterministic test same input/context par repeatable result deta hai. Random/time/network variables controlled ya seeded rakho.

### Q380

**How can asynchronous tests be made reliable?**

**English:** Await the operation or use an explicit completion signal; avoid arbitrary sleeps and ensure rejected promises fail the test. Clean up timers and listeners afterward.

**Hinglish:** Async test completion await karo, arbitrary sleeps ke bajay observable condition/fake timer use karo, timeout aur cleanup define karo.

### Q381

**What does a debugger breakpoint help inspect?**

**English:** It pauses execution at a chosen location, allowing call stack, scope and value inspection. Conditional breakpoints narrow repetitive code to relevant cases.

**Hinglish:** Breakpoint execution pause karke current variables, call stack aur scope inspect karne deta hai. Step-through se bug ka exact point samajh aata hai.

### Q382

**How can you debug a thrown error without adding console logs everywhere?**

**English:** Enable pause on exceptions selectively and inspect the stack and local variables at the throw. Reproduce with minimal input to reduce noise.

**Hinglish:** Debugger pause-on-exceptions thrown point aur stack reveal kar sakta hai. Source maps original code locations dikhane mein help karte hain.

### Q383

**What is a minimal reproducible example?**

**English:** The smallest runnable program and environment description that still exhibits the issue. Removing unrelated code makes diagnosis and regression testing easier.

**Hinglish:** Minimal reproducible example irrelevant code remove karke bug recreate karta hai. Exact input, expected/actual result aur runtime version report karo.

### Q384

**Why is coverage percent not sufficient for correctness?**

**English:** Coverage shows executed code locations, not whether assertions are correct, boundaries explored or behavior requirements met. Pair it with purposeful test cases.

**Hinglish:** Coverage sirf executed lines/branches ka indicator hai, correctness assertions ki quality nahi. Boundary, state, errors aur multi-step flows separately test karo.

### Q385

**What is property-based testing?**

**English:** Generate many inputs and assert a broad invariant, such as sorting preserving the multiset. Useful for detecting overlooked cases; use reproducible failing seeds.

**Hinglish:** Property-based testing many generated inputs par invariant check karta hai, jaise sorting output nondecreasing. Failure shrink karke simpler counterexample mil sakta hai.

### Q386

**What does strict deep equality in Node test utilities compare?**

**English:** It recursively compares supported structures under documented strict semantics, unlike === reference identity. Consult the current assert docs for edge cases and prototype handling.

**Hinglish:** Node strict deep comparison nested values aur type/prototype-relevant details check karta hai. Equality contracts built-in type behavior ke hisab se read karo.

### Q387

**How do you test an expected synchronous exception?**

**English:** Wrap the action in an assertion expecting a throw, matching the relevant constructor or documented property. Do not match fragile error wording unless it is part of the contract.

**Hinglish:** assert.throws ko function reference do jo expected error throw kare. Function pehle execute kar doge toh assertion exception observe nahi karegi.

### Q388

**Why use assert.rejects for promises?**

**English:** It waits for rejection and validates the failure. A synchronous throws assertion won't capture a later async rejection.

**Hinglish:** assert.rejects async promise rejection await karke check karta hai. assert.throws promise ke future rejection ko synchronous throw ki tarah nahi pakadta.

### Q389

**How should snapshot tests be updated?**

**English:** Inspect changes against what users should see, then approve the updated expected artifact. Blind snapshot updates can conceal regressions.

**Hinglish:** Snapshot diffs inspect karo aur intentional changes only approve karo. Blind regeneration real regressions hide kar sakti hai.

### Q390

**What is linting's role compared with tests?**

**English:** Linting statically reports selected code patterns and mistakes. Runtime tests exercise behavior; neither alone establishes full correctness.

**Hinglish:** Lint static problematic code patterns identify karta hai; tests runtime behavior verify karte hain. Dono complementary hain, complete correctness guarantee nahi.

### Q391

**What does a TypeScript type check guarantee for plain runtime input?**

**English:** It catches compatible source-level type problems but emitted JavaScript cannot assume external values conform. Validate input at runtime boundaries.

**Hinglish:** TypeScript type checks compile-time assumptions enforce karta hai. JSON/network/user data runtime validate nahi hota automatically; schema checks required.

## Answers · 19. System Design Practices

[↑ Index](#question-index)

### Q392

**Why make state transitions explicit in complex UI code?**

**English:** Explicit events and transition rules make behavior inspectable and testable, avoiding combinations of unrelated flags that represent impossible states.

**Hinglish:** Explicit states/events impossible combinations reduce karte hain aur transition tests easy banate hain. Loading/success/error/canceled flows clear rakho.

### Q393

**When should a module expose a small public interface?**

**English:** When internal representation may evolve or multiple consumers need a stable contract. Keep private implementation details behind exported functions or objects.

**Hinglish:** Small public API consumers ko internals se decouple karta hai. Implementation refactor karna easy aur unintended usage surface kam hota hai.

### Q394

**How can a pure reducer simplify application state updates?**

**English:** It maps previous state and action to a new state without network calls or mutations. Side effects belong in separate orchestration so transitions are reproducible.

**Hinglish:** Pure reducer previous state aur action se next state produce karta hai without external side effects. Transition tests deterministic ho sakte hain.

### Q395

**What is optimistic UI and its chief risk?**

**English:** Display a predicted success before server confirmation to improve feedback. Reconcile using server results and design rollback/conflict behavior on failure.

**Hinglish:** Optimistic UI server confirmation se pehle result show karti hai, faster feel. Failure/conflict par correct rollback or reconciliation required.

### Q396

**Why need idempotency for retries of payment-like actions?**

**English:** Retries may duplicate an operation if a response was lost after server success. A server-recognized idempotency key and durable outcome record protect against repetition.

**Hinglish:** Retryable action ke idempotency key se same logical request repeat hone par duplicate charge/order avoid ho sakta hai. Server atomicity enforce kare.

### Q397

**What is eventual consistency in a distributed UI?**

**English:** Different replicas or views may temporarily disagree before updates converge. Communicate pending states, handle revisions and don't assume read-your-write without a guarantee.

**Hinglish:** Distributed components ka state immediately same nahi ho sakta, eventually converge hota hai. UI pending/stale indicator aur reconciliation design kare.

### Q398

**Why use immutable update patterns for shared state?**

**English:** They make change boundaries easier to observe and avoid accidental mutations across consumers. Structural sharing can retain unchanged subobjects efficiently.

**Hinglish:** Immutable updates old state reference preserve karte hain aur change detection predictable hoti hai. Nested mutation accidentally shared history change kar sakti hai.

### Q399

**How should feature flags be treated?**

**English:** They permit conditional rollout and rollback, but flags need ownership, cleanup, privacy rules and failure defaults. Client flags aren't access-control enforcement.

**Hinglish:** Feature flags temporary controlled rollout tools hain; defaults, testing, ownership aur expiry define karo. Authorization flag client-only trust mat karo.

### Q400

**What is progressive enhancement?**

**English:** Start from essential functionality and layer improvements when browser capabilities support them. Test fallbacks instead of assuming all visitors have newest APIs.

**Hinglish:** Progressive enhancement basic workflow broadly accessible rakhta hai, new API support milne par experience enhance karta hai. Fallback test karna zaroori hai.

### Q401

**Why should an API have pagination and bounded page sizes?**

**English:** Unbounded responses amplify transfer, memory and processing costs. Use a deterministic sorting strategy and choose cursor or offset semantics based on expected changes.

**Hinglish:** Bounded page size bandwidth, memory aur processing protect karta hai. Stable ordering aur cursor/offset contract user navigation predictable banate hain.

### Q402

**How can a client avoid inconsistent pagination during new writes?**

**English:** Cursor pagination with a stable ordering key often avoids shifting offset windows. Snapshot/version semantics may be needed if exact repeatability matters.

**Hinglish:** Changing data mein offset pagination duplicate/missing items de sakti hai. Stable ordering cursor aur optional snapshot version consistency improve karte hain.

### Q403

**What makes a useful error response contract?**

**English:** Use consistent categorization and actionable fields, avoid leaking internal stack traces, and preserve context for safe retry or correction.

**Hinglish:** Error contract stable code, clear user action aur safe context deta hai. Raw stack traces/private details expose nahi hone chahiye.

### Q404

**Why use correlation identifiers?**

**English:** They connect related logs throughout an operation, making distributed diagnosis easier. Avoid placing secrets or unnecessary personal details into those identifiers.

**Hinglish:** Correlation ID related operations ke logs connect karta hai, debugging distributed calls easy hota hai. ID mein unnecessary personal data ya secrets mat embed karo.

### Q405

**What does graceful degradation look like for unavailable APIs?**

**English:** Preserve essential navigation and input, report an understandable failure, and provide a retry/fallback when safe. Don't silently display stale data as fresh.

**Hinglish:** Unavailable dependency par essential UI/input preserve karo, clear retry/fallback do. Stale data ko fresh bolkar show mat karo.

### Q406

**Why separate browser/server API contracts from implementation?**

**English:** A stable contract allows independent tests and changes while maintaining compatibility. Use versioning and deprecation policies when breaking existing consumers.

**Hinglish:** Contract stable hone se frontend/backend independently change aur test kar sakte hain. Breaking changes version/deprecation rules se manage karo.

### Q407

**How should an app treat unsaved form input during navigation?**

**English:** Warn when meaningful edits may be lost, persist drafts locally only when appropriate, and avoid storing sensitive fields without explicit reason. Restore only the correct user's data.

**Hinglish:** Meaningful unsaved edits lose hone se pehle warn karo. Draft persistence user-specific and privacy-aware rakho; sensitive fields automatically store na karo.

### Q408

**How do locale and timezone affect end-user validation?**

**English:** Input formats, calendar conventions and comparison semantics vary. Parse explicit representations, handle display separately and avoid enforcing English-only assumptions.

**Hinglish:** Locale-dependent dates/numbers aur timezone parsing results change karte hain. Storage normalized format mein rakho aur display locale-specific karo.

### Q409

**Why are race conditions possible without multiple JavaScript threads?**

**English:** Two asynchronous operations can both read old state, complete in different orders and commit conflicting updates. Use versioning, serialization or transactional boundaries as appropriate.

**Hinglish:** Async results different order mein finish hoke stale reads commit kar sakte hain, even one JS thread. Version check, queue ya transaction use karo.

### Q410

**Why separate authentication from authorization?**

**English:** Authentication identifies the principal; authorization verifies allowed actions/resources. A verified login alone must not grant access to another user's records.

**Hinglish:** Authentication identity verify karta hai; authorization user ko specific data/action ki permission verify karta hai. Logged-in user automatically admin nahi.

### Q411

**How would you design a cross-tab single-writer coordination mechanism?**

**English:** Use a suitable host primitive such as Web Locks when supported or a server-side authoritative lock for shared data. Define ownership, timeout and recovery; localStorage flags alone are racy.

**Hinglish:** Web Locks supported contexts mein ownership coordinate kar sakta hai; shared server data ke liye authoritative system lock useful hai. localStorage flag alone race-safe nahi.

## Answers · 20. Modern Ecmascript

[↑ Index](#question-index)

### Q412

**What does the year in ECMAScript 2026 mean?**

**English:** It refers to the annual ECMA-262 publication, not a JavaScript package version. The living specification may already reflect completed proposals for a subsequent edition.

**Hinglish:** ECMAScript 2026 annual specification edition ka naam hai, runtime package version nahi. Living draft next edition ke completed changes include kar sakta hai.

### Q413

**How should a reader classify TC39 proposals before using them?**

**English:** Look at the official proposal stage and annual specification inclusion. A stage 4 feature is completed, but real engine support is a separate compatibility question.

**Hinglish:** TC39 proposal stage aur annual inclusion separate check karo. Stage 4 finalized proposal hai, but engine support independently verify karo.

### Q414

**What is the benefit of feature detection for new methods?**

**English:** Checking that a capability exists enables a compatible fallback on older runtimes. Avoid guessing support by user-agent string or assuming specification publication equals browser availability.

**Hinglish:** New API ke before typeof/capability check fallback choose karne deta hai. User-agent guessing aur published spec ko universal support mat samjho.

### Q415

**Why does the Temporal API distinguish Instant and PlainDate?**

**English:** An instant represents an absolute timeline point while a plain date describes a calendar date without an implied timezone. This avoids converting date-only values into accidental instants.

**Hinglish:** Temporal.Instant exact timeline point hai; PlainDate date without timezone/instant represent karti hai, jaise birthday. Dono ko unnecessarily convert mat karo.

### Q416

**What are import attributes intended to communicate?**

**English:** A module import may include attributes indicating properties such as a JSON module type. Hosts may enforce that interpretation and supported attributes; test deployment tooling.

**Hinglish:** Import attributes loader ko module type jaise JSON indicate karte hain. Host aur toolchain supported attributes determine karte hain.

### Q417

**Why is JSON module import different from fetch followed by JSON.parse?**

**English:** Module loading uses host module resolution, module evaluation/caching and import attributes where required. Fetch is a networking API returning a response whose body must be consumed.

**Hinglish:** JSON import module graph/resolution/evaluation rules follow karta hai. fetch response stream se body read/parse karta hai aur caching semantics different hain.

### Q418

**What does Symbol.dispose express?**

**English:** A synchronous disposal method for resources participating in explicit resource management. Define cleanup and use supported syntax or an explicit disposal call.

**Hinglish:** Symbol.dispose synchronous resource cleanup protocol ka method key hai. using declarations scope exit par supported disposer call kar sakti hain.

### Q419

**Why does await using need asynchronous disposal semantics?**

**English:** It permits awaiting asynchronous cleanup before leaving the scope. This matters when resource closing itself returns a promise; verify feature support.

**Hinglish:** await using async disposal completion ka wait karta hai, useful async resource close operations ke liye. Runtime syntax aur Symbol.asyncDispose support check karo.

### Q420

**What is a resizable ArrayBuffer intended to support?**

**English:** A buffer can have a maximum byte size and change its current length where supported, enabling dynamic binary storage. Views may track length or become out of bounds depending on construction.

**Hinglish:** Resizable ArrayBuffer current byte length ko maximum bound tak adjust karne deta hai. Fixed-length aur length-tracking views resize par differently behave karte hain.

### Q421

**What is the risk of assuming a typed array's buffer length never changes?**

**English:** Resizable or growable backing memory can change lengths and view availability. Check supported buffer semantics and ensure operations handle current bounds safely.

**Hinglish:** Resizable/growable buffer view length aur bounds change kar sakta hai. Code fixed initial length assume na kare aur access checks maintain kare.

### Q422

**What is the purpose of Uint8Array base64 and hex helpers?**

**English:** Supporting engines can encode/decode raw bytes to common textual representations directly. Such encodings are not encryption and do not conceal sensitive data.

**Hinglish:** Uint8Array hex/base64 methods binary bytes aur text encoding convert karte hain. Encoding encryption nahi, secret bytes conceal nahi karti.

### Q423

**Why can Error cause improve debugging?**

**English:** When wrapping a lower-level error, cause preserves the underlying value while providing additional context. Avoid leaking internal details to unauthorized clients.

**Illustration:** Error cause chain

```js
const root = new Error('disk');
const err = new Error('save failed', { cause: root });
return [err.message, err.cause.message];
```

**Expected JSON:** ["save failed","disk"]

[Chapter](readmes/theory/20-modern-ecmascript/README.md#q423)

**Hinglish:** Error cause wrapped low-level error retain karta hai, high-level context ke saath debugging improving. Public response mein sensitive error details mat expose karo.

### Q424

**Why does Error.stack not form a stable machine-readable protocol?**

**English:** Stack formatting and support vary across engines and hosts. Use explicit error types, codes and context for durable program logic.

**Hinglish:** Error.stack text format engines aur hosts mein differ karta hai. Programmatic error contract stack strings parse karne ki jagah explicit types/codes rakhe.

### Q425

**What does Math.sumPrecise improve over a simple floating-point loop?**

**English:** It accumulates an iterable of Number values with less loss caused by mixed magnitudes and cancellation. It still returns a floating-point result, not exact decimal arithmetic. Feature-detect before using it. An empty iterable returns negative zero.

**Hinglish:** Math.sumPrecise varying magnitudes wale Number values ka precision loss kam karta hai. Output still floating point; empty iterable negative zero aur support check karo.

### Q426

**How can Iterator.concat connect separate data sources?**

**English:** It lazily consumes iterables one after another instead of eagerly allocating a concatenated array. Iterators remain single-pass; closing or stopping iteration can release the active iterator.

**Hinglish:** Iterator.concat iterables ko sequentially lazy consume karta hai, full concatenated array nahi banata. First infinite iterable baad wali sequence tak nahi pahunchne dega.

### Q427

**Why use Error.isError instead of instanceof Error across realms?**

**English:** The static check recognizes genuine Error objects, including those created in another realm. Prototype impersonation alone does not create an Error object. It is not a test that a value is safe to display.

**Hinglish:** Error.isError real Error object ko realm boundary ke across identify karta hai. instanceof constructor identity pe dependent hai; fake prototype Error brand nahi.

### Q428

**What does Map.getOrInsert return for an existing key holding undefined?**

**English:** It returns the stored undefined rather than adding the proposed default because key presence, not the truthiness of the current value, controls insertion. The ordinary get method alone cannot distinguish this situation from a missing key.

**Hinglish:** Map.getOrInsert existing key present ho toh stored undefined bhi return karta hai. Missing key aur undefined value ko confuse nahi karta.

### Q429

**How does Map.getOrInsertComputed avoid unnecessary work?**

**English:** For an absent key it calls a supplied function to compute the value to insert. When the key is already present it returns the stored value and does not call the function. Avoid reentrant modifications to the same entry unless the semantics are intentional.

**Hinglish:** Map.getOrInsertComputed default function sirf absent key par run karta hai. Expensive computation repeated existing lookup par skip ho sakti hai.

### Q430

**When is WeakMap.getOrInsertComputed useful?**

**English:** It can lazily associate metadata with an eligible weak key without a separate presence check. The computed value is not an independent guarantee of the key staying reachable, and the collection still cannot be enumerated.

**Hinglish:** WeakMap.getOrInsertComputed per-object metadata lazily initialize karta hai, bina independent key lifetime guarantee. Existing key par callback skip hota hai.

### Q431

**How can the third JSON.parse reviver argument help decode a large integer?**

**English:** For primitive values newer engines expose original source text through the context argument. When a schema identifies an integer field, parse its original decimal text as BigInt instead of trusting a Number value which may already be rounded.

**Hinglish:** JSON.parse reviver context.source primitive ka original JSON fragment deta hai. Large schema-known integer ko rounded Number ke bajay source se BigInt parse karo.

### Q432

**How does JSON.rawJSON change a serialization pipeline?**

**English:** It makes a validated primitive JSON fragment available for direct insertion during stringification. For instance, a BigInt replacer can supply decimal digits instead of a quoted string. The recipient may still round that number if its own parser uses Number.

**Hinglish:** JSON.rawJSON validated primitive JSON text directly stringify output mein insert karne deta hai. Receiving parser precision support still check karna padega.

### Q433

**What is Float16Array useful for and what does it sacrifice?**

**English:** It stores binary16 floating-point values in two bytes each, useful for compact numeric data where supported. It has less range and precision than Float32Array; use the compatible DataView operations for explicit endianness.

**Hinglish:** Float16Array har element 2 bytes mein store karta hai, memory efficient for coarse numeric data. Range aur precision Float32Array se lower hai.

### Q434

**How do inline RegExp flag modifiers differ from global regex flags?**

**English:** A modifier group such as (?i:abc) enables case-insensitive matching only within that group. Supported flag changes are scoped rather than applying to the entire expression. Test the syntax via a constructor on older engines.

**Hinglish:** Inline regex modifier group limited portion mein flags enable/disable kar sakta hai, jaise (?i:abc). Entire pattern par global effect nahi.

### Q435

**Why is Temporal not identical to a Date replacement available everywhere?**

**English:** Temporal distinguishes concepts such as calendar dates, durations and time-zone-aware timestamps. The rolling specification can contain completed proposals before annual publication; use feature detection or a compatible library and do not assume every engine supports the API.

**Hinglish:** Temporal dates/durations/instants ko separate immutable concepts deta hai, but browser engines mein uniform support nahi. Feature detect ya suitable compatibility library choose karo.

### Q436

**What does Math.f16round simulate without storing a typed array?**

**English:** It returns the nearest binary16 value represented in a Number, so developers can inspect rounding or precision of half-precision data without an intermediate Float16Array.

**Hinglish:** Math.f16round Number ko binary16 precision tak round karta hai without array allocate kiye. Half-precision data storage se pehle rounding preview useful hai.

## Answers · 21. Browser Runtime Scenarios

[↑ Index](#question-index)

### Q437

**What does event.stopPropagation not stop on the current target?**

**English:** It prevents propagation to additional nodes, but other listeners on the same target still run unless stopImmediatePropagation is used. Neither method automatically cancels default browser behavior.

**Hinglish:** stopPropagation aage ke nodes block karta hai, same target ke other registered listeners still run kar sakte hain. stopImmediatePropagation same-target remaining bhi rokta hai.

### Q438

**Why can document.write erase a completed page?**

**English:** When used after a document has finished loading, it can implicitly open a new document and replace existing content. It is also an injection-sensitive sink; ordinary DOM construction is safer.

**Hinglish:** Document load ke baad document.write implicit document open karke old content replace kar sakta hai. Modern DOM methods use karo.

### Q439

**How does an import map resolve bare module specifiers in the browser?**

**English:** A document can provide mappings from logical module specifier strings to module URLs. The map must be processed before imports depending on those mappings; it does not rewrite arbitrary fetch requests or provide bundling.

**Hinglish:** Import map bare names ko URLs se map karta hai, jaise package alias in browser module. Module graph loading se pehle map process hona chahiye.

### Q440

**What is the distinction between the global object and global lexical bindings?**

**English:** In a classic browser script, top-level let and const are not properties of globalThis, unlike ordinary top-level var declarations under normal global property rules. Module-level declarations remain module-scoped.

**Hinglish:** Classic script global let/const globalThis properties nahi bante; ordinary top-level var common global property case hai. ESM declarations module scope mein hain.

### Q441

**Why can Promise.resolve not turn an expensive synchronous callback into background computation?**

**English:** Promise microtasks still execute on the same JavaScript execution agent. Moving CPU-intensive work off that agent generally requires workers or another host mechanism; awaiting a promise alone cannot prevent UI stalls.

**Hinglish:** Promise.resolve CPU-heavy synchronous computation ko background thread mein move nahi karta. Work already same execution agent par CPU use karta hai; worker needed ho sakta hai.

### Q442

**How do web components separate a public API from internal DOM structure?**

**English:** Custom elements expose a public interface such as properties, methods, events and slots. Shadow DOM can isolate tree structure and styling rules, but is not a security sandbox.

**Hinglish:** Custom element properties/methods/events API expose karta hai; shadow DOM internal structure/style encapsulate karta hai. Shadow DOM security boundary nahi.

### Q443

**How should requestIdleCallback be used on a busy page?**

**English:** Schedule noncritical, interruptible work and consult the deadline; it may be deferred if frames are busy. Supply a timeout when bounded scheduling is needed and feature-detect because support differs.

**Hinglish:** requestIdleCallback noncritical work idle periods mein chala sakta hai; deadline inspect karke chunks use karo. Delay indefinite ho sakta hai, timeout/support check karo.

### Q444

**How do transferable objects differ from shared memory between workers?**

**English:** A transferred ArrayBuffer changes ownership and its source becomes detached. A SharedArrayBuffer remains concurrently accessible; synchronization with Atomics and relevant host security requirements matters.

**Hinglish:** Transferred buffer source se detached hoke destination ownership mein jata hai; SharedArrayBuffer concurrently accessible hota hai. Shared writes synchronization require karti hain.

### Q445

**What does the browser Permissions API tell an application?**

**English:** Where supported, it reports the current permission state for an applicable permission descriptor. It does not itself grant access; actual prompts and API-specific policy still determine permission.

**Hinglish:** Permissions API applicable descriptor ka granted/denied/prompt status report kar sakta hai. Permission grant khud nahi karta aur actual API policy still applies.

### Q446

**What is a Web Worker unable to access directly?**

**English:** A dedicated worker runs without direct access to the page DOM and communicates through messages or deliberately shared memory. It has a worker global context with a different API surface.

**Hinglish:** Dedicated Web Worker page DOM ko direct access nahi karta. Main thread se messages exchange karke UI update karwana hota hai.

### Q447

**Why do browser modules need a server during local testing?**

**English:** Loading a module graph directly from file URLs can run into origin and module fetch restrictions that differ from a served site. Use a local HTTP server and correct MIME types to model deployment accurately.

**Hinglish:** file URLs ke origin restrictions aur module fetch MIME rules actual hosting se differ kar sakte hain. Local HTTP server par test karo.

### Q448

**What is a JavaScript realm?**

**English:** It groups a global environment and intrinsic objects such as its own Array and Error constructors. Objects crossing realms can therefore fail constructor identity tests while retaining their underlying built-in brand.

**Hinglish:** Realm apna global environment aur intrinsic constructors rakhta hai. Cross-realm object ka instanceof fail ho sakta hai, brand-preserving checks fir bhi work.

## Answers · 22. Output prediction

[↑ Index](#question-index)

### O001

**Default only for undefined**

**English:** The default is applied only to undefined, not all falsy or null values.

```js
const choose = (x = 7) => x;
return [choose(), choose(null), choose(0)];
```

**Expected JSON:**

```json
[7,null,0]
```

**Hinglish:** choose() ko undefined milne par default 7 use hota hai; null aur 0 explicitly pass hue hain, isliye waise hi remain hote hain.

### O002

**Sparse array membership**

**English:** A hole is absent; includes reads it as undefined, whereas indexOf skips absent elements.

```js
const arr = [, 9];
return [
  Object.hasOwn(arr, 0),
  0 in arr,
  arr.includes(undefined),
  arr.indexOf(undefined),
];
```

**Expected JSON:**

```json
[false,false,true,-1]
```

**Hinglish:** Index 0 absent hai, isliye hasOwn aur in false. includes hole ko undefined samajhta hai, indexOf hole skip karke -1 deta hai.

### O003

**Array reference replacement**

**English:** Spread copies the containing array, not nested objects.

```js
const a = [{ n: 5 }];
const b = [...a];
b[0].n = 8;
b.push({ n: 2 });
return [a[0].n, a.length, b.length];
```

**Expected JSON:**

```json
[8,1,2]
```

**Hinglish:** Spread array container ka copy banata hai but nested object share hai; b[0].n change se a mein 8, push sirf b ki length badhata hai.

### O004

**Numeric string sorting**

**English:** Default sort compares the string representations lexicographically.

```js
return [22, 3, 12, 1].sort();
```

**Expected JSON:**

```json
[1,12,22,3]
```

**Hinglish:** Default sort numbers ko text jaise order karta hai; '1', '12', '22', '3' ka lexical order numeric ascending nahi.

### O005

**Stable order under equal comparison**

**English:** Modern stable sort preserves relative order for equal comparator keys.

```js
const rows = [
  { k: 2, id: 'a' },
  { k: 1, id: 'b' },
  { k: 2, id: 'c' },
];
return rows.sort((a, b) => a.k - b.k).map((r) => r.id);
```

**Expected JSON:**

```json
["b","a","c"]
```

**Hinglish:** Key 1 wala b pehle aata hai, key 2 wale a aur c pehle se relative order mein rehte hain: stable sort ka result b,a,c.

### O006

**Sort copy mutation check**

**English:** ToSorted sorts a copy; the receiver remains unchanged.

```js
const a = [4, 1, 3];
const b = a.toSorted((x, y) => x - y);
return [a, b];
```

**Expected JSON:**

```json
[[4,1,3],[1,3,4]]
```

**Hinglish:** toSorted new sorted copy [1,3,4] banata hai; a apni original order [4,1,3] retain karta hai.

### O007

**Remove versus copied splice**

**English:** ToSpliced returns the updated array instead of mutating the input.

```js
const a = ['a', 'b', 'c'];
const b = a.toSpliced(1, 1, 'x', 'y');
return [a, b];
```

**Expected JSON:**

```json
[["a","b","c"],["a","x","y","c"]]
```

**Hinglish:** toSpliced b se index 1 ka element hata ke x,y insert karta hai; a unchanged rehta hai. Result copied array mein a,x,y,c.

### O008

**Negative with index**

**English:** A negative index counts from the end; with returns a fresh copy.

```js
const a = [7, 8, 9];
return [a.with(-2, 5), a];
```

**Expected JSON:**

```json
[[7,5,9],[7,8,9]]
```

**Hinglish:** Index -2 yani second-last element 8 ki jagah 5. with fresh array return karta hai; original [7,8,9] same.

### O009

**Array flattening depth**

**English:** Depth 2 removes at most two layers of nested arrays.

```js
return [1, [2, [3, [4]]]].flat(2);
```

**Expected JSON:**

```json
[1,2,3,[4]]
```

**Hinglish:** flat(2) sirf do nesting levels remove karta hai; sabse andar [4] abhi array rehta hai.

### O010

**FlatMap with missing items**

**English:** Returning an empty array removes an item; one-element or multi-element arrays emit results.

```js
return [2, 3, 4].flatMap((n) => (n % 2 ? [n, n * 10] : []));
```

**Expected JSON:**

```json
[3,30]
```

**Hinglish:** 2 aur 4 even hain toh empty arrays emit aur flatten ho jaati hain. Odd 3 se [3,30] output milta hai.

### O011

**Reduce initial accumulator**

**English:** The initial accumulator participates before the first element.

```js
return [2, 3, 5].reduce((acc, n) => acc + n, 10);
```

**Expected JSON:**

```json
20
```

**Hinglish:** Accumulator shuruaat mein 10 hai, phir 2+3+5 add hoke 20. Initial value sum ka part hai.

### O012

**Reduce sparse array without initial**

**English:** Reduce chooses the first present element as its accumulator, then skips holes.

```js
return [, 5, , 2].reduce((a, b) => a - b);
```

**Expected JSON:**

```json
3
```

**Hinglish:** Pehla present value 5 accumulator hai, holes skip ho jaate hain, last 2 subtract karke 3.

### O013

**Array.from map callback**

**English:** Array.from reads the array-like length and invokes the mapper for successive indices.

```js
return Array.from({ length: 4 }, (_, i) => 2 * i + 1);
```

**Expected JSON:**

```json
[1,3,5,7]
```

**Hinglish:** Array.from length 4 se indices 0,1,2,3 banata hai; 2*i+1 se odd sequence 1,3,5,7.

### O014

**Array constructor versus of**

**English:** A single numeric Array constructor argument establishes length, not an element.

```js
return [new Array(4).length, Array.of(4).length, Object.hasOwn(new Array(4), 0)];
```

**Expected JSON:**

```json
[4,1,false]
```

**Hinglish:** new Array(4) chaar holes banata hai, Array.of(4) actual single element. Pehle array ka index 0 own property nahi.

### O015

**Map's NaN key equality**

**English:** Map matches both NaN values using SameValueZero.

```js
const m = new Map([[NaN, 'first']]);
m.set(Number('x'), 'updated');
return [m.size, m.get(NaN)];
```

**Expected JSON:**

```json
[1,"updated"]
```

**Hinglish:** Number('x') NaN hai; Map SameValueZero se existing NaN key update karta hai. Ek hi entry updated value rakhti hai.

### O016

**Set objects and primitive identities**

**English:** Object keys use identity, while signed zeros and NaN follow SameValueZero.

```js
const a = { n: 1 },
  b = { n: 1 };
return [new Set([a, b, a]).size, new Set([+0, -0, NaN, NaN]).size];
```

**Expected JSON:**

```json
[2,2]
```

**Hinglish:** a aur b alag objects hain, a repeat ignore; signed zeros ek value aur NaN ek value, dono sets size 2.

### O017

**Map reinsertion order**

**English:** Replacement preserves position, while deletion followed by insertion appends a key.

```js
const m = new Map([
  ['p', 1],
  ['q', 2],
]);
m.set('p', 3);
m.delete('p');
m.set('p', 4);
return [...m];
```

**Expected JSON:**

```json
[["q",2],["p",4]]
```

**Hinglish:** Existing p update se order same, delete/reinsert par p last mein aata hai. Ab q=2 then p=4.

### O018

**GroupBy key coercion**

**English:** Object.groupBy stores coerced keys in a null-prototype object.

```js
const a = Object.groupBy([1, 2, 3], (n) => n % 2);
return [Object.getPrototypeOf(a) === null, a['0'], a['1']];
```

**Expected JSON:**

```json
[true,[2],[1,3]]
```

**Hinglish:** Object.groupBy parity keys 0,1 property strings bante hain, result null-prototype; even [2], odd [1,3].

### O019

**Map.groupBy identity**

**English:** Map.groupBy uses original key identities, not string coercion.

```js
const keyA = {},
  keyB = {};
const m = Map.groupBy([1, 2, 3], (n) => (n % 2 ? keyA : keyB));
return [m.size, m.get(keyA), m.get(keyB)];
```

**Expected JSON:**

```json
[2,[1,3],[2]]
```

**Hinglish:** Map.groupBy keyA aur keyB actual object identities use karta hai. Odd [1,3] keyA par, even [2] keyB par.

### O020

**Set operations without mutation**

**English:** These operations create new sets and do not mutate the input.

```js
const a = new Set([1, 2, 3]),
  b = new Set([2, 4]);
return [[...a.intersection(b)], [...a.difference(b)], [...a]];
```

**Expected JSON:**

```json
[[2],[1,3],[1,2,3]]
```

**Hinglish:** Intersection common 2, difference 1,3; dono methods new sets dete hain so a unchanged [1,2,3].

### O021

**Object integer-like key ordering**

**English:** Index-like property names precede other string keys and are numerically ordered.

```js
const o = { z: 0, 10: 1, 2: 2, a: 3 };
return Object.keys(o);
```

**Expected JSON:**

```json
["2","10","z","a"]
```

**Hinglish:** Integer-like keys numeric order 2,10 pehle, phir z,a insertion order mein.

### O022

**Own keys versus inherited keys**

**English:** Object.keys enumerates own enumerable keys; in traverses prototypes.

```js
const o = Object.create({ x: 1 });
o.y = 2;
return [Object.keys(o), 'x' in o, Object.hasOwn(o, 'x')];
```

**Expected JSON:**

```json
[["y"],true,false]
```

**Hinglish:** y own enumerable key hai, x prototype se inherited hai; in true aur hasOwn false.

### O023

**Object property descriptor flags**

**English:** New descriptor flags omitted in defineProperty default to false.

```js
const o = {};
Object.defineProperty(o, 'n', { value: 2 });
return [Object.keys(o), Object.getOwnPropertyDescriptor(o, 'n').writable];
```

**Expected JSON:**

```json
[[],false]
```

**Hinglish:** defineProperty omitted flags false karta hai, n non-enumerable aur non-writable; keys empty.

### O024

**Symbol property enumeration**

**English:** Object.keys excludes symbols; Reflect.ownKeys and symbol-specific enumeration include them.

```js
const s = Symbol('k'),
  o = { [s]: 4, a: 2 };
return [
  Object.keys(o),
  Reflect.ownKeys(o).length,
  Object.getOwnPropertySymbols(o).length,
];
```

**Expected JSON:**

```json
[["a"],2,1]
```

**Hinglish:** Object.keys symbol ignore karke sirf a deta hai; Reflect.ownKeys dono aur getOwnPropertySymbols ek symbol.

### O025

**Assign invokes a setter**

**English:** Assignment semantics can invoke the target's setter.

```js
let seen = [];
const target = {
  set n(v) {
    seen.push(v);
  },
};
Object.assign(target, { n: 6 });
return seen;
```

**Expected JSON:**

```json
[6]
```

**Hinglish:** Object.assign target ke n setter se assignment karta hai; setter seen mein 6 push karta hai.

### O026

**Spread converts getter to data property**

**English:** Spread reads the getter once, then creates an ordinary data property.

```js
let count = 0;
const src = {
  get n() {
    return ++count;
  },
};
const dst = { ...src };
return [dst.n, dst.n, count];
```

**Expected JSON:**

```json
[1,1,1]
```

**Hinglish:** Spread getter ek baar read karke plain data property banata hai. Dono reads 1 aur count bhi 1.

### O027

**Freeze shallow mutation**

**English:** Freeze prevents changing outer own properties, not referenced objects.

```js
const a = Object.freeze({ nested: { x: 1 } });
a.nested.x = 9;
return [Object.isFrozen(a), a.nested.x];
```

**Expected JSON:**

```json
[true,9]
```

**Hinglish:** Outer object frozen hai, nested x object frozen nahi; 9 update ho jata hai.

### O028

**Structured graph clone**

**English:** Structured clone preserves graph cycles in the copied result.

```js
const o = { x: 1 };
o.self = o;
const c = structuredClone(o);
return [c !== o, c.self === c, c.x];
```

**Expected JSON:**

```json
[true,true,1]
```

**Hinglish:** Clone naya object hai, but self cycle naye clone ko point karti hai; x ka 1 preserve hai.

### O029

**Private fields inherited methods**

**English:** The derived instance includes private elements initialized by the base constructor.

```js
class A {
  #x = 7;
  get() {
    return this.#x;
  }
}
class B extends A {}
return new B().get();
```

**Expected JSON:**

```json
7
```

**Hinglish:** B construction A ka private slot initialize karta hai; inherited get correctly this.#x se 7 deta hai.

### O030

**Static field initialization count**

**English:** Static field evaluation runs once, instance field evaluation runs per construction.

```js
let n = 0;
class Box {
  static total = ++n;
  value = ++n;
}
const a = new Box(),
  b = new Box();
return [Box.total, a.value, b.value];
```

**Expected JSON:**

```json
[1,2,3]
```

**Hinglish:** Static total class create par 1; first instance value 2 aur second value 3. Counter har instance initialization par increment.

### O031

**Subclass method receiver**

**English:** Super chooses the base method but uses the derived receiver.

```js
class A {
  show() {
    return this.label;
  }
}
class B extends A {
  label = 'B';
  show() {
    return super.show() + '!';
  }
}
return new B().show();
```

**Expected JSON:**

```json
"B!"
```

**Hinglish:** super.show parent method select karta hai but this B instance hai. label B aur suffix !, result B!.

### O032

**Constructor return overrides instance**

**English:** Ordinary constructor explicit object returns can replace the constructed instance.

```js
function A() {
  this.n = 1;
  return { n: 2 };
}
return new A().n;
```

**Expected JSON:**

```json
2
```

**Hinglish:** Constructor this.n=1 assign karta hai, but explicit returned object {n:2} actual result replace karta hai.

### O033

**Bound constructor ignores bound receiver**

**English:** Construction uses a newly created receiver; bound leading arguments still apply.

```js
function User(name) {
  this.name = name;
}
const other = {};
const Bound = User.bind(other, 'Asha');
const u = new Bound();
return [u.name, other.name === undefined, u instanceof User];
```

**Expected JSON:**

```json
["Asha",true,true]
```

**Hinglish:** new Bound bound receiver other ko ignore karta hai; name Asha bound argument se milta hai, new instance User ka hai.

### O034

**Closure per factory**

**English:** Each factory invocation establishes a separate captured environment.

```js
function make() {
  let n = 0;
  return () => ++n;
}
const a = make(),
  b = make();
return [a(), a(), b(), a()];
```

**Expected JSON:**

```json
[1,2,1,3]
```

**Hinglish:** a aur b separate closure counters hain: a 1,2; b first 1; a again 3.

### O035

**Shared outer binding**

**English:** Closures read the binding's current value, not its original snapshot.

```js
let score = 1;
const get = () => score;
score = 9;
return get();
```

**Expected JSON:**

```json
9
```

**Hinglish:** Closure score binding ko live read karta hai, initial snapshot 1 nahi; assignment ke baad 9 return.

### O036

**Loop lexical bindings**

**English:** Var shares a function binding while let provides per-iteration bindings.

```js
const v = [],
  l = [];
for (var i = 0; i < 3; i++) {
  v.push(() => i);
}
for (let j = 0; j < 3; j++) {
  l.push(() => j);
}
return [v.map((f) => f()), l.map((f) => f())];
```

**Expected JSON:**

```json
[[3,3,3],[0,1,2]]
```

**Hinglish:** var callbacks ek i binding share karte hain jo loop end par 3. let callbacks har j binding se 0,1,2.

### O037

**Named function expression recursion**

**English:** The inner function name is available recursively but not as an outer binding.

```js
const fib = function recur(n) {
  return n < 2 ? n : recur(n - 1) + recur(n - 2);
};
return [fib(6), typeof recur];
```

**Expected JSON:**

```json
[8,"undefined"]
```

**Hinglish:** Inner recur name recursion mein visible hai; fib(6)=8. Outer scope mein recur undeclared hai, typeof undefined.

### O038

**Bound arguments precedence**

**English:** Rebinding a bound function adds arguments but doesn't replace the originally bound receiver.

```js
function add(a, b) {
  return this.base + a + b;
}
const f = add.bind({ base: 10 }, 2);
const g = f.bind({ base: 99 }, 3);
return [f(4), g()];
```

**Expected JSON:**

```json
[16,15]
```

**Hinglish:** f initial base 10 aur a=2 retain karta hai; f(4)=16. g additional b=3 bind karta hai, new receiver ignored; 15.

### O039

**Arrow call receiver ignored**

**English:** The arrow captures the surrounding method call receiver.

```js
const obj = {
  n: 4,
  make() {
    return () => this.n;
  },
};
const fn = obj.make();
return fn.call({ n: 9 });
```

**Expected JSON:**

```json
4
```

**Hinglish:** Arrow this original obj.make call se capture karta hai. fn.call({n:9}) receiver change nahi karta, output 4.

### O040

**Rest parameter length**

**English:** Function.length stops before the first default parameter and excludes rest parameters.

```js
function f(a, b = 2, ...xs) {
  return [f.length, a, b, xs];
}
return f(1, undefined, 3, 4);
```

**Expected JSON:**

```json
[1,1,2,[3,4]]
```

**Hinglish:** Function.length first default se pehle sirf a count karta hai. b default 2, rest [3,4].

### O041

**Default parameter environment**

**English:** Default evaluation sees its surrounding lexical environment, not later body bindings.

```js
const x = 4;
function f(a = x) {
  let x = 8;
  return a;
}
return f();
```

**Expected JSON:**

```json
4
```

**Hinglish:** Default a=x evaluate hone par body ka let x=8 visible nahi; outer x=4 use hota hai.

### O042

**Destructuring lazy default**

**English:** Null is retained; only the missing y triggers the default expression.

```js
let hits = 0;
const { x = ++hits, y = ++hits } = { x: null };
return [x, y, hits];
```

**Expected JSON:**

```json
[null,1,1]
```

**Hinglish:** x null explicitly available hai, default skip. y absent hai toh hits ek baar increment, y=1.

### O043

**Object rest drops specified keys**

**English:** Object rest collects remaining own enumerable properties.

```js
const { a, ...rest } = { a: 1, b: 2, c: 3 };
return [a, rest];
```

**Expected JSON:**

```json
[1,{"b":2,"c":3}]
```

**Hinglish:** Destructuring a separate 1 leta hai aur rest remaining enumerable {b:2,c:3} collect karta hai.

### O044

**Rest and spread iteration**

**English:** Set removes the duplicate and spread passes the iterable values as arguments.

```js
function sum(...xs) {
  return xs.reduce((a, b) => a + b, 0);
}
return sum(...new Set([2, 2, 4, 5]));
```

**Expected JSON:**

```json
11
```

**Hinglish:** Set duplicate 2 remove karta hai. Spread 2,4,5 arguments banata hai aur reduce total 11.

### O045

**Nullish assignment lazy evaluation**

**English:** Only b is nullish, so the right operand is evaluated once.

```js
let n = 0;
const o = { a: 0, b: null };
o.a ??= ++n;
o.b ??= ++n;
return [o.a, o.b, n];
```

**Expected JSON:**

```json
[0,1,1]
```

**Hinglish:** a=0 nullish nahi, increment skip. b=null ke liye ++n evaluate hokar b=1, n=1.

### O046

**Short-circuit with truthy data**

**English:** Logical operators can return their operands instead of a boolean.

```js
return [0 || 8, 0 ?? 8, 'ok' && 6, false && 6];
```

**Expected JSON:**

```json
[8,0,6,false]
```

**Hinglish:** OR 0 ko falsy maan kar 8; ?? 0 preserve. 'ok' truthy toh AND 6, false par false hi.

### O047

**Optional chaining side effects**

**English:** The optional access short-circuits without evaluating its computed key.

```js
let n = 0;
const o = null;
const v = o?.[++n];
return [v === undefined, n];
```

**Expected JSON:**

```json
[true,0]
```

**Hinglish:** o null hone se computed key ++n evaluate nahi hota. v undefined aur n=0.

### O048

**Object string coercion hint**

**English:** Addition requests default primitive conversion; String requests the string hint.

```js
const seen = [];
const obj = {
  [Symbol.toPrimitive](hint) {
    seen.push(hint);
    return 3;
  },
};
return [obj + 2, String(obj), seen];
```

**Expected JSON:**

```json
[5,"3",["default","string"]]
```

**Hinglish:** Addition default hint se primitive 3 lekar 5, String string hint se '3'. seen dono hints capture karta hai.

### O049

**Loose equality empty string**

**English:** Loose equality coerces the empty string to Number, and null/undefined have their own special equivalence.

```js
return ['' == 0, '' === 0, null == undefined, null == 0];
```

**Expected JSON:**

```json
[true,false,true,false]
```

**Hinglish:** Loose equality empty string ko 0 bana deti hai; strict coercion nahi. null==undefined special true, null==0 false.

### O050

**Object.is signed zero**

**English:** Object.is differs from strict equality for NaN and signed zero.

```js
return [0 === -0, Object.is(0, -0), Object.is(NaN, NaN), NaN === NaN];
```

**Expected JSON:**

```json
[true,false,true,false]
```

**Hinglish:** Strict equality signed zeros same aur NaN unequal; Object.is exact opposite in dono corner cases.

### O051

**Boolean object truthiness**

**English:** The wrapper object is truthy even when its held primitive is false.

```js
const x = new Boolean(false);
return [Boolean(x), x.valueOf(), x === false];
```

**Expected JSON:**

```json
[true,false,false]
```

**Hinglish:** new Boolean(false) object truthy hai. valueOf false primitive deta hai, object itself false primitive ke strict equal nahi.

### O052

**Safe integer boundary**

**English:** Beyond the safe boundary, distinct integer intentions can round to the same Number.

```js
const n = Number.MAX_SAFE_INTEGER;
return [n + 1 === n + 2, Number.isSafeInteger(n), Number.isSafeInteger(n + 1)];
```

**Expected JSON:**

```json
[true,true,false]
```

**Hinglish:** Safe limit ke baad n+1 aur n+2 same representable Number ho sakte hain; n safe, n+1 unsafe.

### O053

**BigInt quotient and remainder**

**English:** BigInt division truncates toward zero; its remainder retains the dividend's sign.

```js
return [String(-11n / 4n), String(-11n % 4n)];
```

**Expected JSON:**

```json
["-2","-3"]
```

**Hinglish:** -11n/4n truncate toward zero se -2n, remainder -3n. String conversion n suffix hata kar text output deta hai.

### O054

**Number conversion selection**

**English:** Number requires complete numeric syntax while parseInt can stop at a nonmatching digit.

```js
return [
  Number('  '),
  parseInt('16px', 10),
  Number.isNaN(Number('16px')),
  parseInt('101', 2),
];
```

**Expected JSON:**

```json
[0,16,true,5]
```

**Hinglish:** Number spaces ko 0; parseInt 16px prefix 16; Number invalid whole syntax NaN; binary 101 =5.

### O055

**Signed modulo correction**

**English:** Remainder may be negative; the second expression normalizes it for positive m.

```js
const n = -13,
  m = 5;
return [n % m, ((n % m) + m) % m];
```

**Expected JSON:**

```json
[-3,2]
```

**Hinglish:** -13 remainder 5 se -3. Positive modulo correction ((-3+5)%5) se 2.

### O056

**Unsigned shift**

**English:** Arithmetic shift preserves the sign bit; unsigned shift fills high bits with zeros.

```js
return [-2 >> 1, -2 >>> 1];
```

**Expected JSON:**

```json
[-1,2147483647]
```

**Hinglish:** Signed right shift negative sign extend karta hai -1; unsigned zero-fill se 2147483647 ka positive 32-bit result.

### O057

**Floating rounding formatting**

**English:** Formatting displays rounded text but doesn't change equality of underlying numeric results.

```js
return [0.1 + 0.2 === 0.3, (0.1 + 0.2).toFixed(2)];
```

**Expected JSON:**

```json
[false,"0.30"]
```

**Hinglish:** 0.1+0.2 binary rounded Number 0.3 ke strictly equal nahi. toFixed(2) sirf text '0.30' format karta hai.

### O058

**UTF-16 versus code points**

**English:** The emoji spans two UTF-16 code units but one Unicode code point.

```js
const s = 'A😀';
return [s.length, [...s].length, s.codePointAt(1)];
```

**Expected JSON:**

```json
[3,2,128512]
```

**Hinglish:** 'A' ek UTF-16 unit aur emoji do units; length 3, spread do code points, emoji 128512.

### O059

**Canonical Unicode forms**

**English:** Visually equivalent strings may have different encodings; NFC normalization aligns this example.

```js
const a = 'e\u0301',
  b = '\u00e9';
return [a === b, a.normalize() === b.normalize()];
```

**Expected JSON:**

```json
[false,true]
```

**Hinglish:** Combining e+accent aur precomposed é binary strings different. NFC normalization equivalent canonical form banati hai.

### O060

**Well-formed string repair**

**English:** A lone surrogate is ill-formed and replaced by U+FFFD.

```js
const s = '\ud800x';
return [s.isWellFormed(), s.toWellFormed()];
```

**Expected JSON:**

```json
[false,"�x"]
```

**Hinglish:** Lone high surrogate valid pair mein nahi, isWellFormed false. toWellFormed replacement character plus x deta hai.

### O061

**Global regex state**

**English:** The next search begins at lastIndex; a failed global match resets it.

```js
const r = /a/g;
return [r.test('a'), r.lastIndex, r.test('a'), r.lastIndex];
```

**Expected JSON:**

```json
[true,1,false,0]
```

**Hinglish:** Global regex pehla a match karke lastIndex=1, next search fail aur reset 0.

### O062

**Sticky regex position**

**English:** Sticky matching cannot scan ahead of lastIndex.

```js
const r = /x/y;
r.lastIndex = 1;
const a = r.test('abx');
r.lastIndex = 2;
return [a, r.test('abx')];
```

**Expected JSON:**

```json
[false,true]
```

**Hinglish:** Sticky match exactly index 1 par b ko x se match nahi kar sakta; index 2 par x match true.

### O063

**Regex match indices**

**English:** The d flag exposes start and exclusive end offsets for captures.

```js
const m = /(?<item>tea)/d.exec('iced tea');
return m.indices.groups.item;
```

**Expected JSON:**

```json
[5,8]
```

**Hinglish:** 'iced tea' mein tea index 5 se shuru, exclusive end 8. d flag named group offset directly deta hai.

### O064

**String replacement callback**

**English:** Each matched digit is converted and independently replaced by the callback.

```js
return 'x2 y9'.replace(/\d/g, (d) => String(Number(d) + 1));
```

**Expected JSON:**

```json
"x3 y10"
```

**Hinglish:** Digit 2 ko callback 3 aur 9 ko 10 banata hai; replacements independently, resulting x3 y10.

### O065

**String split limit**

**English:** Limit caps the returned substrings; it does not retain the unprocessed remainder.

```js
return 'a:b:c:d'.split(':', 2);
```

**Expected JSON:**

```json
["a","b"]
```

**Hinglish:** split limit 2 sirf first do pieces a,b deta hai; c:d remainder retained nahi.

### O066

**Intl grapheme clusters**

**English:** Grapheme segmentation retains the combining mark with its base letter.

```js
const sg = new Intl.Segmenter('en', { granularity: 'grapheme' });
return [...sg.segment('e\u0301🙂')].map((p) => p.segment);
```

**Expected JSON:**

```json
["é","🙂"]
```

**Hinglish:** Segmenter e aur combining accent ko ek grapheme, smile emoji ko doosra grapheme rakhta hai.

### O067

**JSON omission and array nulls**

**English:** Object undefined values are omitted; array positions and nonfinite numbers serialize as null.

```js
return [
  JSON.stringify({ a: undefined, b: NaN, c: 5 }),
  JSON.stringify([undefined, NaN, 5]),
];
```

**Expected JSON:**

```json
["{\"b\":null,\"c\":5}","[null,null,5]"]
```

**Hinglish:** Object undefined key a omit, NaN b null. Array mein undefined position null aur NaN bhi null.

### O068

**JSON replacer omit key**

**English:** The replacer returns undefined to omit an object property.

```js
return JSON.stringify({ id: 7, token: 'demo', active: true }, (key, v) =>
  key === 'token' ? undefined : v
);
```

**Expected JSON:**

```json
"{\"id\":7,\"active\":true}"
```

**Hinglish:** Replacer token key par undefined return karta hai, property omit; id aur active preserved.

### O069

**JSON reviver removes field**

**English:** An undefined reviver return removes that property from the reconstructed object.

```js
return JSON.parse('{"x":2,"y":4}', (k, v) => (k === 'x' ? undefined : v));
```

**Expected JSON:**

```json
{"y":4}
```

**Hinglish:** Reviver x par undefined return karne se x delete hota hai; y=4 remain.

### O070

**JSON date conversion**

**English:** Date.toJSON supplies a string; parsing alone doesn't reconstruct a Date instance.

```js
const x = new Date('2027-01-01T00:00:00Z');
return [JSON.stringify(x), typeof JSON.parse(JSON.stringify(x))];
```

**Expected JSON:**

```json
["\"2027-01-01T00:00:00.000Z\"","string"]
```

**Hinglish:** Date.toJSON ISO UTC string deta hai. JSON.parse usko plain string banata hai, automatically Date constructor nahi.

### O071

**UTC calendar rollover**

**English:** The explicit offset shifts the instant into January in UTC; months are zero-based.

```js
const d = new Date('2026-12-31T23:30:00-02:00');
return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()];
```

**Expected JSON:**

```json
[2027,0,1]
```

**Hinglish:** -02:00 offset wala 23:30 UTC mein next day 01:30 hai, so year 2027, month zero-based 0, day 1.

### O072

**Invalid Date detection**

**English:** An invalid date has a NaN time value.

```js
return Number.isNaN(new Date('not-a-date').getTime());
```

**Expected JSON:**

```json
true
```

**Hinglish:** Invalid date ka getTime NaN hota hai, Number.isNaN true.

### O073

**Typed array wrap and clamp**

**English:** Unsigned conversion truncates and wraps; clamped conversion bounds and rounds.

```js
return [
  [...new Uint8Array([260, -1, 2.9])],
  [...new Uint8ClampedArray([260, -1, 2.9])],
];
```

**Expected JSON:**

```json
[[4,255,2],[255,0,3]]
```

**Hinglish:** Uint8 260 ko modulo 256 se 4, -1 ko 255, 2.9 truncate 2. Clamped array boundaries 255,0 aur round 3.

### O074

**DataView endian reading**

**English:** Little-endian reading reverses the byte significance for this two-byte value.

```js
const v = new DataView(new ArrayBuffer(2));
v.setUint16(0, 0x1234, false);
return [v.getUint16(0, false), v.getUint16(0, true)];
```

**Expected JSON:**

```json
[4660,13330]
```

**Hinglish:** Bytes 0x12,0x34 hain. Big endian mein 0x1234=4660; little endian reverse byte significance se 0x3412=13330.

### O075

**Typed array view shares buffer**

**English:** Subarray creates another view over the same backing buffer.

```js
const a = new Uint8Array([4, 5, 6]);
const b = a.subarray(1);
b[0] = 9;
return [...a];
```

**Expected JSON:**

```json
[4,9,6]
```

**Hinglish:** subarray same buffer share karta hai; b[0] original a[1] ko 9 banata hai.

### O076

**Typed array slice copies**

**English:** Slice allocates new storage instead of preserving sharing.

```js
const a = new Uint8Array([4, 5, 6]);
const b = a.slice(1);
b[0] = 9;
return [...a];
```

**Expected JSON:**

```json
[4,5,6]
```

**Hinglish:** slice new copied buffer deta hai, b[0] update a ke [4,5,6] ko affect nahi.

### O077

**ArrayBuffer transfer detaches**

**English:** Transfer moves the buffer's backing memory and detaches the original.

```js
const b = new ArrayBuffer(4);
const c = structuredClone(b, { transfer: [b] });
return [b.byteLength, c.byteLength];
```

**Expected JSON:**

```json
[0,4]
```

**Hinglish:** Transfer source buffer detach karta hai, byteLength 0; destination bytes length 4.

### O078

**Generator receive value**

**English:** First next starts evaluation; the second supplies the suspended yield's result.

```js
function* g() {
  const n = yield 2;
  return n * 3;
}
const it = g();
return [it.next(100), it.next(5)];
```

**Expected JSON:**

```json
[{"value":2,"done":false},{"value":15,"done":true}]
```

**Hinglish:** First next(100) generator start karke yield 2; 100 ignored. Next(5) suspended yield ko 5 deta hai, return 15 done true.

### O079

**Iterator close via break**

**English:** For-of early exit closes a generator, allowing its finally cleanup.

```js
let closed = false;
function* g() {
  try {
    yield 1;
    yield 2;
  } finally {
    closed = true;
  }
}
for (const n of g()) {
  break;
}
return closed;
```

**Expected JSON:**

```json
true
```

**Hinglish:** for-of break generator close invoke karta hai, finally closed=true run kar deta hai.

### O080

**Generator delegation result**

**English:** Yield* yields delegate values and evaluates to its completion value.

```js
function* a() {
  yield 1;
  return 9;
}
function* b() {
  const n = yield* a();
  yield n;
}
return [...b()];
```

**Expected JSON:**

```json
[1,9]
```

**Hinglish:** yield* a se 1 outer yield hota hai; inner return 9 expression result n ban kar outer generator 9 bhi yield karta hai.

### O081

**Iterator laziness**

**English:** Iterator helpers apply mapping on demand as next advances the pipeline.

```js
let visits = 0;
const it = Iterator.from([1, 2, 3]).map((x) => {
  visits++;
  return x * 2;
});
const before = visits,
  v = it.next().value;
return [before, v, visits];
```

**Expected JSON:**

```json
[0,2,1]
```

**Hinglish:** Map helper lazy hai; next se pehle visits=0. Pehla next 1*2=2 aur visits=1.

### O082

**Async iterator sequence**

**English:** Async iteration awaits the produced values in sequence.

```js
async function* g() {
  yield 2;
  yield Promise.resolve(3);
}
const out = [];
for await (const n of g()) out.push(n);
return out;
```

**Expected JSON:**

```json
[2,3]
```

**Hinglish:** Async generator 2 aur resolved 3 yield karta hai, for-await dono awaited values sequence mein collect karta hai.

### O083

**Promise executor scheduling**

**English:** The executor runs synchronously and then handlers are jobs queued after the current body.

```js
const a = [];
const p = new Promise((r) => {
  a.push('executor');
  r(7);
});
p.then((n) => a.push(n));
a.push('sync');
await p;
return a;
```

**Expected JSON:**

```json
["executor","sync",7]
```

**Hinglish:** Executor sync push hota hai, phir sync; then reaction stack ke baad 7 push karti hai.

### O084

**Promise continuation return**

**English:** A callback return determines the next promise's fulfillment value.

```js
return await Promise.resolve(3)
  .then((n) => n + 4)
  .then((n) => n * 2);
```

**Expected JSON:**

```json
14
```

**Hinglish:** Resolved 3 pehla then 7 produce, next double 14. Return value downstream promise fulfillment banta hai.

### O085

**Recovering from rejected promise**

**English:** The catch returns a fulfillment value, so the following then runs.

```js
return await Promise.reject('missing')
  .catch((x) => x.length)
  .then((n) => n + 1);
```

**Expected JSON:**

```json
8
```

**Hinglish:** Reject 'missing' catch mein string length 7 ban jata hai, subsequent then +1 se 8.

### O086

**Finally preserving result**

**English:** Normal finally completion preserves the original fulfillment value.

```js
return await Promise.resolve(4).finally(() => 99);
```

**Expected JSON:**

```json
4
```

**Hinglish:** Finally callback 99 return karta hai but normal cleanup original fulfillment 4 preserve karta hai.

### O087

**Finally changing failure**

**English:** A thrown cleanup error rejects the downstream promise.

```js
return await Promise.resolve(4)
  .finally(() => {
    throw Error('cleanup');
  })
  .catch((e) => e.message);
```

**Expected JSON:**

```json
"cleanup"
```

**Hinglish:** Finally throw cleanup downstream rejection bana deta hai; catch message 'cleanup' return karta hai.

### O088

**All result input order**

**English:** All preserves input order even when one promise finishes later.

```js
const a = new Promise((r) => setTimeout(() => r('slow'), 10));
return await Promise.all([a, Promise.resolve('fast'), 7]);
```

**Expected JSON:**

```json
["slow","fast",7]
```

**Hinglish:** Slow promise baad mein complete ho, result input positions mein slow,fast,7 hi aate hain.

### O089

**AllSettled records**

**English:** Each settled result describes its individual outcome.

```js
return await Promise.allSettled([Promise.resolve(2), Promise.reject('bad')]);
```

**Expected JSON:**

```json
[{"status":"fulfilled","value":2},{"status":"rejected","reason":"bad"}]
```

**Hinglish:** allSettled failure ko reject nahi karta; fulfilled value 2 aur rejected reason bad records deta hai.

### O090

**Any tolerates early rejection**

**English:** Rejection does not decide Promise.any if another input fulfills.

```js
return await Promise.any([Promise.reject('no'), Promise.resolve('yes')]);
```

**Expected JSON:**

```json
"yes"
```

**Hinglish:** Any pehli rejection no ignore karta hai, kyunki yes fulfill hota hai. Result yes.

### O091

**Any empty aggregate**

**English:** An empty collection has no fulfillment and rejects with an empty AggregateError.

```js
return await Promise.any([]).catch((e) => [
  e instanceof AggregateError,
  e.errors.length,
]);
```

**Expected JSON:**

```json
[true,0]
```

**Hinglish:** Empty any mein koi fulfill nahi kar sakta; AggregateError reject hota hai jiske errors empty.

### O092

**Race's empty pending status**

**English:** Without inputs, no settlement can win.

```js
const race = Promise.race([]);
let settled = false;
race.then(
  () => (settled = true),
  () => (settled = true)
);
await Promise.resolve();
return settled;
```

**Expected JSON:**

```json
false
```

**Hinglish:** Empty race mein settle karne wala input nahi, microtask checkpoint ke baad settled flag false.

### O093

**External resolver once only**

**English:** Only the first settlement attempt fixes the outcome.

```js
const { promise, resolve, reject } = Promise.withResolvers();
resolve(4);
reject('later');
resolve(5);
return await promise;
```

**Expected JSON:**

```json
4
```

**Hinglish:** Resolver pehli resolve(4) se fixed; later reject aur resolve attempts ignored, output 4.

### O094

**Async returning promise identity**

**English:** Async functions return their own promise adopting the result.

```js
const p = Promise.resolve(3);
async function f() {
  return p;
}
const q = f();
return [q === p, await q];
```

**Expected JSON:**

```json
[false,3]
```

**Hinglish:** Async function apna promise q create karti hai, p ki settlement adopt karti hai, q===p false while await=3.

### O095

**Await in try catches rejection**

**English:** Await converts rejection into a throw inside the surrounding try block.

```js
async function f() {
  try {
    return await Promise.reject('fail');
  } catch (e) {
    return 'caught ' + e;
  }
}
return await f();
```

**Expected JSON:**

```json
"caught fail"
```

**Hinglish:** return await rejection ko local try ke andar throw jaisa karta hai; catch 'caught fail' return.

### O096

**No await bypasses local catch**

**English:** Returning the rejected promise adopts its eventual state after the local try body has returned.

```js
async function f() {
  try {
    return Promise.reject('fail');
  } catch (e) {
    return 'caught';
  }
}
return await f().catch((x) => x);
```

**Expected JSON:**

```json
"fail"
```

**Hinglish:** Direct return rejected promise local try se exit ke baad adoption karta hai; local catch nahi, outer catch 'fail'.

### O097

**Microtask queued during reaction**

**English:** A new microtask joins the tail after already queued jobs.

```js
const a = [];
Promise.resolve().then(() => {
  a.push('first');
  queueMicrotask(() => a.push('nested'));
});
queueMicrotask(() => a.push('second'));
await new Promise((r) => setTimeout(r, 0));
return a;
```

**Expected JSON:**

```json
["first","second","nested"]
```

**Hinglish:** First reaction pehle nested microtask queue karti hai, lekin second already queued hai; order first,second,nested.

### O098

**Timer versus microtask**

**English:** Current synchronous work finishes, then pending microtasks run before later timers.

```js
const a = [];
setTimeout(() => a.push('timer'), 0);
queueMicrotask(() => a.push('micro'));
a.push('sync');
await new Promise((r) => setTimeout(r, 10));
return a;
```

**Expected JSON:**

```json
["sync","micro","timer"]
```

**Hinglish:** Synchronous push pehle, microtask checkpoint next aur timer task last: sync,micro,timer.

### O099

**Abort reason state**

**English:** Aborting fixes the signal's reason and dispatches the abort event once.

```js
const c = new AbortController();
let hits = 0;
c.signal.addEventListener('abort', () => hits++);
c.abort('done');
c.abort('again');
return [c.signal.aborted, c.signal.reason, hits];
```

**Expected JSON:**

```json
[true,"done",1]
```

**Hinglish:** abort first reason done set karke event ek baar fire; subsequent abort('again') ignored.

### O100

**URL relative resolution**

**English:** The relative reference resolves against the base URL's path.

```js
return new URL('../x', 'https://example.com/a/b/').href;
```

**Expected JSON:**

```json
"https://example.com/a/x"
```

**Hinglish:** Base /a/b/ se ../ parent /a/ tak, x append; resulting absolute https://example.com/a/x.

### O101

**Repeated query values**

**English:** Get selects the first value; getAll returns every occurrence.

```js
const p = new URLSearchParams('tag=js&tag=web');
p.append('tag', 'api');
return [p.get('tag'), p.getAll('tag')];
```

**Expected JSON:**

```json
["js",["js","web","api"]]
```

**Hinglish:** URLSearchParams get pehla js deta hai; append api ke baad getAll original js,web aur api return karta hai.

### O102

**URLSearchParams space encoding**

**English:** Form-style serialization writes spaces as plus and encodes literal plus signs.

```js
const p = new URLSearchParams();
p.set('q', 'a b+c');
return p.toString();
```

**Expected JSON:**

```json
"q=a+b%2Bc"
```

**Hinglish:** Form encoding space ko + aur literal plus ko %2B banata hai; q=a+b%2Bc.

### O103

**Response status handling**

**English:** Response status is independent of successfully reading its body.

```js
const r = new Response('missing', { status: 404 });
return [r.ok, r.status, await r.text()];
```

**Expected JSON:**

```json
[false,404,"missing"]
```

**Hinglish:** 404 status se ok false, but Response body read valid hai. Text missing milta hai.

### O104

**Response body consumed**

**English:** The stream is consumed after the first read; a second direct read fails.

```js
const r = new Response('ok');
const a = await r.text();
let second;
try {
  await r.text();
  second = false;
} catch {
  second = true;
}
return [a, r.bodyUsed, second];
```

**Expected JSON:**

```json
["ok",true,true]
```

**Hinglish:** First text body consume karti hai, bodyUsed true. Second text read rejects, catch second=true.

### O105

**TextDecoder split UTF-8**

**English:** Streaming decode buffers an incomplete multibyte sequence until the remaining bytes arrive.

```js
const bytes = new TextEncoder().encode('é');
const d = new TextDecoder();
const a = d.decode(bytes.slice(0, 1), { stream: true });
const b = d.decode(bytes.slice(1));
return [a, b];
```

**Expected JSON:**

```json
["","é"]
```

**Hinglish:** Pehla byte incomplete UTF-8 sequence hai, streaming decode empty string deta hai; next byte complete é banata hai.

### O106

**Error cause chain**

**English:** Cause retains the original error while the outer error adds context.

```js
const root = new Error('disk');
const err = new Error('save failed', { cause: root });
return [err.message, err.cause.message];
```

**Expected JSON:**

```json
["save failed","disk"]
```

**Hinglish:** Outer error message save failed aur cause inner disk error retain karta hai. Context aur source failure dono available.

### O107

**Optional catch binding**

**English:** A catch binding isn't required when the error value is not used; finally still runs.

```js
let done = false;
try {
  throw 7;
} catch {
  done = true;
} finally {
  done = done && true;
}
return done;
```

**Expected JSON:**

```json
true
```

**Hinglish:** catch error binding optional hai; thrown 7 discard, done true; finally true maintain karta hai.

### O108

**Try return overridden by finally**

**English:** An abrupt completion of finally overrides the earlier return, often an unintended bug.

```js
function f() {
  try {
    return 1;
  } finally {
    return 2;
  }
}
return f();
```

**Expected JSON:**

```json
2
```

**Hinglish:** Finally ka explicit return 2 earlier try return 1 override karta hai, result 2.

### O109

**Reflect.set readonly failure**

**English:** Reflect.set reports inability to write without strict-assignment syntax throwing here.

```js
const o = {};
Object.defineProperty(o, 'x', { value: 1, writable: false });
return [Reflect.set(o, 'x', 9), o.x];
```

**Expected JSON:**

```json
[false,1]
```

**Hinglish:** Readonly x assign Reflect.set false return karta hai; value 1 unchanged without assignment syntax throw.

### O110

**Proxy receiver preservation**

**English:** Reflect.get forwards the proxy receiver to the getter, whose this.x accesses the trap.

```js
const target = {
  x: 2,
  get total() {
    return this.x * 3;
  },
};
const p = new Proxy(target, {
  get(t, k, r) {
    if (k === 'x') return 5;
    return Reflect.get(t, k, r);
  },
});
return [p.total, target.total];
```

**Expected JSON:**

```json
[15,6]
```

**Hinglish:** Reflect.get getter ka receiver proxy rakhta hai, this.x trap 5 deta hai; proxy total 15, target 6.

### O111

**Revocable proxy state**

**English:** After revocation, the proxy no longer delegates operations and access throws.

```js
const { proxy, revoke } = Proxy.revocable({ x: 1 }, {});
const a = proxy.x;
revoke();
let b;
try {
  proxy.x;
  b = false;
} catch {
  b = true;
}
return [a, b];
```

**Expected JSON:**

```json
[1,true]
```

**Hinglish:** Revocation se pehle proxy.x 1; revoke ke baad lookup TypeError, caught flag true.

### O112

**Symbol registry identity**

**English:** Ordinary Symbol calls create fresh identities; Symbol.for reuses registry entries.

```js
return [
  Symbol('x') === Symbol('x'),
  Symbol.for('x') === Symbol.for('x'),
  Symbol.keyFor(Symbol.for('x')),
];
```

**Expected JSON:**

```json
[false,true,"x"]
```

**Hinglish:** Symbol('x') calls different identities; Symbol.for registry same symbol; keyFor se x.

### O113

**Symbol.iterator custom object**

**English:** Spread invokes the iterable's iterator protocol.

```js
const x = {
  *[Symbol.iterator]() {
    yield 4;
    yield 9;
  },
};
return [...x];
```

**Expected JSON:**

```json
[4,9]
```

**Hinglish:** Spread custom Symbol.iterator generator se 4,9 consume karta hai, ordinary object properties iterate nahi.

### O114

**Symbol.hasInstance custom semantics**

**English:** A custom hasInstance method controls the instanceof result.

```js
class Even {
  static [Symbol.hasInstance](x) {
    return typeof x === 'number' && x % 2 === 0;
  }
}
return [4 instanceof Even, 3 instanceof Even];
```

**Expected JSON:**

```json
[true,false]
```

**Hinglish:** Custom hasInstance even numbers accept karta hai. 4 true aur 3 false, actual constructed instance hona required nahi.

### O115

**WeakMap object identity**

**English:** Different empty objects are different WeakMap keys.

```js
const a = {},
  b = {};
const m = new WeakMap([[a, 6]]);
return [m.has(a), m.has(b), m.get(a)];
```

**Expected JSON:**

```json
[true,false,6]
```

**Hinglish:** WeakMap key a identity se found, structurally equal-looking b different object; get(a)=6.

### O116

**Destructuring swap**

**English:** The right-side array is evaluated before destructuring assignments.

```js
let a = 2,
  b = 5;
[a, b] = [b, a];
return [a, b];
```

**Expected JSON:**

```json
[5,2]
```

**Hinglish:** Right array [5,2] pehle evaluate hota hai, then assignments simultaneous-style swap karte hain.

### O117

**Computed property with missing key**

**English:** Computed keys use evaluated values; missing binding gets a default.

```js
const key = 'score';
const o = { [key]: 8 };
const { missing = 1, ...rest } = o;
return [missing, rest.score];
```

**Expected JSON:**

```json
[1,8]
```

**Hinglish:** Computed key score value 8 store karta hai. Missing default 1; rest mein score 8 retained.

### O118

**NaN sorting comparator pitfall**

**English:** One invalid numeric conversion produces NaN; handle invalid values explicitly before numeric sort.

```js
const vals = ['3', 'x', '2'];
return vals.map(Number).map(Number.isNaN);
```

**Expected JSON:**

```json
[false,true,false]
```

**Hinglish:** 'x' Number conversion NaN hai; sort comparator se pehle detect karo. NaN flags false,true,false.

### O119

**Delete object versus prototype**

**English:** Deleting the own property reveals the inherited value.

```js
const o = Object.create({ x: 4 });
o.x = 7;
delete o.x;
return [o.x, Object.hasOwn(o, 'x')];
```

**Expected JSON:**

```json
[4,false]
```

**Hinglish:** Own x=7 delete karne par prototype x=4 visible ho jata hai; own property false.

### O120

**Freeze failure in strict code**

**English:** Strict code throws on writing the nonwritable frozen property.

```js
const o = Object.freeze({ x: 1 });
let threw = false;
try {
  (function () {
    'use strict';
    o.x = 2;
  })();
} catch {
  threw = true;
}
return [o.x, threw];
```

**Expected JSON:**

```json
[1,true]
```

**Hinglish:** Frozen x strict assignment throw karta hai; x=1 intact aur threw=true.

### O121

**Map callback parseInt radix trap**

**English:** A mapping index used as radix changes parseInt behavior; explicitly choose decimal.

```js
return ['10', '10', '10'].map((x, i) => {
  const n = parseInt(x, i);
  return Number.isNaN(n) ? 'NaN' : n;
});
```

**Expected JSON:**

```json
[10,"NaN",2]
```

**Hinglish:** map index as radix 0,1,2 pass hota hai; '10' decimal 10, invalid base 1 NaN, binary 2.

### O122

**Function declaration duplicate in body**

**English:** Same-scope function declarations at function-body level can resolve to the later declaration.

```js
function scope() {
  function f() {
    return 1;
  }
  function f() {
    return 2;
  }
  return f();
}
return scope();
```

**Expected JSON:**

```json
2
```

**Hinglish:** Same function body mein second declaration f return 2 effective binding hai, scope()=2.

### O123

**TDZ under typeof**

**English:** Typeof does not bypass a lexical binding's uninitialized state.

```js
let out;
try {
  {
    out = typeof n;
    let n = 1;
  }
} catch (e) {
  out = e.name;
}
return out;
```

**Expected JSON:**

```json
"ReferenceError"
```

**Hinglish:** n lexical binding TDZ mein hai, typeof bhi ReferenceError, caught error name wahi.

### O124

**JSON circular throw**

**English:** Ordinary JSON serialization cannot represent a cycle and throws.

```js
const obj = {};
obj.self = obj;
let n;
try {
  JSON.stringify(obj);
} catch (e) {
  n = e.name;
}
return n;
```

**Expected JSON:**

```json
"TypeError"
```

**Hinglish:** obj.self cycle JSON tree mein represent nahi ho sakti; stringify TypeError throw.

### O125

**Number.isInteger precision caveat**

**English:** The first literal rounds to the representable integer 5; the second exceeds the safe range.

```js
return [
  Number.isInteger(5.0000000000000001),
  Number.isSafeInteger(9007199254740992),
];
```

**Expected JSON:**

```json
[true,false]
```

**Hinglish:** 5.0000000000000001 literal Number 5 tak round hota hai, integer true. 9007199254740992 safe integer range se bahar.

### O126

**Inherited getter with explicit receiver**

**English:** Ordinary access uses obj as the getter receiver, while Reflect.get uses the explicitly supplied receiver.

```js
const proto = {
  get name() {
    return this.firstName;
  },
};
const obj = Object.create(proto);
obj.firstName = 'Ali';
const receiver = { firstName: 'Sara' };
return [obj.name, Reflect.get(obj, 'name', receiver)];
```

**Expected JSON:**

```json
["Ali","Sara"]
```

**Hinglish:** Normal obj.name access mein getter ka this obj hota hai, isliye Ali milta hai. Reflect.get mein receiver alag pass karne se this receiver ban jata hai, isliye Sara milta hai.

## Answers · 23. Coding exercises and sample solutions

[↑ Index](#question-index)

### C001

**Implement Debounce Utility**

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

[Full code & tests](readmes/coding/part-01/README.md#c001)

**Hinglish:** Har call purana timer cancel karti hai. Latest args aur this save karke delay ke baad fn call karo, jaise search typing rukne par.

### C002

**Two Sum (Indices)**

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

[Full code & tests](readmes/coding/part-01/README.md#c002)

**Hinglish:** Har number ke liye target-current Map mein dhoondho. Pehle mila index aur current index answer hain, same element reuse nahi.

### C003

**Implement Throttle Utility**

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

[Full code & tests](readmes/coding/part-01/README.md#c003)

**Hinglish:** Pehli call immediately chalao, flag laga do. Timer khatam hone tak calls ignore karo; ye leading-only throttle hai.

### C004

**Maximum Subarray (Kadane's)**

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

[Full code & tests](readmes/coding/part-01/README.md#c004)

**Hinglish:** Har index par decide karo naya subarray shuru ya existing continue. Sabse bada running sum answer hai, negative-only input bhi handle.

### C005

**Flatten Deeply Nested Array**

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

[Full code & tests](readmes/coding/part-01/README.md#c005)

**Hinglish:** Array item nested ho toh depth decrement karke recursively flatten karo; depth zero par remaining nesting preserve.

### C006

**Valid Parentheses**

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

[Full code & tests](readmes/coding/part-01/README.md#c006)

**Hinglish:** Opening brackets stack mein push; closing bracket top se match hona chahiye. Aakhir mein stack empty ho toh balanced.

### C007

**Implement Promise.all Practice implementation of**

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

[Full code & tests](readmes/coding/part-01/README.md#c007)

**Hinglish:** Completion order alag ho sakti hai; index ke hisab se result rakho. Sab resolve par array return, ek reject par overall reject.

### C008

**Best Time to Buy and Sell Stock**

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

[Full code & tests](readmes/coding/part-01/README.md#c008)

**Hinglish:** Har din minimum buying price update karo aur current-min ka maximum track karo. Loss hi mile toh profit zero.

### C009

**Implement Deep Clone Object**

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

[Full code & tests](readmes/coding/part-01/README.md#c009)

**Hinglish:** Nested objects recurse se copy karo; WeakMap pehle se cloned reference reuse karti hai, cycle infinite recursion nahi banegi.

### C010

**Contains Duplicate Element**

**English:** Compare unique Set size with original length.

**Sample solution**

```js
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}

module.exports = { containsDuplicate };
```

[Full code & tests](readmes/coding/part-01/README.md#c010)

**Hinglish:** Set duplicates hata deta hai. Agar size length se kam hai toh repeated element mila.

### C011

**Implement Infinite/Fixed Currying**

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

[Full code & tests](readmes/coding/part-01/README.md#c011)

**Hinglish:** Har partial call arguments jodti hai. Jab fn.length jitne args ho jayein toh original function invoke karo.

### C012

**Product of Array Except Self**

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

[Full code & tests](readmes/coding/part-01/README.md#c012)

**Hinglish:** Har index par left ka product store aur right se suffix multiply. Zero values ke liye bhi division ki zarurat nahi.

### C013

**Implement Function Memoization**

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

[Full code & tests](readmes/coding/part-01/README.md#c013)

**Hinglish:** Arguments ka JSON key banao, pehle computed result reuse karo. Nonserializable args aur differing receivers ke limitations samjho.

### C014

**Move Zeroes to End In-Place**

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

[Full code & tests](readmes/coding/part-01/README.md#c014)

**Hinglish:** Write pointer se nonzero values aage copy karo, baaki positions zero. Original array mutate hota hai.

### C015

**Implement Once Wrapper**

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

[Full code & tests](readmes/coding/part-01/README.md#c015)

**Hinglish:** Closure flag first call mark karta hai aur result cache hota hai. Baad ke calls original function dobara execute nahi karte.

### C016

**Longest Substring Without Repeating Characters**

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

[Full code & tests](readmes/coding/part-01/README.md#c016)

**Hinglish:** Duplicate character mile toh left pointer last occurrence ke aage. Har valid window ki length ka maximum track karo.

### C017

**Implement Pub/Sub EventEmitter**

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

[Full code & tests](readmes/coding/part-01/README.md#c017)

**Hinglish:** Event ke hisab se callback Set rakho; emit snapshot call karta hai. once callback apne aap remove hota hai.

### C018

**Container With Most Water**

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

[Full code & tests](readmes/coding/part-01/README.md#c018)

**Hinglish:** Left-right height ka minimum times width area hai. Chhoti height wala pointer move karke maximum search karo.

### C019

**Implement LRU Cache (O(1))**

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

[Full code & tests](readmes/coding/part-01/README.md#c019)

**Hinglish:** get/put existing key delete-reinsert karke recent banata hai; capacity cross ho toh first Map key evict.

### C020

**Trapping Rain Water**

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

[Full code & tests](readmes/coding/part-01/README.md#c020)

**Hinglish:** Left/right boundary max track karo; chhoti side par max-height difference water hai, pointer aage badhao.

### C021

**Implement GroupBy Utility**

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

[Full code & tests](readmes/coding/part-01/README.md#c021)

**Hinglish:** Property ya callback se group key nikalo, corresponding array mein item push. Null prototype special keys safely store karta hai.

### C022

**Merge Overlapping Intervals**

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

[Full code & tests](readmes/coding/part-01/README.md#c022)

**Hinglish:** Start time sort karo. Current start last end tak hai toh end maximum se extend, nahi toh naya interval.

### C023

**Chunk Array Into Sizes**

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

[Full code & tests](readmes/coding/part-01/README.md#c023)

**Hinglish:** Index size-size badhao aur slice lo. Last chunk chhota ho sakta hai, nonpositive size par empty output.

### C024

**Three Sum Unique Triplets**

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

[Full code & tests](readmes/coding/part-01/README.md#c024)

**Hinglish:** Ek number fix, left/right se zero sum search. Sorted duplicate values skip karo taaki unique triplets milen.

### C025

**Implement Left-to-Right Pipe**

**English:** Reduce through supplied functions from left to right.

**Sample solution**

```js
function pipe(...fns) {
  return (val) => fns.reduce((acc, fn) => fn(acc), val);
}

module.exports = { pipe };
```

[Full code & tests](readmes/coding/part-01/README.md#c025)

**Hinglish:** Input first function ko, output second ko. reduce accumulator chain se next transform milta hai.

### C026

**Climbing Stairs Ways**

**English:** Compute the number of ways using the previous one-step and two-step totals.

[Full code & tests](readmes/coding/part-01/README.md#c026)

**Hinglish:** n tak last move 1 ya 2 step ho sakta hai, so previous two counts add karo. Rolling variables enough.

### C027

**Implement Right-to-Left Compose**

**English:** Evaluate the function sequence with reduceRight to compose right-to-left.

**Sample solution**

```js
function compose(...fns) {
  return (val) => fns.reduceRight((acc, fn) => fn(acc), val);
}

module.exports = { compose };
```

[Full code & tests](readmes/coding/part-01/README.md#c027)

**Hinglish:** Last function input pe apply, phir uska output left wale function ko; isi order mein compose execute hota hai.

### C028

**Coin Change (Minimum Coins)**

**English:** Initialize dp[0]=0, minimize each reachable amount using one extra coin, and return -1 if unreachable.

[Full code & tests](readmes/coding/part-01/README.md#c028)

**Hinglish:** Har amount ke liye dp[amount-coin]+1 compare karo. Infinity remain kare toh exact amount possible nahi.

### C029

**Deep Equal Comparison**

**English:** Compare types, own keys and recursively paired values; track object pairs for cycles and alias relationships.

[Full code & tests](readmes/coding/part-01/README.md#c029)

**Hinglish:** Nested objects ki keys/values compare; WeakMaps repeated pair aur cycle match karte hain. Array holes/length aur Date timestamp alag check.

### C030

**House Robber Maximum Loot**

**English:** Maintain maximum loot with and without the previous house; never pick adjacent houses.

[Full code & tests](readmes/coding/part-01/README.md#c030)

**Hinglish:** Har house par skip ka total vs current+two-back ka total maximum lo. Adjacent house select nahi hoga.

### C031

**Flatten Object to Dot Keys**

**English:** Traverse nested plain records, joining parent and child key with dots; keep leaves as values.

[Full code & tests](readmes/coding/part-01/README.md#c031)

**Hinglish:** Object andar object ho toh dot path extend karte jao. Primitive ya array leaf ko path key par store karo.

### C032

**Search in Rotated Sorted Array**

**English:** Use modified binary search: one half remains sorted, so decide whether target lies in that half.

[Full code & tests](readmes/coding/part-01/README.md#c032)

**Hinglish:** Rotated array mein at least ek half sorted hai; target range check se wrong half discard, result index ya -1.

### C033

**Find Minimum in Rotated Sorted Array**

**English:** Compare midpoint with right endpoint to locate the rotation minimum.

[Full code & tests](readmes/coding/part-01/README.md#c033)

**Hinglish:** Mid value right se bada toh minimum right half mein; otherwise mid include left half. Final index minimum.

### C034

**Daily Temperatures Wait Days**

**English:** Keep unresolved day indices in a decreasing stack; a warmer day resolves prior indices.

[Full code & tests](readmes/coding/part-01/README.md#c034)

**Hinglish:** Temperature higher aaye toh stack ke cooler days pop aur current-day difference answer mein store. Unresolved days zero.

### C035

**Implement Pick Object Utility**

**English:** Copy only requested own keys into a new object.

[Full code & tests](readmes/coding/part-01/README.md#c035)

**Hinglish:** Keys list iterate karke hasOwn true wali property copy karo. Missing/inherited keys skip.

### C036

**Group Anagrams Together**

**English:** Sort letters of each word to form a canonical signature, then group by signature.

[Full code & tests](readmes/coding/part-01/README.md#c036)

**Hinglish:** Anagram ke letters sort hone par same key milti hai; Map mein same key ke words collect karo.

### C037

**Implement Omit Object Utility**

**English:** Make a Set of omitted keys and copy all remaining own enumerable entries.

[Full code & tests](readmes/coding/part-01/README.md#c037)

**Hinglish:** Remove list Set mein rakho, Object.entries se usme nahi aane wali properties new object mein copy.

### C038

**Top K Frequent Elements**

**English:** Count each number, sort frequency entries descending, and take the first k keys.

[Full code & tests](readmes/coding/part-01/README.md#c038)

**Hinglish:** Map frequencies count karke highest counts sort karo. First k numbers answer, equal frequency ka tie order contract par.

### C039

**Array Intersection (Unique)**

**English:** Build membership Set for second array, then emit each common first-array item once.

[Full code & tests](readmes/coding/part-01/README.md#c039)

**Hinglish:** Second array Set se membership check karo. Seen Set duplicate common values skip karta hai, first-array order preserve.

### C040

**Subarray Sum Equals K Count**

**English:** Accumulate prefix sums; each previously seen sum-k contributes a target-sum subarray.

[Full code & tests](readmes/coding/part-01/README.md#c040)

**Hinglish:** Current prefix minus k agar pehle mila tha toh uske baad ka subarray sum k hai. Map count se sab matches add.

### C041

**Array Difference**

**English:** Filter the first array against a membership Set of the second.

**Sample solution**

```js
function difference(a, b) {
  const setB = new Set(b);
  return a.filter((x) => !setB.has(x));
}

module.exports = { difference };
```

[Full code & tests](readmes/coding/part-01/README.md#c041)

**Hinglish:** B ka Set banao aur A mein jo B mein nahi unhe retain karo; A ke remaining duplicates preserve.

### C042

**Longest Common Prefix**

**English:** Shrink the initial word's prefix until every subsequent word starts with it.

[Full code & tests](readmes/coding/part-01/README.md#c042)

**Hinglish:** First string prefix maan kar next words test karo; mismatch par last character hatao until common.

### C043

**Unique Array Elements By Key**

**English:** Derive a deduplication key for each value; retain the first occurrence of each key.

[Full code & tests](readmes/coding/part-01/README.md#c043)

**Hinglish:** Callback/property se unique key banao. Seen Set mein absent key ki first item output mein push.

### C044

**Find Missing Number in 0..N**

**English:** Compute sum of integers 0 through n, subtract every input, and return the difference.

[Full code & tests](readmes/coding/part-01/README.md#c044)

**Hinglish:** Expected n*(n+1)/2 se array ka actual sum subtract karne par missing number milta hai.

### C045

**Practice implementation of Array Map Function**

**English:** Snapshot initial length and map only present indices into a fresh sparse array.

[Full code & tests](readmes/coding/part-01/README.md#c045)

**Hinglish:** arr length pehle save karo, holes skip aur corresponding output indices preserve. Callback result same position par.

### C046

**Find Single Unique Element (XOR)**

**English:** XOR all integers; equal pairs cancel and remaining value survives.

**Sample solution**

```js
function singleNumber(nums) {
  return nums.reduce((a, b) => a ^ b, 0);
}

module.exports = { singleNumber };
```

[Full code & tests](readmes/coding/part-01/README.md#c046)

**Hinglish:** a XOR a =0 aur a XOR 0=a, isliye pair values cancel hoke unique 32-bit number bachta hai.

### C047

**Practice implementation of Array Filter Function**

**English:** Visit present indices, capture original value before callback, and append accepted items.

[Full code & tests](readmes/coding/part-01/README.md#c047)

**Hinglish:** Array hole skip, value callback se pehle save. Predicate true ho toh wahi captured value result mein push.

### C048

**Majority Element (> n/2 Times)**

**English:** Use Boyer-Moore cancellation to retain a majority candidate under the guaranteed-majority contract.

[Full code & tests](readmes/coding/part-01/README.md#c048)

**Hinglish:** Different value par count decrement, zero count par naya candidate. Guaranteed majority cancellation ke baad candidate hi bachta hai.

### C049

**Practice implementation of Array Reduce Function**

**English:** Use explicit initial accumulator or first present element, then invoke callback over remaining present indices.

[Full code & tests](readmes/coding/part-01/README.md#c049)

**Hinglish:** Initial argument ho toh use lo; nahi toh first existing slot. Empty without initial error; holes skip karke accumulator update.

### C050

**Remove Duplicates From Sorted Array Length**

**English:** Keep a write pointer for distinct values in sorted array and return the new logical length.

[Full code & tests](readmes/coding/part-01/README.md#c050)

**Hinglish:** Sorted adjacent duplicates skip karo; unique value write index par overwrite aur final write count return.

### C051

**Two Sum II (1-Indexed Sorted Array)**

**English:** Use two pointers on sorted input, adjusting based on sum; convert zero-based indices to one-based.

[Full code & tests](readmes/coding/part-01/README.md#c051)

**Hinglish:** Sum chhota toh left badhao, bada toh right ghatao. Match par indices mein 1 add karke return.

### C052

**Build URL Query String**

**English:** Filter nullish values and URL-encode each key/value pair before joining with separators.

[Full code & tests](readmes/coding/part-01/README.md#c052)

**Hinglish:** Null/undefined ignore, key aur value encodeURIComponent se encode karke name=value format mein & se join.

### C053

**Squares of a Sorted Array**

**English:** Compare absolute values at both ends and fill largest squared values from the end.

[Full code & tests](readmes/coding/part-01/README.md#c053)

**Hinglish:** Negative side ka square bada ho sakta hai. Dono absolute compare, bigger square last unused position mein.

### C054

**Convert camelCase to snake_case**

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

[Full code & tests](readmes/coding/part-01/README.md#c054)

**Hinglish:** Camel case transition par underscore insert aur text lowercase karo; acronym edge cases simplified contract hain.

### C055

**Evaluate Reverse Polish Notation**

**English:** Push operands; for operators pop right then left, perform arithmetic, truncating integer division.

[Full code & tests](readmes/coding/part-01/README.md#c055)

**Hinglish:** Numbers stack mein push. Operator mile toh b phir a pop, a op b push. Division zero ki taraf truncate.

### C056

**Convert snake_case to camelCase**

**English:** Replace underscore followed by a lowercase letter/digit with its uppercase form.

**Sample solution**

```js
function toCamelCase(str) {
  return String(str).replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
}

module.exports = { toCamelCase };
```

[Full code & tests](readmes/coding/part-01/README.md#c056)

**Hinglish:** Regex underscore-next character match karta hai; underscore remove aur character uppercase, snake_case -> snakeCase.

### C057

**Jump Game Reachability**

**English:** Maintain farthest reachable index; fail if a position exceeds it.

[Full code & tests](readmes/coding/part-01/README.md#c057)

**Hinglish:** Har reachable i se i+nums[i] max update karo. i reach se aage hua toh gap cross nahi kar sakte.

### C058

**Compact Array (Strip Falsy)**

**English:** Use Boolean truthiness as the filter predicate.

**Sample solution**

```js
function compact(arr) {
  return arr.filter(Boolean);
}

module.exports = { compact };
```

[Full code & tests](readmes/coding/part-01/README.md#c058)

**Hinglish:** Boolean false wale 0, false, null, undefined, NaN aur empty string remove; baaki values preserve.

### C059

**Spiral Matrix Traversal**

**English:** Traverse matrix boundaries clockwise and shrink top/right/bottom/left until they cross.

[Full code & tests](readmes/coding/part-01/README.md#c059)

**Hinglish:** Top row, right column, bottom reverse, left reverse visit karo; boundaries update se duplicate traversal avoid.

### C060

**Implement Array Zip**

**English:** Pair aligned positions until the longer input ends, filling missing/nullish entries with null.

[Full code & tests](readmes/coding/part-01/README.md#c060)

**Hinglish:** Dono arrays max length tak index-wise pair; missing ya undefined/null ke liye null placeholder.

### C061

**Rotate Square Matrix 90° Clockwise**

**English:** Transpose square matrix across diagonal, then reverse each row for clockwise rotation.

[Full code & tests](readmes/coding/part-01/README.md#c061)

**Hinglish:** m[i][j] aur m[j][i] swap transpose; har row reverse se 90-degree clockwise rotation in-place.

### C062

**Partition Array by Predicate**

**English:** Evaluate each element once and append to pass or fail array in order.

[Full code & tests](readmes/coding/part-01/README.md#c062)

**Hinglish:** Har element ka predicate check karo; true ho toh first bucket mein, false toh second. Dono mein original relative order same rahega.

### C063

**Set Matrix Zeroes In-Place**

**English:** Collect zero rows/columns before editing; then zero cells whose row or column is marked.

[Full code & tests](readmes/coding/part-01/README.md#c063)

**Hinglish:** Pehle original zeros ki rows/cols Set mein store. Second pass marked row/col zero karo; new zeros propagation issue avoid.

### C064

**Clamp Number Within Bounds**

**English:** Clamp from below with max and above with min.

**Sample solution**

```js
function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

module.exports = { clamp };
```

[Full code & tests](readmes/coding/part-01/README.md#c064)

**Hinglish:** Math.max(n,min) lower bound ensure, Math.min(...,max) upper bound cap karta hai.

### C065

**Count Number of Islands (Grid DFS)**

**English:** Scan the grid; each unseen land cell starts DFS that marks its connected four-neighbor island.

[Full code & tests](readmes/coding/part-01/README.md#c065)

**Hinglish:** Grid copy par '1' mile toh count++, DFS four directions se connected land '0' mark. Ek island ek count.

### C066

**Count Occurrences (countBy)**

**English:** Derive the group key per item and increment its frequency in a prototype-less record.

[Full code & tests](readmes/coding/part-01/README.md#c066)

**Hinglish:** Property/callback se key nikaal kar count +1. Null prototype constructor jaise names ko normal keys rakhta hai.

### C067

**Longest Consecutive Sequence**

**English:** Put values in a Set; explore runs only from numbers without a predecessor.

[Full code & tests](readmes/coding/part-01/README.md#c067)

**Hinglish:** Jiska n-1 absent hai wahi sequence start hai. n+1 consecutive check until missing; longest length track.

### C068

**Invert Object Keys and Values**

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

[Full code & tests](readmes/coding/part-01/README.md#c068)

**Hinglish:** Har original value string key banao aur original key value. Same value multiple ho toh last mapping wins.

### C069

**Convert Roman Numeral to Integer**

**English:** Map Roman symbols to values; subtract a symbol when its successor is larger, otherwise add.

[Full code & tests](readmes/coding/part-01/README.md#c069)

**Hinglish:** IV mein I smaller before V hai toh -1+5; general scan next value bada ho toh subtract, otherwise add.

### C070

**Map Over Object Values**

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

[Full code & tests](readmes/coding/part-01/README.md#c070)

**Hinglish:** Object.entries iterate, fn(value,key) result same original key ke under new object mein store.

### C071

**Convert Integer to Roman Numeral**

**English:** Greedily emit descending Roman denominations including subtractive pairs.

[Full code & tests](readmes/coding/part-01/README.md#c071)

**Hinglish:** Largest possible Roman unit repeatedly append aur remainder subtract; 900 CM jaise special pairs list mein included.

### C072

**Transform Object Keys**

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

[Full code & tests](readmes/coding/part-01/README.md#c072)

**Hinglish:** Callback key map karta hai, value unchanged. Key conflict par later assignment overwrite kar sakta hai.

### C073

**Find Kth Largest Element**

**English:** Sort a copy descending and select index k-1.

**Sample solution**

```js
function findKthLargest(nums, k) {
  return [...nums].sort((a, b) => b - a)[k - 1];
}

module.exports = { findKthLargest };
```

[Full code & tests](readmes/coding/part-01/README.md#c073)

**Hinglish:** Original mutate na ho isliye copy sort descending, k-th item zero-based k-1 par milta hai.

### C074

**Escape HTML Special Characters**

**English:** Replace HTML-sensitive characters with their corresponding entity references for text-oriented escaping.

[Full code & tests](readmes/coding/part-01/README.md#c074)

**Hinglish:** & < > quotes ko entities mein convert karo taaki text markup jaise interpret na ho; every sink ke liye generic security solution nahi.

### C075

**Binary Search Insert Position**

**English:** Binary-search lower bound and return the first index whose value is at least target.

[Full code & tests](readmes/coding/part-01/README.md#c075)

**Hinglish:** Sorted array mein left/right narrow karke pehla >=target index locate, missing target ka insertion point bhi wahi.

### C076

**Format Bytes to Human Size**

**English:** Scale a finite nonnegative byte count by powers of 1024 and format it with a bounded unit.

[Full code & tests](readmes/coding/part-01/README.md#c076)

**Hinglish:** 1024 se repeatedly divide jab tak suitable unit na aaye; B integer aur larger unit decimal precision, invalid value error.

### C077

**Find Peak Element Index**

**English:** Compare midpoint to next element and move toward the uphill side until pointers meet.

[Full code & tests](readmes/coding/part-01/README.md#c077)

**Hinglish:** m aur m+1 compare, upward slope toh right, downward toh left include mid. Final peak index milta hai.

### C078

**Mask Email Privacy Utility**

**English:** Split local part and domain, preserve selected edge characters, replace remaining local characters with asterisks.

[Full code & tests](readmes/coding/part-01/README.md#c078)

**Hinglish:** Email username ke edges visible aur beech stars; domain retained. Ye display masking hai, anonymization guarantee nahi.

### C079

**Longest Palindromic Substring**

**English:** Expand around every odd and even center; retain the longest valid slice.

[Full code & tests](readmes/coding/part-01/README.md#c079)

**Hinglish:** Har index se odd center aur adjacent pair even center expand karo while chars equal. Max length/start track karke substring return.

### C080

**Compare Semantic Versions**

**English:** Parse numeric core and prerelease identifiers; compare precedence using integer-safe comparison, ignore build metadata.

[Full code & tests](readmes/coding/part-01/README.md#c080)

**Hinglish:** Version ke main numbers BigInt se compare, prerelease release se lower aur numeric identifiers lexicographic nahi numeric. Build metadata precedence affect nahi.

### C081

**Word Break Dictionary Segmentation**

**English:** Mark dp[i] true if a prior reachable prefix ends before a dictionary word spanning to i.

[Full code & tests](readmes/coding/part-01/README.md#c081)

**Hinglish:** String prefix segmentation DP: agar dp[j] true aur s[j:i] dictionary word hai toh dp[i] true. End reachable answer.

### C082

**Parse Hex Color to RGB**

**English:** Expand 3-digit shorthand, parse hex, and extract red, green, blue bytes with shifts/masks.

[Full code & tests](readmes/coding/part-01/README.md#c082)

**Hinglish:** #abc ko aabbcc bana kar integer parse; right shift aur 255 mask se teen channel values.

### C083

**Unique Paths in M×N Grid**

**English:** Use one row of DP initialized to one; each cell adds paths from above and left.

[Full code & tests](readmes/coding/part-01/README.md#c083)

**Hinglish:** Top/left boundaries one path. dp[c] purana upper count aur dp[c-1] current left count add karke total.

### C084

**Convert RGB to Hex Color**

**English:** Clamp integral channels to 0-255 and emit two hexadecimal digits per channel.

[Full code & tests](readmes/coding/part-01/README.md#c084)

**Hinglish:** RGB values valid range mein clamp, hex string ko length 2 pad aur '#' ke baad concatenate.

### C085

**Minimum Path Sum in Grid**

**English:** Accumulate the smallest path total from top or left in a one-dimensional rolling row.

[Full code & tests](readmes/coding/part-01/README.md#c085)

**Hinglish:** First row aur column ka cumulative sum banao. Har next cell mein weight+min(up,left) store karo; aakhri dp lowest path cost hai.

### C086

**Implement Array Paginator**

**English:** Calculate page count, clamp page, slice requested segment and report metadata.

[Full code & tests](readmes/coding/part-01/README.md#c086)

**Hinglish:** Array length/pageSize ceiling se total pages; requested page 1..total bound. Offset se items slice aur page stats.

### C087

**Edit Distance (Levenshtein)**

**English:** Compute insertion, deletion, and replacement choices with rolling rows of edit-distance DP.

[Full code & tests](readmes/coding/part-01/README.md#c087)

**Hinglish:** Matching char par diagonal value unchanged; mismatch par 1+min(delete,insert,replace). Last cell minimum edits.

### C088

**Count Leaf Values in Nested Object**

**English:** Treat primitive/null as one leaf; recursively total children of each nested container.

[Full code & tests](readmes/coding/part-01/README.md#c088)

**Hinglish:** Object/array values recursively visit karo. Non-object ya null ek leaf, empty container no leaves.

### C089

**Generate Valid Parentheses Combinations**

**English:** Backtrack with opening and closing counts, allowing closes only when an unmatched opening exists.

[Full code & tests](readmes/coding/part-01/README.md#c089)

**Hinglish:** Open n tak add; close tab possible jab close<open. Length 2n complete par valid string collect.

### C090

**Diff Changed Keys Between Objects**

**English:** Union both key sets and report the next value for each strict inequality.

[Full code & tests](readmes/coding/part-01/README.md#c090)

**Hinglish:** Previous aur new object keys combine; differing values ka new value diff mein store, deleted key undefined ho sakta hai.

### C091

**All Subsets (Power Set)**

**English:** Start with empty subset and duplicate existing subsets plus each new element.

[Full code & tests](readmes/coding/part-01/README.md#c091)

**Hinglish:** Har element ke liye previous subsets ka snapshot lo, each mein element add karke nayi subset list append.

### C092

**Run Async Tasks Sequentially**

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

[Full code & tests](readmes/coding/part-01/README.md#c092)

**Hinglish:** for-of mein await t() next task start hone se pehle complete karta hai. Result sequence input order.

### C093

**All Permutations of Distinct Array**

**English:** Backtrack over unused indices, snapshotting complete arrangements and undoing choices.

[Full code & tests](readmes/coding/part-01/README.md#c093)

**Hinglish:** Har recursion level unused index choose, push, recurse, pop, mark unused. Full length par permutation copy.

### C094

**Practice implementation of Promise.race**

**English:** Attach resolve/reject handlers to every normalized promise; first settlement wins.

[Full code & tests](readmes/coding/part-01/README.md#c094)

**Hinglish:** Har promise ko Promise.resolve se normalize aur same resolver attach. First settle output decide; losers continue.

### C095

**Combination Sum (Reuse Allowed)**

**English:** Backtrack from the current candidate index, allowing reuse while remaining target stays nonnegative.

[Full code & tests](readmes/coding/part-01/README.md#c095)

**Hinglish:** Current candidate subtract karke same index reuse possible. Remaining zero par combination save, negative par stop.

### C096

**Practice implementation of Promise.any**

**English:** Resolve on first fulfillment; retain rejection reasons by input index and reject when all fail.

[Full code & tests](readmes/coding/part-01/README.md#c096)

**Hinglish:** Fulfillment immediately success; rejected errors index mein store aur failures count. Sab fail par AggregateError.

### C097

**Maximum Product Subarray**

**English:** Track minimum and maximum products ending at each index because negative multiplication can swap them.

[Full code & tests](readmes/coding/part-01/README.md#c097)

**Hinglish:** Negative value min ko max bana sakti hai. Current, current*prevMax, current*prevMin compare aur global maximum.

### C098

**Practice implementation of Promise.allSettled**

**English:** Convert each result into a fulfilled/rejected record, then aggregate the records in order.

[Full code & tests](readmes/coding/part-01/README.md#c098)

**Hinglish:** Har input ke success/error ko status object bana ke Promise.all combine karta hai, individual rejection outer failure nahi.

### C099

**House Robber II (Circular Street)**

**English:** Solve two linear robber ranges, excluding the first or last house, then take maximum.

[Full code & tests](readmes/coding/part-01/README.md#c099)

**Hinglish:** Circular first aur last adjacent hain, dono together nahi. Two DP passes first exclude aur last exclude.

### C100

**Wrap Promise With Timeout**

**English:** Race the source promise against a timer rejection; the winner controls the wrapper result.

[Full code & tests](readmes/coding/part-01/README.md#c100)

**Hinglish:** Timer elapsed par timeout reject, source pehle settle toh uska result. Race underlying operation ko automatically cancel nahi karta.

### C101

**Longest Increasing Subsequence (O(n log n))**

**English:** Use binary search over minimum tails for each subsequence length, replacing or extending tails.

[Full code & tests](readmes/coding/part-02/README.md#c101)

**Hinglish:** tails[length] best smallest ending value represent. Lower bound update se future longer subsequence opportunity preserve.

### C102

**Retry Async Operation N Times**

**English:** Attempt the operation initially and up to the configured retry count, throwing the last failure.

[Full code & tests](readmes/coding/part-02/README.md#c102)

**Hinglish:** fn await karo, throw par retry count ke andar dobara. Success immediately return; exhausted par last error.

### C103

**Koko Eating Bananas (Binary Search Answer)**

**English:** Binary-search eating speed; calculate total hours with ceiling division at each candidate.

[Full code & tests](readmes/coding/part-02/README.md#c103)

**Hinglish:** Speed m par har pile ceil(pile/m) hour. Sum <=h feasible, smaller speed search; otherwise speed badhao.

### C104

**Concurrent Async Pool Limit**

**English:** Start a bounded number of workers sharing a next-task index; store each result at its original position.

[Full code & tests](readmes/coding/part-02/README.md#c104)

**Hinglish:** Concurrency positive integer validate; workers next index claim karte hain. Completion alag ho sakti hai, result position stable.

### C105

**Minimum Ship Capacity Within D Days**

**English:** Binary-search ship capacity; greedily pack ordered weights and count required days.

[Full code & tests](readmes/coding/part-02/README.md#c105)

**Hinglish:** Capacity mid se sequential weights add, exceed par next day. Required days <=target toh lower capacity try.

### C106

**Sliding Window Maximum**

**English:** Maintain a deque of indices with decreasing values; expire old indices and report front maximum.

[Full code & tests](readmes/coding/part-02/README.md#c106)

**Hinglish:** Window ke bahar old indices pop/shift, smaller tail remove. Deque front har complete k window ka largest value.

### C107

**Sum All Numbers Recursively**

**English:** Return numeric leaves directly; recursively sum children in arrays and objects, ignoring other primitives.

[Full code & tests](readmes/coding/part-02/README.md#c107)

**Hinglish:** Number leaf sum mein include, arrays/object children recurse; non-numeric value zero contribute.

### C108

**Largest Rectangle in Histogram**

**English:** Maintain increasing heights stack; when a shorter bar arrives, pop and calculate maximal width.

[Full code & tests](readmes/coding/part-02/README.md#c108)

**Hinglish:** Shorter bar par higher bars pop karo; current aur new stack top ke gap se width. End sentinel all remaining pop.

### C109

**Insert and Merge New Interval**

**English:** Copy intervals ending before new one; merge overlapping intervals and append remaining ones.

[Full code & tests](readmes/coding/part-02/README.md#c109)

**Hinglish:** New interval se pehle disjoint copy, overlap start/end expand, phir merged aur later intervals append.

### C110

**Implement Practice implementation of myBind**

**English:** Return a wrapper applying the original function with fixed receiver and preset arguments.

**Sample solution**

```js
function myBind(fn, ctx, ...preset) {
  return (...later) => fn.apply(ctx, [...preset, ...later]);
}

module.exports = { myBind };
```

[Full code & tests](readmes/coding/part-02/README.md#c110)

**Hinglish:** Closure context aur starting args capture karta hai; later args append karke fn.apply. Native bind constructor compatibility claim nahi.

### C111

**Minimum Intervals to Erase**

**English:** Choose intervals by earliest end; count those overlapping the current selected end.

[Full code & tests](readmes/coding/part-02/README.md#c111)

**Hinglish:** End time sort se maximum nonoverlapping intervals keep karte hain. Start<last end ho toh remove count++.

### C112

**Can Attend All Meetings**

**English:** Sort meetings by start and check each adjacent pair for overlapping end/start times.

[Full code & tests](readmes/coding/part-02/README.md#c112)

**Hinglish:** Meetings start order mein, previous end current start se bada toh attend impossible. Touching endpoints allowed.

### C113

**Sort Objects By Property**

**English:** Sort a copied array using the specified property as comparator key.

**Sample solution**

```js
function sortBy(arr, key) {
  return [...arr].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0));
}

module.exports = { sortBy };
```

[Full code & tests](readmes/coding/part-02/README.md#c113)

**Hinglish:** Copy sort mein a[key],b[key] compare karke -1,0,1 return. Original sequence untouched.

### C114

**Minimum Meeting Rooms Required**

**English:** Sort start/end times separately; reuse an ended room or allocate another when starts overlap.

[Full code & tests](readmes/coding/part-02/README.md#c114)

**Hinglish:** Next meeting start earliest existing end se pehle ho toh rooms count badhao; varna ended room reuse.

### C115

**Capitalize First Letter of Each Word**

**English:** Split into words, uppercase initial letter, lowercase remainder, then rejoin.

[Full code & tests](readmes/coding/part-02/README.md#c115)

**Hinglish:** Whitespace normalize karke har word ka first capital aur baaki small, space se join.

### C116

**Rotting Oranges Minimum Minutes**

**English:** Multi-source BFS from all rotten cells; each layer consumes one minute and infects fresh neighbors.

[Full code & tests](readmes/coding/part-02/README.md#c116)

**Hinglish:** Sab rotten oranges initial queue mein. Har BFS level ek minute, neighbors fresh count reduce. Fresh remain toh -1.

### C117

**Truncate Text With Ellipsis**

**English:** Return original short text or the specified leading characters followed by ellipsis.

**Sample solution**

```js
function truncate(str, maxLen) {
  return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;
}

module.exports = { truncate };
```

[Full code & tests](readmes/coding/part-02/README.md#c117)

**Hinglish:** Length maxLen cross kare toh first maxLen characters + '...'; total returned length maxLen+3 ho sakti hai.

### C118

**Course Schedule Cycle Detection**

**English:** Topologically process zero-indegree courses and compare processed count with total.

[Full code & tests](readmes/coding/part-02/README.md#c118)

**Hinglish:** Prerequisite edges aur indegree banao. Zero indegree queue process se unlocked courses add; count<n means cycle.

### C119

**Count Vowels in String**

**English:** Match case-insensitive English vowel characters and return match count.

**Sample solution**

```js
function countVowels(str) {
  return (String(str).match(/[aeiou]/gi) || []).length;
}

module.exports = { countVowels };
```

[Full code & tests](readmes/coding/part-02/README.md#c119)

**Hinglish:** Regex a,e,i,o,u uppercase-lowercase count karta hai; no matches toh zero.

### C120

**Word Ladder Shortest Transformation**

**English:** BFS from begin word through one-letter dictionary mutations; remove enqueued words to avoid revisits.

[Full code & tests](readmes/coding/part-02/README.md#c120)

**Hinglish:** Har word ke ek character ko a-z replace karo, dictionary valid neighbor queue. Level count shortest transformation.

### C121

**Reverse Words in Sentence**

**English:** Trim, split on whitespace, reverse word order, and join with a single space.

**Sample solution**

```js
function reverseWords(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).reverse().join(' ');
}

module.exports = { reverseWords };
```

[Full code & tests](readmes/coding/part-02/README.md#c121)

**Hinglish:** Words mein split aur array reverse; letters ka order same, extra spaces normalize hote hain.

### C122

**Find Duplicate Number (O(1) Space)**

**English:** Treat array values as next pointers and use Floyd cycle detection to find the duplicate entry.

[Full code & tests](readmes/coding/part-02/README.md#c122)

**Hinglish:** Slow/fast indexes cycle meet, slow start se reset. Equal speed next meet duplicate value identify.

### C123

**Find First Non-Repeating Character**

**English:** Count character frequencies, then scan original order for first character with count one.

[Full code & tests](readmes/coding/part-02/README.md#c123)

**Hinglish:** Pehle Map frequency banao, second scan original order mein count===1 first character return; none par null.

### C124

**Sort Colors (Dutch National Flag)**

**English:** Use three pointers to partition 0s to front, 2s to back, and scan 1s.

[Full code & tests](readmes/coding/part-02/README.md#c124)

**Hinglish:** Mid 0 ho toh left swap, 2 ho toh right swap (mid recheck), 1 ho toh advance; in-place three regions.

### C125

**Split String Into Equal Chunks**

**English:** Slice the string into consecutive size-length pieces, including a shorter final piece.

[Full code & tests](readmes/coding/part-02/README.md#c125)

**Hinglish:** Index size increment karke substring slice, last block chhota allowed. Positive size contract zaroori.

### C126

**Next Lexicographical Permutation**

**English:** Find rightmost increasing pivot, swap with next larger suffix element, then reverse suffix.

[Full code & tests](readmes/coding/part-02/README.md#c126)

**Hinglish:** Descending suffix ke pehle pivot dhoondho, rightmost larger swap aur suffix reverse se next lexicographic arrangement.

### C127

**Safe JSON Validator**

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

[Full code & tests](readmes/coding/part-02/README.md#c127)

**Hinglish:** Valid JSON syntax parse success true; invalid JSON catch false. Application data schema separately validate karo.

### C128

**First Missing Positive Integer**

**English:** Place each positive n-range value at index value-1, then scan for the first mismatched position.

[Full code & tests](readmes/coding/part-02/README.md#c128)

**Hinglish:** In-place swaps se number i+1 ko position i par. First incorrect index+1 missing, all present toh n+1.

### C129

**Extract All Numbers From String**

**English:** Use a regex for optional minus and digits; convert each match to a Number.

**Sample solution**

```js
function extractNumbers(str) {
  return (String(str).match(/-?\d+/g) || []).map(Number);
}

module.exports = { extractNumbers };
```

[Full code & tests](readmes/coding/part-02/README.md#c129)

**Hinglish:** Text mein signed integer substrings regex se find karo, Number map return. Decimal/exponent parsing is simplified contract se alag.

### C130

**Minimum Window Substring**

**English:** Use required character frequencies and a shrinking window; save shortest window satisfying all counts.

[Full code & tests](readmes/coding/part-02/README.md#c130)

**Hinglish:** Right expand jab tak t ke counts covered, left shrink karke minimal length track; missing char badhe toh expand again.

### C131

**Convert Title to URL Slug**

**English:** Lowercase, trim and collapse non-ASCII-alphanumeric runs into hyphens, then remove edge hyphens.

[Full code & tests](readmes/coding/part-02/README.md#c131)

**Hinglish:** Title lowercase karo, punctuation/space runs '-' mein replace aur starting/ending hyphen remove.

### C132

**Longest Repeating Character Replacement**

**English:** Maintain window counts and maximum frequency; shrink when window size minus major count exceeds k.

[Full code & tests](readmes/coding/part-02/README.md#c132)

**Hinglish:** Longest same-letter window ke liye replacements=windowLength-maxFreq. Budget k exceed ho toh left move.

### C133

**Union of Multiple Arrays**

**English:** Flatten the input arrays by one level into a Set, then return unique values in encounter order.

**Sample solution**

```js
function union(...arrays) {
  return Array.from(new Set(arrays.flat()));
}

module.exports = { union };
```

[Full code & tests](readmes/coding/part-02/README.md#c133)

**Hinglish:** All arrays concat-like flatten karke Set banate hain; duplicates remove aur encounter order se result.

### C134

**Decode Ways String Counter**

**English:** Count valid one-digit and two-digit decodings using two rolling DP states.

[Full code & tests](readmes/coding/part-02/README.md#c134)

**Hinglish:** Current nonzero digit previous ways add, 10..26 pair valid toh two-back ways add. Zero alone invalid.

### C135

**Remove Specified Values From Array**

**English:** Build a Set of values to remove and filter all matching occurrences.

**Sample solution**

```js
function without(arr, ...drop) {
  const s = new Set(drop);
  return arr.filter((x) => !s.has(x));
}

module.exports = { without };
```

[Full code & tests](readmes/coding/part-02/README.md#c135)

**Hinglish:** Drop values Set mein, arr filter se matching values ke saare occurrences hatao, baaki order preserve.

### C136

**Partition Equal Subset Sum**

**English:** If total is even, incrementally build reachable subset sums up to half the total.

[Full code & tests](readmes/coding/part-02/README.md#c136)

**Hinglish:** Total odd toh impossible; Set of reachable sums mein current number add karke target half check.

### C137

**Take Last N Elements Safely**

**English:** Return empty for nonpositive n, otherwise use slice with negative offset.

**Sample solution**

```js
function takeRight(arr, n = 1) {
  if (n <= 0) return [];
  return arr.slice(-n);
}

module.exports = { takeRight };
```

[Full code & tests](readmes/coding/part-02/README.md#c137)

**Hinglish:** Last n elements slice(-n) se milte hain; n<=0 explicitly empty, input untouched.

### C138

**Median of Two Sorted Arrays**

**English:** Binary-search partition of the shorter array until left-side maxima do not exceed right-side minima.

[Full code & tests](readmes/coding/part-02/README.md#c138)

**Hinglish:** Shorter sorted array partition search aur combined half size se second partition. Odd max-left, even average boundary values.

### C139

**Drop First N Elements**

**English:** Slice from max(0,n) onward, preserving original array.

**Sample solution**

```js
function drop(arr, n = 1) {
  return arr.slice(Math.max(0, n));
}

module.exports = { drop };
```

[Full code & tests](readmes/coding/part-02/README.md#c139)

**Hinglish:** Positive n first values drop; negative n ko zero clamp karke no drop. New slice result.

### C140

**Search Sorted 2D Matrix**

**English:** Binary-search the conceptual flattened matrix using index-to-row/column conversion.

[Full code & tests](readmes/coding/part-02/README.md#c140)

**Hinglish:** Sorted 2D matrix ko virtual 1D treat karo, index/cols floor row aur modulo column. Target compare se half discard.

### C141

**Flatten Array Exactly One Level**

**English:** Expand array-valued elements exactly once, leaving deeper arrays nested.

[Full code & tests](readmes/coding/part-02/README.md#c141)

**Hinglish:** Top-level item array ho toh its elements push; nonarray direct push. Recursion nahi so exactly one-level flatten.

### C142

**Kth Smallest Element in Sorted Matrix**

**English:** Flatten matrix, numeric-sort all entries, and return index k-1.

**Sample solution**

```js
function kthSmallestMatrix(mat, k) {
  return mat.flat().sort((a, b) => a - b)[k - 1];
}

module.exports = { kthSmallestMatrix };
```

[Full code & tests](readmes/coding/part-02/README.md#c142)

**Hinglish:** Matrix values flat aur sort ascending; k-th smallest position k-1. Simpler solution memory/sort cost leta hai.

### C143

**Compute Numeric Average**

**English:** Sum values and divide by length; empty input follows zero contract.

**Sample solution**

```js
function average(arr) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

module.exports = { average };
```

[Full code & tests](readmes/coding/part-02/README.md#c143)

**Hinglish:** Reduce se sum nikalo aur array length se divide karo. Empty array par zero return karo taaki division by zero na ho.

### C144

**Maximum Depth of Binary Tree**

**English:** Recursively return one plus larger depth of left/right subtree, null depth zero.

**Sample solution**

```js
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

module.exports = { maxDepth };
```

[Full code & tests](readmes/coding/part-02/README.md#c144)

**Hinglish:** Leaf node ki depth 1 aur null ki 0 hai. Har parent par deeper child ki depth+1 se root ka maximum depth milta hai.

### C145

**Find Array Median**

**English:** Sort values; choose center for odd length or mean of two centers for even.

[Full code & tests](readmes/coding/part-02/README.md#c145)

**Hinglish:** Sorted copy ke odd center directly, even middle pair average; empty contract null.

### C146

**Invert Binary Tree**

**English:** Recursively construct a new tree swapping left and right branches.

[Full code & tests](readmes/coding/part-02/README.md#c146)

**Hinglish:** Har new node same val, left original right se recursively copy aur right original left se. Source tree intact.

### C147

**Create Numeric Range Array**

**English:** Advance by step toward exclusive end, supporting descending ranges and rejecting zero step with empty output.

[Full code & tests](readmes/coding/part-02/README.md#c147)

**Hinglish:** Positive step i<end, negative i>end tak values push. End included nahi, zero step empty.

### C148

**Binary Tree Level Order Traversal (BFS)**

**English:** Use BFS queue, consuming one level's node count before appending its child nodes.

[Full code & tests](readmes/coding/part-02/README.md#c148)

**Hinglish:** Current queue size ek level hai; nodes pop, val list aur children enqueue. Har depth ka separate array.

### C149

**Sum Array Objects By Key**

**English:** Add property or callback values across items, using the exercise's missing-property fallback.

[Full code & tests](readmes/coding/part-02/README.md#c149)

**Hinglish:** Object key ya callback se numeric measure nikalo aur reduce total. Missing property zero behavior defined hai.

### C150

**Validate Binary Search Tree**

**English:** Carry valid lower/upper bounds down the tree; each node must be strictly inside its inherited range.

[Full code & tests](readmes/coding/part-02/README.md#c150)

**Hinglish:** BST sirf parent compare nahi; ancestors ki min/max range maintain. Left upper=node val, right lower=node val.

### C151

**Lowest Common Ancestor of BST**

**English:** Walk down the BST while both targets lie on the same side; otherwise current node splits their paths.

[Full code & tests](readmes/coding/part-02/README.md#c151)

**Hinglish:** Dono target values root se chhoti toh left, dono badi toh right. Split ya root match par common ancestor.

### C152

**Diameter of Binary Tree**

**English:** Compute subtree heights and maximize left-height plus right-height across every node.

[Full code & tests](readmes/coding/part-02/README.md#c152)

**Hinglish:** Recursive depth calculate karte waqt left+right edges ka largest diameter record karo.

### C153

**Index Object Array By Key**

**English:** Build a null-prototype lookup using derived keys, with later duplicates replacing earlier entries.

[Full code & tests](readmes/coding/part-02/README.md#c153)

**Hinglish:** Property/callback se key nikalo aur item under key store; duplicate last wins, special prototype names normal keys.

### C154

**Same Binary Tree Check**

**English:** Compare paired nodes recursively, requiring identical structure and values.

[Full code & tests](readmes/coding/part-02/README.md#c154)

**Hinglish:** Dono null true, ek null false; val aur left-left/right-right recursively equal check.

### C155

**Convert Key-Value Pairs to Object**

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

[Full code & tests](readmes/coding/part-02/README.md#c155)

**Hinglish:** Pairs destructure k,v aur object mein assign; duplicate key ka last value final.

### C156

**Reverse Linked List Nodes**

**English:** Reverse each link while retaining the next node, then return the new head.

[Full code & tests](readmes/coding/part-02/README.md#c156)

**Hinglish:** Current.next ko previous par set karne se pehle original next save. Pointer advance; final previous new head.

### C157

**Check Whether Value Is Empty**

**English:** Use the contract-specific length/size/key count for containers and nullish values as empty.

[Full code & tests](readmes/coding/part-02/README.md#c157)

**Hinglish:** Nullish true; array/string length, Map/Set size aur object keys count zero check karo. Numbers/boolean empty nahi.

### C158

**Merge Two Sorted Linked Lists**

**English:** Merge ordered linked-list nodes through a tail pointer, appending the remaining tail after one ends.

[Full code & tests](readmes/coding/part-02/README.md#c158)

**Hinglish:** Dono heads compare aur smaller node link karo. Ek list exhaust par doosri remainder attach.

### C159

**Strip Null and Undefined From Object**

**English:** Copy only own entries whose values are neither null nor undefined.

[Full code & tests](readmes/coding/part-02/README.md#c159)

**Hinglish:** Nullish property skip; false, 0 aur empty string preserve because meaningful values hain.

### C160

**Find Middle of Linked List**

**English:** Advance slow pointer once and fast pointer twice until fast reaches end.

[Full code & tests](readmes/coding/part-02/README.md#c160)

**Hinglish:** Fast 2 steps, slow 1 step se slow middle tak, even length mein later middle result.

### C161

**Recursively Freeze Object Tree**

**English:** Recursively freeze each object and nested enumerable child under the acyclic plain-tree contract.

[Full code & tests](readmes/coding/part-02/README.md#c161)

**Hinglish:** Outer freeze alone shallow hai; children recurse karke freeze karo. Cycles is simplified implementation mein supported nahi.

### C162

**Count Palindromic Substrings**

**English:** Expand around all potential odd and even centers, counting each matching palindrome.

[Full code & tests](readmes/coding/part-02/README.md#c162)

**Hinglish:** Har center pair se left/right expand; equality jitni baar continue, utne palindromic substrings count.

### C163

**Merge Two Sorted Arrays**

**English:** Use two indices to choose smaller next element from sorted arrays and append remaining values.

[Full code & tests](readmes/coding/part-02/README.md#c163)

**Hinglish:** Dono sorted arrays ke current values compare, smaller push. Ek khatam toh doosri remainder append.

### C164

**Counting Bits (0..N Popcount)**

**English:** Reuse dp[i>>1] and add the least significant bit (i & 1) to obtain the popcount for i.

[Full code & tests](readmes/coding/part-02/README.md#c164)

**Hinglish:** i ko right-shift se half karo; dp[half] already available hai. i&1 last bit add karke next popcount.

### C165

**Binary Search Index Finder**

**English:** Binary-search sorted values, narrowing left or right until target is found or bounds cross.

[Full code & tests](readmes/coding/part-02/README.md#c165)

**Hinglish:** Mid compare, smaller target left aur bigger right. Match index, no match -1.

### C166

**Iterative Factorial Calculator**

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

[Full code & tests](readmes/coding/part-02/README.md#c166)

**Hinglish:** 1 se accumulator, 2..n multiply. 0! aur 1! unit value 1.

### C167

**Happy Number Cycle Detection**

**English:** Repeatedly sum squares of digits and detect repeated intermediate values to rule out cycles.

[Full code & tests](readmes/coding/part-02/README.md#c167)

**Hinglish:** Digits squares add karo. 1 mila toh happy, seen number repeat ho toh endless cycle unhappy.

### C168

**Prime Number Checker**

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

[Full code & tests](readmes/coding/part-02/README.md#c168)

**Hinglish:** n<2 prime nahi; sqrt(n) tak divisor mil gaya toh composite, otherwise prime.

### C169

**Plus One to Big Integer Array**

**English:** Carry one from the last digit toward the front; prepend one if all digits overflow.

[Full code & tests](readmes/coding/part-02/README.md#c169)

**Hinglish:** Rightmost digit +1. 9 ho toh 0 carry left, all 9s ho toh leading 1 add.

### C170

**Greatest Common Divisor (GCD)**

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

[Full code & tests](readmes/coding/part-02/README.md#c170)

**Hinglish:** GCD(a,b)=GCD(b,a%b); b zero hone par remaining absolute value gcd.

### C171

**Check Power of Two (O(1))**

**English:** Convert a positive safe integer to BigInt and test whether clearing the lowest set bit leaves zero.

[Full code & tests](readmes/coding/part-02/README.md#c171)

**Hinglish:** Power-of-two mein exactly ek set bit. BigInt x & (x-1n) zero test 32-bit Number truncation avoid karta hai.

### C172

**Least Common Multiple (LCM)**

**English:** Use absolute product divided by greatest common divisor, respecting zero input.

[Full code & tests](readmes/coding/part-02/README.md#c172)

**Hinglish:** LCM smallest shared multiple hai; gcd se divide product ya equivalent formula. A/B zero ho toh LCM zero.

### C173

**Generate N×N Spiral Matrix**

**English:** Fill square cells in clockwise boundary order while incrementing the next number.

[Full code & tests](readmes/coding/part-02/README.md#c173)

**Hinglish:** 1 se n*n tak values top, right, bottom reverse aur left reverse mein fill karo. Har side ke baad boundary shrink karo.

### C174

**Temperature Scale Converter**

**English:** Convert Celsius to Fahrenheit using c*9/5+32, rounded to two decimal places.

**Sample solution**

```js
function cToF(c) {
  return Number(((c * 9) / 5 + 32).toFixed(2));
}

module.exports = { cToF };
```

[Full code & tests](readmes/coding/part-02/README.md#c174)

**Hinglish:** Celsius ko 9/5 se multiply aur 32 add karo. Result ko two decimal round karke Number return.

### C175

**Longest Common Subsequence (LCS)**

**English:** Use prefix DP; matching letters extend diagonal LCS, otherwise take max of excluding either last character.

[Full code & tests](readmes/coding/part-02/README.md#c175)

**Hinglish:** Characters match par 1+diagonal, mismatch par max(top,left). DP final cell longest common subsequence length.

### C176

**Run-Length String Encoding**

**English:** Count consecutive runs of the same character and append character plus run length.

[Full code & tests](readmes/coding/part-02/README.md#c176)

**Hinglish:** String scan mein same char streak increment; next different aaye toh previous char/count emit. Runs only, global frequency nahi.

### C177

**Gas Station Circular Tour**

**English:** Track total net gas and current suffix tank; reset candidate after deficit, return start if total nonnegative.

[Full code & tests](readmes/coding/part-02/README.md#c177)

**Hinglish:** Current segment gas-cost negative ho toh us segment se start impossible; next station candidate. Overall total>=0 required.

### C178

**Run-Length String Decoding**

**English:** Match letter-plus-decimal-count runs with a regex and repeat each matched letter by its count.

**Sample solution**

```js
function rleDecode(str) {
  return String(str).replace(/([a-zA-Z])(\d+)/g, (_, c, n) => c.repeat(Number(n)));
}

module.exports = { rleDecode };
```

[Full code & tests](readmes/coding/part-02/README.md#c178)

**Hinglish:** Regex letter aur following digits ko capture karti hai. Count Number mein convert, letter repeat se decoded run.

### C179

**Minimum Jumps to Reach End**

**English:** Greedily track reachable frontier per jump; return -1 when unable to extend it.

[Full code & tests](readmes/coding/part-02/README.md#c179)

**Hinglish:** Current jump range end tak max next reachable track. End par jumps++, no progress ho toh unreachable -1.

### C180

**Find Pivot Equilibrium Index**

**English:** Maintain left sum while deriving right sum from total minus current and left; return matching index.

[Full code & tests](readmes/coding/part-02/README.md#c180)

**Hinglish:** Total sum calculate, har i par right=total-left-current. Equal left/right par pivot return.

### C181

**Practice implementation of Array flatMap**

**English:** Invoke mapper per index and expand array results by one level; append scalar results directly.

[Full code & tests](readmes/coding/part-02/README.md#c181)

**Hinglish:** Callback output array ho toh spread push, scalar normal push. Ye simplified dense-array implementation hai, sparse native fidelity claim nahi.

### C182

**Maximum Average Subarray of Length K**

**English:** Maintain rolling sum of k consecutive elements and maximize sum/k.

[Full code & tests](readmes/coding/part-02/README.md#c182)

**Hinglish:** First k ka sum; next window mein entering add aur leaving subtract. Maximum sum divided by k answer.

### C183

**Practice implementation of Array Every**

**English:** Snapshot length, skip absent indices, and terminate on first false predicate result.

[Full code & tests](readmes/coding/part-02/README.md#c183)

**Hinglish:** Har present element test karo; predicate false mila toh immediately false. Empty ya only holes hain toh true.

### C184

**Practice implementation of Array Some**

**English:** Snapshot length, skip holes, and return true as soon as an element satisfies predicate.

[Full code & tests](readmes/coding/part-02/README.md#c184)

**Hinglish:** Present elements mein koi predicate true toh return true; empty ya all false par false.

### C185

**Asteroid Collision Simulation**

**English:** Use a stack; only positive previous asteroid and negative current asteroid can collide, cancel smaller magnitudes.

[Full code & tests](readmes/coding/part-02/README.md#c185)

**Hinglish:** Right-moving positive aur incoming left-moving negative face-to-face collide. Smaller destroy, equal dono, surviving stack answer.

### C186

**Practice implementation of Array findIndex**

**English:** Scan initial length and return the index of the first predicate success, or -1.

**Sample solution**

```js
function myFindIndex(arr, pred) {
  for (let i = 0; i < arr.length; i++) if (pred(arr[i], i, arr)) return i;
  return -1;
}

module.exports = { myFindIndex };
```

[Full code & tests](readmes/coding/part-02/README.md#c186)

**Hinglish:** Callback index order mein run, first truthy result ka index. findIndex holes ko undefined access de sakta hai.

### C187

**Next Greater Element in Subset**

**English:** Map each relevant number to its next greater value using a monotonic stack over reference array.

[Full code & tests](readmes/coding/part-02/README.md#c187)

**Hinglish:** Reference array scan mein bigger incoming value pending smaller top ka next greater banata hai; subset query Map lookup.

### C188

**Practice implementation of Object.entries**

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

[Full code & tests](readmes/coding/part-02/README.md#c188)

**Hinglish:** Object.keys se enumerable own keys, har key ke value ko [key,value] array mein add.

### C189

**Decode `3[a2[c]]` Nested String**

**English:** Maintain nested count/string stack and expand bracketed segment on closing bracket.

[Full code & tests](readmes/coding/part-02/README.md#c189)

**Hinglish:** Digit count parse, '[' outer prefix store, ']' par inner text repeated count times previous prefix mein append.

### C190

**Practice implementation of Object.fromEntries**

**English:** Iterate entry objects and create own enumerable data properties using defineProperty, including special keys.

[Full code & tests](readmes/coding/part-02/README.md#c190)

**Hinglish:** Pairs se key/value read aur defineProperty se write; '__proto__' setter invoke kiye bina normal own key create.

### C191

**Check Isomorphic Strings**

**English:** Maintain character maps in both directions to ensure a one-to-one mapping between strings.

[Full code & tests](readmes/coding/part-02/README.md#c191)

**Hinglish:** s char -> t char aur reverse consistent honi chahiye. Conflict ya unequal length false.

### C192

**Negate Higher-Order Predicate**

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

[Full code & tests](readmes/coding/part-02/README.md#c192)

**Hinglish:** Higher-order negate callback ke args forward karta hai aur predicate result ka boolean opposite return.

### C193

**Word Pattern Bijection Match**

**English:** Split words and map pattern symbols to words bijectively, rejecting conflicts in either direction.

[Full code & tests](readmes/coding/part-02/README.md#c193)

**Hinglish:** Pattern letters aur word count equal hona chahiye. Do maps se har letter-word ki one-to-one mapping verify karo.

### C194

**Implement Partial Function Application**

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

[Full code & tests](readmes/coding/part-02/README.md#c194)

**Hinglish:** Preset args closure mein retain; next call args concatenate karke original function apply. Partial application all arguments curry chain nahi.

### C195

**Rotate Array Right K Steps O(1) Space**

**English:** Normalize rotation count and reverse entire array and the two segments to rotate right.

[Full code & tests](readmes/coding/part-02/README.md#c195)

**Hinglish:** k ko length modulo lo; poori array reverse, phir first k aur baaki elements reverse karo. Right rotation bina extra array ke ho jayegi.

### C196

**Repeat Callback N Times**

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

[Full code & tests](readmes/coding/part-02/README.md#c196)

**Hinglish:** Loop i=0..n-1 callback(i) call karke results collect. n repeats exactly.

### C197

**Maximum Sum Circular Subarray**

**English:** Compute maximum and minimum linear subarray sums; wrapping candidate is total minus minimum, handling all-negative input.

[Full code & tests](readmes/coding/part-02/README.md#c197)

**Hinglish:** Kadane max/min run karo; circular best total-min contiguous segment, but all negative case normal max choose.

### C198

**Combine Keys and Values Arrays**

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

[Full code & tests](readmes/coding/part-02/README.md#c198)

**Hinglish:** Keys list iterate karo aur corresponding vals[i] assign karo. Missing/nullish value ki jagah null; duplicate key par last wins.

### C199

**Valid Anagram (O(n) Frequency)**

**English:** Count characters in one string and consume counts while scanning the other; lengths must match.

[Full code & tests](readmes/coding/part-02/README.md#c199)

**Hinglish:** Frequency count characters add, second string subtract. Extra/missing char par anagram false.

### C200

**Find First and Last Position in Sorted Array**

**English:** Find target's first and last positions using two binary-search boundary scans.

[Full code & tests](readmes/coding/part-02/README.md#c200)

**Hinglish:** Lower/upper bound search se first >=target aur last <=target. Target absent [-1,-1].

### C201

**Integer Square Root (Binary Search)**

**English:** Binary-search largest integer whose square is no greater than the input.

[Full code & tests](readmes/coding/part-03/README.md#c201)

**Hinglish:** Mid squared ko n se compare karo. Feasible mid store karke higher search karo; otherwise lower. Integer floor root milega.

### C202

**Check Prefix Match Against Array**

**English:** Use some over prefixes with startsWith, testing whether any candidate matches the beginning.

**Sample solution**

```js
function startsWithAny(str, prefixes) {
  return prefixes.some((p) => str.startsWith(p));
}

module.exports = { startsWithAny };
```

[Full code & tests](readmes/coding/part-03/README.md#c202)

**Hinglish:** Prefixes list mein at least ek str.startsWith(prefix) true ho toh success; empty list false.

### C203

**Valid Perfect Square Check**

**English:** Binary-search positive integer candidates, comparing their square with n until equal or exhausted.

[Full code & tests](readmes/coding/part-03/README.md#c203)

**Hinglish:** Mid ka square compare karo; chhota toh higher candidate, bada toh lower. Exact match true, otherwise false.

### C204

**Find Longest Word in Sentence**

**English:** Match alphanumeric word tokens and retain the first strictly longest one.

[Full code & tests](readmes/coding/part-03/README.md#c204)

**Hinglish:** Regex letters/digits wale words nikalti hai, reduce mein strict longer word hi replace karta hai. Tie pe pehla word.

### C205

**Reverse 32-bit Signed Integer**

**English:** Reverse signed integer digits, reapply sign and reject results outside the 32-bit signed range.

[Full code & tests](readmes/coding/part-03/README.md#c205)

**Hinglish:** Absolute digits reverse aur sign restore; -2^31..2^31-1 ke outside result 0 contract.

### C206

**Word Frequency Map**

**English:** Lowercase text, tokenize alphanumeric words, and count occurrences by word.

[Full code & tests](readmes/coding/part-03/README.md#c206)

**Hinglish:** Text lowercase aur regex words extract; frequency dictionary each word +1. Punctuation separate hota hai.

### C207

**Fibonacci Number (O(1) Space)**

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

[Full code & tests](readmes/coding/part-03/README.md#c207)

**Hinglish:** Previous a,b se next a+b; pair update se O(1) variables mein nth Fibonacci.

### C208

**Alphanumeric Palindrome Check**

**English:** Normalize to lowercase alphanumeric characters and compare from both ends.

[Full code & tests](readmes/coding/part-03/README.md#c208)

**Hinglish:** Punctuation/spaces hatao aur case normalize karo. Left/right se chars match till center; dono match hon toh palindrome.

### C209

**N-th Tribonacci Number**

**English:** Track previous three Tribonacci values and replace them with next total.

[Full code & tests](readmes/coding/part-03/README.md#c209)

**Hinglish:** T(n)=T(n-1)+T(n-2)+T(n-3); fixed three variables se nth result.

### C210

**Min Cost Climbing Stairs**

**English:** For each stair endpoint, choose the cheaper arrival from previous one or two paid stairs.

[Full code & tests](readmes/coding/part-03/README.md#c210)

**Hinglish:** DP mein cost to reach step previous two path costs plus respective step fee ka min. Top tak min cost.

### C211

**Recursively Remove Undefined Keys**

**English:** Walk arrays and records recursively, omitting undefined record properties while retaining other values.

[Full code & tests](readmes/coding/part-03/README.md#c211)

**Hinglish:** Undefined object fields drop, nested object/array recursively transform. Array positions remove karne ki claim nahi.

### C212

**Target Sum With +/- Signs**

**English:** Count reachable signed sums by extending each prior sum with both +n and -n.

[Full code & tests](readmes/coding/part-03/README.md#c212)

**Hinglish:** DP Map sum->ways. Har number se plus aur minus new sums, same sum ke ways accumulate; target count.

### C213

**Implement Promise Sleep Helper**

**English:** Wrap setTimeout in a promise resolving after the given delay.

**Sample solution**

```js
async function sleep(ms) {
  return new Promise((r) => setTimeout(() => r(ms), ms));
}

module.exports = { sleep };
```

[Full code & tests](readmes/coding/part-03/README.md#c213)

**Hinglish:** Promise executor timer set karta hai; await sleep se current async function pause, thread block nahi.

### C214

**Word Search in 2D Character Board**

**English:** Search board with DFS from candidate first-letter cells, remembering visited cells and backtracking.

[Full code & tests](readmes/coding/part-03/README.md#c214)

**Hinglish:** Word char match par four neighbors recurse without reusing cell. Fail par visited undo; full word matched true.

### C215

**Memoize Concurrent Async Promises**

**English:** Cache in-flight promises keyed by serialized arguments and remove rejected entries for retry.

[Full code & tests](readmes/coding/part-03/README.md#c215)

**Hinglish:** Concurrent same args same promise share karte hain; failure par cache delete so future retry possible.

### C216

**Generate Pascal's Triangle Rows**

**English:** Build each Pascal row from adjacent values in the previous row, keeping edge ones.

[Full code & tests](readmes/coding/part-03/README.md#c216)

**Hinglish:** First/last 1; interior previous row ke do adjacent terms sum. Requested rows collect.

### C217

**Async Left-to-Right Pipe**

**English:** Pass resolved output from each asynchronous step into the next using await.

[Full code & tests](readmes/coding/part-03/README.md#c217)

**Hinglish:** Async pipe har fn(current) ko sequentially await karta hai. Previous step ka resolved result agle step ka input banta hai.

### C218

**Find All Numbers Appearing Twice**

**English:** Use values in 1..n as indices; negate their indexed markers, reporting a value when its marker is already negative.

[Full code & tests](readmes/coding/part-03/README.md#c218)

**Hinglish:** Absolute value se index=value-1 nikalo. Marker pehle negative ho toh repeated value, warna negate karo. Input in-place mutate hota hai.

### C219

**Process Items in Async Batches**

**English:** Split items into fixed-size groups, await parallel results within each group, and append in order.

[Full code & tests](readmes/coding/part-03/README.md#c219)

**Hinglish:** Batch slice par Promise.all simultaneous mapping; next batch tab start jab current complete, output original order.

### C220

**Find All Missing Numbers in 1..N**

**English:** Identify expected numbers in 1..n not present in input using membership or marked positions.

[Full code & tests](readmes/coding/part-03/README.md#c220)

**Hinglish:** Input presence track karo; 1 se n tak absent values output list. Duplicate visits missing count alter nahi.

### C221

**Implement Prefix Trie Store**

**English:** Insert characters along nested trie nodes and mark word ends; prefix queries stop after traversed prefix.

[Full code & tests](readmes/coding/part-03/README.md#c221)

**Hinglish:** Har char child node, complete word terminal marker. Prefix exists means traversal success, exact word ke liye marker.

### C222

**Max Sum of Subarray Size K**

**English:** Use a fixed k-length rolling window to maintain maximum sum.

[Full code & tests](readmes/coding/part-03/README.md#c222)

**Hinglish:** First k sum, next value add aur outgoing subtract; har window ka largest sum compare.

### C223

**Minimum Size Subarray With Sum ≥ Target**

**English:** Expand positive-number window until sum reaches target, then shrink to minimize length.

[Full code & tests](readmes/coding/part-03/README.md#c223)

**Hinglish:** Right add; sum >=target par left remove karte hue shortest length save. No valid window contract 0.

### C224

**Sliding Window Rate Limiter**

**English:** Maintain recent timestamps per ID; discard expired ones and reject calls at the limit.

[Full code & tests](readmes/coding/part-03/README.md#c224)

**Hinglish:** Har key ke timestamps window se purane filter; count limit reach toh false, allowed par current time store.

### C225

**Fruit Into Baskets (At Most 2 Types)**

**English:** Keep a sliding window with counts of at most two value types, removing from left on third type.

[Full code & tests](readmes/coding/part-03/README.md#c225)

**Hinglish:** Fruit types frequency Map; third unique aaye toh left shrink until only two. Largest valid length.

### C226

**Resolve Task Dependency Order**

**English:** Depth-first visit each dependency before its task using visited and visiting sets; throw on a back edge.

[Full code & tests](readmes/coding/part-03/README.md#c226)

**Hinglish:** DFS mein dependency pehle resolve karo. visiting Set mein current node dobara mila toh cycle error; visited task repeat mat karo.

### C227

**Max Consecutive Ones III (Flip K Zeros)**

**English:** Count zeroes in a moving window, shrink whenever more than k zeroes require flipping.

[Full code & tests](readmes/coding/part-03/README.md#c227)

**Hinglish:** Ones streak with up to k zero flips: right expand, zeros>k par left remove, max valid window.

### C228

**Express-Style Async Middleware Runner**

**English:** Compose middleware through recursive dispatch with a guarded next callback.

[Full code & tests](readmes/coding/part-03/README.md#c228)

**Hinglish:** Middleware ctx aur next accept karta hai; await next se downstream run, repeated next same dispatch index error.

### C229

**Check Subsequence Order**

**English:** Advance subsequence pointer only when a matching character is encountered in the larger string.

[Full code & tests](readmes/coding/part-03/README.md#c229)

**Hinglish:** Main string scan, desired next char match toh pointer++. All target chars order mein mile toh true.

### C230

**Finite State Machine Runner**

**English:** Store current state and lookup an allowed next-state transition for each event.

[Full code & tests](readmes/coding/part-03/README.md#c230)

**Hinglish:** Machine initial state closure mein, event send par config[state].on[event] valid ho toh update; unknown event state same.

### C231

**Valid Palindrome After At Most 1 Deletion**

**English:** Scan inward and at first mismatch test whether skipping either offending character leaves a palindrome.

[Full code & tests](readmes/coding/part-03/README.md#c231)

**Hinglish:** Two pointers match. Ek mismatch par left+1 ya right-1 substring palindrome check; at most one deletion.

### C232

**Mini Dependency Injection Container**

**English:** Register factories in a Map and lazily cache their resolved instances.

[Full code & tests](readmes/coding/part-03/README.md#c232)

**Hinglish:** resolve key missing instance par registered factory run, result cache. Missing registration error; singleton-style simplified container.

### C233

**Backspace String Compare**

**English:** Process each string using a stack where backspace removes previous surviving character, then compare results.

[Full code & tests](readmes/coding/part-03/README.md#c233)

**Hinglish:** '#' aate hi stack pop; normal char push. End strings compare toh same edited text check.

### C234

**Dynamic URL Path Param Matcher**

**English:** Split path and pattern into segments; static segments must match and colon segments capture params.

[Full code & tests](readmes/coding/part-03/README.md#c234)

**Hinglish:** Segments ki count same chahiye; :id se parameter value capture karo. Static segment mismatch ho toh null, otherwise params object.

### C235

**Simplify Unix File Path**

**English:** Use a stack of path components, ignoring dot/empty and popping for dot-dot.

[Full code & tests](readmes/coding/part-03/README.md#c235)

**Hinglish:** Unix path split '/'; '.' ignore, '..' previous directory pop, others push. Root slash se rebuild normalized path.

### C236

**Validate Stack Push/Pop Sequences**

**English:** Simulate pushes and pop matching desired sequence items as soon as stack top agrees.

[Full code & tests](readmes/coding/part-03/README.md#c236)

**Hinglish:** Each pushed value stack par, while top equals next popped value pop. Entire sequence processed toh valid.

### C237

**Sliding Window Subarrays**

**English:** Enumerate each consecutive k-element slice; reject window sizes outside the array bounds.

[Full code & tests](readmes/coding/part-03/README.md#c237)

**Hinglish:** i=0..length-k tak k-length slices push. k<=0 ya k>length par [].

### C238

**Lemonade Change Exact Tender**

**English:** Track five- and ten-dollar bills; make change for each payment greedily with available denominations.

[Full code & tests](readmes/coding/part-03/README.md#c238)

**Hinglish:** Queue payment order maintain. 10 ke liye 5 return; 20 par 10+5 prefer else 3 five; unavailable false.

### C239

**Add Two Binary Strings**

**English:** Add binary digits from right to left with carry, building reversed result then correcting order.

[Full code & tests](readmes/coding/part-03/README.md#c239)

**Hinglish:** Last bits plus carry sum, sum%2 output bit aur floor(sum/2) carry. Dono strings aur carry finish tak.

### C240

**Assign Cookies Maximize Content Children**

**English:** Sort appetites and cookies ascending; match the smallest satisfying cookie to each child.

[Full code & tests](readmes/coding/part-03/README.md#c240)

**Hinglish:** Smallest acceptable cookie se child satisfy karo; too-small cookies skip. Har satisfied child ka count badhao, greedy maximum milega.

### C241

**Implement Practice implementation of trimString**

**English:** Remove leading and trailing whitespace with anchored regex replacements.

**Sample solution**

```js
function trimStr(s) {
  return String(s).replace(/^\s+|\s+$/g, '');
}

module.exports = { trimStr };
```

[Full code & tests](readmes/coding/part-03/README.md#c241)

**Hinglish:** Regex start/end whitespace remove; beech ke spaces preserved. String conversion se input contract.

### C242

**Can Place N Non-Adjacent Flowers**

**English:** Scan flowerbed, planting only if current and adjacent positions free; count possible placements.

[Full code & tests](readmes/coding/part-03/README.md#c242)

**Hinglish:** Empty spot aur neighbors 0/out-of-bound hon toh plant mark. Immediate adjacent future placement prevented.

### C243

**Implement String Repeat Practice implementation of**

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

[Full code & tests](readmes/coding/part-03/README.md#c243)

**Hinglish:** Loop count baar s append. Valid nonnegative integer count contract; built-in repeat ki full RangeError semantics nahi.

### C244

**Car Fleet Arrival Groups**

**English:** Sort cars by decreasing starting position and compare arrival times to the fleet in front.

[Full code & tests](readmes/coding/part-03/README.md#c244)

**Hinglish:** Target ke nearest se scan; current arrival time front fleet se late ho toh new fleet, else catch existing.

### C245

**Implement String padStart Practice implementation of**

**English:** Build enough repeated fill text, slice exact required prefix, prepend to original string.

[Full code & tests](readmes/coding/part-03/README.md#c245)

**Hinglish:** TargetLen-currentLen pad length; fill repeat until sufficient aur exact prefix slice. Nonempty fill contract.

### C246

**Transpose 2D Matrix**

**English:** Build columns as rows by reading matrix[row][column] for every coordinate.

[Full code & tests](readmes/coding/part-03/README.md#c246)

**Hinglish:** Transpose mein positions swap: new row corresponding original column. Rectangular dimension reverse ho jati hai.

### C247

**Reverse Array In-Place Without .reverse()**

**English:** Swap symmetric array positions with two pointers until they meet.

[Full code & tests](readmes/coding/part-03/README.md#c247)

**Hinglish:** Left/right end elements swap karo aur pointers andar move karo. Same array reverse ho jayegi bina reverse method ke.

### C248

**Matrix Diagonal Sum**

**English:** Sum both diagonal index positions while ensuring odd center contributes only once.

[Full code & tests](readmes/coding/part-03/README.md#c248)

**Hinglish:** Primary [i][i], secondary [i][n-1-i]. Same center index ho toh once add.

### C249

**Sum Even Numbers in Nested Array**

**English:** Recursively traverse nested arrays, accumulating only even numeric leaves.

[Full code & tests](readmes/coding/part-03/README.md#c249)

**Hinglish:** Array nested ho toh values recursively process; number divisible by 2 sum mein, others ignore.

### C250

**Flood Fill 2D Pixel Grid**

**English:** Flood-fill connected cells of the original color using traversal, marking them new color.

[Full code & tests](readmes/coding/part-03/README.md#c250)

**Hinglish:** Starting color save karo; matching four-neighbor cells nayi color se recolor. Old aur new same hon toh repeat traversal avoid.

### C251

**Count Target Value Occurrences**

**English:** Count array values strictly matching the target.

**Sample solution**

```js
function countVal(arr, target) {
  return arr.reduce((c, x) => c + (Object.is(x, target) ? 1 : 0), 0);
}

module.exports = { countVal };
```

[Full code & tests](readmes/coding/part-03/README.md#c251)

**Hinglish:** Every occurrence scan karke value===target par counter increment; nonmatches ignore.

### C252

**Max Area of Island**

**English:** Traverse each unseen land component, count its cells and retain maximum area.

[Full code & tests](readmes/coding/part-03/README.md#c252)

**Hinglish:** Four-neighbor connected 1s ko visit mark karo aur size count. Har island ka largest count area answer hai.

### C253

**Prefix All Keys in Object**

**English:** Build a new shallow object with the supplied prefix prepended to each own enumerable string key.

[Full code & tests](readmes/coding/part-03/README.md#c253)

**Hinglish:** Object.entries ke har top-level key ke aage prefix jodo. Value same reference rehti hai; nested keys change nahi.

### C254

**Sum of Left Leaves in Binary Tree**

**English:** Walk the binary tree, adding a leaf value only when it is reached as a left child.

[Full code & tests](readmes/coding/part-03/README.md#c254)

**Hinglish:** Left child leaf check (no child). Root/rightness ke leaves add nahi, remaining subtrees traverse.

### C255

**Filter Object Keys By Predicate**

**English:** Use an entry predicate to copy matching object properties into a new record.

[Full code & tests](readmes/coding/part-03/README.md#c255)

**Hinglish:** Callback key/value decide kare retain ya skip. Matching properties output mein same values.

### C256

**Check Symmetric Mirror Tree**

**English:** Check two subtrees as mirrors: left-left against right-right and left-right against right-left.

[Full code & tests](readmes/coding/part-03/README.md#c256)

**Hinglish:** Symmetry ke liye roots same value aur opposite sides mirrored; null shapes bhi match.

### C257

**Count Total Keys Across Nested Objects**

**English:** Count keys of plain records recursively; return zero for arrays and primitive values under this contract.

[Full code & tests](readmes/coding/part-03/README.md#c257)

**Hinglish:** Object keys count mein 1 add per entry aur record-valued child recurse. Arrays aur primitives ko skip karta hai.

### C258

**Root-to-Leaf Path Sum Equals Target**

**English:** Subtract node value from remaining target and accept only at a leaf with zero remainder.

[Full code & tests](readmes/coding/part-03/README.md#c258)

**Hinglish:** Root-to-leaf path mein node values target se subtract; leaf par balance zero toh true. Intermediate zero enough nahi.

### C259

**Async Retry With Fixed Delay**

**English:** Retry after a fixed timer delay until attempts are exhausted; propagate final rejection.

[Full code & tests](readmes/coding/part-03/README.md#c259)

**Hinglish:** fn fail ho toh configured delay await, phir next try. Ye fixed delay implementation hai, exponential backoff nahi.

### C260

**Kth Smallest Value in BST**

**English:** Inorder traverse BST in ascending order and identify kth visited node.

[Full code & tests](readmes/coding/part-03/README.md#c260)

**Hinglish:** Left-root-right BST sorted values deta hai. k-th visit par required smallest element.

### C261

**Async Map With Order Preservation**

**English:** Map tasks to promises and collect with Promise.all, retaining input order.

**Sample solution**

```js
async function mapAsync(arr, fn) {
  return Promise.all(arr.map((x, i) => fn(x, i)));
}

module.exports = { mapAsync };
```

[Full code & tests](readmes/coding/part-03/README.md#c261)

**Hinglish:** Async callback operations parallel start, Promise.all result input indices maintain karta hai, not completion order.

### C262

**Check Height-Balanced Binary Tree**

**English:** Compute height while detecting any subtree height difference beyond one.

[Full code & tests](readmes/coding/part-03/README.md#c262)

**Hinglish:** Recursive left/right heights compare karo. Difference ek se bada ho toh subtree unbalanced hai, failure parent tak propagate karo.

### C263

**Debounce Async Function Returning Promise**

**English:** Debounce asynchronous invocations and settle all waiters for the burst with the latest call result.

[Full code & tests](readmes/coding/part-03/README.md#c263)

**Hinglish:** Each call promise waiter register aur timer reset. Latest args se fn run, burst ke all promises same value/error receive.

### C264

**Maximum Length of Repeated Subarray**

**English:** Dynamic programming tracks matching suffix lengths for pairs of positions, retaining the maximum contiguous match.

[Full code & tests](readmes/coding/part-03/README.md#c264)

**Hinglish:** A[i]===B[j] toh diagonal previous length+1, else zero. Maximum contiguous repeated subarray length.

### C265

**Implement Stoppable Counter Timer**

**English:** Start an interval that accumulates tick numbers and clears itself at the requested limit.

[Full code & tests](readmes/coding/part-03/README.md#c265)

**Hinglish:** Timer har tick number push karta hai, count limit reach par clearInterval aur promise resolve result list.

### C266

**Delete and Earn Points**

**English:** Aggregate points by value, then apply nonadjacent-value dynamic programming to choose maximum earnings.

[Full code & tests](readmes/coding/part-03/README.md#c266)

**Hinglish:** Same values total points combine; value n pick se n-1,n+1 conflict, house robber jaisa select/skip.

### C267

**Run Initializer Once Per Key**

**English:** Memoize initializer result separately per key; future calls for that key return stored value.

[Full code & tests](readmes/coding/part-03/README.md#c267)

**Hinglish:** Map key missing par fn(key,rest) execute, stored result later reuse. Different keys independent initialize.

### C268

**Minimum Perfect Squares Summing to N**

**English:** Use dp[i] as minimum square count and minimize over subtracting each square not exceeding i.

[Full code & tests](readmes/coding/part-03/README.md#c268)

**Hinglish:** Perfect squares 1,4,9... candidate subtract; dp[i-square]+1 ka minimum. Base dp[0]=0.

### C269

**EventBus Supporting Namespace Prefix**

**English:** Store subscriptions and invoke exact or trailing-wildcard prefix matches when emitting events.

[Full code & tests](readmes/coding/part-03/README.md#c269)

**Hinglish:** Event name exact match ya prefix ending '*' ho toh callback deliver. Simple prefix matching, arbitrary glob support nahi.

### C270

**PubSub With Unsubscribe Function**

**English:** Maintain listener sets per event and return a closure removing the subscriber.

[Full code & tests](readmes/coding/part-03/README.md#c270)

**Hinglish:** Subscription Set mein callback add; returned unsubscribe callback delete karta hai. Publish registered listeners ko notification.

### C271

**Maximum Difference Between Observed Frequencies**

**English:** Count number frequencies and subtract the minimum observed frequency from the maximum.

[Full code & tests](readmes/coding/part-03/README.md#c271)

**Hinglish:** Map mein frequencies count karo, highest count minus lowest observed count return. Empty array par zero.

### C272

**Toggle Item Presence in Array**

**English:** If present remove matching items; otherwise append value to a new array.

**Sample solution**

```js
function toggleItem(arr, val) {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

module.exports = { toggleItem };
```

[Full code & tests](readmes/coding/part-03/README.md#c272)

**Hinglish:** Membership includes check; already present toh filter remove, absent toh spread se append without mutation.

### C273

**Find the Town Judge (Graph In/Out Degree)**

**English:** Count incoming and outgoing trust edges; find a person trusted by all others who trusts nobody.

[Full code & tests](readmes/coding/part-03/README.md#c273)

**Hinglish:** Judge indegree n-1 aur outdegree 0 hona chahiye. Aisa candidate mile toh label, nahi toh -1.

### C274

**Move Array Element From Index To Index**

**English:** Copy array, remove element at source index, insert it at target index with splice.

[Full code & tests](readmes/coding/part-03/README.md#c274)

**Hinglish:** Original copy karo, from index se item extract, to index par insert. Remaining values relative order retain.

### C275

**Find Center of Star Graph**

**English:** Inspect the shared endpoint in first two edges of a valid star graph.

[Full code & tests](readmes/coding/part-03/README.md#c275)

**Hinglish:** Star graph ki har edge center share karti hai; first two edges ka common vertex center.

### C276

**Group Consecutive Equal Items**

**English:** Accumulate adjacent equal values into consecutive groups, starting a new bucket when value changes.

[Full code & tests](readmes/coding/part-03/README.md#c276)

**Hinglish:** Current group ke last value se compare, equal toh same group; different toh new group. Global grouping nahi.

### C277

**Check If Path Exists in Undirected Graph**

**English:** Build undirected adjacency and perform graph traversal from source to destination.

[Full code & tests](readmes/coding/part-03/README.md#c277)

**Hinglish:** Dono directions edges store, visited nodes mark karke BFS/DFS. Destination reachable true.

### C278

**Count Connected Components (Provinces)**

**English:** Traverse each unseen node in adjacency matrix; increment component count at each starting point.

[Full code & tests](readmes/coding/part-03/README.md#c278)

**Hinglish:** Unvisited city par traversal connected cities mark, one new province count. Repeat all nodes until visited.

### C279

**Shortest Path in Binary Matrix**

**English:** BFS through open grid cells with permitted eight-direction neighbors to find shortest path length.

[Full code & tests](readmes/coding/part-03/README.md#c279)

**Hinglish:** Open start aur end validate karo, phir BFS level-wise eight neighbors visit. Destination pehli baar mile toh shortest path; impossible par -1.

### C280

**Peak Index in a Mountain Array**

**English:** Binary-search the rising and falling sides to locate mountain peak.

[Full code & tests](readmes/coding/part-03/README.md#c280)

**Hinglish:** Mid value next se smaller toh uphill -> right. Else downhill -> left incl mid. Meet at maximum.

### C281

**Generate Two-Letter Avatar Initials**

**English:** Trim and split name; use first two letters of single word or first and last initials.

[Full code & tests](readmes/coding/part-03/README.md#c281)

**Hinglish:** Single name first 2 uppercase; multi-word first word aur last word ka initial uppercase, empty returns ''.

### C282

**Single Element in a Sorted Array**

**English:** Binary-search sorted paired values where pairs shift after singleton.

[Full code & tests](readmes/coding/part-03/README.md#c282)

**Hinglish:** Mid even index ko pair boundary banao; matching pair toh singleton right, nahi toh left incl mid.

### C283

**Format Number in Indian Rupee Grouping**

**English:** Use Indian English number grouping and prepend rupee symbol.

**Sample solution**

```js
function formatInr(num) {
  return '₹' + new Intl.NumberFormat('en-IN').format(num);
}

module.exports = { formatInr };
```

[Full code & tests](readmes/coding/part-03/README.md#c283)

**Hinglish:** Intl.NumberFormat('en-IN') lakhs/crores grouping apply, '₹' prepend. Ye display formatter, currency conversion nahi.

### C284

**Arranging Coins Complete Staircase Rows**

**English:** Determine the largest k with triangular coin count k(k+1)/2 not exceeding available coins.

[Full code & tests](readmes/coding/part-03/README.md#c284)

**Hinglish:** Row lengths 1..k ka sum triangular number. Coins enough hone wale maximum complete rows calculate.

### C285

**Collect All Values for a Deep Key**

**English:** Recursively visit nested records and arrays, gathering each property value with the target key.

[Full code & tests](readmes/coding/part-03/README.md#c285)

**Hinglish:** Object entries mein target key equality par value collect, child objects/arrays recurse. Multiple matches output.

### C286

**Check If N and Its Double Exist**

**English:** Use membership tracking to find two distinct positions whose values are double/half of each other.

[Full code & tests](readmes/coding/part-03/README.md#c286)

**Hinglish:** Current x ke liye prior 2*x ya x/2 check, then current add. Two zeroes special valid pair.

### C287

**Sort Numeric Array Descending Safely**

**English:** Sort a copied numeric array with descending comparator.

**Sample solution**

```js
function sortDesc(arr) {
  return [...arr].sort((a, b) => b - a);
}

module.exports = { sortDesc };
```

[Full code & tests](readmes/coding/part-03/README.md#c287)

**Hinglish:** b-a comparator se high-to-low numerical order; copy use karke source untouched.

### C288

**Array Intersection With Frequencies**

**English:** Count frequencies of one array and consume a count for every match from the other.

[Full code & tests](readmes/coding/part-03/README.md#c288)

**Hinglish:** Duplicate common values min frequency tak retain. Match par count decrement, zero par skip.

### C289

**Find Nth Largest Unique Number**

**English:** Deduplicate numbers, sort descending and return the requested distinct rank.

**Sample solution**

```js
function nthLargest(arr, n) {
  const u = Array.from(new Set(arr)).sort((a, b) => b - a);
  return u[n - 1] ?? null;
}

module.exports = { nthLargest };
```

[Full code & tests](readmes/coding/part-03/README.md#c289)

**Hinglish:** Set se unique numbers banao, descending sort aur n-th distinct index n-1 choose karo. Invalid rank contract alag hai.

### C290

**Ransom Note Letter Budget**

**English:** Count available characters and decrement when constructing the requested note; fail on insufficient supply.

[Full code & tests](readmes/coding/part-03/README.md#c290)

**Hinglish:** Magazine letters ki frequency count karo, note ke each letter par available count decrease. Missing count zero ho toh false.

### C291

**Digital Root (Repeated Digit Sum)**

**English:** Use the arithmetic digital-root identity 1+((n-1)%9) for positive integers, with zero handled separately.

**Sample solution**

```js
function digitalRoot(n) {
  if (n === 0) return 0;
  return 1 + ((n - 1) % 9);
}

module.exports = { digitalRoot };
```

[Full code & tests](readmes/coding/part-03/README.md#c291)

**Hinglish:** Digits repeated sum ka equivalent remainder-9 formula hai. n=0 par 0; positive n ke liye 1+((n-1)%9).

### C292

**Count Jewels Inside Stones**

**English:** Build Set of jewel symbols and count each matching stone occurrence.

[Full code & tests](readmes/coding/part-03/README.md#c292)

**Hinglish:** Jewel types ko Set mein rakho, stones scan karo. Har matching stone par count increment, duplicate occurrences included hain.

### C293

**Fast Integer Power (x^n)**

**English:** Exponentiation by squaring halves exponent and multiplies selected powers; invert for negative exponent.

[Full code & tests](readmes/coding/part-03/README.md#c293)

**Hinglish:** Power binary decomposition se repeatedly square base; odd exponent par product multiply. Negative power reciprocal.

### C294

**Classic FizzBuzz Sequence**

**English:** Generate integers 1 through n, preferring divisibility by both 3 and 5, then individual rules.

[Full code & tests](readmes/coding/part-03/README.md#c294)

**Hinglish:** 15 ke multiples FizzBuzz, 3 ke Fizz, 5 ke Buzz; warna numeric string. Combined check pehle karna zaroori hai.

### C295

**Count Primes Strictly Less Than N**

**English:** Use sieve marking multiples of primes below n, then count unmarked candidates.

[Full code & tests](readmes/coding/part-03/README.md#c295)

**Hinglish:** 2 se prime candidates, each prime multiples composite mark. n strictly exclude, remaining count primes.

### C296

**Remove All Adjacent Duplicate Chars**

**English:** Use stack to cancel adjacent equal characters, including new adjacency formed after removals.

[Full code & tests](readmes/coding/part-03/README.md#c296)

**Hinglish:** Current char top equal ho toh pop pair; otherwise push. End stack join after all cascading removals.

### C297

**Check Ugly Number (Only Factors 2, 3, 5)**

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

[Full code & tests](readmes/coding/part-03/README.md#c297)

**Hinglish:** Allowed prime factors remove karte jao, final n=1 ugly number. Nonpositive false.

### C298

**Implement Split Utility Without Regex**

**English:** Find successive separator positions with indexOf and slice segments, handling empty separator separately.

[Full code & tests](readmes/coding/part-03/README.md#c298)

**Hinglish:** Regex ke bina separator search, previous index se match tak substring push. Match missing par remainder; empty separator spread.

### C299

**Check Power of Three**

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

[Full code & tests](readmes/coding/part-03/README.md#c299)

**Hinglish:** n>0 and divisible by 3 toh n/=3 repeat. Remaining 1 power of three, other false.

### C300

**Convert Flat Array With parentId To Tree**

**English:** Create all ID-indexed nodes first, then attach children to parents and collect root objects.

[Full code & tests](readmes/coding/part-03/README.md#c300)

**Hinglish:** Pehle har id ke liye node aur empty children banao; parentId se child attach karo. Null parentId root list mein jata hai.

### C301

**Count Pairs With Difference K**

**English:** Inspect every distinct index pair i<j and count absolute differences equal to k.

[Full code & tests](readmes/coding/part-04/README.md#c301)

**Hinglish:** Nested loop har pair once visit karta hai; abs(nums[i]-nums[j])===k par count++. Quadratic sample solution.

### C302

**Flatten Tree Into Preorder Array**

**English:** Recursively visit each node before its children and append its value in preorder.

[Full code & tests](readmes/coding/part-04/README.md#c302)

**Hinglish:** Parent pehle output, phir children recursive order. Tree flatten se traversal sequence milti hai.

### C303

**Check Monotonic Array**

**English:** Track whether adjacent elements remain nondecreasing or nonincreasing; accept either.

[Full code & tests](readmes/coding/part-04/README.md#c303)

**Hinglish:** Increasing aur decreasing flags rakho; adjacent relation opposite ho toh flag false. Equal values dono directions allow.

### C304

**Find Largest Lucky Integer in Array**

**English:** Count integer frequencies, and select the largest value equal to its own count.

[Full code & tests](readmes/coding/part-04/README.md#c304)

**Hinglish:** Frequency Map mein n ka count n ho toh lucky; largest such number track, no match -1.

### C305

**Closures Countdown Stepper**

**English:** Close over the current counter; return and decrement until zero, then remain zero.

**Sample solution**

```js
function countdownFrom(n) {
  let cur = n;
  return () => (cur > 0 ? cur-- : 0);
}

module.exports = { countdownFrom };
```

[Full code & tests](readmes/coding/part-04/README.md#c305)

**Hinglish:** Factory n capture karti hai; each call current number return aur decrement. Zero reach ke baad zero hi.

### C306

**Maximum Units on a Truck (Greedy)**

**English:** Sort box types by units per box descending and greedily fill remaining truck capacity.

[Full code & tests](readmes/coding/part-04/README.md#c306)

**Hinglish:** Per-box units highest first choose karo, remaining capacity tak boxes load. Greedy total units maximize karta hai.

### C307

**Scoped Auto-Incrementing ID Maker**

**English:** Capture a private incrementing counter and return prefix plus incremented number per call.

**Sample solution**

```js
function idMaker(prefix = 'id') {
  let n = 0;
  return () => prefix + '_' + ++n;
}

module.exports = { idMaker };
```

[Full code & tests](readmes/coding/part-04/README.md#c307)

**Hinglish:** Closure mein n private state; next call ++n se prefix_1, prefix_2, etc. Separate factory independent.

### C308

**Minimum Time Visiting All 2D Points**

**English:** Sum Chebyshev distance max(abs(dx),abs(dy)) for each consecutive point.

[Full code & tests](readmes/coding/part-04/README.md#c308)

**Hinglish:** Diagonal movement x/y simultaneously cover karta hai, time max(dx,dy). Har adjacent points ka total add.

### C309

**Search Nested Objects For Predicate Match**

**English:** Test current value first, then recursively search nested values until a predicate match appears.

[Full code & tests](readmes/coding/part-04/README.md#c309)

**Hinglish:** DFS mein current object pred satisfy toh return; otherwise children search. No match null (null sentinel contract).

### C310

**Running Prefix Sum of 1D Array**

**English:** Maintain running total and append it for every encountered element.

**Sample solution**

```js
function runningSum(nums) {
  let s = 0;
  return nums.map((x) => (s += x));
}

module.exports = { runningSum };
```

[Full code & tests](readmes/coding/part-04/README.md#c310)

**Hinglish:** Har number accumulator mein add aur current sum output; i-th result first i+1 numbers ka prefix total.

### C311

**Format Milliseconds to `mm:ss`**

**English:** Convert milliseconds to whole seconds, split minutes and seconds, and zero-pad both fields.

[Full code & tests](readmes/coding/part-04/README.md#c311)

**Hinglish:** ms/1000 floor, totalSeconds/60 floor minutes aur %60 seconds. Dono 2-digit minimum padding.

### C312

**Kids With Greatest Number of Candies**

**English:** Find highest initial candy count and compare every child's candies plus extra against it.

[Full code & tests](readmes/coding/part-04/README.md#c312)

**Hinglish:** Original max candies determine, each current+extra >= max par true, otherwise false. Extra hypothetical per child.

### C313

**Symmetric Difference Between Arrays**

**English:** Return unique values that occur in one input but not the other.

[Full code & tests](readmes/coding/part-04/README.md#c313)

**Hinglish:** A aur B ke Set differences concatenate; dono mein common items exclude, unique result order stable by implementation.

### C314

**Shuffle Array `[x1..xn, y1..yn]` Interleaved**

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

[Full code & tests](readmes/coding/part-04/README.md#c314)

**Hinglish:** i from 0..n-1, x_i aur nums[i+n] push. x1..xn,y1..yn se alternating pairs.

### C315

**Toggle All Booleans in Config Object**

**English:** Map each own top-level boolean property to its negation; copy other values unchanged.

[Full code & tests](readmes/coding/part-04/README.md#c315)

**Hinglish:** Config entries iterate; typeof boolean ho toh !v. Baaki values same, deep traversal is implementation mein nahi.

### C316

**Richest Customer Wealth in 2D Matrix**

**English:** Sum each customer's account row and keep highest row total.

**Sample solution**

```js
function maximumWealth(accounts) {
  return Math.max(0, ...accounts.map((r) => r.reduce((a, b) => a + b, 0)));
}

module.exports = { maximumWealth };
```

[Full code & tests](readmes/coding/part-04/README.md#c316)

**Hinglish:** 2D accounts mein each row wealth sum, maximum compare. Input row components total one customer.

### C317

**Number of Identical Good Pairs**

**English:** Count equal-value index pairs, either directly or from frequency contributions.

[Full code & tests](readmes/coding/part-04/README.md#c317)

**Hinglish:** Same value ke prior occurrences jitne naye equal pairs current index se bante hain. Count unordered i<j pairs.

### C318

**Parse HTTP Cookie String Into Object**

**English:** Split cookie pairs on semicolons and first equals, decode valid encoded values and preserve malformed encoding.

[Full code & tests](readmes/coding/part-04/README.md#c318)

**Hinglish:** Cookie key/value segments trim; decodeURIComponent try, invalid percent text retain. Null-prototype dictionary; auth parser nahi.

### C319

**Check If Sentence Is Pangram**

**English:** Collect lowercase English alphabet characters and test whether all 26 occur.

**Sample solution**

```js
function checkIfPangram(s) {
  return new Set(s.toLowerCase().replace(/[^a-z]/g, '')).size === 26;
}

module.exports = { checkIfPangram };
```

[Full code & tests](readmes/coding/part-04/README.md#c319)

**Hinglish:** Sentence lowercase karke letters Set mein. Unique 26 a-z hon toh pangram, punctuation irrelevant.

### C320

**Reverse Only Alphabetical Letters**

**English:** Use two pointers to swap only alphabetic characters while keeping other positions fixed.

[Full code & tests](readmes/coding/part-04/README.md#c320)

**Hinglish:** Left/right non-letter skip; letters swap. Digits/punctuation original indices par unchanged.

### C321

**In-Memory Batch Buffer With Flush**

**English:** Buffer incoming items, emit a saved batch on reaching capacity, and flush any remainder.

[Full code & tests](readmes/coding/part-04/README.md#c321)

**Hinglish:** Push buffer mein add; size limit par flushed list mein chunk save aur reset. flush leftover partial batch bhi collect.

### C322

**Check String Rotation Match**

**English:** Require equal lengths and check if goal occurs as substring inside s+s.

**Sample solution**

```js
function rotateString(s, goal) {
  return s.length === goal.length && (s + s).includes(goal);
}

module.exports = { rotateString };
```

[Full code & tests](readmes/coding/part-04/README.md#c322)

**Hinglish:** Rotation cut-and-join ko doubled string mein substring represent kar sakte hain. Length same required.

### C323

**Implement O(1) MinStack Helper**

**English:** Keep parallel value and running-minimum stacks so min reads last running minimum.

[Full code & tests](readmes/coding/part-04/README.md#c323)

**Hinglish:** Push value aur min(previousMin,v) store; pop dono. min current stack ka smallest O(1).

### C324

**Detect Capital Usage Validity**

**English:** Validate capitalization as all uppercase, all lowercase, or only first letter uppercase.

[Full code & tests](readmes/coding/part-04/README.md#c324)

**Hinglish:** Word ke teen valid patterns check; mixed uppercase in middle invalid.

### C325

**Count Odd Numbers in Interval Range**

**English:** Count integers in inclusive interval whose remainder parity is odd, via boundary-aware arithmetic.

**Sample solution**

```js
function countOdds(low, high) {
  return Math.floor((high + 1) / 2) - Math.floor(low / 2);
}

module.exports = { countOdds };
```

[Full code & tests](readmes/coding/part-04/README.md#c325)

**Hinglish:** Odd values har second integer par hote hain. Low/high bounds include karke odd count calculate.

### C326

**Fixed-Size Circular Ring Buffer**

**English:** Keep items in arrival order, evict oldest when full, and return copied contents.

[Full code & tests](readmes/coding/part-04/README.md#c326)

**Hinglish:** Capacity par shift oldest, new item push. items() snapshot copy deta hai; actual circular indices implementation nahi.

### C327

**Excel Sheet Column Title to Number**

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

[Full code & tests](readmes/coding/part-04/README.md#c327)

**Hinglish:** Accumulator acc*26 + letterValue; 'AA'=1*26+1=27. Excel labels zero-free digits use karte hain.

### C328

**Mini Reactive Observable Stream**

**English:** Construct chainable map/filter wrappers over arrays; subscribe iterates final values.

[Full code & tests](readmes/coding/part-04/README.md#c328)

**Hinglish:** map/filter transformed array se new wrapper return; subscribe final values callback ko deliver. Simplified eager Observable, async stream nahi.

### C329

**Hamming Distance Between Two Integers**

**English:** XOR two bounded integers, then count set bits representing differing positions.

[Full code & tests](readmes/coding/part-04/README.md#c329)

**Hinglish:** Different bit par XOR 1 deta hai. Set-bit count Hamming distance, 32-bit domain constraint.

### C330

**Kebab & Space String to camelCase**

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

[Full code & tests](readmes/coding/part-04/README.md#c330)

**Hinglish:** Kebab/space separators hata ke next letter capital karo. First segment ka normalized form retain.

### C331

**Sort Array By Even-Odd Parity**

**English:** Group evens and odds so evens appear first, retaining appropriate group-order contract.

**Sample solution**

```js
function sortArrayByParity(nums) {
  return [...nums.filter((x) => x % 2 === 0), ...nums.filter((x) => x % 2 !== 0)];
}

module.exports = { sortArrayByParity };
```

[Full code & tests](readmes/coding/part-04/README.md#c331)

**Hinglish:** Parity check n%2===0. Evens first, odds afterward; sorting by value required nahi.

### C332

**Convert camelCase/Space to kebab-case**

**English:** Insert separators at camel transitions and spaces, lowercase, and normalize into kebab case.

[Full code & tests](readmes/coding/part-04/README.md#c332)

**Hinglish:** Camel boundary aur whitespace ko hyphens mein convert, lower-case se URL-style words.

### C333

**Count Indices Differing From Sorted Order**

**English:** Sort a copy and count positions whose original values differ from sorted arrangement.

[Full code & tests](readmes/coding/part-04/README.md#c333)

**Hinglish:** Expected sorted copy; i par original !== sorted toh mismatch count. Source order intact.

### C334

**Maximum Product of Two Elements**

**English:** Identify two largest elements and compute product after subtracting one from each under positive-value contract.

[Full code & tests](readmes/coding/part-04/README.md#c334)

**Hinglish:** Largest two values choose karke (max1-1)*(max2-1) calculate; sorted or scan approach.

### C335

**Validate 10-Digit Indian Mobile Number**

**English:** Strip non-digits and accepted prefix, then test ten digits beginning 6–9; format validation only.

[Full code & tests](readmes/coding/part-04/README.md#c335)

**Hinglish:** Phone text normalize karke 91/0 prefix eligible case remove. Ten-digit pattern check; actual ownership/delivery verification nahi.

### C336

**Find Highest Altitude Prefix Max**

**English:** Accumulate altitude gains from zero and track maximum altitude reached.

[Full code & tests](readmes/coding/part-04/README.md#c336)

**Hinglish:** Starting altitude 0, each gain add. Har step par max altitude update incl initial zero.

### C337

**Count Non-Overlapping Substrings**

**English:** Search substring from current cursor; after match advance by substring length to prevent overlap.

[Full code & tests](readmes/coding/part-04/README.md#c337)

**Hinglish:** indexOf match position; count++ aur cursor match+sub.length. Empty substring explicitly zero.

### C338

**Sum of All Odd-Length Subarrays**

**English:** For index i, (i+1)*(n-i) subarrays contain it; ceil(half) of those have odd length, so multiply by the contribution.

[Full code & tests](readmes/coding/part-04/README.md#c338)

**Hinglish:** Har element kitne subarrays mein present hai count=(i+1)*(n-i). Odd length contribution ceil(count/2)*value, sab add karo.

### C339

**Sum All Numbers Between A and B**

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

[Full code & tests](readmes/coding/part-04/README.md#c339)

**Hinglish:** lo=min aur hi=max, count=hi-lo+1. Sum count*(lo+hi)/2 without loop.

### C340

**Minimum Operations to Make Array Strictly Increasing**

**English:** Ensure each next value is at least previous+1; add required increments and track adjusted value.

[Full code & tests](readmes/coding/part-04/README.md#c340)

**Hinglish:** Strict increasing means current>previous. Nahi toh current ko prev+1 tak badhao, difference operations count.

### C341

**Merge Multiple Arrays Sorted Unique**

**English:** Combine values across arrays, remove duplicates and numeric-sort ascending.

**Sample solution**

```js
function mergeUniqueSorted(...arrays) {
  return Array.from(new Set(arrays.flat())).sort((a, b) => a - b);
}

module.exports = { mergeUniqueSorted };
```

[Full code & tests](readmes/coding/part-04/README.md#c341)

**Hinglish:** Arrays flatten karke Set mein unique values lo aur a-b sort karo. Source arrays unchanged, output sorted hai.

### C342

**Maximum Nesting Depth of Parentheses**

**English:** Increase depth on opening parenthesis, decrease on closing, retain deepest count.

[Full code & tests](readmes/coding/part-04/README.md#c342)

**Hinglish:** Opening bracket '(' par depth+1, ')' par depth-1. Maximum depth track karo; valid syntax assumption separately defined hai.

### C343

**Resolve Object Values Async**

**English:** Await every property value through parallel entries and rebuild object from resolved pairs.

[Full code & tests](readmes/coding/part-04/README.md#c343)

**Hinglish:** Object.entries map async [key,await value], Promise.all complete par fromEntries. Key-value association preserved.

### C344

**Count Items Matching Filter Rule**

**English:** Resolve the selected field according to the exercise's rule key and count matching values.

[Full code & tests](readmes/coding/part-04/README.md#c344)

**Hinglish:** Each item ka requested property compare ruleValue se; exactly match par count++. Other properties don't affect.

### C345

**Check If Two String Arrays Equal**

**English:** Join the array segments into strings and compare the concatenated values.

**Sample solution**

```js
function arrayStringsAreEqual(w1, w2) {
  return w1.join('') === w2.join('');
}

module.exports = { arrayStringsAreEqual };
```

[Full code & tests](readmes/coding/part-04/README.md#c345)

**Hinglish:** Segment boundaries matter nahi: ['ab','c'] aur ['a','bc'] dono 'abc', equality true.

### C346

**Replace Target Value Deeply in JSON Tree**

**English:** Recursively copy JSON-like arrays/objects and substitute matching leaf values.

[Full code & tests](readmes/coding/part-04/README.md#c346)

**Hinglish:** Target primitive match par replacement, arrays/records recurse. Original tree mutate nahi, unmatched values remain.

### C347

**Truncate Sentence To K Words**

**English:** Split sentence into words and take first k, joining as one space-separated string.

**Sample solution**

```js
function truncateSentence(s, k) {
  return s.split(' ').slice(0, k).join(' ');
}

module.exports = { truncateSentence };
```

[Full code & tests](readmes/coding/part-04/README.md#c347)

**Hinglish:** Words split, slice(0,k) aur join. Sentence suffix discard; character-length truncation different hai.

### C348

**Implement Pull-Based Next Stepper**

**English:** Capture current value and return an iterator-like record per call until exclusive end.

[Full code & tests](readmes/coding/part-04/README.md#c348)

**Hinglish:** Closure cur start se increment step. cur>=end par done true/value null, otherwise current emit. Positive step assumed.

### C349

**Reconstruct Shuffled Indexed Sentence**

**English:** Sort tokens by their final single-digit position, strip each trailing digit, then join in sorted order.

[Full code & tests](readmes/coding/part-04/README.md#c349)

**Hinglish:** Each word ka last digit index compare karke sort; suffix hatao aur join. Single-digit positions ka contract hai.

### C350

**List All Leaf Key Paths**

**English:** Walk nested records building dot-separated prefixes; treat arrays and primitive values as terminal leaves.

[Full code & tests](readmes/coding/part-04/README.md#c350)

**Hinglish:** Each property path parent.key bana kar recurse. Leaf ya array reached toh path output, empty record no leaf.

### C351

**Replace Digits With Shifted Characters**

**English:** Copy even-position letters and replace each following digit with previous letter shifted by that digit.

[Full code & tests](readmes/coding/part-04/README.md#c351)

**Hinglish:** 'a1' mein a retain, digit 1 ko a+1=b se replace. Character code arithmetic pair-based contract.

### C352

**Debounce With Manual Flush Method**

**English:** Save latest arguments with debounce timeout; flush cancels pending timer and invokes immediately.

[Full code & tests](readmes/coding/part-04/README.md#c352)

**Hinglish:** Calls timer reset aur args save. flush pending ho toh clear timeout, latest fn ek baar immediately run.

### C353

**Remove Adjacent Opposite-Case Pairs**

**English:** Use a stack to cancel adjacent same-letter pairs with opposite case, then join survivors.

[Full code & tests](readmes/coding/part-04/README.md#c353)

**Hinglish:** Top aur current same lowercase but different original case ho toh pop; cascading pairs bhi remove.

### C354

**Retry Only When Predicate Allows**

**English:** Retry only while failure predicate approves and retry budget remains; otherwise throw.

[Full code & tests](readmes/coding/part-04/README.md#c354)

**Hinglish:** Catch mein shouldRetry(error) aur max attempts check. Dono allowed tab retry, nahi toh original error propagate.

### C355

**Count Strings Using Allowed Alphabet**

**English:** Build Set of allowed characters and count words whose every character belongs to it.

[Full code & tests](readmes/coding/part-04/README.md#c355)

**Hinglish:** Each word ke har letter allowed Set mein hona chahiye. Ek disallowed letter word reject.

### C356

**Throttle Preserving Final Trailing Call**

**English:** Invoke leading call immediately; while throttled retain latest trailing arguments and replay on next slot.

[Full code & tests](readmes/coding/part-04/README.md#c356)

**Hinglish:** Gate busy par latest args overwrite; timer tick queued call run kar sakta hai and gate next interval extend. Idle par release.

### C357

**Find Final Destination City**

**English:** Collect cities with outgoing paths, then find destination that never appears as a source.

[Full code & tests](readmes/coding/part-04/README.md#c357)

**Hinglish:** All source cities Set banao, destination list mein absent source city terminal destination hai.

### C358

**Max 'balloon' Instances From Text**

**English:** Count text letters and calculate minimum available quotient for required balloon character counts.

[Full code & tests](readmes/coding/part-04/README.md#c358)

**Hinglish:** b,a,n single; l,o double required. Frequencies se min(b,a,n,floor(l/2),floor(o/2)) word count.

### C359

**Credit Card Luhn Checksum Validator**

**English:** Apply Luhn alternating doubling from the right, subtract nine from doubled digits over nine, test sum modulo ten.

[Full code & tests](readmes/coding/part-04/README.md#c359)

**Hinglish:** Rightmost se alternate digits double, >9 toh -9. Sum divisible by 10 checksum passes, actual card validity/payment nahi.

### C360

**Check Three Points Are Non-Collinear**

**English:** Compute cross product of vectors between three points; nonzero implies noncollinearity.

[Full code & tests](readmes/coding/part-04/README.md#c360)

**Hinglish:** Cross product (x2-x1)*(y3-y1)-(y2-y1)*(x3-x1) zero ho toh straight line. Nonzero par three points collinear nahi.

### C361

**Subtract Sum From Product of Digits**

**English:** Extract digits and calculate their product minus sum.

[Full code & tests](readmes/coding/part-04/README.md#c361)

**Hinglish:** Number decimal digits loop, product multiply each digit aur sum add. Output product-sum.

### C362

**Maximum Distance Between Adjacent 1 Bits**

**English:** Inspect positions of set bits and retain largest distance between consecutive ones.

[Full code & tests](readmes/coding/part-04/README.md#c362)

**Hinglish:** Binary representation scan; previous 1 index remember, next 1 par gap calculate. Largest adjacent set-bit distance.

### C363

**Parse Single CSV Row Respecting Quotes**

**English:** Parse comma-separated fields with a quoted-state flag, treating doubled quotes as escapes.

[Full code & tests](readmes/coding/part-04/README.md#c363)

**Hinglish:** Quoted segment mein comma literal; doubled quote single quote character. Closing quote/invalid syntax verify, trailing empty field retain.

### C364

**Distribute Candies Max Variety**

**English:** Maximize distinct candy types subject to half-total share, using Set cardinality.

**Sample solution**

```js
function distributeCandies(candyType) {
  return Math.min(new Set(candyType).size, candyType.length / 2);
}

module.exports = { distributeCandies };
```

[Full code & tests](readmes/coding/part-04/README.md#c364)

**Hinglish:** Unique candy types count aur maximum n/2 candies allowed; smaller value max variety.

### C365

**Parse Key-Value Config String**

**English:** Split text into lines, ignore blank/comments, parse first equals into key and value.

[Full code & tests](readmes/coding/part-04/README.md#c365)

**Hinglish:** Line trim; '#' comment skip. First '=' se key aur remaining value split, whitespace trim. Trusted simple config parser.

### C366

**Longest Harmonious Subsequence**

**English:** Count frequencies and maximize combined count for value v and v+1 when both exist.

[Full code & tests](readmes/coding/part-04/README.md#c366)

**Hinglish:** Harmonious subsequence max-min exactly 1. Frequency Map mein adjacent values ke counts sum ka maximum.

### C367

**Validate IPv4 Address Format**

**English:** Require four decimal parts, reject leading zeros except zero, and validate 0–255 range.

[Full code & tests](readmes/coding/part-04/README.md#c367)

**Hinglish:** IPv4 dot split exactly 4; digit syntax no extra leading zeros, each <=255. Network ownership validation nahi.

### C368

**Shortest Subarray Matching Array Degree**

**English:** Track first/last positions and occurrence count per value; choose smallest span among max-frequency values.

[Full code & tests](readmes/coding/part-04/README.md#c368)

**Hinglish:** Degree highest frequency. Same degree wale each value ke first-last span min select, shortest subarray ka length.

### C369

**Validate 3 or 6 Digit Hex Color Code**

**English:** Match leading hash with exactly three or six hexadecimal characters under the specified color format.

**Sample solution**

```js
function isHexColor(s) {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(s));
}

module.exports = { isHexColor };
```

[Full code & tests](readmes/coding/part-04/README.md#c369)

**Hinglish:** Hash ke baad exactly 3 ya 6 hex digits regex se verify karo. CSS named colors aur alpha variants is contract mein nahi.

### C370

**Array Partition Maximizing Pair Minimums**

**English:** Sort array and sum smaller value of each adjacent pair to maximize total pair minima.

[Full code & tests](readmes/coding/part-04/README.md#c370)

**Hinglish:** Ascending sort ke positions 0,2,4,... pair min. Adjacent pairing greedy maximum min sum.

### C371

**Compact Count Formatter (1.2K / 3.4M)**

**English:** Scale counts at thousand/million thresholds and round to one decimal, otherwise output original number text.

[Full code & tests](readmes/coding/part-04/README.md#c371)

**Hinglish:** 1000 se upar K aur million se upar M unit choose karo. One decimal tak rounded display hai, exact raw count nahi.

### C372

**Baseball Game Score Stack**

**English:** Simulate score operations: numeric push, plus last two sum, double last, cancel last; sum stack.

[Full code & tests](readmes/coding/part-04/README.md#c372)

**Hinglish:** Baseball record history stack use karo. C pop, D top double, '+' last two add, final valid scores sum.

### C373

**Crawler Log Folder Depth**

**English:** Track folder depth, parent navigation reducing depth but never below root, stay ignored.

[Full code & tests](readmes/coding/part-04/README.md#c373)

**Hinglish:** ../ par depth reduce but zero se neeche nahi, ./ same, child par increase. Root tak required operations current depth hai.

### C374

**Max Score Splitting Binary String**

**English:** For each valid split between characters, maximize left zero count plus right one count.

[Full code & tests](readmes/coding/part-04/README.md#c374)

**Hinglish:** Split both nonempty. Left move par zero count add, right se removed one subtract, best score.

### C375

**Min Flips for Alternating Binary String**

**English:** Compare with alternating 0101 and 1010 patterns and take smaller mismatch count.

[Full code & tests](readmes/coding/part-04/README.md#c375)

**Hinglish:** Binary string ko 0101 aur 1010 patterns se compare karo. Har mismatch ek flip; dono counts ka minimum answer.

### C376

**Count Vowel Strings in Range**

**English:** Count selected-range words whose first and last letter both belong to lowercase vowel set.

[Full code & tests](readmes/coding/part-04/README.md#c376)

**Hinglish:** Indices l..r inclusive, w[0] aur last char vowels hon toh count++. Middle letters irrelevant.

### C377

**Implement Array-Backed Min Priority Queue**

**English:** Maintain array-backed min heap using bubble-up on push and sift-down on pop.

[Full code & tests](readmes/coding/part-04/README.md#c377)

**Hinglish:** New item end aur parent se swap until heap valid. Pop root minimum, last root par move aur smaller child se sift.

### C378

**Sum of Unique Elements**

**English:** Count frequencies, then sum values occurring exactly once.

[Full code & tests](readmes/coding/part-04/README.md#c378)

**Hinglish:** Frequency Map banao, count===1 wale numbers add; duplicate group total omit.

### C379

**Implement Bounded Call History Ring**

**English:** Append call records and drop oldest when capacity exceeded; return a copy of recent history.

[Full code & tests](readmes/coding/part-04/README.md#c379)

**Hinglish:** Bounded history array mein log add, length>cap toh shift. recent() copy, older records discarded.

### C380

**Element Sum Minus Digit Sum**

**English:** Sum original array values and total of their decimal digits, then return absolute difference.

[Full code & tests](readmes/coding/part-04/README.md#c380)

**Hinglish:** Element sum alag; each number ke digits add karke digit sum. Dono difference absolute.

### C381

**Left and Right Sum Differences**

**English:** Maintain prefix total and derive suffix total, storing absolute left/right sum difference per index.

[Full code & tests](readmes/coding/part-04/README.md#c381)

**Hinglish:** Total sum available; right=total-left-current. abs(left-right) output aur left update.

### C382

**Invert Object Mapping Key -> Array of Tags**

**English:** For each original key and its tag list, append that key to the tag's output group.

[Full code & tests](readmes/coding/part-04/README.md#c382)

**Hinglish:** Reverse mapping: category->tags list ko tag->categories list mein convert. Shared tag multiple keys collect.

### C383

**Buy Two Chocolates Leaving Non-Negative Money**

**English:** Find two smallest prices; buy if their sum fits money, otherwise retain all money.

[Full code & tests](readmes/coding/part-04/README.md#c383)

**Hinglish:** Cheapest two chocolates choose, total<=money toh remaining money-total; warna full amount return.

### C384

**K Weakest Rows in Binary Matrix**

**English:** Count soldiers per row and sort row indices by count then original index.

[Full code & tests](readmes/coding/part-04/README.md#c384)

**Hinglish:** Rows ki 1s count, weakness ascending and tie smaller row index. First k indices output.

### C385

**Build Numeric Frequency Histogram By Bucket Size**

**English:** Map every value to bucket lower bound floor(value/size)*size and increment count.

[Full code & tests](readmes/coding/part-04/README.md#c385)

**Hinglish:** Bucket boundaries fixed size; negative numbers floor correctly lower range. Every count bucket key mein.

### C386

**Count Negative Numbers in Sorted Matrix**

**English:** Scan from upper-right corner of a nonincreasing matrix; a negative cell means all cells below in that column are negative.

[Full code & tests](readmes/coding/part-04/README.md#c386)

**Hinglish:** Top-right se scan. Negative mila toh neeche remaining rows ka count add aur left move; nonnegative par down move.

### C387

**Compute Weighted Average Value**

**English:** Compute weighted value sum divided by total weight, returning zero for zero total weight and two-decimal rounding.

[Full code & tests](readmes/coding/part-04/README.md#c387)

**Hinglish:** Sum(v*w)/sum(w) se weighted measure calculate karo. Total weight zero ho toh zero; otherwise 2 decimal rounding.

### C388

**Check Toeplitz Diagonal Matrix**

**English:** Compare each nonfirst-row/nonfirst-column element to its upper-left diagonal neighbor.

[Full code & tests](readmes/coding/part-04/README.md#c388)

**Hinglish:** Toeplitz mein down-right diagonals same value hote hain. m[r][c] !== m[r-1][c-1] toh false.

### C389

**Lucky Numbers in Matrix (Min Row, Max Col)**

**English:** Calculate each row minimum and each column maximum; return values satisfying both in the defined distinct-value domain.

[Full code & tests](readmes/coding/part-04/README.md#c389)

**Hinglish:** Row mins nikalo aur column maxima check. Dono sets common value lucky number (distinct input assumption).

### C390

**Sliding Window Average Array**

**English:** Maintain rolling sum of last k numbers and report rounded average for each complete window.

[Full code & tests](readmes/coding/part-04/README.md#c390)

**Hinglish:** Right element add aur index>=k par outgoing subtract; full k window sum/k ko two decimal round.

### C391

**Compute Island Perimeter in Grid**

**English:** Count four boundary edges per land cell minus shared interior edges.

[Full code & tests](readmes/coding/part-04/README.md#c391)

**Hinglish:** Har land cell chaar edges deta hai; neighboring land ke shared edges remove karo. Water ya boundary wali sides perimeter mein.

### C392

**Reshape Matrix Dimensions Safely**

**English:** Check total element counts match, then map flattened elements into target row/column dimensions; otherwise return original.

[Full code & tests](readmes/coding/part-04/README.md#c392)

**Hinglish:** Old rows*cols equals required dimensions ho toh flatten and chunk; mismatch original matrix return.

### C393

**Maximum Words Found in Sentences**

**English:** Split each sentence into words and retain maximum count.

**Sample solution**

```js
function mostWordsFound(sentences) {
  return Math.max(0, ...sentences.map((s) => s.trim().split(/\s+/).length));
}

module.exports = { mostWordsFound };
```

[Full code & tests](readmes/coding/part-04/README.md#c393)

**Hinglish:** Har sentence ka word count calculate, largest compare. Input whitespace contract matter karta hai.

### C394

**Goal Parser Interpretation**

**English:** Replace '()' with o and '(al)' with al, leaving G tokens untouched.

**Sample solution**

```js
function interpretGoal(cmd) {
  return cmd.replace(/\(\)/g, 'o').replace(/\(al\)/g, 'al');
}

module.exports = { interpretGoal };
```

[Full code & tests](readmes/coding/part-04/README.md#c394)

**Hinglish:** Goal command encoded forms fixed replacements se decode: G same, ()->o, (al)->al.

### C395

**Defang IPv4 Address Safely**

**English:** Replace every dot in IPv4 text with bracketed dot.

**Sample solution**

```js
function defangIPaddr(ip) {
  return ip.split('.').join('[.]');
}

module.exports = { defangIPaddr };
```

[Full code & tests](readmes/coding/part-04/README.md#c395)

**Hinglish:** String '.' ko '[.]' replace; ye defanged display hai, address validity validate nahi.

### C396

**Check All 'a' Appear Before 'b'**

**English:** For strings consisting only of a and b, reject any adjacent ba transition.

**Sample solution**

```js
function checkABeforeB(s) {
  return !s.includes('ba');
}

module.exports = { checkABeforeB };
```

[Full code & tests](readmes/coding/part-04/README.md#c396)

**Hinglish:** Agar 'ba' substring hai toh b ke baad a aaya, order invalid. Sirf a/b input mein ba absent means all a before b.

### C397

**Count Pairs Whose Sum Less Than Target**

**English:** Sort a copy, then use two pointers: when smallest plus largest is below target, all intermediate pairs with smallest also qualify.

[Full code & tests](readmes/coding/part-04/README.md#c397)

**Hinglish:** Sorted endpoints ka sum<target ho toh left ke saath right-left pairs valid, count add aur left++; otherwise right--.

### C398

**Merge Strings Alternately**

**English:** Alternate available characters from both strings and append any remaining tail.

[Full code & tests](readmes/coding/part-04/README.md#c398)

**Hinglish:** i se first char, second char push; shorter exhausted hone par longer remainder continue.

### C399

**Reverse Only Vowels of a String**

**English:** Swap vowels at left/right positions while skipping consonants and preserving their indices.

[Full code & tests](readmes/coding/part-04/README.md#c399)

**Hinglish:** Left/right vowel positions find karo aur swap. Non-vowels skip hote hain, so consonants apni positions par remain.

### C400

**Apply Operations to Array (Merge & Shift Zeroes)**

**English:** Merge adjacent equal values by doubling the first and zeroing the second, then move nonzeros forward.

[Full code & tests](readmes/coding/part-04/README.md#c400)

**Hinglish:** Left-to-right equal neighbors par x*=2 and next=0; phir all zeros end mein compact stable nonzero order.

### C401

**Find First Palindromic String in Array**

**English:** Scan words in order and return the first that equals its reversed text.

[Full code & tests](readmes/coding/part-05/README.md#c401)

**Hinglish:** Har word palindrome check; pehla matching return. None ho toh empty string.

### C402

**Min Difference Between Highest and Lowest of K Scores**

**English:** Sort scores and minimize s[i+k-1]-s[i] over every k-sized sorted window.

[Full code & tests](readmes/coding/part-05/README.md#c402)

**Hinglish:** Sorted array ke k consecutive scores lo aur highest-lowest gap calculate karo. Sab windows mein minimum difference answer.

### C403

**Contains Duplicate Within Distance K**

**English:** Track previous occurrence indices or maintain recent-window membership, accepting repeats within k positions.

[Full code & tests](readmes/coding/part-05/README.md#c403)

**Hinglish:** Same value ki last index se current distance <=k toh true; older repeats enough nahi.

### C404

**Kth Missing Positive Integer**

**English:** Binary-search using arr[i]-(i+1) as the number of missing integers before that index; return lower bound plus k.

[Full code & tests](readmes/coding/part-05/README.md#c404)

**Hinglish:** Sorted positive array mein index i tak missing count arr[i]-i-1. Binary search pehla missing-count >=k, final l+k answer.

### C405

**Special Array With X Elements >= X**

**English:** Sort input and test candidate x from one to length against the number of values at least x.

[Full code & tests](readmes/coding/part-05/README.md#c405)

**Hinglish:** Candidate x ke pehle >=x index dhoondho; n-index exactly x ho toh special. Koi match nahi -1.

### C406

**Find Distance Value Between Two Arrays**

**English:** For each value in first array, ensure all second-array distances exceed d, then count successes.

**Sample solution**

```js
function findTheDistanceValue(a, b, d) {
  return a.filter((x) => b.every((y) => Math.abs(x - y) > d)).length;
}

module.exports = { findTheDistanceValue };
```

[Full code & tests](readmes/coding/part-05/README.md#c406)

**Hinglish:** Every x in A ke liye abs(x-y)>d for all B. Ek close y milte hi x exclude.

### C407

**Min Cost Move Chips Same Position**

**English:** Count odd/even positions and choose smaller group to move at unit cost.

[Full code & tests](readmes/coding/part-05/README.md#c407)

**Hinglish:** Two-unit moves free, parity change 1 cost. All chips one parity par, min(even,odd) cost.

### C408

**Maximum 69 Number Flip One Digit**

**English:** Replace first occurrence of digit 6 with 9 to maximize the resulting number.

**Sample solution**

```js
function maximum69Number(n) {
  return Number(String(n).replace('6', '9'));
}

module.exports = { maximum69Number };
```

[Full code & tests](readmes/coding/part-05/README.md#c408)

**Hinglish:** Most significant 6 ko 9 karne se largest increase milta hai; none ho toh same number.

### C409

**Split Balanced L/R Strings**

**English:** Track L/R balance, increment split count whenever it resets to zero.

[Full code & tests](readmes/coding/part-05/README.md#c409)

**Hinglish:** L +1 R -1 (or opposite) balance. Zero par complete balanced substring, split immediately maximum count.

### C410

**Reconstruct Permutation From I/D Pattern**

**English:** Consume smallest available value for I and largest for D; append the remaining number.

[Full code & tests](readmes/coding/part-05/README.md#c410)

**Hinglish:** Low=0, high=s.length. 'I' par low++, 'D' par high--. End final unused value append.

### C411

**Find Subsequence of Length K With Largest Sum**

**English:** Select k largest indexed values, then sort selected indices to restore original subsequence order.

[Full code & tests](readmes/coding/part-05/README.md#c411)

**Hinglish:** Value sort descending se top k choose, indices sort ascending. Subsequence order preserved, sum maximum.

### C412

**Sort Integers by Number of 1 Bits**

**English:** Count each integer's set bits and sort by count, breaking ties numerically.

[Full code & tests](readmes/coding/part-05/README.md#c412)

**Hinglish:** Popcount primary comparator, equal count par numeric ascending. Nonnegative integer bit domain.

### C413

**Relative Sort Array by Reference Order**

**English:** Use reference ordering for specified values and numeric ascending order for all remaining values.

[Full code & tests](readmes/coding/part-05/README.md#c413)

**Hinglish:** Second array rank Map; first array values known ranks par sort. Unlisted elements ascending last.

### C414

**Minimum Absolute Difference Pairs**

**English:** Sort values, find minimum adjacent gap and return all adjacent pairs attaining it.

[Full code & tests](readmes/coding/part-05/README.md#c414)

**Hinglish:** Sorted nearest difference adjacent hi mil sakti hai. Gap min update aur equal gap pairs collect.

### C415

**Max Product Difference Between Two Pairs**

**English:** Sort and compare product of largest pair with product of smallest pair.

[Full code & tests](readmes/coding/part-05/README.md#c415)

**Hinglish:** Ascending array first two ka product aur last two largest product, difference max. Positive input domain.

### C416

**Average Value of Even Numbers Divisible By 3**

**English:** Filter numbers divisible by both two and three, then compute integer average per contract.

[Full code & tests](readmes/coding/part-05/README.md#c416)

**Hinglish:** n%6===0 condition. Count aur sum se floor average; no valid element zero.

### C417

**Find Common Characters Across All Words**

**English:** Build frequency counts for each word and retain minimum frequency of each character across all words.

[Full code & tests](readmes/coding/part-05/README.md#c417)

**Hinglish:** Har letter ka min count all words mein common occurrences decide. min times char append.

### C418

**Most Common Non-Banned Word**

**English:** Tokenize and normalize paragraph, exclude banned words and choose most frequent allowed word.

[Full code & tests](readmes/coding/part-05/README.md#c418)

**Hinglish:** Paragraph lowercase aur word tokens extract karo. Banned Set mein words skip, remaining frequencies ka maximum choose.

### C419

**Keyboard Row Single-Row Words**

**English:** Check each normalized word against keyboard row membership and include only single-row words.

[Full code & tests](readmes/coding/part-05/README.md#c419)

**Hinglish:** QWERTY rows Sets; word ke saare lowercase letters same row mein hon toh original word retain.

### C420

**Reverse Each Word in Sentence Preserving Order**

**English:** Reverse characters within each word and keep the original word sequence.

[Full code & tests](readmes/coding/part-05/README.md#c420)

**Hinglish:** Sentence words order unchanged; har word split/reverse/join, phir words join as specified.

### C421

**Dominant Index (>= Twice Every Other)**

**English:** Identify maximum and check whether it is at least twice every other element; return its index or -1.

[Full code & tests](readmes/coding/part-05/README.md#c421)

**Hinglish:** Largest value ka index track, other values 2*x se compare. Condition break toh -1, otherwise index.

### C422

**Third Distinct Maximum Number**

**English:** Deduplicate and sort values descending; return third rank if present, otherwise maximum.

**Sample solution**

```js
function thirdMax(nums) {
  const u = [...new Set(nums)].sort((a, b) => b - a);
  return u.length >= 3 ? u[2] : u[0];
}

module.exports = { thirdMax };
```

[Full code & tests](readmes/coding/part-05/README.md#c422)

**Hinglish:** Distinct values Set banakar descending sort. 3 unique hon toh index 2, nahi toh index 0.

### C423

**Max Consecutive Ones Streak**

**English:** Count current consecutive ones, reset on zero and retain maximum streak.

[Full code & tests](readmes/coding/part-05/README.md#c423)

**Hinglish:** 1 par running count++, non-one par reset, largest count returned.

### C424

**Summary Ranges of Sorted Unique Ints**

**English:** Group runs of adjacent integers and express singleton or start-to-end strings.

[Full code & tests](readmes/coding/part-05/README.md#c424)

**Hinglish:** Sorted unique ints mein current previous+1 ho toh range continue. Gap par range format 'a->b' ya single number.

### C425

**Binary Search Count Target Occurrences**

**English:** Perform first and last binary searches for equal target, then calculate last-first+1.

[Full code & tests](readmes/coding/part-05/README.md#c425)

**Hinglish:** First occurrence left search, last right search; both boundaries se count. Absent target zero.

### C426

**Integer Break Maximum Product**

**English:** For n>3 repeatedly extract factor 3 until the remainder is 2, 3 or 4, then multiply; handle small n by n-1.

[Full code & tests](readmes/coding/part-05/README.md#c426)

**Hinglish:** Maximum product ke liye 3s prefer karo, remainder 4 ko 2+2 ke product jaisa rakho. n<=3 par n-1.

### C427

**Check If Two Numbers Have Same Sign**

**English:** Use signed 32-bit XOR sign bit under the exercise's integer domain.

**Sample solution**

```js
function sameSign(a, b) {
  return (a ^ b) >= 0;
}

module.exports = { sameSign };
```

[Full code & tests](readmes/coding/part-05/README.md#c427)

**Hinglish:** a XOR b nonnegative means sign bits same. Ye 32-bit signed convention hai, arbitrary large Numbers/fraction sign test nahi.

### C428

**Check Strict Mountain Array**

**English:** Require a strictly ascending prefix followed by strictly descending suffix with an interior peak.

[Full code & tests](readmes/coding/part-05/README.md#c428)

**Hinglish:** Pehle increase until peak; peak endpoints valid nahi. Phir strict decrease to end. Plateau fail.

### C429

**Equal Row and Column Pairs**

**English:** Represent each row and column as an ordered sequence and count equal row-column pairs.

[Full code & tests](readmes/coding/part-05/README.md#c429)

**Hinglish:** Rows sequence keys count karo, har column sequence matching row frequency add. Order equality required.

### C430

**Decode XORed Array**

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

[Full code & tests](readmes/coding/part-05/README.md#c430)

**Hinglish:** Given first value se next=previous XOR encoded[i] nikaalo. XOR inverse property ke through full original array rebuild.

### C431

**XOR Operation in Arithmetic Array**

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

[Full code & tests](readmes/coding/part-05/README.md#c431)

**Hinglish:** Sequence arithmetic formula se each value, running XOR acc starting zero. n items process.

### C432

**Number of Arithmetic Triplets**

**English:** Find distinct increasing sequence values x, x+diff, x+2*diff using membership checks.

[Full code & tests](readmes/coding/part-05/README.md#c432)

**Hinglish:** Set mein x plus diff aur double diff present ho toh valid arithmetic triplet count.

### C433

**Numbers Present in At Least Two Arrays**

**English:** Deduplicate each input, count array membership per value, and keep numbers present in at least two arrays.

[Full code & tests](readmes/coding/part-05/README.md#c433)

**Hinglish:** Har array ke within duplicates ignore; cross-array membership count>=2 value output.

### C434

**Check All Characters Have Equal Frequency**

**English:** Count character occurrences and verify all nonzero frequency values are equal.

[Full code & tests](readmes/coding/part-05/README.md#c434)

**Hinglish:** Map counts values compare against first frequency. Different count ho toh false, otherwise equal-frequency condition.

### C435

**Find Box With Maximum Count**

**English:** Compute digit sum for each number in inclusive interval, group balls by that sum and track maximum bucket size.

[Full code & tests](readmes/coding/part-05/README.md#c435)

**Hinglish:** Low..high each integer digits sum box ID. Frequency per box++ aur highest count track.

### C436

**Find Nearest Valid Point Sharing X or Y**

**English:** For each point sharing x or y with target, minimize Manhattan distance, preserving earliest tie index.

[Full code & tests](readmes/coding/part-05/README.md#c436)

**Hinglish:** Same x ya same y wale point valid hain; Manhattan distance compare karo. Smallest distance ka pehla index, none par -1.

### C437

**Sign of the Product of an Array**

**English:** Track sign through negatives and return zero immediately if any zero occurs.

[Full code & tests](readmes/coding/part-05/README.md#c437)

**Hinglish:** Product calculate karne ki zarurat nahi; negative parity sign decide, zero whole product sign 0.

### C438

**Average Salary Excluding Min and Max**

**English:** Exclude minimum and maximum salary from sum, then divide by remaining count.

[Full code & tests](readmes/coding/part-05/README.md#c438)

**Hinglish:** Total salary sum mein se minimum aur maximum subtract karo, baaki n-2 count se divide. At least 3 salary values required hain.

### C439

**Can Form Arithmetic Progression**

**English:** Sort values and check if all adjacent differences equal the first difference.

[Full code & tests](readmes/coding/part-05/README.md#c439)

**Hinglish:** Ascending sort possible progression order; consecutive gap same ho toh true.

### C440

**Sort Matrix Diagonally**

**English:** Collect values by row-minus-column diagonal, sort and write them back in traversal order.

[Full code & tests](readmes/coding/part-05/README.md#c440)

**Hinglish:** Same diagonal cells r-c key share karte hain. Har group numeric sort karo, phir respective positions mein write.

### C441

**Maximum Ice Cream Bars With Coins**

**English:** Sort ice-cream costs ascending and buy greedily until next exceeds remaining coins.

[Full code & tests](readmes/coding/part-05/README.md#c441)

**Hinglish:** Cheapest first purchase maximum count allow. Coins subtract per item, insufficient par stop.

### C442

**Reduce Array Size to The Half**

**English:** Count frequencies, choose values by descending frequency until at least half of array positions removed.

[Full code & tests](readmes/coding/part-05/README.md#c442)

**Hinglish:** Highest frequencies ke numbers pehle remove karo, taaki fewer distinct values se half array remove ho. Cumulative removed threshold track.

### C443

**Partition String Into Disjoint Label Chunks**

**English:** Record final occurrence of every character; expand current partition boundary to cover them all.

[Full code & tests](readmes/coding/part-05/README.md#c443)

**Hinglish:** Each character ka last index map. Current end=max(end,last[char]); i===end par partition finish.

### C444

**Boats to Save People (Weight Limit)**

**English:** Sort weights; pair lightest with heaviest if they fit, otherwise seat heaviest alone.

[Full code & tests](readmes/coding/part-05/README.md#c444)

**Hinglish:** Heaviest boat required; lightest allowed ho toh pair and consume both. Every iteration one boat count.

### C445

**Remove K Digits to Minimize Number**

**English:** Maintain increasing digit stack, removing larger previous digits while deletion budget remains; trim leading zeros.

[Full code & tests](readmes/coding/part-05/README.md#c445)

**Hinglish:** Small incoming digit ke liye larger top pop with k budget. Leftover k tail remove, leading zeros strip.

### C446

**Score of Balanced Parentheses**

**English:** Evaluate matched parenthesis score where empty pair scores one and nesting doubles inner score.

[Full code & tests](readmes/coding/part-05/README.md#c446)

**Hinglish:** () ka score 1 hai, adjacent pair scores add hote hain; nesting (A) score double karti hai. Balanced input assumption.

### C447

**Minimum Additions to Make Parentheses Valid**

**English:** Track unmatched open parentheses and extra closing ones; their sum gives required insertions.

[Full code & tests](readmes/coding/part-05/README.md#c447)

**Hinglish:** ')' ke liye open available ho toh decrement, otherwise missing open count. End unmatched opens + missing opens.

### C448

**Check String Valid By Inserting 'abc'**

**English:** Push characters and remove suffix abc whenever formed; accept empty residual stack.

[Full code & tests](readmes/coding/part-05/README.md#c448)

**Hinglish:** Repeated 'abc' patterns nesting se bhi emerge ho sakte hain; stack last three abc detect karke pop. Empty means valid.

### C449

**String to Integer (myAtoi)**

**English:** Trim whitespace, read optional sign and contiguous digits, then clamp result to signed 32-bit bounds.

[Full code & tests](readmes/coding/part-05/README.md#c449)

**Hinglish:** Atoi mein leading spaces skip, optional sign read, digits non-digit tak parse karo. Signed 32-bit bounds ke outside clamp.

### C450

**Multiply Two Non-Negative Numeric Strings**

**English:** Multiply individual digit pairs into positional result array and propagate carries, removing leading zeros.

[Full code & tests](readmes/coding/part-05/README.md#c450)

**Hinglish:** Long multiplication har digit pair contribution positions i+j ke aas-paas add. Carry normalize aur zero formatting.

### C451

**Largest Perimeter Triangle**

**English:** Sort side lengths descending and find first triple satisfying triangle inequality; return its perimeter.

[Full code & tests](readmes/coding/part-05/README.md#c451)

**Hinglish:** Largest sides se try karo; smaller two sum > largest ho toh valid triangle. First valid descending triple ka sum maximum perimeter.

### C452

**K-Diff Unique Pairs in Array**

**English:** Use frequency or membership counts to count unique pairs with absolute difference k; handle k=0 duplicates separately.

[Full code & tests](readmes/coding/part-05/README.md#c452)

**Hinglish:** k>0 par x+k exists toh unique pair, k=0 par frequency>=2. Negative k invalid under contract.

### C453

**Subarray Sums Divisible by K**

**English:** Maintain normalized prefix remainders; equal remainders indicate subarray sum divisible by k.

[Full code & tests](readmes/coding/part-05/README.md#c453)

**Hinglish:** Prefix remainder k ke saath normalize karo, including negative sum. Pehle same remainder ki frequency add; initial zero remainder count 1.

### C454

**Max Length Equal 0s and 1s Subarray**

**English:** Treat zero as minus one and one as plus one; equal prefix sums imply balanced subarray, track earliest index.

[Full code & tests](readmes/coding/part-05/README.md#c454)

**Hinglish:** Zeros/ones count balance prefix; same balance repeat toh interval equal counts. First occurrence se longest gap.

### C455

**Find All Anagram Start Indices in String**

**English:** Maintain a fixed-length character frequency window matching the pattern counts; return matching starts.

[Full code & tests](readmes/coding/part-05/README.md#c455)

**Hinglish:** Pattern length jitni window. Incoming count add/outgoing remove, counts equal par starting index collect.

### C456

**Permutation in String (Sliding Window)**

**English:** Slide pattern-length window over text and check whether any window's character counts match target.

[Full code & tests](readmes/coding/part-05/README.md#c456)

**Hinglish:** Permutation contiguous substring ke letter counts same hote hain. Fixed-size window match milte hi true.

### C457

**Check Straight Line Through Coordinates**

**English:** Compare cross products relative to first segment for all remaining points, avoiding division by slope.

[Full code & tests](readmes/coding/part-05/README.md#c457)

**Hinglish:** Vertical line bhi handle: dx*dy2===dy*dx2. Koi point relation mismatch toh not straight.

### C458

**Longest Mountain Subarray Length**

**English:** Find strictly rising then strictly falling contiguous segments and retain longest mountain with both sides.

[Full code & tests](readmes/coding/part-05/README.md#c458)

**Hinglish:** Peak ke around left uphill/right downhill length; dono nonempty valid. Max contiguous mountain length.

### C459

**Delete Row Maxima and Sum Round Maximums**

**English:** Sort each row and sum the maximum across rows at every corresponding removal round.

[Full code & tests](readmes/coding/part-05/README.md#c459)

**Hinglish:** Har row ka greatest remove hota rehta hai. Rows sort karke aligned column maxima sum same score; original grid copy.

### C460

**Triangle Minimum Path Sum**

**English:** Run DP from bottom row upward, adding each cell to smaller of its two child path totals.

[Full code & tests](readmes/coding/part-05/README.md#c460)

**Hinglish:** Triangle bottom row base lo, upper parent value + min(child1,child2) se update karo. Top cell lowest path sum hai.

### C461

**Unique Paths II With Obstacles**

**English:** Compute grid path counts from top/left, resetting blocked cells to zero.

[Full code & tests](readmes/coding/part-05/README.md#c461)

**Hinglish:** Blocked grid cell par dp zero karo. Free cell ke liye above+left counts add, last cell total paths.

### C462

**Find Nth Ugly Number (Factors 2, 3, 5)**

**English:** Generate ugly numbers in increasing order using pointers for previously generated values times 2, 3 and 5.

[Full code & tests](readmes/coding/part-05/README.md#c462)

**Hinglish:** Next min(2*a,3*b,5*c) generate karo; equal minimum dene wale pointers advance to avoid duplicates. nth sequence value answer.

### C463

**Maximal Square of 1s Area in Binary Matrix**

**English:** DP tracks largest square ending at each 1 cell using minimum of top, left and diagonal plus one.

[Full code & tests](readmes/coding/part-05/README.md#c463)

**Hinglish:** 1 cell par min(upper,left,diagonal)+1 side length, zero resets. Max side squared area.

### C464

**Longest Palindromic Subsequence Length**

**English:** Use interval DP: matching endpoints extend inside palindrome, otherwise drop one endpoint optimally.

[Full code & tests](readmes/coding/part-05/README.md#c464)

**Hinglish:** s[l]===s[r] then 2+inner LPS; mismatch max LPS(l+1,r),LPS(l,r-1). Longest subsequence contiguous nahi.

### C465

**Letter Combinations of a Phone Number**

**English:** Backtrack by choosing each keypad letter for each digit, collecting completed combinations.

[Full code & tests](readmes/coding/part-05/README.md#c465)

**Hinglish:** Digit->letters mapping. Har position available char choose, next recurse; all digits processed par string save.

### C466

**Coin Change II (Number of Combinations)**

**English:** Initialize one way for amount zero, loop coins outside amounts to count combinations without ordering duplicates.

[Full code & tests](readmes/coding/part-05/README.md#c466)

**Hinglish:** dp[0]=1. Har coin outer loop mein process karo aur amount ascending update. Combination counting mein order duplicates avoid hote hain.

### C467

**Count Connected Components in Undirected Graph**

**English:** Build graph adjacency and traverse from each unvisited vertex to count connected components.

[Full code & tests](readmes/coding/part-05/README.md#c467)

**Hinglish:** Undirected edges dono sides; unvisited vertex par DFS/BFS and count++. Isolated nodes bhi component.

### C468

**Check If Undirected Graph Is Bipartite**

**English:** Two-color each connected component; reject an edge joining vertices assigned identical colors.

[Full code & tests](readmes/coding/part-05/README.md#c468)

**Hinglish:** Graph ko 0/1 colors alternately assign karo. Already colored neighbor same color ho toh odd-cycle conflict, bipartite nahi.

### C469

**Sum All Node Values in Binary Tree**

**English:** Recursively add current node value and both child subtree sums.

**Sample solution**

```js
function sumTreeVals(root) {
  if (!root) return 0;
  return root.val + sumTreeVals(root.left) + sumTreeVals(root.right);
}

module.exports = { sumTreeVals };
```

[Full code & tests](readmes/coding/part-05/README.md#c469)

**Hinglish:** Null node contributes 0; root val + left sum + right sum se total tree values.

### C470

**Binary Tree Right Side View**

**English:** Traverse tree level by level and record the final node value of each breadth-first layer.

[Full code & tests](readmes/coding/part-05/README.md#c470)

**Hinglish:** BFS mein har level ka size pehle save karo; us level ke last visited node ki value right-side view mein add.

<!-- SAME-PAGE:ANSWERS:END -->
