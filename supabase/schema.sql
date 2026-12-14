-- Runway One · Supabase schema (Postgres)
-- Each table keeps the app's object in `data jsonb` plus indexed columns used for filtering and RLS.
-- Run in the Supabase SQL editor, then set config.adapters.store = "supabase" with the project URL and ANON key.

create extension if not exists "pgcrypto";

-- Staff roles for the Ops dashboard (owner, dispatcher, accounts), linked to Supabase Auth users
create table if not exists profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  role text not null check (role in ('owner','dispatcher','accounts')),
  created_at timestamptz default now()
);
create or replace function is_staff(r text[] default array['owner','dispatcher','accounts']) returns boolean
language sql stable security definer as $$
  select exists(select 1 from profiles p where p.user_id = auth.uid() and p.role = any(r));
$$;

create table if not exists customers (
  id text primary key, data jsonb not null, phone text, email text, updated_at timestamptz default now()
);
create table if not exists bookings (
  id text primary key,                         -- RW-XXXXXX
  data jsonb not null,
  status text generated always as (data->>'status') stored,
  start_at timestamptz generated always as (to_timestamp(((data->'trip'->>'startMs')::bigint)/1000.0)) stored,
  customer_phone text generated always as (data->'customer'->>'phone') stored,
  source text generated always as (data->>'source') stored,
  updated_at timestamptz default now()
);
create index if not exists bookings_start on bookings(start_at);
create index if not exists bookings_status on bookings(status);
create table if not exists booking_items (id uuid primary key default gen_random_uuid(), booking_id text references bookings(id) on delete cascade, kind text, label text, amount numeric(12,2));
create table if not exists vehicles   (id text primary key, data jsonb not null, updated_at timestamptz default now());   -- app table "units"
create table if not exists drivers    (id text primary key, data jsonb not null, updated_at timestamptz default now());
create table if not exists assignments (id uuid primary key default gen_random_uuid(), booking_id text references bookings(id) on delete cascade, vehicle_id text references vehicles(id), driver_id text references drivers(id), starts_at timestamptz, ends_at timestamptz);
create table if not exists enquiries  (id text primary key, data jsonb not null, updated_at timestamptz default now());
create table if not exists corporate_accounts (id text primary key, data jsonb not null, owner_user uuid references auth.users(id), updated_at timestamptz default now());
create table if not exists contracts  (id text primary key, data jsonb not null, account_id text, updated_at timestamptz default now()); -- app table "requests"
create table if not exists invoices   (id text primary key, data jsonb not null, account_id text, updated_at timestamptz default now());
create table if not exists maintenance (id text primary key, data jsonb not null, updated_at timestamptz default now());
create table if not exists manifests  (id text primary key, data jsonb not null, account_id text, updated_at timestamptz default now());
create table if not exists outbox     (id text primary key, data jsonb not null, updated_at timestamptz default now());
create table if not exists settings   (id text primary key, data jsonb not null, updated_at timestamptz default now());
create table if not exists audit_log  (id text primary key, data jsonb not null, actor uuid default auth.uid(), updated_at timestamptz default now());

-- Prevent double-booking a vehicle or a driver at the database level too
create extension if not exists btree_gist;
alter table assignments drop constraint if exists no_vehicle_overlap;
alter table assignments add constraint no_vehicle_overlap exclude using gist (vehicle_id with =, tstzrange(starts_at, ends_at) with &&);
alter table assignments drop constraint if exists no_driver_overlap;
alter table assignments add constraint no_driver_overlap exclude using gist (driver_id with =, tstzrange(starts_at, ends_at) with &&);

-- ======================= Row-level security =======================
alter table profiles enable row level security;
alter table customers enable row level security;
alter table bookings enable row level security;
alter table booking_items enable row level security;
alter table vehicles enable row level security;
alter table drivers enable row level security;
alter table assignments enable row level security;
alter table enquiries enable row level security;
alter table corporate_accounts enable row level security;
alter table contracts enable row level security;
alter table invoices enable row level security;
alter table maintenance enable row level security;
alter table manifests enable row level security;
alter table outbox enable row level security;
alter table settings enable row level security;
alter table audit_log enable row level security;

-- Staff: full read; writes by role
create policy staff_read_bookings on bookings for select using (is_staff());
create policy staff_write_bookings on bookings for all using (is_staff(array['owner','dispatcher'])) with check (is_staff(array['owner','dispatcher']));
create policy staff_all_vehicles on vehicles for all using (is_staff(array['owner','dispatcher'])) with check (is_staff(array['owner','dispatcher']));
create policy staff_read_vehicles on vehicles for select using (is_staff());
create policy staff_all_drivers on drivers for all using (is_staff(array['owner','dispatcher'])) with check (is_staff(array['owner','dispatcher']));
create policy staff_all_assign on assignments for all using (is_staff(array['owner','dispatcher'])) with check (is_staff(array['owner','dispatcher']));
create policy staff_all_enq on enquiries for all using (is_staff()) with check (is_staff());
create policy staff_all_inv on invoices for all using (is_staff(array['owner','accounts'])) with check (is_staff(array['owner','accounts']));
create policy staff_all_maint on maintenance for all using (is_staff(array['owner','dispatcher'])) with check (is_staff(array['owner','dispatcher']));
create policy staff_read_outbox on outbox for select using (is_staff());
create policy owner_settings on settings for all using (is_staff(array['owner'])) with check (is_staff(array['owner']));
create policy public_read_settings on settings for select using (true);            -- rates and confirmed claims are public
create policy staff_read_audit on audit_log for select using (is_staff(array['owner']));

-- Public website: customers never read bookings directly. Creating, looking up (reference + phone),
-- changing and cancelling go through the Edge Functions in /functions, which use the service role
-- key server-side and enforce the same rules (minimum notice, re-quote, cancellation fee).
-- Corporate users: read their own account, contracts, invoices and manifests.
create policy corp_read_account on corporate_accounts for select using (owner_user = auth.uid() or is_staff());
create policy corp_read_contracts on contracts for select using (account_id in (select id from corporate_accounts where owner_user = auth.uid()) or is_staff());
create policy corp_read_invoices on invoices for select using (account_id in (select id from corporate_accounts where owner_user = auth.uid()));
create policy corp_rw_manifests on manifests for all using (account_id in (select id from corporate_accounts where owner_user = auth.uid()) or is_staff()) with check (account_id in (select id from corporate_accounts where owner_user = auth.uid()) or is_staff());

-- Realtime for the live board
alter publication supabase_realtime add table bookings, enquiries, contracts;
