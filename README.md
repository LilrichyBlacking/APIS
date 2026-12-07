# APIS — Academic Performance Intelligence System

APIS is an academic performance management application for a tutorial centre.

## Project status
This repository contains an initial browser-based prototype and the approved system specification. The prototype is not yet production-ready. In particular, browser-local storage is not a secure multi-user database and does not enforce genuine director-only access.

## Run locally
Open `index.html` in a modern browser. Data entered into a browser-only prototype remains in that browser's local storage. Use the backup/export features before clearing browser data or changing devices.

## Departments
Arts, Engineering Science, Medical Science and Commercial.

## Official requirements
See [APIS Official System Specification](APIS_SPECIFICATION.md) for the approved calculation, eligibility, tie, transfer, validation, reporting and privacy rules.

## Important data protection warning
Do not commit real student names, IDs, scores, CSV exports, JSON backups, credentials or tokens to this repository. A production deployment must use a secure backend, authenticated director accounts, server-side access controls, protected database storage and audit logging.

## Planned production architecture
- Responsive web frontend
- Authenticated director/admin access
- Server-side API and validation
- Relational database for students, assessment events, results, archives and audit records
- Append-only assessment imports with explicit correction workflows
- PDF report generation
- Secure backup and restore procedures


## Automated checks
GitHub Actions runs `node scripts/validate.js` on pushes and pull requests to `main`. The check validates the inline application JavaScript syntax and confirms that key APIS rule implementations remain present.


## GitHub Pages deployment
A deployment workflow is included at `.github/workflows/deploy-pages.yml`. The first deployment is blocked until GitHub Pages is enabled for this repository. A repository owner must open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. After that, pushes to `main` will deploy the site automatically.

The current app is a browser-local prototype. Publishing it does not create a shared database or secure director login. Use demonstration data only until a protected backend and authenticated access are implemented.

Deployment target: https://lilrichyblacking.github.io/APIS/
