import { PI, VUELTA, crearAzar } from '../geometria.js';

/** Brazos extendidos hacia los lados y lo que cae o cuelga de las manos. */
export function pintarBrazosAbiertos(pincel, adv) {
  if (!adv.sinRayos) rayosDeLasManos(pincel);
  mangas(pincel, adv);
  if (adv.olivo) ramaDeOlivo(pincel);
  manos(pincel, adv);
  if (adv.lluvia) lluvia(pincel);
  if (adv.cadenas) cadenas(pincel);
  if (adv.escudo) escudo(pincel);
  if (adv.escapularioDelCorazon) escapularioDelCorazon(pincel);
  if (adv.escapularioEnLaMuneca) escapularioEnLaMuneca(pincel);
  if (adv.nino === 'de-pie') ninoDePie(pincel, adv);
}

/** Rayos que caen de las manos hacia el mundo. */
function rayosDeLasManos(pincel) {
  const { ctx, degradado } = pincel;
  for (const s of [-1, 1]) {
    const hx = 200 + s * 91,
      hy = 338;
    for (let i = 0; i < 9; i++) {
      const a = PI / 2 - s * (0.03 + i * 0.105),
        /* el rayo se acorta para no salirse del lienzo */
        L = Math.min(226 - i * 4, (200 - 12 - 91) / Math.max(0.05, Math.abs(Math.cos(a)))),
        ex = hx + Math.cos(a) * L,
        ey = hy + Math.sin(a) * L,
        nx = -Math.sin(a),
        ny = Math.cos(a),
        w = i % 2 ? 3.2 : 6.5;
      ctx.fillStyle = degradado(hx, hy, ex, ey, [
        [0, 'rgba(255,248,214,.96)'],
        [0.45, 'rgba(255,230,156,.5)'],
        [1, 'rgba(255,220,130,0)'],
      ]);
      ctx.beginPath();
      ctx.moveTo(hx - nx * 0.8, hy - ny * 0.8);
      ctx.lineTo(ex + nx * w, ey + ny * w);
      ctx.lineTo(ex - nx * w, ey - ny * w);
      ctx.lineTo(hx + nx * 0.8, hy + ny * 0.8);
      ctx.closePath();
      ctx.fill();
    }
  }
}

/** Mangas de los brazos extendidos. */
function mangas(pincel, adv) {
  const { aAmbosLados, rellenar, degradado, perfilar, pliegueTunica } = pincel;
  aAmbosLados('M255 250C263 243 274 246 280 256L298 317C295 327 285 331 277 326Z', (d) => {
    rellenar(
      d,
      degradado(250, 240, 300, 330, [
        [0, adv.tunica[0]],
        [1, adv.tunica[1]],
      ]),
    );
    perfilar(d, `${adv.pliegueTunica}.45)`, 0.8);
  });
  aAmbosLados('M275 320C278 337 290 345 304 335C304 326 302 318 299 311Z', (d) => {
    rellenar(
      d,
      degradado(0, 310, 0, 346, [
        [0, adv.tunica[1]],
        [1, adv.tunica[0]],
      ]),
    );
    perfilar(d, `${adv.pliegueTunica}.5)`, 0.8);
  });
  aAmbosLados('M266 250L288 322', (d) => pliegueTunica(d, 3, 0.26));
  aAmbosLados('M277 326C285 331 295 327 298 317', (d) => perfilar(d, adv.ribete, 1.3));
}

/** Rama de olivo, la de Zeitún. */
function ramaDeOlivo(pincel) {
  const { perfilar, hoja, esfera } = pincel;
  perfilar('M111 344C102 318 86 292 62 268', '#4e6e34', 2.2);
  for (let i = 0; i < 7; i++) {
    const t = i / 6,
      bx = 108 - 46 * t,
      by = 336 - 66 * t;
    hoja(bx, by, -2.5 - (i % 2 ? 0.5 : 0), 1.5);
    hoja(bx, by, -1.1 + (i % 2 ? 0.4 : 0), 1.5);
  }
  for (const [ox, oy] of [
    [96, 312],
    [82, 292],
    [70, 280],
  ])
    esfera(ox, oy, 2.2, [
      [0, '#8a9a5a'],
      [1, '#3f5a2a'],
    ]);
}

