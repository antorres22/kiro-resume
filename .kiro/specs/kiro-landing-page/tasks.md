# Plan de Implementación: Landing Page de Kiro

## Resumen

Implementación de una landing page estática completamente en español usando Astro 5 y Tailwind CSS v4. La página presenta Kiro como entorno de desarrollo potenciado por IA, cubriendo Hero, navegación, secciones de funcionalidades, tabla comparativa y CTA final.

## Tareas

- [x] 1. Configurar el proyecto Astro con Tailwind CSS y estructura base
  - Inicializar proyecto Astro 5 con integración de Tailwind CSS v4
  - Crear la estructura de directorios: `src/components/`, `src/layouts/`, `src/pages/`, `src/styles/`, `src/assets/`, `src/data/`, `src/utils/`
  - Configurar `src/styles/global.css` con variables CSS, reset y `scroll-behavior: smooth`
  - Configurar fuentes con `font-display: swap` en `BaseLayout.astro`
  - Instalar y configurar `fast-check` y `vitest` como dependencias de desarrollo
  - _Requisitos: 12.1, 12.4, 13.2_

- [x] 2. Implementar `BaseLayout.astro` y archivos de datos centrales
  - [x] 2.1 Crear `BaseLayout.astro` con `<html lang="es">`, meta tags SEO/Open Graph y slot para contenido
    - Incluir `<link rel="preload">` para imagen Hero
    - Estructurar con `<header>`, `<main>`, `<footer>` semánticos
    - _Requisitos: 12.4, 13.2_

  - [x] 2.2 Crear archivos de datos en `src/data/`
    - `src/data/navigation.ts` — exporta `NAV_SECTIONS: NavSection[]` con los 5 enlaces
    - `src/data/onboarding.ts` — exporta `getOnboardingSteps()` con los 4 pasos mínimos (descripciones ≤ 40 palabras)
    - `src/data/comparison.ts` — exporta `getComparisonDimensions()` con las 8+ dimensiones (notas ≤ 20 palabras)
    - `src/data/getStarted.ts` — exporta `getGetStartedContent()` con mensaje motivacional ≤ 20 palabras
    - _Requisitos: 2.2, 4.1, 4.2, 10.1, 10.2, 11.4_

  - [x] 2.3 Escribir prueba de propiedad 1 — longitud de descripciones de pasos
    - **Propiedad 1: Restricción de longitud en descripciones de pasos (≤ 40 palabras)**
    - **Valida: Requisito 4.3**

  - [x] 2.4 Escribir prueba de propiedad 2 — longitud de notas de tabla comparativa
    - **Propiedad 2: Restricción de longitud en notas de la tabla comparativa (≤ 20 palabras)**
    - **Valida: Requisito 10.4**

  - [x] 2.5 Escribir prueba de propiedad 3 — longitud del mensaje motivacional
    - **Propiedad 3: Restricción de longitud del mensaje motivacional (≤ 20 palabras)**
    - **Valida: Requisito 11.4**

  - [x] 2.6 Escribir prueba de propiedad 7 — dimensiones suficientes en tabla comparativa
    - **Propiedad 7: La tabla comparativa tiene ≥ 8 dimensiones**
    - **Valida: Requisito 10.1**

- [x] 3. Implementar `NavBar.astro`
  - [x] 3.1 Crear `NavBar.astro` con navegación fija (`position: sticky; top: 0`)
    - Renderizar los 5 enlaces desde `NAV_SECTIONS` con sus `href` de ancla
    - Implementar menú hamburguesa con `<details>/<summary>` como fallback sin JS y atributos `aria-expanded`, `aria-controls`
    - Colapsar en mobile (< 768 px) y mostrar todos los enlaces en desktop (≥ 768 px)
    - _Requisitos: 2.1, 2.2, 2.5, 12.5_

  - [x] 3.2 Agregar script de `IntersectionObserver` para resaltado de enlace activo y scroll suave como mejora progresiva
    - Resaltar el enlace correspondiente a la sección visible
    - Implementar `scrollIntoView` como fallback al `scroll-behavior: smooth` de CSS
    - _Requisitos: 2.3, 2.4_

  - [x] 3.3 Escribir pruebas unitarias para `NavBar`
    - Verificar que contiene los 5 enlaces requeridos con sus `href` correctos
    - Verificar que el menú hamburguesa aparece en viewport < 768 px
    - _Requisitos: 2.2, 2.5_

- [x] 4. Implementar `HeroSection.astro`
  - Crear `HeroSection.astro` con titular (≤ 10 palabras), subtítulo (≤ 30 palabras), CTA primario "Descargar Kiro" y CTA secundario "Ver documentación"
  - Incluir elemento visual (screenshot o ilustración) con atributo `alt` descriptivo en formato WebP/AVIF con `<picture>` y fallback
  - Usar `<link rel="preload">` para la imagen Hero desde `BaseLayout`
  - _Requisitos: 1.1, 1.2, 1.3, 1.4, 1.5, 12.3_

