-- Weekly housing digest subscribers + idempotent send ledger

create table if not exists digest_subscribers (
  id serial primary key,
  email text not null,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'unsubscribed')),
  confirm_token text,
  unsubscribe_token text not null,
  source text,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz
);

create unique index if not exists digest_subscribers_email_idx
  on digest_subscribers (lower(email));

create unique index if not exists digest_subscribers_confirm_token_idx
  on digest_subscribers (confirm_token)
  where confirm_token is not null;

create unique index if not exists digest_subscribers_unsub_token_idx
  on digest_subscribers (unsubscribe_token);

create index if not exists digest_subscribers_status_idx
  on digest_subscribers (status);

-- One row per ISO week send wave (idempotent cron / retry)
create table if not exists digest_sends (
  id serial primary key,
  week_key text not null,
  sent_at timestamptz not null default now(),
  subject text not null,
  item_count int not null default 0,
  recipient_count int not null default 0,
  skipped_reason text,
  unique (week_key)
);

-- Per-recipient ledger so retries never double-send the same week
create table if not exists digest_send_recipients (
  id serial primary key,
  send_id int not null references digest_sends (id) on delete cascade,
  subscriber_id int not null references digest_subscribers (id) on delete cascade,
  email text not null,
  resend_id text,
  created_at timestamptz not null default now(),
  unique (send_id, subscriber_id)
);

create index if not exists digest_send_recipients_send_idx
  on digest_send_recipients (send_id);
