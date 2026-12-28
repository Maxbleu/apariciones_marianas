import { PI, VUELTA } from '../geometria.js';

/** Contorno de la corona real, de cuatro puntas; también la lleva, más pequeña, el Niño. */
export const CORONA_REAL =
  'M180 66L177.5 45L188 55.5L193 39.5L200 53L207 39.5L212 55.5L222.5 45L220 66Q200 60 180 66Z';

/** Pinta una corona sobre la cabeza, en las coordenadas de esta (centro en 200, 93.5). */
export function pintarCorona(pincel, tipo) {
  CORONAS[tipo](pincel);
}

const CORONAS = {
  reina: coronaReal,
  knock: coronaDeKnock,
  fatima: coronaImperial,
  pontmain: coronaDePontmain,
  khan: turbanteVietnamita,
};

/** Corona real, con siete piedras. */
function coronaReal(pincel) {
  const { ctx, rellenar, degradado, perfilar } = pincel;
  ctx.translate(200, 60);
  ctx.scale(1.22, 1.22);
  ctx.translate(-200, -66.5);
  rellenar(
    CORONA_REAL,
    degradado(0, 40, 0, 66, [
      [0, '#fff3c0'],
      [0.5, '#f1ca62'],
      [1, '#b5862a'],
    ]),
  );
  perfilar(CORONA_REAL, '#8a6418', 0.7);
  perfilar('M180.6 62.4Q200 56.4 219.4 62.4', '#8a6418', 0.6);
  for (const [jx, jy, jc] of [
    [193, 42.5, '#e04848'],
    [207, 42.5, '#e04848'],
    [200, 55.5, '#4a78e0'],
    [178.6, 47.2, '#fff5cc'],
    [221.4, 47.2, '#fff5cc'],
    [188.2, 58.8, '#58bf8a'],
    [211.8, 58.8, '#58bf8a'],
  ]) {
    ctx.fillStyle = jc;
    ctx.beginPath();
    ctx.arc(jx, jy, 1.9, 0, VUELTA);
    ctx.fill();
    ctx.strokeStyle = 'rgba(80,50,10,.6)';
    ctx.lineWidth = 0.4;
    ctx.stroke();
  }
}

/** Knock: la corona real con tres cruces y una rosa de oro en la frente. */
function coronaDeKnock(pincel) {
  const { cruz, rosa } = pincel;
  coronaReal(pincel);
  for (const cx of [193, 200, 207]) cruz(cx, 33.4, 5.4, '#fff3c0');
  rosa(200, 65.4, 3.6, '#fff2b6', '#f0c44e', '#a2741a');
}

/** Corona cerrada con arcos y cruz en lo alto, la de Fátima. */
function coronaImperial(pincel) {
  const { ctx, rellenar, degradado, perfilar, cruz } = pincel;
  ctx.translate(0, -5.5);
  const oro = degradado(0, 38, 0, 67, [
    [0, '#fff3c0'],
    [0.5, '#f1ca62'],
    [1, '#b5862a'],
  ]);
  const cupula = 'M181.6 59C181 49 188.6 44.6 200 43.8C211.4 44.6 219 49 218.4 59Q200 53 181.6 59Z';
  rellenar(
    cupula,
    degradado(0, 44, 0, 59, [
      [0, '#fff6d2'],
      [1, '#e9c56a'],
    ]),
  );
  perfilar(cupula, '#8a6418', 0.7);
  for (const d of [
    'M200 43.8L200 54.6',
    'M190.6 45.6C188.8 49 188 52.6 188 55.8',
    'M209.4 45.6C211.2 49 212 52.6 212 55.8',
    'M194.6 44.4C193.6 48 193.4 51.6 193.8 54.8',
    'M205.4 44.4C206.4 48 206.6 51.6 206.2 54.8',
  ]) {
    perfilar(d, '#8a6418', 2.2);
    perfilar(d, '#f1ca62', 1.4);
  }
  for (const [jx, jy] of [
    [191, 50.6],
    [197, 49.4],
    [203, 49.4],
    [209, 50.6],
  ]) {
    ctx.fillStyle = '#fffbe8';
    ctx.beginPath();
    ctx.arc(jx, jy, 0.9, 0, VUELTA);
    ctx.fill();
  }
  const aro = 'M180 67L180.4 58.6Q200 52.6 219.6 58.6L220 67Q200 61 180 67Z';
  rellenar(aro, oro);
  perfilar(aro, '#8a6418', 0.7);
  for (const [jx, jy, jc] of [
    [200, 58.4, '#4a78e0'],
    [190, 60, '#fff5cc'],
    [210, 60, '#fff5cc'],
    [183.4, 62.6, '#e04848'],
    [216.6, 62.6, '#e04848'],
  ]) {
    ctx.fillStyle = jc;
    ctx.beginPath();
    ctx.arc(jx, jy, 1.6, 0, VUELTA);
    ctx.fill();
    ctx.strokeStyle = 'rgba(80,50,10,.6)';
    ctx.lineWidth = 0.4;
    ctx.stroke();
  }
  ctx.fillStyle = oro;
  ctx.strokeStyle = '#8a6418';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.arc(200, 41.8, 2.3, 0, VUELTA);
  ctx.fill();
  ctx.stroke();
  cruz(200, 33.6, 6, '#f6d67a');
}

/** Corona de Pontmain: más ancha por arriba y con una línea roja. */
function coronaDePontmain(pincel) {
  const { ctx, rellenar, degradado, perfilar } = pincel;
  ctx.translate(0, -6);
  const contorno = 'M181 67L177.5 47Q200 33 222.5 47L219 67Q200 61 181 67Z';
  rellenar(
    contorno,
    degradado(0, 36, 0, 67, [
      [0, '#fff3c0'],
      [0.5, '#f1ca62'],
      [1, '#b5862a'],
    ]),
  );
  perfilar(contorno, '#8a6418', 0.7);
  perfilar('M179 56.4Q200 44.4 221 56.4', '#c62828', 2.2);
  perfilar('M180.6 63.4Q200 57.4 219.4 63.4', '#8a6418', 0.6);
}

/** Turbante enrollado (khăn vấn), el de La Vang. */
function turbanteVietnamita(pincel) {
  const { ctx } = pincel;
  for (const [color, grosor] of [
    ['#8a6418', 13.4],
    ['#f1ca62', 12],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.arc(200, 91, 22, PI - 0.3, VUELTA + 0.3);
    ctx.stroke();
  }
  ctx.lineCap = 'round';
  for (const r of [18, 22, 26]) {
    ctx.strokeStyle = 'rgba(138,100,24,.55)';
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.arc(200, 91, r, PI - 0.3, VUELTA + 0.3);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,246,206,.75)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(200, 91, 24.6, PI + 0.5, VUELTA - 0.5);
  ctx.stroke();
}
