-- DRAFT ONLY — Loja Conecta guest checkout.
-- Review and generate the final timestamped migration with the Supabase CLI before applying.
-- This file is not applied to any database.

create schema if not exists private;
-- The private helper is called only by the controlled public RPC below.
revoke all on schema private from public, anon, authenticated;

create table if not exists public.conecta_store_orders (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.conecta_stores(id) on delete restrict,
  order_code text not null unique,
  customer_name text not null check (char_length(btrim(customer_name)) between 2 and 120),
  customer_phone text not null check (customer_phone ~ '^[0-9]{7,15}$'),
  island text not null check (char_length(island) between 2 and 60),
  municipality text not null check (char_length(municipality) between 2 and 80),
  locality text not null default '' check (char_length(locality) <= 120),
  fulfillment_method text not null default 'delivery' check (fulfillment_method in ('dine_in','pickup','delivery')),
  delivery_method text not null check (delivery_method in ('store_delivery','external_transport','contact_store')),
  total_cve numeric(12,2) not null check (total_cve >= 0),
  payment_status text not null default 'awaiting_payment' check (payment_status in ('awaiting_payment','confirmed','rejected','refunded')),
  order_status text not null default 'awaiting_store_review' check (order_status in ('awaiting_store_review','accepted','preparing','ready','completed','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.conecta_store_order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.conecta_store_orders(id) on delete cascade,
  product_id uuid references public.conecta_store_products(id) on delete set null,
  product_name_snapshot text not null,
  catalog_group_snapshot text not null default 'Geral' check (char_length(btrim(catalog_group_snapshot)) between 2 and 60),
  selected_addons_snapshot jsonb not null default '[]'::jsonb check (jsonb_typeof(selected_addons_snapshot)='array'),
  unit_price_snapshot numeric(12,2) not null check (unit_price_snapshot >= 0),
  quantity integer not null check (quantity between 1 and 20),
  line_total numeric(12,2) not null check (line_total >= 0)
);

create index if not exists conecta_store_orders_store_created_idx
  on public.conecta_store_orders(store_id, created_at desc);
create index if not exists conecta_store_orders_phone_created_idx
  on public.conecta_store_orders(customer_phone, created_at desc);
create index if not exists conecta_store_order_items_order_idx
  on public.conecta_store_order_items(order_id);

alter table public.conecta_store_orders enable row level security;
alter table public.conecta_store_order_items enable row level security;
revoke all on public.conecta_store_orders, public.conecta_store_order_items from public, anon, authenticated;
grant select on public.conecta_store_orders, public.conecta_store_order_items to authenticated;

create policy "conecta store owners read their orders"
on public.conecta_store_orders for select to authenticated
using (
  exists (select 1 from public.conecta_stores s where s.id = store_id and s.owner_id = (select auth.uid()))
  or (select public.is_conecta_admin())
);

create policy "conecta store owners read order items"
on public.conecta_store_order_items for select to authenticated
using (
  exists (
    select 1 from public.conecta_store_orders o
    join public.conecta_stores s on s.id = o.store_id
    where o.id = order_id and (s.owner_id = (select auth.uid()) or (select public.is_conecta_admin()))
  )
);

create or replace function private.create_conecta_order(
  p_store_id uuid,
  p_customer_name text,
  p_customer_phone text,
  p_island text,
  p_municipality text,
  p_locality text,
  p_fulfillment_method text,
  p_delivery_method text,
  p_items jsonb
) returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_store public.conecta_stores%rowtype;
  v_item jsonb;
  v_product public.conecta_store_products%rowtype;
  v_product_id uuid;
  v_quantity integer;
  v_total numeric(12,2) := 0;
  v_order_id uuid;
  v_order_code text;
  v_phone text;
  v_addon_total numeric(12,2);
  v_addon jsonb;
  v_addon_price numeric(12,2);
  v_selected_addons jsonb;
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 20 then
    raise exception 'O carrinho não é válido.';
  end if;

  if char_length(btrim(coalesce(p_customer_name,''))) not between 2 and 120
     or char_length(regexp_replace(coalesce(p_customer_phone,''), '[^0-9]', '', 'g')) not between 7 and 15
     or char_length(btrim(coalesce(p_island,''))) not between 2 and 60
     or char_length(btrim(coalesce(p_municipality,''))) not between 2 and 80
     or char_length(btrim(coalesce(p_locality,''))) > 120 then
    raise exception 'Os dados do cliente ou da localização não são válidos.';
  end if;

  v_phone := regexp_replace(p_customer_phone, '[^0-9]', '', 'g');

  select * into v_store
  from public.conecta_stores
  where id = p_store_id and status = 'active'
  for share;

  if not found then raise exception 'Esta loja não está disponível.'; end if;
  if p_fulfillment_method is null or p_fulfillment_method not in ('dine_in','pickup','delivery') then
    raise exception 'A modalidade da encomenda não é válida.';
  end if;
  if p_fulfillment_method = 'dine_in' and not (v_store.category ilike '%restaurante%' or v_store.category ilike '%café%' or v_store.category ilike '%pastelaria%' or v_store.category ilike '%bar%' or v_store.category ilike '%gelataria%') then
    raise exception 'Esta loja não disponibiliza consumo no estabelecimento.';
  end if;
  if p_delivery_method is null or p_delivery_method not in ('store_delivery','external_transport','contact_store') then
    raise exception 'A opção de entrega não é válida.';
  end if;
  if p_fulfillment_method <> 'delivery' and p_delivery_method <> 'contact_store' then
    raise exception 'A opção de transporte só se aplica a encomendas com entrega.';
  end if;
  if p_delivery_method = 'store_delivery' and not v_store.has_transport then
    raise exception 'Esta loja não declarou transporte próprio.';
  end if;

  if exists (
    select 1 from jsonb_array_elements(p_items) as items(item)
    group by item->>'product_id' having count(*) > 1
  ) then raise exception 'O carrinho contém produtos repetidos.'; end if;

  -- Validate identifiers and quantities before acquiring product locks.
  for v_item in select value from jsonb_array_elements(p_items) loop
    if jsonb_typeof(v_item) <> 'object' then raise exception 'Um dos produtos do carrinho não é válido.'; end if;
    begin
      v_product_id := (v_item->>'product_id')::uuid;
      v_quantity := (v_item->>'quantity')::integer;
    exception when others then
      raise exception 'Um dos produtos do carrinho não é válido.';
    end;
    if v_product_id is null or v_quantity not between 1 and 20 then
      raise exception 'A quantidade de um produto não é válida.';
    end if;
    if jsonb_typeof(coalesce(v_item->'addons','[]'::jsonb)) <> 'array' or jsonb_array_length(coalesce(v_item->'addons','[]'::jsonb)) > 12 then
      raise exception 'As opções adicionais não são válidas.';
    end if;
    if exists (select 1 from jsonb_array_elements(coalesce(v_item->'addons','[]'::jsonb)) as a(value) where jsonb_typeof(value) <> 'string') then
      raise exception 'As opções adicionais não são válidas.';
    end if;
    if (select count(*) from jsonb_array_elements_text(coalesce(v_item->'addons','[]'::jsonb))) <> (select count(distinct value) from jsonb_array_elements_text(coalesce(v_item->'addons','[]'::jsonb)) as a(value)) then
      raise exception 'Não repita a mesma opção adicional.';
    end if;
  end loop;

  -- Lock products in stable ID order so concurrent edits cannot change prices
  -- between validation and snapshot creation.
  perform p.id
  from public.conecta_store_products p
  join (
    select (item->>'product_id')::uuid as product_id
    from jsonb_array_elements(p_items) as items(item)
  ) requested on requested.product_id = p.id
  where p.store_id = p_store_id
  order by p.id
  for share of p;

  -- Serialize requests for the same phone to prevent concurrent rate-limit bypass.
  perform pg_advisory_xact_lock(hashtextextended(v_phone, 0));

  if (select count(*) from public.conecta_store_orders
      where customer_phone = v_phone and created_at > now() - interval '15 minutes') >= 3 then
    raise exception 'Limite de encomendas atingido. Aguarde 15 minutos antes de tentar novamente.';
  end if;

  for v_item in select value from jsonb_array_elements(p_items) loop
    begin
      v_product_id := (v_item->>'product_id')::uuid;
      v_quantity := (v_item->>'quantity')::integer;
    exception when others then
      raise exception 'Um dos produtos do carrinho não é válido.';
    end;
    if v_quantity not between 1 and 20 then raise exception 'A quantidade de um produto não é válida.'; end if;
    select * into v_product
    from public.conecta_store_products
    where id = v_product_id and store_id = p_store_id
      and status = 'active' and is_available = true;
    if not found then raise exception 'Um produto já não está disponível nesta loja.'; end if;
    if jsonb_typeof(coalesce(v_product.addons,'[]'::jsonb)) <> 'array' or jsonb_array_length(coalesce(v_product.addons,'[]'::jsonb)) > 12 then
      raise exception 'As opções adicionais configuradas neste produto não são válidas.';
    end if;
    for v_addon in select value from jsonb_array_elements(coalesce(v_product.addons,'[]'::jsonb)) loop
      if jsonb_typeof(v_addon) <> 'object' or char_length(btrim(coalesce(v_addon->>'name',''))) not between 2 and 60 then
        raise exception 'Uma opção adicional configurada neste produto não é válida.';
      end if;
      begin v_addon_price := (v_addon->>'price_cve')::numeric; exception when others then raise exception 'O preço de uma opção adicional não é válido.'; end;
      if v_addon_price < 0 or v_addon_price > 100000 then raise exception 'O preço de uma opção adicional não é válido.'; end if;
    end loop;
    v_addon_total := coalesce((
      select sum((a->>'price_cve')::numeric)
      from jsonb_array_elements(coalesce(v_product.addons,'[]'::jsonb)) a
      where (a->>'name') in (select jsonb_array_elements_text(coalesce(v_item->'addons','[]'::jsonb)))
    ),0);
    if (select count(*) from jsonb_array_elements_text(coalesce(v_item->'addons','[]'::jsonb))) <> (
      select count(*) from jsonb_array_elements(coalesce(v_product.addons,'[]'::jsonb)) a
      where (a->>'name') in (select jsonb_array_elements_text(coalesce(v_item->'addons','[]'::jsonb)))
    ) then raise exception 'Uma opção adicional já não está disponível para este produto.'; end if;
    v_total := v_total + ((v_product.price_cve + v_addon_total) * v_quantity);
  end loop;

  v_order_code := 'LC-' || to_char(now(), 'YYMMDD') || '-' ||
    upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));

  insert into public.conecta_store_orders (
    store_id, order_code, customer_name, customer_phone, island,
    municipality, locality, fulfillment_method, delivery_method, total_cve
  ) values (
    p_store_id, v_order_code, btrim(p_customer_name), v_phone,
    btrim(p_island), btrim(p_municipality), btrim(coalesce(p_locality,'')),
    p_fulfillment_method, p_delivery_method, v_total
  ) returning id into v_order_id;

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_product_id := (v_item->>'product_id')::uuid;
    v_quantity := (v_item->>'quantity')::integer;
    select * into v_product from public.conecta_store_products
    where id = v_product_id and store_id = p_store_id
      and status = 'active' and is_available = true;
    v_selected_addons := coalesce((
      select jsonb_agg(jsonb_build_object('name',a->>'name','price_cve',(a->>'price_cve')::numeric))
      from jsonb_array_elements(coalesce(v_product.addons,'[]'::jsonb)) a
      where (a->>'name') in (select jsonb_array_elements_text(coalesce(v_item->'addons','[]'::jsonb)))
    ),'[]'::jsonb);
    v_addon_total := coalesce((select sum((a->>'price_cve')::numeric) from jsonb_array_elements(v_selected_addons) a),0);
    insert into public.conecta_store_order_items (
      order_id, product_id, product_name_snapshot, catalog_group_snapshot, selected_addons_snapshot, unit_price_snapshot, quantity, line_total
    ) values (
      v_order_id, v_product.id, v_product.name, coalesce(v_product.catalog_group, 'Geral'), v_selected_addons, v_product.price_cve,
      v_quantity, (v_product.price_cve + v_addon_total) * v_quantity
    );
  end loop;

  return jsonb_build_object(
    'order_code', v_order_code,
    'total_cve', v_total,
    'payment_status', 'awaiting_payment',
    'order_status', 'awaiting_store_review'
  );
