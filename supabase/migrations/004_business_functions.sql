create or replace function calculate_customer_delivery_fee(
  base_zone_cents int,
  distance_cents int,
  demand_surcharge_cents int,
  weather_surcharge_cents int,
  promotion_cents int
) returns int language sql immutable as $$
  select greatest(0, base_zone_cents + distance_cents + demand_surcharge_cents + weather_surcharge_cents - promotion_cents);
$$;

create or replace function calculate_driver_assignment_score(
  eta_restaurant numeric,
  attente_restaurant numeric,
  distance_totale numeric,
  penalite_retards numeric,
  penalite_refus numeric,
  bonus_fiabilite numeric
) returns numeric language sql immutable as $$
  select round((0.35 * eta_restaurant + 0.20 * attente_restaurant + 0.15 * distance_totale + 0.10 * penalite_retards + 0.10 * penalite_refus - 0.10 * bonus_fiabilite)::numeric, 2);
$$;

create or replace function append_order_event(
  target_order_id uuid,
  next_status order_status,
  actor uuid default null,
  event_note text default null
) returns uuid language plpgsql security definer as $$
declare
  event_id uuid;
begin
  update orders set status = next_status where id = target_order_id;
  insert into order_events(order_id, status, actor_user_id, note)
  values (target_order_id, next_status, actor, event_note)
  returning id into event_id;
  return event_id;
end;
$$;

create or replace view admin_live_kpis as
select
  count(*) filter (where created_at::date = current_date) as orders_today,
  coalesce(sum(total_cents) filter (where payment_status = 'paid'), 0) as paid_revenue_cents,
  (select count(*) from restaurants where status = 'active') as active_restaurants,
  (select count(*) from drivers where status <> 'offline') as active_drivers
from orders;
