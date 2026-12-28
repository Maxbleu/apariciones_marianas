import { cubicBezier } from 'motion/react';

/**
 * Cómo aparecen los textos y los mandos al abrir la página: suben 6 píxeles mientras se hacen visibles.
 * Son propiedades para AnimatedContent, de React Bits; cada componente añade su `delay`.
 */
export const LLEGADA = {
  trigger: 'mount',
  distance: 6,
  duration: 1.6,
  ease: cubicBezier(0.25, 0.1, 0.25, 1),
};
