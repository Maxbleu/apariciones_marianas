import { VUELTA } from '../geometria.js';
import { dibujarNino } from './nino.js';

/** Objetos que puede llevar en la mano derecha, y si van detrás o delante de ella. */
const OBJETOS = {
  cruz: { detras: cruzDeOro },
  vela: { detras: vela },
  baculo: { detras: baculo, delante: llaves },
  rosa: { detras: rosaDeOro },
  rosario: { delante: rosarioColgante },
  escapulario: { delante: escapularioDelCarmen },
};

/** El Niño en el brazo izquierdo y, en la otra mano, el objeto de cada advocación. */
export function ninoEnElBrazo(pincel, adv) {
  const objeto = OBJETOS[adv.enLaMano];
  const { ctx, mano, rellenar, degradado, perfilar } = pincel;
  ctx.save();
  ctx.translate(242, 228.6);
  ctx.scale(1.42, 1.42);
  ctx.translate(-232, -250);
  dibujarNino(pincel, adv, { objeto: adv.objetoDelNino, corona: adv.corona !== 'khan' });
  mano(238, 300, 1.35, 1, 0.74);
  ctx.restore();
  const manga = 'M150 246C158 238 170 240 176 250L184 268C180 276 170 278 164 272Z';
  rellenar(
    manga,
    degradado(150, 240, 184, 278, [
      [0, adv.tunica[0]],
      [1, adv.tunica[1]],
    ]),
  );
  perfilar(manga, `${adv.pliegueTunica}.6)`, 0.8);
  /* la mano sujeta el objeto: parte queda detrás y parte delante */
  objeto?.detras?.(pincel);
  mano(182, 272, -0.55, -1);
  objeto?.delante?.(pincel);
}

/** El Niño sentado en el regazo, de frente, sujeto con las dos manos. */
export function ninoEnElRegazo(pincel, adv) {
  const { ctx, mano } = pincel;
  ctx.save();
  ctx.translate(200, 262);
  ctx.scale(1.5, 1.5);
  ctx.translate(-232, -250);
  dibujarNino(pincel, adv, { corona: true });
  ctx.restore();
  mano(166, 302, -0.95, -1, 0.95);
  mano(234, 302, 0.95, 1, 0.95);
}

