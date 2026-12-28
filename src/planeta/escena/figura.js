import * as THREE from 'three';
import { suavizar } from '../../utiles/matematicas.js';
import { alturaCabeza } from '../../virgen/catalogo.js';
import { dibujarVirgen } from '../../virgen/dibujar.js';
import { ALTO } from '../../virgen/geometria.js';
import aureolaVert from '../shaders/aureola.vert.glsl?raw';
import aureolaFrag from '../shaders/aureola.frag.glsl?raw';

/** Altura de la figura respecto al radio del planeta. */
export const ALTURA_FIGURA = 1.1;

/** Radio de la corona de estrellas y tamaño de cada una, en unidades del dibujo (600 de alto). */
const RADIO_CORONA = 82,
  TAMANO_ESTRELLA = 42;
/** Lo que se hunde la figura en el planeta, en unidades del dibujo. */
const APOYO = 23;

/** Estrella de ocho puntas con su resplandor. */
function crearEstrella() {
  const s = 128,
    lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = s;
  const ctx = lienzo.getContext('2d');
  ctx.translate(s / 2, s / 2);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, s / 2);
  g.addColorStop(0, 'rgba(255,232,170,.6)');
  g.addColorStop(0.3, 'rgba(255,214,130,.14)');
  g.addColorStop(1, 'rgba(255,214,130,0)');
  ctx.fillStyle = g;
  ctx.fillRect(-s / 2, -s / 2, s, s);
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8 - Math.PI / 2,
      r = i % 2 ? 6 : i % 4 ? 22 : 44;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fillStyle = '#fff1c9';
  ctx.fill();
  return new THREE.CanvasTexture(lienzo);
}

/** Las doce estrellas de la corona. */
function crearCorona() {
  const textura = crearEstrella();
  return Array.from({ length: 12 }, () => {
    const estrella = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textura,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    estrella.renderOrder = 8;
    return estrella;
  });
}

/**
 * La Mujer vestida de sol sobre el planeta: aureola, figura dibujada y corona de doce estrellas.
 * @param {THREE.Scene} escena
 * @param {{z: number, sinMovimiento: boolean}} opciones profundidad del plano en que está la figura y si el
 *   usuario prefiere que no haya animaciones
 */
export function crearFigura(escena, { z, sinMovimiento }) {
  const corona = crearCorona();
  const aureola = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      uniforms: { uOpacidad: { value: 0 }, uTiempo: { value: 0 } },
      vertexShader: aureolaVert,
      fragmentShader: aureolaFrag,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  aureola.renderOrder = 5;
  const virgen = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, depthTest: false }),
  );
  virgen.renderOrder = 6;
  escena.add(...corona, aureola, virgen);

  let imagen = null;

  return {
    /** Cambia el dibujo por el de otra advocación. */
    ponerImagen(id) {
      if (id === imagen) return;
      imagen = id;
      const textura = new THREE.CanvasTexture(dibujarVirgen(id));
      textura.anisotropy = 2;
      virgen.material.map?.dispose();
      virgen.material.map = textura;
      virgen.material.needsUpdate = true;
    },

    /**
     * @param {object} cuadro
     * @param {number} cuadro.silueta radio con que se ve el planeta en el plano de la figura
     * @param {number} cuadro.radio radio del planeta en píxeles
     * @param {number} cuadro.entrada avance de la llegada desde el espacio, de 0 a 1
     * @param {number} cuadro.presencia 1 en el globo, 0 en el planisferio
     * @param {number} cuadro.tiempo segundos
     */
    actualizar({ silueta, radio, entrada, presencia, tiempo }) {
      if (!imagen) return;
      /* la figura se apoya en lo alto del planeta */
      const alto = silueta * ALTURA_FIGURA,
        pie = silueta * 0.972 - (alto * APOYO) / ALTO,
        cabeza = pie + (alto * (ALTO - alturaCabeza(imagen))) / ALTO;
      const opacidad = suavizar(0.6, 0.8, entrada) * presencia;
      virgen.scale.set((alto * 2) / 3, alto, 1);
      virgen.position.set(0, pie + alto / 2, z);
      virgen.material.opacity = opacidad;
      virgen.visible = opacidad > 0.004;

      /* al aparecer, la aureola da un destello */
      const destello = Math.exp(-Math.pow((entrada - 0.7) / 0.07, 2));
      const { uOpacidad, uTiempo } = aureola.material.uniforms;
      aureola.scale.set(alto * 1.3, alto * 1.55, 1);
      aureola.position.set(0, pie + alto * 0.5, z);
      uTiempo.value = tiempo;
      uOpacidad.value = (opacidad + destello * 1.6) * presencia;
      aureola.visible = uOpacidad.value > 0.004;

      /* las estrellas se encienden una a una y luego titilan */
      corona.forEach((estrella, k) => {
        const angulo = (k / 12) * 2 * Math.PI,
          distancia = (alto * RADIO_CORONA) / ALTO,
          tamano = Math.max((alto * TAMANO_ESTRELLA) / ALTO, (10 * silueta) / radio);
        estrella.position.set(Math.sin(angulo) * distancia, cabeza + Math.cos(angulo) * distancia, z);
        estrella.scale.set(tamano, tamano, 1);
        const encendida = suavizar(0.76 + k * 0.016, 0.8 + k * 0.016, entrada);
        const brillo = sinMovimiento ? 0.95 : 0.8 + 0.2 * Math.sin(tiempo * 1.3 - k * 0.52);
        estrella.material.opacity = encendida * presencia * brillo;
        estrella.visible = estrella.material.opacity > 0.004;
      });
    },
  };
}
