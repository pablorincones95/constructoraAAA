import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, Layers, MapPin, X } from 'lucide-react';
import { ARCHITECTURAL_EASE } from '../lib/motion';
import type { Project } from '../types';

interface ProjectModalProps {
  readonly project: Project | null;
  readonly onClose: () => void;
}

/**
 * Modal accesible con `AnimatePresence` y cierre mediante tecla `Escape` o backdrop.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [failedProjectId, setFailedProjectId] = useState<string | null>(null);
  const imgError = Boolean(project && failedProjectId === project.id);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel-gold relative w-full max-w-3xl overflow-hidden rounded-3xl shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha técnica"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F3EE]/20 bg-[#09090B]/80 text-[#F5F3EE] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              className="relative h-60 w-full sm:h-72"
              style={{ background: project.fallbackGradient }}
            >
              {!imgError && (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  onError={() => setFailedProjectId(project.id)}
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/30 to-transparent" />
            </div>

            <div className="p-6 sm:p-8">
              <span className="text-xs font-semibold tracking-[0.24em] text-[#D4AF37] uppercase">
                {project.category} • {project.year}
              </span>
              <h3
                id="modal-project-title"
                className="mt-2 font-display text-2xl font-bold text-[#F5F3EE] sm:text-3xl"
              >
                {project.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#F5F3EE]/75 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#D4AF37]" />
                  {project.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-[#D4AF37]" />
                  {project.areaSqm}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#D4AF37]" />
                  {project.durationMonths} meses de ejecución
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#F5F3EE]/80 sm:text-base">
                {project.summary}
              </p>

              <div className="mt-6 border-t border-[#F5F3EE]/10 pt-5">
                <h4 className="text-xs font-semibold tracking-[0.2em] text-[#F5F3EE]/60 uppercase">
                  Especificaciones Clave
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2 text-xs text-[#F5F3EE]/85 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
