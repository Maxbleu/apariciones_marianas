import { useEffect, useMemo, useRef } from 'react';
import { diasSenalados } from '../../utiles/calendario.js';
import { dibujarVirgen } from '../../virgen/dibujar.js';

/** Tamaño de las miniaturas, en píxeles del lienzo; en la página se ven a la mitad. */
const ANCHO = 80,
  ALTO = 120;

/** Dibujos ya hechos: varias fiestas comparten la misma imagen. */
const dibujos = new Map();

/**
 * Lista de los días señalados, cada uno con la imagen de la Virgen que le toca.
 *
 * @param {object} props
 * @param {Date} props.hoy
 * @param {(dia: {cuando: string, nombre: string, imagen: string}) => void} props.alElegir
 */
export default function Calendario({ hoy, alElegir }) {
  const dias = useMemo(() => diasSenalados(hoy), [hoy]);
  return (
    <div className="calendario">
      {dias.map((dia) => (
        <button
          key={dia.cuando + dia.nombre}
          type="button"
          aria-current={dia.esHoy ? 'date' : undefined}
          onClick={() => alElegir(dia)}
        >
          <Miniatura imagen={dia.imagen} />
          <b>{dia.nombre}</b>
          <span>
            {dia.cuando}
            {dia.esHoy && ', hoy'}
          </span>
        </button>
      ))}
    </div>
  );
}

function Miniatura({ imagen }) {
  const lienzo = useRef(null);
  useEffect(() => {
    if (!dibujos.has(imagen)) dibujos.set(imagen, dibujarVirgen(imagen, 0.4));
    const ctx = lienzo.current.getContext('2d');
    ctx.clearRect(0, 0, ANCHO, ALTO);
    ctx.drawImage(dibujos.get(imagen), 0, 0, ANCHO, ALTO);
  }, [imagen]);
  return <canvas ref={lienzo} width={ANCHO} height={ALTO} />;
}
