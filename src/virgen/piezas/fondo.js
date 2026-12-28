import { PI, VUELTA, crearAzar } from '../geometria.js';

/** Todo lo que queda detrás de la figura, de lo más lejano a lo más cercano. */
export function pintarFondo(pincel, adv) {
  if (adv.mandorla) mandorla(pincel);
  if (adv.resplandor) resplandor(pincel, adv);
  if (adv.gruta) gruta(pincel);
  if (adv.trono) trono(pincel);
  if (adv.cruzDetras) cruzDeMadera(pincel);
  if (adv.guirnalda) guirnalda(pincel);
  if (!adv.madera) nimbo(pincel, adv);
  if (adv.ovalo) ovaloConVelas(pincel);
  if (adv.rayosFinos) rayosFinos(pincel);
  if (adv.salette) diademaDeLuz(pincel);
}

/** Mandorla de rayos de oro: la Mujer vestida de sol. */
function mandorla(pincel) {
  const { ctx, degradadoRadial, degradado } = pincel;
  ctx.fillStyle = degradadoRadial(200, 300, 40, 262, [
    [0, 'rgba(255,246,206,.96)'],
    [0.5, 'rgba(255,218,128,.8)'],
    [1, 'rgba(255,190,80,0)'],
  ]);
  ctx.beginPath();
  ctx.ellipse(200, 300, 158, 284, 0, 0, VUELTA);
  ctx.fill();
  const N = 68,
    RX = 118,
    RY = 246;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * VUELTA,
      ca = Math.cos(a),
      sa = Math.sin(a),
      bx = 200 + ca * RX,
      by = 298 + sa * RY,
      L = i % 2 ? 32 : 54,
      w = i % 2 ? 4 : 5.4;
    let nx = -sa * RY,
      ny = ca * RX,
      ux = ca * RY,
      uy = sa * RX;
    const nl = Math.hypot(nx, ny),
      ul = Math.hypot(ux, uy);
    nx /= nl;
    ny /= nl;
    ux /= ul;
    uy /= ul;
    ctx.fillStyle = degradado(bx, by, bx + ux * L, by + uy * L, [
      [0, '#fff0b6'],
      [0.45, '#f2c965'],
      [1, 'rgba(226,170,60,0)'],
    ]);
    ctx.beginPath();
    ctx.moveTo(bx - nx * w, by - ny * w);
    if (i % 2) {
      ctx.quadraticCurveTo(bx + ux * L * 0.5 + nx * 5, by + uy * L * 0.5 + ny * 5, bx + ux * L, by + uy * L);
      ctx.quadraticCurveTo(bx + ux * L * 0.5 + nx * 9, by + uy * L * 0.5 + ny * 9, bx + nx * w, by + ny * w);
    } else {
      ctx.lineTo(bx + ux * L, by + uy * L);
      ctx.lineTo(bx + nx * w, by + ny * w);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,240,180,.95)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(200, 298, RX, RY, 0, 0, VUELTA);
  ctx.stroke();
}

/** Resplandor ovalado, del color que indique la advocación. */
function resplandor(pincel, adv) {
  const { ctx, degradadoRadial } = pincel;
  ctx.save();
  ctx.translate(200, 300);
  ctx.scale(0.64, 1);
  ctx.fillStyle = degradadoRadial(0, 0, 40, 298, [
    [0, `rgba(${adv.resplandor},.94)`],
    [0.5, `rgba(${adv.resplandor},.5)`],
    [0.8, `rgba(${adv.resplandor},.14)`],
    [1, `rgba(${adv.resplandor},0)`],
  ]);
  ctx.beginPath();
  ctx.arc(0, 0, 298, 0, VUELTA);
  ctx.fill();
  ctx.restore();
}

