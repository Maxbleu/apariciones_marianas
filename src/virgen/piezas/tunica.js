import { VUELTA, contornoAbertura } from '../geometria.js';

/** Centro, pétalos y borde de una rosa amarilla. */
const ROSA_AMARILLA = ['#fff2b6', '#f0c44e', '#a2741a'];

/** Lo que se ve bajo el manto: la túnica o, si el vestido es entero, solo los zapatos. */
export function pintarTunica(pincel, adv) {
  if (adv.vestidoEntero) zapatos(pincel);
  else tunica(pincel, adv);
}

/** La túnica, por la abertura del manto, con sus pliegues, adornos y pies. */
function tunica(pincel, adv) {
  const { ctx, degradado, degradadoRadial, rellenar, perfilar, recortar, aAmbosLados, pliegueTunica } =
    pincel;
  const abertura = contornoAbertura(adv.manosAbiertas);
  rellenar(
    abertura,
    degradado(0, 136, 0, 544, [
      [0, adv.tunica[0]],
      [1, adv.tunica[1]],
    ]),
  );
  recortar(abertura, () => {
    ctx.fillStyle = degradado(148, 0, 252, 0, [
      [0, 'rgba(255,255,255,.4)'],
      [0.42, 'rgba(255,255,255,0)'],
      [1, `${adv.pliegueTunica}.34)`],
    ]);
    ctx.fillRect(0, 0, 400, 600);
    pliegueTunica('M200 284L200 546', 4);
    aAmbosLados('M214 282C219 360 228 450 238 540', (d) => pliegueTunica(d, 6));
    aAmbosLados('M224 284C232 360 240 450 250 536', (d) => pliegueTunica(d, 4));
    aAmbosLados('M207 284C209 370 213 460 217 544', (d) => pliegueTunica(d, 3, 0.24));
    aAmbosLados('M209 142C214 180 216 226 214 268', (d) => pliegueTunica(d, 4, 0.26));
    if (adv.brocado) brocado(pincel);
    if (adv.escapulario) escapularioLargo(pincel);
    if (adv.salette) delantalYPerlas(pincel);
    if (!adv.manosAbiertas) {
      ctx.fillStyle = degradadoRadial(200, 236, 2, 46, [
        [0, `${adv.pliegueTunica}.36)`],
        [1, `${adv.pliegueTunica}0)`],
      ]);
      ctx.fillRect(150, 196, 100, 90);
    }
    ctx.fillStyle = degradado(0, 134, 0, 168, [
      [0, `${adv.pliegueTunica}.42)`],
      [1, `${adv.pliegueTunica}0)`],
    ]);
    ctx.fillRect(176, 134, 48, 36);
    if (adv.estrellaEnLaTunica) estrellaDeFatima(pincel);
    if (adv.ribeteAncho) {
      perfilar('M148 528Q200 540 252 528', 'rgba(150,110,30,.55)', 7.6);
      perfilar('M148 528Q200 540 252 528', adv.ribete, 6);
    }
    piesYRosas(pincel, adv);
  });
  /* vuelta del forro y ribete en los bordes de la abertura */
  aAmbosLados(
    adv.manosAbiertas
      ? 'M214 136C224 180 232 230 236 272C242 352 250 452 256 535'
      : 'M214 136C222 160 232 190 240 214C244 232 240 256 232 272C238 352 246 452 252 535',
    (d) => {
      perfilar(d, `${adv.pliegue}.25)`, 9);
      perfilar(d, adv.forro, 6.5);
      perfilar(d, adv.ribete, adv.ribeteAncho ? 3.4 : 2);
    },
  );
}

