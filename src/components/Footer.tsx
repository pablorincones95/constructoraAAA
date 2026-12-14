import { motion } from 'framer-motion';
import { ArrowUp, Compass } from 'lucide-react';
import { useMagnetic } from '../hooks/useMagnetic';
import { ARCHITECTURAL_EASE, VIEWPORT_ONCE } from '../lib/motion';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const magneticBtn = useMagnetic<HTMLButtonElement>(0.25);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#F5F3EE]/10 bg-[#09090B] pt-20 pb-12">
      {/* Resplandor ambiental sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[#D4AF37]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#D4AF37] uppercase">
              <Compass className="h-3.5 w-3.5" />
              <span>Ingeniería & Construcción de Autor</span>
            </div>
            <p className="mt-2 text-sm text-[#F5F3EE]/60">
              © {CURRENT_YEAR} Constructora AAA. Todos los derechos reservados.
            </p>
          </div>

          <motion.button
            ref={magneticBtn.ref}
            type="button"
            onClick={scrollToTop}
            onMouseMove={magneticBtn.handleMouseMove}
            onMouseLeave={magneticBtn.handleMouseLeave}
            animate={{ x: magneticBtn.position.x, y: magneticBtn.position.y }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            aria-label="Volver arriba"
            className="group inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-[#121216]/90 px-6 py-3 text-xs font-semibold tracking-widest text-[#F5F3EE] uppercase backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#09090B]"
          >
            <span>Volver Arriba</span>
            <ArrowUp className="h-4 w-4 text-[#D4AF37] transition-transform group-hover:-translate-y-1 group-hover:text-[#09090B]" />
          </motion.button>
        </div>

        {/* Línea arquitectónica auto-dibujada */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.9, ease: ARCHITECTURAL_EASE }}
          className="mt-14 h-[1px] w-full origin-left bg-gradient-to-r from-[#D4AF37]/60 via-[#F5F3EE]/15 to-transparent"
        />

        {/* Tipografía gigante responsiva sin recorte */}
        <div className="mt-10 overflow-hidden">
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
            className="flex items-center justify-center"
          >
            <h2 className="text-center font-display text-[clamp(1.25rem,4.6vw,4.5rem)] font-extrabold leading-none tracking-tight whitespace-nowrap text-[#F5F3EE]/90 select-none">
              CONSTRUCTORA{' '}
              <span className="text-gradient-gold">AAA</span>
            </h2>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
