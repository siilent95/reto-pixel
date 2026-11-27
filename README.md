# Reto Pixel

Reto Pixel es una trivia web de videojuegos para la materia Lenguajes de Programación. Cada partida sortea diez preguntas de un banco de veinte, con cinco clásicos de PlayStation 1 y cinco juegos actuales. Cada acierto suma 10 puntos. Supabase conserva el mejor puntaje de cada alias y muestra los cinco primeros puestos de la clasificación.

## Ejecutar el proyecto

Necesitas **Node.js 22 o posterior**, conexión a internet y acceso al repositorio.

```bash
git clone https://github.com/siilent95/reto-pixel.git
cd reto-pixel
npm start
```

Abre [Reto Pixel](http://127.0.0.1:4173) en el navegador. La aplicación viene configurada para conectarse a Supabase, así que puedes jugar, guardar tu resultado y consultar la clasificación desde el primer inicio. El proyecto usa JavaScript, HTML y CSS y funciona sin instalar dependencias de npm.

## Cómo jugar

1. Escribe un alias de 2 a 20 caracteres y pulsa **Iniciar partida**.
2. Elige una de las cuatro opciones y confirma. La pantalla indica si acertaste antes de avanzar.
3. Al terminar, consulta tus aciertos, errores y puntaje. Si tu récord entra en el Top 5, podrás verlo en la clasificación.
4. Pulsa **Volver a jugar** para conservar tu alias o **Ir al inicio** para dejar el campo vacío.

El juego identifica a cada participante por su alias, sin distinguir mayúsculas y minúsculas. Si tu récord es de 90 puntos y consigues 70, se mantienen los 90. Si consigues 100, tu récord se actualiza. En caso de empate, aparece primero quien alcanzó ese puntaje antes.

## Organización del proyecto

| Carpeta | Contenido |
|---|---|
| `interfaz/` | Pantallas, estilos, portada y controles del juego. |
| `juego/` | Banco de preguntas, sorteo, reglas y puntuación. |
| `datos/` | Conexión a Supabase, consulta del Top 5 y scripts SQL. |
| `tests/` | Pruebas automáticas del juego y del cliente de datos. |

Las clases `Pregunta` y `Partida` reúnen los datos y las reglas del juego. La interfaz usa programación por eventos para responder a las acciones del jugador. Un arreglo contiene el banco de preguntas y otro conserva las preguntas sorteadas para cada partida.

## Ejecutar las pruebas

Desde la raíz del proyecto, ejecuta:

```bash
npm test
```

Las pruebas verifican la validación del alias, el sorteo, la puntuación, la confirmación repetida y el manejo de respuestas y errores del servicio de datos. Se ejecutan sin abrir el navegador ni conectarse a Supabase.
