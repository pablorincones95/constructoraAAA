import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Box, Compass, HardHat, KeyRound } from 'lucide-react';
import { PROCESS_PHASES } from '../data/process';
import { ARCHITECTURAL_EASE, SPRING_PHYSICS, VIEWPORT_ONCE } from '../lib/motion';

const PHASE_ICONS = [Box, Compass, HardHat, KeyRound] as const;

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section
      id="proceso"
      className="relative overflow-hidden bg-[#09090B] py-24 sm:py-32"
    >
      {/* Grilla arquitectónica sutil de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F5F3EE 1px, transparent 1px), linear-gradient(to bottom, #F5F3EE 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-20 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
            className="inline-block text-xs font-semibold tracking-[0.28em] text-[#D4AF37] uppercase"
          >
            Metodología Certificada
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.1, ease: ARCHITECTURAL_EASE }}
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F3EE] sm:text-5xl"
          >
            Proceso Constructivo AAA
          </motion.h2>
        </div>

        <div ref={containerRef} className="relative">
          {/* Eje estructural central (desktop) / izquierdo (mobile) */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-0 bottom-0 w-[2px] bg-[#F5F3EE]/10 md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-4 top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-[#D4AF37] via-[#E5A93C] to-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.65)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {PROCESS_PHASES.map((phase, index) => {
              const Icon = PHASE_ICONS[index] ?? Box;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={phase.step}
                  className="relative grid grid-cols-1 items-center gap-8 pl-12 md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  {/* Nodo central luminoso */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ ...SPRING_PHYSICS, delay: 0.1 }}
                    aria-hidden="true"
                    className="absolute left-[7px] top-8 z-20 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#09090B] shadow-[0_0_18px_rgba(212,175,55,0.75)] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                  </motion.div>

                  {/* Columna opuesta con numeral monumental en desktop */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? 24 : -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
                    className={`hidden md:flex flex-col ${
                      isLeft
                        ? 'md:order-2 items-start text-left pl-4'
                        : 'md:order-1 items-end text-right pr-4'
                    }`}
                  >
                    <span className="font-display text-7xl font-extrabold leading-none tracking-tighter text-[#F5F3EE]/[0.06] select-none lg:text-8xl">
                      {phase.step}
                    </span>
                    <span className="mt-2 text-xs font-semibold tracking-[0.24em] text-[#D4AF37]/80 uppercase">
                      {phase.subtitle}
                    </span>
                  </motion.div>

                  {/* Tarjeta arquitectónica con esquinas técnicas y hover spring */}
                  <motion.article
                    initial={{ opacity: 0, x: isLeft ? -36 : 36, y: 12 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    whileHover={{ y: -6 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ ...SPRING_PHYSICS, delay: index * 0.06 }}
                    className={`glass-panel group relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-[#D4AF37]/50 sm:p-8 ${
                      isLeft ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    {/* Marcadores de plano CAD en esquinas */}
                    <span className="pointer-events-none absolute top-3 left-3 h-2 w-2 border-t border-l border-[#D4AF37]/50" />
                    <span className="pointer-events-none absolute top-3 right-3 h-2 w-2 border-t border-r border-[#D4AF37]/50" />

                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37] transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="text-[11px] font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
                            Fase {phase.step}
                          </span>
                          <h3 className="font-display text-xl font-bold text-[#F5F3EE]">
                            {phase.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#F5F3EE]/75">
                      {phase.description}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[#F5F3EE]/10 pt-4 sm:grid-cols-3">
                      {phase.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs text-[#F5F3EE]/85"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#D4AF37]" />
                          <span className="truncate" title={item}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Línea inferior animada al hacer hover */}
                    <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#D4AF37] to-[#E5A93C] transition-transform duration-500 group-hover:scale-x-100" />
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
