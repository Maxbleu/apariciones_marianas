import { VUELTA, simetrico } from '../geometria.js';
import { dibujarCabeza } from './cabeza.js';
import { dibujarNino } from './nino.js';

/** Altura del centro de la cabeza y del aro que la rodea. */
const CENTRO = 150;

/**
 * La Virgen del Pilar. No sigue el orden de las demás: es la imagen pequeña de Zaragoza,
 * sobre su columna cubierta por el manto y dentro de un gran resplandor.
 */
export function pintarPilar(pincel, adv) {
  resplandor(pincel);
  mantoDeLaColumna(pincel);
  imagen(pincel, adv);
}

/** Resplandor, rayos y aro de oro con piedras alrededor de la imagen. */
function resplandor(pincel) {
  const { esfera, ctx, degradado } = pincel;
  esfera(200, CENTRO, 170, [
    [0, 'rgba(255,242,196,.96)'],
    [0.5, 'rgba(255,216,124,.6)'],
    [1, 'rgba(255,190,80,0)'],
  ]);
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * VUELTA,
      r0 = 85,
      r1 = i % 2 ? 112 : 138,
      w = i % 2 ? 0.036 : 0.05,
      ca = Math.cos(a),
      sa = Math.sin(a);
    ctx.fillStyle = degradado(200 + ca * r0, CENTRO + sa * r0, 200 + ca * r1, CENTRO + sa * r1, [
      [0, '#fff2bc'],
      [0.55, '#f1c860'],
      [1, 'rgba(226,170,60,0)'],
    ]);
    ctx.beginPath();
    ctx.moveTo(200 + Math.cos(a - w) * r0, CENTRO + Math.sin(a - w) * r0);
    ctx.lineTo(200 + ca * r1, CENTRO + sa * r1);
    ctx.lineTo(200 + Math.cos(a + w) * r0, CENTRO + Math.sin(a + w) * r0);
    ctx.closePath();
    ctx.fill();
  }
  esfera(200, CENTRO, 78, [
    [0, 'rgba(255,250,224,.95)'],
    [1, 'rgba(255,228,156,.7)'],
  ]);
  ctx.strokeStyle = degradado(0, CENTRO - 87, 0, CENTRO + 87, [
    [0, '#fff2c0'],
    [1, '#c4953a'],
  ]);
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(200, CENTRO, 82, 0, VUELTA);
  ctx.stroke();
  ctx.strokeStyle = '#8a6418';
  ctx.lineWidth = 0.7;
  for (const r of [86.6, 77.4]) {
    ctx.beginPath();
    ctx.arc(200, CENTRO, r, 0, VUELTA);
    ctx.stroke();
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * VUELTA + 0.13;
    ctx.fillStyle = i % 2 ? '#e04848' : '#4a78e0';
    ctx.beginPath();
    ctx.arc(200 + Math.cos(a) * 82, CENTRO + Math.sin(a) * 82, 1.5, 0, VUELTA);
    ctx.fill();
  }
}

