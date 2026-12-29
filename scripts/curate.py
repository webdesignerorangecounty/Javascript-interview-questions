"""Editorial pass: remove redundant exercises and misleading or unsafe toy snippets."""
import json, pathlib, re
p=pathlib.Path('exercises/catalog.json')
rows=json.loads(p.read_text())
duplicates={
'balanced-brackets-js':'valid-parentheses','two-arrays-median-diff':'array-difference','rotate-array-js':'rotate-array-inplace',
'string-anagram-check':'valid-anagram-counts','promise-sequence-reduce':'async-sequence-sum','cumulative-running-sum':'running-sum-1d',
'object-diff-shallow':'diff-two-objects','partition-by-predicate':'partition-array','truncate-ellipsis':'truncate-string',
'levenshtein-edit-dist':'edit-distance-levenshtein','longest-common-subsequence':'longest-common-subseq',
'max-area-island':'max-area-of-island','tree-max-depth-json':'max-depth-binary-tree','tree-lowest-common-ancestor':'lca-bst',
'tree-count-leaves-json':'flatten-object-keys-count','tree-diameter-edges':'diameter-binary-tree',
'shortest-path-binary-matrix':'clone-graph-adjacency','binary-search-first-bad':'search-insert-position',
'dsa-longest-substr-atmost-2-distinct':'fruits-into-baskets','array-frequency-top-k':'top-k-frequent',
'pivot-records-by':'key-by-field','csv-line-parser':'csv-line-parser-quotes',
'debounce-count-tracker':'implement-debounce','array-flat-depth-two':'flatten-nested-array'
}
unsafe={'set-nested-path','get-nested-path','defaults-deep-merge','flatten-dictionary-keys','deep-pick-keys','deep-merge-arrays-concat',
'parse-query-params','query-string-parse-multi','json-stringify-mini','validate-password-js','mask-credit-card',
'deep-equal-arrays-unordered','circular-safe-stringify','object-assign-polyfill'}
selected=[]
for r in rows:
    if r['slug'] in duplicates or r['slug'] in unsafe:continue
    # Distinguish educational reimplementations from true ECMAScript polyfills.
    r['title']=re.sub(r'\bPolyfill\b','Practice implementation of',r['title'],flags=re.I)
    r['title']=r['title'].replace('Practice implementation of Practice implementation of','Practice implementation of')
    r['prompt']=re.sub(r'\b(?:Implement|Write)\s+`?\w+`?\s+utility cleanly in vanilla JavaScript\.\s*','',r['prompt'])
    # Remove brittle/incorrect generic complexity assertions instead of claiming optimality.
    r['constraints']=[c for c in (r.get('constraints') or []) if not re.search(r'Target optimal time|Pass all edge|Handle empty arrays|Ensure proper|Optimize for performance',c,re.I)]
    # Give legacy slugs with mismatched titles meaningful names without touching existing source data.
    r['sourceSlug']=r['slug']
    r['slug']=re.sub(r'[^a-z0-9]+','-',r['title'].lower()).strip('-')
    r['slug']=r['slug'][:100].rstrip('-')
    selected.append(r)
seen=set()
final=[]
for r in selected:
    if r['slug'] in seen:continue
    seen.add(r['slug']);final.append(r)
p.write_text(json.dumps(final,indent=2,ensure_ascii=False)+'\n')
report=json.loads(pathlib.Path('exercises/import-report.json').read_text())
report['editoriallyRetained']=len(final)
report['editorialDuplicateExclusions']=duplicates
report['editorialSafetyScopeExclusions']=sorted(unsafe)
pathlib.Path('exercises/import-report.json').write_text(json.dumps(report,indent=2)+'\n')
print('retained',len(final),'fixture assertions',sum(len(x['tests']) for x in final))
