import * as THREE from 'three';
import { ESTADO } from '../../datos/estados.js';
import { GRADO } from '../../utiles/matematicas.js';
import lucesVert from '../shaders/luces.vert.glsl?raw';
import lucesFrag from '../shaders/luces.frag.glsl?raw';

const OCULTA = 0,
  VISIBLE = 1,
  ELEGIDA = 2;

/**
 * Las luces de las apariciones: un punto por lugar, del color y el tamaño de su estado ante la Iglesia.
 * @param {THREE.Scene} escena
 * @param {object[]} apariciones
 */
export function crearLuces(escena, apariciones) {
  const n = apariciones.length;
  const lugares = new Float32Array(n * 2),
    colores = new Float32Array(n * 3),
    tamanos = new Float32Array(n),
    situaciones = new Float32Array(n).fill(VISIBLE);

  const color = new THREE.Color();
  apariciones.forEach((a, i) => {
    const estado = ESTADO[a.estado];
    lugares[i * 2] = a.lon * GRADO;
    lugares[i * 2 + 1] = a.lat * GRADO;
    color.set(estado.color).toArray(colores, i * 3);
    tamanos[i] = estado.tamano;
  });

  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  geometria.setAttribute('aLugar', new THREE.BufferAttribute(lugares, 2));
  geometria.setAttribute('aColor', new THREE.BufferAttribute(colores, 3));
  geometria.setAttribute('aTamano', new THREE.BufferAttribute(tamanos, 1));
  geometria.setAttribute('aSituacion', new THREE.BufferAttribute(situaciones, 1));

  const uniformes = {
    uLon: { value: 0 },
    uLat: { value: 0 },
    uPlano: { value: 0 },
    uPixeles: { value: 10 },
    uOpacidad: { value: 0 },
    uTiempo: { value: 0 },
  };
  const luces = new THREE.Points(
    geometria,
    new THREE.ShaderMaterial({
      uniforms: uniformes,
      vertexShader: lucesVert,
      fragmentShader: lucesFrag,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    }),
  );
  luces.frustumCulled = false;
  luces.renderOrder = 4;
  escena.add(luces);

  return {
    cuantas: n,
    lon: (i) => lugares[i * 2],
    lat: (i) => lugares[i * 2 + 1],
    seVe: (i) => situaciones[i] !== OCULTA,
    /**
     * @param {Set<string>} visibles estados que se muestran
     * @param {number} elegida índice de la elegida, o −1
     */
    marcar(visibles, elegida) {
      apariciones.forEach((a, i) => {
        situaciones[i] = !visibles.has(a.estado) ? OCULTA : i === elegida ? ELEGIDA : VISIBLE;
      });
      geometria.attributes.aSituacion.needsUpdate = true;
    },
    actualizar({ lon, lat, plano, pixeles, opacidad, tiempo }) {
      uniformes.uLon.value = lon;
      uniformes.uLat.value = lat;
      uniformes.uPlano.value = plano;
      uniformes.uPixeles.value = pixeles;
      uniformes.uOpacidad.value = opacidad;
      uniformes.uTiempo.value = tiempo;
    },
  };
}
