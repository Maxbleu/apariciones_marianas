import { PI, VUELTA } from '../geometria.js';

/**
 * El Corazón de María entre las manos: rodeado de espinas (Fátima), de oro (Beauraing)
 * o traspasado por siete espadas (Dolores).
 */
export function pintarCorazon(pincel, adv) {
  const { rellenar, degradado, degradadoRadial, perfilar, mano } = pincel;
  const dorado = adv.corazon === 'dorado';
  resplandor(pincel);
  const contorno =
    'M200 208C187 197 181 190 181 182.5C181 176 186 172 191.5 172C195.5 172 198.8 174.6 200 178C201.2 174.6 204.5 172 208.5 172C214 172 219 176 219 182.5C219 190 213 197 200 208Z';
  if (!dorado)
    rellenar(
      'M194.5 174C191.6 165 197 161 200 152C203 161 208.4 165 205.5 174C203 170.6 197 170.6 194.5 174Z',
      degradado(0, 152, 0, 175, [
        [0, '#fff6c0'],
        [0.55, '#f7b33c'],
        [1, '#e2622a'],
      ]),
    );
  rellenar(
    contorno,
    dorado
      ? degradadoRadial(194, 181, 1, 25, [
          [0, '#fffbe0'],
          [0.5, '#f6cf5e'],
          [1, '#b88420'],
        ])
      : degradadoRadial(194, 181, 1, 25, [
          [0, '#ff8a78'],
          [0.55, '#d42a2a'],
          [1, '#861010'],
        ]),
  );
  perfilar(contorno, dorado ? 'rgba(120,84,10,.75)' : 'rgba(80,8,8,.75)', 0.8);
  if (adv.corazon === 'inmaculado') coronaDeEspinas(pincel);
  perfilar('M187.6 179C189 176.4 191.4 175.4 193.6 176', 'rgba(255,220,210,.8)', 1.1);
  if (adv.corazon === 'traspasado') sieteEspadas(pincel);
  mano(187, 236, PI + 0.5, 1, 0.92);
  mano(213, 236, PI - 0.5, -1, 0.92);
}

/** Resplandor y rayos tras el corazón. */
function resplandor(pincel) {
  const { esfera, ctx } = pincel;
  esfera(200, 188, 40, [
    [0, 'rgba(255,238,176,.95)'],
    [1, 'rgba(255,220,130,0)'],
  ]);
  ctx.strokeStyle = 'rgba(255,226,140,.95)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 24; i++) {
    const a = (i * VUELTA) / 24,
      r0 = 20,
      r1 = i % 2 ? 28 : 36;
    ctx.beginPath();
    ctx.moveTo(200 + Math.cos(a) * r0, 188 + Math.sin(a) * r0);
    ctx.lineTo(200 + Math.cos(a) * r1, 188 + Math.sin(a) * r1);
    ctx.stroke();
  }
}

/** Corona de espinas ceñida al corazón. */
function coronaDeEspinas(pincel) {
  const { ctx } = pincel;
  ctx.strokeStyle = '#4e3216';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.ellipse(200, 188.5, 20.5, 5.2, 0, 0.1, PI - 0.1);
  ctx.stroke();
  ctx.lineWidth = 0.9;
  for (let i = 0; i < 9; i++) {
    const a = 0.25 + (i * (PI - 0.5)) / 8,
      ex = 200 + Math.cos(a) * 20.5,
      ey = 188.5 + Math.sin(a) * 5.2;
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex + Math.cos(a) * 2.5 + (i % 2 ? 1.6 : -1.6), ey + 3.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex + (i % 2 ? -1.8 : 1.8), ey - 2.8);
    ctx.stroke();
  }
}

/** Las siete espadas de los dolores, clavadas desde fuera. */
function sieteEspadas(pincel) {
  const { ctx, esfera } = pincel;
  /* ángulo de cada espada */
  for (const a of [PI - 0.82, PI - 0.36, PI + 0.1, PI + 0.56, -0.6, -0.1, 0.42]) {
    const ca = Math.cos(a),
      sa = Math.sin(a),
      /* punto a distancia r del centro y desviado o hacia un lado */
      q = (r, o = 0) => [200 + ca * r - sa * o, 187 + sa * r + ca * o];
    /* hoja */
    for (const [color, grosor] of [
      ['rgba(60,66,84,.9)', 3.4],
      ['#e8ecf4', 2],
    ]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = grosor;
      ctx.beginPath();
      ctx.moveTo(...q(8));
      ctx.lineTo(...q(40));
      ctx.stroke();
    }
    /* empuñadura */
    for (const [color, grosor] of [
      ['#8a6418', 3.4],
      ['#f1ca62', 2],
    ]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = grosor;
      ctx.beginPath();
      ctx.moveTo(...q(40, -5.5));
      ctx.lineTo(...q(40, 5.5));
      ctx.moveTo(...q(40));
      ctx.lineTo(...q(48));
      ctx.stroke();
    }
    const [px, py] = q(49.6);
    esfera(px, py, 2.3, [
      [0, '#fff3c0'],
      [1, '#b5862a'],
    ]);
  }
}
