import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

try {
  process.loadEnvFile();
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const archivos = new Map([
  ['/', 'interfaz/index.html'],
  ['/interfaz/estilos.css', 'interfaz/estilos.css'],
  ['/interfaz/interfaz.js', 'interfaz/interfaz.js'],
  ['/interfaz/assets/portada.webp', 'interfaz/assets/portada.webp'],
  ['/juego/preguntas.js', 'juego/preguntas.js'],
  ['/juego/partida.js', 'juego/partida.js'],
  ['/datos/historial.js', 'datos/historial.js'],
]);
const tipos = {
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  webp: 'image/webp',
};

const puerto = Number(process.env.PORT || 4173);
createServer(async (solicitud, respuesta) => {
  const ruta = solicitud.url.split('?')[0];
  if (ruta === '/config.json') {
    const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } = process.env;
    const clave = SUPABASE_PUBLISHABLE_KEY?.startsWith('sb_publishable_')
      ? SUPABASE_PUBLISHABLE_KEY : '';
    respuesta.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    respuesta.end(JSON.stringify({ url: SUPABASE_URL, clave }));
    return;
  }
  const archivo = archivos.get(ruta);
  if (!archivo) {
    respuesta.writeHead(404).end();
    return;
  }
  try {
    const contenido = await readFile(new URL(archivo, import.meta.url));
    respuesta.writeHead(200, { 'Content-Type': tipos[archivo.split('.').at(-1)] }).end(contenido);
  } catch {
    respuesta.writeHead(404).end();
  }
}).listen(puerto, '127.0.0.1', () => {
  console.log(`Reto Pixel disponible en http://127.0.0.1:${puerto}`);
});