/** La gruta dorada de L’Île-Bouchard. */
function gruta(pincel) {
  const { rellenar, degradado, perfilar, recortar, esfera, ctx, degradadoRadial } = pincel;
  const G = 'M44 600C30 430 58 160 200 34C342 160 370 430 356 600Z',
    I = 'M84 600C74 440 96 200 200 92C304 200 326 440 316 600Z';
  rellenar(
    G,
    degradado(0, 34, 0, 600, [
      [0, '#c99a44'],
      [0.5, '#9a6c26'],
      [1, '#5e3e14'],
    ]),
  );
  perfilar(G, 'rgba(60,36,8,.8)', 2);
  recortar(G, () => {
    const azar = crearAzar(17);
    for (let i = 0; i < 70; i++) {
      const a = PI + azar() * PI,
        r = 0.86 + azar() * 0.14,
        gx = 200 + Math.cos(a) * 164 * r,
        gy = 600 + Math.sin(a) * 560 * r;
      esfera(gx, gy, 10 + azar() * 14, [
        [0, 'rgba(255,226,150,.5)'],
        [1, 'rgba(255,226,150,0)'],
      ]);
      ctx.strokeStyle = 'rgba(60,36,8,.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(gx, gy, 8 + azar() * 10, azar() * VUELTA, azar() * VUELTA + 2.4);
      ctx.stroke();
    }
  });
  rellenar(
    I,
    degradadoRadial(200, 330, 30, 300, [
      [0, 'rgba(255,248,214,1)'],
      [0.55, 'rgba(250,216,128,1)'],
      [1, 'rgba(206,150,56,1)'],
    ]),
  );
  perfilar(I, 'rgba(90,56,12,.55)', 1.6);
}

/** Trono dorado con respaldo rojo, el de Coromoto. */
function trono(pincel) {
  const { degradado, rellenar, perfilar, ctx, esfera } = pincel;
  const G = degradado(0, 90, 0, 570, [
      [0, '#fbe6a0'],
      [0.5, '#dcae4c'],
      [1, '#9a6c1e'],
    ]),
    B = 'M96 566L96 152Q200 58 304 152L304 566Z';
  rellenar(
    B,
    degradado(0, 80, 0, 566, [
      [0, '#8e2c3e'],
      [1, '#470d19'],
    ]),
  );
  for (const [color, grosor] of [
    ['#8a6418', 9],
    ['#f1ca62', 6.5],
  ])
    perfilar('M96 152Q200 58 304 152', color, grosor);
  ctx.strokeStyle = '#8a6418';
  ctx.lineWidth = 0.8;
  for (const px of [82, 298]) {
    ctx.fillStyle = G;
    ctx.fillRect(px, 140, 20, 430);
    ctx.strokeRect(px, 140, 20, 430);
    for (let yy = 176; yy < 560; yy += 40) {
      ctx.beginPath();
      ctx.moveTo(px, yy);
      ctx.lineTo(px + 20, yy);
      ctx.stroke();
    }
    esfera(px + 10, 127, 13.5, [
      [0, '#fff3c0'],
      [0.6, '#e2b450'],
      [1, '#9a6c1e'],
    ]);
  }
  ctx.strokeStyle = '#8a6418';
  ctx.lineWidth = 0.8;
  for (const ax of [102, 270]) {
    ctx.fillStyle = G;
    ctx.fillRect(ax, 298, 28, 13);
    ctx.strokeRect(ax, 298, 28, 13);
  }
  ctx.fillStyle = G;
  ctx.fillRect(70, 566, 260, 18);
  ctx.strokeRect(70, 566, 260, 18);
}

/** La cruz de madera que hay detrás de la imagen de Akita. */
function cruzDeMadera(pincel) {
  const { degradado, ctx } = pincel;
  const W = degradado(80, 0, 320, 0, [
    [0, '#9a6f46'],
    [0.5, '#7a5230'],
    [1, '#553620'],
  ]);
  for (const [a, b, c2, d2] of [
    [184, 8, 32, 570],
    [78, 150, 244, 30],
  ]) {
    ctx.fillStyle = W;
    ctx.fillRect(a, b, c2, d2);
    ctx.strokeStyle = 'rgba(40,22,8,.7)';
    ctx.lineWidth = 1;
    ctx.strokeRect(a, b, c2, d2);
  }
}

/** Guirnalda de rosas alrededor de toda la figura, la de Pellevoisin. */
function guirnalda(pincel) {
  const { hoja, rosa } = pincel;
  const COL = [
    ['#ffd0d8', '#e8788a', '#9a3a4c'],
    ['#fff6ee', '#f2d2ae', '#b08a5c'],
    ['#ffb0a8', '#d83a44', '#7e1420'],
  ];
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * VUELTA,
      gx = 200 + Math.cos(a) * 158,
      gy = 300 + Math.sin(a) * 276;
    hoja(gx, gy, a + 1.2, 1.3);
    hoja(gx, gy, a - 1.9, 1.3);
  }
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * VUELTA,
      cl = COL[i % 3];
    rosa(200 + Math.cos(a) * 158, 300 + Math.sin(a) * 276, 6.4, cl[0], cl[1], cl[2]);
  }
}

