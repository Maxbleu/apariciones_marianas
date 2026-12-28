import { useEffect, useRef, useState } from 'react';
import { ESTADOS } from '../../datos/estados.js';
import Calendario from './Calendario.jsx';
import './AcercaDe.css';

/**
 * Ventana de información: qué es el mapa, qué significa cada color, el calendario de imágenes y las fuentes.
 *
 * @param {object} props
 * @param {boolean} props.abierta
 * @param {number} props.total cuántas apariciones hay
 * @param {Record<string, number>} props.totales cuántas hay de cada estado
 * @param {Date} props.hoy
 * @param {() => void} props.alCerrar
 * @param {(dia: object) => void} props.alVerDia se elige un día del calendario (ver utiles/calendario.js)
 */
export default function AcercaDe({ abierta, total, totales, hoy, alCerrar, alVerDia }) {
  const ventana = useRef(null);
  /* el calendario dibuja 36 miniaturas: no se monta hasta que la ventana se abre por primera vez */
  const [yaAbierta, setYaAbierta] = useState(false);
  if (abierta && !yaAbierta) setYaAbierta(true);

  useEffect(() => {
    const { current } = ventana;
    if (abierta && !current.open) current.showModal();
    else if (!abierta && current.open) current.close();
  }, [abierta]);

  /* un clic en el velo de fuera llega con la propia ventana como destino */
  const alPulsar = (ev) => {
    if (ev.target === ventana.current) alCerrar();
  };

  return (
    <dialog
      ref={ventana}
      className="acerca"
      aria-labelledby="acerca-titulo"
      onCancel={alCerrar}
      onClose={alCerrar}
      onClick={alPulsar}
    >
      <button type="button" className="boton-cerrar" aria-label="Cerrar" onClick={alCerrar}>
        ×
      </button>
      <h2 id="acerca-titulo">Acerca de este mapa</h2>
      <p>
        Este planeta sitúa {total} lugares donde se ha contado una aparición de la Virgen María, desde el
        Pilar de Zaragoza, en el año 40, hasta hoy.
      </p>
      <p>
        Una luz no equivale a una aparición aprobada. La Iglesia ha reconocido muy pocas; la mayoría son
        relatos de tradición o casos sobre los que no se ha pronunciado.
      </p>

      <h3>Qué significa cada color</h3>
      <ul>
        {ESTADOS.map(({ id, nombre, color, explicacion }) => (
          <li key={id}>
            <i className="punto" style={{ background: color }} />
            <div>
              <b>
                {nombre} ({totales[id] ?? 0}).{' '}
              </b>
              <span>{explicacion}</span>
            </div>
          </li>
        ))}
      </ul>

      <h3>Dónde está cada luz</h3>
      <p>
        Las apariciones aprobadas y los santuarios conocidos están en su lugar exacto. El resto se sitúa en su
        población. Cuando varias luces caen en el mismo sitio se separan, como mucho 2,5 km, para poder
        tocarlas una a una.
      </p>

      <h3>La imagen de la Virgen cambia con el calendario</h3>
      <p>
        Cada día señalado aparece sobre el mundo la imagen de esa advocación. Toca un día para verla ahora.
      </p>
      {yaAbierta && <Calendario hoy={hoy} alElegir={alVerDia} />}

      <h3>Fuentes</h3>
      <p>
        Catálogo histórico propio de apariciones y videntes; repertorios de{' '}
        <a href="https://miraclehunter.com/marian_apparitions/" target="_blank" rel="noopener">
          Miracle Hunter
        </a>
        , que reúne las obras de Hierzenberger y Gamba; listas de Wikipedia. Cartografía de Natural Earth y
        nombres de población de GeoNames.
      </p>
    </dialog>
  );
}
