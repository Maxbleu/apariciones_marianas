/** Radianes que mide un grado. */
export const GRADO = Math.PI / 180;

/** Limita un valor entre un mínimo y un máximo. */
export const acotar = (valor, minimo, maximo) => Math.min(maximo, Math.max(minimo, valor));

/** Paso suave de 0 a 1 mientras x va de a a b; también vale con a mayor que b. */
export const suavizar = (a, b, x) => {
  const t = acotar((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Curva de entrada y salida de una animación: arranca despacio y frena al final. */
export const acelerarYFrenar = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Lleva un ángulo al intervalo de −π a π: la diferencia entre dos longitudes por el camino corto. */
export const enVuelta = (angulo) =>
  ((((angulo + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
