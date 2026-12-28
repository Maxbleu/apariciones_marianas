import { useEffect, useRef } from 'react';
import { ESTADO } from '../../datos/estados.js';
import SpotlightCard from '../reactbits/SpotlightCard/SpotlightCard.jsx';
import './Ficha.css';

/** Colores de SpotlightCard: el fondo y el borde de los paneles de la web. */
const ESTILO_TARJETA = {
  '--spotlight-card-surface': 'rgb(var(--noche-rgb) / 0.86)',
  '--spotlight-card-border': 'rgb(var(--oro-rgb) / 0.55)',
  '--spotlight-card-shadow': 'none',
};

/**
 * Datos de la aparición elegida. Está siempre en la página, aunque no se vea, para que los lectores de
 * pantalla lean el contenido cuando cambia.
 *
 * @param {object} props
 * @param {object | null} props.aparicion elemento de apariciones.json, o null si no hay ninguna elegida
 * @param {() => void} props.alCerrar
 */
export default function Ficha({ aparicion, alCerrar }) {
  const contenido = useRef(null);
  useEffect(() => {
    contenido.current.scrollTop = 0;
  }, [aparicion]);

  return (
    <SpotlightCard
      className="ficha"
      role="complementary"
      aria-label="Ficha de la aparición"
      hidden={!aparicion}
      data-zona="ficha"
      spotlightColor="#d9b25f"
      intensity={0.12}
      proximity={0}
      flare={false}
      style={ESTILO_TARJETA}
    >
      <div ref={contenido} className="ficha__contenido">
        <button type="button" className="boton-cerrar" aria-label="Cerrar la ficha" onClick={alCerrar}>
          ×
        </button>
        <div aria-live="polite">{aparicion && <Datos {...aparicion} />}</div>
      </div>
    </SpotlightCard>
  );
}

function Datos({ nombre, estado, lugar, fecha, videntes, nota }) {
  const { nombre: nombreDelEstado, color, explicacion } = ESTADO[estado];
  const campos = [
    ['Lugar', lugar],
    ['Fecha', fecha],
    ['Videntes', videntes],
  ].filter(([, valor]) => valor);
  return (
    <>
      <p className="ficha__estado">
        <i className="punto" style={{ background: color }} />
        {nombreDelEstado}
      </p>
      <h2>{nombre}</h2>
      <dl>
        {campos.map(([campo, valor]) => (
          <div key={campo}>
            <dt>{campo}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>
      {nota && <p className="ficha__nota">{nota}</p>}
      <p className="ficha__explicacion">{explicacion}</p>
    </>
  );
}
