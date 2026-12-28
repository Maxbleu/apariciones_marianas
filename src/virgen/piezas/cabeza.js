import { VUELTA } from '../geometria.js';
import { pintarCorona } from './corona.js';

/** La cabeza en su sitio, el cuello de la túnica y el broche. */
export function pintarCabeza(pincel, adv) {
  const { rellenar, perfilar } = pincel;
  dibujarCabeza(pincel, adv, {
    cx: 200,
    cy: 86,
    tamano: 1.28,
    inclinacion: adv.inclinacion ?? -0.04,
    /* con el velo aparte, el ribete de oro va en el velo y no en el tocado */
    ribeteDeOro: !adv.manosAbiertas && !adv.veloNegro,
    corona: adv.corona,
    colorTocado: adv.veloNegro ? ['#34343e', '#1c1c24', '#0a0a10'] : adv.tocado,
    cabello: adv.cabello,
  });
  rellenar(
    'M185 134Q200 151 215 134L215 139Q200 156 185 139Z',
    adv.vestidoEntero ? adv.manto[0] : adv.tunica[0],
  );
  perfilar('M185 135.5Q200 152.5 215 135.5', adv.ribete, 1.6);
  if (adv.broche === 'cruz') brocheConCruz(pincel);
  else if (adv.broche) brocheDeEstrella(pincel, adv);
}

/** Broche ovalado con una cruz negra, el de Guadalupe. */
function brocheConCruz(pincel) {
  const { ctx, perfilar } = pincel;
  ctx.fillStyle = '#f1ca62';
  ctx.strokeStyle = '#8a6418';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.ellipse(200, 150, 5.6, 4.6, 0, 0, VUELTA);
  ctx.fill();
  ctx.stroke();
  perfilar('M200 147L200 153M197.4 149.4L202.6 149.4', '#1a1210', 1.1);
}

/** Broche en forma de estrella. */
function brocheDeEstrella(pincel, adv) {
  const { estrella } = pincel;
  estrella(200, 150, 5.6, '#fff3c8');
  estrella(200, 150, 3.3, adv.ribete);
}

/**
 * Cabeza de la Virgen: tocado, cuello, cabello, rostro y corona.
 * Se dibuja en torno al punto (200, 93.5) y se lleva a (cx, cy).
 * @param {object} opciones
 * @param {number} opciones.tamano
 * @param {number} opciones.inclinacion giro sobre la base del cuello, en radianes
 * @param {boolean} opciones.ribeteDeOro si el tocado lleva el borde de oro
 * @param {string} [opciones.corona] tipo de corona (véase corona.js)
 * @param {string[]} [opciones.colorTocado] tres tonos del tocado; blanco si no se indica
 * @param {string[]} [opciones.cabello] dos tonos del cabello; castaño si no se indica
 */
