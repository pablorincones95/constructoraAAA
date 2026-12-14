import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from '../lib/motion';

/**
 * Preloader arquitectónico de 1.2s que dibuja un marco geométrico minimalista
 * alrededor del monograma "AAA" y abre dos cortinas hacia arriba.
 */
export function ArchitecturalLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          exit={{ opacity: 1 }}
        >
          {/* Cortina superior */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#09090B] border-b border-[#D4AF37]/20"
          />

          {/* Cortina inferior */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.85, delay: 0.08, ease: ARCHITECTURAL_EASE }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#09090B]"
          />

          {/* Marco geométrico + Monograma */}
          <motion.div
            initial={{ opacity: 1, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 flex flex-col items-center justify-center px-10 py-8"
          >
            <svg
              viewBox="0 0 180 96"
              className="w-44 h-24 overflow-visible"
              fill="none"
            >
              <motion.rect
                x="2"
                y="2"
                width="176"
                height="92"
                stroke="#D4AF37"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
              />
              <motion.line
                x1="18"
                y1="78"
                x2="162"
                y2="78"
                stroke="rgba(245,243,238,0.25)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.25, ease: ARCHITECTURAL_EASE }}
              />
            </svg>

            <motion.span
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.32em' }}
              transition={{ duration: 0.7, delay: 0.15, ease: ARCHITECTURAL_EASE }}
              className="absolute font-display text-2xl font-bold text-[#F5F3EE]"
            >
              AAA
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
