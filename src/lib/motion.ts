/** Curva de aceleración arquitectónica fluida (ease-out expo). */
export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

/** Configuración física de resorte para entradas táctiles y tarjetas. */
export const SPRING_PHYSICS = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
};

/** Configuración estándar de intersección para animaciones de entrada única. */
export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;
