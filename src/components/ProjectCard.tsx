import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { ARCHITECTURAL_EASE, SPRING_PHYSICS, VIEWPORT_ONCE } from '../lib/motion';
import type { Project } from '../types';

interface ProjectCardProps {
  readonly project: Project;
  readonly index: number;
  readonly isWide: boolean;
  readonly onSelect: (project: Project) => void;
}

/**
 * Tarjeta de proyecto con inclinación 3D acelerada por GPU, spotlight especular
 * y revelado arquitectónico por `clip-path`.
 */
export function ProjectCard({
  project,
  index,
  isWide,
  onSelect,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{
        opacity: 0,
        y: 36,
        clipPath: 'inset(10% 0% 0% 0% round 16px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: 'inset(0% 0% 0% 0% round 16px)',
      }}
      exit={{ opacity: 0, scale: 0.92, y: 12 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.65,
        delay: (index % 3) * 0.08,
        ease: ARCHITECTURAL_EASE,
        layout: SPRING_PHYSICS,
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        background: project.fallbackGradient,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      className={`group relative h-[280px] sm:h-[340px] cursor-pointer overflow-hidden rounded-2xl border border-[#F5F3EE]/10 bg-[#09090B] transition-colors hover:border-[#D4AF37]/60 will-change-transform ${
        isWide ? 'lg:col-span-2' : ''
      }`}
    >
      {!imgError && (
        <img
          src={project.imageUrl}
          alt={`${project.title} — ${project.category}`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-110"
        />
      )}

      {/* Spotlight especular siguiendo el cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(212,175,55,0.22), transparent 60%)`,
        }}
      />

      {/* Esquinas CAD que se iluminan en hover */}
      <span className="pointer-events-none absolute top-3.5 left-3.5 h-3 w-3 border-t-2 border-l-2 border-[#D4AF37]/0 transition-all duration-300 group-hover:border-[#D4AF37]/80" />
      <span className="pointer-events-none absolute top-3.5 right-3.5 h-3 w-3 border-t-2 border-r-2 border-[#D4AF37]/0 transition-all duration-300 group-hover:border-[#D4AF37]/80" />

      {/* Etiqueta flotante superior en hover */}
      <div className="pointer-events-none absolute top-5 right-5 z-10 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <span className="rounded-full border border-[#D4AF37]/50 bg-[#09090B]/85 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase backdrop-blur-md">
          Ver Ficha • {project.year}
        </span>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/35 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
        <div className="transition-transform duration-300 group-hover:-translate-y-1.5">
          <span className="inline-block rounded-full border border-[#D4AF37]/45 bg-[#09090B]/75 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#D4AF37] uppercase backdrop-blur-md">
            {project.category}
          </span>
          <h3 className="mt-3 font-display text-xl font-bold text-[#F5F3EE] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#F5F3EE]/70">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
            {project.location} • {project.areaSqm}
          </p>
        </div>

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F5F3EE]/25 bg-[#121216]/85 text-[#F5F3EE] transition-all duration-300 group-hover:scale-110 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#09090B] group-hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]">
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}
