# Datos

| Archivo | Qué contiene |
| --- | --- |
| `src/datos/apariciones.json` | Las 1084 apariciones |
| `src/datos/estados.js` | Los siete estados ante la Iglesia |
| `src/datos/fiestas.js` | Qué imagen de la Virgen sale cada día señalado |
| `public/mapa.json` | Costas, ríos, fronteras, países y ciudades |
| `public/tierra.png` | Relieve del planeta |

## Apariciones

Cada aparición ocupa una línea de `apariciones.json`:

```json
{ "lat": -33.335, "lon": -60.22, "anio": 1983, "estado": "aprobada", "nombre": "Nuestra Señora del Rosario de San Nicolás", "lugar": "San Nicolás de los Arroyos, Argentina", "videntes": "Gladys Quiroga de Motta", "fecha": "25 de septiembre de 1983 - 11 de febrero de 1990", "nota": "Reconocida por el obispo de San Nicolás Héctor Cardelli (22 de mayo de 2016)." }
```

| Campo | Qué es |
| --- | --- |
| `lat`, `lon` | Latitud y longitud en grados, con cuatro decimales como mucho. Sur y oeste, en negativo |
| `anio` | Año, como número. Se usa para ordenar, para buscar y en la etiqueta que sale al pasar el ratón |
| `estado` | Identificador de uno de los [estados](#estados-ante-la-iglesia) |
| `nombre` | Título de la ficha y rótulo en el mapa |
| `lugar` | Población y país, separados por una coma |
| `videntes` | Quién la vio. Puede quedar vacío (`""`), y entonces la ficha no lo muestra |
| `fecha` | La fecha tal como se quiere leer: «13 de mayo - 13 de octubre de 1917» |
| `nota` | Explicación. También puede quedar vacía |

### Añadir una aparición

1. Buscar sus coordenadas. En Google Maps salen al pulsar el sitio con el botón derecho.
2. Añadir la línea en `apariciones.json`, junto a las de su mismo estado y en su año. Todas las líneas acaban en coma menos la última. La lista va de menor a mayor reconocimiento porque las luces se pintan en ese orden: las últimas quedan por encima de las demás.
3. Si cae en el mismo punto que otra, separarla un poco, 2,5 km como mucho (unas dos centésimas de grado), para que se puedan tocar una a una.
4. Abrir la web con `npm run dev`, buscarla por su nombre y mirar que la luz y la ficha estén bien.

El total, las cifras de la leyenda y los resultados del buscador se calculan solos.

## Estados ante la Iglesia

Están en `estados.js`, de mayor a menor reconocimiento. Ese orden es el de la leyenda, el de los resultados del buscador y el que decide qué nombres se escriben primero en el mapa cuando no caben todos.

| Identificador | Nombre | Color | Cuántas |
| --- | --- | --- | --- |
| `aprobada` | Aprobada | `#ffffff` | 21 |
| `nihil-obstat` | Nihil obstat | `#8ff0d0` | 6 |
| `culto-autorizado` | Culto autorizado | `#7fd0ff` | 49 |
| `tradicion` | Tradición con culto | `#ffb3c7` | 273 |
| `vision-de-santo` | Visión de un santo | `#c9b6ff` | 47 |
| `sin-pronunciamiento` | Sin pronunciamiento | `#9aa3b5` | 564 |
| `no-aprobada` | No aprobada | `#ff5a5f` | 124 |

Cada uno lleva además una `explicacion`, que sale en la ficha y en la ventana de información, y un `tamano`, el de su luz respecto al normal.

Para añadir un estado basta con ponerlo en la lista: la leyenda, los colores y el buscador lo recogen solos.

## Fiestas

`fiestas.js` dice qué imagen aparece sobre el mundo cada día:

```js
{ mes: 5, dia: 13, imagen: 'fatima', nombre: 'Nuestra Señora de Fátima' },
```

`imagen` es un identificador del [catálogo de la Virgen](VIRGEN.md#las-36-imágenes) y `nombre` es lo que se lee en la cabecera ese día.

- Si dos fiestas caen el mismo día, se alternan por años. Pasa el 2 de febrero (Candelaria y Buen Suceso) y el 8 de septiembre (Covadonga y Caridad del Cobre).
- Los días que no son fiesta sale `IMAGEN_HABITUAL`, la Mujer vestida de sol del Apocalipsis.
- Dos fechas cambian cada año y las calcula `src/utiles/calendario.js`: la fiesta del Inmaculado Corazón de María, 69 días después de Pascua, y los primeros sábados de mes. En las dos sale `IMAGEN_DEL_CORAZON`. Si coinciden con una fiesta fija, la primera tiene preferencia y los primeros sábados la ceden.
- El día es el del reloj de quien visita la página.

El calendario de la ventana de información se hace solo a partir de esta lista.

## Mapa

`tierra.png` mide 4096×2048 y cubre toda la Tierra, con el meridiano de Greenwich en el centro. No es una foto: el gris de cada punto dice a qué distancia está de la costa, y con eso la tarjeta gráfica dibuja la tierra dorada, el mar y las olas. El gris medio es la propia costa; más claro es tierra y más oscuro, mar.

`mapa.json` se usa al acercarse:

| Campo | Qué es |
| --- | --- |
| `escala` | Partes en que se divide cada grado (10 000, unos 11 metros) |
| `relleno` | Contornos de tierra y de lagos |
| `fronteras`, `rios` | Líneas |
| `paises` | `[nombre, latitud, longitud, zoom desde el que sale, zoom hasta el que sale]` |
| `poblaciones` | `[nombre, latitud, longitud, zoom desde el que sale, 1 si es capital]` |

`relleno`, `fronteras` y `rios` son números de 16 bits pasados a texto (base64), para que ocupen poco. Cada trazado lleva cuántos puntos tiene, su clase, el primer punto y, de cada punto siguiente, solo cuánto se mueve respecto al anterior. Lo lee `src/planeta/detalle.js`, donde el formato está explicado con detalle.

## De dónde salen

- **Apariciones**: catálogo propio de apariciones y videntes, los repertorios de [Miracle Hunter](https://miraclehunter.com/marian_apparitions/), que reúne las obras de Hierzenberger y Gamba, y listas de Wikipedia.
- **Costas, ríos, fronteras y países**: [Natural Earth](https://www.naturalearthdata.com), de dominio público.
- **Nombres de población**: [GeoNames](https://www.geonames.org), con licencia Creative Commons Atribución 4.0.
