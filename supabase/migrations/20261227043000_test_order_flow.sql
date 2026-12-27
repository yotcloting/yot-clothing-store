alter table public.orders add column if not exists is_test boolean not null default false;
drop policy if exists "Public can create test orders" on public.orders;
create policy "Public can create test orders" on public.orders
for insert to anon, authenticated
with check (
  is_test = true
  and status = 'pending'
  and total >= 0
  and length(trim(customer_name)) between 2 and 120
  and length(trim(customer_email)) between 5 and 254
  and jsonb_typeof(items) = 'array'
  and jsonb_array_length(items) between 1 and 30
);
drop policy if exists "Admins update orders" on public.orders;
create policy "Admins update orders" on public.orders
for update to authenticated
using (((select auth.jwt())->'app_metadata'->>'role') = 'admin')
with check (((select auth.jwt())->'app_metadata'->>'role') = 'admin');
