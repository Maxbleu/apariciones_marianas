/* Luces de las apariciones: un punto por lugar, con la misma proyección que globo.vert.glsl */
attribute vec2 aLugar;      /* longitud y latitud, en radianes */
attribute vec3 aColor;
attribute float aTamano;    /* según el estado ante la Iglesia */
attribute float aSituacion; /* 0 oculta, 1 visible, 2 elegida */

uniform float uLon, uLat, uPlano;
uniform float uPixeles;     /* tamaño normal de una luz, en píxeles de pantalla */
uniform float uTiempo;

varying vec3 vColor;
varying float vSituacion, vDeFrente;

void main() {
  float c = max(1. - uPlano, .015), rho = 1. / c;
  float lam = (mod(aLugar.x - uLon + 3.14159265359, 6.28318530718) - 3.14159265359) * c, phi = aLugar.y * c;
  vec3 s = vec3(cos(phi) * sin(lam), sin(phi), cos(phi) * cos(lam));
  float a = uLat * c, ca = cos(a), sa = sin(a);
  s = vec3(s.x, s.y * ca - s.z * sa, s.y * sa + s.z * ca);
  vec3 p = s * rho;
  p.z += (1. - uPlano) - rho;
  vec4 mv = modelViewMatrix * vec4(p, 1.);

  /* las de la cara oculta del globo se apagan */
  vDeFrente = mix(smoothstep(-.02, .16, dot(normalize(normalMatrix * s), normalize(-mv.xyz))), 1., uPlano);
  vColor = aColor;
  vSituacion = aSituacion;

  /* la elegida crece y las aprobadas laten */
  gl_PointSize = aSituacion < .5
    ? 0.
    : uPixeles * aTamano * (aSituacion > 1.5 ? 1.7 : 1.) * (aTamano > 1.3 ? 1. + .1 * sin(uTiempo * 2.2 + aLugar.x * 37.) : 1.);
  gl_Position = projectionMatrix * mv;
}
