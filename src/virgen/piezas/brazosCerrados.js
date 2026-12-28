import { PI, VUELTA, contornoAbertura, contornoManto, espejo } from '../geometria.js';
import { pintarCorazon } from './corazon.js';
import { ninoEnElBrazo, ninoEnElRegazo } from './ninoEnBrazos.js';
import { rosarioDelBrazo, rosarioEnLasManos } from './rosarios.js';

/** Brazos recogidos ante el pecho y lo que sostienen las manos. */
export function pintarBrazosCerrados(pincel, adv) {
  if (adv.nino !== 'brazo' && !adv.orante && !adv.salette) mangas(pincel, adv);
  if (adv.tresRosas) tresRosas(pincel);

  if (adv.corazon) pintarCorazon(pincel, adv);
  else if (adv.crucifijoRojo) crucifijoRojo(pincel);
  else if (adv.salette) brazosDeLaSalette(pincel, adv);
  else if (adv.libro) libro(pincel);
  else if (adv.nino === 'regazo') ninoEnElRegazo(pincel, adv);
  else if (adv.nino === 'brazo') ninoEnElBrazo(pincel, adv);
  else if (adv.orante) orante(pincel, adv);
  else manosJuntas(pincel);

  if (adv.rosario === 'manos') rosarioEnLasManos(pincel);
  else if (adv.rosario) rosarioDelBrazo(pincel, adv);
}

/** Las dos mangas, recogidas ante el pecho. */
function mangas(pincel, adv) {
  const { recortar, ctx, rellenar, degradado, perfilar, pliegueTunica } = pincel;
  /* con el corazón o el crucifijo entre las manos, los brazos se apartan y bajan */
  const dx = adv.corazon ? 9 : 0,
    dy = (adv.corazon ? 14 : 0) + (adv.crucifijoRojo ? 10 : 0);
  const contorno = adv.vestidoEntero ? contornoManto(false) : contornoAbertura(false),
    [clara, oscura] = adv.vestidoEntero ? adv.manto : adv.tunica;
  recortar(contorno, () => {
    for (const lado of [1, -1]) {
      ctx.save();
      ctx.translate(lado * dx, dy);
      const f = lado > 0 ? (d) => d : espejo;
      const antebrazo = f('M262 244C246 232 226 216 210 200L198 222C210 244 228 262 252 272Z'),
        bocamanga = f('M198 222C199 250 206 274 217 288C230 284 242 278 252 272C234 262 216 244 206 226Z');
      rellenar(
        antebrazo,
        degradado(200, 200, 260, 272, [
          [0, clara],
          [1, oscura],
        ]),
      );
      perfilar(antebrazo, `${adv.pliegueTunica}.45)`, 0.8);
      rellenar(
        bocamanga,
        degradado(0, 222, 0, 288, [
          [0, oscura],
          [1, clara],
        ]),
      );
      perfilar(bocamanga, `${adv.pliegueTunica}.5)`, 0.8);
      pliegueTunica(f('M212 204C222 214 236 226 252 238'), 3, 0.26);
      perfilar(f('M204 211C214 224 230 238 246 248'), adv.ribete, 1.2);
      ctx.restore();
    }
  });
}

/** Las tres rosas de la Rosa Mística: blanca, roja y dorada. */
function tresRosas(pincel) {
  const { hoja, rosa } = pincel;
  hoja(186, 174, 2.6);
  hoja(214, 174, 0.54);
  hoja(193, 178, 1.9);
  hoja(207, 178, 1.24);
  hoja(176, 160, 3.5);
  hoja(224, 160, -0.36);
  rosa(182.5, 164.5, 9.6, '#ffffff', '#f1ece2', '#b3a890');
  rosa(217.5, 164.5, 9.6, '#fff2b6', '#f0c44e', '#a2741a');
  rosa(200, 159.5, 10.8, '#ff8f84', '#d42f36', '#780e14');
}

