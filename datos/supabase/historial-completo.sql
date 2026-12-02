begin;

-- Conserva los registros existentes y admite más de una partida por alias.
drop index public.reto_pixel_alias_unico;

create or replace function public.reto_pixel_guardar(
  intento uuid, jugador text, aciertos_partida smallint
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  partida public.reto_pixel_resultados;
begin
  insert into public.reto_pixel_resultados (id_intento, alias, aciertos)
  values (intento, btrim(jugador), aciertos_partida)
  on conflict (id_intento) do nothing
  returning * into partida;

  if not found then
    select * into strict partida from public.reto_pixel_resultados
    where id_intento = intento;
    if partida.alias <> btrim(jugador) or partida.aciertos <> aciertos_partida then
      raise exception using errcode = '22023',
        message = 'El identificador ya corresponde a otra partida';
    end if;
  end if;

  return jsonb_build_object(
    'numero_partida', partida.numero_partida,
    'puntaje', partida.puntaje
  );
end;
$$;

create view public.reto_pixel_records_alias
with (security_invoker = true) as
select distinct on (lower(alias)) numero_partida, alias, puntaje
from public.reto_pixel_resultados
order by lower(alias), puntaje desc, numero_partida asc;

revoke all on public.reto_pixel_records_alias from public, anon, authenticated;
grant select on public.reto_pixel_records_alias to anon;

commit;
