import assert from 'node:assert/strict';
import test from 'node:test';
import { crearHistorial } from '../datos/historial.js';

const config = { url: 'https://ejemplo.supabase.co', clave: 'sb_publishable_prueba' };
const resultado = { id_intento: 'intento', alias: 'Luna', aciertos: 7, puntaje: 70 };

test('El reintento envía el mismo identificador a la función que guarda la partida', async () => {
  let llamadas = 0;
  const historial = crearHistorial(config, async (url, opciones) => {
    assert.equal(new URL(url).pathname, '/rest/v1/rpc/reto_pixel_guardar');
    assert.equal(opciones.method, 'POST');
    assert.deepEqual(JSON.parse(opciones.body), {
      intento: 'intento', jugador: 'Luna', aciertos_partida: 7,
    });
    if (++llamadas === 1) throw new Error('Conexión perdida');
    return Response.json({ numero_partida: 1, puntaje: 70 });
  });

  await assert.rejects(historial.guardar(resultado), /Conexión perdida/);
  assert.deepEqual(await historial.guardar(resultado), {
    numero_partida: 1, puntaje: 70,
  });
});

test('Dos intentos del mismo alias se devuelven como partidas distintas', async () => {
  const historial = crearHistorial(config, async (url, opciones) => {
    const { intento, jugador, aciertos_partida } = JSON.parse(opciones.body);
    assert.equal(jugador, 'Luna');
    return Response.json({
      numero_partida: intento === 'intento' ? 1 : 2,
      puntaje: aciertos_partida * 10,
    });
  });
  assert.deepEqual(await historial.guardar(resultado), { numero_partida: 1, puntaje: 70 });
  assert.deepEqual(await historial.guardar({ ...resultado, id_intento: 'nuevo', aciertos: 0 }), {
    numero_partida: 2, puntaje: 0,
  });
});

test('Las dos clasificaciones consultan su origen y traen hasta cinco filas ordenadas', async () => {
  const rutas = [];
  const historial = crearHistorial(config, async url => {
    const consulta = new URL(url);
    rutas.push(consulta.pathname);
    assert.equal(consulta.searchParams.get('order'), 'puntaje.desc,numero_partida.asc');
    assert.equal(consulta.searchParams.get('limit'), '5');
    return Response.json([]);
  });
  assert.deepEqual(await historial.clasificacion(), []);
  assert.deepEqual(await historial.clasificacion({ porAlias: true }), []);
  assert.deepEqual(rutas, ['/rest/v1/reto_pixel_resultados', '/rest/v1/reto_pixel_records_alias']);
});

test('Un fallo al leer se comunica al llamador', async () => {
  const historial = crearHistorial(config, async () => new Response(null, { status: 503 }));
  await assert.rejects(historial.clasificacion(), /Supabase no pudo/);
});

test('Una instalación sin configuración local usa el Supabase del equipo', async () => {
  const historial = crearHistorial({}, async (url, opciones) => {
    assert.equal(new URL(url).hostname, 'weadfkiwmyrhlmmoarqo.supabase.co');
    assert.match(opciones.headers.apikey, /^sb_publishable_/);
    return Response.json([]);
  });
  assert.deepEqual(await historial.clasificacion(), []);
});
