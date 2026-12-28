/* Textura de detalle: anillos de costa y lagos, llevados a la ventana que se está viendo */
attribute vec2 aPunto;   /* longitud y latitud, en radianes */
uniform vec4 uVentana;   /* centro (lon, lat) e inverso de media anchura y media altura */
uniform float uVuelta;   /* ±360° para la copia que asoma por el otro lado del meridiano 180 */

void main() {
  gl_Position = vec4((aPunto.x - uVentana.x + uVuelta) * uVentana.z, (aPunto.y - uVentana.y) * uVentana.w, 0., 1.);
}
