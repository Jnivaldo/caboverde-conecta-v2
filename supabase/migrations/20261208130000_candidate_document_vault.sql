-- Private candidate document vault (20 files per candidate, 5 MB per file).
-- This migration is committed for Preview review only; it is not applied to the live database.

create table if not exists public.candidate_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 140),
  category text not null check (category in (
    'diploma', 'certificate', 'experience', 'identity', 'professional', 'language', 'other'
  )),
  file_path text not null unique,
  mime_type text not null check (mime_type in ('application/pdf', 'image/jpeg', 'image/png')),
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 5242880),
  created_at timestamptz not null default now()
);

create index if not exists candidate_documents_user_created_idx
  on public.candidate_documents (user_id, created_at desc);

alter table public.candidate_documents enable row level security;

-- Defense in depth: the exposed Data API is for signed-in users only.
revoke all on table public.candidate_documents from anon;
grant select, insert, update, delete on table public.candidate_documents to authenticated;

drop policy if exists "Candidates view their own documents" on public.candidate_documents;
create policy "Candidates view their own documents"
  on public.candidate_documents for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Candidates upload their own documents" on public.candidate_documents;
create policy "Candidates upload their own documents"
  on public.candidate_documents for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and file_path like ((select auth.uid())::text || '/%')
  );

drop policy if exists "Candidates update their own documents" on public.candidate_documents;
create policy "Candidates update their own documents"
  on public.candidate_documents for update to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and file_path like ((select auth.uid())::text || '/%')
  );

drop policy if exists "Candidates delete their own documents" on public.candidate_documents;
create policy "Candidates delete their own documents"
  on public.candidate_documents for delete to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.enforce_candidate_document_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  document_count integer;
begin
  -- Serialize uploads per candidate to prevent simultaneous uploads exceeding the limit.
  perform 1 from auth.users where id = new.user_id for update;
  select count(*) into document_count
  from public.candidate_documents
  where user_id = new.user_id;

  if document_count >= 20 then
    raise exception 'Limite de 20 documentos por candidato atingido.'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$$;

drop trigger if exists candidate_documents_limit_before_insert on public.candidate_documents;
revoke all on function public.enforce_candidate_document_limit() from public, anon, authenticated;

create trigger candidate_documents_limit_before_insert
  before insert on public.candidate_documents
  for each row execute function public.enforce_candidate_document_limit();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'candidate-documents',
  'candidate-documents',
  false,
  5242880,
  array['application/pdf', 'image/jpeg', 'image/png']::text[]
)
on conflict (id) do update set
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = array['application/pdf', 'image/jpeg', 'image/png']::text[];

drop policy if exists "Candidates upload own private documents" on storage.objects;
create policy "Candidates upload own private documents"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'candidate-documents'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (
      select 1 from public.candidate_documents d
      where d.file_path = objects.name and d.user_id = (select auth.uid())
    )
  );

drop policy if exists "Candidates read own private documents" on storage.objects;
create policy "Candidates read own private documents"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'candidate-documents'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Candidates delete own private documents" on storage.objects;
create policy "Candidates delete own private documents"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'candidate-documents'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

comment on table public.candidate_documents is
  'Private documents uploaded by candidates. Only the owning candidate can access these files.';


-- A candidate may explicitly attach selected private documents to a job application.
create table if not exists public.job_application_documents (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.job_applications(id) on delete cascade,
  document_id uuid not null references public.candidate_documents(id) on delete cascade,
  candidate_user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (application_id, document_id)
);

create index if not exists job_application_documents_candidate_idx
  on public.job_application_documents (candidate_user_id, application_id);

alter table public.job_application_documents enable row level security;

-- Application-document links are available only to authenticated candidates and employers.
revoke all on table public.job_application_documents from anon;
grant select, insert, delete on table public.job_application_documents to authenticated;

