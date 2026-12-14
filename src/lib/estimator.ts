import { WORK_TYPE_OPTIONS } from '../data/process';
import type { EstimateResult, WorkTypeId } from '../types';

/**
 * Calcula de forma pura y determinística la estimación de tiempo,
 * equipo de ingeniería y alcance según el tipo de obra y superficie.
 */
export function calculateEstimate(
  workTypeId: WorkTypeId,
  areaSqm: number,
): EstimateResult {
  const option =
    WORK_TYPE_OPTIONS.find((item) => item.id === workTypeId) ??
    WORK_TYPE_OPTIONS[0];

  const normalizedArea = Math.max(500, areaSqm);
  const rawMonths =
    6 + (normalizedArea / 1000) * option.baseMonthsPer1000Sqm;
  const estimatedMonths = Math.min(48, Math.max(6, Math.round(rawMonths)));

  const engineeringTeamSize = Math.max(
    8,
    Math.round(6 + normalizedArea / 650),
  );

  const scopeTier =
    normalizedArea >= 12000
      ? 'Megaproyecto Llave en Mano + Certificación LEED'
      : normalizedArea >= 4500
        ? 'Ejecución Integral BIM 3D + Supervisión AAA'
        : 'Diseño Arquitectónico + Obra Gris y Acabados Premium';

  return {
    estimatedMonths,
    engineeringTeamSize,
    scopeTier,
    deliverables: option.keyDeliverables,
  };
}
