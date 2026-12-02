import { preguntas } from './preguntas.js';

export function validarAlias(entrada) {
  const alias = entrada.trim();
  const longitud = [...alias].length;
  if (longitud < 2 || longitud > 20) {
    throw new Error('Escribe un alias de 2 a 20 caracteres.');
  }
  return alias;
}

function mezclar(lista, azar) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function sortearPreguntas(azar = Math.random) {
  const clasicas = mezclar(preguntas.filter(({ categoria }) => categoria === 'PS1'), azar);
  const actuales = mezclar(preguntas.filter(({ categoria }) => categoria === 'Actual'), azar);
  return mezclar([...clasicas.slice(0, 5), ...actuales.slice(0, 5)], azar);
}

export class Partida {
  constructor(alias, azar = Math.random) {
    this.alias = validarAlias(alias);
    this.idIntento = crypto.randomUUID();
    this.preguntas = sortearPreguntas(azar);
    this.respuestas = [];
    this.indice = 0;
  }

  get pregunta() { return this.preguntas[this.indice]; }
  get respuesta() { return this.respuestas[this.indice]; }
  get aciertos() { return this.respuestas.filter(({ acierto }) => acierto).length; }
  get puntaje() { return this.aciertos * 10; }
  get terminada() { return this.respuestas.length === this.preguntas.length; }

  responder(opcion) {
    if (this.respuesta) return this.respuesta;
    if (!Number.isInteger(opcion) || opcion < 0 || opcion >= this.pregunta.opciones.length) {
      throw new Error('Selecciona una opción antes de confirmar.');
    }
    const respuesta = { opcion, acierto: this.pregunta.esCorrecta(opcion) };
    this.respuestas.push(respuesta);
    return respuesta;
  }

  avanzar() {
    if (!this.respuesta || this.terminada) return false;
    this.indice += 1;
    return true;
  }

  resultado() {
    if (!this.terminada) throw new Error('Completa las diez rondas para obtener el resultado.');
    return {
      id_intento: this.idIntento,
      alias: this.alias,
      aciertos: this.aciertos,
      puntaje: this.puntaje,
    };
  }
}
