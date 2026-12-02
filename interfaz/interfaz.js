import { Partida } from '../juego/partida.js';
import { crearHistorial } from '../datos/historial.js';

const porId = id => document.getElementById(id);
const historial = fetch('/config.json')
  .then(respuesta => respuesta.json())
  .then(crearHistorial)
  .catch(() => crearHistorial({}));

let partida;
let registro;
let guardando = false;
let consultaRanking = 0;

function mostrar(pantalla) {
  for (const id of ['inicio', 'juego', 'cierre']) {
    porId(id).hidden = id !== pantalla;
  }
  const boton = porId('ver-ranking');
  boton.hidden = pantalla === 'juego' || (pantalla === 'cierre' && Boolean(partida));
  boton.textContent = pantalla === 'cierre' ? 'Volver al inicio' : 'Clasificación';
}

function abrirInicio() {
  partida = undefined;
  registro = undefined;
  mostrar('inicio');
  porId('alias').focus();
}

function dibujarProgreso() {
  porId('puntos').textContent = partida.puntaje;
  const segmentos = partida.preguntas.map((_, indice) => {
    const elemento = document.createElement('span');
    elemento.className = 'segmento';
    if (indice === partida.indice) elemento.classList.add('activo');
    const respuesta = partida.respuestas[indice];
    if (respuesta) {
      elemento.classList.add(respuesta.acierto ? 'acierto' : 'error');
      elemento.textContent = respuesta.acierto ? '✓' : '✕';
      elemento.setAttribute('aria-label', `Ronda ${indice + 1}, ${respuesta.acierto ? 'acierto' : 'error'}`);
    } else {
      elemento.setAttribute('aria-hidden', 'true');
    }
    return elemento;
  });
  porId('progreso').replaceChildren(...segmentos);
}

function dibujarRonda() {
  const { pregunta, indice } = partida;
  porId('ronda').textContent = `Pregunta ${indice + 1} de ${partida.preguntas.length}`;
  porId('categoria').textContent = pregunta.categoria === 'PS1' ? 'Clásicos de PS1' : 'Videojuegos actuales';
  porId('enunciado').textContent = pregunta.enunciado;
  const opciones = pregunta.opciones.map((texto, posicion) => {
    const etiqueta = document.createElement('label');
    etiqueta.className = 'opcion';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'opcion';
    input.value = posicion;
    const letra = document.createElement('span');
    letra.className = 'letra';
    letra.setAttribute('aria-hidden', 'true');
    letra.textContent = 'ABCD'[posicion];
    etiqueta.append(input, letra, document.createTextNode(texto));
    return etiqueta;
  });
  porId('opciones').replaceChildren(...opciones);
  porId('opciones').disabled = false;
  porId('comentario').textContent = '';
  porId('confirmar').hidden = false;
  porId('siguiente').hidden = true;
  dibujarProgreso();
  porId('enunciado').focus();
}

function limpiarErrorAlias() {
  porId('error-alias').textContent = '';
  porId('alias').removeAttribute('aria-invalid');
}

porId('alias').addEventListener('input', limpiarErrorAlias);

porId('form-inicio').addEventListener('submit', evento => {
  evento.preventDefault();
  try {
    partida = new Partida(porId('alias').value);
  } catch (error) {
    porId('error-alias').textContent = error.message;
    porId('alias').setAttribute('aria-invalid', 'true');
    porId('alias').focus();
    return;
  }
  limpiarErrorAlias();
  mostrar('juego');
  dibujarRonda();
});

porId('opciones').addEventListener('change', () => {
  if (partida.respuesta) return;
  const comentario = porId('comentario');
  comentario.className = 'mensaje';
  comentario.textContent = '';
});

porId('form-respuesta').addEventListener('submit', evento => {
  evento.preventDefault();
  if (partida.respuesta) return;
  const elegida = new FormData(evento.currentTarget).get('opcion');
  const comentario = porId('comentario');
  if (elegida === null) {
    comentario.className = 'mensaje error';
    comentario.textContent = 'Selecciona una opción antes de confirmar.';
    porId('opciones').querySelector('input').focus();
    return;
  }
  const { opcion, acierto } = partida.responder(Number(elegida));
  const correcta = partida.pregunta.correcta;
  porId('opciones').children[correcta].classList.add('correcta');
  if (!acierto) porId('opciones').children[opcion].classList.add('incorrecta');
  porId('opciones').disabled = true;
  comentario.className = acierto ? 'mensaje acierto' : 'mensaje error';
  comentario.textContent = acierto ? '✓ Correcta · +10 puntos' : `✕ Incorrecta. Respuesta: ${partida.pregunta.opciones[correcta]}.`;
  porId('confirmar').hidden = true;
  const siguiente = porId('siguiente');
  siguiente.textContent = partida.terminada ? 'Ver resultado' : 'Siguiente pregunta';
  siguiente.hidden = false;
  dibujarProgreso();
  siguiente.focus();
  if (partida.terminada) guardar();
});

