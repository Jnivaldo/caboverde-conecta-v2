-- DRAFT ONLY — Stage 5: Loja Conecta merchant order management.
-- Depends on docs/LOJA_CONECTA_ORDERS_SCHEMA_DRAFT.sql.
-- Review with the complete schema and Supabase CLI before creating/applying a migration.
-- This file has NOT been applied to Supabase.

create table if not exists public.conecta_store_order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.conecta_store_orders(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  event_type text not null check (event_type in ('payment_status','order_status')),
  from_status text not null,
  to_status text not null,
  note text not null default '' check (char_length(note) <= 500),
  created_at timestamptz not null default now()
);

create index if not exists conecta_store_order_events_order_created_idx
  on public.conecta_store_order_events(order_id, created_at desc);

alter table public.conecta_store_order_events enable row level security;
revoke all on public.conecta_store_order_events from public, anon, authenticated;
grant select on public.conecta_store_order_events to authenticated;

create policy "conecta order owners read event history"
on public.conecta_store_order_events for select to authenticated
using (
  exists (
    select 1
    from public.conecta_store_orders o
    join public.conecta_stores s on s.id = o.store_id
    where o.id = order_id
      and (s.owner_id = (select auth.uid()) or (select private.is_conecta_admin()))
  )
);

-- The existing SELECT policy on orders is also required for UPDATE under RLS.
create policy "conecta store owners update order states"
on public.conecta_store_orders for update to authenticated
using (
  exists (
    select 1 from public.conecta_stores s
    where s.id = store_id and s.owner_id = (select auth.uid())
  )
  or (select private.is_conecta_admin())
)
with check (
  exists (
    select 1 from public.conecta_stores s
    where s.id = store_id and s.owner_id = (select auth.uid())
  )
  or (select private.is_conecta_admin())
);

-- Grant only the two status columns; prices, customer details, store ownership,
-- order identifiers and snapshots remain immutable through the Data API.
grant update (payment_status, order_status)
on public.conecta_store_orders to authenticated;

-- Enforce allowed transitions even if an authenticated owner calls the table
-- directly instead of using the RPC. This function is only invoked by a trigger.
create or replace function private.guard_conecta_store_order_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'É necessário iniciar sessão para atualizar uma encomenda.';
  end if;

  if new.payment_status is distinct from old.payment_status then
    if old.payment_status <> 'awaiting_payment'
       or new.payment_status not in ('confirmed','rejected') then
      raise exception 'Esta alteração do estado do pagamento não é permitida.';
    end if;
  end if;

  if new.payment_status = 'confirmed' and old.order_status in ('completed','cancelled') then
    raise exception 'Não é possível confirmar o pagamento de uma encomenda já encerrada.';
  end if;

  if new.payment_status = 'rejected' then
    new.order_status := 'cancelled';
  end if;

  if new.order_status is distinct from old.order_status then
    if new.order_status = 'cancelled'
       and old.order_status not in ('completed','cancelled') then
      null;
    elsif old.order_status = 'awaiting_store_review' and new.order_status = 'accepted' then
      if new.payment_status <> 'confirmed' then
        raise exception 'Confirme primeiro o pagamento antes de aceitar a encomenda.';
      end if;
    elsif old.order_status = 'accepted' and new.order_status = 'preparing' then
      null;
    elsif old.order_status = 'preparing' and new.order_status = 'ready' then
      null;
    elsif old.order_status = 'ready' and new.order_status = 'completed' then
      null;
    else
      raise exception 'A transição de estado solicitada não é permitida.';
    end if;
  end if;

  if new.order_status in ('accepted','preparing','ready','completed')
     and new.payment_status <> 'confirmed' then
    raise exception 'A encomenda só pode avançar depois da confirmação do pagamento.';
  end if;

  return new;
end;
$$;

revoke all on function private.guard_conecta_store_order_update() from public, anon, authenticated;

create or replace function private.log_conecta_store_order_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_note text := left(coalesce(current_setting('app.conecta_order_note', true), ''), 500);
  v_actor uuid := auth.uid();
begin
  if new.payment_status is distinct from old.payment_status then
    insert into public.conecta_store_order_events(order_id,actor_id,event_type,from_status,to_status,note)
    values(new.id,v_actor,'payment_status',old.payment_status,new.payment_status,v_note);
  end if;

  if new.order_status is distinct from old.order_status then
    insert into public.conecta_store_order_events(order_id,actor_id,event_type,from_status,to_status,note)
    values(new.id,v_actor,'order_status',old.order_status,new.order_status,v_note);
  end if;
  return new;
end;
$$;

revoke all on function private.log_conecta_store_order_update() from public, anon, authenticated;

drop trigger if exists conecta_store_order_guard on public.conecta_store_orders;
create trigger conecta_store_order_guard
before update of payment_status, order_status on public.conecta_store_orders
for each row execute function private.guard_conecta_store_order_update();

drop trigger if exists conecta_store_order_audit on public.conecta_store_orders;
create trigger conecta_store_order_audit
after update of payment_status, order_status on public.conecta_store_orders
for each row execute function private.log_conecta_store_order_update();

-- SECURITY INVOKER is intentional: row ownership is enforced by the orders
-- table's RLS policy and the narrow column UPDATE grant above.
create or replace function public.update_conecta_store_order(
  p_order_code text,
  p_payment_status text default null,
  p_order_status text default null,
  p_note text default null
) returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_order record;
begin
  if auth.uid() is null then
    raise exception 'Inicie sessão para gerir encomendas.';
  end if;
  if p_order_code is null or char_length(btrim(p_order_code)) not between 6 and 40 then
    raise exception 'Código de encomenda inválido.';
  end if;
  if p_payment_status is null and p_order_status is null then
    raise exception 'Indique a alteração que pretende efetuar.';
  end if;
  if p_payment_status is not null and p_payment_status not in ('confirmed','rejected') then
    raise exception 'Estado de pagamento inválido.';
  end if;
  if p_order_status is not null and p_order_status not in ('accepted','preparing','ready','completed','cancelled') then
    raise exception 'Estado de encomenda inválido.';
  end if;
  if char_length(coalesce(p_note,'')) > 500 then
    raise exception 'A nota não pode ultrapassar 500 caracteres.';
  end if;

  perform set_config('app.conecta_order_note',coalesce(btrim(p_note),''),true);

  update public.conecta_store_orders
  set payment_status = coalesce(p_payment_status,payment_status),
      order_status = coalesce(p_order_status,order_status)
  where order_code = btrim(p_order_code)
  returning order_code,payment_status,order_status into v_order;

  if not found then
    raise exception 'Encomenda não encontrada ou sem autorização para a gerir.';
  end if;

  return jsonb_build_object(
    'order_code',v_order.order_code,
    'payment_status',v_order.payment_status,
    'order_status',v_order.order_status
  );
end;
$$;

revoke all on function public.update_conecta_store_order(text,text,text,text) from public, anon, authenticated;
grant execute on function public.update_conecta_store_order(text,text,text,text) to authenticated;

comment on table public.conecta_store_order_events is
  'Private audit history for Loja Conecta order and payment status changes. Readable only by the store owner and platform admins.';
comment on function public.update_conecta_store_order(text,text,text,text) is
  'Authenticated SECURITY INVOKER RPC. RLS limits access to the owning store or platform admins; trigger enforces valid transitions and records every change.';
