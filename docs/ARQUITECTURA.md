# Arquitectura

La web tiene dos partes que trabajan de forma distinta:

- **La página** (título, leyenda, buscador, fichas) está hecha con React. React vuelve a dibujar un componente cuando cambian sus datos.
- **El planeta** está hecho con Three.js y se dibuja sin parar, unas 60 veces por segundo. Si cada uno de esos cuadros pasara por React, iría a tirones, así que el planeta vive aparte, en `src/planeta/`, y no sabe nada de React.

Las une un solo archivo, `src/hooks/useMotorPlaneta.js`.

```mermaid
flowchart LR
  App["App.jsx<br/>guarda el estado"] --> Paneles["Cabecera, Herramientas, Buscador, Leyenda, Controles, Ficha, AcercaDe"]
  App --> Planeta["Planeta.jsx"]
  Planeta --> Puente["useMotorPlaneta.js"]
  Puente -- "órdenes" --> Motor["planeta/motor.js"]
  Motor -- "avisos" --> Puente
  Motor --> Piezas["escena, detalle, rótulos, gestos, encuadre, carga"]
```

## Qué guarda App

`App.jsx` guarda lo que comparten varios componentes. Ningún componente habla directamente con otro: avisa a `App`, y `App` reparte el cambio.

| Estado | Qué es |
| --- | --- |
| `carga` | Cómo va la descarga del planeta: `cargando`, `listo`, `error` o `sin-webgl` |
| `visibles` | Conjunto con los estados ante la Iglesia que se muestran |
| `modo` | `globo` o `planisferio` |
| `cerca` | Si se está mirando de cerca. Aparta los textos y saca el botón de ver el planeta entero |
| `seleccion` | `{ indice }` de la aparición elegida, o `null` |
| `buscando`, `informando` | Si están abiertos el buscador y la ventana de información |

La imagen de la Virgen que toca hoy y la vista previa de otros días las lleva `src/hooks/useImagenDelDia.js`.

`seleccion` es un objeto, y no solo un número, para que elegir otra vez la misma luz cuente como un cambio y el planeta vuelva a volar hacia ella.

### Un ejemplo: tocar una luz

1. `gestos.js` ve un toque breve y se lo dice a `motor.js`.
2. `motor.js` busca qué luces hay bajo el dedo. Si hay varias muy juntas, se acerca para separarlas. Si está claro cuál es, da el aviso `elegir`.
3. `useMotorPlaneta` lo convierte en `alElegir(indice)`, y `App` guarda la selección.
4. React abre la `Ficha`, y `Planeta` recibe la nueva `seleccion`.
5. El puente ordena `seleccionar(indice)` al motor, que marca la luz y vuela hacia ella.

El buscador entra por el paso 3, así que elegir un resultado y tocar una luz acaban haciendo lo mismo.

## El puente

`useMotorPlaneta` crea el motor al montar `Planeta` y lo destruye al quitarlo. Mientras tanto:

- pasa al motor las propiedades que cambian: `visibles`, `modo`, `imagen` y `seleccion`, en ese orden;
- convierte los avisos del motor en llamadas a `alElegir`, `alSoltar`, `alPulsar`, `alAcercarse` y `alCargar`;
- vigila el tamaño de los paneles, para que el planeta se coloque en el hueco que dejan.

| Órdenes al motor | Avisos del motor |
| --- | --- |
| `ponerVisibles(estados)` | `carga({ fase, kB })` |
| `ponerModo('globo' \| 'planisferio')` | `elegir(indice)` |
| `ponerImagen(id)` | `soltar()`: hay que cerrar la ficha |
| `seleccionar(indice \| null)` | `senalar({ indice, x, y } \| null)`: luz bajo el ratón |
| `acercar()`, `alejar()`, `verEntero()` | `cerca(sí o no)` |
| `encuadrar()`, `repintarRotulos()` | `pulsar()` |
| `destruir()` | |

En desarrollo, el modo estricto de React monta cada componente dos veces, así que el motor se crea, se destruye y se vuelve a crear. Es normal, y sirve para comprobar que `destruir()` lo deja todo limpio.

## El motor

| Archivo de `src/planeta/` | Qué hace |
| --- | --- |
| `motor.js` | Crea la escena, la mueve, la dibuja y decide qué luz se ha tocado |
| `proyeccion.js` | Dice en qué píxel cae un lugar de la Tierra |
| `encuadre.js` | Calcula el tamaño y el sitio del planeta según el hueco libre |
| `gestos.js` | Ratón, dedos, rueda y teclado |
| `carga.js` | Descarga `tierra.png` y `mapa.json` |
| `detalle.js` | Costas, lagos, fronteras y ríos cuando se mira de cerca |
| `rotulos.js` | Nombres de países, ciudades y apariciones, y la escala gráfica |
| `escena/globo.js` | La superficie del planeta |
| `escena/luces.js` | Las luces de las apariciones |
| `escena/cielo.js` | Fondo, estrellas y rayos de luz |
| `escena/figura.js` | La imagen de la Virgen, su aureola y las doce estrellas |
| `shaders/*.glsl` | Los programas que corren en la tarjeta gráfica |

