import * as THREE from 'three';
import globoVert from '../shaders/globo.vert.glsl?raw';
import globoFrag from '../shaders/globo.frag.glsl?raw';

/**
 * El planeta: una rejilla que se dobla en esfera o se despliega en planisferio.
 * @param {THREE.Scene} escena
 */
export function crearGlobo(escena) {
  const uniformes = {
    uMapa: { value: null },
    uLon: { value: 0 },
    uLat: { value: 0 },
    uPlano: { value: 0 },
    uDetalle: { value: null },
    uDetalleEscala: { value: new THREE.Vector2(1, 1) },
    uDetalleLat: { value: 0 },
    uDetallePeso: { value: 0 },
  };
  const globo = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1, 256, 128),
    new THREE.ShaderMaterial({
      uniforms: uniformes,
      extensions: { derivatives: true },
      vertexShader: globoVert,
      fragmentShader: globoFrag,
    }),
  );
  globo.frustumCulled = false;
  globo.visible = false;
  escena.add(globo);

  return {
    /** Uniformes de la textura de detalle, que rellena detalle.js. */
    uniformes,
    /** Pone el mapa de costas y hace visible el planeta. */
    ponerMapa(textura) {
      uniformes.uMapa.value = textura;
      globo.visible = true;
    },
    actualizar({ lon, lat, plano }) {
      uniformes.uLon.value = lon;
      uniformes.uLat.value = lat;
      uniformes.uPlano.value = plano;
    },
  };
}