/** Cruz de oro, la de la Caridad del Cobre. */
function cruzDeOro(pincel) {
  const { ctx, esfera } = pincel;
  for (const [color, grosor] of [
    ['#8a6418', 6.4],
    ['#f6d67a', 4.4],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(180, 216);
    ctx.lineTo(180, 302);
    ctx.moveTo(164, 236);
    ctx.lineTo(196, 236);
    ctx.stroke();
    ctx.lineCap = 'round';
  }
  for (const [ax, ay] of [
    [180, 214],
    [162, 236],
    [198, 236],
  ])
    esfera(ax, ay, 3.2, [
      [0, '#fff3c0'],
      [1, '#c2933a'],
    ]);
}

/** Vela verde encendida, la de la Candelaria. */
function vela(pincel) {
  const { rellenar, degradado, perfilar, esfera } = pincel;
  const C = 'M176.4 228L183.6 228L184.4 304L175.6 304Z';
  rellenar(
    C,
    degradado(175, 0, 185, 0, [
      [0, '#9fdc98'],
      [0.5, '#4fae5c'],
      [1, '#237a3a'],
    ]),
  );
  perfilar(C, 'rgba(10,60,24,.7)', 0.7);
  esfera(180, 214, 17, [
    [0, 'rgba(255,236,160,.9)'],
    [1, 'rgba(255,220,120,0)'],
  ]);
  rellenar('M180 202C185 211 184 222 180 226C176 222 175 211 180 202Z', '#ffd76a');
  rellenar('M180 212C182 217 182 222 180 225C178 222 178 217 180 212Z', '#fff6d0');
  perfilar('M180 226L180 229', '#3a2a14', 1);
}

/** Báculo de abadesa, el del Buen Suceso. */
function baculo(pincel) {
  const { ctx, esfera } = pincel;
  for (const [color, grosor] of [
    ['#8a6418', 5.4],
    ['#f1ca62', 3.6],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.beginPath();
    ctx.moveTo(192, 552);
    ctx.lineTo(172, 122);
    ctx.bezierCurveTo(170, 96, 146, 94, 144, 114);
    ctx.bezierCurveTo(143, 128, 158, 132, 160, 120);
    ctx.stroke();
  }
  for (const by of [150, 330, 470])
    esfera(172 + ((by - 122) * 20) / 430, by, 4, [
      [0, '#fff3c0'],
      [1, '#b5862a'],
    ]);
}

/** Llaves del convento, colgadas de la mano que lleva el báculo. */
function llaves(pincel) {
  const { ctx } = pincel;
  ctx.strokeStyle = '#c2933a';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(176, 304, 4.4, 0, VUELTA);
  ctx.stroke();
  for (const [kx, ka] of [
    [173, 0.25],
    [179, -0.2],
  ]) {
    ctx.save();
    ctx.translate(kx, 308);
    ctx.rotate(ka);
    for (const [color, grosor] of [
      ['#8a6418', 2.6],
      ['#f1ca62', 1.5],
    ]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = grosor;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 24);
      ctx.moveTo(0, 19);
      ctx.lineTo(4.4, 19);
      ctx.moveTo(0, 23.4);
      ctx.lineTo(4.4, 23.4);
      ctx.stroke();
    }
    ctx.restore();
  }
}

/** Rosa de oro, la de Covadonga. */
function rosaDeOro(pincel) {
  const { perfilar, ctx, esfera, rosa } = pincel;
  for (const [color, grosor] of [
    ['#8a6418', 2.8],
    ['#f1ca62', 1.6],
  ])
    perfilar('M182 302C181 286 180 268 180 250', color, grosor);
  for (const [lx, ly, lr] of [
    [180, 276, -2.5],
    [181, 262, -0.6],
  ]) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(lr);
    ctx.fillStyle = '#f1ca62';
    ctx.strokeStyle = '#8a6418';
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(6, -5, 13, 0);
    ctx.quadraticCurveTo(6, 5, 0, 0);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  esfera(180, 240, 15, [
    [0, 'rgba(255,236,160,.8)'],
    [1, 'rgba(255,220,120,0)'],
  ]);
  rosa(180, 240, 9.4, '#fff6c8', '#f0c44e', '#a2741a');
}

/** Rosario que va de la mano de la Madre a la del Niño, el de San Nicolás. */
function rosarioColgante(pincel) {
  const { cuentas, cruz } = pincel;
  const B = [],
    /* curva entre las dos manos: inicio, punto de control y final */
    S = [180, 292],
    C = [184, 452],
    E = [199.4, 246];
  for (let i = 0; i <= 30; i++) {
    const t = i / 30,
      u = 1 - t;
    B.push([u * u * S[0] + 2 * u * t * C[0] + t * t * E[0], u * u * S[1] + 2 * u * t * C[1] + t * t * E[1]]);
  }
  const [mx, my] = B[15];
  for (let i = 1; i <= 3; i++) B.push([mx, my + i * 5.6]);
  cuentas(B, '#fffaf0', 1.7);
  cruz(mx, my + 19, 17, '#ecc96f');
}

/** Escapulario pardo del Carmen. */
function escapularioDelCarmen(pincel) {
  const { perfilar, rellenar, degradado, cruz } = pincel;
  perfilar('M180 288C176 300 170 306 164 310M184 288C186 300 188 306 190 312', '#e9dcc0', 1.2);
  for (const [ex, ey] of [
    [154, 308],
    [181, 310],
  ]) {
    rellenar(
      `M${ex} ${ey}L${ex + 18} ${ey}L${ex + 18} ${ey + 22}L${ex} ${ey + 22}Z`,
      degradado(0, ey, 0, ey + 22, [
        [0, '#8a5a36'],
        [1, '#553218'],
      ]),
    );
    perfilar(`M${ex} ${ey}L${ex + 18} ${ey}L${ex + 18} ${ey + 22}L${ex} ${ey + 22}Z`, '#2e1808', 0.8);
    cruz(ex + 9, ey + 5, 11, '#f3d07c');
  }
}
