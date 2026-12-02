import assert from 'node:assert/strict';
import test from 'node:test';
import { Partida, validarAlias } from '../juego/partida.js';

test('U1. Un acierto suma 10 puntos', () => {
  const partida = new Partida('Luna');
  partida.responder(partida.pregunta.correcta);
  assert.equal(partida.aciertos, 1);
  assert.equal(partida.puntaje, 10);
});

test('U2. Un error suma 0 puntos', () => {
  const partida = new Partida('Luna');
  partida.responder((partida.pregunta.correcta + 1) % 4);
  assert.equal(partida.aciertos, 0);
  assert.equal(partida.puntaje, 0);
});

test('U3. Confirmar dos veces mantiene un solo acierto', () => {
  const partida = new Partida('Luna');
  partida.responder(partida.pregunta.correcta);
  partida.responder(partida.pregunta.correcta);
  assert.equal(partida.aciertos, 1);
  assert.equal(partida.puntaje, 10);
});

test('Cada partida sortea cinco preguntas distintas de cada generación y conserva el orden', () => {
  const partida = new Partida('Luna', () => 0.4);
  const ids = partida.preguntas.map(({ id }) => id);
  assert.equal(new Set(ids).size, 10);
  assert.equal(partida.preguntas.filter(({ categoria }) => categoria === 'PS1').length, 5);
  assert.equal(partida.preguntas.filter(({ categoria }) => categoria === 'Actual').length, 5);
  assert.equal(partida.avanzar(), false);
  partida.responder(partida.pregunta.correcta);
  partida.avanzar();
  assert.equal(partida.pregunta.id, ids[1]);
  assert.deepEqual(partida.preguntas.map(({ id }) => id), ids);
});

test('Una partida incompleta no da resultado y siete aciertos dan 70 puntos', () => {
  const partida = new Partida(' Luna ');
  assert.throws(() => partida.resultado());
  assert.throws(() => partida.responder(undefined));
  for (let ronda = 0; ronda < 10; ronda++) {
    const correcta = partida.pregunta.correcta;
    partida.responder(ronda < 7 ? correcta : (correcta + 1) % 4);
    partida.avanzar();
  }
  assert.deepEqual(partida.resultado(), {
    id_intento: partida.idIntento, alias: 'Luna', aciertos: 7, puntaje: 70,
  });
});

test('El alias admite entre 2 y 20 caracteres después de quitar espacios', () => {
  assert.throws(() => validarAlias('  '));
  assert.throws(() => validarAlias('a'));
  assert.equal(validarAlias(' AB '), 'AB');
  assert.equal(validarAlias('a'.repeat(20)).length, 20);
  assert.throws(() => validarAlias('a'.repeat(21)));
});