end;
$$;

revoke all on function private.create_conecta_order(uuid,text,text,text,text,text,text,text,jsonb) from public, anon, authenticated;

create or replace function public.create_conecta_order(
  p_store_id uuid,
  p_customer_name text,
  p_customer_phone text,
  p_island text,
  p_municipality text,
  p_locality text,
  p_fulfillment_method text,
  p_delivery_method text,
  p_items jsonb
) returns jsonb
language sql
security definer
set search_path = ''
as $$
  select private.create_conecta_order(
    p_store_id, p_customer_name, p_customer_phone, p_island,
    p_municipality, p_locality, p_fulfillment_method, p_delivery_method, p_items
  );
$$;

revoke all on function public.create_conecta_order(uuid,text,text,text,text,text,text,text,jsonb) from public, anon, authenticated;
grant execute on function public.create_conecta_order(uuid,text,text,text,text,text,text,text,jsonb) to anon, authenticated;

comment on table public.conecta_store_orders is 'Guest orders for one Loja Conecta store; payment remains pending until manually confirmed by the store.';
comment on table public.conecta_store_order_items is 'Immutable product name and price snapshots for each guest order.';
comment on function public.create_conecta_order(uuid,text,text,text,text,text,text,text,jsonb) is 'Intentional guest checkout endpoint: SECURITY DEFINER is limited to creating one pending order using server-side active product and add-on prices; it exposes no order/customer read or payment-confirmation capability.';
