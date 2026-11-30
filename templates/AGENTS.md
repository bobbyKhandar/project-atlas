# Project progress reporting

When this repository is connected to the Projects dashboard, keep its project description and roadmap current.

At the end of a substantive coding task, write a JSON progress report with a new UUID to `.projects/report.json` for Codex CLI, or `.projects/reports/<uuid>.json` for Codex Cloud. Include the current UTC time, a concise summary, remaining work, blockers, and the next concrete steps. Keep lists short and omit empty sections. Suggest future release work only when the task reveals a real next stage. Suggestions are reviewed by the project owner before they enter the roadmap.

Use this shape:

```json
{
  "report_id": "a-new-uuid-for-each-report",
  "source": "codex-cli",
  "occurred_at": "2026-11-30T12:00:00Z",
  "summary": "A concise description of the project and the work completed.",
  "remaining_work": ["A concrete unfinished task"],
  "blockers": [],
  "next_steps": ["The next action to take"],
  "links": [],
  "suggestions": [
    {
      "release_name": "v2.0",
      "title": "A future capability",
      "description": "Why it belongs in this release"
    }
  ]
}
```

For Codex Cloud, use `"source": "codex-cloud"` and commit the report file with the task changes. The GitHub Actions workflow publishes it after the pull request merges into the repository's default branch. For Codex CLI, use `"source": "codex-cli"`. The Stop hook sends the report after the turn ends and keeps the file in place if delivery fails.
