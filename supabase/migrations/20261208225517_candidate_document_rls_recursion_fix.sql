-- Break the candidate-document sharing RLS cycle.
-- The employer visibility policy used to query job_application_documents
-- directly; that table's INSERT policy reads candidate_documents, creating
-- a recursive policy dependency. Keep the lookup in a private, narrowly
-- scoped SECURITY DEFINER helper so the policy can safely test ownership.

create or replace function private.is_document_shared_with_current_employer(p_document_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select
    (select auth.uid()) is not null
    and exists (
      select 1
      from public.job_application_documents jad
      join public.job_applications a
        on a.id = jad.application_id
       and a.candidate_user_id = jad.candidate_user_id
      join public.job_vacancies v
        on v.id = a.vacancy_id
      join public.employer_companies c
        on c.id = v.company_id
      where jad.document_id = p_document_id
        and c.owner_user_id = (select auth.uid())
    );
$function$;

revoke all on function private.is_document_shared_with_current_employer(uuid) from public;
revoke all on function private.is_document_shared_with_current_employer(uuid) from anon;
grant execute on function private.is_document_shared_with_current_employer(uuid) to authenticated;

drop policy if exists "Employers view documents shared with their applications"
  on public.candidate_documents;

create policy "Employers view documents shared with their applications"
on public.candidate_documents
for select
to authenticated
using ((select private.is_document_shared_with_current_employer(id)));