- [x] 5. Implementar `WhatIsKiro.astro` y `HowToUse.astro`
  - [x] 5.1 Crear `WhatIsKiro.astro` con `id="que-es-kiro"`
    - Describir Kiro como IDE basado en VS Code con agente IA integrado
    - Explicar workflows estructurados (Specs, Hooks, Steering) y los dos modos (Autopilot, Supervised)
    - Incluir screenshot o video corto con `alt` descriptivo
    - _Requisitos: 3.1, 3.2, 3.3, 3.4, 12.3_

  - [x] 5.2 Crear `HowToUse.astro` con `id="como-usar"` consumiendo `getOnboardingSteps()`
    - Renderizar los 4 pasos secuenciales, cada uno con título, descripción (≤ 40 palabras) y visual/snippet
    - Incluir CTA "Leer la documentación completa" al final de la sección
    - _Requisitos: 4.1, 4.2, 4.3, 4.4, 12.3_

  - [x] 5.3 Escribir pruebas unitarias para `WhatIsKiro` y `HowToUse`
    - Verificar que `WhatIsKiro` contiene `id="que-es-kiro"` y menciona Autopilot y Supervised
    - Verificar que `HowToUse` renderiza exactamente 4 pasos y el CTA de documentación
    - _Requisitos: 3.1, 3.3, 4.1, 4.2, 4.4_

- [x] 6. Checkpoint — Verificar estructura base y navegación
  - Asegurarse de que todas las pruebas pasan, consultar al usuario si surgen dudas.

- [x] 7. Implementar secciones de funcionalidades: Specs, Hooks y Steering
  - [x] 7.1 Crear `FeatureSpecs.astro` con `id="specs"`
    - Explicar las tres fases de un Spec (Requisitos, Diseño, Tareas) con puntos clave
    - Incluir diagrama o screenshot de un Spec real con `alt` descriptivo
    - Explicar que los Specs permiten al agente ejecutar tareas con contexto completo
    - _Requisitos: 5.1, 5.2, 5.3, 5.4, 5.5, 12.3_

  - [x] 7.2 Crear `FeatureHooks.astro` con `id="hooks"`
    - Listar los 4+ tipos de eventos soportados (file edited, file created, prompt submitted, agent stopped)
    - Mostrar ejemplo de configuración JSON/YAML de un Hook con bloque de código
    - Explicar la diferencia entre `askAgent` y `runCommand`
    - _Requisitos: 6.1, 6.2, 6.3, 6.4, 6.5_

  - [x] 7.3 Crear `FeatureSteering.astro` con `id="steering"`
    - Describir los 3 modos de inclusión (siempre incluido, por patrón de archivo, activación manual)
    - Mostrar snippet de archivo Steering en Markdown
    - Explicar que los archivos Steering codifican convenciones de equipo y estándares
    - _Requisitos: 7.1, 7.2, 7.3, 7.4, 7.5_

  - [x] 7.4 Escribir pruebas unitarias para FeatureSpecs, FeatureHooks y FeatureSteering
    - Verificar que cada sección tiene su `id` correcto y contiene el contenido requerido
    - Verificar que FeatureHooks lista al menos 4 tipos de eventos
    - Verificar que FeatureSteering menciona los 3 modos de inclusión
    - _Requisitos: 5.1, 6.3, 7.3_

- [x] 8. Implementar secciones de funcionalidades: MCP y Agente
  - [x] 8.1 Crear `FeatureMCP.astro` con `id="mcp"`
    - Explicar MCP como estándar abierto para conectar el agente con herramientas externas
    - Listar 3+ integraciones de ejemplo (bases de datos, APIs, servicios cloud)
    - Mostrar fragmento de configuración de servidor MCP
    - Incluir enlace a la especificación o registro MCP
    - _Requisitos: 8.1, 8.2, 8.3, 8.4, 8.5, 12.3_

  - [x] 8.2 Crear `FeatureAgent.astro` con `id="agente"`
    - Describir capacidades del agente (leer archivos, escribir código, ejecutar comandos, buscar en la web)
    - Describir Autopilot_Mode y Supervised_Mode con ilustración comparativa (toggle visual o tabla lado a lado)
    - Explicar que el visitante puede cambiar de modo en cualquier momento
    - _Requisitos: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

  - [x] 8.3 Escribir pruebas unitarias para FeatureMCP y FeatureAgent
    - Verificar que FeatureMCP lista al menos 3 integraciones y contiene enlace externo al registro MCP
    - Verificar que FeatureAgent menciona Autopilot y Supervised y el cambio de modo
    - _Requisitos: 8.3, 8.5, 9.3, 9.4, 9.6_

- [x] 9. Implementar `ComparisonTable.astro`
  - [x] 9.1 Crear `ComparisonTable.astro` con `id="comparativa"` consumiendo `getComparisonDimensions()`
    - Renderizar tabla con las 8+ dimensiones requeridas
    - Resaltar celdas de ventaja de Kiro con color de acento e ícono de check (✓) usando `kiroAdvantage`
    - Mostrar nota explicativa (≤ 20 palabras) debajo de cada dimensión
    - Incluir disclaimer con fecha de publicación debajo de la tabla
    - _Requisitos: 10.1, 10.2, 10.3, 10.4, 10.5, 12.3_

  - [x] 9.2 Escribir pruebas unitarias para `ComparisonTable`
    - Verificar que las 8 dimensiones requeridas están presentes por nombre
    - Verificar que existe el disclaimer debajo de la tabla
    - _Requisitos: 10.1, 10.2, 10.5_

