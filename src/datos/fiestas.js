/**
 * Qué imagen de la Virgen aparece sobre el mundo cada día señalado.
 *
 * `imagen` es el identificador de la advocación en src/virgen/catalogo.js. Si dos fiestas caen el mismo
 * día, se alternan por años.
 *
 * Aparte van las fechas que no son fijas, que calcula src/utiles/calendario.js: la fiesta del Inmaculado
 * Corazón y los primeros sábados de mes.
 */
export const FIESTAS = [
  { mes: 1, dia: 2, imagen: 'pilar', nombre: 'Venida de la Virgen del Pilar a Zaragoza' },
  { mes: 1, dia: 15, imagen: 'banneux', nombre: 'Nuestra Señora de Banneux, Virgen de los Pobres' },
  { mes: 1, dia: 17, imagen: 'pontmain', nombre: 'Nuestra Señora de Pontmain' },
  { mes: 2, dia: 2, imagen: 'candelaria', nombre: 'Nuestra Señora de la Candelaria' },
  { mes: 2, dia: 2, imagen: 'buen-suceso', nombre: 'Nuestra Señora del Buen Suceso, de Quito' },
  { mes: 2, dia: 11, imagen: 'lourdes', nombre: 'Nuestra Señora de Lourdes' },
  { mes: 4, dia: 2, imagen: 'zeitun', nombre: 'Nuestra Señora de Zeitún' },
  { mes: 4, dia: 12, imagen: 'tre-fontane', nombre: 'Virgen de la Revelación, de Tre Fontane' },
  { mes: 5, dia: 1, imagen: 'laus', nombre: 'Nuestra Señora de Laus' },
  { mes: 5, dia: 8, imagen: 'cuapa', nombre: 'Nuestra Señora de Cuapa' },
  { mes: 5, dia: 13, imagen: 'fatima', nombre: 'Nuestra Señora de Fátima' },
  { mes: 6, dia: 13, imagen: 'fatima', nombre: 'Segunda aparición de Fátima' },
  { mes: 6, dia: 25, imagen: 'medjugorje', nombre: 'Reina de la Paz, aniversario de Medjugorje' },
  {
    mes: 7,
    dia: 2,
    imagen: 'garabandal',
    nombre: 'Garabandal, primera aparición (sin aprobación de la Iglesia)',
  },
  { mes: 7, dia: 6, imagen: 'akita', nombre: 'Nuestra Señora de Akita' },
  { mes: 7, dia: 13, imagen: 'rosa-mistica', nombre: 'María Rosa Mística' },
  { mes: 7, dia: 16, imagen: 'carmen', nombre: 'Nuestra Señora del Carmen' },
  { mes: 8, dia: 15, imagen: 'vestida-de-sol', nombre: 'Asunción de la Virgen' },
  { mes: 8, dia: 17, imagen: 'la-vang', nombre: 'Nuestra Señora de La Vang' },
  { mes: 8, dia: 19, imagen: 'fatima', nombre: 'Aparición de Fátima en Valinhos' },
  { mes: 8, dia: 21, imagen: 'knock', nombre: 'Nuestra Señora de Knock' },
  { mes: 8, dia: 22, imagen: 'vestida-de-sol', nombre: 'Santa María Reina' },
  { mes: 9, dia: 8, imagen: 'covadonga', nombre: 'Nuestra Señora de Covadonga' },
  { mes: 9, dia: 8, imagen: 'caridad-del-cobre', nombre: 'Nuestra Señora de la Caridad del Cobre' },
  { mes: 9, dia: 9, imagen: 'pellevoisin', nombre: 'Nuestra Señora de Pellevoisin' },
  { mes: 9, dia: 11, imagen: 'coromoto', nombre: 'Nuestra Señora de Coromoto' },
  { mes: 9, dia: 13, imagen: 'fatima', nombre: 'Quinta aparición de Fátima' },
  { mes: 9, dia: 15, imagen: 'dolores', nombre: 'Nuestra Señora de los Dolores' },
  { mes: 9, dia: 19, imagen: 'la-salette', nombre: 'Nuestra Señora de La Salette' },
  { mes: 9, dia: 24, imagen: 'merced', nombre: 'Nuestra Señora de la Merced' },
  { mes: 9, dia: 25, imagen: 'san-nicolas', nombre: 'Nuestra Señora del Rosario de San Nicolás' },
  { mes: 10, dia: 7, imagen: 'rosario', nombre: 'Nuestra Señora del Rosario' },
  { mes: 10, dia: 9, imagen: 'champion', nombre: 'Nuestra Señora de Champion' },
  { mes: 10, dia: 12, imagen: 'pilar', nombre: 'Nuestra Señora del Pilar' },
  { mes: 10, dia: 13, imagen: 'fatima', nombre: 'Fátima, el milagro del sol' },
  { mes: 11, dia: 27, imagen: 'milagrosa', nombre: 'Nuestra Señora de la Medalla Milagrosa' },
  { mes: 11, dia: 28, imagen: 'kibeho', nombre: 'Nuestra Señora de Kibeho' },
  {
    mes: 11,
    dia: 29,
    imagen: 'beauraing',
    nombre: 'Nuestra Señora de Beauraing, Virgen del Corazón de Oro',
  },
  { mes: 12, dia: 8, imagen: 'inmaculada', nombre: 'Inmaculada Concepción' },
  { mes: 12, dia: 10, imagen: 'inmaculado-corazon', nombre: 'Pontevedra: la Virgen muestra su Corazón' },
  { mes: 12, dia: 12, imagen: 'guadalupe', nombre: 'Nuestra Señora de Guadalupe' },
  { mes: 12, dia: 14, imagen: 'ile-bouchard', nombre: 'Nuestra Señora de la Oración, de L’Île-Bouchard' },
];

/** Imagen de los días que no son fiesta: la Mujer vestida de sol, del Apocalipsis. */
export const IMAGEN_HABITUAL = 'vestida-de-sol';

/** Imagen de la fiesta del Inmaculado Corazón y de los primeros sábados de mes. */
export const IMAGEN_DEL_CORAZON = 'inmaculado-corazon';
