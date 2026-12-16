-- Apply only to an isolated test database. No client-side database access.
create schema if not exists academy_test;
revoke all on schema academy_test from public;

create table if not exists academy_test.orders (
  id uuid primary key,
  browser_hash text not null,
  session_id text unique not null check (session_id like 'cs\_test\_%'),
  product text not null,
  amount integer not null check (amount > 0),
  created_at timestamptz not null default now()
);

-- One grant and one pending notification per order, even across event IDs.
create table if not exists academy_test.sales (
  order_id uuid primary key references academy_test.orders(id),
  payment_intent text unique not null,
  event_id text unique not null,
  paid_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '15 minutes',
  notified_at timestamptz
);
