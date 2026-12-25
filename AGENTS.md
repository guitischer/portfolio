# Repository instructions

Use Conventional Commits in English for every commit, including the body and footer.
Write a concise imperative subject in the form `type(scope): description`. The scope is optional.
Example: `feat(portfolio): highlight professional experience`.

Keep Portuguese and English copy in sync. Never publish private repository names, client names, internal links, source code or unapproved metrics.
Run `npm test` and `npm run build` before publishing.

## Prototype and approval

For every change, build and verify a local prototype first. Share it with the
user for review, including both languages and the printable résumé when affected.
Wait for explicit approval of that version before starting publication.
Never push, trigger a remote preview, or deploy before approval. A push to
`main` automatically deploys to production. If the prototype changes after
review, present the updated version and obtain approval again.
