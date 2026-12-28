import * as THREE from 'three';
import { acelerarYFrenar, acotar, enVuelta, suavizar } from '../utiles/matematicas.js';
import { cargarMapa, cargarRelieve } from './carga.js';
import { crearDetalle } from './detalle.js';
import { calcularEncuadre } from './encuadre.js';
import { crearCielo } from './escena/cielo.js';
import { crearFigura } from './escena/figura.js';
import { crearGlobo } from './escena/globo.js';
import { crearLuces } from './escena/luces.js';
import { escucharGestos } from './gestos.js';
import { CAMPO, TAN_CAMPO, crearProyeccion, medirVentana } from './proyeccion.js';
import { crearRotulos } from './rotulos.js';

/** Segundos que tarda el planeta en llegar desde el espacio y en desplegarse como planisferio. */
const DURACION_ENTRADA = 5.6,
  DURACION_DESPLIEGUE = 1.7;
/** Distancia desde la que llega, en radios del planeta. */
const LEJANIA = 60;
/** Radianes por píxel en el acercamiento máximo (unos 70 m) y al abrir una ficha. */
const DETALLE_MAXIMO = 1.1e-5,
  DETALLE_FICHA = 7e-5;
/** Zoom desde el que se considera que se está mirando de cerca. */
const ZOOM_CERCA = 1.3;
/** Profundidad del plano de la gloria y de la figura: un poco por detrás del centro del planeta. */
const PLANO_FIGURA = -0.3;
/** El globo gira solo si nadie lo toca durante este tiempo (milisegundos), a esta velocidad (radianes/s). */
const REPOSO = 5000,
  GIRO_EN_REPOSO = 0.028;

/** Libera la memoria gráfica de una escena: geometrías, materiales y texturas. */
function liberar(escena) {
  escena.background?.dispose();
  escena.traverse((objeto) => {
    objeto.geometry?.dispose();
    if (!objeto.material) return;
    objeto.material.map?.dispose();
    for (const { value } of Object.values(objeto.material.uniforms ?? {}))
      if (value?.isTexture) value.dispose();
    objeto.material.dispose();
  });
}

/**
 * Motor del planeta: crea la escena de Three.js, la mueve y la dibuja en cada cuadro.
 *
 * No sabe nada de React. Recibe órdenes por los métodos que devuelve y cuenta lo que pasa por `avisos`; el
 * puente entre los dos mundos es src/hooks/useMotorPlaneta.js.
 *
 * @param {object} opciones
 * @param {HTMLCanvasElement} opciones.lienzo donde se dibuja el planeta (WebGL)
 * @param {HTMLCanvasElement} opciones.lienzoRotulos encima, para los nombres (2D)
 * @param {object[]} opciones.apariciones lista de src/datos/apariciones.json
 * @param {(zona: string) => DOMRect | null} opciones.medir sitio que ocupa cada zona de la página
 * @param {object} opciones.avisos
 * @param {(carga: {fase: string, kB?: number}) => void} opciones.avisos.carga cómo va la descarga
 * @param {(indice: number) => void} opciones.avisos.elegir se ha tocado una luz
 * @param {() => void} opciones.avisos.soltar hay que cerrar la ficha
 * @param {(luz: {indice: number, x: number, y: number} | null) => void} opciones.avisos.senalar el ratón está
 *   sobre una luz, o ha dejado de estarlo
 * @param {(cerca: boolean) => void} opciones.avisos.cerca se ha pasado de ver el planeta entero a verlo de
 *   cerca, o al revés
 * @param {() => void} opciones.avisos.pulsar se ha pulsado el planeta
 * @throws si el navegador no tiene WebGL
 */
