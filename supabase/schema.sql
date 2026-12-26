-- YOT CLOTHING: ejecutar en Supabase > SQL Editor
create extension if not exists pgcrypto;
create table if not exists public.products(id uuid primary key default gen_random_uuid(),name text not null,category text not null check(category in ('HOMBRE','MUJER','KIDS')),price numeric(10,2) not null default 0 check(price>=0),color text not null default '',image_url text not null default '',description text not null default '',active boolean not null default true,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table if not exists public.orders(id uuid primary key default gen_random_uuid(),customer_name text not null,customer_email text not null,status text not null default 'pending',total numeric(10,2) not null default 0,items jsonb not null default '[]'::jsonb,created_at timestamptz not null default now());
alter table public.products enable row level security;alter table public.orders enable row level security;
drop policy if exists "Public can read active products" on public.products;create policy "Public can read active products" on public.products for select using(active=true);
drop policy if exists "Admins manage products" on public.products;create policy "Admins manage products" on public.products for all to authenticated using((auth.jwt()->'app_metadata'->>'role')='admin') with check((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "Admins read orders" on public.orders;create policy "Admins read orders" on public.orders for select to authenticated using((auth.jwt()->'app_metadata'->>'role')='admin');
-- No habilitar pedidos públicos hasta conectar Stripe y validar sus webhooks.
