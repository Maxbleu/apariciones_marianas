# Componentes

Cada componente tiene su carpeta en `src/componentes/`, con el código (`.jsx`) y los estilos (`.css`). Las propiedades que empiezan por `al` son funciones: el componente las llama cuando pasa algo.

| Componente | Qué es | De React Bits usa |
| --- | --- | --- |
| [Cabecera](#cabecera) | Título, lema, aviso del día y estado de la carga | SplitText, AnimatedContent |
| [Herramientas](#herramientas) | Botones de buscar y de información | AnimatedContent |
| [Buscador](#buscador) | Búsqueda y lista de resultados | AnimatedList |
| [Leyenda](#leyenda) | Estados ante la Iglesia, con su color y su cifra | CountUp |
| [Controles](#controles) | Globo o planisferio, y distancia | RubberSegment |
| [Ficha](#ficha) | Datos de la aparición elegida | SpotlightCard |
| [AcercaDe](#acercade) | Ventana de información, con el calendario | |
| [Planeta](#planeta) | El planeta en 3D y sus rótulos | |

`App.jsx` los coloca y guarda el estado que comparten; se explica en [Arquitectura](ARQUITECTURA.md#qué-guarda-app).

## Cabecera

Se aparta cuando se mira el planeta de cerca. En pantallas anchas, el planisferio también oculta el lema y el estado de la carga.

| Propiedad | Tipo | Qué es |
| --- | --- | --- |
| `carga` | `{ fase, kB? }` | Cómo va el planeta: `cargando`, `listo`, `error` o `sin-webgl` |
| `total` | número | Cuántas apariciones hay |
| `aviso` | `{ texto, esPrevia }` o `null` | Fiesta de hoy, o vista previa de otro día |
| `alVolverAHoy` | función | Se pulsa «Volver a hoy» en una vista previa |

## Herramientas

| Propiedad | Tipo | Qué es |
| --- | --- | --- |
| `refBuscar` | ref | El botón de buscar, para devolverle el foco al cerrar el buscador |
| `buscando` | sí o no | Si el buscador está abierto |
| `alBuscar` | función | Abre o cierra el buscador |
| `alInformar` | función | Abre la ventana de información |

## Buscador

Busca en el nombre, el lugar, los videntes y el año, sin distinguir tildes ni mayúsculas. Da primero los lugares con más reconocimiento de la Iglesia y enseña 40 como mucho. Al cerrarlo conserva lo escrito.

| Propiedad | Tipo | Qué es |
| --- | --- | --- |
| `abierto` | sí o no | Si se ve |
| `alElegir` | función | Se elige un resultado; recibe su posición en la lista de apariciones |
| `alEscapar` | función | Se pulsa Escape |

## Leyenda

Al pulsar un estado se ocultan o se muestran sus luces. Si estaba abierta la ficha de una de ellas, se cierra.

| Propiedad | Tipo | Qué es |
| --- | --- | --- |
| `totales` | `{ estado: número }` | Cuántas apariciones hay de cada estado |
| `visibles` | `Set` | Estados que se muestran |
| `alAlternar` | función | Se pulsa un estado; recibe su identificador |

## Controles

| Propiedad | Tipo | Qué es |
| --- | --- | --- |
| `modo` | `globo` o `planisferio` | El que está puesto |
| `cerca` | sí o no | Si se está mirando de cerca; entonces sale el botón de ver el planeta entero |
| `alCambiarModo` | función | Se elige el otro modo; recibe cuál |
| `alPulsarModo` | función | Se pulsa cualquiera de los dos, aunque ya estuviera puesto: aleja hasta ver el mundo entero |
| `alAcercar`, `alAlejar`, `alVerEntero` | funciones | Los botones de la distancia |

## Ficha

Está siempre en la página, aunque no se vea, para que los lectores de pantalla anuncien su contenido cuando cambia.

| Propiedad | Tipo | Qué es |
| --- | --- | --- |
| `aparicion` | objeto o `null` | Elemento de `apariciones.json`, o `null` si no hay ninguna elegida |
| `alCerrar` | función | Se pulsa el aspa |

## AcercaDe

Es un `<dialog>` del navegador: se cierra con el aspa, con Escape o pulsando fuera. Dentro lleva `Calendario.jsx`, la lista de días señalados con la miniatura de cada imagen. Dibujar las miniaturas lleva un momento, así que se dejan para la primera vez que se abre la ventana.

| Propiedad | Tipo | Qué es |
| --- | --- | --- |
| `abierta` | sí o no | Si se ve |
| `total`, `totales` | número, `{ estado: número }` | Cifras que se dan en el texto |
| `hoy` | fecha | Para marcar el día en el calendario |
| `alCerrar` | función | |
| `alVerDia` | función | Se toca un día del calendario; recibe `{ cuando, nombre, imagen }` |

## Planeta

Pone los dos lienzos, el del planeta y el de los rótulos, y la etiqueta que sale al pasar el ratón por una luz. El trabajo lo hacen `useMotorPlaneta` y `src/planeta/`, que se explican en [Arquitectura](ARQUITECTURA.md).

| Propiedad | Tipo | Qué es |
| --- | --- | --- |
| `ref` | ref | Da acceso a `acercar()`, `alejar()` y `verEntero()` |
| `visibles` | `Set` | Estados que se muestran |
| `modo` | `globo` o `planisferio` | |
| `imagen` | texto | Imagen de la Virgen, del [catálogo](VIRGEN.md) |
| `seleccion` | `{ indice }` o `null` | Aparición elegida; un objeto nuevo vuelve a volar hacia ella |
| `alElegir` | función | Se toca una luz; recibe su posición en la lista |
| `alSoltar` | función | Se toca el mapa vacío o se pulsa Escape |
| `alPulsar` | función | Se apoya el dedo o el ratón en el planeta |
| `alAcercarse` | función | Se pasa de ver el planeta entero a verlo de cerca, o al revés |
| `alCargar` | función | Cómo va la descarga |

## Hooks

| Hook | Qué da |
| --- | --- |
| `useImagenDelDia()` | La imagen de la Virgen que toca, el aviso para la cabecera y las funciones `verDia` y `volverAHoy`. Si la página se queda abierta, cambia sola a medianoche |
| `useMotorPlaneta(ref, props)` | Los dos lienzos y la luz que está bajo el ratón. Es el puente con el motor del planeta |

## Componentes de React Bits

Están en `src/componentes/reactbits/`. [React Bits](https://reactbits.dev) no se instala con npm: se copia el código de cada componente al proyecto. Vienen del repositorio [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits), del commit `7b3b7c2` (26 de diciembre de 2026), en la versión de JavaScript con CSS.

| Componente | Dónde se usa | Cambios respecto al original |
| --- | --- | --- |
| `SplitText` | Las palabras del título aparecen una a una | Ninguno |
| `AnimatedContent` | Los textos y los mandos aparecen al llegar el planeta | Ninguno |
| `CountUp` | Las cifras de la leyenda cuentan desde cero | Ninguno |
| `RubberSegment` | El interruptor de globo y planisferio, que también se arrastra | Ninguno |
| `SpotlightCard` | La ficha se ilumina un poco por donde pasa el ratón | Ninguno |
| `AnimatedList` | Los resultados del buscador | Pequeños; están anotados al principio del archivo |

Su aspecto se ajusta desde fuera, con propiedades y variables CSS, para que usen los colores y las tipografías de la web. Así, para poner una versión más nueva basta con copiar el archivo encima, salvo en `AnimatedList`.

Los tiempos de entrada están en `src/utiles/llegada.js` y en el `delay` de cada componente: primero llega el planeta, a los 2,4 segundos sale el título y a los 3, los mandos.

ESLint no revisa esta carpeta, porque es código de otros.

### Añadir otro componente de React Bits

1. Buscarlo en [reactbits.dev](https://reactbits.dev) y copiar su versión de JavaScript con CSS en `src/componentes/reactbits/Nombre/`.
2. Poner al principio del archivo de dónde viene, como en los demás.
3. Instalar las bibliotecas que pida; `gsap` y `motion` ya están.
