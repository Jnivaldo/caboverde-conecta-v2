-- Allow each authenticated user to remove only their own read notifications.
-- Unread notifications and other users' notifications remain protected by RLS.
grant delete on table public.user_notifications to authenticated;

 drop policy if exists user_notifications_delete_own_read on public.user_notifications;
 create policy user_notifications_delete_own_read
 on public.user_notifications
 for delete
 to authenticated
 using (
   user_id = (select auth.uid())
   and read_at is not null
 );
