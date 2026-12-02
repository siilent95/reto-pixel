begin;

-- La migración se detiene si ya hay varios registros reales para un alias.
create unique index reto_pixel_alias_unico
  on public.reto_pixel_resultados (lower(alias));

revoke insert (id_intento, alias, aciertos) on public.reto_pixel_resultados from anon;
revoke usage on sequence public.reto_pixel_resultados_numero_partida_seq from anon;

create function public.reto_pixel_guardar(
  intento uuid, jugador text, aciertos_partida smallint
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  mejor public.reto_pixel_resultados;
begin
  insert into public.reto_pixel_resultados as resultados (id_intento, alias, aciertos)
  values (intento, btrim(jugador), aciertos_partida)
  on conflict (lower(alias)) do update
    set numero_partida = default,
        id_intento = excluded.id_intento,
        aciertos = excluded.aciertos
    where excluded.aciertos > resultados.aciertos
  returning * into mejor;

  if not found then
    select * into strict mejor
      from public.reto_pixel_resultados
      where lower(alias) = lower(btrim(jugador));
  end if;

  return jsonb_build_object(
    'numero_partida', mejor.numero_partida,
    'puntaje', mejor.puntaje,
    'guardado', mejor.id_intento = intento
  );
end;
$$;

revoke all on function public.reto_pixel_guardar(uuid, text, smallint) from public, anon, authenticated;
grant execute on function public.reto_pixel_guardar(uuid, text, smallint) to anon;

commit;
