-- Ensure RPC-created listings always enqueue in-app notifications.
-- The existing AFTER INSERT trigger remains in place; the event_key unique
-- constraint makes this explicit fallback idempotent if the trigger also ran.

create or replace function private.notify_listing_submission(p_listing_id uuid)
returns void
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_listing public.listings;
  admin_row record;
begin
  select * into v_listing
  from public.listings
  where id = p_listing_id;

  if not found then
    return;
  end if;

  perform private.insert_user_notification(
    v_listing.owner_id,
    'listing:' || v_listing.id::text || ':submitted',
    'listing',
    case when v_listing.listing_status = 'published'
      then 'Anúncio publicado automaticamente'
      else 'Anúncio recebido'
    end,
    case
      when v_listing.listing_status = 'published'
        then 'O seu anúncio "' || v_listing.title || '" já está visível. A equipa poderá analisá-lo e pedir melhorias, se necessário.'
      when v_listing.payment_status = 'pending'
        then 'Recebemos o seu anúncio. A publicação fica disponível depois da confirmação do pagamento e da verificação dos elementos essenciais.'
      else 'Recebemos o seu anúncio. Assim que a fotografia for carregada, ficará publicado automaticamente.'
    end,
    '/?tab=account',
    v_listing.id
  );

  for admin_row in
    select p.id
    from public.profiles p
    where p.account_state = 'active'
      and p.role in ('master', 'moderator')
      and p.id <> v_listing.owner_id
  loop
    perform private.insert_user_notification(
      admin_row.id,
      'listing:' || v_listing.id::text || ':admin_review',
      'admin',
      'Novo anúncio para revisão',
      'O anúncio "' || v_listing.title || '" foi recebido e está disponível para análise da equipa.',
      '/?tab=admin',
      v_listing.id
    );
  end loop;
end;
$function$;

revoke all on function private.notify_listing_submission(uuid) from public, anon, authenticated;

do $migration$
declare
  v_function record;
  v_definition text;
begin
  for v_function in
    select p.oid
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname in ('submit_listing', 'submit_paid_listing')
      and pg_get_function_identity_arguments(p.oid) like 'p_title text%'
  loop
    v_definition := pg_get_functiondef(v_function.oid);

    if position('private.notify_listing_submission(v_listing.id)' in v_definition) = 0 then
      if position(E'  return v_listing;' in v_definition) = 0 then
        raise exception 'Could not locate return statement in %', v_function.oid::regprocedure;
      end if;

      v_definition := replace(
        v_definition,
        E'  return v_listing;',
        E'  perform private.notify_listing_submission(v_listing.id);\n  return v_listing;'
      );

      execute v_definition;
    end if;
  end loop;
end;
$migration$;
