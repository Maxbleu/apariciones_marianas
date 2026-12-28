import { acotar } from '../utiles/matematicas.js';

/** Píxeles que se puede mover el dedo sin que deje de ser un toque, y duración máxima del toque. */
const TEMBLOR = 7,
  DURACION_TOQUE = 600;
/** Distancia a la que se acierta una luz: con el ratón al pasar, con el ratón al pulsar y con el dedo. */
const MARGEN_PASAR = 11,
  MARGEN_RATON = 12,
  MARGEN_DEDO = 22;
/** Si el dedo lleva este tiempo quieto al soltar, el planeta no sigue girando (milisegundos). */
const PARADA = 90;
/** Velocidad máxima con que sigue girando, en radianes por segundo. */
const VELOCIDAD_MAXIMA = 3;

/**
 * Ratón, dedos, rueda y teclado sobre el planeta.
 *
 * Mueve directamente la vista (centro, inercia y zoom) y avisa de lo demás.
 *
 * @param {HTMLCanvasElement} lienzo
 * @param {object} vista estado de la vista (ver motor.js)
 * @param {object} al
 * @param {() => void} al.pulsar se ha apoyado un dedo o el botón del ratón
 * @param {(x: number, y: number, margen: number) => void} al.tocar toque breve, sin arrastrar
 * @param {(x: number, y: number, margen: number) => void} al.pasar el ratón pasa por encima
 * @param {() => void} al.salir el ratón sale del planeta
 * @param {() => boolean} al.escapar tecla Escape; devuelve si ha servido para algo
 * @param {AbortSignal} signal deja de escuchar cuando se aborta
 */
export function escucharGestos(lienzo, vista, al, signal) {
  const dedos = new Map();
  /* toque en curso, si todavía no se ha convertido en arrastre */
  let toque = null;
  let separacionInicial = 1,
    zoomInicial = 1,
    ultimoMovimiento = 0;

  const separacion = () => {
    const [a, b] = [...dedos.values()];
    return Math.hypot(a.x - b.x, a.y - b.y) || 1;
  };
  const ponerZoom = (zoom) => {
    vista.zoomDestino = acotar(zoom, 1, vista.zoomMaximo);
  };
  const parar = () => {
    vista.velLon = vista.velLat = 0;
  };
  const anotarToque = () => {
    vista.ultimoToque = performance.now();
  };

  const escuchar = (tipo, funcion, opciones) =>
    lienzo.addEventListener(tipo, funcion, { signal, ...opciones });

  escuchar('pointerdown', (ev) => {
    try {
      lienzo.setPointerCapture(ev.pointerId);
    } catch {
      /* el puntero ya no existe: se sigue sin capturarlo */
    }
    dedos.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    vista.dedos = dedos.size;
    parar();
    anotarToque();
    al.pulsar();
    toque = dedos.size === 1 ? { x: ev.clientX, y: ev.clientY, inicio: performance.now() } : null;
    if (dedos.size === 2) {
      separacionInicial = separacion();
      zoomInicial = vista.zoomDestino;
    }
  });

  escuchar('pointermove', (ev) => {
    const dedo = dedos.get(ev.pointerId);
    if (!dedo) {
      if (ev.pointerType === 'mouse') al.pasar(ev.clientX, ev.clientY, MARGEN_PASAR);
      return;
    }
    const dx = ev.clientX - dedo.x,
      dy = ev.clientY - dedo.y;
    dedo.x = ev.clientX;
    dedo.y = ev.clientY;
    anotarToque();
    if (toque && Math.hypot(ev.clientX - toque.x, ev.clientY - toque.y) > TEMBLOR) {
      toque = null;
      vista.vuelo = null;
    }
    if (toque) return;

    if (dedos.size === 1) {
      /* cerca de los polos, el mismo arrastre recorre más grados de longitud */
      const estiron = 1 + (1 / Math.max(0.4, Math.cos(vista.lat)) - 1) * (1 - vista.plano);
      const lon = -dx * vista.porPixel * estiron,
        lat = dy * vista.porPixel;
      const ahora = performance.now(),
        segundos = Math.max((ahora - ultimoMovimiento) / 1000, 0.008);
      ultimoMovimiento = ahora;
      vista.lon += lon;
      vista.lat += lat;
      vista.velLon = vista.velLon * 0.5 + (lon / segundos) * 0.5;
      vista.velLat = vista.velLat * 0.5 + (lat / segundos) * 0.5;
    } else if (dedos.size === 2) {
      ponerZoom((zoomInicial * separacion()) / separacionInicial);
      vista.zoom = vista.zoomDestino;
    }
  });

  const levantar = (ev) => {
    const estaba = dedos.delete(ev.pointerId);
    vista.dedos = dedos.size;
    if (performance.now() - ultimoMovimiento > PARADA) parar();
    vista.velLon = acotar(vista.velLon, -VELOCIDAD_MAXIMA, VELOCIDAD_MAXIMA);
    vista.velLat = acotar(vista.velLat, -VELOCIDAD_MAXIMA, VELOCIDAD_MAXIMA);
    anotarToque();
    const esToque =
      estaba &&
      toque &&
      ev.type === 'pointerup' &&
      !dedos.size &&
      performance.now() - toque.inicio < DURACION_TOQUE;
    if (esToque) al.tocar(toque.x, toque.y, ev.pointerType === 'mouse' ? MARGEN_RATON : MARGEN_DEDO);
    toque = null;
  };
  escuchar('pointerup', levantar);
  escuchar('pointercancel', levantar);
  escuchar('pointerleave', () => al.salir());

  escuchar(
    'wheel',
    (ev) => {
      ev.preventDefault();
      ponerZoom(vista.zoomDestino * Math.exp(-ev.deltaY * 0.0016));
      anotarToque();
    },
    { passive: false },
  );

  escuchar('keydown', (ev) => {
    const paso = 0.16 / vista.zoom;
    const teclas = {
      ArrowLeft: () => (vista.lon -= paso),
      ArrowRight: () => (vista.lon += paso),
      ArrowUp: () => (vista.lat += paso),
      ArrowDown: () => (vista.lat -= paso),
      '+': () => ponerZoom(vista.zoomDestino * 1.4),
      '=': () => ponerZoom(vista.zoomDestino * 1.4),
      '-': () => ponerZoom(vista.zoomDestino / 1.4),
    };
    if (teclas[ev.key]) teclas[ev.key]();
    else if (ev.key !== 'Escape' || !al.escapar()) return;
    vista.vuelo = null;
    ev.preventDefault();
    anotarToque();
  });
}
