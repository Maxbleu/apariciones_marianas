import { porReconocimiento } from '../utiles/busqueda.js';
import { GRADO, acotar, enVuelta, suavizar } from '../utiles/matematicas.js';
import { ANCHO_GRANDE } from './encuadre.js';

/*
 * Rótulos sobre el mapa: países y ciudades en tinta, apariciones en claro, y la escala gráfica.
 *
 * Van en un lienzo 2D encima del planeta. Aparecen al acercarse y nunca se pisan: cada rótulo que se pinta
 * reserva su sitio, y el que no encuentra hueco no sale. Por eso importa el orden: primero la luz elegida,
 * luego los países, la escala, las apariciones de mayor a menor reconocimiento y, al final, las ciudades.
 */

/** Nivel de zoom desde el que hay rótulos y nivel desde el que se nombran las apariciones. */
const NIVEL_ROTULOS = 3.4,
  NIVEL_APARICIONES = 6.2;
/** Cuántas apariciones y cuántas ciudades se nombran como mucho a la vez. */
const MAXIMO_APARICIONES = 70,
  MAXIMO_CIUDADES = 80;
/** Zonas de la página que tapan el mapa y donde no debe caer ningún rótulo. */
const ZONAS_OCUPADAS = ['leyenda', 'controles', 'ficha', 'herramientas', 'buscador'];
/** Longitudes de la escala gráfica, en kilómetros. */
const ESCALAS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000];
const RADIO_TIERRA = 6371;

const SERIF = 'Spectral,Georgia,serif',
  ROMANA = 'Marcellus,Georgia,serif';

/** Nombre abreviado para que quepa junto a su luz. */
const abreviar = (nombre) => {
  const corto = nombre.replace(/^Aparici(ón|ones) en /, '');
  return corto.length > 34 ? `${corto.slice(0, 32).trimEnd()}…` : corto;
};

/**
 * @param {object} opciones
 * @param {HTMLCanvasElement} opciones.lienzo lienzo 2D que cubre la pantalla
 * @param {object} opciones.vista estado de la vista (ver motor.js)
 * @param {object[]} opciones.apariciones
 * @param {object} opciones.luces las luces de la escena (ver escena/luces.js)
 * @param {Function} opciones.proyectar de longitud y latitud a píxeles
 * @param {Function} opciones.medir sitio que ocupa cada zona de la página
 * @param {number} opciones.densidad píxeles reales por píxel CSS
 */
