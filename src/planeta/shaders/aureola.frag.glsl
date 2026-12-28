/* Aureola: el sol que viste a la Mujer, con rayos que giran muy despacio */
precision highp float;

varying vec2 vPosicion;
uniform float uOpacidad;
uniform float uTiempo;

void main() {
  vec2 q = vec2(vPosicion.x / .6, (vPosicion.y + .04) / .92);
  float r = length(q), a = atan(q.y, q.x);
  float glow = exp(-r * r * 3.4) * .5;
  float br = .8 + .2 * sin(uTiempo * .6 + a * 3.);
  float rays = pow(abs(cos(a * 14. + uTiempo * .04)), 70.) * exp(-r * 2.4) * .55
             + pow(abs(sin(a * 14. + uTiempo * .04)), 150.) * exp(-r * 3.6) * .4;
  float edge = 1. - smoothstep(.72, 1., max(abs(vPosicion.x), abs(vPosicion.y)));
  gl_FragColor = vec4((vec3(1., .93, .76) * glow + vec3(1., .85, .52) * rays * br) * edge * uOpacidad, 1.);
}
