import type { Project, ProjectCategory } from '../types';

export const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85';

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'Todos',
  'Residencial de Lujo',
  'Corporativo',
  'Infraestructura',
] as const;

export const PROJECTS_DATA: readonly Project[] = [
  {
    id: 'torre-obsidian',
    title: 'Torre Obsidian Financial Center',
    category: 'Corporativo',
    location: 'Distrito Financiero Norte',
    year: '2025',
    areaSqm: '48,500 m²',
    durationMonths: 28,
    imageUrl:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient: 'linear-gradient(135deg, #18181F 0%, #09090B 100%)',
    summary:
      'Rascacielos corporativo de 42 niveles con fachada de doble piel acristalada, helipuerto certificado y sistema de eficiencia energética inteligente.',
    specs: [
      'Certificación LEED Platinum',
      'Estructura mixta acero-hormigón postensado',
      'Fachada ventilada de baja emisividad térmica',
    ],
    featured: true,
  },
  {
    id: 'residencias-aurelia',
    title: 'Residencias Aurelia Sky Villas',
    category: 'Residencial de Lujo',
    location: 'Paseo de las Lomas',
    year: '2025',
    areaSqm: '22,000 m²',
    durationMonths: 22,
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient: 'linear-gradient(135deg, #1D1A14 0%, #09090B 100%)',
    summary:
      'Conjunto residencial de ultra-lujo con voladizos panorámicos, terrazas ajardinadas privadas y acabados en mármol travertino y bronce.',
    specs: [
      '24 Sky Villas con elevador privado',
      'Aislamiento acústico de grado estudio',
      'Piscina infinita climatizada en nivel 18',
    ],
    featured: true,
  },
  {
    id: 'puente-centenario',
    title: 'Viaducto & Puente Atirantado Sur',
    category: 'Infraestructura',
    location: 'Corredor Metropolitano',
    year: '2024',
    areaSqm: '64,000 m²',
    durationMonths: 34,
    imageUrl:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient: 'linear-gradient(135deg, #12171D 0%, #09090B 100%)',
    summary:
      'Obra vial de alta capacidad diseñada para flujo continuo, con pilones arquitectónicos de hormigón blanco y amortiguadores sísmicos de última generación.',
    specs: [
      'Luz central de 320 metros sin apoyos',
      'Sensores IoT de monitoreo estructural 24/7',
      'Iluminación LED arquitectónica de bajo consumo',
    ],
  },
  {
    id: 'campus-horizon',
    title: 'Campus Tecnológico Horizon',
    category: 'Corporativo',
    location: 'Parque de Innovación',
    year: '2024',
    areaSqm: '31,200 m²',
    durationMonths: 20,
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient: 'linear-gradient(135deg, #16161C 0%, #09090B 100%)',
    summary:
      'Sede corporativa modular enfocada en colaboración, atrio central bioclimático y cubiertas solares integradas.',
    specs: [
      'Generación solar del 45% de demanda eléctrica',
      'Atrio libre de columnas de 28 metros',
      'Modelado completo en BIM LOD 400',
    ],
  },
  {
    id: 'villa-monolith',
    title: 'Villa Monolith Cantilever',
    category: 'Residencial de Lujo',
    location: 'Acantilado del Sol',
    year: '2024',
    areaSqm: '4,800 m²',
    durationMonths: 16,
    imageUrl:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient: 'linear-gradient(135deg, #1B1815 0%, #09090B 100%)',
    summary:
      'Residencia escultórica en hormigón visto arquitectónico y cristal estructural suspendida sobre topografía costera.',
    specs: [
      'Voladizo estructural de 11 metros',
      'Domótica integral KNX y climatización geotérmica',
      'Hormigón pigmentado de alta durabilidad marina',
    ],
  },
  {
    id: 'terminal-aerea',
    title: 'Terminal Ejecutiva AeroHub',
    category: 'Infraestructura',
    location: 'Zona Aeroportuaria Internacional',
    year: '2023',
    areaSqm: '29,500 m²',
    durationMonths: 24,
    imageUrl:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient: 'linear-gradient(135deg, #14181F 0%, #09090B 100%)',
    summary:
      'Terminal de aviación privada con cubierta espacial paramétrica en acero y salas VIP de alto estándar acústico.',
    specs: [
      'Cubierta espacial de acero de gran luz',
      'Certificación internacional de seguridad aeroportuaria',
      'Operación ininterrumpida durante la ampliación',
    ],
  },
] as const;
