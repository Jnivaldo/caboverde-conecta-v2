-- Expand candidate location and availability filters without exposing private fields by default.
alter table public.candidate_profile_private
  add column if not exists locality text not null default '';

alter table public.candidate_profiles
  drop constraint if exists candidate_profiles_availability_check;

update public.candidate_profiles
set availability = case when availability = 'employed' then 'employed_open' else 'available' end
where availability not in ('available','available_soon','full_time','part_time','temporary','remote','employed_open','not_looking');

alter table public.candidate_profiles
  add constraint candidate_profiles_availability_check
  check (availability in ('available','available_soon','full_time','part_time','temporary','remote','employed_open','not_looking'));

-- Keep municipality and locality private unless the candidate explicitly opts in.
drop function if exists public.get_public_candidate_details(text);
create function public.get_public_candidate_details(p_profile_slug text)
returns table (
  contact_email text,
  contact_phone text,
  birth_date date,
  nationality text,
  driver_license text,
  municipality text,
  locality text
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
    case when 'municipality' = any(p.public_fields) then d.municipality else null end,
    case when 'locality' = any(p.public_fields) then d.locality else null end
  from public.candidate_profiles p
  left join public.candidate_profile_contacts c on c.user_id = p.user_id
  left join public.candidate_profile_private d on d.user_id = p.user_id
  where p.profile_slug = p_profile_slug
    and p.is_public = true
  limit 1;
$$;

revoke all on function public.get_public_candidate_details(text) from public;
grant execute on function public.get_public_candidate_details(text) to anon, authenticated;
