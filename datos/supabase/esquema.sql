begin;

create table public.reto_pixel_resultados (
  numero_partida integer generated always as identity primary key,
  id_intento uuid not null unique,
  alias text not null check (
    char_length(alias) between 2 and 20
    and alias !~ '^[[:space:]]|[[:space:]]$'
  ),
  aciertos smallint not null check (aciertos between 0 and 10),
  puntaje smallint generated always as (aciertos * 10) stored
);

create index reto_pixel_clasificacion
  on public.reto_pixel_resultados (puntaje desc, numero_partida asc);

alter table public.reto_pixel_resultados enable row level security;

revoke all on public.reto_pixel_resultados from public, anon, authenticated;
grant select on public.reto_pixel_resultados to anon;
grant insert (id_intento, alias, aciertos) on public.reto_pixel_resultados to anon;
grant usage on sequence public.reto_pixel_resultados_numero_partida_seq to anon;

create policy reto_pixel_leer on public.reto_pixel_resultados for select to anon using (true);

create policy reto_pixel_registrar on public.reto_pixel_resultados for insert to anon with check (true);
commit;
