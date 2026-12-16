-- Apply only to an authorized PostgreSQL database. Never expose this table to browser roles.
create table if not exists ltc_launch_interests (
  topic text not null check (length(topic) between 1 and 100),
  email text not null check (length(email) between 3 and 254),
  created_at timestamptz not null default now(),
  primary key (topic, email)
);
revoke all on ltc_launch_interests from public;
create index if not exists ltc_launch_interests_created_at on ltc_launch_interests(created_at);
