import { useCallback, useRef, useState } from 'react';
import type { MouseEvent } from 'react';

interface MagneticPosition {
  readonly x: number;
  readonly y: number;
}

/**
 * Provee desplazamiento magnético suave en GPU (`transform`) hacia el cursor
 * para botones y elementos interactivos premium.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.28) {
  const ref = useRef<T | null>(null);
  const [position, setPosition] = useState<MagneticPosition>({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (event: MouseEvent<T>) => {
      const element = ref.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);

      setPosition({
        x: offsetX * strength,
        y: offsetY * strength,
      });
    },
    [strength],
  );

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
  }, []);

  return {
    ref,
    position,
    handleMouseMove,
    handleMouseLeave,
  };
}