/** Manto blanco que cubre la columna, con su cruz y el capitel dorado. */
function mantoDeLaColumna(pincel) {
  const { rellenar, degradado, recortar, ctx, pliegueTunica, perfilar, estrella } = pincel;
  const manto = 'M152 392Q200 384 248 392L290 546Q200 566 110 546Z';
  rellenar(
    manto,
    degradado(0, 388, 0, 560, [
      [0, '#fffdf4'],
      [1, '#e6d9bb'],
    ]),
  );
  recortar(manto, () => {
    ctx.fillStyle = degradado(110, 0, 290, 0, [
      [0, 'rgba(255,255,255,.4)'],
      [0.4, 'rgba(255,255,255,0)'],
      [1, 'rgba(120,96,50,.36)'],
    ]);
    ctx.fillRect(100, 380, 200, 190);
    ctx.strokeStyle = 'rgba(196,146,52,.75)';
    ctx.lineWidth = 1;
    for (let r = 0; r < 5; r++)
      for (let k = -4; k <= 4; k++) {
        const yy = 418 + r * 27,
          xx = 200 + k * (17 + r * 3.4) + (r % 2 ? 8 + r * 1.6 : 0);
        if (Math.abs(xx - 200) < 26 && yy > 428 && yy < 516) continue;
        ctx.beginPath();
        ctx.moveTo(xx, yy - 6);
        ctx.quadraticCurveTo(xx + 6, yy, xx, yy + 6);
        ctx.quadraticCurveTo(xx - 6, yy, xx, yy - 6);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(xx, yy, 1, 0, VUELTA);
        ctx.stroke();
      }
    for (const d of ['M176 392L140 552', 'M224 392L260 552', 'M200 392L200 430', 'M200 520L200 560'])
      pliegueTunica(d, 5, 0.22);
    ctx.strokeStyle = '#d9ae4a';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(110, 543);
    ctx.quadraticCurveTo(200, 563, 290, 543);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(140,100,24,.8)';
    ctx.lineWidth = 0.8;
    for (let k = 0; k <= 44; k++) {
      const t = k / 44,
        xx = 112 + 176 * t,
        yy = 546 + 17 * (1 - Math.pow(2 * t - 1, 2)) * 0.6;
      ctx.beginPath();
      ctx.moveTo(xx, yy);
      ctx.lineTo(xx + (t - 0.5) * 3, yy + 9);
      ctx.stroke();
    }
    ctx.strokeStyle = '#d9ae4a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(150, 395);
    ctx.quadraticCurveTo(200, 387, 250, 395);
    ctx.stroke();
  });
  perfilar(manto, '#b98f3c', 1.2);
  /* emblema: cruz de oro con piedra roja */
  for (const [color, grosor] of [
    ['#8a6418', 11],
    ['#f0c860', 9],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(200, 438);
    ctx.lineTo(200, 510);
    ctx.moveTo(176, 462);
    ctx.lineTo(224, 462);
    ctx.stroke();
    ctx.lineCap = 'round';
  }
  for (const [ax, ay] of [
    [200, 436],
    [200, 512],
    [174, 462],
    [226, 462],
  ])
    estrella(ax, ay, 7, '#f6d67a');
  ctx.fillStyle = '#c22a2a';
  ctx.strokeStyle = '#6a0f0f';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.arc(200, 462, 4, 0, VUELTA);
  ctx.fill();
  ctx.stroke();
  /* capitel dorado de la columna */
  rellenar(
    'M168 380L232 380L238 394Q200 388 162 394Z',
    degradado(0, 380, 0, 394, [
      [0, '#fff0b8'],
      [1, '#b98a30'],
    ]),
  );
  perfilar('M168 380L232 380L238 394Q200 388 162 394Z', '#8a6418', 0.7);
}

/** La imagen: manto azul, túnica dorada, el Niño y la corona. */
function imagen(pincel, adv) {
  const { ctx, rellenar, degradado, recortar, aAmbosLados, perfilar, pliegue, pliegueTunica, mano } = pincel;
  const manto = simetrico(112, [
    [224, 112, 233, 130, 232, 150],
    [231, 166, 236, 178, 250, 190],
    [264, 202, 268, 236, 263, 266],
    [258, 304, 254, 342, 251, 372],
    [234, 380, 216, 381, 200, 381],
  ]);
  const abertura = simetrico(192, [
    [204, 192, 208, 192, 212, 192],
    [222, 222, 226, 262, 228, 292],
    [231, 322, 234, 352, 236, 374],
    [222, 381, 210, 382, 200, 382],
  ]);
  rellenar(
    manto,
    degradado(0, 112, 0, 381, [
      [0, adv.manto[0]],
      [0.4, adv.manto[1]],
      [1, adv.manto[2]],
    ]),
  );
  recortar(manto, () => {
    ctx.fillStyle = degradado(136, 0, 264, 0, [
      [0, 'rgba(255,255,255,.26)'],
      [0.32, 'rgba(255,255,255,.04)'],
      [0.62, 'rgba(0,0,30,0)'],
      [1, adv.sombra],
    ]);
    ctx.fillRect(120, 100, 160, 290);
    aAmbosLados('M250 200C258 250 256 310 248 372', (d) => pliegue(d, 7));
    aAmbosLados('M240 286C240 320 242 350 244 378', (d) => pliegue(d, 5, 0.4));
    pliegue('M158 200C150 236 148 258 152 286', 5, 0.4);
    perfilar(manto, `${adv.pliegue}.3)`, 9);
    perfilar(manto, adv.ribete, 6.5);
    ctx.setLineDash([0.1, 5.5]);
    perfilar(manto, 'rgba(255,248,214,.9)', 1.3);
    ctx.setLineDash([]);
  });
  rellenar(
    abertura,
    degradado(0, 192, 0, 382, [
      [0, adv.tunica[0]],
      [1, adv.tunica[1]],
    ]),
  );
  recortar(abertura, () => {
    ctx.fillStyle = degradado(164, 0, 236, 0, [
      [0, 'rgba(255,255,255,.4)'],
      [0.42, 'rgba(255,255,255,0)'],
      [1, `${adv.pliegueTunica}.36)`],
    ]);
    ctx.fillRect(150, 190, 100, 200);
    pliegueTunica('M200 292L200 382', 4);
    aAmbosLados('M211 292C214 320 218 350 222 380', (d) => pliegueTunica(d, 4));
    aAmbosLados('M207 196C210 230 212 262 211 290', (d) => pliegueTunica(d, 3, 0.24));
    ctx.strokeStyle = 'rgba(176,124,44,.6)';
    ctx.lineWidth = 0.8;
    for (let yy = 304; yy < 380; yy += 22)
      for (let xx = 176 + (((yy / 22) | 0) % 2 ? 10 : 0); xx < 232; xx += 20) {
        ctx.beginPath();
        ctx.moveTo(xx, yy - 4.5);
        ctx.quadraticCurveTo(xx + 4.5, yy, xx, yy + 4.5);
        ctx.quadraticCurveTo(xx - 4.5, yy, xx, yy - 4.5);
        ctx.stroke();
      }
    ctx.fillStyle = degradado(0, 190, 0, 216, [
      [0, `${adv.pliegueTunica}.4)`],
      [1, `${adv.pliegueTunica}0)`],
    ]);
    ctx.fillRect(180, 190, 40, 28);
    ctx.fillStyle = degradado(0, 372, 0, 382, [
      [0, '#f3d6b8'],
      [1, '#d9ae88'],
    ]);
    ctx.beginPath();
    ctx.ellipse(191, 378, 8, 3.8, -0.08, 0, VUELTA);
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,92,62,.55)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  });
  aAmbosLados('M212 192C222 222 226 262 228 292C231 322 234 352 236 374', (d) => {
    perfilar(d, `${adv.pliegue}.25)`, 7);
    perfilar(d, adv.forro, 5);
    perfilar(d, adv.ribete, 1.7);
  });
  rellenar(
    'M171 287Q200 295 229 287L229 296Q200 304 171 296Z',
    degradado(0, 286, 0, 304, [
      [0, adv.cinto[0]],
      [1, adv.cinto[1]],
    ]),
  );
  dibujarNino(pincel, adv, { objeto: 'paloma' });
  /* manos de la Madre: una sostiene al Niño, la otra recoge el manto */
  mano(238, 300, 1.35, 1, 0.74);
  rellenar(
    'M157 266C162 260 170 261 174 268L180 280C177 285 171 287 166 284Z',
    degradado(156, 260, 180, 288, [
      [0, adv.tunica[0]],
      [1, adv.tunica[1]],
    ]),
  );
  perfilar(
    'M157 266C162 260 170 261 174 268L180 280C177 285 171 287 166 284Z',
    `${adv.pliegueTunica}.5)`,
    0.7,
  );
  perfilar('M166 284C171 287 177 285 180 280', adv.ribete, 1.1);
  mano(177, 284, -0.5, -1, 0.74);
  /* cabeza con corona */
  dibujarCabeza(pincel, adv, {
    cx: 200,
    cy: CENTRO,
    tamano: 1,
    inclinacion: -0.03,
    ribeteDeOro: true,
    corona: 'reina',
  });
  perfilar('M188 190.5Q200 203 212 190.5', adv.ribete, 1.5);
}
