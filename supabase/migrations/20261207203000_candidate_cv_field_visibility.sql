-- Candidate-controlled, field-by-field public visibility for CV data.
-- This migration is committed for the development branch only; it is not applied to production.

alter table public.candidate_profiles
  add column if not exists public_fields text[] not null default '{}';

-- Preserve the previous explicit consent for showing both contact fields.
update public.candidate_profiles
set public_fields = array(
  select distinct field_name
  from unnest(coalesce(public_fields, '{}'::text[]) || array['contact_email','contact_phone']) as fields(field_name)
)
where show_contact_details = true;

alter table public.candidate_profile_private
  add column if not exists nationality text not null default '',
  add column if not exists municipality text not null default '';

-- Move existing personal data into the owner-only table before removing it from
-- the publicly readable candidate profile row.
insert into public.candidate_profile_private (user_id, nationality, municipality, updated_at)
select user_id, coalesce(nationality, ''), coalesce(municipality, ''), now()
from public.candidate_profiles
on conflict (user_id) do update
set nationality = case when excluded.nationality <> '' then excluded.nationality else public.candidate_profile_private.nationality end,
    municipality = case when excluded.municipality <> '' then excluded.municipality else public.candidate_profile_private.municipality end,
    updated_at = now();

alter table public.candidate_profiles
  drop column if exists birth_date,
  drop column if exists driver_license,
  drop column if exists nationality,
  drop column if exists municipality;

-- The function returns only the fields the candidate has explicitly marked public.
-- Private table access remains owner-only; this narrowly scoped RPC is the public
-- read path and never returns a value for an unselected field.
create or replace function public.get_public_candidate_details(p_profile_slug text)
returns table (
  contact_email text,
  contact_phone text,
  birth_date date,
  nationality text,
  driver_license text,
  municipality text
)
language sql
security definer
set search_path = ''
stable
as $$
  select
    case when 'contact_email' = any(p.public_fields) then c.contact_email else null end,
    case when 'contact_phone' = any(p.public_fields) then c.contact_phone else null end,
    case when 'birth_date' = any(p.public_fields) then d.birth_date else null end,
    case when 'nationality' = any(p.public_fields) then d.nationality else null end,
    case when 'driver_license' = any(p.public_fields) then d.driver_license else null end,
    case when 'municipality' = any(p.public_fields) then d.municipality else null end
  from public.candidate_profiles p
  left join public.candidate_profile_contacts c on c.user_id = p.user_id
  left join public.candidate_profile_private d on d.user_id = p.user_id
  where p.profile_slug = p_profile_slug
    and p.is_public = true
  limit 1;
$$;

revoke all on function public.get_public_candidate_details(text) from public;
grant execute on function public.get_public_candidate_details(text) to anon, authenticated;

-- Keep the legacy contact RPC safe as well: older clients may still call it.
-- It must obey the new per-field allowlist instead of the old all-or-nothing flag.
create or replace function public.get_public_candidate_contact(p_profile_slug text)
returns table(contact_email text, contact_phone text)
language sql
security definer
set search_path = ''
stable
as $legacy$
  select
    case when 'contact_email' = any(coalesce(p.public_fields, '{}'::text[])) then c.contact_email else null end,
    case when 'contact_phone' = any(coalesce(p.public_fields, '{}'::text[])) then c.contact_phone else null end
  from public.candidate_profiles p
  join public.candidate_profile_contacts c on c.user_id = p.user_id
  where p.profile_slug = p_profile_slug
    and p.is_public = true
  limit 1;
$legacy$;

revoke all on function public.get_public_candidate_contact(text) from public;
grant execute on function public.get_public_candidate_contact(text) to anon, authenticated;

comment on column public.candidate_profiles.public_fields is
  'Candidate-controlled allowlist of profile fields explicitly approved for public CV display.';
comment on function public.get_public_candidate_details(text) is
  'Returns only personal/contact fields explicitly approved by the candidate for this public CV.';
