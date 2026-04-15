# Documento de Diseño — Landing Page de Kiro

## Resumen de Investigación

Antes de definir la arquitectura, se investigaron las siguientes áreas:

- **Framework**: Astro 5 es la opción óptima para landing pages de contenido estático. Entrega páginas con JavaScript casi nulo por defecto, lo que resulta en métricas Core Web Vitals 40–70% mejores que Next.js sin configuración adicional. Esto es crítico para alcanzar el score de Lighthouse ≥ 90 exigido en el Requisito 12.
- **Estilos**: Tailwind CSS v4 ofrece utilidades de accesibilidad integradas (focus-visible, sr-only, reduced-motion) y soporte WCAG 2.2, lo que facilita cumplir el Requisito 12.
- **Rendimiento**: Para Lighthouse ≥ 90 en desktop se requiere: LCP < 2.5 s, peso total de página < 500 KB, imágenes en formato WebP/AVIF con lazy loading, y fuentes con `font-display: swap`.
- **Accesibilidad**: Se deben usar elementos semánticos HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), atributos `alt` en todas las imágenes, y navegación completa por teclado con indicadores de foco visibles.

---

## Visión General

La landing page de Kiro es una página web pública, estática y completamente en español que presenta Kiro como entorno de desarrollo potenciado por IA. Su objetivo principal es que un desarrollador que llega por primera vez comprenda el valor de Kiro y se sienta motivado a descargarlo o probarlo.

La página cubre: propuesta de valor (Hero), explicación del producto, guía de inicio, secciones de funcionalidades (Specs, Hooks, Steering, MCP, Agente), comparativa con Claude Code, y llamada a la acción final.

---

## Arquitectura

### Stack Tecnológico

| Capa | Tecnología | Justificación |
|---|---|---|
| Framework | Astro 5 | Genera HTML estático con JS mínimo; ideal para contenido y Lighthouse ≥ 90 |
| Estilos | Tailwind CSS v4 | Utilidades de accesibilidad WCAG 2.2, diseño responsivo, bundle pequeño |
| Interactividad | Vanilla JS (mínimo) | Menú hamburguesa, scroll suave, resaltado de nav activo — sin framework JS pesado |
| Imágenes | WebP/AVIF + `<picture>` | Formatos modernos con fallback para máximo rendimiento |
| Fuentes | Variable fonts + `font-display: swap` | Evita FOUT y reduce CLS |
| Despliegue | Sitio estático (Netlify / Vercel / S3) | Sin servidor, CDN global, TTFB mínimo |

### Estructura de Archivos

```
src/
├── components/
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
│   └── BaseLayout.astro        # <html lang="es">, meta tags, fuentes
├── pages/
│   └── index.astro             # Composición de todas las secciones
├── styles/
│   └── global.css              # Variables CSS, reset, utilidades globales
└── assets/
    ├── images/                 # Screenshots, ilustraciones (WebP/AVIF)
    └── icons/                  # SVG inline para accesibilidad
```

### Flujo de Renderizado

```mermaid
graph TD
    A[index.astro] --> B[BaseLayout.astro]
    B --> C[NavBar.astro]
    B --> D[main]
    D --> E[HeroSection]
    D --> F[WhatIsKiro]
    D --> G[HowToUse]
    D --> H[FeatureSpecs]
    D --> I[FeatureHooks]
    D --> J[FeatureSteering]
    D --> K[FeatureMCP]
    D --> L[FeatureAgent]
    D --> M[ComparisonTable]
    D --> N[GetStarted]
    B --> O[Footer]
```

---

## Componentes e Interfaces

### BaseLayout

Envuelve toda la página. Responsabilidades:
- Establece `<html lang="es">` (Requisito 13.2)
- Incluye meta tags SEO y Open Graph
- Carga fuentes con `font-display: swap`
- Incluye el script mínimo de JS para interactividad

### NavBar

Barra de navegación fija (`position: sticky; top: 0`).

**Props:** ninguna (contenido estático)

**Comportamiento:**
- En desktop (≥ 768 px): muestra todos los enlaces horizontalmente
- En mobile (< 768 px): colapsa en menú hamburguesa con `aria-expanded` y `aria-controls`
- Resalta el enlace activo mediante `IntersectionObserver` sobre cada `<section>`
- Scroll suave via `scroll-behavior: smooth` en CSS + `scrollIntoView` como fallback