/** Las manos abiertas, con su resplandor. */
function manos(pincel, adv) {
  const { mano, esfera } = pincel;
  for (const s of [-1, 1]) {
    mano(200 + s * 91, 332, -s * 0.34, s);
    if (!adv.sinRayos)
      esfera(200 + s * 91, 341, 15, [
        [0, 'rgba(255,252,228,.95)'],
        [1, 'rgba(255,236,170,0)'],
      ]);
  }
}

/** Lluvia de gracias que cae de las manos, la de Pellevoisin. */
function lluvia(pincel) {
  const { lagrima } = pincel;
  for (const s of [-1, 1]) {
    const azar = crearAzar(s > 0 ? 5 : 9);
    for (let i = 0; i < 18; i++)
      lagrima(200 + s * 91 + (azar() - 0.5) * 40, 368 + azar() * 130, 1.2 + azar() * 0.7);
  }
}

/** Grillete abierto con su cadena y el escapulario pequeño de la Merced. */
function cadenas(pincel) {
  const { ctx, perfilar, rellenar } = pincel;
  ctx.strokeStyle = '#5c5c66';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.ellipse(103 + (i % 2 ? 0.8 : -0.8), 362 + i * 8.6, i % 2 ? 2.4 : 3.2, 5.2, 0, 0, VUELTA);
    ctx.stroke();
  }
  for (const [color, grosor] of [
    ['#4a4a54', 3.6],
    ['#b9b9c4', 1.6],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.beginPath();
    ctx.arc(103, 441, 9, -1.1, PI + 0.5);
    ctx.stroke();
  }
  perfilar('M294 354C292 364 290 370 289 376M300 354C302 364 304 370 305 376', '#e9dcc0', 1.2);
  const E = 'M288 376L306 376L306 398L288 398Z';
  rellenar(E, '#fffdf6');
  perfilar(E, '#b98f3c', 0.8);
  rellenar('M292 380L302 380L302 387L292 387Z', '#c62828');
  rellenar('M292 387L302 387L302 390C302 393 299 394.6 297 395.6C295 394.6 292 393 292 390Z', '#f1ca62');
  perfilar('M297 381L297 386M294.6 383.4L299.4 383.4', '#ffffff', 1);
}

/** Escudo de la Merced. */
function escudo(pincel) {
  const { recortar, ctx, perfilar } = pincel;
  const S = 'M185 162L215 162L215 184C215 196 207 203 200 207C193 203 185 196 185 184Z';
  recortar(S, () => {
    ctx.fillStyle = '#c62828';
    ctx.fillRect(180, 160, 40, 22);
    ctx.fillStyle = '#f1ca62';
    ctx.fillRect(180, 182, 40, 30);
    ctx.fillStyle = '#c62828';
    for (const bx of [188.4, 194.8, 201.2, 207.6]) ctx.fillRect(bx, 182, 3.2, 30);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(200, 165);
    ctx.lineTo(200, 179.6);
    ctx.moveTo(192.6, 172.2);
    ctx.lineTo(207.4, 172.2);
    ctx.stroke();
    ctx.lineCap = 'round';
  });
  perfilar(S, '#8a6418', 1.2);
  perfilar('M185 182L215 182', '#8a6418', 0.7);
}

/** Escapulario del Sagrado Corazón, sobre el pecho. */
function escapularioDelCorazon(pincel) {
  const { perfilar, rellenar } = pincel;
  perfilar('M188 140C188 152 189 160 190 166M212 140C212 152 211 160 210 166', '#e9dcc0', 1.3);
  const E = 'M187 166L213 166L213 198L187 198Z';
  rellenar(E, '#fffdf6');
  perfilar(E, '#b98f3c', 0.9);
  const h =
    'M200 193C194 188 191 185 191 181.4C191 178.4 193.4 176.6 195.9 176.6C197.8 176.6 199.4 177.8 200 179.4C200.6 177.8 202.2 176.6 204.1 176.6C206.6 176.6 209 178.4 209 181.4C209 185 206 188 200 193Z';
  rellenar(h, '#d42a2a');
  perfilar(h, 'rgba(80,8,8,.75)', 0.6);
  rellenar('M198 177C197 173.6 199 172 200 169C201 172 203 173.6 202 177Z', '#f7b33c');
  perfilar('M200 171.6L200 167.6M198.4 169.2L201.6 169.2', '#7e0f0f', 0.9);
}

