import * as THREE from 'three';
import { suavizar } from '../utiles/matematicas.js';
import rellenoVert from './shaders/relleno.vert.glsl?raw';
import lineasVert from './shaders/lineas.vert.glsl?raw';
import lineasFrag from './shaders/lineas.frag.glsl?raw';

/*
 * Detalle del mapa: costas, lagos, fronteras y ríos de Natural Earth.
 *
 * De lejos basta la imagen del relieve. De cerca, estos trazados se dibujan en una textura aparte que cubre
 * solo la zona a la vista, y globo.frag.glsl la mezcla con el planeta: tierra en rojo, fronteras en verde y
 * ríos en azul. Se vuelve a dibujar cada vez que la vista se mueve, así que las líneas siempre salen nítidas.
 *
 * Cada trazado de mapa.json es una serie de enteros de 16 bits:
 *   número de puntos (2 enteros), clase, longitud (2), latitud (2) y, por cada punto más, lo que se desplaza
 */

/** Zoom entre el que empieza a verse el detalle y el que ya se ve del todo. */
const ZOOM_DETALLE = [4.2, 7];
/** Milisegundos que tarda en aparecer la primera vez. */
const APARICION = 700;
/** Lado máximo de la textura, en píxeles. */
const LADO_MAXIMO = 2048;
/** Grosor de los ríos según su importancia y grosor de las fronteras, en píxeles. */
const GROSOR_RIOS = [1.1, 1.5, 2.1],
  GROSOR_FRONTERAS = 1.5;

const FRONTERAS = new THREE.Vector3(0, 1, 0),
  RIOS = new THREE.Vector3(0, 0, 1);

/** De texto en base64 a enteros de 16 bits. */
function descifrar(texto) {
  const binario = atob(texto),
    bytes = new Uint8Array(binario.length);
  for (let i = 0; i < binario.length; i++) bytes[i] = binario.charCodeAt(i);
  return new Int16Array(bytes.buffer);
}

/** Entero de 32 bits guardado en dos de 16. */
const entero32 = (a, i) => (a[i] & 65535) | (a[i + 1] << 16);

/** Recorre los trazados de una serie: `visitar(puntos, clase, inicio)`. */
function porTrazado(serie, visitar) {
  for (let i = 0; i < serie.length;) {
    const puntos = entero32(serie, i);
    visitar(puntos, serie[i + 2], i + 3);
    i += 7 + (puntos - 1) * 2;
  }
}

/**
 * Triángulos de la tierra: cada anillo de costa o de lago, en abanico desde su primer punto. Se solapan y se
 * salen del contorno a propósito; el esténcil se encarga de dejar solo el interior.
 */
function geometriaDeRelleno(serie, aRadianes) {
  let vertices = 0,
    triangulos = 0;
  porTrazado(serie, (puntos) => {
    vertices += puntos;
    triangulos += puntos - 2;
  });
  const lugares = new Float32Array(vertices * 2),
    indices = new Uint32Array(triangulos * 3);
  let v = 0,
    q = 0;
  porTrazado(serie, (puntos, _clase, i) => {
    let x = entero32(serie, i),
      y = entero32(serie, i + 2);
    i += 4;
    const primero = v;
    for (let j = 0; j < puntos; j++) {
      if (j > 0) {
        x += serie[i++];
        y += serie[i++];
      }
      lugares[v * 2] = x * aRadianes;
      lugares[v * 2 + 1] = y * aRadianes;
      if (j > 1) {
        indices[q++] = primero;
        indices[q++] = v - 1;
        indices[q++] = v;
      }
      v++;
    }
  });
  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute('aPunto', new THREE.BufferAttribute(lugares, 2));
  geometria.setIndex(new THREE.BufferAttribute(indices, 1));
  return geometria;
}

/**
 * Líneas con grosor: cada tramo es un rectángulo de cuatro vértices que el shader ensancha en píxeles.
 * @param {(clase: number) => [number, number]} trazo grosor y nivel de zoom desde el que se ve
 */
