import { createServer } from "node:http";
import worker from "../src/worker.js";

const previewProjects = [
  {
    id: "49d1d6b5-6eb7-4c4c-8a7a-89e59b0b457d",
    name: "Customer portal",
    description: "Self-service account and billing tools for teams.",
    repository_url: "https://github.com/example/customer-portal",
    status: "active",
    current_summary: "The account and billing views are in place. The current focus is finishing the access controls and preparing the beta rollout.",
    remaining_work: ["Add a team roles settings page", "Run the billing flow against the test environment"],
    blockers: ["Waiting on the staging payment webhook secret"],
    next_steps: ["Finish role editing", "Test the billing webhook end to end"],
    last_report_at: new Date().toISOString(),
    last_report_source: "codex-cli",
    default_branch: "main",
  },
  {
    id: "c92433bd-0a44-48c6-a15e-87b3ef0cc104",
    name: "Design system",
    description: "Shared components and tokens for the product suite.",
    status: "paused",
    current_summary: "The first component set is ready for review.",
    remaining_work: ["Document the color tokens"],
    blockers: [],
    next_steps: ["Review component naming"],
    last_report_at: null,
    last_report_source: null,
    default_branch: "main",
  },
];

const previewDetail = {
  project: previewProjects[0],
  reports: [
    {
      id: "report-1",
      summary: "Completed billing settings and added invoice history. Role editing remains in progress.",
      source: "codex-cli",
      occurred_at: new Date().toISOString(),
      next_steps: ["Finish role editing"],
    },
    {
      id: "report-2",
      summary: "Added the account overview and basic billing navigation.",
      source: "codex-cloud",
      occurred_at: new Date(Date.now() - 86400000).toISOString(),
      next_steps: [],
    },
  ],
  releases: [
    { id: "release-1", version_name: "v1.0", description: "Private beta", status: "in_progress", target_date: "2026-12-18" },
    { id: "release-2", version_name: "v2.0", description: "Team workspaces and expanded billing", status: "planned", target_date: null },
  ],
  items: [
    { id: "item-1", release_id: "release-1", title: "Account and billing pages", status: "done", description: "" },
    { id: "item-2", release_id: "release-1", title: "Role editing", status: "in_progress", description: "Owner and member access" },
    { id: "item-3", release_id: "release-2", title: "Team workspaces", status: "todo", description: "Manage multiple teams" },
  ],
  suggestions: [
    { id: "suggestion-1", release_name: "v2.0", title: "Add audit history for workspace changes", description: "The recent access-control work suggests a need to track who changed roles and when.", status: "pending" },
  ],
  tokens: [],
};

const env = {
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_preview",
  PROJECTS_SITE_SECRET: "preview-only",
};

function send(response, nodeResponse) {
  nodeResponse.writeHead(response.status, Object.fromEntries(response.headers));
  response.body ? response.body.pipeTo(new WritableStream({
    write(chunk) { nodeResponse.write(chunk); },
    close() { nodeResponse.end(); },
  })) : nodeResponse.end();
}

const server = createServer(async (incoming, outgoing) => {
  const url = new URL(incoming.url, "http://localhost");
  const headers = new Headers(incoming.headers);
  headers.set("oai-authenticated-user-id", "preview-owner");
  headers.set("oai-authenticated-user-full-name", "Preview owner");
  headers.set("oai-authenticated-user-email", "preview@example.test");

  if (url.pathname === "/api" && incoming.method === "POST") {
    const chunks = [];
    for await (const chunk of incoming) chunks.push(chunk);
    const { action } = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    const empty = url.searchParams.has("empty");
    const body = action === "list_projects" ? { projects: empty ? [] : previewProjects } : { ...previewDetail };
    outgoing.writeHead(200, { "content-type": "application/json" });
    outgoing.end(JSON.stringify(body));
    return;
  }

  const body = incoming.method === "GET" || incoming.method === "HEAD" ? undefined : incoming;
  const request = new Request(url, { method: incoming.method, headers, body, duplex: body ? "half" : undefined });
  const response = await worker.fetch(request, env);
  send(response, outgoing);
});

server.listen(4173, "127.0.0.1", () => {
  console.log("Projects preview listening on http://127.0.0.1:4173");
});
