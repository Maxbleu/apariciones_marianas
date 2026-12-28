import { ALTO, ANCHO, PI, VUELTA, espejo } from './geometria.js';

/**
 * Prepara un lienzo nuevo y reúne las herramientas con las que se dibuja una advocación.
 *
 * Los trazados se dan como texto SVG («M200 36C230 36…»), los degradados como listas de
 * [posición, color] y los colores que admiten transparencia como prefijo sin cerrar («rgba(5,14,80,»),
 * para completar el alfa en cada uso.
 *
 * @param {object} adv advocación del catálogo
 * @param {number} escala píxeles por unidad de dibujo
 */
export function crearPincel(adv, escala) {
  const lienzo = document.createElement('canvas');
  lienzo.width = ANCHO * escala;
  lienzo.height = ALTO * escala;
  const ctx = lienzo.getContext('2d');
  ctx.scale(escala, escala);
  ctx.lineJoin = ctx.lineCap = 'round';

  const trazo = (d) => new Path2D(d);

  /* ---- degradados ---- */

  const conPasos = (degradado, pasos) => {
    pasos.forEach(([posicion, color]) => degradado.addColorStop(posicion, color));
    return degradado;
  };
  const degradado = (x0, y0, x1, y1, pasos) => conPasos(ctx.createLinearGradient(x0, y0, x1, y1), pasos);
  const degradadoRadial = (cx, cy, r0, r1, pasos) =>
    conPasos(ctx.createRadialGradient(cx, cy, r0, cx, cy, r1), pasos);

  /* ---- trazados ---- */

  const rellenar = (d, relleno) => {
    ctx.fillStyle = relleno;
    ctx.fill(trazo(d));
  };
  const perfilar = (d, color, grosor) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = grosor;
    ctx.stroke(trazo(d));
  };
  /** Trazo de bordes suaves: varias pasadas cada vez más finas. */
  const difuminar = (d, color, alfa, grosor, pasadas = 6) => {
    for (let i = pasadas; i > 0; i--) {
      ctx.strokeStyle = `${color}${(alfa / pasadas).toFixed(3)})`;
      ctx.lineWidth = (grosor * i) / pasadas;
      ctx.stroke(trazo(d));
    }
  };
  /** Dibuja dentro de un contorno. */
  const recortar = (d, dibujar) => {
    ctx.save();
    ctx.clip(trazo(d));
    dibujar();
    ctx.restore();
  };
  /** Repite un trazado en los dos lados de la figura. */
  const aAmbosLados = (d, dibujar) => {
    dibujar(d);
    dibujar(espejo(d));
  };

  /* ---- telas ---- */

  /** Pliegue del manto: sombra, línea y brillo al lado. */
  const pliegue = (d, grosor = 8, alfa = 0.55) => {
    difuminar(d, adv.pliegue, alfa, grosor);
    perfilar(d, `${adv.pliegue}.45)`, 0.8);
    ctx.save();
    ctx.translate(-grosor * 0.42, 0);
    difuminar(d, adv.brillo, 0.3, grosor * 0.7, 4);
    ctx.restore();
  };
  /** Pliegue de la túnica, más fino y sin brillo. */
  const pliegueTunica = (d, grosor = 5, alfa = 0.32) => {
    difuminar(d, adv.pliegueTunica, alfa, grosor);
    perfilar(d, `${adv.pliegueTunica}.38)`, 0.7);
  };

  /* ---- figuras sueltas ---- */

  const esfera = (cx, cy, r, pasos) => {
    ctx.fillStyle = degradadoRadial(cx, cy, 0, r, pasos);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, VUELTA);
    ctx.fill();
  };
  /** Estrella de cuatro puntas. */
  const estrella = (cx, cy, r, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4 - PI / 2,
        q = i % 2 ? r * 0.36 : r;
      ctx.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q);
    }
    ctx.closePath();
    ctx.fill();
  };
  /** Cruz latina que cuelga del punto dado. */
  const cruz = (cx, cy, alto, color) => {
    for (const [c, grosor] of [
      ['rgba(110,78,18,.6)', 3],
      [color, 2.2],
    ]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = grosor;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy + alto);
      ctx.moveTo(cx - alto * 0.34, cy + alto * 0.32);
      ctx.lineTo(cx + alto * 0.34, cy + alto * 0.32);
      ctx.stroke();
    }
  };
  /** Rosa abierta, de tres tonos: centro, pétalos y borde. */
  const rosa = (cx, cy, r, centro, petalos, borde) => {
    esfera(cx, cy, r, [
      [0, centro],
      [0.65, petalos],
      [1, borde],
    ]);
    ctx.strokeStyle = borde;
    ctx.lineWidth = 0.6;
    for (let i = 0; i < 5; i++) {
      const a = (i * VUELTA) / 5 + 0.3;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r * 0.44, cy + Math.sin(a) * r * 0.44, r * 0.6, a - 1.15, a + 1.15);
      ctx.stroke();
    }
    ctx.beginPath();
    for (let t = 0; t < 8; t += 0.3) {
      const rr = r * 0.075 * t,
        a = t * 1.5;
      ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    ctx.stroke();
  };
  const hoja = (cx, cy, giro, tamano = 1) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(giro);
    ctx.scale(tamano, tamano);
    ctx.fillStyle = '#5f8f4a';
    ctx.strokeStyle = '#2f5a2a';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(4, -4, 9, 0);
    ctx.quadraticCurveTo(4, 4, 0, 0);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };
  /** Cuentas de un rosario, una por punto. */
  const cuentas = (puntos, color, r = 1.6) => {
    ctx.fillStyle = color;
    ctx.strokeStyle = 'rgba(110,78,18,.55)';
    ctx.lineWidth = 0.4;
    for (const [cx, cy] of puntos) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, VUELTA);
      ctx.fill();
      ctx.stroke();
    }
  };
  /** Lágrima o gota de agua. */
  const lagrima = (cx, cy, s) => {
    const T = `M${cx} ${cy - 3.4 * s}C${cx + 1.9 * s} ${cy - 0.4 * s} ${cx + 1.7 * s} ${cy + 1.9 * s} ${cx} ${cy + 2 * s}C${cx - 1.7 * s} ${cy + 1.9 * s} ${cx - 1.9 * s} ${cy - 0.4 * s} ${cx} ${cy - 3.4 * s}Z`;
    rellenar(T, 'rgba(226,240,255,.96)');
    perfilar(T, 'rgba(70,110,190,.75)', 0.5);
  };

  /* ---- piel ---- */

  const piel = adv.piel || ['#f8e0c6', '#ecc9a6', '#d6a983'],
    lineaPiel = adv.piel ? 'rgba(70,40,24,.62)' : 'rgba(136,88,58,.62)',
    rostro = adv.piel || ['#fae4cc', '#f0d0ae', '#dbb08a'],
    pies = adv.piel ? [piel[1], piel[2]] : ['#f3d6b8', '#d9ae88'];

  /**
   * Mano abierta, con la palma en el punto dado y los dedos hacia abajo.
   * @param {number} lado 1 o −1: hacia dónde queda el pulgar
   */
  const mano = (cx, cy, giro, lado, tamano = 1) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(giro);
    ctx.scale(lado * tamano, tamano);
    ctx.fillStyle = degradado(-7, 0, 8, 0, [
      [0, piel[0]],
      [1, piel[2]],
    ]);
    ctx.strokeStyle = lineaPiel;
    ctx.lineWidth = 0.7;
    /* palma y cuatro dedos */
    ctx.beginPath();
    ctx.moveTo(-6, -7);
    ctx.bezierCurveTo(-7, 1, -6.6, 7, -5, 11);
    ctx.lineTo(-4.5, 20);
    ctx.quadraticCurveTo(-3.3, 22.2, -2.1, 20);
    ctx.lineTo(-1.6, 12);
    ctx.lineTo(-0.9, 22.6);
    ctx.quadraticCurveTo(0.4, 24.8, 1.6, 22.6);
    ctx.lineTo(2, 12);
    ctx.lineTo(2.8, 21.6);
    ctx.quadraticCurveTo(4, 23.8, 5.2, 21.6);
    ctx.lineTo(5.2, 11.6);
    ctx.lineTo(6.2, 18);
    ctx.quadraticCurveTo(7.4, 19.6, 8.2, 17.8);
    ctx.bezierCurveTo(8.4, 9, 7.6, -1, 6, -7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    /* pulgar */
    ctx.beginPath();
    ctx.moveTo(-6, -1);
    ctx.bezierCurveTo(-11, 2, -12.6, 7, -11.6, 11.6);
    ctx.quadraticCurveTo(-9.6, 13, -8.6, 10.6);
    ctx.bezierCurveTo(-8.6, 7, -7.4, 5, -5.6, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  return {
    lienzo,
    escala,
    ctx,
    trazo,
    degradado,
    degradadoRadial,
    rellenar,
    perfilar,
    recortar,
    aAmbosLados,
    pliegue,
    pliegueTunica,
    esfera,
    estrella,
    cruz,
    rosa,
    hoja,
    cuentas,
    lagrima,
    piel,
    lineaPiel,
    rostro,
    pies,
    mano,
  };
}