Estos módulos comparten un objeto, `vista`, con lo que define la imagen: centro, zoom, tamaño de la pantalla, luz elegida, avance de la llegada… Está documentado campo por campo al principio de `crearMotor`. Solo lo cambian `motor.js`, `gestos.js` y `medirVentana()`; los demás lo leen.

En cada cuadro, `motor.js` hace tres cosas:

1. **Mover**: avanza la llegada desde el espacio, el despliegue en planisferio, el zoom, el vuelo hacia una luz o la inercia.
2. **Colocar la cámara** a la distancia y la altura que tocan.
3. **Dibujar**: actualiza cada pieza de la escena, el mapa de cerca y los rótulos.

### Del globo al planisferio

No son dos dibujos distintos. El planeta es una rejilla de puntos y `plano` va de 0 (globo) a 1 (planisferio): a medida que crece, la esfera se abre hasta quedar plana. La misma cuenta está en tres sitios, y si se cambia en uno hay que cambiarla en los otros: `globo.vert.glsl`, `luces.vert.glsl` y `proyeccion.js`.

### El hueco para el planeta

El planeta se coloca según lo que miden los paneles en cada momento, no con márgenes fijos. Cada panel se marca en el HTML con `data-zona`, y el motor pregunta por él con `medir('nombre')`.

| Zona | Para qué se mide |
| --- | --- |
| `cabecera`, `titulo`, `lema`, `estado` | Encuadre |
| `pie`, `leyenda`, `controles` | Encuadre; los rótulos evitan `leyenda` y `controles` |
| `ficha` | En el móvil, el planeta sube para que la ficha no tape la luz elegida; los rótulos la evitan |
| `herramientas`, `buscador` | Los rótulos las evitan |

Si se cambia el nombre de una zona, hay que cambiarlo también en `encuadre.js`, `rotulos.js` y `useMotorPlaneta.js`.

### Qué se descarga y cuándo

1. La página, con las apariciones dentro. La cabecera va contando lo que se descarga.
2. `tierra.png` (0,9 MB). Cuando está, el planeta llega desde el espacio.
3. `mapa.json` (3,4 MB). Se pide cuando el planeta ya ha llegado, para no retrasarlo.

Si falla `tierra.png`, la cabecera lo dice y propone recargar. Si falla `mapa.json`, el planeta funciona igual, sin los detalles de cerca. Si el navegador no tiene WebGL, la cabecera lo dice, y el buscador y las fichas siguen funcionando.

## Estilos

Cada componente tiene su CSS al lado, y sus clases empiezan por el nombre del componente: `.ficha`, `.ficha__nota`. Lo común está en `src/estilos/`:

- `colores.css`: la paleta. Cada color está también en canales sueltos, para darle transparencia: `rgb(var(--oro-rgb) / 0.5)`.
- `base.css`: tipografía y reparto de la página.
- `comunes.css`: los botones, el aspa de cerrar y el punto de color de cada estado.

Hay un solo salto de tamaño, a los 1200 píxeles de ancho. Desde ahí, el título y los mandos van en las esquinas; por debajo, el título va arriba y los mandos abajo. Está en los CSS (`max-width: 1199px`) y en `encuadre.js` (`ANCHO_GRANDE`), y tiene que ser el mismo en los dos sitios.

## Teclado y accesibilidad

- El planeta recibe el foco: las flechas lo giran, `+` y `−` lo acercan y lo alejan, y Escape cierra la ficha.
- En el buscador, Intro elige el primer resultado. Con el tabulador se entra en la lista, que se recorre con las flechas. Escape cierra el buscador y devuelve el foco a su botón.
- La ficha, el aviso del día y el estado de la carga se anuncian a los lectores de pantalla.
- Quien tiene activada la opción de reducir el movimiento ve el planeta ya en su sitio, sin animaciones.

## Decisiones que conviene conocer

- **Three.js está fijado en 0.149.0.** Las versiones siguientes tratan el color de otra manera, y el planeta cambiaría de aspecto. Para actualizarlo hay que repasar los colores de los shaders.
- **El fondo difuminado de la leyenda, los controles y las herramientas no se ve en Chrome.** Lo anula la animación de entrada del bloque que los contiene (`will-change: opacity`). La web anterior se veía así y se ha conservado. Quitando esa línea de `base.css` y de `Herramientas.css`, saldría difuminado siempre.
- **Las rutas son relativas** (`base: './'` en `vite.config.js`), así que la web funciona también dentro de una carpeta.
