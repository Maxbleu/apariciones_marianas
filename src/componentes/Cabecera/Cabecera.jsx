import { LLEGADA } from '../../utiles/llegada.js';
import AnimatedContent from '../reactbits/AnimatedContent/AnimatedContent.jsx';
import SplitText from '../reactbits/SplitText/SplitText.jsx';
import './Cabecera.css';

/** Segundos que se espera antes de mostrar los textos, para ver primero llegar el planeta. */
const ESPERA = 2.4;

/** Qué se dice en cada fase de la carga. */
const TEXTO_DE_CARGA = {
  cargando: ({ kB }) => (kB === undefined ? 'Cargando el planeta…' : `Cargando el planeta… ${kB} kB`),
  listo: (_, total) =>
    `${total} lugares de aparición situados. Toca una luz para acercarte y abrir su ficha.`,
  error: () => 'No se ha podido cargar el mapa del planeta. Recarga la página para intentarlo de nuevo.',
  'sin-webgl': () =>
    'Este navegador no puede dibujar el planeta en 3D. Ábrelo en otro navegador o activa WebGL.',
};

/**
 * Título, lema, aviso del día y estado de la carga. Se oculta al mirar el planeta de cerca.
 *
 * @param {object} props
 * @param {{fase: 'cargando' | 'listo' | 'error' | 'sin-webgl', kB?: number}} props.carga cómo va el planeta
 * @param {number} props.total cuántas apariciones hay
 * @param {{texto: string, esPrevia: boolean} | null} props.aviso fiesta de hoy o vista previa de otro día
 * @param {() => void} props.alVolverAHoy se pulsa «Volver a hoy» en una vista previa
 */
export default function Cabecera({ carga, total, aviso, alVolverAHoy }) {
  return (
    <AnimatedContent {...LLEGADA} delay={ESPERA} className="cabecera" role="banner" data-zona="cabecera">
      <div data-zona="titulo">
        <SplitText
          tag="h1"
          className="cabecera__titulo"
          text="Apariciones Marianas"
          splitType="words"
          textAlign="left"
          trigger="load"
          delay={180}
          duration={1.6}
          from={{ opacity: 0, y: 14 }}
          to={{ opacity: 1, y: 0, delay: ESPERA }}
        />
      </div>
      <p className="cabecera__lema" data-zona="lema">
        Un planeta para recorrer cada lugar donde se ha aparecido, desde el Pilar de Zaragoza hasta hoy.
      </p>
      <p className="cabecera__aviso" aria-live="polite">
        {aviso?.texto}
        {aviso?.esPrevia && (
          <>
            <br />
            <button type="button" onClick={alVolverAHoy}>
              Volver a hoy
            </button>
          </>
        )}
      </p>
      <p className="cabecera__estado" data-zona="estado" role="status">
        {TEXTO_DE_CARGA[carga.fase](carga, total)}
      </p>
    </AnimatedContent>
  );
}
