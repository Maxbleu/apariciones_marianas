<img src="public/icono.svg" alt="" width="112" />

# Apariciones Marianas

Un planeta Tierra interactivo, en español, que sitúa más de mil lugares donde se ha contado una aparición de la Virgen María, cada uno con su estado ante la Iglesia.

**Web:** <https://apariciones-marianas.vercel.app>

## Qué hace

- El planeta se gira, se acerca y se despliega en planisferio, con ratón, con los dedos o con el teclado.
- Hay una luz en cada lugar, del color de su estado ante la Iglesia. Al tocarla, el planeta vuela hacia ella y se abre su ficha.
- Se busca por nombre, lugar, país, vidente o año, y se pueden ocultar los estados que no interesen.
- De cerca se ven costas, ríos, fronteras, países y ciudades.
- Sobre el mundo aparece una imagen de la Virgen que cambia con el calendario: hay 36 imágenes para los días señalados.

## Arrancarla

Hace falta [Node.js](https://nodejs.org) 22.13 o posterior.

```sh
npm install
npm run dev
```

La página queda en <http://localhost:5173> y se actualiza sola al guardar un archivo.

| Orden | Para qué sirve |
| --- | --- |
| `npm run dev` | Abre la web para trabajar en ella |
| `npm run build` | Prepara la web para publicarla, en la carpeta `dist/` |
| `npm run preview` | Enseña lo que ha preparado `npm run build` |
| `npm run lint` | Busca errores en el código |

## Dónde está cada cosa

```text
├─ index.html            entrada: título, descripción, iconos y tipografías
├─ public/               archivos que se sirven tal cual
│  ├─ tierra.png         relieve del planeta
│  ├─ mapa.json          costas, ríos, fronteras y nombres para verlo de cerca
│  └─ favicon, iconos y manifiesto de la aplicación
├─ src/
│  ├─ main.jsx           arranca React
│  ├─ App.jsx            la página: guarda el estado y reparte el trabajo
│  ├─ componentes/       una carpeta por componente, con su código y sus estilos
│  │  └─ reactbits/      componentes de React Bits
│  ├─ hooks/             el puente con el planeta y la imagen del día
│  ├─ planeta/           el planeta en 3D, con Three.js
│  ├─ virgen/            los dibujos de la Virgen
│  ├─ datos/             apariciones, estados y fiestas
│  ├─ utiles/            calendario, búsqueda y cuentas
│  └─ estilos/           colores, tipografía y piezas comunes
├─ docs/                 las guías
└─ laminas/              láminas de estudio de los dibujos; la web no las usa
```

## Guías

- [Arquitectura](docs/ARQUITECTURA.md): cómo se reparten el trabajo React y el planeta.
- [Componentes](docs/COMPONENTES.md): qué hace y qué recibe cada uno, y qué viene de React Bits.
- [Datos](docs/DATOS.md): cómo son las apariciones, los estados y las fiestas, y cómo añadir más.
- [Virgen](docs/VIRGEN.md): cómo se dibuja cada imagen y cómo añadir otra.

## Para cambiar algo

| Quiero… | Está en |
| --- | --- |
| Añadir o corregir una aparición | `src/datos/apariciones.json` |
| Cambiar el nombre, el color o la explicación de un estado | `src/datos/estados.js` |
| Cambiar qué imagen de la Virgen sale cada día | `src/datos/fiestas.js` |
| Cambiar o añadir una imagen de la Virgen | `src/virgen/catalogo.js` |
| Cambiar los colores de la página | `src/estilos/colores.css` |
| Cambiar un texto | El componente que lo muestra, en `src/componentes/` |
| Cambiar cómo se ve o se mueve el planeta | `src/planeta/` |

## Nombre e iconos

La aplicación se llama **Apariciones Marianas**. El nombre está en `index.html` (título de la pestaña y al compartir), en `public/manifest.webmanifest` (al instalarla) y en `src/componentes/Cabecera/Cabecera.jsx` (el título que se ve en la página).

| Archivo de `public/` | Dónde se usa |
| --- | --- |
| `icono.svg` | El icono de la aplicación; de él salen todos los PNG |
| `favicon.svg` | La pestaña del navegador; es una versión más sencilla, para que se distinga a 16 píxeles |
| `favicon.ico` | La pestaña, en los navegadores que no admiten SVG (16, 32 y 48 píxeles) |
| `icono-192.png`, `icono-512.png` | La aplicación instalada en el móvil o el ordenador |
| `icono-maskable-512.png` | Lo mismo en Android, que recorta el icono: el dibujo queda dentro del círculo central |
| `apple-touch-icon.png` | La pantalla de inicio del iPhone y el iPad (180 píxeles, sin esquinas redondeadas) |

Si cambia el dibujo de `icono.svg` o de `favicon.svg`, hay que volver a exportar los PNG y el `.ico` con esos tamaños.

## Publicarla

`npm run build` deja en `dist/` una web estática que vale para cualquier servidor de archivos, también dentro de una carpeta. En Vercel, la orden de compilación es `npm run build` y la carpeta de salida es `dist`.

## Con qué está hecha

- [React](https://react.dev) y [Vite](https://vite.dev).
- [Three.js](https://threejs.org) para el planeta. Está fijado en la versión 0.149.0: las posteriores tratan el color de otra manera y el planeta cambiaría de aspecto.
- [React Bits](https://reactbits.dev), de David Haz, para las animaciones de los textos y los mandos. Su licencia (MIT con Commons Clause) permite usar los componentes dentro de una web, pero no venderlos ni distribuirlos por separado; está en `src/componentes/reactbits/LICENSE.md`.
- Tipografías Marcellus y Spectral, de Google Fonts.
- Cartografía de [Natural Earth](https://www.naturalearthdata.com) y nombres de población de [GeoNames](https://www.geonames.org).
