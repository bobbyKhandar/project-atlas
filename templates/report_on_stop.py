#!/usr/bin/env python3
"""Send a prepared Codex CLI project report after a turn ends."""

import json
import os
import sys
import urllib.error
import urllib.request
import uuid
from datetime import datetime, timezone
from pathlib import Path


def finish(message=None):
    output = {} if message is None else {"systemMessage": message}
    print(json.dumps(output))
    raise SystemExit(0)


report_path = Path(__file__).resolve().parent / "report.json"
if not report_path.exists():
    finish()

api_url = os.environ.get("PROJECTS_API_URL", "").strip()
publishable_key = os.environ.get("SUPABASE_PUBLISHABLE_KEY", "").strip()
agent_token = os.environ.get("PROJECTS_AGENT_TOKEN", "").strip()
if not api_url or not publishable_key or not agent_token:
    finish("The project report is saved locally. Configure PROJECTS_API_URL, SUPABASE_PUBLISHABLE_KEY, and PROJECTS_AGENT_TOKEN to send it.")

try:
    report = json.loads(report_path.read_text(encoding="utf-8"))
    if not isinstance(report, dict):
        raise ValueError("The report must be a JSON object.")
    report.setdefault("report_id", str(uuid.uuid4()))
    report.setdefault("source", "codex-cli")
    report.setdefault("occurred_at", datetime.now(timezone.utc).isoformat())
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
except (OSError, ValueError, json.JSONDecodeError) as error:
    finish(f"The project report could not be read and remains at {report_path}: {error}")

request = urllib.request.Request(
    api_url,
    data=json.dumps(report, ensure_ascii=False).encode("utf-8"),
    headers={
        "apikey": publishable_key,
        "x-agent-token": agent_token,
        "content-type": "application/json",
    },
    method="POST",
)

try:
    with urllib.request.urlopen(request, timeout=2.2) as response:
        result = json.loads(response.read().decode("utf-8"))
    if not result.get("accepted"):
        raise RuntimeError("The report service did not confirm receipt.")
    report_path.unlink(missing_ok=True)
except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, RuntimeError, json.JSONDecodeError, OSError) as error:
    finish(f"The project report is still saved at {report_path} and will retry after a later Codex turn. {error}")

finish()
