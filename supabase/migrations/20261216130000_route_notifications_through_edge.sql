create extension if not exists pgcrypto with schema extensions;

alter table public.contact_messages add column notification_claimed_at timestamptz;

create function public.claim_portfolio_contact_notification(message_id uuid)
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  received_at timestamptz;
begin
  select created_at into received_at
  from public.contact_messages
  where id = message_id and notification_claimed_at is null
  for update;

  if not found then
    return null;
  end if;

  insert into portfolio_internal.notification_throttle as throttle (channel, next_allowed_at)
  values ('contact', now() + interval '1 minute')
  on conflict (channel) do update
    set next_allowed_at = excluded.next_allowed_at
    where throttle.next_allowed_at <= now();

  if not found then
    return null;
  end if;

  update public.contact_messages
  set notification_claimed_at = now()
  where id = message_id;

  return received_at;
end;
$$;

revoke execute on function public.claim_portfolio_contact_notification(uuid)
from public, anon, authenticated;
grant execute on function public.claim_portfolio_contact_notification(uuid) to service_role;

create or replace function portfolio_internal.notify_contact_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  signing_secret text;
  issued_at integer := floor(extract(epoch from clock_timestamp()));
  signature text;
begin
  select decrypted_secret into signing_secret
  from vault.decrypted_secrets
  where name = 'portfolio_notify_signing_secret';

  if signing_secret is null then
    return new;
  end if;

  signature := encode(extensions.hmac(new.id::text || ':' || issued_at::text, signing_secret, 'sha256'), 'hex');

  perform net.http_post(
    url := 'https://cyrdttmsnincmkiezkmf.supabase.co/functions/v1/notify-contact',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'X-Portfolio-Signature', signature
    ),
    body := jsonb_build_object('id', new.id, 'issued_at', issued_at),
    timeout_milliseconds := 15000
  );

  return new;
exception when others then
  raise warning 'Could not queue portfolio notification (SQLSTATE %)', sqlstate;
  return new;
end;
$$;
