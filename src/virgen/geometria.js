/**
 * Geometría común de los dibujos de la Virgen.
 *
 * Todo se dibuja en un lienzo de 400×600 con la figura centrada en x = 200, así que un contorno
 * simétrico se puede dar por su mitad derecha y reflejar la izquierda.
 */

export const PI = Math.PI;
/** Una vuelta completa, en radianes. */
export const VUELTA = PI * 2;

/** Medidas del lienzo de dibujo. */
export const ANCHO = 400;
export const ALTO = 600;

/** Refleja un trazado SVG de coordenadas absolutas respecto al eje de la figura. */
export const espejo = (d) => d.replace(/(-?\d+\.?\d*)[ ,](-?\d+\.?\d*)/g, (_, x, y) => `${ANCHO - +x} ${y}`);

/**
 * Contorno simétrico a partir de su mitad derecha, de arriba abajo.
 * @param {number} y0 altura del punto de partida, sobre el eje
 * @param {number[][]} curvas tramos de Bézier: [x1, y1, x2, y2, x, y]
 * @returns {string} trazado SVG cerrado
 */
export function simetrico(y0, curvas) {
  let d = `M200 ${y0}`;
  const puntos = [[200, y0]];
  for (const c of curvas) {
    d += `C${c.join(' ')}`;
    puntos.push([c[4], c[5]]);
  }
  for (let i = curvas.length - 1; i >= 0; i--) {
    const c = curvas[i],
      p = puntos[i];
    d += `C${ANCHO - c[2]} ${c[3]} ${ANCHO - c[0]} ${c[1]} ${ANCHO - p[0]} ${p[1]}`;
  }
  return `${d}Z`;
}

/**
 * Generador de números pseudoaleatorios entre 0 y 1.
 * Con la misma semilla da siempre la misma serie, de modo que cada dibujo sale igual en todas partes.
 */
export function crearAzar(semilla) {
  let s = semilla;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Parte del contorno que rodea la cabeza; la comparten el manto y el velo. */
export const CAPUCHA = [
  [230, 36, 242, 58, 241, 88],
  [240, 108, 244, 122, 258, 136],
];

/** Borde inferior del manto, con sus ondas. */
const BAJO = [
  [282, 532, 270, 528, 260, 535],
  [250, 543, 238, 537, 228, 542],
  [218, 546, 210, 541, 200, 544],
];

/** Contorno del manto: con los brazos extendidos se abre más a los lados. */
export const contornoManto = (manosAbiertas) =>
  simetrico(36, [
    ...CAPUCHA,
    ...(manosAbiertas
      ? [
          [274, 152, 286, 196, 294, 244],
          [299, 272, 303, 300, 305, 324],
          [301, 384, 298, 452, 300, 522],
        ]
      : [
          [272, 148, 278, 176, 281, 206],
          [284, 232, 281, 258, 277, 282],
          [277, 342, 282, 442, 292, 522],
        ]),
    ...BAJO,
  ]);

/** Contorno de la abertura del manto, por la que se ve la túnica. */
export const contornoAbertura = (manosAbiertas) =>
  simetrico(136, [
    ...(manosAbiertas
      ? [
          [204, 136, 209, 136, 214, 136],
          [224, 180, 232, 230, 236, 272],
          [242, 352, 250, 452, 256, 535],
        ]
      : [
          [204, 136, 209, 136, 214, 136],
          [222, 160, 232, 190, 240, 214],
          [244, 232, 240, 256, 232, 272],
          [238, 352, 246, 452, 252, 535],
        ]),
    [240, 543, 228, 538, 218, 543],
    [212, 546, 206, 542, 200, 545],
  ]);
