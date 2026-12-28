import { useRef, useState } from 'react';
import AcercaDe from './componentes/AcercaDe/AcercaDe.jsx';
import Buscador from './componentes/Buscador/Buscador.jsx';
import Cabecera from './componentes/Cabecera/Cabecera.jsx';
import Controles from './componentes/Controles/Controles.jsx';
import Ficha from './componentes/Ficha/Ficha.jsx';
import Herramientas from './componentes/Herramientas/Herramientas.jsx';
import Leyenda from './componentes/Leyenda/Leyenda.jsx';
import Planeta from './componentes/Planeta/Planeta.jsx';
import AnimatedContent from './componentes/reactbits/AnimatedContent/AnimatedContent.jsx';
import apariciones from './datos/apariciones.json';
import { ESTADOS } from './datos/estados.js';
import { useImagenDelDia } from './hooks/useImagenDelDia.js';
import { LLEGADA } from './utiles/llegada.js';

/** Cuántas apariciones hay de cada estado ante la Iglesia. */
const TOTALES = {};
for (const { estado } of apariciones) TOTALES[estado] = (TOTALES[estado] ?? 0) + 1;

/**
 * La página completa. Guarda lo que comparten varios componentes y lo reparte: ninguno habla directamente
 * con otro.
 */
export default function App() {
  const planeta = useRef(null);
  const botonBuscar = useRef(null);

  const [carga, setCarga] = useState({ fase: 'cargando' });
  const [visibles, setVisibles] = useState(() => new Set(ESTADOS.map(({ id }) => id)));
  const [modo, setModo] = useState('globo');
  /* si se está mirando de cerca: los textos se apartan y sale el botón de ver el planeta entero */
  const [cerca, setCerca] = useState(false);
  /* { indice } de la aparición elegida; es un objeto para que elegir la misma otra vez cuente como un cambio */
  const [seleccion, setSeleccion] = useState(null);
  const [buscando, setBuscando] = useState(false);
  const [informando, setInformando] = useState(false);
  const { hoy, imagen, aviso, verDia, volverAHoy } = useImagenDelDia();

  const aparicion = seleccion && apariciones[seleccion.indice];

  function alternarEstado(id) {
    const nuevos = new Set(visibles);
    if (!nuevos.delete(id)) nuevos.add(id);
    setVisibles(nuevos);
    /* si se ocultan las luces del estado de la elegida, se cierra su ficha */
    if (aparicion && !nuevos.has(aparicion.estado)) setSeleccion(null);
  }

  function elegirResultado(indice) {
    const { estado } = apariciones[indice];
    if (!visibles.has(estado)) setVisibles(new Set(visibles).add(estado));
    setSeleccion({ indice });
    setBuscando(false);
  }

  function cambiarModo(nuevo) {
    setModo(nuevo);
    planeta.current.verEntero();
  }

  function verEntero() {
    setSeleccion(null);
    setBuscando(false);
    planeta.current.verEntero();
  }

  return (
    <div className={['app', cerca && 'cerca', modo === 'planisferio' && 'plano'].filter(Boolean).join(' ')}>
      <Planeta
        ref={planeta}
        visibles={visibles}
        modo={modo}
        imagen={imagen}
        seleccion={seleccion}
        alElegir={(indice) => setSeleccion({ indice })}
        alSoltar={() => setSeleccion(null)}
        alPulsar={() => setBuscando(false)}
        alAcercarse={setCerca}
        alCargar={setCarga}
      />

      <Cabecera carga={carga} total={apariciones.length} aviso={aviso} alVolverAHoy={volverAHoy} />

      <Herramientas
        refBuscar={botonBuscar}
        buscando={buscando}
        alBuscar={() => setBuscando(!buscando)}
        alInformar={() => {
          setBuscando(false);
          setInformando(true);
        }}
      />
      <Buscador
        abierto={buscando}
        alElegir={elegirResultado}
        alEscapar={() => {
          setBuscando(false);
          botonBuscar.current.focus();
        }}
      />
      <AcercaDe
        abierta={informando}
        total={apariciones.length}
        totales={TOTALES}
        hoy={hoy}
        alCerrar={() => setInformando(false)}
        alVerDia={(dia) => {
          setInformando(false);
          verDia(dia);
        }}
      />
      <Ficha aparicion={aparicion} alCerrar={() => setSeleccion(null)} />

      <AnimatedContent {...LLEGADA} delay={3} className="pie" role="contentinfo" data-zona="pie">
        <Leyenda totales={TOTALES} visibles={visibles} alAlternar={alternarEstado} />
        <Controles
          modo={modo}
          cerca={cerca}
          alCambiarModo={cambiarModo}
          alPulsarModo={() => planeta.current.verEntero()}
          alAcercar={() => planeta.current.acercar()}
          alAlejar={() => planeta.current.alejar()}
          alVerEntero={verEntero}
        />
      </AnimatedContent>
    </div>
  );
}
