import { ALTURA_FIGURA } from './escena/figura.js';
import { TAN_CAMPO } from './proyeccion.js';

/** Anchura desde la que el título y los mandos van en las esquinas; la misma que en los CSS. */
export const ANCHO_GRANDE = 1200;

/** Lo que ocupan el planeta y la figura por encima del centro del globo, en radios. */
const POR_ENCIMA = ALTURA_FIGURA + 0.96;

/**
 * Coloca el planeta en el hueco que dejan libre los textos y los mandos.
 *
 * @param {object} opciones
 * @param {number} opciones.ancho, opciones.alto tamaño del lienzo en píxeles
 * @param {(zona: string) => DOMRect | null} opciones.medir sitio que ocupa cada zona de la página, o null si
 *   ahora no se ve
 * @returns {{
 *   radio: number,           radio del globo, en píxeles
 *   distanciaGlobo: number,  distancia de la cámara a la que el globo tiene ese radio
 *   distanciaPlano: number,  distancia a la que el planisferio llena su hueco
 *   globoY: number,          altura del centro del globo
 *   fichaY: number | null,   la misma con la ficha abierta, si la ficha tapa la parte de abajo
 *   planoX: number, planoY: number  centro del planisferio
 * }}
 */
export function calcularEncuadre({ ancho, alto, medir }) {
  const cabecera = medir('cabecera'),
    ficha = medir('ficha');
  const estrecha = ancho < ANCHO_GRANDE;
  let radio, globoY, planoX, planoY, anchoPlano;

  /* el globo y la figura, centrados en una franja que empieza en y0 y mide `hueco` */
  const centrar = (y0, hueco, radioMaximo) => {
    radio = Math.min(radioMaximo, hueco / (1 + POR_ENCIMA));
    globoY = y0 + (hueco - (1 + POR_ENCIMA) * radio) / 2 + POR_ENCIMA * radio;
  };

  if (estrecha) {
    /* entre la cabecera y los mandos */
    const arriba = cabecera.bottom + 4,
      hueco = Math.max(medir('pie').top - 6 - arriba, 160);
    centrar(arriba, hueco, ancho * 0.42);
    anchoPlano = Math.min(ancho * 0.94, hueco * 1.9);
    planoX = ancho / 2;
    planoY = arriba + hueco / 2;
  } else {
    /* a toda la altura; las esquinas del texto y de los mandos quedan fuera del círculo */
    const controles = medir('controles'),
      leyenda = medir('leyenda');
    centrar(28, alto - 56, ancho * 0.3);
    const esquinas = [
      [Math.max(medir('lema').right, medir('estado').right), cabecera.bottom],
      [controles.left, controles.top],
      [leyenda.right, leyenda.top],
    ];
    for (const [x, y] of esquinas)
      radio = Math.max(120, Math.min(radio, Math.hypot(x - ancho / 2, y - globoY) - 14));

    /* el planisferio, a la derecha de la leyenda, entre el título y los mandos */
    const arriba = medir('titulo').bottom + 18,
      hueco = Math.max(controles.top - 18 - arriba, 120),
      izquierda = leyenda.right + 24,
      derecha = ancho - 28;
    anchoPlano = Math.min(derecha - izquierda, hueco * 2);
    planoX = (izquierda + derecha) / 2;
    planoY = arriba + hueco / 2;
  }

  return {
    radio,
    distanciaGlobo: 1 / Math.sin(Math.atan((radio * TAN_CAMPO) / (alto / 2))),
    distanciaPlano: (Math.PI * alto) / (anchoPlano * TAN_CAMPO),
    globoY,
    fichaY: estrecha && ficha ? Math.min(globoY, ficha.top - Math.min(radio * 0.6, 110)) : null,
    planoX,
    planoY,
  };
}
