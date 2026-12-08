create table if not exists public.candidate_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  profile_slug text not null unique,
  full_name text not null check (char_length(btrim(full_name)) between 2 and 120),
  professional_title text not null check (char_length(btrim(professional_title)) between 2 and 120),
  island text not null default '' check (char_length(island) <= 60),
  municipality text not null default '' check (char_length(municipality) <= 80),
  professional_summary text not null default '' check (char_length(professional_summary) <= 1600),
  experience text not null default '' check (char_length(experience) <= 2400),
  education text not null default '' check (char_length(education) <= 1600),
  skills text[] not null default '{}'::text[] check (cardinality(skills) <= 30),
  availability text not null default 'available' check (availability in ('available','employed','not_looking')),
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint candidate_profiles_slug_format check (profile_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(profile_slug) between 4 and 90)
);

alter table public.candidate_profiles enable row level security;

grant select on public.candidate_profiles to anon, authenticated;
grant insert, update, delete on public.candidate_profiles to authenticated;

drop policy if exists "Public can view published candidate profiles" on public.candidate_profiles;
create policy "Public can view published candidate profiles"
on public.candidate_profiles for select
to anon, authenticated
using (is_public = true);

drop policy if exists "Candidates can view their own profile" on public.candidate_profiles;
create policy "Candidates can view their own profile"
on public.candidate_profiles for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Candidates can create their own profile" on public.candidate_profiles;
create policy "Candidates can create their own profile"
on public.candidate_profiles for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Candidates can update their own profile" on public.candidate_profiles;
create policy "Candidates can update their own profile"
on public.candidate_profiles for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Candidates can delete their own profile" on public.candidate_profiles;
create policy "Candidates can delete their own profile"
on public.candidate_profiles for delete
to authenticated
using ((select auth.uid()) = user_id);

comment on table public.candidate_profiles is 'Candidate CV profiles. Only explicitly public profiles are readable by visitors; private contact details are not stored here.';
