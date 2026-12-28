import * as THREE from 'three';
import { crearAzar } from '../../virgen/geometria.js';
import gloriaVert from '../shaders/gloria.vert.glsl?raw';
import gloriaFrag from '../shaders/gloria.frag.glsl?raw';

/** Lienzo cuadrado ya preparado para pintar en él. */
function lienzoCuadrado(lado) {
  const lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = lado;
  return [lienzo, lienzo.getContext('2d')];
}

/** Fondo: noche ultramar con un leve resplandor central. */
function crearFondo() {
  const [lienzo, ctx] = lienzoCuadrado(512);
  const g = ctx.createRadialGradient(256, 256, 0, 256, 256, 360);
  g.addColorStop(0, '#16298a');
  g.addColorStop(0.45, '#0c1658');
  g.addColorStop(1, '#060a2c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  /* un poco de grano, para que el degradado no haga bandas */
  const imagen = ctx.getImageData(0, 0, 512, 512),
    d = imagen.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 3;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(imagen, 0, 0);
  return new THREE.CanvasTexture(lienzo);
}

/** Punto de luz difuminado con el que se pinta cada estrella. */
function crearPunto() {
  const [lienzo, ctx] = lienzoCuadrado(32);
  const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, '#fff');
  g.addColorStop(0.35, 'rgba(255,255,255,.7)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(lienzo);
}

/** Las tres clases de estrella, de más pequeñas y abundantes a más grandes y escasas. */
const ESTRELLAS = [
  { cuantas: 1100, tamano: 1.5, color: 0xcfd6ff, opacidad: 0.55 },
  { cuantas: 380, tamano: 2.3, color: 0xf4ecd8, opacidad: 0.75 },
  { cuantas: 70, tamano: 3.6, color: 0xffe9b0, opacidad: 0.9 },
];

/** Firmamento: estrellas repartidas al azar en una esfera muy lejana, siempre las mismas. */
function crearFirmamento(densidad) {
  const firmamento = new THREE.Group();
  const punto = crearPunto();
  const azar = crearAzar(20261207);
  for (const { cuantas, tamano, color, opacidad } of ESTRELLAS) {
    const posiciones = new Float32Array(cuantas * 3);
    for (let i = 0; i < cuantas; i++) {
      const u = azar() * 2 - 1,
        a = azar() * Math.PI * 2,
        r = Math.sqrt(1 - u * u),
        lejania = 260 + azar() * 120;
      posiciones[i * 3] = lejania * r * Math.cos(a);
      posiciones[i * 3 + 1] = lejania * u;
      posiciones[i * 3 + 2] = lejania * r * Math.sin(a);
    }
    const geometria = new THREE.BufferGeometry();
    geometria.setAttribute('position', new THREE.BufferAttribute(posiciones, 3));
    firmamento.add(
      new THREE.Points(
        geometria,
        new THREE.PointsMaterial({
          map: punto,
          size: tamano * densidad,
          sizeAttenuation: false,
          color,
          transparent: true,
          opacity: opacidad,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      ),
    );
  }
  return firmamento;
}

/** Gloria: resplandor y rayos tras el planeta. */
function crearGloria(z) {
  const gloria = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.ShaderMaterial({
      uniforms: { uRadio: { value: 1 }, uOpacidad: { value: 0 }, uTiempo: { value: 0 } },
      vertexShader: gloriaVert,
      fragmentShader: gloriaFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  gloria.position.z = z;
  return gloria;
}

/**
 * Todo lo que hay detrás del planeta: fondo, firmamento y gloria.
 * @param {THREE.Scene} escena
 * @param {{densidad: number, z: number}} opciones densidad de píxeles y profundidad de la gloria
 */
export function crearCielo(escena, { densidad, z }) {
  escena.background = crearFondo();
  const firmamento = crearFirmamento(densidad);
  const gloria = crearGloria(z);
  escena.add(firmamento, gloria);

  return {
    /**
     * @param {object} cuadro
     * @param {number} cuadro.lon, cuadro.lat centro de la vista: el cielo gira con él, más despacio
     * @param {number} cuadro.silueta radio con que se ve el planeta en el plano de la gloria
     * @param {number} cuadro.opacidad de la gloria
     * @param {number} cuadro.tiempo segundos
     */
    actualizar({ lon, lat, silueta, opacidad, tiempo }) {
      firmamento.rotation.set(lat * 0.12, -lon * 0.12, 0);
      const { uRadio, uOpacidad, uTiempo } = gloria.material.uniforms;
      uRadio.value = silueta;
      uTiempo.value = tiempo;
      uOpacidad.value = opacidad;
      gloria.visible = opacidad > 0.004;
    },
  };
}
