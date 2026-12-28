import apariciones from '../../datos/apariciones.json';
import { useMotorPlaneta } from '../../hooks/useMotorPlaneta.js';
import './Planeta.css';

/**
 * El planeta: el lienzo 3D, los rótulos que van encima y la etiqueta que sale al pasar el ratón por una luz.
 * Lo dibuja el motor de src/planeta; este componente le pasa lo que hay que mostrar y recoge lo que ocurre.
 *
 * @param {object} props
 * @param {React.Ref} props.ref da acceso a `acercar()`, `alejar()` y `verEntero()`
 * @param {Set<string>} props.visibles estados que se muestran
 * @param {'globo' | 'planisferio'} props.modo
 * @param {string} props.imagen imagen de la Virgen, del catálogo de src/virgen
 * @param {{indice: number} | null} props.seleccion aparición elegida; un objeto nuevo vuelve a volar hacia ella
 * @param {(indice: number) => void} props.alElegir se toca una luz
 * @param {() => void} props.alSoltar se toca el mapa vacío o se pulsa Escape
 * @param {() => void} props.alPulsar se apoya el dedo o el ratón en el planeta
 * @param {(cerca: boolean) => void} props.alAcercarse cambia entre ver el planeta entero y verlo de cerca
 * @param {(carga: {fase: string, kB?: number}) => void} props.alCargar cómo va la descarga
 */
export default function Planeta({ ref, ...props }) {
  const { lienzo, lienzoRotulos, senalada } = useMotorPlaneta(ref, { apariciones, ...props });
  return (
    <>
      <canvas
        ref={lienzo}
        className="planeta__lienzo"
        tabIndex={0}
        role="img"
        aria-label="Planeta Tierra en tres dimensiones con una luz en cada lugar de aparición. Se gira con las flechas del teclado y se acerca con las teclas más y menos."
      />
      <canvas ref={lienzoRotulos} className="planeta__rotulos" aria-hidden="true" />
      {senalada && <Etiqueta {...senalada} {...apariciones[senalada.indice]} />}
    </>
  );
}

/** Nombre y año de una luz, junto al ratón y sin salirse por la derecha. */
function Etiqueta({ x, y, nombre, anio }) {
  return (
    <div className="etiqueta" style={{ left: `min(${x + 14}px, 100vw - 270px)`, top: y + 16 }}>
      {nombre} ({anio})
    </div>
  );
}
