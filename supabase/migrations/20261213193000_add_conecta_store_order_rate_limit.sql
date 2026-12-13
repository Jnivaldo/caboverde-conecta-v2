-- Protect public Loja Conecta order creation with a server-side rate limiter.
-- The public order RPC is called by the Edge Function using the server-only key.

create table if not exists private.conecta_store_order_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0),
  updated_at timestamptz not null default now()
);

alter table private.conecta_store_order_rate_limits enable row level security;
revoke all on table private.conecta_store_order_rate_limits from public, anon, authenticated, service_role;
create index if not exists conecta_store_order_rate_limits_updated_idx
  on private.conecta_store_order_rate_limits (updated_at);

create or replace function public.consume_conecta_store_order_rate_limit(p_ip_hash text)
returns table(allowed boolean, retry_after_seconds integer)
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_window_seconds constant integer := 900;
  v_limit constant integer := 8;
  v_window_started timestamptz;
  v_request_count integer;
begin
  if p_ip_hash is null or p_ip_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Origem do pedido inválida.';
  end if;

  insert into private.conecta_store_order_rate_limits as existing (
    ip_hash, window_started_at, request_count, updated_at
  )
  values (p_ip_hash, now(), 1, now())
  on conflict (ip_hash) do update
  set
    window_started_at = case
      when existing.window_started_at <= now() - make_interval(secs => v_window_seconds)
        then now()
      else existing.window_started_at
    end,
    request_count = case
      when existing.window_started_at <= now() - make_interval(secs => v_window_seconds)
        then 1
      else least(existing.request_count + 1, v_limit + 1)
    end,
    updated_at = now()
  returning window_started_at, request_count
  into v_window_started, v_request_count;

  delete from private.conecta_store_order_rate_limits
  where updated_at < now() - interval '48 hours';

  return query
  select
    v_request_count <= v_limit,
    case
      when v_request_count <= v_limit then 0
      else greatest(
        1,
        ceil(extract(epoch from (
          v_window_started + make_interval(secs => v_window_seconds) - now()
        )))::integer
      )
    end;
end;
$function$;

revoke all on function public.consume_conecta_store_order_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_conecta_store_order_rate_limit(text) to service_role;

-- The public browser must use the Edge Function, not call this SECURITY DEFINER RPC directly.
-- Keep the existing RPC executable by service_role for the Edge Function.
revoke all on function public.create_conecta_store_order(uuid, text, text, text, jsonb) from public, anon, authenticated;
grant execute on function public.create_conecta_store_order(uuid, text, text, text, jsonb) to service_role;
