# Contributing

Corrections, new distinct questions and additional boundary tests are welcome.

1. Search the numbered theory and output lists and exercise index first. Do not add multiple numeric variants of the same challenge.
2. For a conceptual correction, edit `content/core.tsv` (chapter, level, question, answer; fields separated by a pipe). Keep each explanation self-contained and cite an official language specification or documentation in the pull request.
3. For a new output case, edit `content/outputs.txt` (title, level, function body, expected JSON, explanation). Fields are separated by `~!~`. State the runtime, write original examples, and test the expected value.
4. The current coding fixture catalog is a curated snapshot of Mohit Decodes Practice Lab. A proposed new exercise should state precise input/output requirements, include the correct starter export and solution, meaningful boundary cases, and no company claims without evidence. Submit feedback through issues for editorial review.
5. Run `npm run build` and `npm test`. Commit both source and regenerated documents. Do not include tokens, personal records, paid resources or unlicensed third-party text.
6. For browser-specific behavior, state the browser version and provide reproducible steps rather than extrapolating from Node output.

Contributions must be your own material or have documented permission for inclusion. Review the repository's scoped license before contributing. Be respectful and keep discussion focused on the technical content.