function geometriaDeLineas(serie, aRadianes, trazo) {
  let tramos = 0;
  porTrazado(serie, (puntos) => {
    tramos += puntos - 1;
  });
  const puntos = new Float32Array(tramos * 8),
    otros = new Float32Array(tramos * 8),
    trazos = new Float32Array(tramos * 12),
    indices = new Uint32Array(tramos * 6);
  let e = 0;
  porTrazado(serie, (cuantos, clase, i) => {
    const [grosor, nivel] = trazo(clase);
    let x = entero32(serie, i),
      y = entero32(serie, i + 2);
    i += 4;
    for (let j = 1; j < cuantos; j++) {
      const x1 = x + serie[i++],
        y1 = y + serie[i++];
      for (let u = 0; u < 4; u++) {
        const alPrincipio = u < 2,
          o = e * 8 + u * 2,
          t = e * 12 + u * 3;
        puntos[o] = (alPrincipio ? x : x1) * aRadianes;
        puntos[o + 1] = (alPrincipio ? y : y1) * aRadianes;
        otros[o] = (alPrincipio ? x1 : x) * aRadianes;
        otros[o + 1] = (alPrincipio ? y1 : y) * aRadianes;
        trazos[t] = u === 0 || u === 3 ? 1 : -1;
        trazos[t + 1] = grosor;
        trazos[t + 2] = nivel;
      }
      const v = e * 4;
      indices.set([v, v + 1, v + 2, v + 1, v + 3, v + 2], e * 6);
      e++;
      x = x1;
      y = y1;
    }
  });
  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute('aPunto', new THREE.BufferAttribute(puntos, 2));
  geometria.setAttribute('aOtro', new THREE.BufferAttribute(otros, 2));
  geometria.setAttribute('aTrazo', new THREE.BufferAttribute(trazos, 3));
  geometria.setIndex(new THREE.BufferAttribute(indices, 1));
  return geometria;
}

/** Cada triángulo del abanico invierte el esténcil: al final solo queda marcado el interior de los anillos. */
const materialDeAbanico = (uniformes) =>
  new THREE.ShaderMaterial({
    uniforms: uniformes,
    vertexShader: rellenoVert,
    fragmentShader: 'void main() { gl_FragColor = vec4(0.); }',
    colorWrite: false,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
    stencilWrite: true,
    stencilFunc: THREE.AlwaysStencilFunc,
    stencilFail: THREE.InvertStencilOp,
    stencilZFail: THREE.InvertStencilOp,
    stencilZPass: THREE.InvertStencilOp,
  });

/** Pinta de rojo lo que el esténcil ha dejado marcado: tierra menos lagos. */
const materialDeTierra = () =>
  new THREE.ShaderMaterial({
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: 'void main() { gl_FragColor = vec4(1., 0., 0., 1.); }',
    depthTest: false,
    depthWrite: false,
    stencilWrite: true,
    stencilFunc: THREE.NotEqualStencilFunc,
    stencilRef: 0,
  });

