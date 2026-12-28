/*
 * Planeta: dobla una rejilla plana hasta hacerla esfera.
 *
 * Con uPlano = 0 es un globo de radio 1; con uPlano = 1, un planisferio. En medio, un casquete de una esfera
 * cada vez mayor (radio 1/c), que se va desplegando. La misma cuenta está en luces.vert.glsl y en
 * proyeccion.js: si cambia una, cambian las tres.
 */
uniform float uLon, uLat;  /* centro de la vista, en radianes */
uniform float uPlano;

varying vec2 vUv;          /* sitio en la textura del mapa */
varying vec2 vRejilla;     /* sitio en la rejilla, centrada en la vista */
varying vec3 vNormal, vHaciaCamara;

void main() {
  float c = max(1. - uPlano, .015), rho = 1. / c;
  float lam = (uv.x - .5) * 6.28318530718 * c, phi = (uv.y - .5) * 3.14159265359 * c;
  vec3 s = vec3(cos(phi) * sin(lam), sin(phi), cos(phi) * cos(lam));
  float a = uLat * c, ca = cos(a), sa = sin(a);
  s = vec3(s.x, s.y * ca - s.z * sa, s.y * sa + s.z * ca);
  vec3 p = s * rho;
  p.z += (1. - uPlano) - rho;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  vNormal = normalMatrix * s;
  vHaciaCamara = -mv.xyz;
  vRejilla = uv;
  vUv = vec2(uv.x + uLon / 6.28318530718, uv.y);
  gl_Position = projectionMatrix * mv;
}
