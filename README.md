# Apariciones de la Virgen María en el mundo

Un planeta Tierra interactivo, en español, que sitúa más de mil lugares donde se ha contado una aparición de la Virgen María, cada uno con su estado ante la Iglesia.

**Web:** <https://apariciones-marianas.vercel.app>

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | La página: estilos, planeta en 3D, planisferio, buscador y fichas |
| `datos.js` | Las apariciones: coordenadas, fecha, lugar, estado y descripción |
| `virgen.js` | Los dibujos de la Virgen, uno por advocación |
| `mapa.js` | Costas, ríos, fronteras y ciudades para las vistas ampliadas |
| `tierra.png` | Textura de relieve del planeta |
| `three.min.js` | Biblioteca [Three.js](https://threejs.org) (licencia MIT) |
| `laminas/` | Láminas de estudio de los dibujos; la web no las usa ni se publican en Vercel |

## Verla en local

No necesita compilación ni dependencias, solo un servidor de archivos:

```sh
python3 -m http.server 8000
```

Después, abre <http://localhost:8000>.