- [x] 10. Implementar `GetStarted.astro` y `Footer.astro`
  - [x] 10.1 Crear `GetStarted.astro` con `id="empezar"` consumiendo `getGetStartedContent()`
    - Mostrar mensaje motivacional (≤ 20 palabras)
    - CTA primario "Descargar Kiro" y CTA secundario "Explorar la documentación"
    - _Requisitos: 11.1, 11.2, 11.3, 11.4_

  - [x] 10.2 Crear `Footer.astro` con logo, enlaces legales, redes sociales y copyright
    - Asegurar que todos los enlaces son accesibles por teclado con `href` válidos
    - _Requisitos: 12.4, 12.5_

  - [x] 10.3 Escribir pruebas unitarias para `GetStarted` y `Footer`
    - Verificar que `GetStarted` contiene los dos CTAs con `href` válidos
    - Verificar que el mensaje motivacional está presente
    - _Requisitos: 11.2, 11.3, 11.4_

- [x] 11. Componer `index.astro` e implementar utilidades de accesibilidad
  - [x] 11.1 Crear `src/pages/index.astro` importando y componiendo todos los componentes en orden
    - Envolver en `BaseLayout`, incluir `NavBar`, todas las secciones y `Footer`
    - Verificar que el `id` de cada sección coincide con los `href` de `NavBar` (usar constantes de `navigation.ts`)
    - _Requisitos: 1.1, 2.1, 12.4_

  - [x] 11.2 Crear `src/utils/dom-helpers.ts` con funciones `getAllImages()` y `getAllInteractiveElements()`
    - Estas funciones extraen elementos del HTML generado para ser usadas en pruebas de propiedades
    - _Requisitos: 12.3, 12.5_

  - [x] 11.3 Escribir prueba de propiedad 4 — texto alternativo en imágenes
    - **Propiedad 4: Todos los elementos `<img>` tienen atributo `alt` no vacío y descriptivo**
    - **Valida: Requisito 12.3**

  - [x] 11.4 Escribir prueba de propiedad 5 — accesibilidad por teclado de elementos interactivos
    - **Propiedad 5: Todos los elementos interactivos son alcanzables mediante navegación por teclado**
    - **Valida: Requisito 12.5**

- [x] 12. Implementar responsividad y optimización de imágenes
  - [x] 12.1 Crear `src/utils/responsive-helpers.ts` con función `checkHorizontalOverflow(width)`
    - Usa Playwright para simular el viewport y detectar desbordamiento horizontal
    - _Requisitos: 12.6_

  - [x] 12.2 Asegurar que todas las imágenes usan `<picture>` con fuentes WebP/AVIF y fallback PNG/JPG con `loading="lazy"` (excepto Hero)
    - Verificar que los breakpoints de Tailwind cubren el rango 320 px – 2560 px sin desbordamiento horizontal
    - _Requisitos: 12.1, 12.6_

  - [x] 12.3 Escribir prueba de propiedad 6 — responsividad en rango de anchos
    - **Propiedad 6: No hay desbordamiento horizontal en ningún ancho entre 320 px y 2560 px**
    - **Valida: Requisito 12.6**

- [x] 13. Checkpoint final — Verificar accesibilidad, responsividad y pruebas
  - Asegurarse de que todas las pruebas pasan, consultar al usuario si surgen dudas.

- [x] 14. Verificar internacionalización y términos técnicos
  - Revisar que todo el texto visible está en español
  - Verificar que el atributo `lang="es"` está presente en `<html>`
  - Asegurar que Spec, Hook, Steering y MCP aparecen con explicación en español entre paréntesis en su primer uso en la página
  - _Requisitos: 13.1, 13.2, 13.3_

- [x] 14.1 Escribir pruebas unitarias de estructura HTML e internacionalización
  - Verificar que `<html lang="es">`, `<header>`, `<nav>`, `<main>`, `<footer>` existen en el HTML generado
  - Verificar que los términos técnicos (Spec, Hook, Steering, MCP) aparecen con explicación en español
  - _Requisitos: 12.4, 13.2, 13.3_

## Notas

- Las tareas marcadas con `*` son opcionales y pueden omitirse para un MVP más rápido
- Cada tarea referencia requisitos específicos para trazabilidad
- Los checkpoints garantizan validación incremental
- Las pruebas de propiedad validan invariantes universales (longitudes, alt text, accesibilidad, responsividad)
- Las pruebas unitarias validan comportamientos estructurales y de contenido específicos
- Los archivos de datos en `src/data/` centralizan el contenido y son la fuente de verdad para las pruebas de propiedades 1, 2, 3 y 7
