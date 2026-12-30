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

## Dependency evidence

For exact package metadata, advisory checks, resolved-graph audit, and recorded local scaffold verification, see the [dependency baseline](docs/dependency-baseline.md). Its findings are dated and do not guarantee future security.
