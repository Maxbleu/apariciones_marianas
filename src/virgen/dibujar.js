import { ADVOCACIONES } from './catalogo.js';
import { crearPincel } from './pincel.js';
import { pintarBase } from './piezas/base.js';
import { pintarBrazosAbiertos } from './piezas/brazosAbiertos.js';
import { pintarBrazosCerrados } from './piezas/brazosCerrados.js';
import { pintarCabeza } from './piezas/cabeza.js';
import { pintarCinto } from './piezas/cinto.js';
import { pintarFondo } from './piezas/fondo.js';
import { pintarManto, pintarVelo } from './piezas/manto.js';
import { pintarPilar } from './piezas/pilar.js';
import { pintarPrimerPlano } from './piezas/primerPlano.js';
import { pintarTunica } from './piezas/tunica.js';

/**
 * Dibuja una imagen de la Virgen, de atrás adelante.
 * @param {string} id advocación del catálogo
 * @param {number} [escala] píxeles por unidad: el dibujo mide 400×600 unidades
 * @returns {HTMLCanvasElement}
 */
export function dibujarVirgen(id, escala = 3) {
  const adv = ADVOCACIONES[id];
  const pincel = crearPincel(adv, escala);

  if (adv.pilar) {
    pintarPilar(pincel, adv);
  } else {
    pintarFondo(pincel, adv);
    pintarBase(pincel, adv);
    pintarManto(pincel, adv);
    pintarTunica(pincel, adv);
    pintarCinto(pincel, adv);
    if (adv.manosAbiertas) pintarBrazosAbiertos(pincel, adv);
    else pintarBrazosCerrados(pincel, adv);
    pintarPrimerPlano(pincel, adv);
    if (adv.manosAbiertas || adv.veloNegro) pintarVelo(pincel, adv);
    pintarCabeza(pincel, adv);
  }

  return adv.reflejada ? reflejar(pincel.lienzo) : pincel.lienzo;
}

/** Copia del lienzo con la izquierda y la derecha cambiadas. */
function reflejar(lienzo) {
  const copia = document.createElement('canvas');
  copia.width = lienzo.width;
  copia.height = lienzo.height;
  const ctx = copia.getContext('2d');
  ctx.translate(lienzo.width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(lienzo, 0, 0);
  return copia;
}
