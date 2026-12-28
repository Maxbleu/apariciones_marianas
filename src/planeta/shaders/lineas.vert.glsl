/* Textura de detalle: fronteras y ríos, líneas con el grosor en píxeles */
attribute vec2 aPunto;   /* este extremo del tramo, en radianes */
attribute vec2 aOtro;    /* el otro extremo */
attribute vec3 aTrazo;   /* lado (±1), grosor en píxeles y nivel de zoom desde el que se ve */

uniform vec4 uVentana;
uniform vec2 uMedida;    /* tamaño de la textura, en píxeles */
uniform float uVuelta, uNivel;

varying float vAlfa;

vec2 enVentana(vec2 q) {
  return vec2((q.x - uVentana.x + uVuelta) * uVentana.z, (q.y - uVentana.y) * uVentana.w);
}

void main() {
  vec2 a = enVentana(aPunto), d = (enVentana(aOtro) - a) * uMedida;
  float l = length(d);
  vec2 perpendicular = l > 1e-5 ? vec2(-d.y, d.x) / l : vec2(0.);
  vAlfa = smoothstep(aTrazo.z - .7, aTrazo.z + .3, uNivel);
  gl_Position = vec4(a + perpendicular * aTrazo.x * aTrazo.y / uMedida, 0., 1.);
}
