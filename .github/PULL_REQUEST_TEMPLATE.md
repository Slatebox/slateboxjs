<!--
Thanks for contributing! A few things that help this land quickly (CONTRIBUTING.md has more):
- The title is a Conventional Commit: feat(scope): ..., fix(scope): ..., docs: ...
  It becomes the commit subject and the changelog line.
- Rebase on main rather than merging main in. Do not commit dist/: a maintainer rebuilds it.
- Sign off every commit (git commit -s): it says you agree to the Developer Certificate of Origin.
- Security fixes go through a private advisory first (SECURITY.md), not a public pull request.
-->

## What and why

<!-- What changes, for whom, and why. Link the issue: "Fixes #123". -->

## How it was tested

<!-- The commands you ran (for example `npm test`, `npm run test:node`, `npx playwright test tests/e2e/connectors.spec.ts --project=chromium`)
     and what you checked by hand. Screenshots or a short clip for anything visible on the canvas. -->

## Checklist

- [ ] The title follows Conventional Commits (`type(scope): summary`); a breaking change says so with `!` or a `BREAKING CHANGE:` footer.
- [ ] `npx tsc --noEmit`, `npm test` and `npm run build` pass locally; new behavior has a test.
- [ ] The README, docs/ or the `[Unreleased]` notes in CHANGELOG.md are updated if people will notice the change.
- [ ] No keys, tokens, settings files or personal data are included.
- [ ] Every commit is signed off (`git commit -s`) under the [Developer Certificate of Origin](https://developercertificate.org).
