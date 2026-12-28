import { PI, VUELTA, crearAzar } from '../geometria.js';

/** Lo que queda delante de la figura: lo que hay a los pies, el cabello suelto y los acompañantes. */
export function pintarPrimerPlano(pincel, adv) {
  if (['encina', 'nube', 'flores', 'fuente'].includes(adv.base)) nubes(pincel);
  if (adv.base === 'fuente') manantial(pincel);
  if (adv.base === 'flores') flores(pincel);
  if (adv.cincoRosas) cincoRosas(pincel);
  if (adv.melena) melena(pincel, adv);
  if (adv.palomas) palomas(pincel);
  if (adv.angel) angel(pincel);
  if (adv.salette) rosasDeLaSalette(pincel);
}

/** Nubes bajas a los pies. */
function nubes(pincel) {
  const { ctx, degradadoRadial } = pincel;
  for (const [cx, cy, rx, ry] of [
    [150, 548, 40, 13],
    [250, 548, 40, 13],
    [200, 553, 54, 15],
    [112, 555, 26, 9],
    [288, 555, 26, 9],
  ]) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = degradadoRadial(0, 0, rx * 0.2, rx, [
      [0, 'rgba(255,255,255,.95)'],
      [0.7, 'rgba(246,248,255,.71)'],
      [1, 'rgba(240,244,255,0)'],
    ]);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, VUELTA);
    ctx.fill();
    ctx.restore();
  }
}

/** El manantial de Banneux. */
function manantial(pincel) {
  const { ctx, degradadoRadial } = pincel;
  ctx.save();
  ctx.translate(200, 585);
  ctx.scale(1, 0.15);
  ctx.fillStyle = degradadoRadial(0, 0, 6, 74, [
    [0, 'rgba(220,240,255,.98)'],
    [0.6, 'rgba(120,176,240,.92)'],
    [1, 'rgba(60,110,200,0)'],
  ]);
  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, VUELTA);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.75)';
  ctx.lineWidth = 0.8;
  for (const r of [18, 34, 50]) {
    ctx.beginPath();
    ctx.ellipse(200, 585, r, r * 0.15, 0, 0, VUELTA);
    ctx.stroke();
  }
}

/** Prado de flores de Kibeho. */
function flores(pincel) {
  const { hoja, rosa } = pincel;
  const azar = crearAzar(3),
    FL = [
      ['#ffffff', '#f1ece2', '#b3a890'],
      ['#fff2b6', '#f0c44e', '#a2741a'],
      ['#ffd0d8', '#e8788a', '#9a3a4c'],
      ['#e6d4ff', '#a884e0', '#5a3a9a'],
    ];
  for (let i = 0; i < 22; i++) {
    const fx = 108 + azar() * 184,
      fy = 549 + azar() * 20,
      cl = FL[i % 4];
    hoja(fx - 4, fy + 2, 2.6);
    hoja(fx + 4, fy + 2, 0.5);
    rosa(fx, fy, 3.6 + azar() * 1.6, cl[0], cl[1], cl[2]);
  }
}

/** Cinco rosas a los pies, las de L’Île-Bouchard. */
function cincoRosas(pincel) {
  const { rosa } = pincel;
  for (const rx of [174, 187, 200, 213, 226])
    rosa(rx, 544 - Math.abs(rx - 200) * 0.06, 5.4, '#ffd0d8', '#e8788a', '#9a3a4c');
}

/** Cabello suelto sobre los hombros. */
function melena(pincel, adv) {
  const { aAmbosLados, rellenar, degradado, perfilar } = pincel;
  /* altura a la que terminan las puntas */
  const L = adv.melena === 'larga' ? 340 : 238;
  aAmbosLados(
    `M212 124C230 140 241 168 238 198C236 ${L - 44} 243 ${L - 18} 236 ${L}C228 ${L - 22} 224 ${L - 46} 225 198C226 170 220 146 206 130Z`,
    (d) => {
      rellenar(
        d,
        degradado(0, 124, 0, L, [
          [0, adv.cabello[0]],
          [1, adv.cabello[1]],
        ]),
      );
      perfilar(d, 'rgba(120,80,20,.55)', 0.7);
    },
  );
  aAmbosLados(`M218 138C230 158 233 180 231 204C230 ${L - 40} 235 ${L - 24} 233 ${L - 8}`, (d) =>
    perfilar(d, 'rgba(255,246,206,.65)', 0.9),
  );
  aAmbosLados('M213 134C224 152 228 178 227 200', (d) => perfilar(d, 'rgba(120,80,20,.4)', 0.7));
}

