-- Administrator controls for the homepage professional showcase.
-- Existing pages remain unfeatured until an administrator explicitly selects them.

alter table public.professional_pages
  add column if not exists is_featured boolean not null default false,
  add column if not exists featured_listing_id uuid;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'professional_pages_featured_listing_id_fkey'
      and conrelid = 'public.professional_pages'::regclass
  ) then
    alter table public.professional_pages
      add constraint professional_pages_featured_listing_id_fkey
      foreign key (featured_listing_id) references public.listings(id) on delete set null;
  end if;
end
$$;

create index if not exists professional_pages_active_featured_updated_idx
  on public.professional_pages (is_featured, updated_at desc)
  where status = 'active';

create or replace function private.guard_professional_page_featured_fields()
returns trigger
language plpgsql
security invoker
set search_path to ''
as $function$
begin
  if tg_op = 'INSERT' then
    if new.is_featured and not (select public.is_conecta_admin()) then
      raise exception 'Only active Conecta administrators can feature professional pages.';
    end if;
  elsif new.is_featured is distinct from old.is_featured
        and not (select public.is_conecta_admin()) then
    raise exception 'Only active Conecta administrators can change professional page featured status.';
  end if;

  if new.featured_listing_id is not null and not exists (
    select 1
    from public.listings l
    where l.id = new.featured_listing_id
      and l.owner_id = new.owner_id
      and l.listing_status = 'published'
  ) then
    raise exception 'A professional page can only feature a published listing owned by its page owner.';
  end if;

  return new;
end;
$function$;

revoke all on function private.guard_professional_page_featured_fields()
  from public, anon, authenticated;

drop trigger if exists professional_pages_guard_featured_fields on public.professional_pages;
create trigger professional_pages_guard_featured_fields
before insert or update of is_featured, featured_listing_id, owner_id
on public.professional_pages
for each row execute function private.guard_professional_page_featured_fields();
