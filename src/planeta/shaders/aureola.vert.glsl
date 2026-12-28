/* Aureola: plano detrás de la figura de la Virgen */
varying vec2 vPosicion;

void main() {
  vPosicion = uv * 2. - 1.;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
