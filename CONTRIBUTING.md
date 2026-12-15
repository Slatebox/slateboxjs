# Contributing to SlateboxJS

Thanks for helping. SlateboxJS is the MIT-licensed canvas engine behind
[Slatebox](https://github.com/Slatebox/slatebox), and it gets better with every bug report, fix,
test and idea. This page covers how to set up, how to write a change, and how changes land.

- [Code of Conduct](#code-of-conduct)
- [Ways to help](#ways-to-help)
- [Development setup](#development-setup)
- [Tests and quality gates](#tests-and-quality-gates)
- [Conventions](#conventions)
- [Commit messages](#commit-messages)
- [Pull requests](#pull-requests)
- [How pull requests land](#how-pull-requests-land)
- [What to expect](#what-to-expect)
- [Licensing of contributions](#licensing-of-contributions)
- [Maintainers](#maintainers)

## Code of Conduct

Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report
unacceptable behavior through https://slatebox.com/contact/?topic=conduct.

## Ways to help

- **Questions and ideas** go to [Slatebox support](https://support.slatebox.com), our
  [GitHub Discussions](https://github.com/Slatebox/slatebox/discussions). See [SUPPORT.md](SUPPORT.md).
- **Bugs**: open an [issue](https://github.com/Slatebox/slateboxjs/issues/new/choose) with a minimal
  reproduction: a short HTML page using the published package, or a failing test.
- **Security problems**: never in public. Use a
  [private report](https://github.com/Slatebox/slateboxjs/security/advisories/new); see
  [SECURITY.md](SECURITY.md).
- **Code and docs**: issues labeled
  [`good first issue`](https://github.com/Slatebox/slateboxjs/labels/good%20first%20issue) and
  [`help wanted`](https://github.com/Slatebox/slateboxjs/labels/help%20wanted) are good places to
  start. For anything larger than a fix, open an issue first so we can agree on the shape before
  you spend time on it.

## Development setup

You need Node 22 or later (CI runs Node 22 and 24) and Git.

```bash
git clone https://github.com/<you>/slateboxjs.git
cd slateboxjs
npm ci
npm run dev        # Vite dev server at http://localhost:5173 with the demo pages
```

`dist/` is committed so the Slatebox app can build against `main`. Do not include `dist/` changes
in a pull request: a maintainer rebuilds it after your change lands.

## Tests and quality gates

CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) runs these on every pull request, on
Node 22 and 24. Run the ones that cover your change before you open a pull request:

```bash
npx tsc --noEmit         # types
npm test                 # Vitest unit suite (jsdom)
npm run test:node        # node --test suites in tests/node
npm run build            # vite builds + declaration emit, must be clean
npm run verify:package   # packs the build and installs it into a fresh TypeScript consumer
npm run test:e2e         # Playwright, Chromium: required for runtime or visual changes
npm run test:e2e:lines   # lines, geometry, export, presenter (incl. slate-lines-parity): required for line changes
```

Run a single file with:

```bash
npx vitest run tests/unit/Node.test.ts
npx playwright test tests/e2e/connectors.spec.ts --project=chromium
```

The first Playwright run needs `npx playwright install chromium`. CI also runs Firefox and WebKit
(informational) and reports the bundle budget (`npm run check:budget`, informational).

A failing test is fixed in the code, or in the test only when the test itself is wrong. Never
loosen a test to make it pass.

## Conventions

- **TypeScript + SVG.js native methods**: use `size()`, `move()`, `rotate()`, `viewbox()`,
  `preserveAspectRatio`; never hand-rolled SVG attribute or transform manipulation.
- **Isolated class pattern** for new features: the constructor takes `node`/`slate` + `options`,
  and the class exposes `enable()`, `disable()`, `isEnabled()`, `updateOptions()`, `destroy()`.
- **Selection is centralized**: only `Slate` orchestrates resize/rotate enablement; nodes
  delegate upward. Never enable selection UI directly on a node.
- **Content duality**: a node has either `textElement` or `nestedSvg`, never both. Guard
  accordingly.
- **Store element references** as class properties instead of re-querying the DOM.
- Debug logging format: `COMPONENT_ACTION_DEBUG: description`.

See [CLAUDE.md](CLAUDE.md) for the full architecture notes.

## Commit messages

Commits follow [Conventional Commits 1.0](https://www.conventionalcommits.org/en/v1.0.0/), the
same rules as the [Slatebox app](https://github.com/Slatebox/slatebox/blob/main/CONTRIBUTING.md#commit-messages-conventional-commits):

```
fix(connector): keep the label on a rotated line
```

- Types: `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `build`, `ci`, `chore`.
- The scope is the area: `connector`, `shapes`, `collab`, `workshops`, `operations`,
  `presentation`, `export`, and so on. `git log --oneline` shows the names in use.
- A breaking change adds `!` after the type or scope (`feat(api)!: ...`) or a
  `BREAKING CHANGE:` footer. It moves the next release up a major version.
- `chore(release): ...` and `build: rebuild dist on <sha>` commits are made by maintainers only.

## Sign your commits

Every commit in a pull request carries a `Signed-off-by` line with your name and the email of the
commit's author. It says you agree to the [Developer Certificate of Origin](https://developercertificate.org)
(DCO 1.1): that you wrote the change, or otherwise have the right to submit it under the project's
license. Git adds the line for you:

```sh
git commit -s -m "fix(connectors): ..."
git rebase --signoff main   # signs off commits you already made, then push with --force-with-lease
```

The `Sign-off (DCO)` check runs on each pull request. It is not a required check, but a maintainer
will ask for the sign-off before landing a change. There is no separate agreement (CLA) to sign.
Pull requests from Dependabot are exempt. This is the same rule as the
[Slatebox app repository](https://github.com/Slatebox/slatebox/blob/main/CONTRIBUTING.md#sign-your-commits).

## Pull requests

1. Fork the repository and branch from the latest `main`.
2. Make your change, with tests. Keep a pull request to one change: small ones land faster.
3. Keep your branch rebased on `main` (no merge commits from `main`).
4. Open the pull request. The title is a Conventional Commit; fill in the template: what changes,
   why, and how you tested it. Screenshots or a short clip help for anything visible.
5. Add a line under `## [Unreleased]` in [CHANGELOG.md](CHANGELOG.md) when people using the
   package will notice the change.

## How pull requests land

SlateboxJS ships from `main`. There is no merge queue and no required check on GitHub; a
maintainer is the gate:

1. A maintainer reviews the pull request, reads its CI run, and runs the gates above.
2. The maintainer lands it on `main`: rebased onto the current `main` (or squashed into one
   commit), with you kept as the commit author, followed by a `build: rebuild dist on <sha>`
   commit. When a commit combines work, contributors are credited with `Co-authored-by:` lines.
3. If your commits land unchanged, GitHub marks the pull request as merged. If they were rebased
   or squashed on the way, the maintainer closes the pull request with a thank-you and a link to
   the commit that landed. Either way, your change is in.
4. Your change ships to npm in the next release. Releases are cut from `main` and tagged `vX.Y.Z`
   ([docs/releasing.md](docs/releasing.md)); the notes come from [CHANGELOG.md](CHANGELOG.md).

## What to expect

- A maintainer aims to give a first response to issues and pull requests within a week. If you
  hear nothing after two weeks, a polite ping is welcome.
- For first-time contributors, GitHub waits for a maintainer to approve the CI run. The full run
  takes about 45 minutes.
- New issues are labeled `needs-triage` until a maintainer has looked; `needs-repro` or
  `needs-info` means we are waiting on the reporter.
- If a pull request does not fit the project, we say why and close it. Opening an issue first
  avoids that.

## Licensing of contributions

SlateboxJS is MIT ([LICENSE](LICENSE)); third-party notices are in [licenses/](licenses).

- You contribute under the MIT license, the same license the project uses ("inbound =
  outbound", as GitHub's Terms of Service, section D.6, also provide). You keep your copyright.
- **DCO sign-off, no CLA.** Your `Signed-off-by` line ([Sign your commits](#sign-your-commits))
  certifies, under the Developer Certificate of Origin, that you have the right to submit the
  change under the MIT license, the same as in the
  [Slatebox app repository](https://github.com/Slatebox/slatebox/blob/main/CONTRIBUTING.md#licensing-of-contributions).
  There is no separate contributor license agreement.
- Code copied from elsewhere must be MIT-compatible, with its license notice added under
  [licenses/](licenses) and named in the pull request.

## Maintainers

SlateboxJS is maintained by Slatebox LLC; [@TimHeckel](https://github.com/TimHeckel) is the lead
maintainer and decides what lands ([.github/CODEOWNERS](.github/CODEOWNERS)). Releases:
[docs/releasing.md](docs/releasing.md).
