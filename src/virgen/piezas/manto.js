import { CAPUCHA, contornoManto, crearAzar, simetrico } from '../geometria.js';

/** El manto: color, sombras, pliegues, ribete y estrellas. */
export function pintarManto(pincel, adv) {
  const { rellenar, degradado, recortar, ctx, aAmbosLados, pliegue, perfilar, estrella } = pincel;
  const manto = contornoManto(adv.manosAbiertas);
  rellenar(
    manto,
    degradado(0, 36, 0, 544, [
      [0, adv.manto[0]],
      [0.4, adv.manto[1]],
      [1, adv.manto[2]],
    ]),
  );
  recortar(manto, () => {
    ctx.fillStyle = degradado(100, 0, 300, 0, [
      [0, 'rgba(255,255,255,.26)'],
      [0.3, 'rgba(255,255,255,.04)'],
      [0.62, 'rgba(0,0,30,0)'],
      [1, adv.sombra],
    ]);
    ctx.fillRect(0, 0, 400, 600);
    if (!adv.manosAbiertas) {
      aAmbosLados('M262 150C272 216 270 300 284 524', (d) => pliegue(d, 10));
      aAmbosLados('M250 286C256 360 264 450 272 538', (d) => pliegue(d, 9));
      aAmbosLados('M276 290C278 360 284 440 292 518', (d) => pliegue(d, 6, 0.4));
      aAmbosLados('M244 140C256 160 264 186 268 216', (d) => pliegue(d, 6, 0.4));
      aAmbosLados('M240 60C244 84 244 110 252 130', (d) => pliegue(d, 5, 0.3));
      aAmbosLados('M240 300C244 380 250 460 256 540', (d) => pliegue(d, 5, 0.35));
    } else {
      aAmbosLados('M264 146C280 190 292 240 300 300', (d) => pliegue(d, 8));
      aAmbosLados('M298 330C294 400 294 460 298 520', (d) => pliegue(d, 9));
      aAmbosLados('M280 336C276 400 278 470 282 532', (d) => pliegue(d, 7));
      aAmbosLados('M262 330C260 400 264 470 268 538', (d) => pliegue(d, 8));
      aAmbosLados('M246 150C258 196 270 250 280 316', (d) => pliegue(d, 6, 0.4));
      aAmbosLados('M240 60C244 84 244 110 252 130', (d) => pliegue(d, 5, 0.3));
      aAmbosLados('M244 330C246 400 250 470 256 540', (d) => pliegue(d, 5, 0.35));
    }
    /* ribete dorado, con filete de puntos; el ancho lleva además una línea a cada lado */
    const ancho = adv.ribeteAncho ? 13 : adv.ribeteFino ? 3.4 : 8;
    perfilar(manto, `${adv.pliegue}.3)`, ancho + 3);
    perfilar(manto, adv.ribete, ancho);
    if (!adv.ribeteFino) {
      ctx.setLineDash([0.1, 6.5]);
      perfilar(manto, adv.manto[0] === '#ffffff' ? 'rgba(150,110,30,.75)' : 'rgba(255,248,214,.9)', 1.5);
      ctx.setLineDash([]);
    }
    if (adv.ribeteAncho) {
      perfilar(manto, 'rgba(150,110,30,.55)', ancho + 0.8);
      perfilar(manto, adv.ribete, ancho - 0.6);
      ctx.setLineDash([0.1, 6.5]);
      perfilar(manto, 'rgba(150,110,30,.75)', 1.5);
      ctx.setLineDash([]);
    }
    if (adv.estrellas) {
      const azar = crearAzar(11);
      for (let i = 0; i < 60; i++) {
        const sx = 106 + azar() * 188,
          sy = 60 + azar() * 456;
        if (!adv.vestidoEntero && sx > 160 && sx < 240) continue;
        estrella(sx, sy, 2.8 + azar() * 1.8, 'rgba(252,220,132,.96)');
      }
    }
  });
}

/** Velo aparte del manto: el de las figuras de manos abiertas y el velo negro de Pontmain. */
export function pintarVelo(pincel, adv) {
  const { ctx, rellenar, degradado, recortar, aAmbosLados, pliegueTunica, perfilar } = pincel;
  const contorno = simetrico(36, [
    ...CAPUCHA,
    [264, 150, 260, 168, 250, 180],
    [236, 170, 222, 152, 214, 137],
    [210, 137, 204, 137, 200, 137],
  ]);
  ctx.save();
  ctx.translate(200, 128);
  ctx.rotate(-0.04);
  ctx.translate(-200, -128);
  rellenar(
    contorno,
    adv.veloNegro
      ? degradado(0, 36, 0, 180, [
          [0, '#3a3a46'],
          [1, '#0c0c12'],
        ])
      : degradado(
          0,
          36,
          0,
          180,
          adv.velo
            ? [
                [0, adv.velo[0]],
                [1, adv.velo[1]],
              ]
            : [
                [0, '#ffffff'],
                [1, '#e4dccb'],
              ],
        ),
  );
  recortar(contorno, () => {
    ctx.fillStyle = degradado(150, 0, 250, 0, [
      [0, `rgba(255,255,255,${adv.veloNegro ? 0.14 : 0.3})`],
      [0.5, 'rgba(255,255,255,0)'],
      [1, adv.veloNegro ? 'rgba(0,0,0,.4)' : 'rgba(104,96,90,.3)'],
    ]);
    ctx.fillRect(0, 0, 400, 200);
    aAmbosLados('M236 62C242 92 244 120 256 146', (d) => pliegueTunica(d, 6));
    aAmbosLados('M228 140C236 152 244 164 250 176', (d) => pliegueTunica(d, 4));
  });
  perfilar(contorno, adv.ribete, 1.8);
  ctx.restore();
}
