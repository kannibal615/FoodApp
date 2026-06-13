create table if not exists customer_addresses (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id) on delete cascade,
  label text not null,
  line1 text not null,
  city text not null,
  instructions text,
  location geography(point,4326) not null,
  is_default boolean not null default false
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references users(id),
  action text not null,
  entity text not null,
  entity_id uuid,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists delivery_proofs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  driver_id uuid not null references drivers(id),
  photo_path text,
  signature text,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists restaurants_location_idx on restaurants using gist(location);
create index if not exists driver_locations_location_idx on driver_locations using gist(location);
create index if not exists orders_status_idx on orders(status);
create index if not exists order_events_order_id_idx on order_events(order_id);

alter publication supabase_realtime add table orders, order_events, driver_locations, delivery_assignments;

alter table customer_addresses enable row level security;
alter table audit_logs enable row level security;
alter table delivery_proofs enable row level security;

create policy "customers manage own addresses" on customer_addresses for all using (
  exists (select 1 from customers c join users u on u.id = c.user_id where c.id = customer_addresses.customer_id and u.auth_user_id = auth.uid())
);
create policy "admins read audit logs" on audit_logs for select using (
  exists (select 1 from users u where u.auth_user_id = auth.uid() and u.role = 'admin')
);
create policy "drivers create delivery proofs" on delivery_proofs for insert with check (
  exists (select 1 from drivers d join users u on u.id = d.user_id where d.id = delivery_proofs.driver_id and u.auth_user_id = auth.uid())
);
