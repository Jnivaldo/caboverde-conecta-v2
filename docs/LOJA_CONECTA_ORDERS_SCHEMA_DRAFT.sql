-- DRAFT ONLY — Loja Conecta guest checkout, aligned with StoreCheckout.tsx.
-- Tested in the isolated Loja-Conecta-Testes Supabase project.
-- Includes server-side addon pricing/snapshots and fulfillment validation.

create table if not exists public.conecta_store_orders (
 id uuid primary key default gen_random_uuid(),
 store_id uuid not null references public.conecta_stores(id) on delete restrict,
 order_code text not null unique,
 customer_name text not null check(char_length(btrim(customer_name)) between 2 and 120),
 customer_phone text not null check(customer_phone ~ '^[0-9]{7,15}$'),
 island text not null check(char_length(island) between 2 and 60),
 municipality text not null check(char_length(municipality) between 2 and 80),
 locality text not null default '' check(char_length(locality)<=120),
 fulfillment_method text not null check(fulfillment_method in ('dine_in','pickup','delivery')),
 delivery_method text check(delivery_method is null or delivery_method in ('store_delivery','external_transport','contact_store')),
 total_cve numeric(15,2) not null check(total_cve>=0),
 payment_status text not null default 'awaiting_payment' check(payment_status in ('awaiting_payment','confirmed','rejected','refunded')),
 order_status text not null default 'awaiting_store_review' check(order_status in ('awaiting_store_review','accepted','preparing','ready','completed','cancelled')),
 created_at timestamptz not null default now(),
 check((fulfillment_method='delivery' and delivery_method is not null) or (fulfillment_method in ('dine_in','pickup') and delivery_method is null))
);
create table if not exists public.conecta_store_order_items (
 id uuid primary key default gen_random_uuid(),
 order_id uuid not null references public.conecta_store_orders(id) on delete cascade,
 product_id uuid references public.conecta_store_products(id) on delete set null,
 product_name_snapshot text not null,
 unit_price_snapshot numeric(12,2) not null check(unit_price_snapshot>=0),
 quantity integer not null check(quantity between 1 and 20),
 addons_snapshot jsonb not null default '[]'::jsonb check(jsonb_typeof(addons_snapshot)='array' and jsonb_array_length(addons_snapshot)<=12),
 addons_total_snapshot numeric(12,2) not null default 0 check(addons_total_snapshot>=0),
 line_total numeric(15,2) not null check(line_total>=0)
);
create index if not exists conecta_store_orders_store_created_idx on public.conecta_store_orders(store_id,created_at desc);
create index if not exists conecta_store_orders_phone_created_idx on public.conecta_store_orders(customer_phone,created_at desc);
create index if not exists conecta_store_order_items_order_idx on public.conecta_store_order_items(order_id);

alter table public.conecta_store_orders enable row level security;
alter table public.conecta_store_order_items enable row level security;
revoke all on public.conecta_store_orders,public.conecta_store_order_items from public,anon,authenticated;
grant select on public.conecta_store_orders,public.conecta_store_order_items to authenticated;

create policy "conecta store owners read their orders" on public.conecta_store_orders for select to authenticated
using(exists(select 1 from public.conecta_stores s where s.id=store_id and s.owner_id=(select auth.uid())) or (select private.is_conecta_admin()));
create policy "conecta store owners read order items" on public.conecta_store_order_items for select to authenticated
using(exists(select 1 from public.conecta_store_orders o join public.conecta_stores s on s.id=o.store_id where o.id=order_id and (s.owner_id=(select auth.uid()) or (select private.is_conecta_admin()))));

