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
supabase_url = os.environ.get("SUPABASE_URL", "").rstrip("/")
publishable_key = os.environ.get("SUPABASE_PUBLISHABLE_KEY", "").strip()
agent_email = os.environ.get("PROJECTS_AGENT_EMAIL", "").strip()
agent_password = os.environ.get("PROJECTS_AGENT_PASSWORD", "").strip()
if not api_url or not supabase_url or not publishable_key or not agent_email or not agent_password:
    finish("The project report is saved locally. Configure PROJECTS_API_URL, SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, PROJECTS_AGENT_EMAIL, and PROJECTS_AGENT_PASSWORD to send it.")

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

try:
    auth_request = urllib.request.Request(
        f"{supabase_url}/auth/v1/token?grant_type=password",
        data=json.dumps({"email": agent_email, "password": agent_password}).encode("utf-8"),
        headers={"apikey": publishable_key, "content-type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(auth_request, timeout=2.2) as response:
        access_token = json.loads(response.read().decode("utf-8"))["access_token"]

    request = urllib.request.Request(
        api_url,
        data=json.dumps({**report, "action": "submit_agent_report"}, ensure_ascii=False).encode("utf-8"),
        headers={
            "apikey": publishable_key,
            "authorization": f"Bearer {access_token}",
            "content-type": "application/json",
        },
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=2.2) as response:
        result = json.loads(response.read().decode("utf-8"))
    if not result.get("accepted"):
        raise RuntimeError("The report service did not confirm receipt.")
    report_path.unlink(missing_ok=True)
except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, RuntimeError, json.JSONDecodeError, KeyError, OSError) as error:
    finish(f"The project report is still saved at {report_path} and will retry after a later Codex turn. {error}")

finish()