porId('siguiente').addEventListener('click', () => {
  if (partida.terminada) {
    porId('cierre').classList.remove('solo-ranking');
    porId('titulo-resultado').parentElement.hidden = false;
    porId('puntaje-final').textContent = partida.puntaje;
    const errores = partida.respuestas.length - partida.aciertos;
    const aciertos = partida.aciertos === 1 ? '1 acierto' : `${partida.aciertos} aciertos`;
    const fallos = errores === 1 ? '1 error' : `${errores} errores`;
    porId('resumen').textContent = `${partida.alias} · ${aciertos} · ${fallos}`;
    mostrar('cierre');
    porId('titulo-resultado').focus();
    porId('lista-ranking').replaceChildren();
    porId('estado-ranking').textContent = '';
    if (!guardando) cargarRanking();
  } else if (partida.avanzar()) {
    dibujarRonda();
  }
});

async function guardar() {
  if (guardando) return;
  guardando = true;
  porId('volver').disabled = true;
  porId('inicio-sin-alias').disabled = true;
  porId('reintentar').hidden = true;
  porId('estado-guardado').textContent = 'Guardando partida…';
  try {
    registro = await (await historial).guardar(partida.resultado());
    porId('estado-guardado').textContent = 'Partida guardada.';
  } catch (error) {
    porId('estado-guardado').textContent = `No se pudo guardar la partida. ${error.message}`;
    porId('reintentar').hidden = false;
  } finally {
    guardando = false;
    porId('volver').disabled = false;
    porId('inicio-sin-alias').disabled = false;
  }
  if (!porId('cierre').hidden) cargarRanking();
}

async function cargarRanking() {
  const consulta = ++consultaRanking;
  const porAlias = porId('tipo-ranking').value === 'alias';
  const estado = porId('estado-ranking');
  const lista = porId('lista-ranking');
  estado.textContent = 'Cargando clasificación…';
  lista.setAttribute('aria-busy', 'true');
  lista.replaceChildren();
  try {
    const filas = await (await historial).clasificacion({ porAlias });
    if (consulta !== consultaRanking) return;
    estado.textContent = filas.length ? '' : 'Todavía no hay partidas guardadas.';
    for (const [indice, fila] of filas.entries()) {
      const elemento = document.createElement('li');
      const posicion = document.createElement('span');
      const alias = document.createElement('span');
      const puntaje = document.createElement('strong');
      posicion.textContent = indice + 1;
      alias.textContent = fila.alias;
      puntaje.textContent = `${fila.puntaje} pts`;
      if (fila.numero_partida === registro?.numero_partida) elemento.className = 'propia';
      elemento.append(posicion, alias, puntaje);
      lista.append(elemento);
    }
  } catch (error) {
    if (consulta === consultaRanking) estado.textContent = `No se pudo cargar la clasificación. ${error.message}`;
  } finally {
    if (consulta === consultaRanking) lista.removeAttribute('aria-busy');
  }
}

porId('ver-ranking').addEventListener('click', () => {
  if (!porId('cierre').hidden) {
    abrirInicio();
    return;
  }
  porId('titulo-resultado').parentElement.hidden = true;
  porId('cierre').classList.add('solo-ranking');
  mostrar('cierre');
  porId('titulo-ranking').tabIndex = -1;
  porId('titulo-ranking').focus();
  cargarRanking();
});

porId('reintentar').addEventListener('click', guardar);
porId('actualizar').addEventListener('click', cargarRanking);
porId('tipo-ranking').addEventListener('change', cargarRanking);
porId('volver').addEventListener('click', () => {
  porId('alias').value = partida.alias;
  abrirInicio();
});

porId('inicio-sin-alias').addEventListener('click', () => {
  porId('alias').value = '';
  abrirInicio();
});
