create extension if not exists postgis;
create extension if not exists pgcrypto;

create type app_role as enum ('customer','restaurant','driver','admin');
create type order_status as enum ('pending','accepted','preparing','ready','assigned','picked_up','delivering','delivered','cancelled');
create type payment_status as enum ('requires_payment','paid','refunded','failed');

create table users (id uuid primary key default gen_random_uuid(), auth_user_id uuid unique, role app_role not null, email text not null unique, full_name text not null, phone text, created_at timestamptz not null default now());
create table customers (id uuid primary key default gen_random_uuid(), user_id uuid not null references users(id), default_address text, referral_code text unique);
create table zones (id uuid primary key default gen_random_uuid(), name text not null, base_fee_cents int not null default 250, demand_surcharge_cents int not null default 0, weather_surcharge_cents int not null default 0, geom geometry(polygon,4326) not null);
create table restaurants (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, description text, status text not null default 'draft', address text not null, location geography(point,4326) not null, zone_id uuid references zones(id), stripe_account_id text, commission_rate numeric(5,2) not null default 25, created_at timestamptz not null default now());
create table restaurant_users (restaurant_id uuid references restaurants(id) on delete cascade, user_id uuid references users(id) on delete cascade, role text not null default 'manager', primary key (restaurant_id,user_id));
create table menus (id uuid primary key default gen_random_uuid(), restaurant_id uuid not null references restaurants(id) on delete cascade, name text not null, active boolean not null default true);
create table menu_categories (id uuid primary key default gen_random_uuid(), menu_id uuid not null references menus(id) on delete cascade, name text not null, position int not null default 0);
create table products (id uuid primary key default gen_random_uuid(), restaurant_id uuid not null references restaurants(id) on delete cascade, category_id uuid references menu_categories(id), name text not null, description text, price_cents int not null check (price_cents >= 0), image_path text, available boolean not null default true);
create table product_options (id uuid primary key default gen_random_uuid(), product_id uuid not null references products(id) on delete cascade, name text not null, price_delta_cents int not null default 0, required boolean not null default false);
create table drivers (id uuid primary key default gen_random_uuid(), user_id uuid not null references users(id), status text not null default 'offline', vehicle_type text not null default 'scooter', reliability_score numeric(4,2) not null default 5, refusal_count int not null default 0, late_count int not null default 0);
create table driver_locations (driver_id uuid primary key references drivers(id) on delete cascade, location geography(point,4326) not null, heading numeric, updated_at timestamptz not null default now());
create table orders (id uuid primary key default gen_random_uuid(), public_ref text not null unique, customer_id uuid not null references customers(id), restaurant_id uuid not null references restaurants(id), status order_status not null default 'pending', payment_status payment_status not null default 'requires_payment', subtotal_cents int not null, delivery_fee_cents int not null, total_cents int not null, delivery_address text not null, delivery_location geography(point,4326) not null, created_at timestamptz not null default now());
create table order_items (id uuid primary key default gen_random_uuid(), order_id uuid not null references orders(id) on delete cascade, product_id uuid references products(id), name text not null, quantity int not null check (quantity > 0), unit_price_cents int not null, options jsonb not null default '[]');
create table order_events (id uuid primary key default gen_random_uuid(), order_id uuid not null references orders(id) on delete cascade, status order_status not null, actor_user_id uuid references users(id), note text, created_at timestamptz not null default now());
create table delivery_assignments (id uuid primary key default gen_random_uuid(), order_id uuid not null references orders(id), driver_id uuid not null references drivers(id), score numeric(10,2) not null, status text not null default 'offered', offered_at timestamptz not null default now(), accepted_at timestamptz);
create table payments (id uuid primary key default gen_random_uuid(), order_id uuid not null references orders(id), stripe_payment_intent_id text unique, amount_cents int not null, status payment_status not null);
create table payouts (id uuid primary key default gen_random_uuid(), restaurant_id uuid references restaurants(id), driver_id uuid references drivers(id), amount_cents int not null, status text not null default 'pending');
create table invoices (id uuid primary key default gen_random_uuid(), restaurant_id uuid references restaurants(id), payout_id uuid references payouts(id), storage_path text, total_cents int not null, issued_at timestamptz not null default now());
create table promo_codes (id uuid primary key default gen_random_uuid(), code text not null unique, discount_cents int not null default 0, percent_off numeric(5,2), active boolean not null default true);
create table support_tickets (id uuid primary key default gen_random_uuid(), customer_id uuid references customers(id), order_id uuid references orders(id), subject text not null, status text not null default 'open');
create table reviews (id uuid primary key default gen_random_uuid(), order_id uuid references orders(id), customer_id uuid references customers(id), restaurant_id uuid references restaurants(id), driver_id uuid references drivers(id), rating int not null check (rating between 1 and 5), comment text);

alter table users enable row level security; alter table orders enable row level security; alter table restaurants enable row level security; alter table products enable row level security;
create policy "public active restaurants" on restaurants for select using (status = 'active');
create policy "public available products" on products for select using (available = true);
