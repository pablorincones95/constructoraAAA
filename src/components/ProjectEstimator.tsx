import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Clock, Users } from 'lucide-react';
import { WORK_TYPE_OPTIONS } from '../data/process';
import { useMagnetic } from '../hooks/useMagnetic';
import { calculateEstimate } from '../lib/estimator';
import { ARCHITECTURAL_EASE, SPRING_PHYSICS, VIEWPORT_ONCE } from '../lib/motion';
import type { WorkTypeId } from '../types';
import { EstimatorBlueprint } from './EstimatorBlueprint';
import { EstimatorSuccess } from './EstimatorSuccess';

export function ProjectEstimator() {
  const [workType, setWorkType] = useState<WorkTypeId>('corporativo');
  const [areaSqm, setAreaSqm] = useState<number>(6500);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const magneticSubmit = useMagnetic<HTMLButtonElement>(0.18);
  const estimate = calculateEstimate(workType, areaSqm);
  const sliderPercent = ((areaSqm - 1000) / (25000 - 1000)) * 100;

  return (
    <section id="cotizador" className="relative overflow-hidden bg-[#121216] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
          className="glass-panel-gold relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12"
        >
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold tracking-[0.26em] text-[#D4AF37] uppercase">
                Simulador de Alcance
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F3EE] sm:text-4xl">
                Cotizador Interactivo AAA
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#F5F3EE]/65">
              Ajusta la tipología y superficie para visualizar el plano BIM y
              estimar plazo y equipo técnico en tiempo real.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="estimator-form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="space-y-7 lg:col-span-7">
                  <div>
                    <label className="text-xs font-semibold tracking-[0.2em] text-[#F5F3EE]/70 uppercase">
                      1. Tipología de Obra
                    </label>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {WORK_TYPE_OPTIONS.map((option) => {
                        const isSelected = option.id === workType;
                        return (
                          <motion.button
                            key={option.id}
                            type="button"
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setWorkType(option.id)}
                            className={`relative rounded-2xl border p-4 text-left transition-colors ${
                              isSelected
                                ? 'border-[#D4AF37] text-[#09090B]'
                                : 'border-[#F5F3EE]/10 bg-[#09090B]/60 text-[#F5F3EE] hover:border-[#D4AF37]/45'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="selectedWorkType"
                                transition={SPRING_PHYSICS}
                                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#E5A93C] shadow-[0_0_24px_rgba(212,175,55,0.3)]"
                              />
                            )}
                            <span className="relative z-10 block font-display text-sm font-bold">
                              {option.label}
                            </span>
                            <span
                              className={`relative z-10 mt-1 block text-xs ${
                                isSelected ? 'text-[#09090B]/80' : 'text-[#F5F3EE]/55'
                              }`}
                            >
                              {option.tag}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <label
                        htmlFor="area-slider"
                        className="text-xs font-semibold tracking-[0.2em] text-[#F5F3EE]/70 uppercase"
                      >
                        2. Superficie Proyectada
                      </label>
                      <motion.span
                        key={areaSqm}
                        initial={{ scale: 1.12, color: '#F5F3EE' }}
                        animate={{ scale: 1, color: '#D4AF37' }}
                        transition={{ duration: 0.2 }}
                        className="font-display text-2xl font-bold"
                      >
                        {areaSqm.toLocaleString('es-ES')} m²
                      </motion.span>
                    </div>
                    <div className="relative mt-4">
                      <input
                        id="area-slider"
                        type="range"
                        min={1000}
                        max={25000}
                        step={500}
                        value={areaSqm}
                        onChange={(event) => setAreaSqm(Number(event.target.value))}
                        className="gold-slider relative z-10 w-full"
                      />
                      <motion.div
                        animate={{ width: `${sliderPercent}%` }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="pointer-events-none absolute top-[11px] left-0 h-[6px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5A93C]"
                      />
                    </div>
                    <div className="mt-2 flex justify-between text-xs text-[#F5F3EE]/45">
                      <span>1,000 m²</span>
                      <span>12,500 m²</span>
                      <span>25,000 m²</span>
                    </div>
                  </div>

                  {/* Plano BIM animado en vivo */}
                  <EstimatorBlueprint workType={workType} areaSqm={areaSqm} />
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#F5F3EE]/10 bg-[#09090B]/80 p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                      Estimación en Vivo
                    </span>
                    <motion.p
                      key={estimate.scopeTier}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 font-display text-lg font-bold text-[#F5F3EE]"
                    >
                      {estimate.scopeTier}
                    </motion.p>

                    <div className="mt-6 grid grid-cols-2 gap-4">
                      <div className="overflow-hidden rounded-xl border border-[#F5F3EE]/10 bg-[#121216] p-4">
                        <Clock className="h-4 w-4 text-[#D4AF37]" />
                        <AnimatePresence mode="popLayout">
                          <motion.div
                            key={estimate.estimatedMonths}
                            initial={{ y: 14, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -14, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="mt-2 font-display text-2xl font-bold text-[#F5F3EE]"
                          >
                            {estimate.estimatedMonths} meses
                          </motion.div>
                        </AnimatePresence>
                        <div className="text-xs text-[#F5F3EE]/55">Plazo estimado</div>
                      </div>

                      <div className="overflow-hidden rounded-xl border border-[#F5F3EE]/10 bg-[#121216] p-4">
                        <Users className="h-4 w-4 text-[#D4AF37]" />
                        <AnimatePresence mode="popLayout">
                          <motion.div
                            key={estimate.engineeringTeamSize}
                            initial={{ y: 14, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -14, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="mt-2 font-display text-2xl font-bold text-[#F5F3EE]"
                          >
                            {estimate.engineeringTeamSize} esp.
                          </motion.div>
                        </AnimatePresence>
                        <div className="text-xs text-[#F5F3EE]/55">Célula técnica</div>
                      </div>
                    </div>

                    <motion.ul
                      key={workType}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-6 space-y-2.5 text-xs text-[#F5F3EE]/75"
                    >
                      {estimate.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Building2 className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  </div>

                  <motion.button
                    ref={magneticSubmit.ref}
                    type="button"
                    onMouseMove={magneticSubmit.handleMouseMove}
                    onMouseLeave={magneticSubmit.handleMouseLeave}
                    animate={{ x: magneticSubmit.position.x, y: magneticSubmit.position.y }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSubmitted(true)}
                    className="group relative mt-8 w-full overflow-hidden rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5A93C] py-3.5 text-sm font-bold tracking-wider text-[#09090B] uppercase shadow-[0_0_24px_rgba(212,175,55,0.3)]"
                  >
                    <span className="relative z-10">Solicitar Dossier Técnico</span>
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <EstimatorSuccess
                areaSqm={areaSqm}
                estimatedMonths={estimate.estimatedMonths}
                onReset={() => setSubmitted(false)}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
