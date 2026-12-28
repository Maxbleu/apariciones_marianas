# La imagen de la Virgen

Sobre el mundo aparece una imagen de la Virgen, distinta según el día. No son archivos de imagen: cada una la dibuja el código de `src/virgen/` en un lienzo, a partir de la descripción que tiene en el catálogo. Todas comparten la misma figura y cambian los colores, las prendas, lo que sostienen las manos y lo que hay alrededor.

| Archivo de `src/virgen/` | Qué hace |
| --- | --- |
| `catalogo.js` | Describe las 36 imágenes |
| `dibujar.js` | `dibujarVirgen(id, escala)`: dibuja una, pieza a pieza |
| `piezas/` | Una parte del dibujo en cada archivo |
| `pincel.js` | Las herramientas de dibujo: rellenar, perfilar, pliegues, rosas, manos… |
| `geometria.js` | Medidas y contornos del manto y de la túnica |

Los usa el planeta (`src/planeta/escena/figura.js`), que además pone la aureola y las doce estrellas, y el calendario de la ventana de información, para las miniaturas.

## Las 36 imágenes

El número es el mismo que llevan en las láminas de `laminas/`.

| N.º | Identificador | Imagen | Días en que sale |
| --- | --- | --- | --- |
| 1 | `inmaculada` | Inmaculada de manto azul | 8 de diciembre |
| 2 | `milagrosa` | Milagrosa, con rayos hacia el mundo | 27 de noviembre |
| 3 | `vestida-de-sol` | Vestida de sol y coronada | 15 de agosto y 22 de agosto |
| 4 | `rosario` | De blanco, con cinto azul y rosario | 7 de octubre |
| 5 | `rosa-mistica` | Rosa Mística, con las tres rosas | 13 de julio |
| 6 | `fatima` | Fátima, con corona, estrella y rosario | 13 de mayo, 13 de junio, 19 de agosto, 13 de septiembre y 13 de octubre |
| 7 | `inmaculado-corazon` | Inmaculado Corazón | 10 de diciembre |
| 8 | `pilar` | Virgen del Pilar, con el Niño | 2 de enero y 12 de octubre |
| 9 | `lourdes` | Lourdes, de blanco con cinto azul | 11 de febrero |
| 10 | `guadalupe` | Guadalupe, con manto de estrellas | 12 de diciembre |
| 11 | `carmen` | Carmen, con el Niño y el escapulario | 16 de julio |
| 12 | `la-salette` | La Salette, con el crucifijo y las rosas | 19 de septiembre |
| 13 | `knock` | Knock, en oración y coronada | 21 de agosto |
| 14 | `pontmain` | Pontmain, con el crucifijo rojo | 17 de enero |
| 15 | `medjugorje` | Reina de la Paz, de Medjugorje | 25 de junio |
| 16 | `beauraing` | Beauraing, la Virgen del Corazón de Oro | 29 de noviembre |
| 17 | `dolores` | Dolores, con el corazón traspasado | 15 de septiembre |
| 18 | `kibeho` | Kibeho, Madre del Verbo | 28 de noviembre |
| 19 | `san-nicolas` | Rosario de San Nicolás, con el Niño | 25 de septiembre |
| 20 | `tre-fontane` | Tre Fontane, la Virgen de la Revelación | 12 de abril |
| 21 | `akita` | Akita, la imagen de madera ante la cruz | 6 de julio |
| 22 | `champion` | Champion, de blanco con cinto amarillo | 9 de octubre |
| 23 | `la-vang` | La Vang, con túnica vietnamita y el Niño | 17 de agosto |
| 24 | `zeitun` | Zeitún, figura de luz con la rama de olivo | 2 de abril |
| 25 | `coromoto` | Coromoto, en su trono con el Niño | 11 de septiembre |
| 26 | `caridad-del-cobre` | Caridad del Cobre, con el Niño y la cruz | 8 de septiembre |
| 27 | `candelaria` | Candelaria, con el Niño y la vela | 2 de febrero |
| 28 | `buen-suceso` | Buen Suceso de Quito, con el báculo | 2 de febrero |
| 29 | `merced` | Merced, con el escudo y las cadenas | 24 de septiembre |
| 30 | `laus` | Laus, con el Niño de la mano | 1 de mayo |
| 31 | `pellevoisin` | Pellevoisin, con el escapulario del Sagrado Corazón | 9 de septiembre |
| 32 | `ile-bouchard` | L’Île-Bouchard, Nuestra Señora de la Oración | 14 de diciembre |
| 33 | `garabandal` | Garabandal, con el escapulario en la muñeca | 2 de julio |
| 34 | `covadonga` | Covadonga, la Santina, con la rosa de oro | 8 de septiembre |
| 35 | `cuapa` | Cuapa, sobre la nube y con rayos en las manos | 8 de mayo |
| 36 | `banneux` | Banneux, la Virgen de los Pobres | 15 de enero |

