import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { ARCHITECTURAL_EASE } from '../lib/motion';

interface EstimatorSuccessProps {
  readonly areaSqm: number;
  readonly estimatedMonths: number;
  readonly onReset: () => void;
}

export function EstimatorSuccess({
  areaSqm,
  estimatedMonths,
  onReset,
}: EstimatorSuccessProps) {
  return (
    <motion.div
      key="estimator-success"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center py-12 text-center"
    >
      <svg viewBox="0 0 64 64" className="h-20 w-20" fill="none">
        <motion.circle
          cx="32"
          cy="32"
          r="28"
          stroke="#D4AF37"
          strokeWidth="2.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
        />
        <motion.path
          d="M20 33 L28 41 L44 24"
          stroke="#F5F3EE"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.35, ease: ARCHITECTURAL_EASE }}
        />
      </svg>

      <h3 className="mt-6 font-display text-2xl font-bold text-[#F5F3EE]">
        Simulación Registrada
      </h3>
      <p className="mt-2 max-w-md text-sm text-[#F5F3EE]/70">
        Preparamos la propuesta preliminar para{' '}
        <strong className="text-[#D4AF37]">
          {areaSqm.toLocaleString('es-ES')} m²
        </strong>{' '}
        con plazo estimado de{' '}
        <strong className="text-[#F5F3EE]">{estimatedMonths} meses</strong>.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/20 px-6 py-2.5 text-xs font-semibold tracking-wider text-[#F5F3EE] uppercase hover:border-[#D4AF37] hover:text-[#D4AF37]"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Nueva Simulación
      </button>
    </motion.div>
  );
}
