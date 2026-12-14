import { useEffect, useState } from 'react';

interface UseAnimatedCounterOptions {
  readonly target: number;
  readonly isInView: boolean;
  readonly decimals?: number;
  readonly durationMs?: number;
}

function getPrefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Anima un valor numérico desde 0 hasta `target` mediante `requestAnimationFrame`
 * cuando el elemento entra en el viewport. Respeta `prefers-reduced-motion`.
 */
export function useAnimatedCounter({
  target,
  isInView,
  decimals = 0,
  durationMs = 1500,
}: UseAnimatedCounterOptions): string {
  const [displayValue, setDisplayValue] = useState<number>(0);
  const reducedMotion = getPrefersReducedMotion();

  useEffect(() => {
    if (!isInView || reducedMotion) return;

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, isInView, durationMs, reducedMotion]);

  const effectiveValue = isInView && reducedMotion ? target : displayValue;
  return effectiveValue.toFixed(decimals);
}