/** Escapulario que cuelga de la muñeca, el de Garabandal. */
function escapularioEnLaMuneca(pincel) {
  const { perfilar, rellenar, degradado, cruz } = pincel;
  perfilar('M102 340C100 354 99 364 98 372M112 340C114 354 115 364 116 372', '#e9dcc0', 1.2);
  const E = 'M96 372L118 372L118 398L96 398Z';
  rellenar(
    E,
    degradado(0, 372, 0, 398, [
      [0, '#8a5a36'],
      [1, '#553218'],
    ]),
  );
  perfilar(E, '#2e1808', 0.8);
  cruz(107, 378, 13, '#f3d07c');
}

/** El Niño de pie, de la mano de la Madre, el de Laus. */
function ninoDePie(pincel, adv) {
  const { ctx, esfera, degradado, pies, rellenar, perfilar, rostro } = pincel;
  const cx = 121;
  ctx.strokeStyle = adv.ribete;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(cx, 398, 17.5, 0, VUELTA);
  ctx.stroke();
  esfera(cx, 398, 17, [
    [0, 'rgba(255,244,200,.85)'],
    [1, 'rgba(255,226,150,.25)'],
  ]);
  for (const fx of [cx - 8, cx + 8]) {
    ctx.fillStyle = degradado(0, 522, 0, 531, [
      [0, pies[0]],
      [1, pies[1]],
    ]);
    ctx.beginPath();
    ctx.ellipse(fx, 527, 6, 3.4, 0, 0, VUELTA);
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,92,62,.55)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }
  const tunica = `M${cx - 11} 414C${cx - 14} 450 ${cx - 18} 490 ${cx - 21} 524L${cx + 21} 524C${cx + 18} 490 ${cx + 14} 450 ${cx + 11} 414Q${cx} 407 ${cx - 11} 414Z`;
  rellenar(
    tunica,
    degradado(0, 410, 0, 524, [
      [0, '#ffffff'],
      [1, '#e3d9c2'],
    ]),
  );
  perfilar(tunica, 'rgba(112,96,62,.6)', 0.8);
  for (const d of [`M${cx - 3} 432L${cx - 6} 520`, `M${cx + 6} 432L${cx + 10} 520`])
    perfilar(d, 'rgba(112,96,62,.3)', 2);
  perfilar(`M${cx - 21} 523L${cx + 21} 523`, adv.ribete, 1.6);
  perfilar(`M${cx - 8} 413Q${cx} 419 ${cx + 8} 413`, adv.ribete, 1.2);
  const brazoALaMadre = `M${cx - 10} 421C${cx - 17} 405 ${cx - 19} 385 ${cx - 17} 368L${cx - 11} 369C${cx - 12} 385 ${cx - 10} 402 ${cx - 3} 416Z`;
  rellenar(brazoALaMadre, '#f4eedd');
  perfilar(brazoALaMadre, 'rgba(112,96,62,.6)', 0.7);
  esfera(cx - 14, 364, 4.4, [
    [0, rostro[0]],
    [1, rostro[2]],
  ]);
  const brazoLibre = `M${cx + 9} 420C${cx + 15} 436 ${cx + 16} 452 ${cx + 14} 464L${cx + 9} 463C${cx + 9} 450 ${cx + 7} 436 ${cx + 3} 424Z`;
  rellenar(brazoLibre, '#f4eedd');
  perfilar(brazoLibre, 'rgba(112,96,62,.6)', 0.7);
  esfera(cx + 11.6, 467, 3.8, [
    [0, rostro[0]],
    [1, rostro[2]],
  ]);
  rellenar(`M${cx - 4} 406L${cx + 4} 406L${cx + 5} 415L${cx - 5} 415Z`, rostro[2]);
  esfera(cx, 398, 11.4, [
    [0, rostro[0]],
    [0.7, rostro[1]],
    [1, rostro[2]],
  ]);
  rellenar(
    `M${cx - 11.2} 397C${cx - 12} 388 ${cx - 6.6} 385.4 ${cx} 385.4C${cx + 6.6} 385.4 ${cx + 12} 388 ${cx + 11.2} 397C${cx + 8.6} 392 ${cx + 5} 390 ${cx} 390C${cx - 5} 390 ${cx - 8.6} 392 ${cx - 11.2} 397Z`,
    '#6a4526',
  );
  perfilar(
    `M${cx - 5.4} 397.6Q${cx - 3.7} 398.9 ${cx - 2} 397.6M${cx + 2} 397.6Q${cx + 3.7} 398.9 ${cx + 5.4} 397.6`,
    '#2a170c',
    0.9,
  );
  perfilar(`M${cx - 2.6} 403.4Q${cx} 405.3 ${cx + 2.6} 403.4`, '#bf6a62', 0.9);
}
