create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  form_type text not null,
  name text not null,
  phone text,
  email text,
  message text,
  property_title text,
  property_id text,
  selected_date date,
  selected_time text,
  source_page text,
  lead_status text not null default 'new',
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_form_type_idx on public.leads (form_type);
create index if not exists leads_status_idx on public.leads (lead_status);
create index if not exists leads_payload_idx on public.leads using gin (payload);

alter table public.leads enable row level security;

comment on table public.leads is 'Lead submissions from Zarin website forms. Inserts are performed by the server using the Supabase service role key.';
