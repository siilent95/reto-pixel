# Reto Pixel

Reto Pixel es una trivia web de videojuegos para Lenguajes de Programación. Está hecha en JavaScript, HTML y CSS. Cada partida sortea diez preguntas de un banco de veinte, con cinco clásicos de PlayStation 1 y cinco juegos actuales. Cada acierto suma 10 puntos.

![Pantalla principal de Reto Pixel, con el campo de alias y el botón Iniciar partida](docs/pantalla-principal.webp)

## Ejecutar el proyecto

Necesitas **Node.js 22 o posterior**, conexión a internet y acceso al repositorio. Desde un clon de la rama `main` integrada o desde la carpeta del ZIP extraído, ejecuta:

```bash
npm start
```

Abre [Reto Pixel](http://127.0.0.1:4173). La aplicación se conecta al Supabase del equipo desde el primer inicio y no requiere instalar dependencias de npm.

## Cómo jugar

1. Escribe un alias de 2 a 20 caracteres y pulsa **Iniciar partida**.
2. Elige una de las cuatro opciones y confirma. La pantalla indica si acertaste antes de avanzar.
3. Al terminar, consulta tus aciertos, errores, puntaje y el estado del guardado.
4. Pulsa **Volver a jugar** para conservar tu alias o **Ir al inicio** para dejar el campo vacío.

El **Top 5 de partidas** muestra los cinco mejores intentos, incluso si varios son del mismo alias. En un empate aparece primero la partida registrada antes. El selector **Ver clasificación** también ofrece **Récords por alias**, que muestra el mejor resultado de cada alias sin distinguir mayúsculas y minúsculas.

## Organización y datos

- `interfaz/` contiene las pantallas, estilos y controles.
- `juego/` reúne la clase `Pregunta`, el banco de preguntas y la clase `Partida`.
- `datos/` conecta con Supabase y contiene los scripts SQL. Cada intento terminado se guarda en `public.reto_pixel_resultados`. La vista `public.reto_pixel_records_alias` consulta los récords a partir de ese historial.
- `tests/` contiene las pruebas de las reglas del juego y el cliente de datos.

Las clases reúnen los datos y el comportamiento de las preguntas y partidas. La interfaz usa programación por eventos para responder a botones y formularios. Un arreglo contiene el banco de preguntas y otro conserva la selección de cada partida.

## Ejecutar las pruebas

Desde la raíz ejecuta `npm test`. Incluye U1, U2 y U3 para aciertos, errores y confirmaciones repetidas. Las pruebas automáticas funcionan sin navegador ni conexión a Supabase.

| Caso | Resultado de verificación |
| --- | --- |
| P1 · Alias inválido | El navegador mostró el aviso y no inició la partida con un alias vacío. La prueba automatizada también cubre los espacios y los límites. |
| P2 · Confirmación | El navegador pidió seleccionar una opción. U3 confirmó que repetir la respuesta mantiene un solo acierto y 10 puntos. |
| P3 · Puntaje y guardado | Una partida de siete aciertos y tres errores produjo 70 puntos. En Supabase, reenviar el mismo identificador devolvió la misma partida, sin duplicarla. |
| P4 · Nueva partida | El puntaje comienza en cero. Una partida con diez errores termina en cero. En Supabase, un mismo alias conservó tres intentos distintos, incluido uno de cero puntos. |
| P5 · Clasificación | El Top 5 de control dio 100, 90, 90, 80 y 50. Entre los dos 90 apareció primero el registrado antes. La vista de récords mostró un solo resultado por alias. |
| P6 · Historial vacío | La consulta inicial devolvió una lista vacía. Después se recuperó la primera partida guardada. |
| P7 · Fallo de datos | Se simuló un fallo de lectura y guardado. La interfaz informó el problema y el reintento usó el mismo identificador. |

## Integrantes y aportes

- **A · Carlos Zuñiga.** Portada, pantallas y recorrido del jugador.
- **B · Jhon Sebastián Tates.** Banco de preguntas, sorteo, puntuación y pruebas de la partida.
- **C · Andrés Camilo Parra.** Historial, clasificación, récords por alias y pruebas de persistencia.

[Repositorio de Reto Pixel](https://github.com/siilent95/reto-pixel)
