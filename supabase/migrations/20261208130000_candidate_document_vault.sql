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
  with check ((select auth.uid()) = user_id);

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
