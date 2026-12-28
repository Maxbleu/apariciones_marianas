import * as THREE from 'three';

/** Los archivos de public/ se piden junto a la página, sea cual sea la carpeta en que esté publicada. */
const enPublico = (archivo) => `${import.meta.env.BASE_URL}${archivo}`;

/**
 * Descarga un archivo y va contando lo que lleva.
 * @returns {Promise<Blob>}
 */
async function descargar(url, alAvanzar, signal) {
  const respuesta = await fetch(url, { signal });
  if (!respuesta.ok || !respuesta.body) throw new Error(`No se ha podido descargar ${url}`);
  const lector = respuesta.body.getReader(),
    partes = [];
  let bytes = 0;
  for (;;) {
    const { done, value } = await lector.read();
    if (done) break;
    partes.push(value);
    bytes += value.length;
    alAvanzar(Math.round(bytes / 1024));
  }
  return new Blob(partes, { type: 'image/png' });
}

/**
 * Relieve del planeta: una imagen que da, para cada punto de la Tierra, la distancia a la costa.
 * @param {THREE.WebGLRenderer} renderizador
 * @param {(kB: number) => void} alAvanzar
 * @param {AbortSignal} signal
 * @returns {Promise<THREE.Texture>}
 */
export async function cargarRelieve(renderizador, alAvanzar, signal) {
  const imagen = new Image();
  let temporal = null;
  try {
    temporal = URL.createObjectURL(await descargar(enPublico('tierra.png'), alAvanzar, signal));
  } catch (error) {
    if (signal.aborted) throw error;
    /* si no se puede seguir el avance, que la descargue el propio navegador */
  }
  imagen.src = temporal ?? enPublico('tierra.png');
  await imagen.decode();
  if (temporal) URL.revokeObjectURL(temporal);

  /* las tarjetas gráficas más antiguas no admiten texturas tan grandes */
  let fuente = imagen;
  if (renderizador.capabilities.maxTextureSize < 4096) {
    fuente = document.createElement('canvas');
    fuente.width = 2048;
    fuente.height = 1024;
    fuente.getContext('2d').drawImage(imagen, 0, 0, 2048, 1024);
  }
  const textura = new THREE.Texture(fuente);
  textura.wrapS = THREE.RepeatWrapping;
  textura.minFilter = THREE.LinearMipmapLinearFilter;
  textura.anisotropy = Math.min(8, renderizador.capabilities.getMaxAnisotropy());
  textura.needsUpdate = true;
  return textura;
}

/** Costas, fronteras, ríos y nombres para ver el mapa de cerca (public/mapa.json). */
export async function cargarMapa(signal) {
  const respuesta = await fetch(enPublico('mapa.json'), { signal });
  if (!respuesta.ok) throw new Error('No se ha podido descargar mapa.json');
  return respuesta.json();
}