**Secciones enlazadas:** `#que-es-kiro`, `#como-usar`, `#funcionalidades`, `#comparativa`, `#empezar`

### HeroSection

Primera sección visible sin scroll.

**Contenido:**
- Titular (≤ 10 palabras): "El entorno de desarrollo potenciado por IA"
- Subtítulo (≤ 30 palabras): descripción del beneficio central
- CTA primario: "Descargar Kiro" → enlace de descarga
- CTA secundario: "Ver documentación" → enlace a docs
- Elemento visual: screenshot animado o ilustración del IDE de Kiro

### WhatIsKiro

Sección `id="que-es-kiro"`.

**Contenido:**
- Descripción de Kiro como IDE basado en VS Code con agente IA integrado
- Explicación de workflows estructurados (Specs, Hooks, Steering)
- Descripción de Autopilot_Mode y Supervised_Mode
- Screenshot o video corto del interfaz de Kiro

### HowToUse

Sección `id="como-usar"` con pasos secuenciales.

**Estructura de cada paso:**
```typescript
interface Step {
  number: number;       // 1, 2, 3, 4
  title: string;        // Título del paso
  description: string;  // ≤ 40 palabras
  visual: string;       // Ruta a imagen o snippet de código
  visualAlt: string;    // Texto alternativo descriptivo
}
```

**Pasos mínimos:**
1. Instalar Kiro
2. Abrir un proyecto
3. Crear un Spec
4. Ejecutar el agente

**CTA:** "Leer la documentación completa" → enlace a docs oficiales

### FeatureSection (patrón compartido)

Cada sección de funcionalidad (Specs, Hooks, Steering, MCP, Agente) sigue el mismo patrón:

```typescript
interface FeatureSectionProps {
  id: string;           // Anchor ID
  title: string;        // Nombre de la funcionalidad
  description: string;  // Párrafo introductorio
  points: string[];     // Lista de puntos clave
  visual: {
    type: 'image' | 'code' | 'diagram';
    content: string;    // Ruta o código
    alt?: string;       // Para imágenes
    language?: string;  // Para bloques de código
  };
  cta?: {
    label: string;
    href: string;
  };
}
```

**Secciones específicas:**

- **FeatureSpecs** (`id="specs"`): Explica las tres fases (Requisitos, Diseño, Tareas), incluye diagrama o screenshot de un Spec real.
- **FeatureHooks** (`id="hooks"`): Lista los 4+ tipos de eventos, muestra ejemplo de configuración YAML/JSON de un Hook, explica `askAgent` vs `runCommand`.
- **FeatureSteering** (`id="steering"`): Describe los 3 modos de inclusión, muestra snippet de archivo Steering en Markdown.
- **FeatureMCP** (`id="mcp"`): Lista 3+ integraciones de ejemplo (bases de datos, APIs, servicios cloud), muestra fragmento de configuración, enlaza al registro MCP.
- **FeatureAgent** (`id="agente"`): Describe capacidades del agente, ilustración comparativa Autopilot vs Supervised (toggle visual o tabla lado a lado).

### ComparisonTable

Sección `id="comparativa"`.

**Estructura de datos:**

```typescript
interface ComparisonDimension {
  id: string;
  name: string;           // Nombre de la dimensión
  kiro: string;           // Valor/descripción para Kiro
  claudeCode: string;     // Valor/descripción para Claude Code
  kiroAdvantage: boolean; // Si Kiro tiene ventaja (para resaltado visual)
  note: string;           // Nota explicativa ≤ 20 palabras
}
```

**Dimensiones (mínimo 8):**

| # | Dimensión | Kiro | Claude Code |
|---|---|---|---|
| 1 | Integración con IDE | IDE completo basado en VS Code | Herramienta de línea de comandos |
| 2 | Workflow de Specs | Sí — Requisitos, Diseño, Tareas | No |
| 3 | Hooks | Sí — eventos IDE automatizados | No |
| 4 | Archivos de Steering | Sí — instrucciones persistentes | No |
| 5 | Soporte MCP | Sí — protocolo estándar abierto | Sí |
| 6 | Modos Autopilot/Supervisado | Sí — ambos modos disponibles | Parcial |
| 7 | Capacidades del Agente | Leer, escribir, ejecutar, buscar | Leer, escribir, ejecutar |
| 8 | Modelo de precios | Freemium / suscripción | Por uso (tokens) |

