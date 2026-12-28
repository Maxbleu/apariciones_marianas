/* Planeta: mar de lapislázuli con olas grabadas y tierra en pan de oro */
precision highp float;

uniform sampler2D uMapa;     /* distancia a la costa de cada punto de la Tierra */
uniform sampler2D uDetalle;  /* de cerca: tierra (rojo), fronteras (verde) y ríos (azul) */
uniform vec2 uDetalleEscala;
uniform float uDetalleLat, uDetallePeso;
uniform float uPlano;

varying vec2 vUv, vRejilla;
varying vec3 vNormal, vHaciaCamara;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

/* línea de un píxel en cada entero de x */
float grid(float x) {
  return 1. - min(abs(fract(x - .5) - .5) / max(fwidth(x), 1e-5), 1.);
}

void main() {
  float d = (texture2D(uMapa, vUv).r - .5) * 8.4375;  /* grados hasta la costa, + tierra */
  float px = max(fwidth(vUv.y) * 180., 1e-4);         /* grados por píxel */
  float land = smoothstep(-px * .6, px * .6, d);

  /* de cerca, la costa, los lagos, las fronteras y los ríos salen de la textura de detalle */
  vec2 dq = vec2((vRejilla.x - .5) * 6.28318530718 * uDetalleEscala.x + .5,
                 ((vRejilla.y - .5) * 3.14159265359 - uDetalleLat) * uDetalleEscala.y + .5);
  float dw = uDetallePeso * smoothstep(0., .03, min(min(dq.x, 1. - dq.x), min(dq.y, 1. - dq.y)));
  vec4 dt = texture2D(uDetalle, clamp(dq, 0., 1.));
  land = mix(land, dt.r, dw);

  vec3 n = normalize(vNormal), v = normalize(vHaciaCamara), L = normalize(vec3(-.5, .55, .68));
  float diff = dot(n, L) * .5 + .5;

  /* mar de lapislázuli con olas grabadas junto a la costa */
  vec3 sea = mix(vec3(.03, .065, .27), vec3(.105, .235, .70), smoothstep(.12, 1., diff));
  float s = max(-d, 0.), p = sqrt(s) * 2.6, fw = max(fwidth(p), 1e-4);
  float wave = (1. - smoothstep(.45, 1.25, abs(fract(p) - .5) / fw)) * clamp((1. / fw - 5.) / 9., 0., 1.) * (1. - smoothstep(.1, 3.4, s));
  sea += vec3(.36, .5, .95) * wave * .34 * (1. - .8 * dw);

  /* meridianos y paralelos, cada 15 grados */
  float latD = (vUv.y - .5) * 180.;
  float g = max(grid(vUv.x * 24.) * (1. - smoothstep(68., 80., abs(latD))), grid(latD / 15.));
  sea += vec3(.85, .7, .38) * g * .2;

  /* tierra en pan de oro */
  vec3 h = normalize(L + v);
  float spec = pow(max(dot(n, h), 0.), 18.);
  float rimLand = exp(-max(d, 0.) * 1.1);
  vec3 gold = mix(vec3(.50, .34, .11), vec3(.88, .71, .36), smoothstep(.18, 1., diff) * .8 + rimLand * .2);
  gold += vec3(1., .86, .52) * spec * .13;
  gold *= .975 + .05 * hash(gl_FragCoord.xy + 7.);

  vec3 col = mix(sea, gold, land);
  col = mix(col, vec3(.07, .2, .62), dt.b * dw * .9 * land);
  col = mix(col, vec3(.33, .13, .05), min(dt.g, 1.) * dw * .6 * land);
  float coast = (1. - smoothstep(px * .9, px * 2.1, abs(d))) * (1. - dw) + (1. - abs(dt.r * 2. - 1.)) * dw;
  col = mix(col, vec3(1., .9, .6), coast * .8 * (.55 + .45 * diff));

  /* atmósfera en el borde del globo y marco dorado en el planisferio */
  float fr = pow(1. - max(dot(n, v), 0.), 3.2) * (1. - uPlano);
  col += vec3(.72, .8, 1.) * fr * .5;
  float bq = min(min(vRejilla.x, 1. - vRejilla.x) * 2., min(vRejilla.y, 1. - vRejilla.y)), bw = max(fwidth(vRejilla.y), 1e-5);
  col = mix(col, vec3(.93, .78, .45), (1. - smoothstep(bw * 1.5, bw * 3., bq)) * smoothstep(.7, 1., uPlano));

  /* grano muy leve, para que los degradados no hagan bandas */
  col += (hash(gl_FragCoord.xy) - .5) * .012;
  gl_FragColor = vec4(col, 1.);
}
