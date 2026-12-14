import { motion } from 'framer-motion';
import { SPRING_PHYSICS } from '../lib/motion';
import type { WorkTypeId } from '../types';

interface EstimatorBlueprintProps {
  readonly workType: WorkTypeId;
  readonly areaSqm: number;
}

/**
 * Plano arquitectónico SVG vivo que escala altura, pisos y geometría
 * en tiempo real conforme el usuario ajusta la tipología y los m².
 */
export function EstimatorBlueprint({
  workType,
  areaSqm,
}: EstimatorBlueprintProps) {
  const ratio = Math.min(1, Math.max(0.18, (areaSqm - 1000) / 24000));
  const towerHeight = Math.round(36 + ratio * 76);
  const floorCount = Math.max(3, Math.round(3 + ratio * 8));

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#09090B]/90 p-5">
      {/* Grilla CAD de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.3) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Haz de escaneo BIM horizontal */}
      <motion.div
        aria-hidden="true"
        animate={{ y: ['0%', '100%', '0%'] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent"
      />

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-[#D4AF37]/85 uppercase">
        <span>BIM LIVE VIEW • {workType}</span>
        <span>ESCALA 1:{Math.round(100 + ratio * 400)}</span>
      </div>

      <svg
        viewBox="0 0 320 130"
        className="relative z-10 mt-2 h-32 w-full overflow-visible"
        fill="none"
      >
        {/* Línea de suelo */}
        <line
          x1="16"
          y1="118"
          x2="304"
          y2="118"
          stroke="rgba(245,243,238,0.28)"
          strokeWidth="1"
        />

        {workType === 'corporativo' && (
          <g>
            {/* Torre principal animada */}
            <motion.rect
              x="118"
              width="84"
              animate={{ y: 118 - towerHeight, height: towerHeight }}
              transition={SPRING_PHYSICS}
              fill="rgba(212,175,55,0.08)"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
            {/* Ala lateral */}
            <motion.rect
              x="76"
              width="42"
              animate={{
                y: 118 - towerHeight * 0.62,
                height: towerHeight * 0.62,
              }}
              transition={SPRING_PHYSICS}
              fill="rgba(245,243,238,0.04)"
              stroke="rgba(245,243,238,0.45)"
              strokeWidth="1"
            />
            {/* Niveles de piso dinámicos */}
            {Array.from({ length: floorCount }).map((_, idx) => {
              const yPos = 118 - ((idx + 1) / (floorCount + 1)) * towerHeight;
              return (
                <motion.line
                  key={idx}
                  x1="124"
                  x2="196"
                  animate={{ y1: yPos, y2: yPos, opacity: 0.65 }}
                  transition={SPRING_PHYSICS}
                  stroke="#E5A93C"
                  strokeWidth="0.8"
                  strokeDasharray="4 3"
                />
              );
            })}
          </g>
        )}

        {workType === 'residencial' && (
          <g>
            {/* Voladizos escalonados de villa de lujo */}
            <motion.rect
              x="54"
              animate={{
                y: 118 - towerHeight * 0.42,
                width: 120 + ratio * 45,
                height: towerHeight * 0.42,
              }}
              transition={SPRING_PHYSICS}
              fill="rgba(212,175,55,0.09)"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
            <motion.rect
              x="98"
              animate={{
                y: 118 - towerHeight * 0.78,
                width: 110 + ratio * 55,
                height: towerHeight * 0.36,
              }}
              transition={SPRING_PHYSICS}
              fill="rgba(245,243,238,0.06)"
              stroke="#F5F3EE"
              strokeWidth="1.2"
            />
          </g>
        )}

        {workType === 'infraestructura' && (
          <g>
            {/* Puente atirantado / viaducto */}
            <motion.line
              x1="28"
              y1="96"
              x2="292"
              y2="96"
              stroke="#D4AF37"
              strokeWidth="2.5"
            />
            <motion.line
              x1="110"
              x2="110"
              y2="118"
              animate={{ y1: 118 - towerHeight }}
              transition={SPRING_PHYSICS}
              stroke="#F5F3EE"
              strokeWidth="2"
            />
            <motion.line
              x1="210"
              x2="210"
              y2="118"
              animate={{ y1: 118 - towerHeight }}
              transition={SPRING_PHYSICS}
              stroke="#F5F3EE"
              strokeWidth="2"
            />
            {[50, 80, 145, 175, 240, 270].map((targetX, i) => {
              const pylonX = i < 3 ? 110 : 210;
              return (
                <motion.line
                  key={targetX}
                  x1={pylonX}
                  x2={targetX}
                  y2="96"
                  animate={{ y1: 118 - towerHeight + 6 }}
                  transition={SPRING_PHYSICS}
                  stroke="rgba(212,175,55,0.65)"
                  strokeWidth="0.9"
                />
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}