CREATE OR REPLACE FUNCTION private.create_conecta_order(p_store_id uuid, p_customer_name text, p_customer_phone text, p_island text, p_municipality text, p_locality text, p_fulfillment_method text, p_delivery_method text, p_items jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare
 s public.conecta_stores%rowtype; it jsonb; ad jsonb; p public.conecta_store_products%rowtype;
 pid uuid; qty integer; total numeric(15,2):=0; addons_total numeric(12,2); addons_snap jsonb;
 ad_name text; ad_price numeric(12,2); oid uuid; code text; phone_digits text;
begin
 if p_items is null or jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) not between 1 and 20 then raise exception 'O carrinho deve conter entre 1 e 20 produtos.'; end if;
 if char_length(btrim(coalesce(p_customer_name,''))) not between 2 and 120 or char_length(regexp_replace(coalesce(p_customer_phone,''),'[^0-9]','','g')) not between 7 and 15 or char_length(btrim(coalesce(p_island,''))) not between 2 and 60 or char_length(btrim(coalesce(p_municipality,''))) not between 2 and 80 or char_length(btrim(coalesce(p_locality,'')))>120 then raise exception 'Os dados do cliente ou da localização não são válidos.'; end if;
 if p_fulfillment_method is null or p_fulfillment_method not in ('dine_in','pickup','delivery') then raise exception 'A modalidade escolhida não é válida.'; end if;
 if p_fulfillment_method='delivery' and (p_delivery_method is null or p_delivery_method not in ('store_delivery','external_transport','contact_store')) then raise exception 'A opção de entrega não é válida.';
 elsif p_fulfillment_method in ('dine_in','pickup') and p_delivery_method is not null then raise exception 'Não deve indicar transporte para consumo ou levantamento.'; end if;
 phone_digits:=regexp_replace(p_customer_phone,'[^0-9]','','g');
 if char_length(phone_digits) between 7 and 9 and left(phone_digits,3)<>'238' then phone_digits:='238'||phone_digits; end if;
 select * into s from public.conecta_stores where id=p_store_id and status='active' for share;
 if not found then raise exception 'Esta loja não está disponível.'; end if;
 if p_fulfillment_method='dine_in' and s.category !~* '(restaurante|café|pastelaria|bar|gelataria)' then raise exception 'Consumo no estabelecimento não está disponível para esta categoria.'; end if;
 if p_fulfillment_method='delivery' and p_delivery_method='store_delivery' and not s.has_transport then raise exception 'Esta loja não declarou transporte próprio.'; end if;
 for it in select value from jsonb_array_elements(p_items) loop
  if jsonb_typeof(it)<>'object' then raise exception 'Um dos produtos do carrinho não é válido.'; end if;
  begin pid:=(it->>'product_id')::uuid; qty:=(it->>'quantity')::integer; exception when others then raise exception 'Um dos produtos do carrinho não é válido.'; end;
  if pid is null or qty not between 1 and 20 then raise exception 'A quantidade de um produto não é válida.'; end if;
  if it ? 'addons' and jsonb_typeof(it->'addons') is distinct from 'array' then raise exception 'Os extras de um produto não são válidos.'; end if;
  if jsonb_array_length(coalesce(it->'addons','[]'::jsonb))>12 then raise exception 'Demasiados extras selecionados.'; end if;
 end loop;
 if exists(select 1 from (select (x->>'product_id')::uuid pid from jsonb_array_elements(p_items) x) q group by q.pid having count(*)>1) then raise exception 'O carrinho contém produtos repetidos.'; end if;
 perform pr.id from public.conecta_store_products pr join (select (x->>'product_id')::uuid pid from jsonb_array_elements(p_items) x) q on q.pid=pr.id where pr.store_id=p_store_id order by pr.id for share of pr;
 perform pg_advisory_xact_lock(hashtextextended(phone_digits,0));
 if (select count(*) from public.conecta_store_orders where customer_phone=phone_digits and created_at>now()-interval '15 minutes')>=3 then raise exception 'Limite de encomendas atingido. Aguarde 15 minutos antes de tentar novamente.'; end if;
 for it in select value from jsonb_array_elements(p_items) loop
  pid:=(it->>'product_id')::uuid; qty:=(it->>'quantity')::integer;
  select * into p from public.conecta_store_products where id=pid and store_id=p_store_id and status='active' and is_available=true;
  if not found then raise exception 'Um produto já não está disponível nesta loja.'; end if;
  addons_total:=0; addons_snap:='[]'::jsonb;
  for ad in select value from jsonb_array_elements(coalesce(it->'addons','[]'::jsonb)) loop
   if jsonb_typeof(ad)<>'string' then raise exception 'Um extra selecionado não é válido.'; end if;
   ad_name:=ad #>> '{}';
   if char_length(btrim(coalesce(ad_name,''))) not between 1 and 80 then raise exception 'Um extra selecionado não é válido.'; end if;
   begin select (opt->>'price_cve')::numeric into ad_price from jsonb_array_elements(p.addons) opt where jsonb_typeof(opt)='object' and opt->>'name'=ad_name limit 1;
   exception when others then raise exception 'O preço de um extra da loja está inválido.'; end;
   if not found or ad_price is null or ad_price<0 then raise exception 'Um extra selecionado já não está disponível.'; end if;
   if exists(select 1 from jsonb_array_elements(addons_snap) a where a->>'name'=ad_name) then raise exception 'Um extra foi selecionado mais de uma vez.'; end if;
   addons_total:=addons_total+ad_price;
   addons_snap:=addons_snap||jsonb_build_array(jsonb_build_object('name',ad_name,'price_cve',ad_price));
  end loop;
  total:=total+(p.price_cve+addons_total)*qty;
 end loop;
 code:='LC-'||to_char(now(),'YYMMDD')||'-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,10));
 insert into public.conecta_store_orders(store_id,order_code,customer_name,customer_phone,island,municipality,locality,fulfillment_method,delivery_method,total_cve)
 values(p_store_id,code,btrim(p_customer_name),phone_digits,btrim(p_island),btrim(p_municipality),btrim(coalesce(p_locality,'')),p_fulfillment_method,p_delivery_method,total) returning id into oid;
 for it in select value from jsonb_array_elements(p_items) loop
  pid:=(it->>'product_id')::uuid; qty:=(it->>'quantity')::integer;
  select * into p from public.conecta_store_products where id=pid and store_id=p_store_id and status='active' and is_available=true;
  addons_total:=0; addons_snap:='[]'::jsonb;
  for ad in select value from jsonb_array_elements(coalesce(it->'addons','[]'::jsonb)) loop
   ad_name:=ad #>> '{}';
   select (opt->>'price_cve')::numeric into ad_price from jsonb_array_elements(p.addons) opt where jsonb_typeof(opt)='object' and opt->>'name'=ad_name limit 1;
   addons_total:=addons_total+ad_price; addons_snap:=addons_snap||jsonb_build_array(jsonb_build_object('name',ad_name,'price_cve',ad_price));
  end loop;
  insert into public.conecta_store_order_items(order_id,product_id,product_name_snapshot,unit_price_snapshot,quantity,addons_snapshot,addons_total_snapshot,line_total)
  values(oid,p.id,p.name,p.price_cve,qty,addons_snap,addons_total,(p.price_cve+addons_total)*qty);
 end loop;
 return jsonb_build_object('order_code',code,'total_cve',total,'payment_status','awaiting_payment','order_status','awaiting_store_review');
end; $function$

revoke all on function private.create_conecta_order(uuid,text,text,text,text,text,text,text,jsonb) from public,anon,authenticated;

CREATE OR REPLACE FUNCTION public.create_conecta_order(p_store_id uuid, p_customer_name text, p_customer_phone text, p_island text, p_municipality text, p_locality text, p_fulfillment_method text, p_delivery_method text, p_items jsonb)
 RETURNS jsonb
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
 select private.create_conecta_order(p_store_id,p_customer_name,p_customer_phone,p_island,p_municipality,p_locality,p_fulfillment_method,p_delivery_method,p_items);
$function$

revoke all on function public.create_conecta_order(uuid,text,text,text,text,text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.create_conecta_order(uuid,text,text,text,text,text,text,text,jsonb) to anon,authenticated;

comment on table public.conecta_store_orders is 'Guest orders for one Loja Conecta store; payment remains pending until manually confirmed by the store.';
comment on table public.conecta_store_order_items is 'Immutable product, addon name and price snapshots for each guest order.';
