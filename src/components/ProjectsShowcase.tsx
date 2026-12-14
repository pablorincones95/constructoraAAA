import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECT_CATEGORIES, PROJECTS_DATA } from '../data/projects';
import { ARCHITECTURAL_EASE, VIEWPORT_ONCE } from '../lib/motion';
import type { Project, ProjectCategory } from '../types';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === activeCategory);

  return (
    <section id="proyectos" className="bg-[#121216] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#D4AF37] uppercase">
              Portafolio Selecto
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F3EE] sm:text-5xl">
              Obras Emblemáticas
            </h2>
          </div>

          {/* Filtros animados con layoutId */}
          <div
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
            className="flex flex-wrap gap-2 rounded-2xl border border-[#F5F3EE]/10 bg-[#09090B]/70 p-1.5 backdrop-blur-md"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors sm:text-sm ${
                    isActive
                      ? 'text-[#09090B]'
                      : 'text-[#F5F3EE]/70 hover:text-[#F5F3EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5A93C] shadow-[0_0_20px_rgba(212,175,55,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Bento Grid con transiciones layout + AnimatePresence */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isWide={
                  activeCategory === 'Todos' &&
                  (index === 0 || index === 3 || index === 4)
                }
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
