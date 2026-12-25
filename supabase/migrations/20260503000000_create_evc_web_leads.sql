-- Shared EVC Supabase tables for cross-project lead & subscriber sharing
-- Links EVC Web, EVC Client Portal, EVC ERP (EVC Cloud), and EVC Marketplace
-- Shared Supabase project: unuhnhknczcgxqaekzrh

create table if not exists public.web_contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  email text not null,
  message text not null default '',
  source text not null default 'evc-web',
  project_slug text,
  portal_project_id uuid references public.portal_projects(id) on delete set null,
  status text not null default 'new',
  received_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.web_newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  user_group text not null default 'luxury-owners',
  source text not null default 'evc-web',
  subscribed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists idx_web_contact_inquiries_status on public.web_contact_inquiries (status, created_at desc);
create index if not exists idx_web_contact_inquiries_project on public.web_contact_inquiries (portal_project_id);

alter table public.web_contact_inquiries enable row level security;
alter table public.web_newsletter_subscribers enable row level security;

-- Public visitors (anon) and signed-in users (authenticated) can submit leads/subscriptions
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'web_contact_inquiries' and policyname = 'Allow public contact submissions'
  ) then
    create policy "Allow public contact submissions"
      on public.web_contact_inquiries
      for insert
      to anon, authenticated
      with check (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'web_newsletter_subscribers' and policyname = 'Allow public newsletter signups'
  ) then
    create policy "Allow public newsletter signups"
      on public.web_newsletter_subscribers
      for insert
      to anon, authenticated
      with check (true);
  end if;

  -- EVC ERP / Client Portal admins can view and manage leads across the shared EVC suite
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'web_contact_inquiries' and policyname = 'Portal admins can manage web inquiries'
  ) then
    create policy "Portal admins can manage web inquiries"
      on public.web_contact_inquiries
      for all
      to authenticated
      using (
        exists (
          select 1 from public.portal_admin_roles par
          where par.user_id = auth.uid()
        )
      )
      with check (
        exists (
          select 1 from public.portal_admin_roles par
          where par.user_id = auth.uid()
        )
      );
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'web_newsletter_subscribers' and policyname = 'Portal admins can view newsletter subscribers'
  ) then
    create policy "Portal admins can view newsletter subscribers"
      on public.web_newsletter_subscribers
      for select
      to authenticated
      using (
        exists (
          select 1 from public.portal_admin_roles par
          where par.user_id = auth.uid()
        )
      );
  end if;
end $$;
