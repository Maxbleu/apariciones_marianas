import { LLEGADA } from '../../utiles/llegada.js';
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent.jsx';
import './Herramientas.css';

/**
 * Botones de la esquina superior derecha: buscar e información.
 *
 * @param {object} props
 * @param {React.Ref<HTMLButtonElement>} props.refBuscar botón de buscar, para devolverle el foco
 * @param {boolean} props.buscando si el buscador está abierto
 * @param {() => void} props.alBuscar abre o cierra el buscador
 * @param {() => void} props.alInformar abre la ventana de información
 */
export default function Herramientas({ refBuscar, buscando, alBuscar, alInformar }) {
  return (
    <AnimatedContent {...LLEGADA} delay={3} className="herramientas" data-zona="herramientas">
      <button
        ref={refBuscar}
        type="button"
        aria-label="Buscar una aparición"
        aria-expanded={buscando}
        aria-controls="buscador"
        onClick={alBuscar}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="8.6" cy="8.6" r="5.6" />
          <path d="M12.8 12.8L17.4 17.4" />
        </svg>
      </button>
      <button type="button" aria-label="Acerca de este mapa" onClick={alInformar}>
        <span aria-hidden="true">i</span>
      </button>
    </AnimatedContent>
  );
}
