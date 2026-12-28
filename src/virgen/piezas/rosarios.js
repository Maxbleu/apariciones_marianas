import { PI } from '../geometria.js';

const ORO = '#ecc96f',
  MARFIL = '#fffaf0';

/** Rosario de oro que cuelga de las manos juntas. */
export function rosarioEnLasManos(pincel) {
  const { cuentas, cruz } = pincel;
  const puntos = [];
  for (let i = 0; i <= 28; i++) {
    const a = (PI * i) / 28;
    puntos.push([200 - Math.cos(a) * 17, 229 + Math.sin(a) * 62]);
  }
  for (let i = 1; i <= 4; i++) puntos.push([200, 291 + i * 5.6]);
  cuentas(puntos, ORO);
  cruz(200, 318, 19, ORO);
}

/** Dónde cuelga y cómo es cada rosario de los que van sueltos. */
const COLGANTES = {
  /* Rosa Mística: de oro, a la derecha */
  dorado: { x: 226, y: 262, cuentas: 16, caida: 74, lado: 1, color: ORO },
  /* Fátima: más corto, desde las manos juntas */
  corto: { x: 193, y: 230, cuentas: 13, caida: 66, lado: -1, color: MARFIL },
  /* Lourdes, Beauraing, Banneux, L’Île-Bouchard: del brazo, enhebrado en una cadena dorada */
  brazo: { x: 174, y: 262, cuentas: 16, caida: 74, lado: -1, color: MARFIL, cadena: true },
};

/** Rosario que cuelga del brazo o de una mano, con una leve curva. */
export function rosarioDelBrazo(pincel, adv) {
  const { cuentas, perfilar, cruz } = pincel;
  const r = COLGANTES[adv.rosario];
  const puntos = [];
  for (let i = 0; i <= r.cuentas; i++) {
    const t = i / r.cuentas;
    puntos.push([r.x + r.lado * (Math.sin(t * PI) * 5 - t * 3), r.y + t * r.caida]);
  }
  cuentas(puntos, r.color, 1.7);
  if (r.cadena)
    perfilar(
      `M${puntos.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`,
      'rgba(236,201,111,.7)',
      0.7,
    );
  const [x, y] = puntos[r.cuentas];
  cruz(x, y + 3, 17, ORO);
}
