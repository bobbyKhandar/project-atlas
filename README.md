# Project Atlas

**A clearer map of everything you're building.**

Every project starts with an idea. Before long, its context is scattered across repositories, conversations, notes, and unfinished plans. You remember the work, but finding where you left off becomes work of its own.

Project Atlas brings that context into one organized view: what a project is, where it stands, what's blocking it, and what comes next. Built for people with more ideas than open browser tabs can comfortably hold, it gives each project a place and each next step a direction.

## Why it exists

The goal is simple: make it easier to return to the things you care about.

Whether you're building a side project, exploring an idea, or moving between several repositories, you should be able to open a dashboard and pick up the thread. Atlas keeps the purpose, progress, and plans close together, so you can spend more time building and less time reconstructing your own context.

## What you can do

- **Keep your projects in view.** See descriptions, repository links, and current status in one place.
- **Know where you left off.** Capture progress summaries, remaining work, blockers, and next steps.
- **Give your plans some structure.** Group roadmap items into releases, set target dates, and track their status.
- **Let coding agents report back.** Collect progress updates through a Codex CLI hook or a GitHub Actions workflow.
- **Review ideas before committing to them.** Approve or dismiss agent suggestions before adding them to the roadmap.

## How it fits together

The dashboard runs as a Cloudflare Worker hosted through ChatGPT Sites. Supabase provides authentication, storage, and an Edge Function API. Agent reporting templates connect work happening in your repositories back to the dashboard.

```text
Project context + roadmap + agent reports
                    |
                    v
             Your Atlas dashboard
                    |
                    v
        What changed? What's next?
```

The source is public; each user's dashboard data is protected by authentication and project ownership checks.

## Repository guide

| Path | Purpose |
| --- | --- |
| [`src/worker.js`](src/worker.js) | Dashboard interface, authentication routes, and API proxy |
| [`supabase/schema.sql`](supabase/schema.sql) | Database schema and access rules |
| [`supabase/functions/projects-api/index.ts`](supabase/functions/projects-api/index.ts) | Project, roadmap, and agent report API |
| [`templates/`](templates/) | Agent instructions, a CLI hook, and a GitHub Actions reporting workflow |
| [`scripts/`](scripts/) | Build and local preview helpers |
| [`.env.example`](.env.example) | Example runtime configuration |

## Build

The dashboard uses native JavaScript modules and Node.js build scripts, with no npm dependencies to install.

```sh
git clone https://github.com/bobbyKhandar/project-atlas.git
cd project-atlas
npm run build
```

The build creates `dist/server/index.js`, embeds the reporting templates, and checks the dashboard's browser JavaScript for syntax errors.

### Hosting your own instance

This repository includes the source for an existing ChatGPT Site. A working deployment needs its hosting and Supabase services configured:

1. Provision a Supabase project and apply [`supabase/schema.sql`](supabase/schema.sql).
2. Deploy the `projects-api` Edge Function with Supabase JWT verification enabled.
3. Configure the dashboard runtime with `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` from your project.
4. Set up a ChatGPT Site for your instance and update `.openai/hosting.json` with its Site ID.
5. Add the published Site URL to Supabase Auth's redirect URL allowlist and enable email magic-link sign-in.
6. Deploy the built Worker through Sites.

The local preview helper is available through `npm run dev` on port `4173`. It supplies sample project data and a placeholder Supabase configuration; it is a development scaffold, not a complete local backend.

## Keep progress connected

Atlas can collect structured reports from coding agents so the dashboard reflects the work happening in your repositories. Reports include a summary, remaining work, blockers, and next steps.

### Codex CLI

1. Add the instructions from [`templates/AGENTS.md`](templates/AGENTS.md) to your project's root `AGENTS.md`.
2. Copy [`templates/report_on_stop.py`](templates/report_on_stop.py) to `.projects/report_on_stop.py` in that project.
3. Add the hook configuration from [`templates/codex-stop-hook.toml`](templates/codex-stop-hook.toml) to your Codex configuration.
4. Create an agent credential in the dashboard and copy the environment exports from its setup panel into the shell running Codex.

The hook sends `.projects/report.json` after a turn ends. If delivery fails, the report stays on disk for a later retry.

### Codex Cloud and GitHub Actions

Copy [`templates/projects-report.yml`](templates/projects-report.yml) to `.github/workflows/projects-report.yml` in the repository you want to track. Configure:

| Setting | Where to put it |
| --- | --- |
| `PROJECTS_AGENT_EMAIL` | GitHub repository secret |
| `PROJECTS_AGENT_PASSWORD` | GitHub repository secret |
| `SUPABASE_URL` | GitHub repository variable |
| `SUPABASE_PUBLISHABLE_KEY` | GitHub repository variable |

Codex commits reports under `.projects/reports/`. The workflow publishes them when they reach `main`; adjust the workflow if your default branch has another name.

## Data and access

The hosted dashboard combines a private ChatGPT Site gate with Supabase magic-link sign-in. The API verifies the Supabase user and checks project ownership before dashboard operations. Public database tables have row-level security enabled, with no direct grants to `anon` or `authenticated`; access goes through the Edge Function.

Each agent credential belongs to a restricted Supabase Auth user for one project. Credentials are displayed once, can be revoked from the dashboard, and are exchanged for short-lived JWTs when submitting reports. The Edge Function uses the Supabase secret key on the server; that key is never sent to the dashboard or browser.

---

**Give every idea a place. Keep every project in view.**
