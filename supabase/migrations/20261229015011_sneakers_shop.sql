-- Sneakers, in its own schema: the Supabase project is shared by the portfolio's apps.
create schema if not exists sneakers;
grant usage on schema sneakers to anon, authenticated, service_role;

create table sneakers.products (
  slug text primary key,
  price numeric(8, 2) not null check (price > 0)
);
insert into sneakers.products (slug, price) values
  ('fall', 125), ('lagoon', 140), ('forest', 98), ('midnight', 150), ('berry', 112.50), ('plum', 135);

create table sneakers.orders (
  id uuid primary key,
  number bigint generated always as identity (start with 3001) unique,
  -- Null until a guest makes an account.
  user_id uuid references auth.users (id) on delete set null,
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) <= 254 and email like '%_@_%._%'),
  address text not null check (char_length(address) between 1 and 200),
  city text not null check (char_length(city) between 1 and 100),
  zip text not null check (char_length(zip) between 1 and 12),
  country text not null check (char_length(country) between 1 and 100),
  total numeric(10, 2) not null,
  created_at timestamptz not null default now()
);
create index orders_user_id_idx on sneakers.orders (user_id, created_at desc);
create index orders_email_idx on sneakers.orders (lower(email), created_at);

create table sneakers.order_items (
  order_id uuid not null references sneakers.orders (id) on delete cascade,
  slug text not null references sneakers.products (slug),
  quantity integer not null check (quantity between 1 and 10),
  -- What one cost on the day.
  price numeric(8, 2) not null,
  primary key (order_id, slug)
);
create index order_items_slug_idx on sneakers.order_items (slug);

alter table sneakers.products enable row level security;
alter table sneakers.orders enable row level security;
alter table sneakers.order_items enable row level security;
grant select on sneakers.products to anon, authenticated;
grant select on sneakers.orders, sneakers.order_items to authenticated;
create policy "Anyone can see what is sold" on sneakers.products for select to anon, authenticated using (true);
create policy "Buyers see their own orders" on sneakers.orders for select to authenticated using (user_id = (select auth.uid()));
create policy "Buyers see what they ordered" on sneakers.order_items for select to authenticated
  using (exists (select 1 from sneakers.orders o where o.id = order_id and o.user_id = (select auth.uid())));

-- The only way to order. Prices come from here, never from the browser. No card is taken: this shop is a demonstration.
-- Sending the same id again answers with the order already stored.
create function sneakers.place_order(
  order_id uuid, name text, email text, address text, city text, zip text, country text, items jsonb
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  goods numeric;
  lines integer;
  made sneakers.orders;
begin
  perform pg_advisory_xact_lock(hashtextextended('sneakers' || lower(trim(place_order.email)), 0));
  select * into made from sneakers.orders o where o.id = order_id;

  if made.id is null then
    if jsonb_typeof(items) is distinct from 'array' or jsonb_array_length(items) not between 1 and 20 then
      raise exception 'invalid' using errcode = '22023';
    end if;
    if (select count(*) from sneakers.orders o where lower(o.email) = lower(trim(place_order.email)) and o.created_at > now() - interval '1 hour') >= 10 then
      raise exception 'busy' using errcode = 'P0001';
    end if;
    select count(p.slug), sum(p.price * (i ->> 'quantity')::integer) into lines, goods
      from jsonb_array_elements(items) i left join sneakers.products p on p.slug = i ->> 'slug';
    if lines <> jsonb_array_length(items) then raise exception 'invalid' using errcode = '22023'; end if;

    insert into sneakers.orders (id, user_id, name, email, address, city, zip, country, total)
    values (order_id, me, trim(place_order.name), trim(place_order.email), trim(place_order.address), trim(place_order.city),
      trim(place_order.zip), trim(place_order.country), goods)
    returning * into made;
    insert into sneakers.order_items (order_id, slug, quantity, price)
    select made.id, p.slug, (i ->> 'quantity')::integer, p.price
      from jsonb_array_elements(items) i join sneakers.products p on p.slug = i ->> 'slug';
  elsif made.user_id is distinct from me then
    raise exception 'unknown' using errcode = '42501';
  end if;
  return jsonb_build_object('number', made.number, 'total', made.total);
end;
$$;

-- Someone who ordered as a guest and then made an account takes the orders along. Only their browser knows the ids.
create function sneakers.claim(ids uuid[]) returns void
language sql security definer set search_path = '' as $$
  update sneakers.orders o set user_id = (select auth.uid()) where o.id = any (ids) and o.user_id is null and (select auth.uid()) is not null;
$$;

revoke execute on all functions in schema sneakers from public;
grant execute on function sneakers.place_order to anon, authenticated;
grant execute on function sneakers.claim to authenticated;
