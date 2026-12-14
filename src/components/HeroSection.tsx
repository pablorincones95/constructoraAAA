import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/projects';
import { useMagnetic } from '../hooks/useMagnetic';
import { ARCHITECTURAL_EASE } from '../lib/motion';

const TITLE_LINES = ['ARQUITECTURA', 'QUE DEFINE', 'EL HORIZONTE.'] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const badgeY = useTransform(scrollYProgress, [0, 1], ['0%', '-24%']);

  const magnetic = useMagnetic<HTMLAnchorElement>(0.28);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090B] pt-20"
    >
      {/* Fondo arquitectónico con parallax GPU y gradiente de respaldo */}
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="absolute inset-0 will-change-transform bg-gradient-to-br from-[#1A1A22] via-[#101015] to-[#09090B]"
      >
        {!imgError && (
          <img
            src={HERO_IMAGE_URL}
            alt="Rascacielos corporativo de cristal y acero diseñado por Constructora AAA"
            loading="eager"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/75 via-[#09090B]/45 to-[#09090B]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(212,175,55,0.14),transparent_55%)]" />
      </motion.div>

      {/* Líneas guía arquitectónicas animadas */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 1.15, ease: ARCHITECTURAL_EASE }}
        className="pointer-events-none absolute inset-x-0 top-28 h-[1px] origin-left bg-gradient-to-r from-[#D4AF37]/30 via-[#F5F3EE]/10 to-transparent"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 1.2, ease: ARCHITECTURAL_EASE }}
        className="pointer-events-none absolute inset-y-0 right-12 hidden w-[1px] origin-top bg-gradient-to-b from-transparent via-[#D4AF37]/25 to-transparent lg:block"
      />

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 px-6 py-16 lg:grid-cols-12"
      >
        <div className="lg:col-span-9">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.25, ease: ARCHITECTURAL_EASE }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#121216]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            >
              <Compass className="h-3.5 w-3.5 text-[#D4AF37]" />
            </motion.span>
            <span className="text-xs font-medium tracking-[0.22em] text-[#F5F3EE]/90 uppercase">
              Ingeniería Estructural & Diseño Monumental
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.25rem,6.2vw,5.5rem)] font-extrabold leading-[0.98] tracking-tight text-[#F5F3EE]">
            {TITLE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  initial={{ y: '115%', opacity: 0, skewY: 3 }}
                  animate={{ y: '0%', opacity: 1, skewY: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 1.3 + index * 0.12,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className={`block ${index === 2 ? 'text-gradient-gold' : ''}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.68, ease: ARCHITECTURAL_EASE }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#F5F3EE]/75 sm:text-lg"
          >
            Ejecutamos torres corporativas, residencias de autor e infraestructura
            crítica con precisión BIM 5D, materiales nobles y entregas puntuales.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.82, ease: ARCHITECTURAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <motion.a
              ref={magnetic.ref}
              href="#proyectos"
              onMouseMove={magnetic.handleMouseMove}
              onMouseLeave={magnetic.handleMouseLeave}
              animate={{ x: magnetic.position.x, y: magnetic.position.y }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5A93C] px-8 py-4 text-sm font-bold tracking-wider text-[#09090B] uppercase shadow-[0_0_36px_rgba(212,175,55,0.35)]"
            >
              <span className="relative z-10">Explorar Obras</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </motion.a>

            <motion.a
              href="#cotizador"
              whileHover={{ y: -2, borderColor: 'rgba(212,175,55,0.7)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/20 bg-[#121216]/65 px-7 py-4 text-sm font-semibold tracking-wider text-[#F5F3EE] uppercase backdrop-blur-md transition-colors hover:text-[#D4AF37]"
            >
              Simular Proyecto
            </motion.a>
          </motion.div>
        </div>

        {/* Tarjeta flotante de telemetría arquitectónica en desktop */}
        <motion.div
          style={{ y: badgeY }}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 1.9, ease: ARCHITECTURAL_EASE }}
          className="hidden lg:col-span-3 lg:block"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel-gold rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>Estándar AAA</span>
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-[#F5F3EE]">
              BIM 5D + LEED
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#F5F3EE]/65">
              Trazabilidad estructural certificada y control de obra en tiempo real.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Indicador animado de scroll */}
      <motion.a
        href="#metricas"
        aria-label="Desplazarse a métricas"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#F5F3EE]/55 hover:text-[#D4AF37] transition-colors"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#D4AF37]" />
        </motion.div>
      </motion.a>
    </section>
  );
}
