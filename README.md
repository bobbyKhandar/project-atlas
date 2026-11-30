# Projects

Private ChatGPT Site for project status, upcoming work, roadmap releases, and coding-agent reports.

## Database

`supabase/schema.sql` describes the database schema applied to the selected Supabase project. `supabase/functions/projects-api/index.ts` is the server-side API. It uses the project's built-in Supabase secret key and never sends that key to the Site or browser. Public tables have RLS enabled and have no policies for `anon` or `authenticated`, so the Edge Function is the only data access path.

The Site integration secret is generated once, stored as a hash in `integration_secrets`, and stored as a secret runtime value on the private Site. Agent credentials are also stored only as hashes and can be revoked from the dashboard.

## Build

Run `node scripts/build-site.mjs` to create the Cloudflare Worker bundle at `dist/server/index.js`. The script also checks that the embedded dashboard JavaScript parses. `.openai/hosting.json` contains the Site ID and does not contain runtime secrets.

## Agent reports

The report template at `templates/AGENTS.md` gives Codex the progress report shape. For the CLI, put it in the project's root `AGENTS.md`, copy `templates/report_on_stop.py` to `.projects/report_on_stop.py`, and add `templates/codex-stop-hook.toml` to the user's Codex config. The CLI hook sends `.projects/report.json` after each turn and leaves it in place if the request fails.

For Codex Cloud, copy `templates/projects-report.yml` to `.github/workflows/projects-report.yml`. Codex commits one `.projects/reports/<uuid>.json` file with its changes. GitHub Actions publishes it after the commit reaches the default branch. Set `PROJECTS_AGENT_TOKEN` as a repository secret and `SUPABASE_URL` plus `SUPABASE_PUBLISHABLE_KEY` as repository variables.
