import RubberSegment from '../reactbits/RubberSegment/RubberSegment.jsx';
import './Controles.css';

const MODOS = [
  { value: 'globo', label: 'Globo' },
  { value: 'planisferio', label: 'Planisferio' },
];

/**
 * Botones de abajo: cómo se ve el mundo y a qué distancia.
 *
 * @param {object} props
 * @param {'globo' | 'planisferio'} props.modo
 * @param {boolean} props.cerca si se está mirando de cerca; entonces sale el botón de ver el planeta entero
 * @param {(modo: string) => void} props.alCambiarModo se elige el otro modo
 * @param {() => void} props.alPulsarModo se pulsa cualquiera de los dos, aunque ya estuviera puesto
 * @param {() => void} props.alAcercar
 * @param {() => void} props.alAlejar
 * @param {() => void} props.alVerEntero
 */
export default function Controles({
  modo,
  cerca,
  alCambiarModo,
  alPulsarModo,
  alAcercar,
  alAlejar,
  alVerEntero,
}) {
  return (
    <div className="controles" data-zona="controles">
      {/* RubberSegment solo avisa si cambia el modo; pulsar el que ya está puesto se recoge aquí */}
      <div className="controles__modo" onClick={alPulsarModo}>
        <RubberSegment
          aria-label="Vista"
          items={MODOS}
          value={modo}
          onChange={alCambiarModo}
          equalSlots={false}
          radius={999}
          trackColor="rgb(var(--noche-rgb) / 0.62)"
          thumbColor="var(--oro)"
          textColor="var(--marfil)"
          activeTextColor="var(--tinta)"
        />
      </div>
      <div className="controles__zoom" role="group" aria-label="Distancia">
        {cerca && (
          <button type="button" aria-label="Ver el planeta entero" onClick={alVerEntero}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="10" r="7.4" />
              <path d="M2.6 10H17.4M10 2.6C6.6 6 6.6 14 10 17.4M10 2.6C13.4 6 13.4 14 10 17.4" />
            </svg>
          </button>
        )}
        <button type="button" aria-label="Alejar" onClick={alAlejar}>
          −
        </button>
        <button type="button" aria-label="Acercar" onClick={alAcercar}>
          +
        </button>
      </div>
    </div>
  );
}
