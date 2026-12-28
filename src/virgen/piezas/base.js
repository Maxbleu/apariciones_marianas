import { PI, VUELTA, crearAzar } from '../geometria.js';

/**
 * Lo que hay a los pies. Si la advocación no indica otra cosa es la media luna; las que van
 * sobre nubes, flores o agua las pintan después, en primer plano.
 */
export function pintarBase(pincel, adv) {
  switch (adv.base) {
    case undefined:
      return luna(pincel);
    case 'luna-negra':
      return luna(pincel, { negra: true });
    case 'luna-invertida':
      return luna(pincel, { invertida: true });
    case 'encina':
      return encina(pincel);
    case 'roca':
    case 'toba':
    case 'pena':
      return penas(pincel, adv);
    case 'globo':
      return globoDeMadera(pincel);
    case 'cupula':
      return cupula(pincel);
  }
}

/** Media luna: dorada, negra (Guadalupe) o con los cuernos hacia abajo (Caridad del Cobre). */
function luna(pincel, { negra, invertida } = {}) {
  const { lienzo, escala, ctx } = pincel;
  /* se recorta en un lienzo aparte, para no borrar lo que ya hay pintado */
  const aparte = document.createElement('canvas');
  aparte.width = lienzo.width;
  aparte.height = lienzo.height;
  const y = aparte.getContext('2d');
  y.scale(escala, escala);
  const color = y.createLinearGradient(0, 480, 0, 584);
  color.addColorStop(0, negra ? '#4a4452' : '#fff8e2');
  color.addColorStop(1, negra ? '#15131b' : '#d2a851');
  y.fillStyle = color;
  y.beginPath();
  y.arc(200, 478, 104, 0, VUELTA);
  y.fill();
  y.strokeStyle = negra ? '#0a090e' : '#b98f3c';
  y.lineWidth = 1.5;
  y.stroke();
  y.globalCompositeOperation = 'destination-out';
  y.beginPath();
  y.arc(200, 440, 112, 0, VUELTA);
  y.fill();
  y.globalCompositeOperation = 'source-over';
  y.strokeStyle = negra ? '#6a6474' : '#fff3cf';
  y.lineWidth = 1.2;
  y.beginPath();
  y.arc(200, 440, 112, 0.42, PI - 0.42);
  y.stroke();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (invertida) {
    ctx.translate(200 * escala, 543 * escala);
    ctx.scale(0.62, -0.62);
    ctx.translate(-200 * escala, -582 * escala);
  }
  ctx.drawImage(aparte, 0, 0);
  ctx.restore();
}

/** Copa de la encina de Cova da Iria, en Fátima. */
function encina(pincel) {
  const { esfera, ctx } = pincel;
  for (const [cx, cy, r] of [
    [132, 586, 26],
    [166, 576, 30],
    [200, 572, 34],
    [234, 576, 30],
    [268, 586, 26],
    [150, 598, 24],
    [250, 598, 24],
    [200, 596, 30],
  ])
    esfera(cx, cy, r, [
      [0, '#4f7d3c'],
      [0.7, '#2f5a2a'],
      [1, '#1c3a1c'],
    ]);
  ctx.fillStyle = 'rgba(150,190,110,.55)';
  const azar = crearAzar(5);
  for (let i = 0; i < 70; i++) {
    const lx = 112 + azar() * 176,
      ly = 562 + azar() * 36;
    ctx.beginPath();
    ctx.ellipse(lx, ly, 3.2, 1.5, azar() * PI, 0, VUELTA);
    ctx.fill();
  }
}

/** Peñas: la roca de Massabielle (Lourdes), la toba de Tre Fontane o la peña de Covadonga. */
function penas(pincel, adv) {
  const { rellenar, degradado, perfilar } = pincel;
  const toba = adv.base === 'toba';
  rellenar(
    'M92 600C98 566 134 548 200 545C266 548 302 566 308 600Z',
    degradado(
      0,
      545,
      0,
      600,
      toba
        ? [
            [0, '#b89a72'],
            [1, '#57422c'],
          ]
        : [
            [0, '#9a9ea8'],
            [1, '#3f424c'],
          ],
    ),
  );
  for (const d of [
    'M120 600C130 582 150 570 176 566',
    'M286 600C274 580 252 568 226 562',
    'M150 600C160 590 176 584 196 584',
    'M214 600C224 588 240 584 258 586',
  ])
    perfilar(d, 'rgba(20,22,30,.45)', 1.2);
  if (adv.base === 'roca') rosalSilvestre(pincel);
}

/** El rosal silvestre de la roca de Massabielle. */
function rosalSilvestre(pincel) {
  const { hoja, rosa } = pincel;
  for (const [lx, ly, r] of [
    [118, 566, 2.9],
    [132, 558, -2.6],
    [146, 556, 2.4],
    [270, 556, 0.6],
    [284, 562, 0.3],
    [258, 552, -0.5],
    [112, 580, 2.2],
    [292, 578, 0.8],
  ])
    hoja(lx, ly, r);
  for (const [rx, ry] of [
    [124, 560],
    [140, 552],
    [276, 556],
    [262, 548],
    [290, 570],
  ])
    rosa(rx, ry, 3.6, '#fff0f2', '#f3a7b5', '#b85a70');
}

/** Globo de madera, el de la imagen de Akita. */
function globoDeMadera(pincel) {
  const { esfera, ctx } = pincel;
  esfera(200, 598, 60, [
    [0, '#f0d8b2'],
    [0.55, '#c89c6a'],
    [1, '#6e4a2c'],
  ]);
  ctx.strokeStyle = 'rgba(70,40,14,.4)';
  ctx.lineWidth = 0.9;
  for (const k of [0.34, 0.7]) {
    ctx.beginPath();
    ctx.ellipse(200, 598, 60 * k, 60, 0, 0, VUELTA);
    ctx.stroke();
  }
  for (const k of [0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(200, 598 - 60 * k, 60 * Math.sqrt(1 - k * k), 5, 0, 0, PI);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(200, 598, 60, 0, VUELTA);
  ctx.stroke();
}

/** Cúpula de la iglesia de Zeitún, con su cruz. */
function cupula(pincel) {
  const { rellenar, degradado, perfilar, ctx, esfera } = pincel;
  const D = 'M60 600C66 562 140 546 200 546C260 546 334 562 340 600Z';
  rellenar(
    D,
    degradado(0, 546, 0, 600, [
      [0, '#f6efdc'],
      [1, '#b9ab8a'],
    ]),
  );
  perfilar(D, 'rgba(110,96,60,.6)', 1);
  for (const d of [
    'M130 600C140 576 166 558 200 548',
    'M270 600C260 576 234 558 200 548',
    'M200 548L200 600',
  ])
    perfilar(d, 'rgba(110,96,60,.3)', 1);
  for (const [color, grosor] of [
    ['#8a6418', 5],
    ['#f1ca62', 3.2],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.beginPath();
    ctx.moveTo(328, 576);
    ctx.lineTo(328, 504);
    ctx.moveTo(313, 523);
    ctx.lineTo(343, 523);
    ctx.stroke();
  }
  for (const [ax, ay] of [
    [328, 502],
    [311, 523],
    [345, 523],
  ])
    esfera(ax, ay, 3, [
      [0, '#fff3c0'],
      [1, '#c2933a'],
    ]);
}
