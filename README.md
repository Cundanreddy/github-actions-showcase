# GitHub Actions Showcase

A minimal, self-contained repo for demonstrating the core features of
GitHub Actions. There's no real product here — just a tiny `add()`/`isEven()`
module with a test — so the focus stays entirely on the **workflows** in
`.github/workflows/`.

## How to use this repo

1. Create a new empty repository on GitHub.
2. Push this folder to it:
   ```bash
   cd github-actions-showcase
   git init
   git add .
   git commit -m "Initial commit: Actions showcase"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
3. Open the **Actions** tab on GitHub. Every workflow below will already be
   listed. Some run automatically on the push you just made; others need a
   pull request, a schedule, or a manual click — see the table.

## Workflows and the feature each one demonstrates

| # | Workflow file | Trigger | Feature demonstrated |
|---|---|---|---|
| 01 | `01-hello-world.yml` | `push` | The bare minimum shape of a workflow: `name`, `on`, `jobs`, `runs-on`, `steps`, `run` |
| 02 | `02-build-and-test.yml` | `push` / `pull_request` to `main` | A real CI job: `actions/checkout`, `actions/setup-node`, install, lint, test |
| 03 | `03-pull-request-checks.yml` | `pull_request` only | Event-specific triggers, reading PR metadata from the `github` context |
| 04 | `04-matrix-build.yml` | `push` | Matrix builds — same job run in parallel across OS/version combinations |
| 05 | `05-scheduled-job.yml` | `schedule` (cron) + manual | Time-based automation, e.g. nightly builds |
| 06 | `06-manual-trigger.yml` | `workflow_dispatch` | Manual runs from the Actions tab, with user-supplied inputs |
| 07 | `07-caching-dependencies.yml` | `push` | Speeding up runs with `actions/cache` |
| 08 | `08-artifacts-upload.yml` | `push` | Saving build output with `actions/upload-artifact` |
| 09 | `09-secrets-demo.yml` | manual | Using `secrets.*` (masked) and `vars.*` (plain) configuration |

Try this order when demoing live:
`01 → 02 → 04 → 08 → 07 → 06 → 05 → 03 → 09`
(Start simple, add real CI, then show matrix/artifacts/caching, then the two
trigger types that need manual clicking or a PR.)

## Core concepts, in one paragraph each

- **Workflow** — a YAML file under `.github/workflows/` describing an
  automated process. A repo can have many; each runs independently.
- **Event** — what starts a workflow: a `push`, a `pull_request`, a `schedule`,
  a manual `workflow_dispatch`, and others.
- **Job** — a group of steps that run together on one runner. A workflow can
  have multiple jobs, and by default they run in parallel.
- **Step** — a single task inside a job: either a shell command (`run:`) or a
  reusable action (`uses:`).
- **Action** — a packaged, reusable unit of automation, either your own or
  pulled from the GitHub Marketplace (e.g. `actions/checkout`).
- **Runner** — the virtual machine that actually executes a job. GitHub
  provides hosted runners (`ubuntu-latest`, `windows-latest`, `macos-latest`);
  you can also register your own self-hosted runner.
- **Matrix** — a way to run the same job multiple times with different
  inputs (OS, language version, etc.) without duplicating YAML.
- **Cache** — a way to persist files (like `node_modules`) between runs so
  repeated installs don't re-download everything from scratch.
- **Artifact** — a file or folder a job produces that you want to keep after
  the run finishes — downloadable from the run's summary page.
- **Secret / Variable** — `secrets.*` values are encrypted and masked in
  logs; `vars.*` values are plain configuration. Both are set under
  **Settings → Secrets and variables → Actions**.

## Local development (optional)

```bash
npm install
npm run lint   # node --check src/index.js
npm test       # node --test
```

No external dependencies are required — tests use Node's built-in test
runner (`node:test`), available in Node 18+.
