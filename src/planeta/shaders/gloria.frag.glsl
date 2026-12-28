/* Gloria: resplandor y rayos finos que salen del borde del planeta */
precision highp float;

varying vec2 vPosicion;
uniform float uRadio;      /* radio de la silueta del planeta en este plano */
uniform float uOpacidad;
uniform float uTiempo;

void main() {
  float r = length(vPosicion) / uRadio;
  float a = atan(vPosicion.y, vPosicion.x);
  float x = max(r - 1., 0.);
  float glow = exp(-x * 10.) * .4 + exp(-x * 2.6) * .12;
  float breathe = .82 + .18 * sin(uTiempo * .5 + a * 2.);
  float rays = pow(abs(cos(a * 12.)), 90.) * exp(-x * 2.2) + pow(abs(sin(a * 12.)), 160.) * exp(-x * 4.5) * .8;
  vec3 c = vec3(1., .92, .74) * glow + vec3(1., .84, .5) * rays * .15 * breathe;
  gl_FragColor = vec4(c * uOpacidad * step(.97, r), 1.);
}
