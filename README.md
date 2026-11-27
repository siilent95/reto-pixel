# Reto Pixel

Trivia web de videojuegos para Lenguajes de Programación. Cada partida sortea
cinco preguntas de PS1 y cinco actuales de un banco de veinte. Se registran diez
respuestas y cada acierto suma diez puntos. Supabase conserva el mejor puntaje por alias y muestra los cinco mejores.

## Iniciar y probar

1. Instala Node.js 22 o posterior y abre la carpeta que contiene `package.json`.
2. Ejecuta `npm start` y abre <http://127.0.0.1:4173>. Si el puerto está ocupado,
   define `PORT` con otro número y abre la dirección que muestra el servidor.
3. Ejecuta `npm test` para probar juego y persistencia simulada. El proyecto no
   requiere instalar paquetes de npm.

Con una copia sin configurar puedes jugar las diez rondas y ver tu puntaje.
Al intentar guardar o consultar el ranking, la interfaz avisa que falta
configurar Supabase.

## Configurar Supabase

1. En un proyecto de Supabase del equipo, abre **SQL Editor** y ejecuta una vez el
   contenido de `datos/supabase/esquema.sql`. La tabla queda en
   `public.reto_pixel_resultados`. Ejecuta después `datos/supabase/mejor-puntaje.sql`.
   Si la tabla ya existe, aplica solo la migración del mejor puntaje. Para P5–P7,
   usa un proyecto de prueba.
2. Copia `.env.example` a `.env`. Escribe la URL de tu proyecto y su clave
   publicable (prefijo `sb_publishable_`). Reinicia `npm start`.
3. Completa una partida. Comprueba el registro en **Table Editor** y abre la
   clasificación desde otro navegador con la misma configuración.

La clave publicable se entrega al navegador de forma intencional. Las
políticas permiten consultar resultados y la función de guardado compara el
puntaje nuevo con el récord del alias. El juego
calcula los aciertos en el navegador, por lo que el ranking sirve como
clasificación de clase entre participantes de confianza. Las claves
administrativas deben quedar fuera del proyecto.

## Estructura y paradigmas

- **A — Interfaz.** `interfaz/` contiene la portada, el formulario, la ronda,
  las respuestas confirmadas y el marcador. Los eventos de clic y teclado
  actualizan la pantalla según el estado de la partida.
- **B — Juego.** `juego/` y `tests/partida.test.js`. Las clases `Pregunta`
  y `Partida` reúnen datos y comportamiento. Un arreglo contiene el banco
  de preguntas y otro conserva la selección de cada partida.
- **C — Datos.** `datos/`, `tests/historial.test.js` y `.env.example`.
  La interfaz llama al módulo de historial al terminar. La tabla genera el
  puntaje a partir de los aciertos y ordena empates por consecutivo ascendente.
  Los alias se comparan sin distinguir mayúsculas. Un puntaje mayor reemplaza
  el récord anterior y uno igual o menor lo conserva.
- Los archivos de arranque y este README se coordinan entre los tres.

## Verificación

| Caso | Resultado esperado | Estado de la revisión |
| --- | --- | --- |
| P1 | Alias vacío o solo espacios pide corrección. | Comprobado en Chrome y con pruebas automáticas. |
| P2 | Sin selección se pide elegir. Repetir la confirmación mantiene 10 puntos. | Comprobado en Chrome y en U3. |
| P3 | Siete aciertos, tres errores, 70 puntos y una fila guardada. | 70 puntos comprobados en Chrome con respuesta simulada. La API real confirmó un solo registro por intento en las seis partidas de control. |
| P4 | Una nueva partida arranca en cero y un resultado inferior conserva el récord. | Dos partidas en Comet con 30 y 50 puntos conservaron el récord de 80. Volver a jugar conservó el alias e Ir al inicio lo vació. |
| P5 | Tras reiniciar, 50, 90, 90, 20, 80 y 100 dan 100, 90, 90, 80 y 50. El primer 90 va antes. | Comprobado en Supabase y en Comet. Top 5: 100, 90, 90, 80 y 50. El primer 90 apareció antes. |
| P6 | Historial vacío y primera partida guardada. | La API real devolvió una lista vacía antes de guardar la primera partida QA. |
| P7 | Fallos de lectura o guardado se informan. El reintento no duplica. | Fallo cubierto con respuestas simuladas. Cada reintento real devolvió el mismo registro. La prueba SQL también confirmó que 70 e igual puntaje conservan el récord de 90 y 100 lo reemplaza. |

`npm test` cubre U1, U2 y U3, además del sorteo, la validación y el cliente de
datos. Antes de entregar, registren la mejora observada al pedir a un compañero
que juegue con teclado y en una ventana estrecha.

## Integrantes y entrega

La base del proyecto recibió asistencia de Codex. Cada integrante registra
su trabajo y su revisión con su propia cuenta.

- A · Interfaz — Carlos Zuñiga, responsable de interfaz y revisión del flujo.
- B · Juego — nombre y aportes por confirmar.
- C · Datos — nombre y aportes por confirmar.

Repositorio privado del equipo: <https://github.com/siilent95/reto-pixel>.
El docente necesita acceso al repositorio para revisar el historial.
Preparen el ZIP de entrega desde la copia integrada, con código, recursos,
esquema y pruebas. Para la demostración, muestren un alias inválido, una
partida, el historial recuperado y la ejecución de `npm test`.
