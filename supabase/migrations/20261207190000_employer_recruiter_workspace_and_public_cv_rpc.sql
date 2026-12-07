-- Secure public CV access and establish the employer/recruiter workspace.
-- This migration is intentionally committed to the Preview branch only; it is not applied to Supabase here.

-- Public users must not read candidate_profiles directly. Authenticated candidates retain
-- table access, constrained by the existing owner-only RLS policies.
drop policy if exists "Public can view published candidate profiles" on public.candidate_profiles;
revoke select on table public.candidate_profiles from anon;
revoke select on table public.candidate_profiles from authenticated;
grant select on table public.candidate_profiles to authenticated;

create or replace function public.get_public_candidate_profile(p_profile_slug text)
returns table (
  profile_slug text,
  full_name text,
  professional_title text,
  island text,
  municipality text,
  professional_summary text,
  experience text,
  education text,
  skills text[],
  availability text,
  photo_path text,
  show_contact_details boolean,
  nationality text,
  experience_entries jsonb,
  education_entries jsonb,
  languages text[],
  certifications text
)
language sql
security definer
set search_path = public
stable
as $$
  select
    p.profile_slug, p.full_name, p.professional_title, p.island, p.municipality,
    p.professional_summary, p.experience, p.education, p.skills, p.availability,
    p.photo_path, p.show_contact_details, p.nationality, p.experience_entries,
    p.education_entries, p.languages, p.certifications
  from public.candidate_profiles p
  where p.profile_slug = p_profile_slug
    and p.is_public = true
  limit 1;
$$;

revoke all on function public.get_public_candidate_profile(text) from public;
grant execute on function public.get_public_candidate_profile(text) to anon, authenticated;