/** Palomas de luz, las de Zeitún. */
function palomas(pincel) {
  const { ctx, esfera, trazo } = pincel;
  for (const [cx, cy, sc, f] of [
    [82, 116, 1.15, 1],
    [320, 150, 1, -1],
    [308, 56, 0.8, -1],
  ]) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc * f, sc);
    esfera(0, 0, 22, [
      [0, 'rgba(255,255,255,.85)'],
      [1, 'rgba(220,236,255,0)'],
    ]);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = 'rgba(120,150,210,.7)';
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 4.6, -0.2, 0, VUELTA);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(8.4, -3.6, 3, 0, VUELTA);
    ctx.fill();
    ctx.stroke();
    for (const d of ['M-3 -2C-6 -14 2 -18 8 -14C4 -10 2 -6 3 -2Z', 'M-8 1L-18 5L-9 5Z']) {
      ctx.fill(trazo(d));
      ctx.stroke(trazo(d));
    }
    ctx.restore();
  }
}

/** El ángel que sostiene a la Virgen de Guadalupe. */
function angel(pincel) {
  const { ctx, rellenar, perfilar, esfera } = pincel;
  for (const s of [-1, 1]) {
    for (const [c0, w0, w1] of [
      ['#c8423c', 50, 16],
      ['#fff4de', 38, 12],
      ['#3f7fb8', 26, 9],
    ]) {
      ctx.fillStyle = c0;
      ctx.beginPath();
      ctx.moveTo(200 + s * 8, 572);
      ctx.quadraticCurveTo(200 + s * w0 * 0.6, 556 - w1 * 0.4, 200 + s * w0, 560);
      ctx.quadraticCurveTo(200 + s * w0 * 0.7, 574, 200 + s * 8, 582);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(60,30,20,.4)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
  }
  rellenar('M188 574C190 566 210 566 212 574L214 598L186 598Z', '#c8423c');
  for (const s of [-1, 1]) {
    perfilar(
      `M${200 + s * 10} 576C${200 + s * 18} 568 ${200 + s * 24} 560 ${200 + s * 26} 552`,
      '#e4bf9b',
      4.4,
    );
  }
  esfera(200, 563, 9.4, [
    [0, '#f6dcc0'],
    [0.7, '#e6c09c'],
    [1, '#c99870'],
  ]);
  rellenar(
    'M190.4 562C190 554 195 551 200 551C205 551 210 554 209.6 562C207 557 203.6 555.6 200 555.6C196.4 555.6 193 557 190.4 562Z',
    '#3a2414',
  );
  perfilar('M196 563.6Q197.4 564.6 198.8 563.6M201.2 563.6Q202.6 564.6 204 563.6', '#2a170c', 0.8);
  perfilar('M198 568Q200 569.4 202 568', '#b5605a', 0.8);
}

/** Rosas en el borde de la pañoleta y en la diadema de La Salette. */
function rosasDeLaSalette(pincel) {
  const { rosa } = pincel;
  const COL = [
    ['#ffd0d8', '#e8788a', '#9a3a4c'],
    ['#fff6ee', '#f2d2ae', '#b08a5c'],
    ['#ffb0a8', '#d83a44', '#7e1420'],
    ['#fff2b6', '#f0c44e', '#a2741a'],
  ];
  /* rosas a lo largo del borde de la pañoleta, en los dos lados */
  let k = 0;
  for (const sg of [1, -1])
    for (const [a, b, c, d] of [
      [
        [214, 138],
        [222, 160],
        [232, 190],
        [240, 214],
      ],
      [
        [240, 214],
        [244, 232],
        [240, 256],
        [232, 272],
      ],
    ])
      for (let t = 0.1; t < 1; t += 0.26) {
        const q = bezier(a, b, c, d, t),
          cl = COL[k++ % 4];
        rosa(sg > 0 ? q[0] : 400 - q[0], q[1], 4.6, cl[0], cl[1], cl[2]);
      }
  /* rosas de la diadema */
  for (let i = 0; i < 9; i++) {
    const a = PI + ((i + 0.5) / 9) * PI,
      cl = COL[i % 4];
    rosa(200 + Math.cos(a) * 42, 84 + Math.sin(a) * 46, 4.8, cl[0], cl[1], cl[2]);
  }
}

/** Punto de una curva de Bézier cúbica, con t entre 0 y 1. */
function bezier(a, b, c, d, t) {
  const u = 1 - t;
  return [0, 1].map((e) => u * u * u * a[e] + 3 * u * u * t * b[e] + 3 * u * t * t * c[e] + t * t * t * d[e]);
}