/** El crucifijo rojo de Pontmain, sostenido con las dos manos. */
function crucifijoRojo(pincel) {
  const { ctx, rellenar, perfilar, mano } = pincel;
  for (const [color, grosor] of [
    ['#5e0a0a', 9],
    ['#d32222', 7],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(200, 158);
    ctx.lineTo(200, 262);
    ctx.moveTo(176, 184);
    ctx.lineTo(224, 184);
    ctx.stroke();
    ctx.lineCap = 'round';
  }
  rellenar('M184 148L216 148L216 158L184 158Z', '#fffaf0');
  perfilar('M184 148L216 148L216 158L184 158Z', '#8a6418', 0.6);
  perfilar('M188 153L212 153', '#c62828', 1.6);
  perfilar('M200 176L200 214M190 186L200 190L210 186M200 214L196 232M200 214L204 232', '#7e0f0f', 2.2);
  ctx.fillStyle = '#7e0f0f';
  ctx.beginPath();
  ctx.arc(200, 172.6, 3.4, 0, VUELTA);
  ctx.fill();
  mano(191, 244, PI + 0.5, 1, 0.9);
  mano(209, 244, PI - 0.5, -1, 0.9);
}

/** La Salette: brazos dentro de las mangas, cadena y crucifijo con el martillo y las tenazas. */
function brazosDeLaSalette(pincel, adv) {
  const { rellenar, degradado, perfilar, pliegueTunica, esfera, ctx } = pincel;
  for (const f of [(d) => d, espejo]) {
    const M = f('M166 236C184 226 208 232 230 252L226 272C206 258 186 254 164 260Z');
    rellenar(
      M,
      degradado(0, 228, 0, 272, [
        [0, adv.tunica[0]],
        [1, adv.tunica[1]],
      ]),
    );
    perfilar(M, `${adv.pliegueTunica}.5)`, 0.8);
    pliegueTunica(f('M176 240C192 238 208 244 222 256'), 3, 0.26);
  }
  perfilar('M186 138C188 160 194 176 200 184M214 138C212 160 206 176 200 184', 'rgba(120,84,20,.6)', 2.2);
  perfilar('M186 138C188 160 194 176 200 184M214 138C212 160 206 176 200 184', '#f1ca62', 1.3);
  esfera(200, 200, 30, [
    [0, 'rgba(255,244,196,.9)'],
    [1, 'rgba(255,226,150,0)'],
  ]);
  for (const [color, grosor] of [
    ['#8a6418', 6.4],
    ['#f6d67a', 4.6],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(200, 184);
    ctx.lineTo(200, 222);
    ctx.moveTo(186, 195);
    ctx.lineTo(214, 195);
    ctx.stroke();
    ctx.lineCap = 'round';
  }
  perfilar('M200 190L200 208M195 196L200 198L205 196', '#8a6418', 1.3);
  perfilar('M188 198L188 210', '#6a5236', 1.6);
  perfilar('M184.4 199.4L191.6 199.4', '#4a3a28', 3);
  perfilar(
    'M210 198.6C212.4 202.6 213.8 205.4 214.2 210.6M214.2 198.6C211.8 202.6 210.4 205.4 210 210.6',
    '#4a3a28',
    1.3,
  );
}

/** El libro ceniciento de Tre Fontane, contra el pecho. */
function libro(pincel) {
  const { ctx, perfilar, rellenar, degradado, mano } = pincel;
  ctx.save();
  ctx.translate(200, 214);
  ctx.rotate(-0.1);
  const B = 'M-17 -25L17 -25L17 23L-17 23Z';
  perfilar('M17 -22L19.6 -20L19.6 25.4L-14 25.4L-17 23', 'rgba(250,246,236,.95)', 1.8);
  rellenar(
    B,
    degradado(-17, 0, 17, 0, [
      [0, '#c9c6c0'],
      [1, '#86827c'],
    ]),
  );
  perfilar(B, 'rgba(50,48,44,.7)', 1);
  rellenar('M-17 -25L-12.5 -25L-12.5 23L-17 23Z', 'rgba(60,58,54,.35)');
  for (const [color, grosor] of [
    ['rgba(60,58,54,.6)', 2.6],
    ['#eee9da', 1.5],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.beginPath();
    ctx.moveTo(2, -15);
    ctx.lineTo(2, 7);
    ctx.moveTo(-5, -8);
    ctx.lineTo(9, -8);
    ctx.stroke();
  }
  ctx.restore();
  mano(185, 241, PI + 0.75, 1, 0.9);
  mano(216, 227, PI - 1.2, -1, 0.9);
}

/** Antebrazos alzados y palmas enfrentadas, como en Knock. */
function orante(pincel, adv) {
  const { rellenar, degradado, perfilar, pliegueTunica, mano } = pincel;
  for (const f of [(d) => d, espejo]) {
    const M = f(
      'M222 254C236 250 250 242 251 228L243 192C237 185 226 185 222 192L213 236C213 244 217 250 222 254Z',
    );
    rellenar(
      M,
      degradado(212, 0, 252, 0, [
        [0, adv.tunica[0]],
        [1, adv.tunica[1]],
      ]),
    );
    perfilar(M, `${adv.pliegueTunica}.5)`, 0.8);
    pliegueTunica(f('M232 196C230 214 228 232 226 250'), 3, 0.26);
    perfilar(f('M222 192C227 187 237 187 243 192'), adv.ribete, 1.4);
  }
  mano(232, 188, PI + 0.12, -1, 1.05);
  mano(168, 188, PI - 0.12, 1, 1.05);
}

/** Las manos juntas en oración, algo inclinadas. */
function manosJuntas(pincel) {
  const { ctx, rellenar, degradado, piel, perfilar, lineaPiel } = pincel;
  ctx.save();
  ctx.translate(200, 230);
  ctx.rotate(-0.05);
  ctx.translate(-200, -230);
  const H = 'M190.2 230C188 208 193.6 188 200.2 175C207 188 212 208 209.8 230Q200 235 190.2 230Z';
  rellenar(
    H,
    degradado(189, 0, 211, 0, [
      [0, piel[0]],
      [0.5, piel[1]],
      [1, piel[2]],
    ]),
  );
  perfilar(H, lineaPiel, 0.85);
  perfilar('M200.2 177C199.2 194 199.4 212 200 231', lineaPiel, 0.8);
  perfilar(
    'M195.4 188C194.2 202 194 216 194.6 229M205 188C206.2 202 206.4 216 205.8 229',
    'rgba(150,100,70,.34)',
    0.6,
  );
  perfilar('M191.6 218C195 222 199 223 202.4 221', lineaPiel, 0.8);
  perfilar('M197 181.5Q200.2 179.4 203.4 181.5', 'rgba(255,240,224,.7)', 0.7);
  ctx.restore();
}
