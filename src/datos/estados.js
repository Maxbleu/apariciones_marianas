/**
 * Estados ante la Iglesia, de mayor a menor reconocimiento. Ese orden es también el de la leyenda, el de
 * los resultados de la búsqueda y el que decide qué rótulos se pintan primero cuando no caben todos.
 *
 * - `id`: el valor del campo `estado` en apariciones.json
 * - `nombre`, `explicacion`: textos de la leyenda, la ficha y la ventana de información
 * - `color`: color de la luz
 * - `tamano`: tamaño de la luz respecto al normal
 */
export const ESTADOS = [
  {
    id: 'aprobada',
    nombre: 'Aprobada',
    color: '#ffffff',
    explicacion: 'La autoridad de la Iglesia reconoció la aparición.',
    tamano: 1.4,
  },
  {
    id: 'nihil-obstat',
    nombre: 'Nihil obstat',
    color: '#8ff0d0',
    explicacion: 'La Santa Sede permite el culto público sin pronunciarse sobre la sobrenaturalidad.',
    tamano: 1.18,
  },
  {
    id: 'culto-autorizado',
    nombre: 'Culto autorizado',
    color: '#7fd0ff',
    explicacion: 'El lugar o la devoción tienen permiso de la Iglesia, sin juicio sobre la aparición.',
    tamano: 1,
  },
  {
    id: 'tradicion',
    nombre: 'Tradición con culto',
    color: '#ffb3c7',
    explicacion: 'Relato antiguo con advocación o santuario propios, sin decreto de sobrenaturalidad.',
    tamano: 1,
  },
  {
    id: 'vision-de-santo',
    nombre: 'Visión de un santo',
    color: '#c9b6ff',
    explicacion: 'Recogida en la vida o los escritos de un santo, sin aprobación individual.',
    tamano: 1,
  },
  {
    id: 'sin-pronunciamiento',
    nombre: 'Sin pronunciamiento',
    color: '#9aa3b5',
    explicacion: 'La Iglesia no ha emitido juicio.',
    tamano: 0.82,
  },
  {
    id: 'no-aprobada',
    nombre: 'No aprobada',
    color: '#ff5a5f',
    explicacion: 'La Iglesia no la ha reconocido o ha dado un juicio negativo.',
    tamano: 0.88,
  },
];

/** Cada estado por su identificador, con su puesto en el orden de reconocimiento. */
export const ESTADO = Object.fromEntries(ESTADOS.map((e, orden) => [e.id, { ...e, orden }]));
