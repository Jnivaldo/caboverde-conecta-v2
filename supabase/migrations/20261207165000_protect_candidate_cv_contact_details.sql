create table if not exists public.candidate_profile_contacts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  contact_email text not null default '' check (char_length(contact_email) <= 254),
  contact_phone text not null default '' check (char_length(contact_phone) <= 40),
  updated_at timestamptz not null default now()
);

alter table public.candidate_profile_contacts enable row level security;
revoke all on public.candidate_profile_contacts from anon;
grant select, insert, update, delete on public.candidate_profile_contacts to authenticated;

drop policy if exists "Candidates manage own CV contact details" on public.candidate_profile_contacts;
create policy "Candidates manage own CV contact details"
on public.candidate_profile_contacts for all
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create or replace function public.get_public_candidate_contact(p_profile_slug text)
returns table(contact_email text, contact_phone text)
language sql
security definer
set search_path = public
stable
as $$
  select c.contact_email, c.contact_phone
  from public.candidate_profiles p
  join public.candidate_profile_contacts c on c.user_id = p.user_id
  where p.profile_slug = p_profile_slug
    and p.is_public = true
    and p.show_contact_details = true
  limit 1;
$$;

revoke all on function public.get_public_candidate_contact(text) from public;
grant execute on function public.get_public_candidate_contact(text) to anon, authenticated;

alter table public.candidate_profiles drop column if exists contact_email;
alter table public.candidate_profiles drop column if exists contact_phone;