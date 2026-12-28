import { ESTADO } from '../datos/estados.js';

/** Quita tildes y mayúsculas, para que «fatima» encuentre «Fátima». */
const normalizar = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** Orden en que se dan los lugares: por reconocimiento de la Iglesia y, a igualdad, por año. */
export const porReconocimiento = (a, b) => ESTADO[a.estado].orden - ESTADO[b.estado].orden || a.anio - b.anio;

/**
 * Prepara la búsqueda sobre la lista de apariciones.
 * @returns {(consulta: string) => number[]} función que da los índices de los lugares que contienen todas
 *   las palabras de la consulta en el nombre, el lugar, los videntes o el año
 */
export function crearBusqueda(apariciones) {
  const textos = apariciones.map((a) => normalizar(`${a.nombre} ${a.lugar} ${a.videntes} ${a.anio}`));
  return (consulta) => {
    const palabras = normalizar(consulta).split(/\s+/).filter(Boolean);
    if (!palabras.length) return [];
    const indices = [];
    textos.forEach((texto, i) => {
      if (palabras.every((p) => texto.includes(p))) indices.push(i);
    });
    return indices.sort((i, j) => porReconocimiento(apariciones[i], apariciones[j]));
  };
}
