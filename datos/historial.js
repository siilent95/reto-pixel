// La URL y la clave publicable son datos públicos del cliente web.
const supabaseDelEquipo = {
  url: "https://weadfkiwmyrhlmmoarqo.supabase.co",
  clave: "sb_publishable_-jzpvhIwl-WlPSDchB9qYg_zsOCCHfi",
};

export function crearHistorial(configuracion = {}, solicitar = fetch) {
  const tieneConfiguracionLocal = configuracion.url && configuracion.clave;
  const { url, clave } = tieneConfiguracionLocal ? configuracion : supabaseDelEquipo;
  async function consultar(ruta, opciones = {}) {
    const respuesta = await solicitar(`${url.replace(/\/$/, '')}/rest/v1/${ruta}`, {
      ...opciones,
      headers: { apikey: clave, ...opciones.headers },
      signal: AbortSignal.timeout(8000),
    });
    if (!respuesta.ok) throw new Error('Supabase no pudo completar la solicitud.');
    return respuesta.json();
  }

  return {
    guardar({ id_intento, alias, aciertos }) {
      return consultar('rpc/reto_pixel_guardar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intento: id_intento, jugador: alias, aciertos_partida: aciertos }),
      });
    },

    clasificacion({ porAlias = false } = {}) {
      const origen = porAlias ? 'reto_pixel_records_alias' : 'reto_pixel_resultados';
      return consultar(`${origen}?select=numero_partida,alias,puntaje&order=puntaje.desc,numero_partida.asc&limit=5`);
    },
  };
}
