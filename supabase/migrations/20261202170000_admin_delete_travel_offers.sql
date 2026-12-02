-- Allow only active Conecta administrators to delete any travel route.
create policy travel_offers_admin_delete
on public.travel_offers
for delete
to authenticated
using ((select public.is_conecta_admin()));
