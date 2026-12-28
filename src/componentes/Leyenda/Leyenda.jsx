import { ESTADOS } from '../../datos/estados.js';
import CountUp from '../reactbits/CountUp/CountUp.jsx';
import './Leyenda.css';

/**
 * Los estados ante la Iglesia, con su color y cuántas apariciones tiene cada uno. Al pulsar un estado se
 * ocultan o se muestran sus luces.
 *
 * @param {object} props
 * @param {Record<string, number>} props.totales cuántas apariciones hay de cada estado
 * @param {Set<string>} props.visibles estados que se muestran, por su identificador
 * @param {(estado: string) => void} props.alAlternar
 */
export default function Leyenda({ totales, visibles, alAlternar }) {
  return (
    <div
      className="leyenda"
      role="group"
      aria-label="Mostrar según el estado ante la Iglesia"
      data-zona="leyenda"
    >
      {ESTADOS.map(({ id, nombre, color }) => (
        <button key={id} type="button" aria-pressed={visibles.has(id)} onClick={() => alAlternar(id)}>
          <i className="punto" style={{ background: color }} />
          {nombre}
          <Cifra valor={totales[id] ?? 0} />
        </button>
      ))}
    </div>
  );
}

/** Número que cuenta desde cero al abrir la página, sin que cambie el ancho que ocupa. */
function Cifra({ valor }) {
  return (
    <b className="leyenda__cifra">
      <span className="leyenda__hueco" aria-hidden="true">
        {valor}
      </span>
      <CountUp to={valor} trigger="load" delay={3} duration={1.8} />
    </b>
  );
}
