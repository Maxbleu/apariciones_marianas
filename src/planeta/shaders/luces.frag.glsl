/* Luces de las apariciones: disco de color, cerco oscuro y halo; la elegida lleva además un aro blanco */
precision highp float;

uniform float uOpacidad;

varying vec3 vColor;
varying float vSituacion, vDeFrente;

void main() {
  if (vSituacion < .5) discard;
  float r = length(gl_PointCoord - .5) * 2.;
  float fill = 1. - smoothstep(.40, .48, r), dark = 1. - smoothstep(.60, .68, r), glow = (1. - smoothstep(.62, 1., r)) * .3;
  vec3 col = mix(mix(vec3(.03, .05, .2), vColor, fill), vColor, smoothstep(.62, .70, r));
  float a = max(max(fill, dark * .88), glow);
  if (vSituacion > 1.5) {
    float w = smoothstep(.78, .84, r) * (1. - smoothstep(.93, 1., r));
    col = mix(col, vec3(1.), w);
    a = max(a, w);
  }
  gl_FragColor = vec4(col, a * vDeFrente * uOpacidad);
}
