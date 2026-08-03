-- Execute este arquivo no SQL Editor do Supabase.
-- O conteúdo funcional de cada registro é armazenado em JSONB.

create table if not exists public.events (
  id text primary key,
  user_id uuid not null default auth.uid(),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.collections (
  id text primary key,
  user_id uuid not null default auth.uid(),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.roadmap (
  id text primary key,
  user_id uuid not null default auth.uid(),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.launches (
  id text primary key,
  user_id uuid not null default auth.uid(),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.products (
  id text primary key,
  user_id uuid not null default auth.uid(),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.movements (
  id text primary key,
  user_id uuid not null default auth.uid(),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.tasks (
  id text primary key,
  user_id uuid not null default auth.uid(),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.events enable row level security;
alter table public.collections enable row level security;
alter table public.roadmap enable row level security;
alter table public.launches enable row level security;
alter table public.products enable row level security;
alter table public.movements enable row level security;
alter table public.tasks enable row level security;

do $$
declare t text;
begin
  foreach t in array array['events','collections','roadmap','launches','products','movements','tasks']
  loop
    execute format('drop policy if exists "users_manage_own_%s" on public.%I', t, t);
    execute format(
      'create policy "users_manage_own_%s" on public.%I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)',
      t, t
    );
  end loop;
end $$;

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['events','collections','roadmap','launches','products','movements','tasks']
  loop
    execute format('drop trigger if exists touch_%s on public.%I', t, t);
    execute format(
      'create trigger touch_%s before update on public.%I for each row execute function public.touch_updated_at()',
      t, t
    );
  end loop;
end $$;