**Presentación visual:**
- Celdas de ventaja de Kiro resaltadas con color de acento y ícono de check (✓)
- Disclaimer debajo de la tabla con fecha de publicación

### GetStarted

Sección `id="empezar"` — última sección de contenido antes del footer.

**Contenido:**
- Mensaje motivacional (≤ 20 palabras)
- CTA primario: "Descargar Kiro" → enlace de descarga
- CTA secundario: "Explorar la documentación" → enlace a docs

### Footer

Contiene: logo, enlaces legales, redes sociales, copyright.

---

## Modelos de Datos

### Configuración de Sección de Navegación

```typescript
interface NavSection {
  id: string;       // Anchor ID de la sección
  label: string;    // Texto del enlace en español
}

const NAV_SECTIONS: NavSection[] = [
  { id: 'que-es-kiro',    label: 'Qué es Kiro' },
  { id: 'como-usar',      label: 'Cómo usar' },
  { id: 'funcionalidades', label: 'Funcionalidades' },
  { id: 'comparativa',    label: 'Comparativa' },
  { id: 'empezar',        label: 'Empezar' },
];
```

### Modelo de Paso de Onboarding

```typescript
interface OnboardingStep {
  number: number;
  title: string;
  description: string;  // Máximo 40 palabras
  visual: {
    src: string;
    alt: string;
    type: 'image' | 'code-snippet';
    code?: string;
    language?: string;
  };
}
```

### Modelo de Dimensión de Comparativa

```typescript
interface ComparisonDimension {
  id: string;
  name: string;
  kiro: string;
  claudeCode: string;
  kiroAdvantage: boolean;
  note: string;  // Máximo 20 palabras
}
```

### Modelo de Funcionalidad

```typescript
interface Feature {
  id: string;
  title: string;
  tagline: string;
  description: string;
  keyPoints: string[];
  visual: FeatureVisual;
  cta?: CTA;
}

interface FeatureVisual {
  type: 'screenshot' | 'code' | 'diagram' | 'comparison';
  src?: string;
  alt?: string;
  code?: string;
  language?: string;
}

interface CTA {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
}
```

---

## Propiedades de Corrección

*Una propiedad es una característica o comportamiento que debe mantenerse verdadero en todas las ejecuciones válidas de un sistema — esencialmente, una declaración formal sobre lo que el sistema debe hacer. Las propiedades sirven como puente entre las especificaciones legibles por humanos y las garantías de corrección verificables por máquinas.*

### Propiedad 1: Restricción de longitud en descripciones de pasos

*Para cualquier* paso en la sección "Cómo usar Kiro", el texto de su descripción debe contener 40 palabras o menos.

**Valida: Requisito 4.3**

---

### Propiedad 2: Restricción de longitud en notas de la tabla comparativa

*Para cualquier* dimensión en la tabla comparativa, el texto de su nota explicativa debe contener 20 palabras o menos.

**Valida: Requisito 10.4**

---

### Propiedad 3: Restricción de longitud del mensaje motivacional

*Para cualquier* renderizado de la sección "Empezar", el texto del mensaje motivacional debe contener 20 palabras o menos.

**Valida: Requisito 11.4**

---

### Propiedad 4: Texto alternativo en imágenes

*Para cualquier* elemento `<img>` o ícono en la página renderizada, debe tener un atributo `alt` con texto no vacío y descriptivo.

**Valida: Requisito 12.3**

---

### Propiedad 5: Accesibilidad por teclado de elementos interactivos

*Para cualquier* elemento interactivo (botón, enlace, input) en la página, debe ser alcanzable mediante navegación por teclado (tabIndex ≥ 0, no oculto con `display:none` ni `visibility:hidden`, con indicador de foco visible).

**Valida: Requisito 12.5**

---

### Propiedad 6: Responsividad en rango de anchos

*Para cualquier* ancho de pantalla en el rango [320 px, 2560 px], la página debe renderizarse sin desbordamiento horizontal y todas las secciones principales deben ser visibles y legibles.

**Valida: Requisito 12.6**

---

