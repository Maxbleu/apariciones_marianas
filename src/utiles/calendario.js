import { FIESTAS, IMAGEN_DEL_CORAZON, IMAGEN_HABITUAL } from '../datos/fiestas.js';

const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];
const SABADO = 6;

/** Fecha como se dice: «13 de mayo». */
export const textoDeFecha = (fecha) => `${fecha.getDate()} de ${MESES[fecha.getMonth()]}`;

const mismoDia = (a, b) => a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** Domingo de Pascua de un año, con el algoritmo gregoriano de Meeus, Jones y Butcher. */
function pascua(anio) {
  const a = anio % 19,
    b = Math.floor(anio / 100),
    c = anio % 100,
    d = Math.floor(b / 4),
    e = b % 4,
    f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4),
    k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451),
    n = h + l - 7 * m + 114;
  return new Date(anio, Math.floor(n / 31) - 1, (n % 31) + 1);
}

/** Inmaculado Corazón de María: sábado siguiente al Sagrado Corazón, 69 días después de Pascua. */
function inmaculadoCorazon(anio) {
  const fecha = pascua(anio);
  fecha.setDate(fecha.getDate() + 69);
  return fecha;
}

/**
 * Fiesta que se celebra en una fecha.
 * @param {Date} fecha
 * @returns {{imagen: string, nombre: string} | null}
 */
export function fiestaDe(fecha) {
  const anio = fecha.getFullYear();
  if (mismoDia(fecha, inmaculadoCorazon(anio)))
    return { imagen: IMAGEN_DEL_CORAZON, nombre: 'Inmaculado Corazón de María' };

  const fiestas = FIESTAS.filter((f) => f.mes === fecha.getMonth() + 1 && f.dia === fecha.getDate());
  if (fiestas.length) {
    /* si dos fiestas caen el mismo día, se alternan por años */
    const { imagen, nombre } = fiestas[(anio + 1) % fiestas.length];
    return { imagen, nombre };
  }

  if (fecha.getDay() === SABADO && fecha.getDate() <= 7)
    return { imagen: IMAGEN_DEL_CORAZON, nombre: 'Primer sábado de mes, devoción al Inmaculado Corazón' };

  return null;
}

/**
 * Todos los días señalados del año, por orden, para la lista de la ventana de información.
 * @param {Date} hoy
 * @returns {{cuando: string, nombre: string, imagen: string, esHoy: boolean}[]}
 */
export function diasSenalados(hoy) {
  const anio = hoy.getFullYear();
  const clave = (mes, dia) => mes * 100 + dia;
  const claveDeHoy = clave(hoy.getMonth() + 1, hoy.getDate());

  /* la fiesta movible se da con su próxima fecha */
  let corazon = inmaculadoCorazon(anio);
  if (corazon < new Date(anio, hoy.getMonth(), hoy.getDate())) corazon = inmaculadoCorazon(anio + 1);

  return [
    ...[
      ...FIESTAS.map(({ mes, dia, imagen, nombre }) => ({
        orden: clave(mes, dia),
        cuando: `${dia} de ${MESES[mes - 1]}`,
        nombre,
        imagen,
      })),
      {
        orden: clave(corazon.getMonth() + 1, corazon.getDate()),
        cuando: `${textoDeFecha(corazon)} de ${corazon.getFullYear()} (sábado tras el Sagrado Corazón)`,
        nombre: 'Inmaculado Corazón de María',
        imagen: IMAGEN_DEL_CORAZON,
      },
    ].sort((a, b) => a.orden - b.orden),
    {
      orden: 0,
      cuando: 'Primer sábado de cada mes',
      nombre: 'Devoción al Inmaculado Corazón',
      imagen: IMAGEN_DEL_CORAZON,
    },
    {
      orden: 0,
      cuando: 'Resto del año',
      nombre: 'La Mujer vestida de sol, del Apocalipsis',
      imagen: IMAGEN_HABITUAL,
    },
  ].map(({ orden, ...dia }) => ({ ...dia, esHoy: orden === claveDeHoy }));
}
