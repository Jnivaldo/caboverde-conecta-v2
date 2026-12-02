-- Consolidate professional page RLS rules to avoid redundant permissive policies.
drop policy if exists "professional pages admin manage" on public.professional_pages;
drop policy if exists "professional pages public read" on public.professional_pages;
drop policy if exists "professional pages owner read" on public.professional_pages;
drop policy if exists "professional pages owner insert" on public.professional_pages;
drop policy if exists "professional pages owner update" on public.professional_pages;

create policy "professional pages public read"
  on public.professional_pages for select to anon
  using (status = 'active');

create policy "professional pages authenticated read"
  on public.professional_pages for select to authenticated
  using (
    status = 'active'
    or owner_id = (select auth.uid())
    or (select public.is_conecta_admin())
  );

create policy "professional pages authenticated insert"
  on public.professional_pages for insert to authenticated
  with check (
    (
      owner_id = (select auth.uid())
      and status = 'active'
      and exists (
        select 1 from public.profiles p
        where p.id = (select auth.uid()) and p.account_state = 'active'
      )
    )
    or (select public.is_conecta_admin())
  );

create policy "professional pages authenticated update"
  on public.professional_pages for update to authenticated
  using (
    (owner_id = (select auth.uid()) and status = 'active')
    or (select public.is_conecta_admin())
  )
  with check (
    (owner_id = (select auth.uid()) and status = 'active')
    or (select public.is_conecta_admin())
  );

create policy "professional pages admin delete"
  on public.professional_pages for delete to authenticated
  using ((select public.is_conecta_admin()));
