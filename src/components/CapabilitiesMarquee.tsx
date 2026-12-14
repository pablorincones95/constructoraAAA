import { motion } from 'framer-motion';
import { MARQUEE_ITEMS } from '../data/process';

/**
 * Cinta infinita acelerada por GPU con pausa suave en hover y
 * separadores geométricos animados.
 */
export function CapabilitiesMarquee() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Especialidades Constructora AAA"
      className="marquee-wrapper relative overflow-hidden border-y border-[#D4AF37]/20 bg-[#121216] py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#121216] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#121216] to-transparent" />

      <div className="animate-marquee flex items-center gap-10">
        {repeatedItems.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="group flex shrink-0 items-center gap-10"
          >
            <span className="font-display text-sm font-bold tracking-[0.26em] text-[#F5F3EE]/85 uppercase transition-colors duration-300 group-hover:text-[#D4AF37] sm:text-base">
              {item}
            </span>
            <motion.span
              aria-hidden="true"
              animate={{ rotate: [45, 225, 45] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-2 bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.75)]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
