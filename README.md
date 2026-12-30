# Personal Project Finisher

A small, responsive starting point for turning meaningful plans into finished work. This repository currently contains a static landing page only; it does not implement project management, accounts, persistence, or a live service.

## Requirements

- Node.js **24.24.0** (`.nvmrc`)
- npm **11.21.3** (`packageManager` in `package.json`)

Check your local tools before setup:

```sh
node --version
npm --version
```

Use a Node version manager to select Node 24.24.0 and its bundled npm 11.21.3 if necessary. The project declares exact engine pins and enables npm's `engine-strict` check.

## Local development

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To verify a production build and serve it locally:

```sh
npm run build
npm start
```

The build is local; this repository does not configure deployment.

## Dependency evidence (2026-12-30)

Exact candidate metadata was checked against the official Node release index and each exact npm registry manifest before install/use. Node's official index identifies v24.24.0 as a security release dated 2026-12-07 and lists npm 11.21.3. npm 11.21.3 declares Node `^20.17.0 || >=22.9.0`; Next 16.5.3 declares Node `>=20.9.0` and React/React DOM peers `^18.2.0 || 19.0.0-rc-de68d2f4-20241204 || ^19.0.0`; React DOM 19.3.1 peers React `^19.3.1`. TypeScript 6.0.3 declares Node `>=14.17`. Exact declarations/exports and CLI metadata were also checked in the registry manifests for these candidates and the three type packages. The selected stable type pins are @types/node 24.10.10, @types/react 19.3.4, and @types/react-dom 19.3.0; React DOM types declare @types/react `^19.3.0`.

On 2026-12-30, exact-version OSV queries for npm 11.21.3, Next 16.5.3, React/React DOM 19.3.1, TypeScript 6.0.3 and all three selected `@types` versions returned no advisories. This is a dated source query, not a promise of future safety. The committed lockfile is the authority for the actual resolved graph; audit it with `npm audit` before relying on installed code.

Primary references:

- https://nodejs.org/dist/index.json
- https://registry.npmjs.org/npm/11.21.3
- https://registry.npmjs.org/next/16.5.3
- https://registry.npmjs.org/react/19.3.1
- https://registry.npmjs.org/react-dom/19.3.1
- https://registry.npmjs.org/typescript/6.0.3
- https://registry.npmjs.org/%40types%2Fnode/24.10.10
- https://registry.npmjs.org/%40types%2Freact/19.3.4
- https://registry.npmjs.org/%40types%2Freact-dom/19.3.0
- https://api.osv.dev/v1/query

Validation performed on 2026-12-30 with the official Node v24.24.0 Linux x64 release archive (SHA-256 checked against its official `SHASUMS256.txt`) and bundled npm 11.21.3:

- `npm install --package-lock-only --ignore-scripts --no-audit --no-fund` resolved the lockfile without running package scripts.
- `npm audit --json` on the resolved graph reported 0 vulnerabilities (72 dependencies including optional platform entries); after clean install, `npm audit --audit-level=low` also reported 0 vulnerabilities.
- `npm ci` succeeded without peer bypass. `npm ls --depth=0` confirmed the exact direct pins above. npm reports missing optional peers/platform variants in the full tree; no required peer is unmet.
- `npm run build` succeeded and statically generated `/` and `/_not-found`.
- A local production-server HTTP smoke returned `GET /` with HTTP 200 and the built root markup.
- The package-lock SHA-256 remained `b24e9c50ca5460d385b196ebd42cadac90807dc1555a5b8dce1cc4bd2ca8bf62` across clean `npm ci` and build.

No optional Radix, authentication, database, product, external-asset, lint, or test-harness packages are included.
