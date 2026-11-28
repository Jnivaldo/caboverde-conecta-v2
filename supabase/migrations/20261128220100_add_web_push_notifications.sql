create extension if not exists pg_net;

create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique check (char_length(endpoint) <= 2048),
  p256dh text not null,
  auth text not null,
  user_agent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists push_subscriptions_user_id_idx on public.push_subscriptions(user_id);
alter table public.push_subscriptions enable row level security;
revoke all on public.push_subscriptions from anon, authenticated;
grant select, insert, update, delete on public.push_subscriptions to authenticated;
create policy push_subscriptions_select_own on public.push_subscriptions for select to authenticated using (user_id = (select auth.uid()));
create policy push_subscriptions_insert_own on public.push_subscriptions for insert to authenticated with check (user_id = (select auth.uid()));
create policy push_subscriptions_update_own on public.push_subscriptions for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy push_subscriptions_delete_own on public.push_subscriptions for delete to authenticated using (user_id = (select auth.uid()));

create or replace function private.dispatch_push_notification()
returns trigger language plpgsql security definer set search_path = ''
as $function$
declare subscriptions jsonb; webhook_secret text;
begin
  select coalesce(jsonb_agg(jsonb_build_object(
    'endpoint', ps.endpoint,
    'keys', jsonb_build_object('p256dh', ps.p256dh, 'auth', ps.auth)
  )), '[]'::jsonb)
  into subscriptions
  from public.push_subscriptions ps
  where ps.user_id = new.user_id;

  if jsonb_array_length(subscriptions) = 0 then return new; end if;

  select ds.decrypted_secret into webhook_secret
  from vault.decrypted_secrets ds
  where ds.name = 'cvc_push_webhook_secret'
  limit 1;

  if webhook_secret is null then
    raise warning 'CaboVerde Conecta push webhook secret is not configured.';
    return new;
  end if;

  perform net.http_post(
    url := 'https://www.caboverdeconecta.com/api/push/dispatch',
    body := jsonb_build_object(
      'notification', jsonb_build_object('id', new.id, 'title', new.title, 'body', new.message, 'url', new.target_path),
      'subscriptions', subscriptions
    ),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-conecta-push-secret', webhook_secret),
    timeout_milliseconds := 5000
  );
  return new;
exception when others then
  raise warning 'CaboVerde Conecta push dispatch failed: %', sqlerrm;
  return new;
end;
$function$;

revoke all on function private.dispatch_push_notification() from public, anon, authenticated;
drop trigger if exists user_notification_push_dispatch on public.user_notifications;
create trigger user_notification_push_dispatch
after insert on public.user_notifications
for each row execute function private.dispatch_push_notification();
