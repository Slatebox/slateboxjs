# Security policy

## Reporting a vulnerability

Please report security problems privately. Do not open a public issue, discussion or pull request
for them.

- **Preferred:** a private report through GitHub:
  [Report a vulnerability](https://github.com/Slatebox/slateboxjs/security/advisories/new). Only the
  maintainers see it, and we can work on the fix with you in a private fork.
- **Or:** the contact form at https://slatebox.com/contact, starting the message with "Security".

Say what you found, how to reproduce it, and what it lets someone do. This covers the
`slateboxjs` package on npm and the code in this repository. Problems in the Slatebox app,
Slatebox Cloud (app.slatebox.com) or the self-host image follow the same steps in
[Slatebox/slatebox](https://github.com/Slatebox/slatebox/blob/main/SECURITY.md); if you are not
sure where a problem lives, report it here or there and we will move it.

## What happens next

- We aim to acknowledge a report within 3 business days and to tell you within 10 business days
  whether we can reproduce it and how we plan to fix it.
- We keep you posted while we fix it, and agree on a disclosure date with you. We ask for up to 90
  days before details are made public.
- Fixes ship as a new npm release. We publish a GitHub security advisory, request a CVE where one
  applies, and credit you unless you would rather we didn't.

## Supported versions

| Version | Supported |
| --- | --- |
| The newest `slateboxjs` release on npm (4.x) | Yes |
| Older releases | No: upgrade with `npm install slateboxjs@latest` |

Every release from 4.0.0 on is published from a `vX.Y.Z` tag by GitHub Actions with npm
provenance, so `npm audit signatures` can check that a tarball was built from this repository.

## Testing rules

Only test against code you run yourself, or your own account and slates in Slatebox. Do not read
or change other people's data, and do not degrade the service for others. Research done in good
faith within these rules is welcome, and we will not pursue it.
