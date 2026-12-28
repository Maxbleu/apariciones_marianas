import { VUELTA } from '../geometria.js';
import { CORONA_REAL } from './corona.js';

/**
 * El Niño Jesús, sentado. Se dibuja en torno al punto (232, 250) y quien lo llama lo lleva a su sitio.
 * @param {object} opciones
 * @param {'paloma'|'oro'|'orbe'} [opciones.objeto] lo que lleva en la mano: paloma blanca, paloma de oro u orbe
 * @param {boolean} [opciones.corona] si va coronado
 */
export function dibujarNino(pincel, adv, { objeto, corona }) {
  const { ctx, esfera, rellenar, degradado, recortar, pliegueTunica, perfilar, piel, rostro, mano } = pincel;
  ctx.strokeStyle = adv.ribete;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(232, 220, 15.5, 0, VUELTA);
  ctx.stroke();
  esfera(232, 220, 15, [
    [0, 'rgba(255,244,200,.85)'],
    [1, 'rgba(255,226,150,.25)'],
  ]);
  const tunica =
    'M213 262C211 246 219 236 232 236C245 236 251 246 250 260C251 276 247 290 242 298L217 298C213 286 213 274 213 262Z';
  rellenar(
    tunica,
    degradado(0, 236, 0, 298, [
      [0, '#ffffff'],
      [1, '#e3d9c2'],
    ]),
  );
  recortar(tunica, () => {
    ctx.fillStyle = degradado(212, 0, 252, 0, [
      [0, 'rgba(255,255,255,.3)'],
      [0.5, 'rgba(255,255,255,0)'],
      [1, 'rgba(112,96,62,.34)'],
    ]);
    ctx.fillRect(208, 232, 48, 70);
    pliegueTunica('M228 250C226 268 226 284 228 298', 3);
    pliegueTunica('M238 252C240 270 240 284 238 298', 3);
  });
  perfilar(tunica, 'rgba(112,96,62,.6)', 0.8);
  perfilar('M224 238Q232 244 240 238', adv.ribete, 1.3);
  perfilar('M217 298L242 298', adv.ribete, 1.6);
  rellenar('M228 228L236 228L237 239L227 239Z', adv.piel ? piel[2] : '#e4bf9b');
  esfera(232, 220, 10.6, [
    [0, rostro[0]],
    [0.7, rostro[1]],
    [1, rostro[2]],
  ]);
  rellenar(
    'M221.6 219C221 211 225.6 208.6 232 208.6C238.4 208.6 243 211 242.4 219C240 214.4 236.6 212.6 232 212.6C227.4 212.6 224 214.4 221.6 219Z',
    '#6a4526',
  );
  perfilar('M227 219.6Q228.6 220.8 230.2 219.6M233.8 219.6Q235.4 220.8 237 219.6', '#2a170c', 0.9);
  perfilar('M229.6 225Q232 226.8 234.4 225', '#bf6a62', 0.9);
  for (const qx of [226.4, 237.6])
    esfera(qx, 223.4, 3, [
      [0, 'rgba(228,128,118,.34)'],
      [1, 'rgba(228,128,118,0)'],
    ]);
  /* un brazo hacia la Madre y el otro hacia fuera, con la paloma o el orbe */
  rellenar('M217 258C210 256 206 258 203 262L205 268C209 265 213 265 218 267Z', '#f4eedd');
  perfilar('M217 258C210 256 206 258 203 262L205 268C209 265 213 265 218 267', 'rgba(112,96,62,.6)', 0.7);
  mano(202, 262, 1.9, 1, 0.42);
  rellenar('M246 262C252 260 256 262 259 266L257 272C253 269 249 269 245 270Z', '#f4eedd');
  perfilar('M246 262C252 260 256 262 259 266L257 272C253 269 249 269 245 270', 'rgba(112,96,62,.6)', 0.7);
  if (objeto === 'orbe') orbe(pincel);
  else if (objeto) paloma(pincel, objeto === 'oro');
  if (corona) coronaDelNino(pincel);
}

/** Orbe de oro con su cruz. */
function orbe(pincel) {
  const { ctx, esfera, cruz } = pincel;
  esfera(263, 264, 6.6, [
    [0, '#fff6d2'],
    [0.6, '#f1ca62'],
    [1, '#a2741a'],
  ]);
  ctx.strokeStyle = 'rgba(110,78,18,.7)';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.arc(263, 264, 6.6, 0, VUELTA);
  ctx.stroke();
  cruz(263, 248.4, 9, '#f6d67a');
}

/** Paloma o pajarito posado en la mano. */
function paloma(pincel, deOro) {
  const { ctx, rellenar, perfilar } = pincel;
  const cuerpo = deOro ? '#f6d67a' : '#ffffff',
    linea = deOro ? 'rgba(120,84,10,.8)' : 'rgba(90,90,110,.7)';
  ctx.fillStyle = cuerpo;
  ctx.strokeStyle = linea;
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.ellipse(264, 262, 7, 4.4, -0.3, 0, VUELTA);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(270, 256.4, 2.8, 0, VUELTA);
  ctx.fill();
  ctx.stroke();
  rellenar('M272.6 256L276 256.8L272.6 258Z', '#e0a23c');
  rellenar('M258 262C260 256 266 255 270 259C266 260 262 262 258 262Z', deOro ? '#e2b450' : '#e9edf6');
  perfilar('M258 262C260 256 266 255 270 259', linea, 0.6);
  rellenar('M257.6 263L250.6 268L258.6 266Z', cuerpo);
  ctx.fillStyle = '#2a170c';
  ctx.beginPath();
  ctx.arc(270.8, 255.8, 0.55, 0, VUELTA);
  ctx.fill();
}

/** Corona pequeña, con la misma forma que la de la Madre. */
function coronaDelNino(pincel) {
  const { ctx, rellenar, degradado, perfilar } = pincel;
  ctx.save();
  ctx.translate(232, 211.5);
  ctx.scale(0.5, 0.5);
  ctx.translate(-200, -66);
  rellenar(
    CORONA_REAL,
    degradado(0, 40, 0, 66, [
      [0, '#fff3c0'],
      [0.5, '#f1ca62'],
      [1, '#b5862a'],
    ]),
  );
  perfilar(CORONA_REAL, '#8a6418', 1.2);
  ctx.restore();
}
