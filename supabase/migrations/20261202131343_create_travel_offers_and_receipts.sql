-- CaboVerde Conecta: ofertas de viagem e confirmação de receção.
-- Migration preparada para integração controlada; não aplicar em produção sem autorização.

create table if not exists public.travel_offers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  mode text not null check (mode in ('Avião', 'Barco', 'Carro', 'Mota')),
  origin text not null check (char_length(trim(origin)) between 2 and 100),
  destination text not null check (char_length(trim(destination)) between 2 and 100),
  travel_date date not null,
  travel_time time not null,
  display_name text not null check (char_length(trim(display_name)) between 2 and 80),
  phone text not null check (char_length(trim(phone)) between 6 and 24),
  notes text not null default '' check (char_length(notes) <= 400),
  contact_consent boolean not null default false,
  status text not null default 'open' check (status in ('open', 'received', 'closed', 'expired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint travel_offers_distinct_route check (lower(trim(origin)) <> lower(trim(destination))),
  constraint travel_offers_public_contact_requires_consent check (status <> 'open' or contact_consent = true)
);

create table if not exists public.travel_offer_receipts (
  id uuid primary key default gen_random_uuid(),
  offer_id uuid not null unique references public.travel_offers(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  confirmed_at timestamptz not null default now()
);

create index if not exists travel_offers_status_date_time_idx
  on public.travel_offers (status, travel_date, travel_time);
create index if not exists travel_offers_owner_id_idx
  on public.travel_offers (owner_id);

alter table public.travel_offers enable row level security;
alter table public.travel_offer_receipts enable row level security;

drop policy if exists "Public can read open and received travel offers" on public.travel_offers;
create policy "Public can read open and received travel offers"
  on public.travel_offers for select to anon, authenticated
  using (status in ('open', 'received'));

drop policy if exists "Authenticated users create own travel offers" on public.travel_offers;
create policy "Authenticated users create own travel offers"
  on public.travel_offers for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and contact_consent = true
    and status = 'open'
  );

drop policy if exists "Owners close own travel offers" on public.travel_offers;
create policy "Owners close own travel offers"
  on public.travel_offers for update to authenticated
  using (owner_id = (select auth.uid()) and status = 'open')
  with check (owner_id = (select auth.uid()) and status = 'closed');

drop policy if exists "Owners delete own travel offers" on public.travel_offers;
create policy "Owners delete own travel offers"
  on public.travel_offers for delete to authenticated
  using (owner_id = (select auth.uid()));

grant select on public.travel_offers to anon, authenticated;
grant insert, update, delete on public.travel_offers to authenticated;
revoke all on public.travel_offer_receipts from anon, authenticated;

create or replace function public.confirm_travel_offer_received(p_offer_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_owner_id uuid;
begin
  if v_user_id is null then
    raise exception 'É necessário iniciar sessão para confirmar a receção.';
  end if;

  select owner_id into v_owner_id
  from public.travel_offers
  where id = p_offer_id and status = 'open'
  for update;

  if v_owner_id is null then
    raise exception 'Esta oferta já foi encerrada ou não está disponível.';
  end if;

  if v_owner_id = v_user_id then
    raise exception 'O autor da oferta não pode confirmar a receção em nome de quem recebeu.';
  end if;

  insert into public.travel_offer_receipts (offer_id, recipient_id)
  values (p_offer_id, v_user_id);

  update public.travel_offers
  set status = 'received', updated_at = now()
  where id = p_offer_id and status = 'open';

  return true;
end;
$function$;

revoke all on function public.confirm_travel_offer_received(uuid) from public, anon, authenticated;
grant execute on function public.confirm_travel_offer_received(uuid) to authenticated;
