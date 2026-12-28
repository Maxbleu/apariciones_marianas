import { useEffect, useState } from 'react';
import { IMAGEN_HABITUAL } from '../datos/fiestas.js';
import { fiestaDe, textoDeFecha } from '../utiles/calendario.js';

/** Cada cuánto se mira si ha cambiado el día, en milisegundos. */
const COMPROBACION = 60000;

const conMayuscula = (texto) => texto[0].toUpperCase() + texto.slice(1);

/**
 * Qué imagen de la Virgen toca hoy según el calendario, y la vista previa de otros días.
 *
 * @returns {{
 *   hoy: Date,
 *   imagen: string,       imagen que hay que mostrar, del catálogo de src/virgen
 *   aviso: {texto: string, esPrevia: boolean} | null,  lo que se dice en la cabecera
 *   verDia: (dia: object) => void,  muestra la imagen de un día del calendario
 *   volverAHoy: () => void
 * }}
 */
export function useImagenDelDia() {
  const [hoy, setHoy] = useState(() => new Date());
  const [previa, setPrevia] = useState(null);

  /* si la página se queda abierta, a medianoche cambia la imagen */
  useEffect(() => {
    const reloj = setInterval(() => {
      const ahora = new Date();
      setHoy((antes) => (antes.toDateString() === ahora.toDateString() ? antes : ahora));
    }, COMPROBACION);
    return () => clearInterval(reloj);
  }, []);

  const fiesta = fiestaDe(hoy);
  let aviso = null;
  if (previa) {
    aviso = { texto: `Vista previa. ${conMayuscula(previa.cuando)}: ${previa.nombre}.`, esPrevia: true };
  } else if (fiesta) {
    aviso = { texto: `Hoy, ${textoDeFecha(hoy)}: ${fiesta.nombre}.`, esPrevia: false };
  }

  return {
    hoy,
    imagen: (previa ?? fiesta)?.imagen ?? IMAGEN_HABITUAL,
    aviso,
    verDia: setPrevia,
    volverAHoy: () => setPrevia(null),
  };
}
