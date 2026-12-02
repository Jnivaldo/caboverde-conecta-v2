-- Arrival schedule, public expiry and 30-day retention for travel offers.
-- Cabo Verde local time is used explicitly so expiry is independent of database session timezone.

alter table public.travel_offers
  add column if not exists arrival_date date,
  add column if not exists arrival_time time;

-- Preserve existing offers by initially using their previously recorded travel schedule.
-- Legacy offers have no arrival estimate; preserve them with a conservative
-- one-hour estimate after their recorded departure.
update public.travel_offers
set arrival_date = (travel_date + travel_time + interval '1 hour')::date,
    arrival_time = (travel_date + travel_time + interval '1 hour')::time
where arrival_date is null or arrival_time is null;

alter table public.travel_offers
  alter column arrival_date set not null,
  alter column arrival_time set not null;

alter table public.travel_offers
  drop constraint if exists travel_offers_arrival_after_departure,
  add constraint travel_offers_arrival_after_departure
    check (
      arrival_date > travel_date
      or (arrival_date = travel_date and arrival_time > travel_time)
    );

create index if not exists travel_offers_status_arrival_idx
  on public.travel_offers (status, arrival_date, arrival_time);

-- Public visibility ends at the exact expected arrival instant, even if the
-- scheduled cleanup job has not run yet.
drop policy if exists "Public can read open and received travel offers" on public.travel_offers;
create policy "Public can read unexpired travel offers"
  on public.travel_offers for select to anon, authenticated
  using (
    status in ('open', 'received')
    and ((arrival_date + arrival_time) at time zone 'Atlantic/Cape_Verde') > now()
  );

-- This privileged maintenance function only expires offers and permanently
-- deletes them after 30 full days from their expected arrival.
create or replace function public.cleanup_expired_travel_offers()
returns void
language plpgsql
security definer
set search_path = ''
as $function$
begin
  update public.travel_offers
  set status = 'expired',
      updated_at = now()
  where status in ('open', 'received')
    and ((arrival_date + arrival_time) at time zone 'Atlantic/Cape_Verde') <= now();

  delete from public.travel_offers
  where status = 'expired'
    and ((arrival_date + arrival_time) at time zone 'Atlantic/Cape_Verde') <= now() - interval '30 days';
end;
$function$;

revoke all on function public.cleanup_expired_travel_offers() from public, anon, authenticated;

-- Run maintenance hourly. The RLS condition above hides offers immediately at arrival;
-- this job updates status and removes records after the 30-day retention period.
create extension if not exists pg_cron;

select cron.unschedule(jobid)
from cron.job
where jobname = 'cleanup-expired-travel-offers';

select cron.schedule(
  'cleanup-expired-travel-offers',
  '5 * * * *',
  $$select public.cleanup_expired_travel_offers();$$
);
