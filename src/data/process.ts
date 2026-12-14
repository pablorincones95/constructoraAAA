import type { ProcessPhase, WorkTypeOption } from '../types';

export const MARQUEE_ITEMS: readonly string[] = [
  'INGENIERÍA AAA',
  'ARQUITECTURA DE ÉLITE',
  'TORRES CORPORATIVAS',
  'INFRAESTRUCTURA SOSTENIBLE',
] as const;

export const PROCESS_PHASES: readonly ProcessPhase[] = [
  {
    step: '01',
    title: 'Diseño & BIM 3D',
    subtitle: 'Planificación Digital de Precisión',
    description:
      'Modelamos cada milímetro estructural, mecánico y arquitectónico en entornos BIM antes de mover un metro cúbico de tierra, eliminando interferencias en obra.',
    deliverables: ['Gemelo Digital LOD 400', 'Simulación Solar y Térmica', 'Presupuesto Paramétrico'],
  },
  {
    step: '02',
    title: 'Ingeniería Estructural',
    subtitle: 'Cálculo Sísmico y Geotécnico',
    description:
      'Nuestros equipos estructurales diseñan cimentaciones profundas, núcleos rígidos y sistemas postensados optimizados para máxima seguridad y esbeltez.',
    deliverables: ['Análisis Dinámico No Lineal', 'Cimentaciones Especiales', 'Especificación LEED'],
  },
  {
    step: '03',
    title: 'Construcción AAA',
    subtitle: 'Ejecución de Alto Rendimiento',
    description:
      'Despliegue en campo con control de calidad diario, trazabilidad de materiales certificados y reportes semanales de avance en tiempo real.',
    deliverables: ['Control de Calidad ISO 9001', 'Supervisión Continua', 'Seguridad Cero Accidentes'],
  },
  {
    step: '04',
    title: 'Entrega Llave en Mano',
    subtitle: 'Puesta en Marcha y Garantía',
    description:
      'Pruebas integrales de sistemas inteligentes, commissioning certificado y entrega puntual con manual digital de operación y mantenimiento.',
    deliverables: ['Commissioning Integral', 'Planos As-Built Digitales', 'Garantía Estructural'],
  },
] as const;

export const WORK_TYPE_OPTIONS: readonly WorkTypeOption[] = [
  {
    id: 'residencial',
    label: 'Residencial de Lujo',
    tag: 'Villas & Torres Exclusivas',
    baseMonthsPer1000Sqm: 2.4,
    complexityLabel: 'Acabados de autor, domótica y paisaje integrado',
    keyDeliverables: [
      'Diseño arquitectónico de autor y renderizado 8K',
      'Instalaciones domóticas e iluminación escénica',
      'Acabados en piedra natural, acero y maderas nobles',
    ],
  },
  {
    id: 'corporativo',
    label: 'Torre Corporativa',
    tag: 'Oficinas & Usos Mixtos',
    baseMonthsPer1000Sqm: 1.6,
    complexityLabel: 'Fachadas acristaladas, certificación LEED y alta densidad',
    keyDeliverables: [
      'Ingeniería BIM multi-disciplinaria LOD 400',
      'Fachada de doble piel y climatización inteligente',
      'Gestión de certificación LEED Gold / Platinum',
    ],
  },
  {
    id: 'infraestructura',
    label: 'Infraestructura',
    tag: 'Obra Civil & Logística',
    baseMonthsPer1000Sqm: 1.3,
    complexityLabel: 'Grandes luces, alta resistencia y operación continua',
    keyDeliverables: [
      'Estudios geotécnicos y cimentación profunda',
      'Estructuras de acero/hormigón de gran envergadura',
      'Monitoreo estructural y entrega llave en mano',
    ],
  },
] as const;