create table if not exists public.employer_companies (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null unique references auth.users(id) on delete cascade,
  company_name text not null check (char_length(btrim(company_name)) between 2 and 140),
  sector text not null default '' check (char_length(sector) <= 100),
  island text not null default '' check (char_length(island) <= 60),
  municipality text not null default '' check (char_length(municipality) <= 80),
  website text not null default '' check (char_length(website) <= 240),
  description text not null default '' check (char_length(description) <= 2400),
  contact_email text not null default '' check (char_length(contact_email) <= 254),
  contact_phone text not null default '' check (char_length(contact_phone) <= 40),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.employer_companies enable row level security;
grant select, insert, update, delete on public.employer_companies to authenticated;
drop policy if exists "Companies owners manage their company profile" on public.employer_companies;
create policy "Companies owners manage their company profile"
on public.employer_companies for all to authenticated
using ((select auth.uid()) = owner_user_id)
with check ((select auth.uid()) = owner_user_id);

create table if not exists public.job_vacancies (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.employer_companies(id) on delete cascade,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 3 and 140),
  category text not null default '' check (char_length(category) <= 100),
  description text not null check (char_length(btrim(description)) between 20 and 5000),
  island text not null default '' check (char_length(island) <= 60),
  municipality text not null default '' check (char_length(municipality) <= 80),
  employment_type text not null default 'Tempo inteiro' check (employment_type in ('Tempo inteiro','Tempo parcial','Temporário','Estágio','Prestação de serviços')),
  salary_min numeric(12,2),
  salary_max numeric(12,2),
  status text not null default 'draft' check (status in ('draft','published','closed')),
  expires_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint job_vacancies_salary_range check (salary_min is null or salary_max is null or salary_max >= salary_min)
);
alter table public.job_vacancies enable row level security;
grant select on public.job_vacancies to anon, authenticated;
grant insert, update, delete on public.job_vacancies to authenticated;
drop policy if exists "Published vacancies are public" on public.job_vacancies;
create policy "Published vacancies are public"
on public.job_vacancies for select to anon, authenticated
using (status = 'published');
drop policy if exists "Company owners read their vacancies" on public.job_vacancies;
create policy "Company owners read their vacancies"
on public.job_vacancies for select to authenticated
using (exists (select 1 from public.employer_companies c where c.id = company_id and c.owner_user_id = (select auth.uid())));
drop policy if exists "Company owners create vacancies" on public.job_vacancies;
create policy "Company owners create vacancies"
on public.job_vacancies for insert to authenticated
with check (
  created_by = (select auth.uid())
  and exists (select 1 from public.employer_companies c where c.id = company_id and c.owner_user_id = (select auth.uid()))
);
drop policy if exists "Company owners update vacancies" on public.job_vacancies;
create policy "Company owners update vacancies"
on public.job_vacancies for update to authenticated
using (exists (select 1 from public.employer_companies c where c.id = company_id and c.owner_user_id = (select auth.uid())))
with check (exists (select 1 from public.employer_companies c where c.id = company_id and c.owner_user_id = (select auth.uid())));
drop policy if exists "Company owners delete vacancies" on public.job_vacancies;
create policy "Company owners delete vacancies"
on public.job_vacancies for delete to authenticated
using (exists (select 1 from public.employer_companies c where c.id = company_id and c.owner_user_id = (select auth.uid())));

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  vacancy_id uuid not null references public.job_vacancies(id) on delete cascade,
  candidate_user_id uuid not null references auth.users(id) on delete cascade,
  cover_note text not null default '' check (char_length(cover_note) <= 2000),
  status text not null default 'submitted' check (status in ('submitted','under_review','shortlisted','rejected','hired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (vacancy_id, candidate_user_id)
);
alter table public.job_applications enable row level security;
grant select, insert, update on public.job_applications to authenticated;
drop policy if exists "Candidates view their own applications" on public.job_applications;
create policy "Candidates view their own applications"
on public.job_applications for select to authenticated
using (candidate_user_id = (select auth.uid()));
drop policy if exists "Employers view applications to their vacancies" on public.job_applications;
create policy "Employers view applications to their vacancies"
on public.job_applications for select to authenticated
using (
  exists (
    select 1 from public.job_vacancies v
    join public.employer_companies c on c.id = v.company_id
    where v.id = vacancy_id and c.owner_user_id = (select auth.uid())
  )
);
drop policy if exists "Candidates apply to published vacancies" on public.job_applications;
create policy "Candidates apply to published vacancies"
on public.job_applications for insert to authenticated
with check (
  candidate_user_id = (select auth.uid())
  and exists (select 1 from public.job_vacancies v where v.id = vacancy_id and v.status = 'published')
);
drop policy if exists "Employers update application status" on public.job_applications;
create policy "Employers update application status"
on public.job_applications for update to authenticated
using (
  exists (
    select 1 from public.job_vacancies v
    join public.employer_companies c on c.id = v.company_id
    where v.id = vacancy_id and c.owner_user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1 from public.job_vacancies v
    join public.employer_companies c on c.id = v.company_id
    where v.id = vacancy_id and c.owner_user_id = (select auth.uid())
  )
);

create or replace function public.search_public_candidates(
  p_search text default '',
  p_island text default '',
  p_availability text default 'available'
)
returns table (
  profile_slug text,
  full_name text,
  professional_title text,
  island text,
  municipality text,
  professional_summary text,
  skills text[],
  availability text,
  nationality text,
  experience_entries jsonb,
  education_entries jsonb,
  languages text[],
  certifications text
)
language sql
security definer
set search_path = public
stable
as $$
  select p.profile_slug, p.full_name, p.professional_title, p.island, p.municipality,
         p.professional_summary, p.skills, p.availability, p.nationality,
         p.experience_entries, p.education_entries, p.languages, p.certifications
  from public.candidate_profiles p
  where p.is_public = true
    and (coalesce(p_island, '') = '' or p.island = p_island)
    and (coalesce(p_availability, '') = '' or p.availability = p_availability)
    and (
      coalesce(p_search, '') = ''
      or p.full_name ilike '%' || p_search || '%'
      or p.professional_title ilike '%' || p_search || '%'
      or p.professional_summary ilike '%' || p_search || '%'
      or exists (select 1 from unnest(p.skills) s where s ilike '%' || p_search || '%')
    )
  order by p.updated_at desc
  limit 60;
$$;
revoke all on function public.search_public_candidates(text,text,text) from public;
grant execute on function public.search_public_candidates(text,text,text) to authenticated;

comment on table public.employer_companies is 'Private employer profile owned by one authenticated account.';
comment on table public.job_vacancies is 'Job vacancies; only published vacancies are publicly visible.';
comment on table public.job_applications is 'Applications are visible only to the candidate and the owner of the vacancy.';


-- Keep public CV photographs readable without granting public SELECT on candidate_profiles.
create or replace function public.is_public_candidate_photo(p_object_name text)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.candidate_profiles p
    where p.photo_path = p_object_name and p.is_public = true
  );
$$;
revoke all on function public.is_public_candidate_photo(text) from public;
grant execute on function public.is_public_candidate_photo(text) to anon, authenticated;

drop policy if exists "Candidates and public CV viewers read CV photo" on storage.objects;
create policy "Candidates and public CV viewers read CV photo"
on storage.objects for select to anon, authenticated
using (
  bucket_id = 'candidate-cv-photos'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or public.is_public_candidate_photo(name)
  )
);
