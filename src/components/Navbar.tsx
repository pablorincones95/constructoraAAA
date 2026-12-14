import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Métricas', href: '#metricas' },
  { label: 'Portafolio', href: '#proyectos' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Cotizador', href: '#cotizador' },
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#09090B]/80 backdrop-blur-xl border-b border-[#F5F3EE]/10 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      {/* Barra superior dorada de progreso de scroll */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#D4AF37] via-[#E5A93C] to-[#F5F3EE] z-50"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a
          href="#inicio"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#D4AF37] rounded"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#D4AF37]/60 bg-[#121216]/80 font-display text-xs font-bold tracking-widest text-[#D4AF37]">
            AAA
          </span>
          <span className="font-display text-sm font-semibold tracking-[0.2em] text-[#F5F3EE] uppercase">
            Constructora AAA
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#F5F3EE]/75 transition-colors hover:text-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="#cotizador"
            className="group inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#121216]/70 px-5 py-2 text-xs font-semibold tracking-wider text-[#F5F3EE] uppercase transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#09090B]"
          >
            Cotizar Obra
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F5F3EE]/15 bg-[#121216]/80 text-[#F5F3EE]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#F5F3EE]/10 bg-[#09090B]/95 backdrop-blur-xl px-6 py-5 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-medium text-[#F5F3EE]/85 hover:text-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cotizador"
            onClick={() => setMobileOpen(false)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#09090B]"
          >
            Cotizar Obra
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
