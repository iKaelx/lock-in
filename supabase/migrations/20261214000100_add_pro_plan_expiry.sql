alter table public.user_subscriptions
  add column if not exists pro_expires_at timestamptz;

update public.user_subscriptions
set pro_expires_at = current_period_end
where plan = 'pro'
  and pro_expires_at is null
  and current_period_end is not null;

revoke insert, update, delete on table public.user_subscriptions from authenticated;

drop policy if exists user_subscriptions_insert_owner on public.user_subscriptions;
drop policy if exists user_subscriptions_update_owner on public.user_subscriptions;
drop policy if exists user_subscriptions_delete_owner on public.user_subscriptions;
