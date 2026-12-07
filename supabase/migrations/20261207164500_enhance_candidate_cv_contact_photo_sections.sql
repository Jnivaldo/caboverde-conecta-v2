alter table public.candidate_profiles
  add column if not exists contact_email text not null default '',
  add column if not exists contact_phone text not null default '',
  add column if not exists photo_path text,
  add column if not exists show_contact_details boolean not null default false,
  add column if not exists birth_date date,
  add column if not exists nationality text not null default '',
  add column if not exists driver_license text not null default '',
  add column if not exists experience_entries jsonb not null default '[]'::jsonb,
  add column if not exists education_entries jsonb not null default '[]'::jsonb,
  add column if not exists languages text[] not null default '{}'::text[],
  add column if not exists certifications text not null default '';

alter table public.candidate_profiles
  add constraint candidate_profiles_contact_email_length check (char_length(contact_email) <= 254),
  add constraint candidate_profiles_contact_phone_length check (char_length(contact_phone) <= 40),
  add constraint candidate_profiles_nationality_length check (char_length(nationality) <= 80),
  add constraint candidate_profiles_driver_license_length check (char_length(driver_license) <= 120),
  add constraint candidate_profiles_certifications_length check (char_length(certifications) <= 2000);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('candidate-cv-photos', 'candidate-cv-photos', false, 3145728, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false, file_size_limit = 3145728, allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "Candidates upload own CV photo" on storage.objects;
create policy "Candidates upload own CV photo"
on storage.objects for insert to authenticated
with check (bucket_id = 'candidate-cv-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Candidates update own CV photo" on storage.objects;
create policy "Candidates update own CV photo"
on storage.objects for update to authenticated
using (bucket_id = 'candidate-cv-photos' and (storage.foldername(name))[1] = (select auth.uid())::text)
with check (bucket_id = 'candidate-cv-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Candidates delete own CV photo" on storage.objects;
create policy "Candidates delete own CV photo"
on storage.objects for delete to authenticated
using (bucket_id = 'candidate-cv-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Candidates and public CV viewers read CV photo" on storage.objects;
create policy "Candidates and public CV viewers read CV photo"
on storage.objects for select to anon, authenticated
using (
  bucket_id = 'candidate-cv-photos'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or exists (
      select 1 from public.candidate_profiles cp
      where cp.user_id::text = (storage.foldername(name))[1]
        and cp.photo_path = name
        and cp.is_public = true
    )
  )
);