const materialDeLineas = (uniformes) =>
  new THREE.ShaderMaterial({
    uniforms: uniformes,
    vertexShader: lineasVert,
    fragmentShader: lineasFrag,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

/**
 * @param {THREE.WebGLRenderer} renderizador
 * @param {object} vista estado de la vista (ver motor.js)
 * @param {object} globo uniformes del planeta, donde se deja la textura
 * @param {number} densidad píxeles reales por píxel CSS
 */
export function crearDetalle(renderizador, vista, globo, densidad) {
  const escena = new THREE.Scene(),
    camara = new THREE.Camera();
  const comunes = {
    uVentana: { value: new THREE.Vector4(0, 0, 1, 1) },
    uMedida: { value: new THREE.Vector2(1, 1) },
    uNivel: { value: 0 },
  };
  /* copia del mapa, corrida una vuelta, para cuando la vista cruza el meridiano 180 */
  const vueltaDeLaCopia = { value: 0 };
  let copia = [];
  let textura = null,
    dibujado = '',
    nacimiento = 0,
    construido = false;

  const anadir = (geometria, material, orden) => {
    const malla = new THREE.Mesh(geometria, material);
    malla.frustumCulled = false;
    malla.renderOrder = orden;
    escena.add(malla);
    return malla;
  };

  /** Ajusta la textura al tamaño de la pantalla; si ya vale, la deja como está. */
  function ajustarTamano() {
    if (!construido) return;
    const { ancho, alto } = vista;
    const cx = vista.centroX ?? ancho / 2,
      cy = vista.centroY ?? alto / 2,
      maximo = Math.min(LADO_MAXIMO, renderizador.capabilities.maxTextureSize);
    const w = Math.min(maximo, Math.ceil(2.2 * Math.max(cx, ancho - cx) * densidad)),
      h = Math.min(maximo, Math.ceil(2.2 * Math.max(cy, alto - cy, alto * 0.62) * densidad));
    if (textura && Math.abs(w - textura.width) < w * 0.08 && Math.abs(h - textura.height) < h * 0.08) return;
    textura?.dispose();
    textura = new THREE.WebGLRenderTarget(w, h, {
      samples: renderizador.capabilities.isWebGL2 ? 4 : 0,
      depthBuffer: true,
      stencilBuffer: true,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      generateMipmaps: false,
    });
    comunes.uMedida.value.set(w, h);
    globo.uDetalle.value = textura.texture;
    dibujado = '';
  }

  return {
    ajustarTamano,

    /** Prepara los trazados de mapa.json. */
    construir({ escala, relleno, fronteras, rios }) {
      const aRadianes = Math.PI / 180 / escala;
      const tierra = geometriaDeRelleno(descifrar(relleno), aRadianes),
        lineasDeFronteras = geometriaDeLineas(descifrar(fronteras), aRadianes, () => [GROSOR_FRONTERAS, 0]),
        /* la clase de un río es su nivel de zoom por diez más su importancia */
        lineasDeRios = geometriaDeLineas(descifrar(rios), aRadianes, (clase) => [
          GROSOR_RIOS[clase % 10],
          Math.floor(clase / 10),
        ]);

      const { uVentana, uMedida, uNivel } = comunes;
      const capas = (uVuelta) => {
        const lineas = (canal) =>
          materialDeLineas({ uVentana, uMedida, uNivel, uVuelta, uCanal: { value: canal } });
        return [
          anadir(tierra, materialDeAbanico({ uVentana, uVuelta }), 0),
          anadir(lineasDeFronteras, lineas(FRONTERAS), 2),
          anadir(lineasDeRios, lineas(RIOS), 2),
        ];
      };
      anadir(new THREE.PlaneGeometry(2, 2), materialDeTierra(), 1);
      capas({ value: 0 });
      copia = capas(vueltaDeLaCopia);

      construido = true;
      nacimiento = performance.now();
      ajustarTamano();
    },

    /** Dibuja la textura si la vista se ha movido y dice al planeta cuánto debe verse. */
    actualizar() {
      const peso = textura
        ? suavizar(...ZOOM_DETALLE, vista.zoom) *
          suavizar(0.97, 1, vista.entrada) *
          suavizar(0, APARICION, performance.now() - nacimiento)
        : 0;
      globo.uDetallePeso.value = peso;
      if (!peso) return;

      const { lonVisible, latVisible, semiLon, semiLat } = vista;
      const clave = lonVisible.toFixed(7) + latVisible.toFixed(7) + semiLon.toFixed(6) + semiLat.toFixed(6);
      if (clave === dibujado) return;
      dibujado = clave;

      comunes.uVentana.value.set(lonVisible, latVisible, 1 / semiLon, 1 / semiLat);
      comunes.uNivel.value = vista.nivel;
      globo.uDetalleEscala.value.set(0.5 / semiLon, 0.5 / semiLat);
      globo.uDetalleLat.value = latVisible;
      vueltaDeLaCopia.value = lonVisible > 0 ? 2 * Math.PI : -2 * Math.PI;
      for (const malla of copia) malla.visible = Math.abs(lonVisible) + semiLon > Math.PI;

      renderizador.setRenderTarget(textura);
      renderizador.render(escena, camara);
      renderizador.setRenderTarget(null);
    },

    destruir() {
      textura?.dispose();
      escena.traverse((objeto) => {
        objeto.geometry?.dispose();
        objeto.material?.dispose();
      });
    },
  };
}
