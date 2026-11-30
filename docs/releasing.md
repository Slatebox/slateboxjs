# Releasing SlateboxJS

SlateboxJS is versioned on its own, with [Semantic Versioning](https://semver.org/). It is not
tied to the Slatebox app's version.

| What | Where |
| --- | --- |
| Package | [`slateboxjs` on npm](https://www.npmjs.com/package/slateboxjs) |
| Tags | Releases from 3.1.3 on are tagged `vX.Y.Z` in this repository, at the commit the npm tarball was built from |
| Notes | [CHANGELOG.md](../CHANGELOG.md), one section per version, and a GitHub Release per tag |

## Between releases

- Every change lands on `main` with a [Conventional Commits](https://www.conventionalcommits.org/)
  message and, when it changes behavior or API, a line under `## [Unreleased]` in the changelog.
- `dist/` is committed. A source change is followed by a `build: rebuild dist on <sha>` commit, so
  `main` always holds a build that matches its source (`npm run build` reproduces it apart from
  the stamp in `dist/BUILD.json`).
- The Slatebox app builds against this repository's `main` during development. Builds made that
  way are stamped `<package version>+local.<commit>` in `dist/BUILD.json`; they are not releases.

## Cutting a release

1. Pick the version from the `[Unreleased]` notes: a removed or changed API is a major, new API a
   minor, fixes only a patch.
2. Move the `[Unreleased]` notes under `## [X.Y.Z] — YYYY-MM-DD`, set `version` in
   `package.json`, and commit it as `chore(release): slateboxjs X.Y.Z`. Then `npm run build` and
   commit the dist (`build: rebuild dist on <sha>`), so `dist/BUILD.json` names version X.Y.Z, a
   clean tree and the release commit.
3. Run the gates: `npx tsc --noEmit`, `npm test`, `npm run test:node` (`node --test tests/node/*.test.mjs`), `npm run build`,
   `npm run verify:package`, `npm run check:budget` and `npm run test:e2e`.
4. Once that is on `main`, tag the dist commit `vX.Y.Z`, push the tag, and create a GitHub Release
   from its changelog section (`gh release create vX.Y.Z --verify-tag --title "SlateboxJS X.Y.Z"
   --notes-file <the section>`). Every `vX.Y.Z` tag has a release.
5. The tag publishes: [`.github/workflows/npm-publish.yml`](../.github/workflows/npm-publish.yml)
   checks that the tag matches `package.json` and is on `main` and that `dist/BUILD.json` names
   this version, runs the gates above (budget informational), restores the committed dist and
   runs `npm publish --provenance`, so the registry tarball's `dist/` is the tagged commit's, byte
   for byte. npm signs the workflow in with Trusted Publishing (GitHub Actions OIDC): no npm token
   and no one-time password. A version already on npm is skipped, so a re-run is safe; a
   pre-release goes to the `next` dist-tag.

One-time setup (owner): on npmjs.com, `slateboxjs`, Settings, Trusted Publisher, GitHub Actions:
organization or user `Slatebox`, repository `slateboxjs`, workflow filename `npm-publish.yml`,
environment empty. npm does not check the entry when it is saved, and one that has not published
within 2 days expires (delete it and add it again). Then, under Publishing access, require
two-factor authentication and disallow tokens. The repository's "Release tags" ruleset keeps
publishing to whoever may cut a release: only repository admins can create, move or delete `v*`
tags.

Security fixes go into the newest release. See [SECURITY.md](../SECURITY.md).
