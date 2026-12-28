import * as THREE from 'three';
import { acotar, enVuelta } from '../utiles/matematicas.js';

/** Campo de visión vertical de la cámara, en grados. */
export const CAMPO = 30;
/** Tangente de la mitad del campo: relaciona distancias y tamaños en pantalla. */
export const TAN_CAMPO = Math.tan((CAMPO * Math.PI) / 360);

/**
 * Prepara la función que dice dónde cae un lugar de la Tierra en la pantalla.
 *
 * Hace en JavaScript la misma cuenta que globo.vert.glsl y luces.vert.glsl hacen en la tarjeta gráfica, para
 * saber qué luz se toca y dónde va cada rótulo.
 *
 * @param {object} vista estado de la vista (ver motor.js)
 * @param {THREE.Camera} camara
 * @returns {(lon: number, lat: number) => [number, number] | null} de radianes a píxeles; null si el lugar
 *   queda en la cara oculta del globo
 */
export function crearProyeccion(vista, camara) {
  const p = new THREE.Vector3();
  return (lon, lat) => {
    const { plano, distanciaCamara } = vista;
    const c = Math.max(1 - plano, 0.015),
      rho = 1 / c;
    /* punto sobre la esfera, con la vista ya centrada en longitud */
    const lam = enVuelta(lon - vista.lonVisible) * c,
      phi = lat * c;
    const x = Math.cos(phi) * Math.sin(lam),
      y = Math.sin(phi),
      z = Math.cos(phi) * Math.cos(lam);
    /* inclinación hasta la latitud del centro */
    const a = vista.latVisible * c,
      y2 = y * Math.cos(a) - z * Math.sin(a),
      z2 = y * Math.sin(a) + z * Math.cos(a);
    p.set(x * rho, y2 * rho, z2 * rho + (1 - plano) - rho);

    const haciaCamara = -x * p.x - y2 * p.y + z2 * (distanciaCamara - p.z);
    const deFrente = plano > 0.6 || haciaCamara > 0.02 * acotar(distanciaCamara - 1, 0.001, 1);
    if (!deFrente) return null;
    p.project(camara);
    return [((p.x + 1) / 2) * vista.ancho, ((1 - p.y) / 2) * vista.alto];
  };
}

/**
 * Calcula la ventana de longitud y latitud que cubre la pantalla, con un 12 % de margen, y apunta su mitad
 * en `vista.semiLon` y `vista.semiLat`. La usan la textura de detalle y los rótulos.
 */
export function medirVentana(vista) {
  const { ancho, alto, plano, porPixel, distanciaCamara } = vista;
  const cx = vista.centroX ?? ancho / 2,
    cy = vista.centroY ?? alto / 2;
  /* ángulo del planeta que abarcan esos píxeles desde el centro */
  const angulo = (pixeles) => {
    const al = Math.atan((pixeles * 2 * TAN_CAMPO) / alto),
      sn = distanciaCamara * Math.sin(al),
      enGlobo = sn >= 1 ? Math.acos(Math.min(1, 1 / distanciaCamara)) : Math.asin(sn) - al;
    return enGlobo + (pixeles * porPixel - enGlobo) * plano;
  };
  vista.semiLat = Math.min(angulo(Math.max(cy, alto - cy)) * 1.12 + 2e-4, 1.5);
  /* cerca de los polos los meridianos se juntan y caben más grados de longitud */
  const cl = Math.cos(Math.min(Math.abs(vista.latVisible) + vista.semiLat, 1.5));
  vista.semiLon = Math.min((angulo(Math.max(cx, ancho - cx)) * 1.12 + 2e-4) / (cl + (1 - cl) * plano), 3.1);
}
