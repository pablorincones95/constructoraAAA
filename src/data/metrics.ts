import type { MetricItem } from '../types';

export const IMPACT_METRICS: readonly MetricItem[] = [
  {
    id: 'projects',
    prefix: '+',
    target: 120,
    suffix: '',
    label: 'Proyectos Ejecutados',
    description:
      'Torres corporativas, complejos residenciales e infraestructura crítica entregada.',
  },
  {
    id: 'area',
    prefix: '+',
    target: 1.8,
    decimals: 1,
    suffix: 'M m²',
    label: 'Superficie Construida',
    description:
      'Metros cuadrados desarrollados bajo estándares sísmicos y certificación LEED.',
  },
  {
    id: 'years',
    prefix: '',
    target: 25,
    suffix: ' Años',
    label: 'De Trayectoria AAA',
    description:
      'Un cuarto de siglo transformando el horizonte urbano con ingeniería de precisión.',
  },
  {
    id: 'ontime',
    prefix: '',
    target: 100,
    suffix: '%',
    label: 'Entregas a Tiempo',
    description:
      'Control riguroso de cronograma mediante metodología BIM 5D y trazabilidad total.',
  },
] as const;
