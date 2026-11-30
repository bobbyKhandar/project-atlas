# Projects

Private ChatGPT Site for project status, upcoming work, roadmap releases, and coding-agent reports.

## Database

`supabase/schema.sql` describes the database schema applied to the selected Supabase project. `supabase/functions/projects-api/index.ts` is the server-side API. It uses the project's built-in Supabase secret key and never sends that key to the Site or browser. Public tables have RLS enabled and no grants to `anon` or `authenticated`; the Edge Function is the only data access path. The function requires Supabase JWT verification, resolves the current Auth user, and checks project ownership before every dashboard operation.

The private ChatGPT Site gate is combined with a Supabase magic-link sign-in. Add the published Site URL to Supabase Auth's redirect URL allowlist. Agent credentials create a restricted Supabase Auth user per project; the dashboard displays the email and random password once, and they can be revoked from the dashboard. CLI hooks and GitHub Actions exchange those credentials for short-lived JWTs before sending reports.

## Build

Run `node scripts/build-site.mjs` to create the Cloudflare Worker bundle at `dist/server/index.js`. The script also checks that the embedded dashboard JavaScript parses. `.openai/hosting.json` contains the Site ID and does not contain runtime secrets.

## Agent reports

The report template at `templates/AGENTS.md` gives Codex the progress report shape. For the CLI, put it in the project's root `AGENTS.md`, copy `templates/report_on_stop.py` to `.projects/report_on_stop.py`, and add `templates/codex-stop-hook.toml` to the user's Codex config. Copy the environment exports from the dashboard's agent setup panel into the shell that runs Codex. The CLI hook obtains a short-lived Auth session, sends `.projects/report.json` after each turn, and leaves it in place if delivery fails.

For Codex Cloud, copy `templates/projects-report.yml` to `.github/workflows/projects-report.yml`. Codex commits one `.projects/reports/<uuid>.json` file with its changes. GitHub Actions publishes it after the commit reaches the default branch. Set `PROJECTS_AGENT_EMAIL` and `PROJECTS_AGENT_PASSWORD` as repository secrets and `SUPABASE_URL` plus `SUPABASE_PUBLISHABLE_KEY` as repository variables.