export function dibujarCabeza(
  pincel,
  adv,
  { cx, cy, tamano, inclinacion, ribeteDeOro, corona, colorTocado, cabello },
) {
  const { ctx, rellenar, degradado, degradadoRadial, recortar, perfilar, esfera, lagrima, piel, rostro } =
    pincel;
  /* se inclina girando sobre la base del cuello */
  const cuello = (42 * tamano) / 1.28;
  ctx.save();
  ctx.translate(cx, cy + cuello);
  ctx.rotate(inclinacion);
  ctx.translate(-cx, -cy - cuello);
  ctx.translate(cx, cy);
  ctx.scale(tamano, tamano);
  ctx.translate(-200, -93.5);
  const tocado =
    'M200 60.5C217 60.5 225.6 75 226 93.5C226.3 107 220.5 121 211.5 132.8L188.5 132.8C179.5 121 173.7 107 174 93.5C174.4 75 183 60.5 200 60.5Z';
  rellenar(
    tocado,
    degradado(
      174,
      0,
      228,
      0,
      colorTocado
        ? [
            [0, colorTocado[0]],
            [0.5, colorTocado[1]],
            [1, colorTocado[2]],
          ]
        : [
            [0, '#ffffff'],
            [0.5, '#fbf6ea'],
            [1, '#d8cfbb'],
          ],
    ),
  );
  recortar(tocado, () => {
    perfilar('M220.5 78C223 96 221 114 213 130', 'rgba(120,104,74,.3)', 2.4);
    perfilar('M179.5 78C177 96 179 114 187 130', 'rgba(120,104,74,.18)', 2.4);
  });
  perfilar(
    'M200 60.5C217 60.5 225.6 75 226 93.5C226.3 107 220.5 121 211.5 132.8M200 60.5C183 60.5 174.4 75 174 93.5C173.7 107 179.5 121 188.5 132.8',
    ribeteDeOro ? adv.ribete : 'rgba(140,124,90,.45)',
    ribeteDeOro ? 1.25 : 0.8,
  );
  /* cuello */
  rellenar(
    'M191.5 106L208.5 106C208.8 116 209.6 126 211 134L189 134C190.4 126 191.2 116 191.5 106Z',
    degradado(
      0,
      106,
      0,
      134,
      adv.piel
        ? [
            [0, piel[2]],
            [1, piel[1]],
          ]
        : [
            [0, '#cf9f78'],
            [0.6, '#e4bf9b'],
            [1, '#ecc9a6'],
          ],
    ),
  );
  /* cabello, con la raya en medio */
  rellenar(
    'M200 69.6C187 69.6 181.2 80 181.6 95C181.8 103 183.6 109 186 113C184.8 100 187 86 200 77.4C213 86 215.2 100 214 113C216.4 109 218.2 103 218.4 95C218.8 80 213 69.6 200 69.6Z',
    degradado(
      0,
      70,
      0,
      113,
      cabello
        ? [
            [0, cabello[0]],
            [1, cabello[1]],
          ]
        : [
            [0, '#5c3b22'],
            [1, '#33200f'],
          ],
    ),
  );
  perfilar(
    'M194 73.4C188.6 78 185.4 86 184.6 96M206 73.4C211.4 78 214.6 86 215.4 96',
    'rgba(140,96,60,.5)',
    0.5,
  );
  perfilar(
    'M190.6 76.6C186.6 82 184.2 92 184.4 104M209.4 76.6C213.4 82 215.8 92 215.6 104',
    'rgba(20,10,4,.35)',
    0.5,
  );
  /* rostro */
  ctx.fillStyle = degradadoRadial(196.5, 90, 2, 25, [
    [0, rostro[0]],
    [0.68, rostro[1]],
    [1, rostro[2]],
  ]);
  ctx.beginPath();
  ctx.moveTo(200, 74.6);
  ctx.bezierCurveTo(209.5, 75.4, 214.6, 84, 214.4, 95);
  ctx.bezierCurveTo(214.2, 104, 208.6, 113.6, 200, 113.8);
  ctx.bezierCurveTo(191.4, 113.6, 185.8, 104, 185.6, 95);
  ctx.bezierCurveTo(185.4, 84, 190.5, 75.4, 200, 74.6);
  ctx.closePath();
  ctx.fill();
  perfilar(
    'M185.9 99C187.4 108 193 113.7 200 113.8C207 113.7 212.6 108 214.1 99',
    'rgba(146,100,70,.55)',
    0.75,
  );
  perfilar('M200 70L200 76.8', 'rgba(20,10,4,.55)', 0.55);
  /* cejas, párpados, nariz y boca */
  perfilar('M189 88.4Q193 86.3 197 88M203 88Q207 86.3 211 88.4', 'rgba(66,40,22,.78)', 0.9);
  perfilar('M189.6 93.1Q193.3 95.7 197.1 93.3M202.9 93.3Q206.7 95.7 210.4 93.1', '#2a170c', 1.15);
  perfilar('M189.4 93.2L188.5 94.2M210.6 93.2L211.5 94.2', '#2a170c', 0.6);
  perfilar('M190.2 91.8Q193.3 90.3 196.6 91.9M203.4 91.9Q206.7 90.3 209.8 91.8', 'rgba(120,78,50,.45)', 0.6);
  perfilar('M200.9 92.6C200.7 97 199.9 100 198.9 101.9Q200.3 103.1 202.1 102.1', 'rgba(146,96,66,.62)', 0.75);
  rellenar('M196.2 106.5Q198.4 105.1 200 105.9Q201.6 105.1 203.8 106.5Q200 107.5 196.2 106.5Z', '#bf6a62');
  rellenar('M196.9 106.8Q200 109.6 203.1 106.8Q200 107.6 196.9 106.8Z', '#d58b82');
  perfilar('M198.6 110.6Q200 111.2 201.4 110.6', 'rgba(146,100,70,.35)', 0.5);
  /* color en las mejillas y luz en la frente */
  for (const qx of [190.4, 209.6])
    esfera(qx, 101, 5.8, [
      [0, 'rgba(228,128,118,.32)'],
      [1, 'rgba(228,128,118,0)'],
    ]);
  esfera(203, 82, 7, [
    [0, 'rgba(255,255,255,.22)'],
    [1, 'rgba(255,255,255,0)'],
  ]);
  if (adv.lagrimas)
    for (const [tx, ty, ts] of [
      [192.4, 98.6, 1],
      [207.8, 99, 1],
      [208.8, 105, 0.8],
    ])
      lagrima(tx, ty, ts);
  if (corona) pintarCorona(pincel, corona);
  ctx.restore();
}
