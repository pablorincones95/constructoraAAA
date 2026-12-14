import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Aura dorada ambiental acelerada por GPU que sigue suavemente el cursor
 * en dispositivos de escritorio para dar profundidad táctil a la interfaz.
 */
export function AmbientCursor() {
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);

  const springX = useSpring(cursorX, { stiffness: 120, damping: 24, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 120, damping: 24, mass: 0.5 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX - 180);
      cursorY.set(event.clientY - 180);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.09)_0%,rgba(212,175,55,0.02)_40%,transparent_70%)] mix-blend-screen will-change-transform md:block"
    />
  );
}