export function crearMotor({ lienzo, lienzoRotulos, apariciones, medir, avisos }) {
  const renderizador = new THREE.WebGLRenderer({
    canvas: lienzo,
    antialias: true,
    powerPreference: 'high-performance',
  });
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const densidad = Math.min(window.devicePixelRatio || 1, 2);
  renderizador.setClearColor(0, 1);
  renderizador.setPixelRatio(densidad);

  /*
   * Estado de la vista. Lo comparten los módulos de esta carpeta; solo lo cambian este archivo, gestos.js y
   * medirVentana(). Los ángulos van en radianes y los tamaños en píxeles CSS.
   */
  const vista = {
    /* tamaño del lienzo */
    ancho: 0,
    alto: 0,
    /* centro del mapa; al empezar, el Atlántico, con Europa, África y América a la vista */
    lon: -0.12,
    lat: 0.42,
    /* centro que se dibuja: el mismo, salvo mientras el planeta llega girando */
    lonVisible: 0,
    latVisible: 0,
    /* velocidad con que sigue girando al soltarlo, en radianes por segundo */
    velLon: 0,
    velLat: 0,
    /* [longitud, latitud] a la que se dirige, si va hacia una luz */
    vuelo: null,
    /* 1 es el planeta entero */
    zoom: 1,
    zoomDestino: 1,
    zoomMaximo: 16,
    cerca: false,
    /* 0 globo, 1 planisferio, y lo que hay en medio mientras se despliega */
    plano: 0,
    /* avance de la llegada desde el espacio, de 0 a 1 */
    entrada: 0,
    /* de la cámara al centro del globo, en radios */
    distanciaCamara: LEJANIA,
    /* radianes por píxel en el centro, y su equivalente en niveles de los mapas web */
    porPixel: 1,
    nivel: 0,
    /* mitad de la ventana de longitud y latitud que se ve */
    semiLon: 1,
    semiLat: 1,
    /* centro del planeta en la pantalla; null si hay que volver a colocarlo */
    centroX: null,
    centroY: null,
    /* tamaño normal de una luz, en píxeles reales */
    pixelesDeLuz: 10,
    /* índice de la aparición elegida, o −1 */
    elegida: -1,
    /* dedos apoyados y momento del último toque */
    dedos: 0,
    ultimoToque: -1e9,
  };

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(CAMPO, 1, 0.1, 900);
  const proyectar = crearProyeccion(vista, camara);
  const cielo = crearCielo(escena, { densidad, z: PLANO_FIGURA });
  const globo = crearGlobo(escena);
  const figura = crearFigura(escena, { z: PLANO_FIGURA, sinMovimiento });
  const luces = crearLuces(escena, apariciones);
  const detalle = crearDetalle(renderizador, vista, globo.uniformes, densidad);
  const rotulos = crearRotulos({
    lienzo: lienzoRotulos,
    vista,
    apariciones,
    luces,
    proyectar,
    medir,
    densidad,
  });

  let visibles = new Set();
  /* 0 globo, 1 planisferio */
  let planoDestino = 0,
    avancePlano = 0;
  let encuadre = null,
    porEncuadrar = false,
    /* altura a la que se dibuja el planeta: sigue a la del encuadre con suavidad */
    altura = null;
  let relieveListo = false,
    mapaPedido = false;
  let peticion = 0,
    ultimo = performance.now(),
    tiempo = 0;
  const cancelar = new AbortController();

  /* ---- encuadre ---- */

  /** Zoom con el que un píxel abarca ese ángulo. */
  const zoomPara = (porPixel) =>
    Math.max(
      1,
      (2 * TAN_CAMPO * (planoDestino ? encuadre.distanciaPlano : encuadre.distanciaGlobo - 1)) /
        (vista.alto * porPixel),
    );
  const acotarZoom = (zoom) => acotar(zoom, 1, vista.zoomMaximo);

  /** Vuelve a medir la página y coloca el planeta en el hueco que queda libre. */
  function encuadrar() {
    porEncuadrar = false;
    const ancho = lienzo.clientWidth || 1,
      alto = lienzo.clientHeight || 1;
    if (ancho !== vista.ancho || alto !== vista.alto) {
      vista.ancho = ancho;
      vista.alto = alto;
      renderizador.setSize(ancho, alto, false);
      camara.aspect = ancho / alto;
      rotulos.ajustarTamano();
    }
    encuadre = calcularEncuadre({ ancho, alto, medir });
    vista.centroY = null;
    vista.zoomMaximo = zoomPara(DETALLE_MAXIMO);
    vista.zoomDestino = Math.min(vista.zoomDestino, vista.zoomMaximo);
    detalle.ajustarTamano();
    rotulos.invalidar();
  }

  /* ---- un cuadro ---- */

  function cuadro(ahora) {
    peticion = requestAnimationFrame(cuadro);
    if (porEncuadrar) encuadrar();
    const dt = Math.min((ahora - ultimo) / 1000, 0.05);
    ultimo = ahora;
    tiempo += dt;
    mover(dt, ahora);
    colocarCamara(dt);
    dibujar();
  }

  /** Avanza lo que se está moviendo: la llegada, el despliegue, el zoom y el giro. */
  function mover(dt, ahora) {
    if (relieveListo && vista.entrada < 1) {
      vista.entrada = sinMovimiento ? 1 : Math.min(1, vista.entrada + dt / DURACION_ENTRADA);
    }
    if (vista.entrada === 1 && !mapaPedido) ponerDetalle();

    if (avancePlano !== planoDestino) {
      avancePlano = sinMovimiento
        ? planoDestino
        : acotar(avancePlano + (Math.sign(planoDestino - avancePlano) * dt) / DURACION_DESPLIEGUE, 0, 1);
      vista.plano = acelerarYFrenar(avancePlano);
    }

    vista.zoom *= Math.exp(Math.log(vista.zoomDestino / vista.zoom) * (1 - Math.exp(-dt * 7)));
    if (vista.cerca !== vista.zoomDestino > ZOOM_CERCA) {
      vista.cerca = !vista.cerca;
      avisos.cerca(vista.cerca);
    }

    if (!vista.dedos) girar(dt, ahora);
  }

  /** Giro sin dedos: vuelo hacia una luz, inercia o rotación en reposo. */
  function girar(dt, ahora) {
    if (vista.vuelo) {
      const [lon, lat] = vista.vuelo;
      const falta = enVuelta(lon - vista.lon),
        parte = sinMovimiento ? 1 : 1 - Math.exp(-dt * 4.5),
        margen = Math.max(1e-8, vista.porPixel * 0.2);
      vista.lon += falta * parte;
      vista.lat += (lat - vista.lat) * parte;
      vista.velLon = vista.velLat = 0;
      if (Math.abs(falta) < margen && Math.abs(lat - vista.lat) < margen) {
        vista.lon = lon;
        vista.lat = lat;
        vista.vuelo = null;
      }
    }
    vista.lon += vista.velLon * dt;
    vista.lat += vista.velLat * dt;
    const freno = Math.exp(-dt * 3.2);
    vista.velLon *= freno;
    vista.velLat *= freno;

    const enReposo =
      !sinMovimiento &&
      vista.entrada >= 1 &&
      planoDestino === 0 &&
      vista.elegida < 0 &&
      vista.zoomDestino < 1.2 &&
      ahora - vista.ultimoToque > REPOSO;
    if (enReposo) vista.lon += dt * GIRO_EN_REPOSO;
  }

  function colocarCamara(dt) {
    const { ancho, alto, plano } = vista;
    const { distanciaGlobo, distanciaPlano, globoY, fichaY, planoX, planoY } = encuadre;

    const enGlobo = 1 + (distanciaGlobo - 1) / vista.zoom,
      enPlano = distanciaPlano / vista.zoom,
      distancia = enGlobo + (enPlano - enGlobo) * plano;

    /* ni el globo se vuelca ni el planisferio deja ver más allá de los polos */
    const limite = 1.32 + (Math.max(0, Math.PI / 2 - TAN_CAMPO * distancia) - 1.32) * plano;
    vista.lat = acotar(vista.lat, -limite, limite);
    if (vista.lon > Math.PI) vista.lon -= 2 * Math.PI;
    else if (vista.lon < -Math.PI) vista.lon += 2 * Math.PI;

    /* durante la llegada, la cámara se acerca y el planeta gira hasta su sitio */
    const llegada = 1 - acelerarYFrenar(vista.entrada);
    vista.distanciaCamara = distancia * Math.pow(LEJANIA / distancia, llegada);
    vista.lonVisible = vista.lon - llegada * 2.7;
    vista.latVisible = vista.lat + llegada * 0.35;
    camara.position.set(0, 0, vista.distanciaCamara);

    vista.porPixel = (2 * TAN_CAMPO * (distancia - (1 - plano))) / alto;
    vista.nivel = Math.log2(360 / ((256 * vista.porPixel * 180) / Math.PI));

    const cercania = acotar((vista.distanciaCamara - (1 - plano)) * 0.35, 0.002, 0.1);
    if (Math.abs(cercania - camara.near) > cercania * 0.05) {
      camara.near = cercania;
      vista.centroY = null;
    }

    const alturaDestino = fichaY ?? globoY + (planoY - globoY) * plano;
    altura =
      altura === null || sinMovimiento
        ? alturaDestino
        : altura + (alturaDestino - altura) * (1 - Math.exp(-dt * 7));
    const x = ancho / 2 + (planoX - ancho / 2) * plano;
    if (
      vista.centroY === null ||
      Math.abs(altura - vista.centroY) > 0.25 ||
      Math.abs(x - vista.centroX) > 0.25
    ) {
      vista.centroX = x;
      vista.centroY = altura;
      camara.setViewOffset(ancho, alto, -(x - ancho / 2), -(altura - alto / 2), ancho, alto);
      camara.updateProjectionMatrix();
    }
  }

  function dibujar() {
    const { entrada, plano, distanciaCamara, lonVisible: lon, latVisible: lat } = vista;
    /* radio con que se ve el planeta en el plano de la gloria y de la figura */
    const silueta =
      Math.tan(Math.asin(Math.min(1 / distanciaCamara, 0.999))) * (distanciaCamara - PLANO_FIGURA);
    /* la gloria y la figura desaparecen al desplegar el planisferio */
    const presencia = 1 - suavizar(0, 0.45, plano);
    vista.pixelesDeLuz = (11 + 8 * suavizar(1, 6, vista.zoom)) * densidad;

    globo.actualizar({ lon, lat, plano });
    luces.actualizar({
      lon,
      lat,
      plano,
      pixeles: vista.pixelesDeLuz,
      opacidad: suavizar(0.8, 1, entrada),
      tiempo: sinMovimiento ? 0 : tiempo,
    });
    cielo.actualizar({ lon, lat, silueta, opacidad: suavizar(0.55, 1, entrada) * presencia, tiempo });
    figura.actualizar({ silueta, radio: encuadre.radio, entrada, presencia, tiempo });

    medirVentana(vista);
    detalle.actualizar();
    renderizador.render(escena, camara);
    rotulos.actualizar();
  }

  /* ---- luces ---- */

  function marcarLuces() {
    luces.marcar(visibles, vista.elegida);
    rotulos.invalidar();
  }

  /** Luces a menos de `margen` píxeles de un punto, de más cerca a más lejos. */
  function lucesJuntoA(x, y, margen) {
    const encontradas = [];
    for (let i = 0; i < luces.cuantas; i++) {
      if (!luces.seVe(i)) continue;
      const p = proyectar(luces.lon(i), luces.lat(i));
      if (!p) continue;
      const distancia = Math.hypot(p[0] - x, p[1] - y);
      if (distancia < margen) encontradas.push({ i, distancia });
    }
    return encontradas.sort((a, b) => a.distancia - b.distancia);
  }

  /** Varias luces bajo el dedo: el planeta se acerca hasta separarlas. */
  function separar(indices) {
    const referencia = luces.lon(indices[0]);
    let lon = 0,
      lat = 0;
    for (const i of indices) {
      lon += enVuelta(luces.lon(i) - referencia);
      lat += luces.lat(i);
    }
    lon = referencia + lon / indices.length;
    lat /= indices.length;
    let radio = 0;
    for (const i of indices) {
      const dx = enVuelta(luces.lon(i) - lon) * Math.cos(lat),
        dy = luces.lat(i) - lat;
      radio = Math.max(radio, Math.hypot(dx, dy));
    }
    vista.elegida = -1;
    marcarLuces();
    vista.vuelo = [enVuelta(lon), lat];
    const abarcar = (radio * 2) / (0.38 * Math.min(vista.ancho, vista.alto * 0.55));
    vista.zoomDestino = acotarZoom(Math.max(vista.zoomDestino * 1.8, zoomPara(abarcar)));
    avisos.soltar();
  }

  escucharGestos(
    lienzo,
    vista,
    {
      pulsar() {
        avisos.senalar(null);
        avisos.pulsar();
      },
      pasar(x, y, margen) {
        if (vista.entrada < 1) return;
        const [luz] = lucesJuntoA(x, y, margen);
        lienzo.style.cursor = luz ? 'pointer' : '';
        avisos.senalar(luz ? { indice: luz.i, x, y } : null);
      },
      salir: () => avisos.senalar(null),
      tocar(x, y, margen) {
        if (vista.entrada < 1) return;
        const juntas = lucesJuntoA(x, y, margen);
        if (!juntas.length) {
          if (vista.elegida >= 0) avisos.soltar();
          return;
        }
        const [primera, segunda] = juntas;
        const estaClaro =
          !segunda ||
          primera.distancia < segunda.distancia * 0.55 ||
          vista.zoomDestino >= vista.zoomMaximo * 0.97;
        if (estaClaro) avisos.elegir(primera.i);
        else separar(juntas.map(({ i }) => i));
      },
      escapar() {
        if (vista.elegida < 0) return false;
        avisos.soltar();
        return true;
      },
    },
    cancelar.signal,
  );

  /* ---- carga ---- */

  cargarRelieve(renderizador, (kB) => avisos.carga({ fase: 'cargando', kB }), cancelar.signal)
    .then((textura) => {
      if (cancelar.signal.aborted) return;
      globo.ponerMapa(textura);
      relieveListo = true;
      ultimo = performance.now();
      avisos.carga({ fase: 'listo' });
    })
    .catch(() => {
      if (!cancelar.signal.aborted) avisos.carga({ fase: 'error' });
    });

  /** El mapa de cerca se descarga cuando el planeta ya ha llegado. */
  async function ponerDetalle() {
    mapaPedido = true;
    try {
      const mapa = await cargarMapa(cancelar.signal);
      if (cancelar.signal.aborted) return;
      detalle.construir(mapa);
      rotulos.ponerNombres(mapa);
    } catch {
      /* sin este mapa el planeta funciona igual, con menos detalle de cerca */
    }
  }

  lienzo.addEventListener(
    'webglcontextlost',
    (ev) => {
      ev.preventDefault();
      avisos.carga({ fase: 'sin-webgl' });
    },
    { signal: cancelar.signal },
  );

  encuadrar();
  peticion = requestAnimationFrame(cuadro);

  /* ---- órdenes ---- */

  const cambiarZoom = (zoom) => {
    vista.zoomDestino = acotarZoom(zoom);
    vista.ultimoToque = performance.now();
  };

  return {
    /** @param {Set<string>} estados los que se muestran, por su identificador */
    ponerVisibles(estados) {
      visibles = estados;
      marcarLuces();
    },

    /** @param {'globo' | 'planisferio'} modo */
    ponerModo(modo) {
      planoDestino = modo === 'planisferio' ? 1 : 0;
    },

    /** @param {string} id imagen de la Virgen, del catálogo de src/virgen */
    ponerImagen(id) {
      figura.ponerImagen(id);
    },

    /**
     * Marca una luz y vuela hacia ella, o quita la marca.
     * @param {number | null} indice posición en la lista de apariciones
     */
    seleccionar(indice) {
      if (indice === null) {
        /* si la marca ya la había quitado separar(), no se interrumpe su vuelo */
        if (vista.elegida < 0) return;
        vista.elegida = -1;
        vista.vuelo = null;
        marcarLuces();
        return;
      }
      vista.elegida = indice;
      marcarLuces();
      avisos.senalar(null);
      const lon = luces.lon(indice),
        lat = luces.lat(indice);
      vista.vuelo = [lon, lat];
      /* se acerca hasta ver el entorno; si hay otra luz cerca, hasta que queden bien separadas */
      let minima = 1;
      for (let j = 0; j < luces.cuantas; j++) {
        if (j === indice || !luces.seVe(j)) continue;
        const dy = luces.lat(j) - lat;
        if (Math.abs(dy) > minima) continue;
        minima = Math.min(minima, Math.hypot(enVuelta(luces.lon(j) - lon) * Math.cos(lat), dy));
      }
      const porPixel = Math.min(DETALLE_FICHA, minima / 46);
      vista.zoomDestino = acotarZoom(Math.max(vista.zoomDestino, zoomPara(porPixel)));
    },

    acercar: () => cambiarZoom(vista.zoomDestino * 2),
    alejar: () => cambiarZoom(vista.zoomDestino / 2),

    /** Se aleja hasta ver el planeta entero. */
    verEntero() {
      vista.velLon = vista.velLat = 0;
      cambiarZoom(1);
    },

    /** Avisa de que ha cambiado el hueco libre; se vuelve a medir al empezar el próximo cuadro. */
    encuadrar() {
      porEncuadrar = true;
    },

    /** Avisa de que algo ha empezado o dejado de tapar los rótulos. */
    repintarRotulos() {
      rotulos.invalidar();
    },

    /** Para el planeta y libera la memoria gráfica. */
    destruir() {
      cancelar.abort();
      cancelAnimationFrame(peticion);
      detalle.destruir();
      liberar(escena);
      renderizador.resetState();
      renderizador.dispose();
    },
  };
}
