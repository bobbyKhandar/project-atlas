const projectUrl = Deno.env.get("SUPABASE_URL")!;
const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
const databaseKey = secretKeys.default ?? Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const jsonHeaders = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function respond(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: jsonHeaders });
}

async function digest(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("");
}

function adminHeaders(prefer?: string): HeadersInit {
  return {
    apikey: databaseKey,
    authorization: `Bearer ${databaseKey}`,
    "content-type": "application/json",
    ...(prefer ? { prefer } : {}),
  };
}

async function query(table: string, params: Record<string, string>, options: {
  method?: string;
  body?: unknown;
  prefer?: string;
} = {}): Promise<any> {
  const url = new URL(`${projectUrl}/rest/v1/${table}`);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const response = await fetch(url, {
    method: options.method ?? "GET",
    headers: adminHeaders(options.prefer),
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`Database request failed (${response.status}): ${text.slice(0, 500)}`);
  return text ? JSON.parse(text) : null;
}

async function rpc(name: string, body: Record<string, unknown>): Promise<any> {
  const response = await fetch(`${projectUrl}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: adminHeaders(),
    body: JSON.stringify(body),
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`Database operation failed (${response.status}): ${text.slice(0, 500)}`);
  return text ? JSON.parse(text) : null;
}

function text(value: unknown, limit = 4000): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function repositoryUrl(value: unknown): string | null {
  const input = text(value, 2000);
  if (!input) return null;
  const url = new URL(input);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Repository links must use HTTP or HTTPS.");
  }
  return url.toString();
}

function stringList(value: unknown, limit = 50): string[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, limit).map(item => text(item, 500)).filter(Boolean);
}

function safeLinks(value: unknown): Array<{ title: string; url: string }> {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 10).flatMap(item => {
    try {
      const url = new URL(text(item?.url, 2000));
      if (url.protocol !== "https:" && url.protocol !== "http:") return [];
      return [{ title: text(item?.title, 120) || url.hostname, url: url.toString() }];
    } catch {
      return [];
    }
  });
}

async function siteRequest(request: Request, body: any, userId: string): Promise<Response> {
  const suppliedSecret = request.headers.get("x-projects-site-secret") ?? "";
  const siteSecretHash = await digest(suppliedSecret);
  const secretRows = await query("integration_secrets", {
    select: "id",
    token_hash: `eq.${siteSecretHash}`,
    name: "eq.chatgpt-site",
    active: "eq.true",
    limit: "1",
  });
  if (!secretRows?.length) return respond({ error: "Unauthorized" }, 401);

  const action = text(body.action, 80);
  if (action === "list_projects") {
    const projects = await query("projects", {
      select: "*",
      owner_user_id: `eq.${userId}`,
      order: "updated_at.desc",
    });
    return respond({ projects });
  }

  if (action === "create_project") {
    const name = text(body.name, 120);
    if (!name) return respond({ error: "Add a project name first." }, 400);
    let repository: string | null;
    try {
      repository = repositoryUrl(body.repository_url);
    } catch (error) {
      return respond({ error: error instanceof Error ? error.message : "The repository URL is invalid." }, 400);
    }
    const project = (await query("projects", {}, {
      method: "POST",
      prefer: "return=representation",
      body: {
        owner_user_id: userId,
        name,
        description: text(body.description),
        repository_url: repository,
        default_branch: text(body.default_branch, 120) || "main",
      },
    }))?.[0];
    return respond({ project }, 201);
  }

  const projectId = text(body.project_id, 80);
  if (!projectId) return respond({ error: "Choose a project first." }, 400);
  const owned = await query("projects", {
    select: "*",
    id: `eq.${projectId}`,
    owner_user_id: `eq.${userId}`,
    limit: "1",
  });
  const project = owned?.[0];
  if (!project) return respond({ error: "Project not found." }, 404);

  if (action === "read_project") {
    const [reports, releases, items, suggestions, tokens] = await Promise.all([
      query("reports", { select: "*", project_id: `eq.${projectId}`, order: "occurred_at.desc", limit: "30" }),
      query("roadmap_releases", { select: "*", project_id: `eq.${projectId}`, order: "sort_order.asc,created_at.asc" }),
      query("roadmap_items", { select: "*", project_id: `eq.${projectId}`, order: "sort_order.asc,created_at.asc" }),
      query("roadmap_suggestions", { select: "*", project_id: `eq.${projectId}`, order: "created_at.desc", limit: "50" }),
      query("agent_tokens", { select: "id,label,created_at,last_used_at,revoked_at", project_id: `eq.${projectId}`, order: "created_at.desc" }),
    ]);
    return respond({ project, reports, releases, items, suggestions, tokens });
  }

  if (action === "update_project") {
    const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (body.repository_url !== undefined) {
      try {
        patch.repository_url = repositoryUrl(body.repository_url);
      } catch (error) {
        return respond({ error: error instanceof Error ? error.message : "The repository URL is invalid." }, 400);
      }
    }
    for (const key of ["name", "description", "repository_url", "default_branch", "status"]) {
      if (key !== "repository_url" && body[key] !== undefined) patch[key] = text(body[key], key === "name" ? 120 : 4000);
    }
    const rows = await query("projects", { id: `eq.${projectId}`, owner_user_id: `eq.${userId}`, select: "*" }, {
      method: "PATCH", prefer: "return=representation", body: patch,
    });
    return respond({ project: rows?.[0] });
  }

  if (action === "create_agent_token") {
    const rawToken = `prj_${crypto.randomUUID().replaceAll("-", "")}${crypto.randomUUID().replaceAll("-", "")}`;
    const rows = await query("agent_tokens", {}, {
      method: "POST",
      prefer: "return=representation",
      body: { project_id: projectId, label: text(body.label, 120) || "Codex", token_hash: await digest(rawToken) },
    });
    return respond({ token: rawToken, record: rows?.[0] }, 201);
  }

  if (action === "revoke_agent_token") {
    const tokenId = text(body.token_id, 80);
    const rows = await query("agent_tokens", { id: `eq.${tokenId}`, project_id: `eq.${projectId}`, revoked_at: "is.null" }, {
      method: "PATCH", prefer: "return=representation", body: { revoked_at: new Date().toISOString() },
    });
    return respond({ revoked: Boolean(rows?.length) });
  }

  if (action === "review_suggestion") {
    const result = await rpc("review_roadmap_suggestion", {
      p_suggestion_id: text(body.suggestion_id, 80),
      p_owner_user_id: userId,
      p_decision: body.decision === "approved" ? "approved" : "dismissed",
    });
    return respond({ result });
  }

  if (action === "create_release") {
    const versionName = text(body.version_name, 120);
    if (!versionName) return respond({ error: "Add a release name first." }, 400);
    const rows = await query("roadmap_releases", {}, {
      method: "POST", prefer: "return=representation",
      body: {
        project_id: projectId,
        version_name: versionName,
        description: text(body.description),
        target_date: text(body.target_date, 40) || null,
        sort_order: 100,
      },
    });
    return respond({ release: rows?.[0] }, 201);
  }

  if (action === "update_release") {
    const releaseId = text(body.release_id, 80);
    const status = ["planned", "in_progress", "completed"].includes(body.status) ? body.status : "planned";
    const rows = await query("roadmap_releases", { id: `eq.${releaseId}`, project_id: `eq.${projectId}`, select: "*" }, {
      method: "PATCH", prefer: "return=representation",
      body: { status, updated_at: new Date().toISOString() },
    });
    return respond({ release: rows?.[0] });
  }

  if (action === "create_item") {
    const title = text(body.title, 200);
    if (!title) return respond({ error: "Add a roadmap item first." }, 400);
    const releaseId = text(body.release_id, 80);
    if (releaseId) {
      const releases = await query("roadmap_releases", {
        select: "id",
        id: `eq.${releaseId}`,
        project_id: `eq.${projectId}`,
        limit: "1",
      });
      if (!releases?.length) return respond({ error: "Choose a release from this project." }, 400);
    }
    const rows = await query("roadmap_items", {}, {
      method: "POST", prefer: "return=representation",
      body: {
        project_id: projectId,
        release_id: releaseId || null,
        title,
        description: text(body.description),
        status: "todo",
        sort_order: 100,
      },
    });
    return respond({ item: rows?.[0] }, 201);
  }

  if (action === "update_item") {
    const itemId = text(body.item_id, 80);
    const status = ["todo", "in_progress", "done"].includes(body.status) ? body.status : "todo";
    const rows = await query("roadmap_items", { id: `eq.${itemId}`, project_id: `eq.${projectId}`, select: "*" }, {
      method: "PATCH", prefer: "return=representation",
      body: { status, updated_at: new Date().toISOString() },
    });
    return respond({ item: rows?.[0] });
  }

  return respond({ error: "Unknown action." }, 404);
}

async function agentReport(request: Request, body: any): Promise<Response> {
  const token = request.headers.get("x-agent-token") ?? "";
  if (!token) return respond({ error: "Missing agent token." }, 401);
  const records = await query("agent_tokens", {
    select: "id,project_id,revoked_at",
    token_hash: `eq.${await digest(token)}`,
    revoked_at: "is.null",
    limit: "1",
  });
  const record = records?.[0];
  if (!record) return respond({ error: "Agent token is invalid or revoked." }, 401);
  const projects = await query("projects", {
    select: "owner_user_id",
    id: `eq.${record.project_id}`,
    limit: "1",
  });
  const project = projects?.[0];
  if (!project) return respond({ error: "Project not found." }, 404);

  const summary = text(body.summary);
  const sourceReportId = text(body.report_id, 180);
  if (!summary || !sourceReportId) return respond({ error: "A report ID and summary are required." }, 400);
  const source = ["codex-cli", "codex-cloud", "manual"].includes(body.source) ? body.source : "manual";
  const occurredAt = new Date(body.occurred_at ?? Date.now());
  if (!Number.isFinite(occurredAt.getTime())) return respond({ error: "The report timestamp is invalid." }, 400);
  if (occurredAt.getTime() > Date.now() + 5 * 60 * 1000) {
    return respond({ error: "The report timestamp is too far in the future." }, 400);
  }
  const suggestions = Array.isArray(body.suggestions) ? body.suggestions.slice(0, 20).map(item => ({
    release_name: text(item?.release_name, 120) || "Future",
    title: text(item?.title, 200) || "Untitled suggestion",
    description: text(item?.description),
  })) : [];

  const result = await rpc("submit_agent_report", {
    p_project_id: record.project_id,
    p_owner_user_id: project.owner_user_id,
    p_source_report_id: sourceReportId,
    p_source: source,
    p_summary: summary,
    p_remaining_work: stringList(body.remaining_work),
    p_blockers: stringList(body.blockers),
    p_next_steps: stringList(body.next_steps),
    p_links: safeLinks(body.links),
    p_occurred_at: occurredAt.toISOString(),
    p_suggestions: suggestions,
  });
  await query("agent_tokens", { id: `eq.${record.id}` }, {
    method: "PATCH", body: { last_used_at: new Date().toISOString() },
  });
  return respond({ accepted: true, ...result });
}

Deno.serve(async request => {
  if (request.method !== "POST") return respond({ error: "Use POST." }, 405);
  let body: any;
  const rawBody = await request.text();
  if (rawBody.length > 100_000) return respond({ error: "Report is too large." }, 413);
  try {
    body = JSON.parse(rawBody);
  } catch {
    return respond({ error: "Send a JSON request body." }, 400);
  }

  try {
    if (request.headers.get("x-agent-token")) return await agentReport(request, body);
    const userId = request.headers.get("x-projects-user-id")?.trim() ?? "";
    if (!userId) return respond({ error: "Sign in with ChatGPT to use the dashboard." }, 401);
    return await siteRequest(request, body, userId);
  } catch (error) {
    console.error(error);
    return respond({ error: error instanceof Error ? error.message : "The request could not be completed." }, 500);
  }
});
