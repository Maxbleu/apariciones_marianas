import { useEffect, useMemo, useRef, useState } from 'react';
import apariciones from '../../datos/apariciones.json';
import { ESTADO } from '../../datos/estados.js';
import { crearBusqueda } from '../../utiles/busqueda.js';
import AnimatedList from '../reactbits/AnimatedList/AnimatedList.jsx';
import './Buscador.css';

const buscar = crearBusqueda(apariciones);

/** Cuántos resultados se enseñan como mucho. */
const MAXIMO = 40;

/** Colores de AnimatedList: sin fichas ni sombras, y con el resalte dorado de los botones. */
const ESTILO_LISTA = {
  '--al-ink': 'var(--marfil)',
  '--al-tile': 'none',
  '--al-tile-edge': 'transparent',
  '--al-tile-highlight': 'transparent',
  '--al-tile-shadow': 'none',
  '--al-hover': 'none',
  '--al-press': 'none',
  '--al-active': 'none',
  '--al-ring': 'transparent',
  '--al-ring-fill': 'rgb(var(--oro-rgb) / 0.16)',
};

const textoDeAnio = (anio) => (anio < 1000 ? `año ${anio}` : anio);

/**
 * Buscador por nombre, lugar, país, vidente o año. Guarda lo escrito aunque se cierre.
 *
 * @param {object} props
 * @param {boolean} props.abierto
 * @param {(indice: number) => void} props.alElegir se elige un resultado; da su posición en la lista
 * @param {() => void} props.alEscapar se pulsa Escape
 */
export default function Buscador({ abierto, alElegir, alEscapar }) {
  const [consulta, setConsulta] = useState('');
  const entrada = useRef(null);
  const encontrados = useMemo(() => buscar(consulta), [consulta]);
  const resultados = useMemo(
    () => encontrados.slice(0, MAXIMO).map((indice) => ({ id: indice, ...apariciones[indice] })),
    [encontrados],
  );
  const sobran = encontrados.length - resultados.length;

  useEffect(() => {
    if (!abierto) return;
    entrada.current.focus();
    entrada.current.select();
  }, [abierto]);

  const alTeclear = (ev) => {
    if (ev.key === 'Escape') alEscapar();
    else if (ev.key === 'Enter' && resultados.length) alElegir(resultados[0].id);
  };

  return (
    <div id="buscador" className="buscador" hidden={!abierto} data-zona="buscador">
      <input
        ref={entrada}
        className="buscador__entrada"
        type="search"
        placeholder="Nombre, lugar o país"
        aria-label="Buscar por nombre, lugar o país"
        autoComplete="off"
        spellCheck="false"
        enterKeyHint="search"
        value={consulta}
        onChange={(ev) => setConsulta(ev.target.value)}
        onKeyDown={alTeclear}
      />
      {resultados.length > 0 && (
        <AnimatedList
          aria-label="Resultados"
          items={resultados}
          onItemSelect={({ id }) => alElegir(id)}
          renderItem={({ nombre, lugar, anio, estado }) => (
            <>
              <i className="punto" style={{ background: ESTADO[estado].color }} />
              <span>{nombre}</span>
              <small>
                {lugar}, {textoDeAnio(anio)}
              </small>
            </>
          )}
          footer={sobran > 0 && <p>Hay {sobran} más. Escribe algo más para afinar.</p>}
          animation="fade"
          stagger={0.03}
          frame={false}
          showGradients={false}
          radius={10}
          gap={2}
          width="100%"
          maxHeight="min(50vh, 400px)"
          style={ESTILO_LISTA}
        />
      )}
      {consulta.trim() && !resultados.length && (
        <p>Ningún lugar coincide. Prueba con otro nombre o con el país.</p>
      )}
    </div>
  );
}
