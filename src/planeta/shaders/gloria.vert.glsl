/* Gloria: plano grande detrás del planeta */
varying vec2 vPosicion;

void main() {
  vPosicion = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
