-- Pegar completo en Supabase > SQL Editor > Run

create table if not exists public.propiedades (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('Casa','Terreno','Departamento','Local','Campo')),
  tag text not null default 'Se vende',        -- Se vende / Se alquila / Remate
  titulo text not null,
  lugar text not null,
  descripcion text default '',
  precio text default 'Consultar',
  imagen_url text,
  activa boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.propiedades enable row level security;

-- Cualquiera puede VER las propiedades activas
create policy "ver_publicas" on public.propiedades
  for select using (activa = true or auth.role() = 'authenticated');

-- Solo el admin logueado puede crear / editar / borrar
create policy "admin_insert" on public.propiedades
  for insert to authenticated with check (true);
create policy "admin_update" on public.propiedades
  for update to authenticated using (true) with check (true);
create policy "admin_delete" on public.propiedades
  for delete to authenticated using (true);

-- Bucket público para las fotos
insert into storage.buckets (id, name, public)
values ('propiedades', 'propiedades', true)
on conflict (id) do nothing;

create policy "fotos_lectura" on storage.objects
  for select using (bucket_id = 'propiedades');
create policy "fotos_subir" on storage.objects
  for insert to authenticated with check (bucket_id = 'propiedades');
create policy "fotos_editar" on storage.objects
  for update to authenticated using (bucket_id = 'propiedades');
create policy "fotos_borrar" on storage.objects
  for delete to authenticated using (bucket_id = 'propiedades');

-- Datos iniciales
insert into public.propiedades (tipo, tag, titulo, lugar, descripcion) values
 ('Casa','Se vende','Casa en Villa del Rosario','Norberto Dutari 1161','Ideal para tu próximo proyecto.'),
 ('Casa','Se vende','Casa en Luque','Salta esq. Ruta Provincial 13','Ideal para tu próximo proyecto.'),
 ('Terreno','Se vende','Terreno en Valle Mitimay','Ruta 5, Comuna Villa del Prado','Ideal para tu próximo proyecto.');
