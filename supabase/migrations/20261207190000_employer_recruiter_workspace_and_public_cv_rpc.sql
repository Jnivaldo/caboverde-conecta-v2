-- Employer/recruiter workspace and private storage for candidate-only CV fields.
-- This migration is committed to the Preview branch. Apply to Supabase only after the
-- production/preview rollout sequence is agreed; no live database changes are made here.

-- Move sensitive candidate details out of the publicly-readable CV table.
create table if not exists public.candidate_profile_private (
  user_id uuid primary key references public.candidate_profiles(user_id) on delete cascade,
  birth_date date,
  driver_license text not null default '' check (char_length(driver_license) <= 120),
  updated_at timestamptz not null default now()
);
alter table public.candidate_profile_private enable row level security;
grant select, insert, update, delete on public.candidate_profile_private to authenticated;
drop policy if exists "Candidates manage their private CV details" on public.candidate_profile_private;
create policy "Candidates manage their private CV details"
on public.candidate_profile_private for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

insert into public.candidate_profile_private (user_id, birth_date, driver_license)
select user_id, birth_date, driver_license
from public.candidate_profiles
on conflict (user_id) do update
set birth_date = excluded.birth_date,
    driver_license = excluded.driver_license,
    updated_at = now();

alter table public.candidate_profiles
  drop column if exists birth_date,
  drop column if exists driver_license;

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
with check (created_by = (select auth.uid()) and exists (select 1 from public.employer_companies c where c.id = company_id and c.owner_user_id = (select auth.uid())));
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
grant select, insert on public.job_applications to authenticated;
grant update (status, updated_at) on public.job_applications to authenticated;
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
  and status = 'submitted'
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
create index if not exists job_vacancies_company_status_created_idx
  on public.job_vacancies (company_id, status, created_at desc);
create index if not exists job_applications_vacancy_created_idx
  on public.job_applications (vacancy_id, created_at desc);

comment on table public.candidate_profile_private is 'Private candidate-only data; birth date and driving licence are not exposed through public CV queries.';
comment on table public.employer_companies is 'Private employer profile owned by one authenticated account.';
comment on table public.job_vacancies is 'Job vacancies; only published vacancies are publicly visible.';
comment on table public.job_applications is 'Applications are visible only to the candidate and the owner of the vacancy.';