### Propiedad 7: Tabla comparativa con dimensiones suficientes

*Para cualquier* renderizado de la tabla comparativa, el número de filas de dimensiones debe ser mayor o igual a 8.

**Valida: Requisito 10.1**

---

## Manejo de Errores

### Imágenes no disponibles

- Todas las imágenes usan el elemento `<picture>` con fuentes WebP/AVIF y fallback PNG/JPG.
- Si una imagen falla al cargar, el atributo `alt` garantiza que el contenido siga siendo comprensible.
- Las imágenes críticas (Hero) se precargan con `<link rel="preload">`.

### JavaScript deshabilitado

- La página es completamente funcional sin JavaScript (Astro genera HTML estático).
- El menú hamburguesa usa `<details>/<summary>` como fallback sin JS.
- El scroll suave se implementa primero con CSS (`scroll-behavior: smooth`) y JS solo como mejora progresiva.

### Anclas de navegación inválidas

- Todos los `id` de sección se definen como constantes en un archivo de configuración central para evitar inconsistencias entre los enlaces de la NavBar y los `id` de las secciones.

### Contenido demasiado largo

- Las restricciones de longitud (40 palabras en pasos, 20 palabras en notas y mensaje motivacional) se validan en tiempo de build mediante las propiedades de corrección, no en tiempo de ejecución.

---

## Estrategia de Pruebas

### Enfoque Dual

La estrategia combina pruebas de ejemplo (para comportamientos específicos y estructurales) con pruebas basadas en propiedades (para invariantes que deben mantenerse en todos los elementos de un tipo).

### Pruebas de Ejemplo (Unit/Integration)

Se usan para verificar comportamientos específicos y estructurales:

- **Estructura HTML**: Verificar que `<html lang="es">`, `<header>`, `<nav>`, `<main>`, `<footer>` existen.
- **Contenido de secciones**: Verificar que cada sección requerida existe con su `id` correcto.
- **CTAs**: Verificar que los botones de CTA tienen `href` válidos.
- **NavBar**: Verificar que contiene los 5 enlaces requeridos.
- **Responsividad del menú**: Verificar que el menú hamburguesa aparece en < 768 px.
- **Tabla comparativa**: Verificar que las 8 dimensiones requeridas están presentes por nombre.
- **Términos técnicos**: Verificar que Spec, Hook, Steering, MCP aparecen con explicación en español en su primer uso.
- **Disclaimer**: Verificar que existe el disclaimer debajo de la tabla comparativa.

Herramienta recomendada: **Playwright** (pruebas de componentes y E2E) o **Vitest** + **@testing-library/dom** para pruebas de unidad de componentes Astro.

### Pruebas Basadas en Propiedades (Property-Based Testing)

Se aplica PBT a las propiedades identificadas porque involucran invariantes que deben mantenerse para *todos* los elementos de una colección (todos los pasos, todas las imágenes, todos los elementos interactivos, todos los anchos de pantalla).

