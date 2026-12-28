/* Textura de detalle: cada clase de línea en su canal de color */
precision highp float;

uniform vec3 uCanal;
varying float vAlfa;

void main() {
  gl_FragColor = vec4(uCanal * vAlfa, 1.);
}
