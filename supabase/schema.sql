create table public.integration_secrets (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  token_hash text not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_user_id text not null,
  name text not null check (length(name) between 1 and 120),
  description text not null default '',
  repository_url text,
  default_branch text not null default 'main',
  status text not null default 'active' check (status in ('active', 'paused', 'completed')),
  current_summary text not null default '',
  remaining_work jsonb not null default '[]'::jsonb,
  blockers jsonb not null default '[]'::jsonb,
  next_steps jsonb not null default '[]'::jsonb,
  last_report_at timestamptz,
  last_report_source text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  source_report_id text not null,
  source text not null check (source in ('codex-cli', 'codex-cloud', 'manual')),
  summary text not null,
  remaining_work jsonb not null default '[]'::jsonb,
  blockers jsonb not null default '[]'::jsonb,
  next_steps jsonb not null default '[]'::jsonb,
  links jsonb not null default '[]'::jsonb,
  occurred_at timestamptz not null,
  created_at timestamptz not null default now(),
  unique(project_id, source_report_id)
);

create index reports_project_time_idx on public.reports(project_id, occurred_at desc);

create table public.roadmap_releases (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  version_name text not null,
  description text not null default '',
  status text not null default 'planned' check (status in ('planned', 'in_progress', 'completed')),
  target_date date,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(project_id, version_name)
);

create table public.roadmap_suggestions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  report_id uuid references public.reports(id) on delete set null,
  release_name text not null,
  title text not null,
  description text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'dismissed')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table public.roadmap_items (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  release_id uuid references public.roadmap_releases(id) on delete set null,
  suggestion_id uuid unique references public.roadmap_suggestions(id) on delete set null,
  title text not null,
  description text not null default '',
  status text not null default 'todo' check (status in ('todo', 'in_progress', 'done')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.agent_tokens (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  label text not null,
  auth_user_id uuid not null unique,
  token_hash text unique,
  created_at timestamptz not null default now(),
  last_used_at timestamptz,
  revoked_at timestamptz
);

create index agent_tokens_project_idx on public.agent_tokens(project_id);

alter table public.integration_secrets enable row level security;
alter table public.projects enable row level security;
alter table public.reports enable row level security;
alter table public.roadmap_releases enable row level security;
alter table public.roadmap_suggestions enable row level security;
alter table public.roadmap_items enable row level security;
alter table public.agent_tokens enable row level security;

revoke all on public.integration_secrets, public.projects, public.reports,
  public.roadmap_releases, public.roadmap_suggestions, public.roadmap_items,
  public.agent_tokens from anon, authenticated;
grant all on public.integration_secrets, public.projects, public.reports,
  public.roadmap_releases, public.roadmap_suggestions, public.roadmap_items,
  public.agent_tokens to service_role;

create or replace function public.submit_agent_report(
  p_project_id uuid,
  p_owner_user_id text,
  p_source_report_id text,
  p_source text,
  p_summary text,
  p_remaining_work jsonb,
  p_blockers jsonb,
  p_next_steps jsonb,
  p_links jsonb,
  p_occurred_at timestamptz,
  p_suggestions jsonb
) returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
  report_row public.reports;
  suggestion jsonb;
begin
  if not exists (
    select 1 from public.projects
    where id = p_project_id and owner_user_id = p_owner_user_id
  ) then
    raise exception 'Project not found';
  end if;

  insert into public.reports (
    project_id, source_report_id, source, summary, remaining_work,
    blockers, next_steps, links, occurred_at
  ) values (
    p_project_id, p_source_report_id, p_source, p_summary, p_remaining_work,
    p_blockers, p_next_steps, p_links, p_occurred_at
  )
  on conflict (project_id, source_report_id) do nothing
  returning * into report_row;

  if report_row.id is null then
    return jsonb_build_object('duplicate', true);
  end if;

  update public.projects
  set current_summary = p_summary,
      remaining_work = p_remaining_work,
      blockers = p_blockers,
      next_steps = p_next_steps,
      last_report_at = p_occurred_at,
      last_report_source = p_source,
      updated_at = now()
  where id = p_project_id
    and owner_user_id = p_owner_user_id
    and (last_report_at is null or p_occurred_at >= last_report_at);

  for suggestion in select * from jsonb_array_elements(coalesce(p_suggestions, '[]'::jsonb)) loop
    insert into public.roadmap_suggestions (
      project_id, report_id, release_name, title, description
    ) values (
      p_project_id,
      report_row.id,
      left(coalesce(suggestion->>'release_name', 'Future'), 120),
      left(coalesce(suggestion->>'title', 'Untitled suggestion'), 200),
      left(coalesce(suggestion->>'description', ''), 4000)
    );
  end loop;

  return jsonb_build_object('duplicate', false, 'report_id', report_row.id);
end;
$$;

create or replace function public.review_roadmap_suggestion(
  p_suggestion_id uuid,
  p_owner_user_id text,
  p_decision text
) returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
  suggestion_row public.roadmap_suggestions;
  release_row public.roadmap_releases;
begin
  if p_decision not in ('approved', 'dismissed') then
    raise exception 'Invalid decision';
  end if;

  select s.* into suggestion_row
  from public.roadmap_suggestions s
  join public.projects p on p.id = s.project_id
  where s.id = p_suggestion_id and p.owner_user_id = p_owner_user_id
  for update of s;

  if not found then
    raise exception 'Suggestion not found';
  end if;

  if suggestion_row.status <> 'pending' then
    return jsonb_build_object('status', suggestion_row.status);
  end if;

  if p_decision = 'approved' then
    insert into public.roadmap_releases (project_id, version_name, status)
    values (suggestion_row.project_id, suggestion_row.release_name, 'planned')
    on conflict (project_id, version_name)
    do update set updated_at = now()
    returning * into release_row;

    insert into public.roadmap_items (
      project_id, release_id, suggestion_id, title, description
    ) values (
      suggestion_row.project_id, release_row.id, suggestion_row.id,
      suggestion_row.title, suggestion_row.description
    ) on conflict (suggestion_id) do nothing;
  end if;

  update public.roadmap_suggestions
  set status = p_decision, reviewed_at = now()
  where id = suggestion_row.id;

  return jsonb_build_object('status', p_decision);
end;
$$;

revoke all on function public.submit_agent_report(uuid, text, text, text, text, jsonb, jsonb, jsonb, jsonb, timestamptz, jsonb) from public, anon, authenticated;
revoke all on function public.review_roadmap_suggestion(uuid, text, text) from public, anon, authenticated;
grant execute on function public.submit_agent_report(uuid, text, text, text, text, jsonb, jsonb, jsonb, jsonb, timestamptz, jsonb) to service_role;
grant execute on function public.review_roadmap_suggestion(uuid, text, text) to service_role;
