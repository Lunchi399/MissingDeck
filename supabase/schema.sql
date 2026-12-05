-- TCG Trade · Esquema de Supabase. Ejecutar completo en Supabase > SQL Editor.
-- Es re-ejecutable. Si venías de una versión antigua con otra tabla "cartas", ejecuta ANTES:
--   drop table if exists public.cartas cascade;

-- ============ PERFILES (uno por jugador) ============
create table if not exists public.perfiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text not null default '',
  distrito text,
  whatsapp text check (whatsapp is null or whatsapp ~ '^9[0-9]{8}$'),
  creado_en timestamptz not null default now()
);
alter table public.perfiles add column if not exists tcgs text[] not null default '{}';
alter table public.perfiles enable row level security;

drop policy if exists "ver perfiles" on public.perfiles;
drop policy if exists "editar mi perfil" on public.perfiles;
create policy "ver perfiles" on public.perfiles for select to authenticated using (true);
create policy "editar mi perfil" on public.perfiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Crea el perfil automáticamente al registrarse
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfiles (id, nombre)
  values (new.id, coalesce(new.raw_user_meta_data->>'nombre', split_part(new.email, '@', 1)));
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Perfiles para usuarios que ya existían
insert into public.perfiles (id, nombre)
select id, coalesce(raw_user_meta_data->>'nombre', split_part(email, '@', 1)) from auth.users
on conflict (id) do nothing;

-- ============ CARTAS (mercado público; solo el dueño escribe) ============
create table if not exists public.cartas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.perfiles(id) on delete cascade,
  titulo text not null check (char_length(titulo) between 3 and 60),
  descripcion text not null default '' check (char_length(descripcion) <= 300),
  tcg text not null check (tcg in ('riftbound', 'yugioh', 'magic', 'pokemon', 'otro')),
  precio numeric check (precio is null or precio >= 0),
  busco text not null default '' check (char_length(busco) <= 120),
  ubicacion text not null,
  acepta_intercambio boolean not null default false,
  estado text not null default 'disponible' check (estado in ('disponible', 'en_negociacion', 'cerrada')),
  creado_en timestamptz not null default now(),
  check (precio is not null or acepta_intercambio)
);
alter table public.cartas enable row level security;

drop policy if exists "ver cartas" on public.cartas;
drop policy if exists "crear mis cartas" on public.cartas;
drop policy if exists "editar mis cartas" on public.cartas;
drop policy if exists "borrar mis cartas" on public.cartas;
create policy "ver cartas" on public.cartas for select to authenticated using (true);
create policy "crear mis cartas" on public.cartas for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "editar mis cartas" on public.cartas for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "borrar mis cartas" on public.cartas for delete to authenticated
  using ((select auth.uid()) = user_id);

create index if not exists cartas_creado_en_idx on public.cartas (creado_en desc);

-- ============ TIENDAS (mapa) ============
create table if not exists public.tiendas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  direccion text not null,
  distrito text not null,
  lat double precision not null check (lat between -90 and 90),
  lng double precision not null check (lng between -180 and 180),
  tcgs text[] not null default '{}',
  horario text,
  telefono text,
  creado_en timestamptz not null default now()
);
alter table public.tiendas add column if not exists se_juega boolean not null default false;
alter table public.tiendas add column if not exists compra_cartas boolean not null default false;
alter table public.tiendas add column if not exists vende_cartas boolean not null default false;
alter table public.tiendas add column if not exists verificada boolean not null default false;
alter table public.tiendas add column if not exists creado_por uuid default auth.uid() references auth.users(id) on delete set null;
alter table public.tiendas enable row level security;

drop policy if exists "ver tiendas" on public.tiendas;
drop policy if exists "sugerir tiendas" on public.tiendas;
create policy "ver tiendas" on public.tiendas for select to authenticated using (true);
-- Cualquier jugador puede sugerir una tienda, siempre "sin verificar" (se verifica desde el panel)
create policy "sugerir tiendas" on public.tiendas for insert to authenticated
  with check ((select auth.uid()) = creado_por and verificada = false);

-- DATOS DE EJEMPLO (nombres, direcciones y puntos ilustrativos, NO son tiendas reales).
-- Bórralos y agrega las reales desde la app ("Agregar tienda") o desde Table Editor.
insert into public.tiendas (nombre, direccion, distrito, lat, lng, tcgs, horario, se_juega, compra_cartas, vende_cartas)
select * from (values
  ('Tienda de ejemplo 1', 'Dirección de ejemplo', 'Miraflores', -12.1219::float8, -77.0300::float8, '{pokemon,magic,yugioh,riftbound}'::text[], 'Lun-Sáb 11:00-20:00', true, true, true),
  ('Tienda de ejemplo 2', 'Dirección de ejemplo', 'San Isidro', -12.0975::float8, -77.0365::float8, '{magic,pokemon}'::text[], 'Lun-Sáb 12:00-20:00', true, false, true),
  ('Tienda de ejemplo 3', 'Dirección de ejemplo', 'Cercado de Lima', -12.0453::float8, -77.0311::float8, '{yugioh,pokemon,magic}'::text[], 'Lun-Dom 10:00-19:00', false, true, true),
  ('Tienda de ejemplo 4', 'Dirección de ejemplo', 'Santiago de Surco', -12.1390::float8, -76.9930::float8, '{riftbound,magic}'::text[], 'Mar-Dom 12:00-21:00', true, true, false),
  ('Tienda de ejemplo 5', 'Dirección de ejemplo', 'Jesús María', -12.0700::float8, -77.0520::float8, '{yugioh,pokemon}'::text[], 'Lun-Sáb 11:00-19:00', true, false, true),
  ('Tienda de ejemplo 6', 'Dirección de ejemplo', 'San Miguel', -12.0770::float8, -77.0900::float8, '{pokemon,yugioh,riftbound}'::text[], 'Lun-Sáb 12:00-20:00', true, true, true)
) as v(nombre, direccion, distrito, lat, lng, tcgs, horario, se_juega, compra_cartas, vende_cartas)
where not exists (select 1 from public.tiendas);

-- ============ REALTIME (mercado y mapa al día) ============
do $$
begin
  begin alter publication supabase_realtime add table public.cartas; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.tiendas; exception when duplicate_object then null; end;
end $$;