/** Brocado de oro: hileras de almendras. */
function brocado(pincel) {
  const { ctx } = pincel;
  ctx.strokeStyle = 'rgba(196,140,64,.55)';
  ctx.lineWidth = 0.9;
  for (let yy = 160; yy < 536; yy += 30)
    for (let xx = 158 + (((yy / 30) | 0) % 2 ? 12 : 0); xx < 252; xx += 24) {
      ctx.beginPath();
      ctx.moveTo(xx, yy - 5.5);
      ctx.quadraticCurveTo(xx + 5.5, yy, xx, yy + 5.5);
      ctx.quadraticCurveTo(xx - 5.5, yy, xx, yy - 5.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(xx, yy, 0.9, 0, VUELTA);
      ctx.stroke();
    }
}

/** Escapulario pardo del hábito del Carmen, sobre la túnica. */
function escapularioLargo(pincel) {
  const { rellenar, degradado, perfilar, pliegueTunica } = pincel;
  const E = 'M183 150L217 150L222 524L178 524Z';
  rellenar(
    E,
    degradado(0, 150, 0, 524, [
      [0, '#7a4f2e'],
      [1, '#472a16'],
    ]),
  );
  perfilar(E, 'rgba(30,14,4,.6)', 1);
  pliegueTunica('M200 160L200 520', 4, 0.3);
}

/** La Salette: delantal dorado y túnica sembrada de perlas. */
function delantalYPerlas(pincel) {
  const { ctx, rellenar, degradado, perfilar } = pincel;
  const D = 'M176 280L224 280C230 360 238 450 244 532Q200 542 156 532C162 450 170 360 176 280Z';
  rellenar(
    D,
    degradado(0, 280, 0, 540, [
      [0, 'rgba(250,224,140,.95)'],
      [1, 'rgba(214,170,70,.95)'],
    ]),
  );
  perfilar(D, 'rgba(140,100,24,.6)', 0.8);
  for (const d of [
    'M200 284L200 538',
    'M188 284C186 360 182 450 176 534',
    'M212 284C214 360 218 450 224 534',
  ])
    perfilar(d, 'rgba(140,100,24,.4)', 1);
  ctx.fillStyle = 'rgba(255,255,255,.95)';
  ctx.strokeStyle = 'rgba(150,140,120,.6)';
  ctx.lineWidth = 0.3;
  for (let yy = 150; yy < 276; yy += 13)
    for (let xx = 176 + (((yy / 13) | 0) % 2 ? 6 : 0); xx < 228; xx += 12) {
      ctx.beginPath();
      ctx.arc(xx, yy, 1.1, 0, VUELTA);
      ctx.fill();
      ctx.stroke();
    }
}

/** Estrella en la parte baja de la túnica, la de Fátima. */
function estrellaDeFatima(pincel) {
  const { esfera, estrella } = pincel;
  esfera(200, 470, 22, [
    [0, 'rgba(255,236,170,.8)'],
    [1, 'rgba(255,226,150,0)'],
  ]);
  estrella(200, 470, 12, '#b98a30');
  estrella(200, 470, 10.4, '#f3d07c');
  estrella(200, 470, 4.6, '#fff6d6');
}

/** Los pies descalzos que asoman y las rosas que llevan, según la advocación. */
function piesYRosas(pincel, adv) {
  const { ctx, degradado, pies, rosa } = pincel;
  const pie = (cx, giro) => {
    ctx.fillStyle = degradado(0, 532, 0, 542, [
      [0, pies[0]],
      [1, pies[1]],
    ]);
    ctx.beginPath();
    ctx.ellipse(cx, 538.5, 10, 4.8, giro, 0, VUELTA);
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,92,62,.55)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
  };
  pie(187, -0.08);
  if (adv.rosaEnElPie) rosa(186, 536.5, 5.4, ...ROSA_AMARILLA);
  if (adv.rosasEnLosPies) {
    pie(213, 0.08);
    rosa(186, 536, 6, ...ROSA_AMARILLA);
    rosa(214, 536, 6, ...ROSA_AMARILLA);
  }
  if (adv.salette)
    for (const rx of [170, 182, 194, 206, 218, 230])
      rosa(
        rx,
        537 + Math.abs(rx - 200) * -0.05,
        4.4,
        rx % 24 ? '#ffd0d8' : '#fff4f0',
        rx % 24 ? '#e8788a' : '#f2c9a0',
        '#9a3a4c',
      );
}

/** Vestido entero, sin abertura: asoman los zapatos azules con lazo de oro. */
function zapatos(pincel) {
  const { ctx, degradado, estrella } = pincel;
  for (const fx of [186, 214]) {
    ctx.fillStyle = degradado(0, 532, 0, 543, [
      [0, '#3d5fd6'],
      [1, '#12247a'],
    ]);
    ctx.beginPath();
    ctx.ellipse(fx, 538, 10, 5, 0, 0, VUELTA);
    ctx.fill();
    ctx.strokeStyle = 'rgba(2,6,46,.6)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
    estrella(fx, 536.6, 3.4, '#f3d07c');
  }
}
