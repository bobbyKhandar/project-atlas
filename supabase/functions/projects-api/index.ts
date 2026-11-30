const projectUrl = Deno.env.get("SUPABASE_URL")!;
const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
const serviceKey = secretKeys.default ?? Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const jsonHeaders = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function respond(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: jsonHeaders });
}

function adminHeaders(prefer?: string): HeadersInit {
  return {
    apikey: serviceKey,
    authorization: `Bearer ${serviceKey}`,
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

async function authenticatedUser(request: Request): Promise<any | null> {
  const authorization = request.headers.get("authorization") ?? "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  const response = await fetch(`${projectUrl}/auth/v1/user`, {
    headers: { apikey: serviceKey, authorization: `Bearer ${match[1]}` },
  });
  if (!response.ok) return null;
  return await response.json();
}

function isAgent(user: any): boolean {
  return user?.app_metadata?.projects_agent === true;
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

async function createAgentUser(projectId: string, agentTokenId: string): Promise<{ email: string; password: string; userId: string }> {
  const email = `agent-${agentTokenId}@agents.projects.invalid`;
  const password = `${crypto.randomUUID().replaceAll("-", "")}${crypto.randomUUID().replaceAll("-", "")}`;
  const response = await fetch(`${projectUrl}/auth/v1/admin/users`, {
    method: "POST",
    headers: adminHeaders(),
    body: JSON.stringify({
      email,
      password,
      email_confirm: true,
      app_metadata: {
        projects_agent: true,
        project_id: projectId,
        agent_token_id: agentTokenId,
      },
    }),
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`Auth user creation failed (${response.status}): ${text.slice(0, 500)}`);
  const result = JSON.parse(text);
  const userId = result.user?.id ?? result.id;
  if (!userId) throw new Error("Auth did not return the new agent ID.");
  return { email, password, userId };
}

async function deleteAuthUser(userId: string): Promise<void> {
  await fetch(`${projectUrl}/auth/v1/admin/users/${encodeURIComponent(userId)}`, {
    method: "DELETE",
    headers: adminHeaders(),
  });
}

async function dashboardRequest(body: any, user: any): Promise<Response> {
  const userId = text(user?.id, 80);
  if (!userId) return respond({ error: "Sign in to Supabase to use the Projects dashboard." }, 401);
  if (isAgent(user)) return respond({ error: "Agent credentials can only submit progress reports." }, 403);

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
    for (const key of ["name", "description", "default_branch"] as const) {
      if (body[key] !== undefined) patch[key] = text(body[key], key === "name" ? 120 : 4000);
    }
    if (body.status !== undefined) {
      if (!["active", "paused", "completed"].includes(body.status)) return respond({ error: "Choose a valid project status." }, 400);
      patch.status = body.status;
    }
    const rows = await query("projects", { id: `eq.${projectId}`, owner_user_id: `eq.${userId}`, select: "*" }, {
      method: "PATCH", prefer: "return=representation", body: patch,
    });
    return respond({ project: rows?.[0] });
  }

  if (action === "create_agent_token") {
    const agentTokenId = crypto.randomUUID();
    const agent = await createAgentUser(projectId, agentTokenId);
    try {
      const rows = await query("agent_tokens", {}, {
        method: "POST",
        prefer: "return=representation",
        body: {
          id: agentTokenId,
          project_id: projectId,
          label: text(body.label, 120) || "Codex",
          auth_user_id: agent.userId,
        },
      });
      return respond({ credential: { email: agent.email, password: agent.password }, record: rows?.[0] }, 201);
    } catch (error) {
      await deleteAuthUser(agent.userId);
      throw error;
    }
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

async function agentReport(body: any, user: any): Promise<Response> {
  if (!isAgent(user)) return respond({ error: "Agent credentials are required for report submissions." }, 403);
  const agentTokenId = text(user?.app_metadata?.agent_token_id, 80);
  const projectId = text(user?.app_metadata?.project_id, 80);
  const records = await query("agent_tokens", {
    select: "id,project_id,auth_user_id,revoked_at",
    id: `eq.${agentTokenId}`,
    project_id: `eq.${projectId}`,
    auth_user_id: `eq.${text(user?.id, 80)}`,
    revoked_at: "is.null",
    limit: "1",
  });
  const record = records?.[0];
  if (!record) return respond({ error: "Agent credential is invalid or revoked." }, 401);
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
  const rawBody = await request.text();
  if (rawBody.length > 100_000) return respond({ error: "Report is too large." }, 413);
  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return respond({ error: "Send a JSON request body." }, 400);
  }

  try {
    const user = await authenticatedUser(request);
    if (!user?.id) return respond({ error: "Your Supabase session is invalid. Sign in again." }, 401);
    if (text(body.action, 80) === "submit_agent_report") return await agentReport(body, user);
    return await dashboardRequest(body, user);
  } catch (error) {
    console.error("Projects API request failed", error);
    return respond({ error: "The request could not be completed. Try again shortly." }, 500);
  }
});
