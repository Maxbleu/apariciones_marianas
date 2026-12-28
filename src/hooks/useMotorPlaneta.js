import { useEffect, useEffectEvent, useImperativeHandle, useRef, useState } from 'react';
import { crearMotor } from '../planeta/motor.js';

/** Zonas que, al cambiar de tamaño, cambian el hueco que queda para el planeta. */
const ZONAS_QUE_ENCUADRAN = ['cabecera', 'leyenda', 'ficha'];
/** Zonas que solo tapan rótulos. */
const ZONAS_QUE_TAPAN = ['controles', 'buscador'];

/** Sitio que ocupa una zona de la página, marcada con `data-zona`; null si ahora no se ve. */
function medir(zona) {
  const rectangulo = document.querySelector(`[data-zona="${zona}"]`)?.getBoundingClientRect();
  return rectangulo?.width ? rectangulo : null;
}

/**
 * Puente entre React y el motor del planeta (src/planeta/motor.js).
 *
 * Crea el motor al montar el componente y lo destruye al quitarlo. Mientras vive:
 * - le pasa las propiedades cada vez que cambian,
 * - convierte sus avisos en llamadas a los `al…` del componente,
 * - vigila el tamaño de los textos y los mandos para que el planeta se coloque en el hueco que dejan.
 *
 * @param {React.Ref} ref recibe `acercar()`, `alejar()` y `verEntero()`
 * @param {object} props las propiedades de Planeta y la lista de `apariciones`
 * @returns {{
 *   lienzo: React.RefObject<HTMLCanvasElement>,
 *   lienzoRotulos: React.RefObject<HTMLCanvasElement>,
 *   senalada: {indice: number, x: number, y: number} | null  luz que está bajo el ratón
 * }}
 */
export function useMotorPlaneta(ref, props) {
  const { apariciones, visibles, modo, imagen, seleccion } = props;
  const motor = useRef(null);
  const lienzo = useRef(null);
  const lienzoRotulos = useRef(null);
  const [senalada, setSenalada] = useState(null);

  /* así el motor llama siempre a la última versión de cada función, sin tener que crearlo de nuevo */
  const alElegir = useEffectEvent(props.alElegir);
  const alSoltar = useEffectEvent(props.alSoltar);
  const alPulsar = useEffectEvent(props.alPulsar);
  const alAcercarse = useEffectEvent(props.alAcercarse);
  const alCargar = useEffectEvent(props.alCargar);

  useEffect(() => {
    try {
      motor.current = crearMotor({
        lienzo: lienzo.current,
        lienzoRotulos: lienzoRotulos.current,
        apariciones,
        medir,
        avisos: {
          carga: (carga) => alCargar(carga),
          elegir: (indice) => alElegir(indice),
          soltar: () => alSoltar(),
          pulsar: () => alPulsar(),
          cerca: (cerca) => alAcercarse(cerca),
          senalar: setSenalada,
        },
      });
    } catch (error) {
      console.error(error);
      alCargar({ fase: 'sin-webgl' });
      return undefined;
    }

    const observador = new ResizeObserver((cambios) => {
      if (cambios.every(({ target }) => ZONAS_QUE_TAPAN.includes(target.dataset.zona)))
        motor.current.repintarRotulos();
      else motor.current.encuadrar();
    });
    observador.observe(lienzo.current);
    for (const zona of [...ZONAS_QUE_ENCUADRAN, ...ZONAS_QUE_TAPAN])
      observador.observe(document.querySelector(`[data-zona="${zona}"]`), { box: 'border-box' });

    return () => {
      observador.disconnect();
      motor.current.destruir();
      motor.current = null;
    };
  }, [apariciones]);

  /* el orden importa: al elegir una luz de un estado oculto, primero tiene que hacerse visible */
  useEffect(() => motor.current?.ponerVisibles(visibles), [visibles]);
  useEffect(() => motor.current?.ponerModo(modo), [modo]);
  useEffect(() => motor.current?.ponerImagen(imagen), [imagen]);
  useEffect(() => motor.current?.seleccionar(seleccion?.indice ?? null), [seleccion]);

  useImperativeHandle(
    ref,
    () => ({
      acercar: () => motor.current?.acercar(),
      alejar: () => motor.current?.alejar(),
      verEntero: () => motor.current?.verEntero(),
    }),
    [],
  );

  return { lienzo, lienzoRotulos, senalada };
}
