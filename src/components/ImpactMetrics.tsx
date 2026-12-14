import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import { IMPACT_METRICS } from '../data/metrics';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import { ARCHITECTURAL_EASE, SPRING_PHYSICS, VIEWPORT_ONCE } from '../lib/motion';
import type { MetricItem } from '../types';

interface MetricCardProps {
  readonly metric: MetricItem;
  readonly index: number;
}

function MetricCard({ metric, index }: MetricCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.35 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const animatedNumber = useAnimatedCounter({
    target: metric.target,
    isInView,
    decimals: metric.decimals ?? 0,
  });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      viewport={VIEWPORT_ONCE}
      transition={{ ...SPRING_PHYSICS, delay: index * 0.09 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="glass-panel group relative overflow-hidden rounded-2xl p-8 transition-colors hover:border-[#D4AF37]/50"
    >
      {/* Barra superior dorada auto-dibujada */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.75, delay: 0.2 + index * 0.1, ease: ARCHITECTURAL_EASE }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#D4AF37] via-[#E5A93C] to-transparent"
      />

      {/* Spotlight dinámico siguiendo el cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(300px circle at ${spotlight.x}% ${spotlight.y}%, rgba(212, 175, 55, 0.2), transparent 65%)`,
        }}
      />

      <div className="relative z-10">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#D4AF37]/75">
            0{index + 1}
          </span>
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.3 }}
            className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]"
          />
        </div>

        <div className="font-display text-3xl font-extrabold tracking-tight whitespace-nowrap text-[#F5F3EE] sm:text-4xl xl:text-[2.5rem]">
          <span className="text-[#D4AF37]">{metric.prefix}</span>
          <span>{animatedNumber}</span>
          <span className="text-[#E5A93C]">{metric.suffix}</span>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold text-[#F5F3EE] transition-colors group-hover:text-[#D4AF37]">
          {metric.label}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#F5F3EE]/65">
          {metric.description}
        </p>
      </div>
    </motion.article>
  );
}

export function ImpactMetrics() {
  return (
    <section id="metricas" className="relative bg-[#09090B] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
          className="mb-14 max-w-2xl"
        >
          <span className="text-xs font-semibold tracking-[0.26em] text-[#D4AF37] uppercase">
            Solidez Comprobada
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F3EE] sm:text-5xl">
            Cifras que respaldan cada estructura.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric, index) => (
            <MetricCard key={metric.id} metric={metric} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
