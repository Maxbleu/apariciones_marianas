import { VUELTA } from '../geometria.js';

/** Altura del cinto en el dibujo. */
const TALLE = 272;

/** Cinto con lazada, cordón sencillo o cinta negra, según la advocación. */
export function pintarCinto(pincel, adv) {
  if (adv.lazada) cintoConLazada(pincel, adv);
  else if (!adv.sinCordon) cordonSencillo(pincel, adv);
  if (adv.cintaNegra) cintaNegra(pincel);
  if (adv.cordon) cordonConEsfera(pincel);
}

/** Extremos izquierdo y derecho del cinto: la abertura del manto es más ancha con los brazos extendidos. */
const extremos = (adv) => (adv.manosAbiertas ? [165, 235] : [169, 231]);

function cintoConLazada(pincel, adv) {
  const { degradado, rellenar, ctx } = pincel;
  const y0 = TALLE,
    [a, b] = extremos(adv),
    color = (y) =>
      degradado(0, y0 - 6, 0, y, [
        [0, adv.cinto[0]],
        [1, adv.cinto[1]],
      ]);
  /* la vuelta a la cintura y las dos caídas */
  rellenar(
    `M${a} ${y0 - 6}Q200 ${y0 + 3} ${b} ${y0 - 6}L${b} ${y0 + 5}Q200 ${y0 + 14} ${a} ${y0 + 5}Z`,
    color(y0 + 14),
  );
  rellenar(
    `M196 ${y0 + 7}C191 ${y0 + 52} 194 ${y0 + 100} 187 ${y0 + 150}L198 ${y0 + 154}C202 ${y0 + 100} 201 ${y0 + 52} 203 ${y0 + 8}Z`,
    color(y0 + 154),
  );
  rellenar(
    `M201 ${y0 + 7}C206 ${y0 + 46} 211 ${y0 + 84} 214 ${y0 + 124}L204 ${y0 + 128}C204 ${y0 + 88} 201 ${y0 + 48} 198 ${y0 + 8}Z`,
    color(y0 + 128),
  );
  /* el nudo */
  ctx.fillStyle = adv.cinto[0];
  ctx.beginPath();
  ctx.ellipse(200, y0 + 4, 6.5, 5.4, 0, 0, VUELTA);
  ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,8,.4)';
  ctx.lineWidth = 0.7;
  ctx.stroke();
}

function cordonSencillo({ perfilar }, adv) {
  const [a, b] = extremos(adv),
    cordon = `M${a} ${TALLE - 2}Q200 ${TALLE + 7} ${b} ${TALLE - 2}`;
  perfilar(cordon, 'rgba(120,84,20,.5)', 3.4);
  perfilar(cordon, adv.cinto[0], 2.2);
}

/** Cinta negra anudada en alto, la de Guadalupe. */
function cintaNegra(pincel) {
  const { ctx, degradado, rellenar } = pincel;
  const N = degradado(0, 236, 0, 290, [
    [0, '#3c2d33'],
    [1, '#120c10'],
  ]);
  rellenar('M172 240Q200 249 228 240L228 249Q200 258 172 249Z', N);
  rellenar('M196 250L188 286L197 290L202 252Z', N);
  rellenar('M204 250L212 286L203 290L198 252Z', N);
  ctx.fillStyle = '#2a1e24';
  ctx.beginPath();
  ctx.ellipse(200, 249, 5.4, 4.4, 0, 0, VUELTA);
  ctx.fill();
}

/** Cordón de oro que cuelga del cuello con una esfera de luz, el de Fátima. */
function cordonConEsfera(pincel) {
  const { perfilar, esfera } = pincel;
  for (const [color, grosor] of [
    ['rgba(120,84,20,.55)', 2.6],
    ['#f1ca62', 1.6],
  ])
    perfilar('M189 140C192 200 197 270 200 332M211 140C208 200 203 270 200 332', color, grosor);
  esfera(200, 339, 14, [
    [0, 'rgba(255,246,200,.9)'],
    [1, 'rgba(255,230,150,0)'],
  ]);
  esfera(200, 339, 6.4, [
    [0, '#fff8dc'],
    [0.6, '#f3d07c'],
    [1, '#b98a30'],
  ]);
}