/** Nimbo: un resplandor y dos aros de oro tras la cabeza. */
function nimbo(pincel, adv) {
  const { esfera, ctx } = pincel;
  esfera(200, 86, 60, [
    [0, 'rgba(255,242,196,.8)'],
    [0.62, 'rgba(255,226,152,.3)'],
    [1, 'rgba(255,220,140,0)'],
  ]);
  ctx.strokeStyle = adv.ribete;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(200, 86, 50, 0, VUELTA);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,238,186,.55)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(200, 86, 54, 0, VUELTA);
  ctx.stroke();
}

/** Óvalo azul con cuatro velas, el de Pontmain. */
function ovaloConVelas(pincel) {
  const { ctx, rellenar, degradado, esfera } = pincel;
  ctx.strokeStyle = 'rgba(120,150,255,.35)';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.ellipse(200, 300, 152, 276, 0, 0, VUELTA);
  ctx.stroke();
  ctx.strokeStyle = '#6f8ff5';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.ellipse(200, 300, 152, 276, 0, 0, VUELTA);
  ctx.stroke();
  for (const [cx, cy] of [
    [72, 172],
    [328, 172],
    [66, 430],
    [334, 430],
  ]) {
    rellenar(
      `M${cx - 3} ${cy}L${cx + 3} ${cy}L${cx + 3} ${cy + 30}L${cx - 3} ${cy + 30}Z`,
      degradado(cx - 3, 0, cx + 3, 0, [
        [0, '#fffdf2'],
        [1, '#d9d0b6'],
      ]),
    );
    esfera(cx, cy - 7, 13, [
      [0, 'rgba(255,236,160,.85)'],
      [1, 'rgba(255,220,120,0)'],
    ]);
    rellenar(
      `M${cx} ${cy - 14}C${cx + 4} ${cy - 7} ${cx + 3} ${cy - 1} ${cx} ${cy - 1}C${cx - 3} ${cy - 1} ${cx - 4} ${cy - 7} ${cx} ${cy - 14}Z`,
      '#ffd76a',
    );
  }
}

/** Corona de rayos finos alrededor de la cabeza. */
function rayosFinos(pincel) {
  const { ctx, degradado } = pincel;
  for (let i = 0; i < 34; i++) {
    const a = PI + ((i + 0.5) / 34) * PI * 1.36 - PI * 0.18,
      r1 = i % 2 ? 70 : 80;
    ctx.strokeStyle = degradado(
      200 + Math.cos(a) * 46,
      86 + Math.sin(a) * 46,
      200 + Math.cos(a) * r1,
      86 + Math.sin(a) * r1,
      [
        [0, '#fff3c0'],
        [1, 'rgba(240,196,90,0)'],
      ],
    );
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(200 + Math.cos(a) * 46, 86 + Math.sin(a) * 46);
    ctx.lineTo(200 + Math.cos(a) * r1, 86 + Math.sin(a) * r1);
    ctx.stroke();
  }
}

/** Diadema de luz sobre la corona de rosas de La Salette. */
function diademaDeLuz(pincel) {
  const { ctx, degradado } = pincel;
  for (let i = 0; i < 21; i++) {
    const a = PI + ((i + 0.5) / 21) * PI,
      r1 = i % 2 ? 72 : 86;
    ctx.strokeStyle = degradado(
      200 + Math.cos(a) * 44,
      84 + Math.sin(a) * 44,
      200 + Math.cos(a) * r1,
      84 + Math.sin(a) * r1,
      [
        [0, '#fff6d0'],
        [1, 'rgba(240,196,90,0)'],
      ],
    );
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(200 + Math.cos(a) * 44, 84 + Math.sin(a) * 44);
    ctx.lineTo(200 + Math.cos(a) * r1, 84 + Math.sin(a) * r1);
    ctx.stroke();
  }
}
