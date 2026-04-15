# Kiro Landing Page

Landing page pública que presenta [Kiro](https://kiro.dev) como entorno de desarrollo potenciado por IA. Construida completamente en español, la página comunica la propuesta de valor de Kiro, sus funcionalidades principales y cómo empezar a usarlo.

## Descripción del proyecto

La landing page cubre las siguientes secciones:

- **Hero** — propuesta de valor principal con CTAs de descarga y documentación
- **Qué es Kiro** — descripción del IDE, modos Autopilot y Supervisado
- **Cómo usar Kiro** — guía de onboarding en 4 pasos secuenciales
- **Funcionalidades** — secciones dedicadas a Specs, Hooks, Steering, MCP y el Agente
- **Comparativa** — tabla Kiro vs Claude Code en 8+ dimensiones
- **Empezar** — CTA final con mensaje motivacional
- **Footer** — enlaces legales, redes sociales y copyright

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | [Astro 5](https://astro.build) |
| Estilos | [Tailwind CSS v4](https://tailwindcss.com) |
| Interactividad | Vanilla JS (mínimo) |
| Testing | [Vitest](https://vitest.dev) + [fast-check](https://fast-check.dev) |
| Despliegue | Sitio estático (Netlify / Vercel / S3) |

---

## Arquitectura

### Estructura de archivos

```
src/
├── components/          # Un componente Astro por sección
│   ├── NavBar.astro
│   ├── HeroSection.astro
│   ├── WhatIsKiro.astro
│   ├── HowToUse.astro
│   ├── FeatureSpecs.astro
│   ├── FeatureHooks.astro
│   ├── FeatureSteering.astro
│   ├── FeatureMCP.astro
│   ├── FeatureAgent.astro
│   ├── ComparisonTable.astro
│   ├── GetStarted.astro
│   └── Footer.astro
├── layouts/
│   └── BaseLayout.astro  # <html lang="es">, meta tags, fuentes, slots
├── pages/
│   └── index.astro       # Composición de todos los componentes
├── data/                 # Fuente de verdad del contenido
│   ├── navigation.ts     # Secciones de la NavBar
│   ├── onboarding.ts     # Pasos de "Cómo usar Kiro"
│   ├── comparison.ts     # Dimensiones de la tabla comparativa
│   └── getStarted.ts     # Contenido de la sección final
├── styles/
│   └── global.css        # Design tokens, reset, utilidades de accesibilidad
├── utils/
│   ├── dom-helpers.ts    # Extrae imágenes y elementos interactivos del HTML generado
│   └── responsive-helpers.ts  # Detecta desbordamiento horizontal por ancho de viewport
└── assets/
    ├── images/           # Screenshots e ilustraciones (WebP/AVIF)
    └── icons/            # SVGs inline
tests/
├── unit/                 # Pruebas de estructura HTML y contenido
└── properties/           # Pruebas basadas en propiedades con fast-check
```

### Flujo de composición

`index.astro` importa todos los componentes y los compone dentro de `BaseLayout`. El layout provee los slots `header`, `footer` y el slot por defecto para el contenido principal. Cada sección tiene un `id` que coincide con los `href` de la NavBar, definidos como constantes en `src/data/navigation.ts` para evitar inconsistencias.

```
index.astro
└── BaseLayout.astro
    ├── NavBar.astro          (slot "header")
    ├── HeroSection.astro
    ├── WhatIsKiro.astro
    ├── HowToUse.astro
    ├── #funcionalidades
    │   ├── FeatureSpecs.astro
    │   ├── FeatureHooks.astro
    │   ├── FeatureSteering.astro
    │   ├── FeatureMCP.astro
    │   └── FeatureAgent.astro
    ├── ComparisonTable.astro
    ├── GetStarted.astro
    └── Footer.astro          (slot "footer")
```

---

## Patrones de diseño

### Separación de datos y presentación

El contenido de la página (pasos de onboarding, dimensiones de la tabla comparativa, mensaje motivacional, secciones de navegación) vive en `src/data/` como funciones TypeScript puras. Los componentes Astro solo consumen esos datos y se encargan de la presentación. Esto permite validar el contenido de forma independiente al renderizado.

### Component-per-section

Cada sección de la página es un componente Astro independiente. Esto mantiene cada archivo pequeño y enfocado, facilita el testing unitario por sección y permite reordenar o reemplazar secciones en `index.astro` sin efectos secundarios.

### Progressive enhancement

La interactividad (menú hamburguesa, scroll suave, resaltado de enlace activo) se implementa primero con HTML/CSS puro y se mejora con JavaScript. El menú hamburguesa usa `<details>/<summary>` como fallback sin JS. El scroll suave se define con `scroll-behavior: smooth` en CSS y `scrollIntoView` como mejora progresiva.

### Design tokens

Los valores de color, tipografía, espaciado, bordes y sombras se definen como variables CSS en `src/styles/global.css`. Tailwind los consume a través de su sistema de configuración, garantizando consistencia visual en toda la página.

### Property-based testing

Las invariantes del contenido (longitudes máximas, número mínimo de dimensiones, presencia de atributos de accesibilidad) se validan con pruebas basadas en propiedades usando `fast-check`. Esto garantiza que las restricciones se cumplen para *todos* los elementos de una colección, no solo para los casos de ejemplo.

---

## Cómo usarlo en local

### Requisitos previos

- [Node.js](https://nodejs.org) v18 o superior
- npm v9 o superior (incluido con Node.js)

### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd kiro-landing-page

# Instalar dependencias
npm install
```

### Desarrollo

```bash
npm run dev
```

Abre [http://localhost:4321](http://localhost:4321) en el navegador. Astro recarga automáticamente al guardar cambios.

### Build de producción

```bash
npm run build
```

Genera el sitio estático en la carpeta `dist/`.

### Preview del build

```bash
npm run preview
```

Sirve el contenido de `dist/` localmente para verificar el build antes de desplegar.

### Tests

```bash
# Ejecutar todos los tests una vez
npm test

# Ejecutar tests en modo watch
npm run test:watch
```

Los tests incluyen:
- **Pruebas unitarias** (`tests/unit/`) — verifican estructura HTML, contenido de secciones, CTAs y navegación
- **Pruebas de propiedades** (`tests/properties/`) — validan invariantes como longitudes de texto, accesibilidad de imágenes y responsividad

### Cobertura de tests

```bash
npx vitest run --coverage
```

El reporte se genera en `coverage/` en formatos texto, JSON y HTML.

---

## Despliegue

El output de `npm run build` es un sitio completamente estático que puede desplegarse en cualquier CDN o servicio de hosting estático:

- **Netlify** — arrastra la carpeta `dist/` al dashboard o conecta el repositorio
- **Vercel** — `vercel --prod` desde la raíz del proyecto
- **AWS S3 + CloudFront** — sube el contenido de `dist/` al bucket configurado como sitio estático