**Biblioteca recomendada:** [fast-check](https://fast-check.dev/) (TypeScript/JavaScript)

**Configuración:** Mínimo 100 iteraciones por prueba de propiedad.

**Etiqueta de referencia:** `// Feature: kiro-landing-page, Property {N}: {texto de la propiedad}`

#### Propiedad 1 — Longitud de descripciones de pasos

```typescript
// Feature: kiro-landing-page, Property 1: step descriptions ≤ 40 words
import fc from 'fast-check';
import { getOnboardingSteps } from '../src/data/onboarding';

test('todas las descripciones de pasos tienen ≤ 40 palabras', () => {
  const steps = getOnboardingSteps();
  fc.assert(
    fc.property(fc.constantFrom(...steps), (step) => {
      const wordCount = step.description.trim().split(/\s+/).length;
      return wordCount <= 40;
    }),
    { numRuns: 100 }
  );
});
```

#### Propiedad 2 — Longitud de notas de la tabla comparativa

```typescript
// Feature: kiro-landing-page, Property 2: comparison notes ≤ 20 words
import fc from 'fast-check';
import { getComparisonDimensions } from '../src/data/comparison';

test('todas las notas de dimensiones tienen ≤ 20 palabras', () => {
  const dimensions = getComparisonDimensions();
  fc.assert(
    fc.property(fc.constantFrom(...dimensions), (dim) => {
      const wordCount = dim.note.trim().split(/\s+/).length;
      return wordCount <= 20;
    }),
    { numRuns: 100 }
  );
});
```

#### Propiedad 3 — Longitud del mensaje motivacional

```typescript
// Feature: kiro-landing-page, Property 3: motivational message ≤ 20 words
import { getGetStartedContent } from '../src/data/getStarted';

test('el mensaje motivacional tiene ≤ 20 palabras', () => {
  const content = getGetStartedContent();
  const wordCount = content.motivationalMessage.trim().split(/\s+/).length;
  expect(wordCount).toBeLessThanOrEqual(20);
});
```

#### Propiedad 4 — Texto alternativo en imágenes

```typescript
// Feature: kiro-landing-page, Property 4: all images have non-empty alt text
import fc from 'fast-check';
import { getAllImages } from '../src/utils/dom-helpers';

test('todas las imágenes tienen atributo alt no vacío', async () => {
  const images = await getAllImages(); // Extrae todos los <img> del HTML generado
  fc.assert(
    fc.property(fc.constantFrom(...images), (img) => {
      return img.alt !== undefined && img.alt.trim().length > 0;
    }),
    { numRuns: 100 }
  );
});
```

#### Propiedad 5 — Accesibilidad por teclado

```typescript
// Feature: kiro-landing-page, Property 5: all interactive elements are keyboard-accessible
import fc from 'fast-check';
import { getAllInteractiveElements } from '../src/utils/dom-helpers';

test('todos los elementos interactivos son accesibles por teclado', async () => {
  const elements = await getAllInteractiveElements();
  fc.assert(
    fc.property(fc.constantFrom(...elements), (el) => {
      return el.tabIndex >= 0 &&
             el.style.display !== 'none' &&
             el.style.visibility !== 'hidden';
    }),
    { numRuns: 100 }
  );
});
```

#### Propiedad 6 — Responsividad en rango de anchos

```typescript
// Feature: kiro-landing-page, Property 6: no horizontal overflow at any width [320, 2560]
import fc from 'fast-check';
import { checkHorizontalOverflow } from '../src/utils/responsive-helpers';

test('no hay desbordamiento horizontal en ningún ancho entre 320 y 2560 px', async () => {
  await fc.assert(
    fc.asyncProperty(fc.integer({ min: 320, max: 2560 }), async (width) => {
      const hasOverflow = await checkHorizontalOverflow(width);
      return !hasOverflow;
    }),
    { numRuns: 100 }
  );
});
```

#### Propiedad 7 — Dimensiones suficientes en tabla comparativa

```typescript
// Feature: kiro-landing-page, Property 7: comparison table has ≥ 8 dimensions
import { getComparisonDimensions } from '../src/data/comparison';

test('la tabla comparativa tiene al menos 8 dimensiones', () => {
  const dimensions = getComparisonDimensions();
  expect(dimensions.length).toBeGreaterThanOrEqual(8);
});
```

### Pruebas de Humo (Smoke Tests)

- **Lighthouse Performance ≥ 90**: Ejecutar `lighthouse` CLI contra el build de producción y verificar el score.
- **Lighthouse Accessibility ≥ 90**: Mismo comando, verificar score de accesibilidad.

Estas pruebas se ejecutan en CI/CD como paso post-build, no como pruebas unitarias.

### Reflexión sobre Propiedades — Eliminación de Redundancias

Tras revisar las 7 propiedades identificadas:

- **Propiedades 1, 2 y 3** son independientes: cada una verifica una restricción de longitud en un tipo de elemento diferente (pasos, notas de tabla, mensaje motivacional). No hay redundancia.
- **Propiedad 4** (alt text) y **Propiedad 5** (accesibilidad por teclado) son complementarias y no redundantes — una verifica atributos de imágenes, la otra verifica navegabilidad de elementos interactivos.
- **Propiedad 6** (responsividad) es independiente de todas las demás.
- **Propiedad 7** (dimensiones de tabla) podría considerarse un subconjunto de las pruebas de ejemplo de la tabla comparativa, pero se mantiene como propiedad porque verifica un invariante cuantitativo (≥ 8) que es más natural expresar como propiedad.

No se identificaron redundancias que justifiquen consolidación.
