/** Categorías disponibles para el portafolio de Constructora AAA. */
export type ProjectCategory =
  | 'Todos'
  | 'Residencial de Lujo'
  | 'Corporativo'
  | 'Infraestructura';

/** Representa un proyecto arquitectónico en el portafolio. */
export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: Exclude<ProjectCategory, 'Todos'>;
  readonly location: string;
  readonly year: string;
  readonly areaSqm: string;
  readonly durationMonths: number;
  readonly imageUrl: string;
  readonly fallbackGradient: string;
  readonly summary: string;
  readonly specs: readonly string[];
  readonly featured?: boolean;
}

/** Métrica de impacto corporativo con soporte para contador animado. */
export interface MetricItem {
  readonly id: string;
  readonly prefix?: string;
  readonly target: number;
  readonly decimals?: number;
  readonly suffix: string;
  readonly label: string;
  readonly description: string;
}

/** Fase del proceso constructivo AAA. */
export interface ProcessPhase {
  readonly step: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly deliverables: readonly string[];
}

/** Tipo de obra seleccionable en el cotizador interactivo. */
export type WorkTypeId = 'residencial' | 'corporativo' | 'infraestructura';

export interface WorkTypeOption {
  readonly id: WorkTypeId;
  readonly label: string;
  readonly tag: string;
  readonly baseMonthsPer1000Sqm: number;
  readonly complexityLabel: string;
  readonly keyDeliverables: readonly string[];
}

/** Resultado calculado por el motor puro del cotizador. */
export interface EstimateResult {
  readonly estimatedMonths: number;
  readonly engineeringTeamSize: number;
  readonly scopeTier: string;
  readonly deliverables: readonly string[];
}
