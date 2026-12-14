# Constructora AAA — Landing Page Arquitectónica

Landing page de alto impacto visual diseñada para **Constructora AAA**, desarrollada con arquitectura modular, TypeScript estricto, animaciones aceleradas por GPU a 60fps y despliegue automatizado en **GitHub Pages**.

---

## Stack Tecnológico

- **Core:** React 19 + TypeScript (modo estricto) + Vite
- **Estilos:** Tailwind CSS v4 + Tokens personalizados (`#09090B`, `#121216`, `#F5F3EE`, `#D4AF37`, `#E5A93C`)
- **Animaciones:** Framer Motion (`useScroll`, `useTransform`, `useSpring`, `AnimatePresence`, `layoutId`, `MotionConfig`)
- **Iconografía:** Lucide React
- **Tipografía:** Syne (títulos) + Plus Jakarta Sans (cuerpo)

---

## Arquitectura del Proyecto

```text
src/
├── types/       # Contratos de dominio e interfaces estrictas
├── lib/         # Constantes de motion y lógica pura del cotizador
├── hooks/       # Hooks reutilizables (useAnimatedCounter, useMagnetic)
├── data/        # Datos tipados desacoplados de la UI
└── components/  # Secciones modulares (< 180 líneas por archivo)
```

---

## Técnicas de Animación Implementadas

1. **Preloader Arquitectónico (`ArchitecturalLoader.tsx`):** Trazado SVG (`pathLength`) y apertura de cortinas en 1.2s con curva `cubic-bezier(0.22, 1, 0.36, 1)`.
2. **Progreso de Scroll (`Navbar.tsx`):** Barra superior vinculada a `useScroll` suavizada con física `useSpring`.
3. **Hero Parallax & CTA Magnético (`HeroSection.tsx`):** Escalado y desplazamiento por scroll (`useTransform`), revelado tipográfico escalonado y botón magnético con `useMagnetic`.
4. **Cinta Infinita (`CapabilitiesMarquee.tsx`):** Desplazamiento GPU `translate3d` con pausa suave en `:hover`.
5. **Spotlight & Contadores (`ImpactMetrics.tsx`):** Gradiente radial dinámico por cursor y contadores `requestAnimationFrame` activados en viewport (`whileInView`).
6. **Portafolio Bento Grid (`ProjectsShowcase.tsx` & `ProjectModal.tsx`):** Filtros con transición compartida `layoutId` y modal accesible con `AnimatePresence` (cierre por tecla `Escape`).
7. **Línea Constructiva (`ProcessTimeline.tsx`):** Trazado vertical progresivo en scroll y entrada con física `spring`.
8. **Cotizador Interactivo (`ProjectEstimator.tsx`):** Cálculo en vivo desacoplado en `src/lib/estimator.ts` y confirmación con check SVG animado.
9. **Accesibilidad (`MotionConfig`):** Respeta `prefers-reduced-motion` del sistema operativo.

---

## Comandos Locales

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Validación de tipos TypeScript
npx tsc --noEmit

# Compilar para producción (carpeta dist/)
npm run build

# Previsualizar build de producción
npm run preview
```

---

## Despliegue en GitHub Pages

El repositorio incluye:
- `base: './'` en `vite.config.ts` para resolver assets en cualquier subruta.
- `.github/workflows/deploy.yml` para compilar y publicar automáticamente `dist/` al hacer `push` a la rama `main`.