La imagen del Inmaculado Corazón sale también en su fiesta y los primeros sábados de mes, y la vestida de sol, todos los días que no son fiesta. Las fechas están en `src/datos/fiestas.js`, que se explica en [Datos](DATOS.md#fiestas).

## Cómo se dibuja

El lienzo mide 400×600 unidades y la figura está centrada en `x = 200`. Por eso muchos trazados se dan solo por el lado derecho y se reflejan con `espejo()` o `aAmbosLados()`. Los trazados son texto SVG, como `M200 36C230 36…`.

Se pinta de atrás adelante:

| Orden | Archivo de `piezas/` | Qué pinta |
| --- | --- | --- |
| 1 | `fondo.js` | Mandorla, resplandor, gruta, trono, cruz, guirnalda y nimbo |
| 2 | `base.js` | Lo que hay a los pies: luna, encina, peñas, globo o cúpula |
| 3 | `manto.js` | El manto, con pliegues, ribete y estrellas |
| 4 | `tunica.js` | La túnica, sus adornos y los pies |
| 5 | `cinto.js` | Cinto, cordón o cinta |
| 6 | `brazosCerrados.js` o `brazosAbiertos.js` | Los brazos y lo que llevan las manos. Los cerrados usan también `corazon.js`, `ninoEnBrazos.js`, `nino.js` y `rosarios.js` |
| 7 | `primerPlano.js` | Nubes, flores, agua, cabello suelto, palomas y ángel |
| 8 | `manto.js` (`pintarVelo`) | El velo aparte, con los brazos abiertos o si es negro |
| 9 | `cabeza.js` y `corona.js` | Rostro, tocado, cabello, broche y corona |

La Virgen del Pilar es distinta de las demás, porque está sobre su columna, y se dibuja entera en `pilar.js`.

## Qué se puede describir

Una entrada del catálogo tiene este aspecto:

```js
champion: {
  nombre: 'Champion, de blanco con cinto amarillo',
  ...BLANCO,
  cinto: ['#ffe680', '#dba622'],
  cabello: CABELLO_RUBIO,
  resplandor: '255,250,226',
  lazada: true,
  melena: 'hombros',
  base: 'nube',
},
```

`BLANCO` y `AZUL` son juegos de colores que comparten muchas imágenes: un manto blanco con su túnica y un manto azul.

### Colores

Los degradados se dan de arriba abajo, del tono claro al oscuro. Los que acaban en coma, como `'rgba(5,14,80,'`, se dejan sin cerrar a propósito: el dibujo les añade la transparencia.

| Atributo | Qué es |
| --- | --- |
| `manto` | Tres tonos |
| `forro` | Vuelta del manto |
| `pliegue`, `brillo` | Sombra y luz de los pliegues del manto, sin cerrar |
| `sombra` | Sombra del lado derecho del manto |
| `ribete` | Borde del manto y aro del nimbo |
| `tunica` | Dos tonos |
| `pliegueTunica` | Sombra de los pliegues de la túnica, sin cerrar |
| `cinto` | Dos tonos |
| `velo` | Dos tonos; blanco si no se indica |
| `tocado` | Tres tonos de la tela que rodea la cara; blanco si no se indica |
| `cabello` | Dos tonos; castaño si no se indica |
| `piel` | Tres tonos; clara si no se indica |

### Figura

| Atributo | Valores | Qué hace |
| --- | --- | --- |
| `manosAbiertas` | sí | Brazos extendidos y velo aparte. Si no está, los brazos van recogidos ante el pecho |
| `inclinacion` | radianes | Cuánto inclina la cabeza; −0,04 si no se indica |
| `corona` | `reina`, `knock`, `fatima`, `pontmain`, `khan` | Tipo de corona; `khan` es el turbante vietnamita de La Vang |
| `melena` | `hombros`, `larga` | Cabello suelto. Necesita `cabello` |
| `lagrimas` | sí | |
| `reflejada` | sí | Cambia la izquierda por la derecha: el Niño pasa al otro brazo |
| `pilar` | sí | La dibuja entera `pilar.js` |
| `alturaCabeza` | unidades | Dónde está la cabeza, para poner alrededor las doce estrellas; 86 si no se indica |

### Ropa

| Atributo | Valores | Qué hace |
| --- | --- | --- |
| `ribeteAncho`, `ribeteFino` | sí | Grosor del borde del manto |
| `estrellas` | sí | Manto sembrado de estrellas |
| `brocado` | sí | Dibujo de oro en la túnica |
| `lazada` | sí | Cinto anudado con dos caídas |
| `sinCordon` | sí | Quita el cordón que llevan las que no tienen `lazada` |
| `cintaNegra` | sí | La de Guadalupe |
| `cordon` | sí | Cordón al cuello con una esfera, el de Fátima |
| `broche` | `estrella`, `cruz` | |
| `estrellaEnLaTunica` | sí | La de Fátima |
| `escapulario` | sí | Escapulario largo del Carmen, sobre la túnica |
| `vestidoEntero`, `veloNegro` | sí | Los de Pontmain |
| `salette` | sí | Todo lo propio de La Salette: delantal, perlas, crucifijo, rosas y diadema |

### Con los brazos recogidos

Si no se indica nada, las manos van juntas en oración.

| Atributo | Valores | Qué hace |
| --- | --- | --- |
| `orante` | sí | Palmas alzadas, como en Knock |
| `corazon` | `inmaculado`, `dorado`, `traspasado` | El corazón entre las manos: con espinas, de oro o con siete espadas |
| `nino` | `brazo`, `regazo` | El Niño en brazos o sentado de frente |
| `objetoDelNino` | `orbe`, `oro` | Lo que lleva el Niño: el orbe o una paloma de oro |
| `enLaMano` | `cruz`, `vela`, `baculo`, `rosa`, `rosario`, `escapulario` | Lo que lleva la Virgen en la otra mano. Necesita `nino: 'brazo'` |
| `rosario` | `manos`, `dorado`, `corto`, `brazo` | Dónde cuelga el rosario y cómo es |
| `tresRosas`, `libro`, `crucifijoRojo` | sí | Rosa Mística, Tre Fontane y Pontmain |

### Con los brazos abiertos

Si no se indica nada, de las manos salen rayos.

| Atributo | Valores | Qué hace |
| --- | --- | --- |
| `sinRayos` | sí | Quita los rayos |
| `nino` | `de-pie` | El Niño de la mano de su Madre, como en Laus |
| `olivo` | sí | Rama de olivo, la de Zeitún |
| `lluvia` | sí | Gotas que caen de las manos, las de Pellevoisin |
| `cadenas`, `escudo` | sí | Los de la Merced |
| `escapularioDelCorazon` | sí | El de Pellevoisin, en el pecho |
| `escapularioEnLaMuneca` | sí | El de Garabandal |

### Alrededor

| Atributo | Valores | Qué hace |
| --- | --- | --- |
| `base` | `luna-negra`, `luna-invertida`, `nube`, `encina`, `roca`, `toba`, `pena`, `globo`, `cupula`, `flores`, `fuente`, `nada` | Lo que hay a los pies. Si no se indica, la media luna de oro |
| `rosaEnElPie`, `rosasEnLosPies`, `cincoRosas` | sí | Rosas a los pies |
| `mandorla` | sí | Óvalo de rayos de oro que rodea la figura |
| `resplandor` | `'r,g,b'` | Luz de ese color alrededor de la figura |
| `rayosFinos` | sí | Rayos alrededor de la cabeza |
| `madera` | sí | Talla de madera, sin nimbo: la de Akita |
| `ovalo`, `gruta`, `trono`, `cruzDetras`, `guirnalda`, `palomas`, `angel` | sí | Pontmain, L’Île-Bouchard, Coromoto, Akita, Pellevoisin, Zeitún y Guadalupe |

## Añadir una imagen

1. Añadir una entrada en `src/virgen/catalogo.js`, con un identificador en minúsculas y con guiones. Lo más rápido es copiar la que más se le parezca y cambiar colores y atributos.
2. Si le hace falta algo que no existe, dibujarlo en el archivo de `piezas/` que corresponda y activarlo con un atributo nuevo.
3. Ponerle fecha en `src/datos/fiestas.js`.
4. Abrir la web con `npm run dev`, entrar en «Acerca de este mapa» y tocar su día en el calendario para verla sobre el planeta.
5. Apuntarla en la tabla de este documento.
