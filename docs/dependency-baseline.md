# Dependency and validation baseline

**Evidence record date:** 2026-12-30. This scaffold adopts exact Node/npm, Next/React/React DOM, TypeScript, and type-package pins. The retained record does not establish that the Node advisory review was contemporaneously documented before package use; that review is reported as late verification, not retrospective pre-use evidence. A cited source URL is a reference, not proof unless the evidence below records a check. Where evidence is insufficient, status is **UNKNOWN**; do not infer compatibility, support, or safety from an absent declaration.

## Adopted package metadata

| Package/version | Evidence and provenance | Status |
|---|---|---|
| Node 24.24.0; npm 11.21.3 | Checked against the official Node release index and exact npm 11.21.3 registry manifest. The index lists v24.24.0 with bundled npm 11.21.3 and date 2026-12-07; the exact Node release notes are dated 2026-12-09. npm declares Node `^20.17.0 || >=22.9.0`. | Verified and adopted: `.nvmrc` and `package.json` pin Node; `packageManager` and `engines` pin npm; `.npmrc` enables `engine-strict`. Sources: https://nodejs.org/dist/index.json and https://registry.npmjs.org/npm/11.21.3. |
| next 16.5.3 | Exact registry manifest checked before use; it declares Node `>=20.9.0`, React/React DOM `^18.2.0 \|\| 19.0.0-rc-de68d2f4-20241204 \|\| ^19.0.0`, and optional Playwright peer `^1.51.1`. Exact declarations, exports, and CLI metadata were checked. | Verified and adopted. The committed lockfile and successful `npm ci` establish the resolved scaffold graph without peer bypass. Source: https://registry.npmjs.org/next/16.5.3. |
| react, react-dom 19.3.1 | Exact registry manifests checked before use; React DOM declares React peer `^19.3.1`. | Verified and adopted; the committed lockfile and successful `npm ci` establish resolution with Next 16.5.3. Exact declarations, exports, and CLI metadata were checked. Sources: https://registry.npmjs.org/react/19.3.1 and https://registry.npmjs.org/react-dom/19.3.1. |
| typescript 6.0.3 | Exact registry manifest checked before use; it declares Node `>=14.17`. Exact declarations, exports, and CLI metadata were checked. | Verified and adopted as a dev dependency. Source: https://registry.npmjs.org/typescript/6.0.3. |
| @types/node 24.10.10; @types/react 19.3.4; @types/react-dom 19.3.0 | Exact stable pins were selected from the checked exact registry manifests; declarations/exports and applicable peer metadata were checked. React DOM types declare `@types/react` `^19.3.0`. | Verified and adopted; all three are resolved by the committed lockfile. Sources: https://registry.npmjs.org/%40types%2Fnode/24.10.10, https://registry.npmjs.org/%40types%2Freact/19.3.4, and https://registry.npmjs.org/%40types%2Freact-dom/19.3.0. |

## Scaffold validation

On 2026-12-30, exact package metadata was checked against the official Node release index and exact npm registry manifests before package use. The selected type-package pins are `@types/node` 24.10.10, `@types/react` 19.3.4, and `@types/react-dom` 19.3.0.

- `npm install --package-lock-only --ignore-scripts --no-audit --no-fund` resolved the committed lockfile without running package scripts.
- `npm audit --json` on the resolved graph reported 0 vulnerabilities across 72 dependencies, including optional platform entries. After clean install, `npm audit --audit-level=low` also reported 0 vulnerabilities.
- `npm ci` succeeded without peer bypass. `npm ls --depth=0` confirmed the exact direct pins. npm reports missing optional peers/platform variants in the full tree; no required peer is unmet.
- `npm run build` succeeded and statically generated `/` and `/_not-found`. A local production-server smoke returned HTTP 200 for `GET /` with the built root markup.
- The package-lock SHA-256 remained `b24e9c50ca5460d385b196ebd42cadac90807dc1555a5b8dce1cc4bd2ca8bf62` across clean `npm ci` and build.

