export class Pregunta {
  constructor(id, categoria, enunciado, opciones, correcta) {
    Object.assign(this, { id, categoria, enunciado, opciones, correcta });
  }

  esCorrecta(opcion) {
    return opcion === this.correcta;
  }
}

export const preguntas = [
  new Pregunta(1, 'PS1', 'En el primer Crash Bandicoot, ¿qué fruta recoge Crash?', ['Manzana dorada', 'Fruta Wumpa', 'Baya Frambu', 'Fruta Paopu'], 1),
  new Pregunta(2, 'Actual', 'En Mario Kart World, ¿qué lanzas a un rival para hacer que su kart pierda velocidad?', ['Una flor de fuego', 'Una moneda', 'Un champiñón turbo', 'Un caparazón rojo'], 3),
  new Pregunta(3, 'PS1', 'En Metal Gear Solid de PS1, ¿a quién controlas al infiltrarte en Shadow Moses?', ['Solid Snake', 'Raiden', 'Revolver Ocelot', 'Liquid Snake'], 0),
  new Pregunta(4, 'Actual', 'En el modo Battle Royale de Fortnite, ¿qué necesitas para ganar en solitario?', ['Construir la torre más alta', 'Ser la última persona en pie', 'Reunir más madera que los demás', 'Abrir todos los cofres'], 1),
  new Pregunta(5, 'PS1', '¿Qué juego de PS1 requería un mando DualShock para usar sus dos palancas analógicas?', ['Gran Turismo', 'Ape Escape', 'Final Fantasy VII', 'Crash Bandicoot'], 1),
  new Pregunta(6, 'Actual', 'En Super Mario Bros. Wonder, ¿qué animal puede llegar a ser Mario gracias a uno de los potenciadores?', ['Rinoceronte', 'Hipopótamo', 'Elefante', 'Tapir'], 2),
  new Pregunta(7, 'PS1', '¿Qué juego de PS1 reúne a Cloud, Tifa, Aerith y Barret en la misma aventura?', ['Final Fantasy VII', 'Chrono Cross', 'The Legend of Dragoon', 'Final Fantasy IX'], 0),
  new Pregunta(8, 'Actual', 'En Minecraft, ¿qué criatura verde se acerca en silencio y explota?', ['Creeper', 'Enderman', 'Esqueleto', 'Aldeano'], 0),
  new Pregunta(9, 'PS1', '¿Qué juego de carreras de PS1 utilizaba el lema The Real Driving Simulator?', ['Ridge Racer', 'Gran Turismo', 'Wipeout', 'Driver'], 1),
  new Pregunta(10, 'Actual', 'En Valorant, ¿qué objeto intenta plantar el equipo atacante?', ['El escudo', 'La torreta', 'La Spike', 'El orbe'], 2),
  new Pregunta(11, 'PS1', '¿Quién es el villano principal del primer Spyro the Dragon?', ['Ripto', 'Gnasty Gnorc', 'Crush', 'La Hechicera'], 1),
  new Pregunta(12, 'Actual', 'En Donkey Kong Bananza, ¿qué fruta busca recuperar Donkey Kong?', ['Fresas', 'Uvas', 'Manzanas', 'Bananas'], 3),
  new Pregunta(13, 'PS1', 'En el Tomb Raider original, ¿qué artefacto busca Lara Croft en tres fragmentos?', ['Scion', 'Daga de Xian', 'Amuleto de Horus', 'Iris'], 0),
  new Pregunta(14, 'Actual', '¿Qué deporte se juega con carros en Rocket League?', ['Fútbol', 'Béisbol', 'Voleibol', 'Tenis'], 0),
  new Pregunta(15, 'PS1', 'En MediEvil, ¿qué caballero esquelético regresa para salvar Gallowmere?', ['Arthur', 'Sir Daniel Fortesque', 'Alucard', 'Sir Galahad'], 1),
  new Pregunta(16, 'Actual', 'En el modo clásico de Among Us, ¿quién intenta sabotear a la tripulación y eliminarla?', ['El ingeniero', 'El científico', 'El impostor', 'El ángel guardián'], 2),
  new Pregunta(17, 'PS1', '¿Quién enseña a PaRappa a seguir el ritmo en el dojo de la primera ronda?', ['Chop Chop Master Onion', 'Instructor Mooselini', 'Prince Fleaswallow', 'Cheap Cheap'], 0),
  new Pregunta(18, 'Actual', '¿Cuál de estos personajes es uno de los tres protagonistas jugables de GTA V?', ['CJ', 'Franklin', 'Niko Bellic', 'Tommy Vercetti'], 1),
  new Pregunta(19, 'PS1', 'En Oddworld: Abe’s Oddysee, ¿a qué pueblo pertenece Abe?', ['Glukkons', 'Mudokons', 'Sligs', 'Scrabs'], 1),
  new Pregunta(20, 'Actual', '¿Qué deporte se juega en la serie EA Sports FC?', ['Baloncesto', 'Hockey sobre hielo', 'Fútbol americano', 'Fútbol'], 3),
];
