-- Payment-related push and in-app notifications.
-- The same notification rows feed the existing Web Push dispatcher.

alter table public.user_notifications
  drop constraint if exists user_notifications_notification_type_check;
alter table public.user_notifications
  add constraint user_notifications_notification_type_check
  check (notification_type = any (array['listing','procurement','offer','admin','payment']::text[]));

create or replace function private.notify_payment_submission_events()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  admin_row record;
  listing_title text;
begin
  select l.title into listing_title
  from public.listings l
  where l.id = new.listing_id;

  if tg_op = 'INSERT' then
    if new.status = 'pending' then
      perform private.insert_user_notification(
        new.user_id,
        'payment-submission:' || new.id::text || ':received',
        'payment',
        'Pedido de pagamento recebido',
        'O seu pedido de pagamento de ' || new.amount_cve::text || ' CVE para o anúncio "' || coalesce(listing_title, 'Anúncio') || '" foi recebido e aguarda confirmação.',
        '/?tab=account',
        new.listing_id
      );

      for admin_row in
        select p.id from public.profiles p
        where p.account_state = 'active'
          and p.role in ('master', 'moderator')
          and p.id <> new.user_id
      loop
        perform private.insert_user_notification(
          admin_row.id,
          'payment-submission:' || new.id::text || ':admin-new',
          'payment',
          'Novo pedido de pagamento',
          'Foi submetido um pagamento de ' || new.amount_cve::text || ' CVE para o anúncio "' || coalesce(listing_title, 'Anúncio') || '". Aguarda validação.',
          '/?tab=admin',
          new.listing_id
        );
      end loop;
    end if;
  elsif old.status is distinct from new.status and new.status in ('approved','rejected') then
    perform private.insert_user_notification(
      new.user_id,
      'payment-submission:' || new.id::text || ':status:' || new.status,
      'payment',
      case when new.status = 'approved' then 'Pagamento confirmado' else 'Pagamento não validado' end,
      case
        when new.status = 'approved' then 'O pagamento de ' || new.amount_cve::text || ' CVE do anúncio "' || coalesce(listing_title, 'Anúncio') || '" foi confirmado pela equipa.'
        else 'O pagamento de ' || new.amount_cve::text || ' CVE do anúncio "' || coalesce(listing_title, 'Anúncio') || '" não foi validado. Consulte a sua conta para mais informações.'
      end,
      '/?tab=account',
      new.listing_id
    );
  end if;

  return new;
end;
$function$;

drop trigger if exists user_notification_payment_submission_events on public.listing_payment_submissions;
create trigger user_notification_payment_submission_events
after insert or update of status on public.listing_payment_submissions
for each row execute function private.notify_payment_submission_events();

create or replace function private.notify_featured_payment_events()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  admin_row record;
  listing_title text;
begin
  select l.title into listing_title
  from public.listings l
  where l.id = new.listing_id;

  if tg_op = 'INSERT' then
    if new.status = 'pending_payment' then
      for admin_row in
        select p.id from public.profiles p
        where p.account_state = 'active'
          and p.role in ('master', 'moderator')
          and p.id <> new.owner_id
      loop
        perform private.insert_user_notification(
          admin_row.id,
          'featured-payment:' || new.id::text || ':admin-new',
          'payment',
          'Novo pedido de destaque',
          'Foi solicitado destaque de ' || new.amount_cve::text || ' CVE para o anúncio "' || coalesce(listing_title, 'Anúncio') || '".',
          '/?tab=admin',
          new.listing_id
        );
      end loop;
      perform private.insert_user_notification(
        new.owner_id,
        'featured-payment:' || new.id::text || ':received',
        'payment',
        'Pedido de destaque recebido',
        'Recebemos o seu pedido de destaque de ' || new.amount_cve::text || ' CVE para "' || coalesce(listing_title, 'Anúncio') || '". O pedido aguarda confirmação do pagamento.',
        '/?tab=account',
        new.listing_id
      );
    end if;
  elsif old.status is distinct from new.status and new.status in ('active','rejected') then
    perform private.insert_user_notification(
      new.owner_id,
      'featured-payment:' || new.id::text || ':status:' || new.status,
      'payment',
      case when new.status = 'active' then 'Destaque ativado' else 'Pedido de destaque não aprovado' end,
      case
        when new.status = 'active' then 'O pagamento foi confirmado e o anúncio "' || coalesce(listing_title, 'Anúncio') || '" já está em destaque.'
        else 'O pedido de destaque para "' || coalesce(listing_title, 'Anúncio') || '" não foi aprovado. Consulte a sua conta para mais informações.'
      end,
      '/?tab=account',
      new.listing_id
    );
  end if;

  return new;
end;
$function$;

drop trigger if exists user_notification_featured_payment_events on public.listing_featured_promotions;
create trigger user_notification_featured_payment_events
after insert or update of status on public.listing_featured_promotions
for each row execute function private.notify_featured_payment_events();