export function crearRotulos({ lienzo, vista, apariciones, luces, proyectar, medir, densidad }) {
  const ctx = lienzo.getContext('2d');
  const conEspaciado = 'letterSpacing' in ctx;
  const espaciar = (espacio) => {
    if (conEspaciado) ctx.letterSpacing = espacio;
  };
  const cortos = apariciones.map((a) => abreviar(a.nombre));

  let paises = [],
    poblaciones = [];
  /* lo que se pintó la última vez; null obliga a repintar */
  let pintado = null;
  /* rectángulos ya ocupados: [x, y, ancho, alto] */
  let ocupados = [];

  const libre = (x, y, w, h) =>
    ocupados.every((r) => x >= r[0] + r[2] || x + w <= r[0] || y >= r[1] + r[3] || y + h <= r[1]);
  const enVentana = (lon, lat) =>
    Math.abs(lat - vista.latVisible) < vista.semiLat &&
    Math.abs(enVuelta(lon - vista.lonVisible)) < vista.semiLon;

  /**
   * Escribe un nombre junto a un punto: prueba a la derecha, a la izquierda, encima, debajo y en diagonal.
   * @param {number} hueco separación entre el punto y el texto
   * @param {number} alto altura de la línea
   * @param {boolean} [aLaFuerza] lo escribe a la derecha aunque pise algo
   * @returns {boolean} si ha cabido
   */
  function escribir(texto, x, y, hueco, alto, aLaFuerza = false) {
    const w = ctx.measureText(texto).width;
    const sitios = [
      [hueco, 0],
      [-hueco - w, 0],
      [-w / 2, -hueco - alto * 0.6],
      [-w / 2, hueco + alto * 0.6],
      [hueco * 0.7, -alto * 0.8],
      [hueco * 0.7, alto * 0.8],
      [-hueco * 0.7 - w, -alto * 0.8],
      [-hueco * 0.7 - w, alto * 0.8],
    ];
    for (const [dx, dy] of sitios) {
      const bx = x + dx,
        by = y + dy - alto / 2;
      const cabe =
        bx > 4 &&
        bx + w < vista.ancho - 4 &&
        by > 4 &&
        by + alto < vista.alto - 4 &&
        libre(bx - 2, by - 1, w + 4, alto + 2);
      if (!cabe && !aLaFuerza) continue;
      ocupados.push([bx - 2, by - 1, w + 4, alto + 2]);
      ctx.strokeText(texto, bx, y + dy);
      ctx.fillText(texto, bx, y + dy);
      return true;
    }
    return false;
  }

  /** Letra clara con cerco oscuro, para las apariciones y la escala. */
  function estiloClaro() {
    ctx.font = `500 13.5px ${SERIF}`;
    ctx.lineWidth = 3.6;
    ctx.strokeStyle = 'rgba(7,12,51,.92)';
    ctx.fillStyle = '#fff6dc';
    espaciar('0px');
  }

  /** Luces que se ven ahora; cada una reserva su sitio antes que cualquier nombre. */
  function lucesALaVista(radio) {
    const { ancho, alto } = vista,
      margen = 30,
      vistas = [];
    for (let i = 0; i < luces.cuantas; i++) {
      if (!luces.seVe(i) || !enVentana(luces.lon(i), luces.lat(i))) continue;
      const p = proyectar(luces.lon(i), luces.lat(i));
      if (!p) continue;
      const [x, y] = p;
      if (x < -margen || x > ancho + margen || y < -margen || y > alto + margen) continue;
      vistas.push({ i, x, y });
      ocupados.push([x - radio, y - radio, radio * 2, radio * 2]);
    }
    return vistas;
  }

  function pintarElegida(vistas, radio) {
    const luz = vistas.find((v) => v.i === vista.elegida);
    if (!luz) return;
    estiloClaro();
    const texto = cortos[luz.i],
      hueco = radio * 1.7 + 4;
    if (!escribir(texto, luz.x, luz.y, hueco, 17)) escribir(texto, luz.x, luz.y, hueco, 17, true);
  }

  function pintarPaises() {
    const { ancho, alto, nivel } = vista;
    ctx.textAlign = 'center';
    for (const pais of paises) {
      if (pais.desde > nivel + 0.4) break;
      /* cada país aparece y desaparece poco a poco entre sus dos niveles */
      const fuerza =
        suavizar(pais.hasta + 2.6, pais.hasta + 1.4, nivel) *
        suavizar(pais.desde - 0.2, pais.desde + 0.4, nivel);
      if (fuerza < 0.05 || !enVentana(pais.lon, pais.lat)) continue;
      const p = proyectar(pais.lon, pais.lat);
      if (!p) continue;
      const [x, y] = p,
        cuerpo = acotar(13 + (nivel - pais.desde) * 2.4, 13, 25);
      ctx.font = `400 ${cuerpo.toFixed(1)}px ${ROMANA}`;
      espaciar(`${(cuerpo * 0.16).toFixed(1)}px`);
      const w = ctx.measureText(pais.nombre).width,
        sitio = [x - w / 2, y - cuerpo * 0.6, w, cuerpo * 1.2];
      if (x < -w / 2 || x > ancho + w / 2 || y < 0 || y > alto || !libre(...sitio)) continue;
      ocupados.push(sitio);
      ctx.lineWidth = 3;
      ctx.strokeStyle = `rgba(255,240,200,${(0.5 * fuerza).toFixed(3)})`;
      ctx.fillStyle = `rgba(9,16,74,${(0.72 * fuerza).toFixed(3)})`;
      ctx.strokeText(pais.nombre, x, y);
      ctx.fillText(pais.nombre, x, y);
    }
    ctx.textAlign = 'left';
    espaciar('0px');
  }

  /** Escala gráfica, en el sitio que deja libre el título. */
  function pintarEscala() {
    const estrecha = vista.ancho < ANCHO_GRANDE,
      kmPorPixel = vista.porPixel * RADIO_TIERRA,
      km = ESCALAS.find((k) => k / kmPorPixel >= 64) || 2000,
      w = km / kmPorPixel,
      x = estrecha ? 20 : 44,
      y = estrecha ? 26 : 40;
    if (w >= vista.ancho * 0.6) return;
    ocupados.push([x - 4, y - 14, w + 70, 30]);
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(7,12,51,.85)';
    ctx.beginPath();
    ctx.moveTo(x, y - 4);
    ctx.lineTo(x, y + 2);
    ctx.lineTo(x + w, y + 2);
    ctx.lineTo(x + w, y - 4);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#f4ecd8';
    ctx.stroke();
    estiloClaro();
    ctx.font = `400 13px ${SERIF}`;
    ctx.strokeText(`${km} km`, x + w + 8, y);
    ctx.fillText(`${km} km`, x + w + 8, y);
  }

  /** Nombres de las apariciones, primero las de mayor reconocimiento. */
  function pintarApariciones(vistas, radio) {
    if (vista.nivel < NIVEL_APARICIONES) return;
    estiloClaro();
    vistas.sort((a, b) => porReconocimiento(apariciones[a.i], apariciones[b.i]));
    let n = 0;
    for (const { i, x, y } of vistas) {
      if (i === vista.elegida) continue;
      if (escribir(cortos[i], x, y, radio * 1.25 + 4, 17) && ++n > MAXIMO_APARICIONES) break;
    }
  }

  function pintarCiudades() {
    const { ancho, alto, nivel } = vista;
    let n = 0;
    for (const ciudad of poblaciones) {
      if (ciudad.desde > nivel + 0.25) break;
      if (!enVentana(ciudad.lon, ciudad.lat)) continue;
      const p = proyectar(ciudad.lon, ciudad.lat);
      if (!p) continue;
      const [x, y] = p,
        r = ciudad.capital ? 2.8 : 2.1,
        sitio = [x - r - 1, y - r - 1, r * 2 + 2, r * 2 + 2];
      if (x < 0 || x > ancho || y < 0 || y > alto || !libre(...sitio)) continue;
      ctx.font = `${ciudad.capital ? '500 13.5px' : '400 12.5px'} ${SERIF}`;
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255,241,205,.5)';
      ctx.fillStyle = 'rgba(9,14,66,.95)';
      if (!escribir(ciudad.nombre, x, y, r + 4, 15)) continue;
      ocupados.push(sitio);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
      if (ciudad.capital) {
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(255,241,205,.9)';
        ctx.stroke();
      }
      if (++n > MAXIMO_CIUDADES) break;
    }
  }

  return {
    /** Nombres de mapa.json; las dos listas vienen ordenadas por el nivel de zoom desde el que se ven. */
    ponerNombres(mapa) {
      paises = mapa.paises.map(([nombre, lat, lon, desde, hasta]) => ({
        nombre,
        lat: lat * GRADO,
        lon: lon * GRADO,
        desde,
        hasta,
      }));
      poblaciones = mapa.poblaciones.map(([nombre, lat, lon, desde, capital]) => ({
        nombre,
        lat: lat * GRADO,
        lon: lon * GRADO,
        desde,
        capital,
      }));
      pintado = null;
    },

    /** Obliga a repintar en el próximo cuadro. */
    invalidar() {
      pintado = null;
    },

    ajustarTamano() {
      lienzo.width = Math.round(vista.ancho * densidad);
      lienzo.height = Math.round(vista.alto * densidad);
      pintado = null;
    },

    /** Repinta los rótulos si la vista ha cambiado. */
    actualizar() {
      const { ancho, alto, lonVisible, latVisible, zoom, plano, elegida, centroY } = vista;
      const hay = vista.entrada >= 1 && vista.cerca && vista.nivel >= NIVEL_ROTULOS;
      const clave = hay
        ? [
            lonVisible.toFixed(7),
            latVisible.toFixed(7),
            zoom.toFixed(3),
            plano.toFixed(3),
            elegida,
            centroY | 0,
          ].join()
        : '';
      if (clave === pintado) return;
      pintado = clave;

      ctx.setTransform(densidad, 0, 0, densidad, 0, 0);
      ctx.clearRect(0, 0, ancho, alto);
      if (!hay) return;

      ocupados = [];
      for (const zona of ZONAS_OCUPADAS) {
        const r = medir(zona);
        if (r) ocupados.push([r.left - 4, r.top - 4, r.width + 8, r.height + 8]);
      }
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      const radio = (vista.pixelesDeLuz / densidad) * 0.36,
        vistas = lucesALaVista(radio);
      pintarElegida(vistas, radio);
      pintarPaises();
      pintarEscala();
      pintarApariciones(vistas, radio);
      pintarCiudades();
    },
  };
}