Exact-version OSV queries dated 2026-12-30 for npm 11.21.3, Next 16.5.3, React/React DOM 19.3.1, TypeScript 6.0.3, and the three selected `@types` versions returned no advisories; those queries did not cover the Node.js runtime. The Node advisory review was recorded on 2026-12-30, after package use; no retained contemporaneous dated pre-use evidence establishes when the Node applicability check occurred. This is a chronology limitation, not retrospective pre-use compliance.

**Exact-version Node query and scope:** On 2026-12-30, the official Node project feed was reviewed through that date, including its 2026-12-09 security-release notice, the exact v24.24.0 release notes, and the 2026-12-17 JSON.parse vulnerability notice, to determine applicability to Node v24.24.0. The Dec 9 notice identifies issues affecting the 24.x line; all 16 24.x-applicable CVEs it lists (CVE-2026-143941, CVE-2026-143942, CVE-2026-143943, CVE-2026-143948, CVE-2026-143884, CVE-2026-143936, CVE-2026-144275, CVE-2026-143937, CVE-2026-143938, CVE-2026-143940, CVE-2026-144276, CVE-2026-144277, CVE-2026-143947, CVE-2026-143949, CVE-2026-144283, and CVE-2026-123873) are enumerated in v24.24.0's fixes; CVE-2026-143946 is explicitly 26.x-only and excluded. The later Dec 17 notice for CVE-2026-143945 explicitly says Node.js 24 is not affected. **Bounded result:** the listed 24.x advisories are fixed in exact adopted Node 24.24.0, and the later JSON.parse advisory does not apply; no later 24.x security-release entry appears in the checked official feed through 2026-12-30. This scope is limited to the Node.js project's published notices and does not establish coverage of other disclosures or future advisories. A separate disposition is requested for the historical chronology deviation; it would not establish retrospective pre-use compliance or waive future contemporaneous pre-use evidence. Sources: https://nodejs.org/en/feed/blog.xml, https://nodejs.org/en/blog/vulnerability/december-2026-security-releases, https://nodejs.org/en/blog/release/v24.24.0, and https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability. This dated result is not a promise of future safety. The actual graph's audit result is likewise a dated snapshot, not future clearance. OSV source for the other packages: https://api.osv.dev/v1/query.

The 2026-12-30 targeted review also found Next 16.5.3 outside the affected 16.x ranges through 16.5.1, fixed in 16.5.2, for [GHSA-4f2j-f7g9-g3gf](https://github.com/vercel/next.js/security/advisories/GHSA-4f2j-f7g9-g3gf), [GHSA-rq6j-fh97-5944](https://github.com/vercel/next.js/security/advisories/GHSA-rq6j-fh97-5944), [GHSA-88fg-wmqf-r2vf](https://github.com/vercel/next.js/security/advisories/GHSA-88fg-wmqf-r2vf), [GHSA-v3w4-h9c5-whmh](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh), and [GHSA-v7pf-f7p7-pj9g](https://github.com/vercel/next.js/security/advisories/GHSA-v7pf-f7p7-pj9g). This limited result is not exhaustive advisory coverage.

## Outstanding gates

| Gate | Status |
|---|---|
| Adopted package metadata, resolved graph, audit, build, and local route smoke | Results are recorded above; they describe the dated scaffold validation only. |
| Node advisory chronology | Late verification is documented above; contemporaneous pre-use evidence was not retained, and a separate disposition is requested. |
| LINT-01 | ESLint 10 direct-plugin compatibility and required rule coverage remain untested; no pass is claimed. |
| C01 | Hard stop: final readiness/security acceptance is not claimed. Required exact-head CI and final acceptance are not established by this document. |

This document records the adopted scaffold package and validation evidence; it is not a security all-clear or final acceptance. The LINT-01 and C01 gates remain outstanding.