drop policy if exists "Candidates and employers view attached application documents" on public.job_application_documents;
create policy "Candidates and employers view attached application documents"
  on public.job_application_documents for select to authenticated
  using (
    candidate_user_id = (select auth.uid())
    or exists (
      select 1
      from public.job_applications a
      join public.job_vacancies v on v.id = a.vacancy_id
      join public.employer_companies c on c.id = v.company_id
      where a.id = application_id
        and c.owner_user_id = (select auth.uid())
    )
  );

drop policy if exists "Candidates attach their own documents to applications" on public.job_application_documents;
create policy "Candidates attach their own documents to applications"
  on public.job_application_documents for insert to authenticated
  with check (
    candidate_user_id = (select auth.uid())
    and exists (
      select 1 from public.job_applications a
      where a.id = application_id and a.candidate_user_id = (select auth.uid())
    )
    and exists (
      select 1 from public.candidate_documents d
      where d.id = document_id and d.user_id = (select auth.uid())
    )
  );

drop policy if exists "Candidates revoke their attached documents" on public.job_application_documents;
create policy "Candidates revoke their attached documents"
  on public.job_application_documents for delete to authenticated
  using (candidate_user_id = (select auth.uid()));

drop policy if exists "Employers view documents shared with their applications" on public.candidate_documents;
create policy "Employers view documents shared with their applications"
  on public.candidate_documents for select to authenticated
  using (
    exists (
      select 1
      from public.job_application_documents jad
      join public.job_applications a on a.id = jad.application_id
      join public.job_vacancies v on v.id = a.vacancy_id
      join public.employer_companies c on c.id = v.company_id
      where jad.document_id = candidate_documents.id
        and c.owner_user_id = (select auth.uid())
    )
  );

drop policy if exists "Employers read documents explicitly attached to their applications" on storage.objects;
create policy "Employers read documents explicitly attached to their applications"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'candidate-documents'
    and exists (
      select 1
      from public.candidate_documents d
      join public.job_application_documents jad on jad.document_id = d.id
      join public.job_applications a on a.id = jad.application_id
      join public.job_vacancies v on v.id = a.vacancy_id
      join public.employer_companies c on c.id = v.company_id
      where d.file_path = objects.name
        and c.owner_user_id = (select auth.uid())
    )
  );

-- Submit an application and its selected documents atomically.
create or replace function public.submit_job_application(
  p_vacancy_id uuid,
  p_document_ids uuid[] default array[]::uuid[]
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_candidate_id uuid := auth.uid();
  v_application_id uuid;
  v_requested_count integer := coalesce(cardinality(p_document_ids), 0);
  v_owned_count integer;
begin
  if v_candidate_id is null then
    raise exception 'É necessário iniciar sessão para se candidatar.' using errcode = '42501';
  end if;

  if v_requested_count > 20 then
    raise exception 'Pode anexar no máximo 20 documentos.' using errcode = 'check_violation';
  end if;

  if not exists (
    select 1 from public.job_vacancies
    where id = p_vacancy_id and status = 'published'
  ) then
    raise exception 'Esta vaga já não está disponível.' using errcode = '22023';
  end if;

  select count(distinct d.id) into v_owned_count
  from public.candidate_documents d
  where d.user_id = v_candidate_id
    and d.id = any(coalesce(p_document_ids, array[]::uuid[]));

  if v_owned_count <> v_requested_count then
    raise exception 'Um ou mais documentos selecionados não pertencem à sua conta.' using errcode = '42501';
  end if;

  insert into public.job_applications (vacancy_id, candidate_user_id, cover_note, status)
  values (p_vacancy_id, v_candidate_id, '', 'submitted')
  returning id into v_application_id;

  if v_requested_count > 0 then
    insert into public.job_application_documents (application_id, document_id, candidate_user_id)
    select v_application_id, d.id, v_candidate_id
    from public.candidate_documents d
    where d.user_id = v_candidate_id
      and d.id = any(p_document_ids);
  end if;

  return v_application_id;
end;
$$;

revoke all on function public.submit_job_application(uuid, uuid[]) from public;
grant execute on function public.submit_job_application(uuid, uuid[]) to authenticated;
