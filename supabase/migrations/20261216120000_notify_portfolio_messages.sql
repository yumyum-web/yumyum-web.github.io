create extension if not exists pg_net;
create schema if not exists portfolio_internal;
revoke all on schema portfolio_internal from public, anon, authenticated;

create table portfolio_internal.notification_throttle (
  channel text primary key,
  next_allowed_at timestamptz not null
);

create function portfolio_internal.notify_contact_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  topic text;
  publish_token text;
  request_headers jsonb := '{"Content-Type": "application/json"}';
begin
  select decrypted_secret into topic
  from vault.decrypted_secrets
  where name = 'portfolio_ntfy_topic';

  if topic is null or topic !~ '^[A-Za-z0-9_-]{24,64}$' then
    return new;
  end if;

  insert into portfolio_internal.notification_throttle as throttle (channel, next_allowed_at)
  values ('contact', now() + interval '1 minute')
  on conflict (channel) do update
    set next_allowed_at = excluded.next_allowed_at
    where throttle.next_allowed_at <= now();

  if not found then
    return new;
  end if;

  select decrypted_secret into publish_token
  from vault.decrypted_secrets
  where name = 'portfolio_ntfy_email_token';

  if publish_token is not null then
    request_headers := request_headers || jsonb_build_object('Authorization', 'Bearer ' || publish_token);
  end if;

  perform net.http_post(
    url := 'https://ntfy.sh',
    headers := request_headers,
    body := jsonb_build_object(
      'topic', topic,
      'title', 'New portfolio message',
      'message', 'Open the Supabase inbox to read it.',
      'click', 'https://supabase.com/dashboard/project/cyrdttmsnincmkiezkmf/editor'
    ) || case when publish_token is null then '{}'::jsonb else '{"email":"yes"}'::jsonb end
  );

  return new;
exception when others then
  raise warning 'Could not queue portfolio notification (SQLSTATE %)', sqlstate;
  return new;
end;
$$;

revoke execute on function portfolio_internal.notify_contact_message() from public, anon, authenticated;

create trigger notify_contact_message
after insert on public.contact_messages
for each row execute function portfolio_internal.notify_contact_message();
