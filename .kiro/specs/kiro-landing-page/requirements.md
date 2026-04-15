# Requirements Document

## Introduction

Landing page pública que presenta Kiro como entorno de desarrollo potenciado por IA. La página debe comunicar de forma clara qué es Kiro, cómo se usa, qué funcionalidades ofrece (specs, hooks, steering, MCP, agentes, modos autopilot/supervised) y cómo se compara con Claude Code. El objetivo es que un desarrollador que llega por primera vez entienda el valor de Kiro y se sienta motivado a probarlo. Adicional, el Laning page debe estar construído totalmente en español.

## Glossary

- **Landing_Page**: Página web de entrada que presenta Kiro al visitante.
- **Visitor**: Desarrollador que accede a la Landing_Page por primera vez o de forma recurrente.
- **Hero_Section**: Sección principal visible sin hacer scroll que resume la propuesta de valor de Kiro.
- **Feature_Section**: Bloque de contenido dedicado a explicar una funcionalidad específica de Kiro.
- **Comparison_Table**: Tabla que contrasta las capacidades de Kiro con las de Claude Code.
- **CTA**: Llamada a la acción (Call To Action) que invita al Visitor a descargar o probar Kiro.
- **Navigation_Bar**: Barra de navegación fija en la parte superior de la Landing_Page.
- **Spec**: Funcionalidad de Kiro que permite definir requisitos, diseño y tareas de una feature de forma estructurada.
- **Hook**: Funcionalidad de Kiro que automatiza acciones del agente en respuesta a eventos del IDE.
- **Steering**: Funcionalidad de Kiro que permite guiar el comportamiento del agente mediante archivos de instrucciones.
- **MCP**: Model Context Protocol; estándar que permite a Kiro conectarse con herramientas y servicios externos.
- **Agent**: Componente de Kiro que ejecuta tareas de forma autónoma dentro del IDE.
- **Autopilot_Mode**: Modo de Kiro en el que el agente actúa sin requerir confirmación del usuario en cada paso.
- **Supervised_Mode**: Modo de Kiro en el que el agente solicita aprobación del usuario antes de ejecutar acciones.
- **Claude_Code**: Herramienta de desarrollo basada en IA de Anthropic, usada como referencia comparativa.

---

## Requirements

### Requirement 1: Hero Section con propuesta de valor

**User Story:** As a Visitor, I want to see a clear and compelling summary of what Kiro is when I first land on the page, so that I can immediately understand its value and decide whether to explore further.

#### Acceptance Criteria

1. THE Landing_Page SHALL display a Hero_Section as the first visible content without scrolling.
2. WHEN the Visitor loads the Landing_Page, THE Hero_Section SHALL present a headline that describes Kiro as an AI-powered development environment in 10 words or fewer.
3. THE Hero_Section SHALL include a subheadline of no more than 30 words that explains the core benefit of using Kiro.
4. THE Hero_Section SHALL include at least one CTA button that links to the download or sign-up page.
5. THE Hero_Section SHALL include a visual element (illustration, screenshot, or animation) that represents Kiro in action.

---

### Requirement 2: Navegación accesible y persistente

**User Story:** As a Visitor, I want a navigation bar that lets me jump to any section of the page, so that I can explore the content in the order that interests me most.

#### Acceptance Criteria

1. THE Landing_Page SHALL display a Navigation_Bar that remains visible as the Visitor scrolls.
2. THE Navigation_Bar SHALL contain links to each major section: "What is Kiro", "How to Use", "Features", "Comparison", and "Get Started".
3. WHEN the Visitor clicks a Navigation_Bar link, THE Landing_Page SHALL scroll smoothly to the corresponding section.
4. WHILE the Visitor is viewing a section, THE Navigation_Bar SHALL highlight the link corresponding to that section.
5. IF the Landing_Page is viewed on a screen narrower than 768px, THEN THE Navigation_Bar SHALL collapse into a hamburger menu that expands on interaction.

---

### Requirement 3: Sección "Qué es Kiro"

**User Story:** As a Visitor, I want a dedicated section that explains what Kiro is, so that I can understand its purpose and positioning before exploring its features.

#### Acceptance Criteria

1. THE Landing_Page SHALL include a "What is Kiro" section that describes Kiro as an AI-powered IDE built on VS Code.
2. THE "What is Kiro" section SHALL explain that Kiro combines an AI agent with structured workflows (specs, hooks, steering) to help developers build software faster.
3. THE "What is Kiro" section SHALL include a brief description of the two interaction modes: Autopilot_Mode and Supervised_Mode.
4. THE "What is Kiro" section SHALL include at least one screenshot or short video that shows the Kiro interface.

---

### Requirement 4: Sección "Cómo usar Kiro"

**User Story:** As a Visitor, I want a step-by-step explanation of how to get started with Kiro, so that I can evaluate whether adopting it fits my workflow.

#### Acceptance Criteria

1. THE Landing_Page SHALL include a "How to Use Kiro" section that presents the onboarding flow in sequential steps.
2. THE "How to Use Kiro" section SHALL cover at minimum: installing Kiro, opening a project, creating a spec, and running the agent.
3. WHEN the Visitor reads the "How to Use Kiro" section, THE Landing_Page SHALL present each step with a title, a short description of no more than 40 words, and an accompanying visual or code snippet.
4. THE "How to Use Kiro" section SHALL include a CTA that links to the official documentation.

---

### Requirement 5: Feature Section — Specs

**User Story:** As a Visitor, I want to understand what Specs are in Kiro, so that I can evaluate whether structured feature planning fits my development process.

#### Acceptance Criteria

1. THE Landing_Page SHALL include a Feature_Section dedicated to Specs.
2. THE Specs Feature_Section SHALL explain that a Spec is a structured document composed of requirements, design, and tasks for a feature.
3. THE Specs Feature_Section SHALL describe the three phases of a Spec: Requirements, Design, and Tasks.
4. THE Specs Feature_Section SHALL include a visual example (screenshot or diagram) of a Spec document.
5. THE Specs Feature_Section SHALL explain that Specs enable the Agent to execute tasks with full context of the feature intent.

---

### Requirement 6: Feature Section — Hooks

**User Story:** As a Visitor, I want to understand what Hooks are in Kiro, so that I can evaluate whether automated agent triggers fit my workflow.

#### Acceptance Criteria

1. THE Landing_Page SHALL include a Feature_Section dedicated to Hooks.
2. THE Hooks Feature_Section SHALL explain that a Hook maps an IDE event to an agent action that runs automatically.
3. THE Hooks Feature_Section SHALL list at least four supported event types: file edited, file created, prompt submitted, and agent stopped.
4. THE Hooks Feature_Section SHALL include a code or configuration example showing a Hook definition.
5. THE Hooks Feature_Section SHALL explain the difference between `askAgent` and `runCommand` hook actions.

---

### Requirement 7: Feature Section — Steering

**User Story:** As a Visitor, I want to understand what Steering is in Kiro, so that I can evaluate whether persistent agent instructions fit my team's needs.

#### Acceptance Criteria

1. THE Landing_Page SHALL include a Feature_Section dedicated to Steering.
2. THE Steering Feature_Section SHALL explain that Steering files are Markdown documents that provide persistent instructions to the Agent.
3. THE Steering Feature_Section SHALL describe the three inclusion modes: always included, file-pattern triggered, and manually activated.
4. THE Steering Feature_Section SHALL include an example of a Steering file snippet.
5. THE Steering Feature_Section SHALL explain that Steering files can encode team conventions, coding standards, and domain knowledge.

---

### Requirement 8: Feature Section — MCP (Model Context Protocol)

**User Story:** As a Visitor, I want to understand what MCP support means in Kiro, so that I can evaluate whether connecting external tools to the agent is useful for my projects.

#### Acceptance Criteria

1. THE Landing_Page SHALL include a Feature_Section dedicated to MCP.
2. THE MCP Feature_Section SHALL explain that MCP is an open standard that allows the Agent to connect with external tools and services.
3. THE MCP Feature_Section SHALL list at least three example MCP integrations (e.g., databases, APIs, cloud services).
4. THE MCP Feature_Section SHALL explain how to configure an MCP server in Kiro using a configuration file.
5. THE MCP Feature_Section SHALL include a link to the MCP specification or registry.

---

### Requirement 9: Feature Section — Agentes y Modos de Operación

**User Story:** As a Visitor, I want to understand how Kiro's agent works and what the difference is between Autopilot and Supervised modes, so that I can choose the level of autonomy that suits my workflow.

#### Acceptance Criteria

1. THE Landing_Page SHALL include a Feature_Section dedicated to the Agent and its operating modes.
2. THE Agent Feature_Section SHALL explain that the Agent can read files, write code, run commands, and search the web autonomously.
3. THE Agent Feature_Section SHALL describe Autopilot_Mode as the mode where the Agent executes all steps without requesting user confirmation.
4. THE Agent Feature_Section SHALL describe Supervised_Mode as the mode where the Agent requests user approval before executing each action.
5. THE Agent Feature_Section SHALL include a visual comparison or toggle illustration showing the difference between Autopilot_Mode and Supervised_Mode.
6. THE Agent Feature_Section SHALL explain that the Visitor can switch between modes at any time during a session.

---

### Requirement 10: Sección de comparativa Kiro vs Claude Code

**User Story:** As a Visitor, I want to see a clear comparison between Kiro and Claude Code, so that I can understand the unique advantages of Kiro for IDE-integrated development.

#### Acceptance Criteria

1. THE Landing_Page SHALL include a Comparison_Table that contrasts Kiro and Claude Code across at least eight dimensions.
2. THE Comparison_Table SHALL include the following dimensions: IDE integration, Spec workflow, Hooks, Steering files, MCP support, Autopilot/Supervised modes, Agent capabilities, and pricing model.
3. WHEN the Visitor views the Comparison_Table, THE Landing_Page SHALL visually distinguish Kiro's advantages using icons or color coding.
4. THE Comparison_Table SHALL include a brief explanatory note below each dimension that clarifies the comparison in no more than 20 words.
5. THE Landing_Page SHALL include a disclaimer below the Comparison_Table stating that comparison data reflects publicly available information at the time of publication.

---

### Requirement 11: Sección "Get Started" con CTA final

**User Story:** As a Visitor, I want a clear call to action at the end of the page, so that I know exactly what to do next to start using Kiro.

#### Acceptance Criteria

1. THE Landing_Page SHALL include a "Get Started" section as the last content section before the footer.
2. THE "Get Started" section SHALL include a primary CTA button that links to the Kiro download or sign-up page.
3. THE "Get Started" section SHALL include a secondary CTA that links to the official documentation or a getting-started guide.
4. THE "Get Started" section SHALL display a short motivational message of no more than 20 words that reinforces the value of trying Kiro.

---

### Requirement 12: Accesibilidad y rendimiento

**User Story:** As a Visitor, I want the landing page to load quickly and be accessible with assistive technologies, so that I can use it regardless of my device or accessibility needs.

#### Acceptance Criteria

1. THE Landing_Page SHALL achieve a Lighthouse Performance score of 90 or above on desktop.
2. THE Landing_Page SHALL achieve a Lighthouse Accessibility score of 90 or above.
3. THE Landing_Page SHALL provide descriptive `alt` text for every image and icon.
4. THE Landing_Page SHALL use semantic HTML elements (header, nav, main, section, footer) to structure content.
5. IF a Visitor navigates the Landing_Page using only a keyboard, THEN THE Landing_Page SHALL allow focus to reach every interactive element in a logical order.
6. THE Landing_Page SHALL be fully functional and readable on screen widths from 320px to 2560px.

---

### Requirement 13: Internacionalización — Español como idioma base

**User Story:** As a Visitor who reads in Spanish, I want the landing page to be written in Spanish, so that I can understand all content without language barriers.

#### Acceptance Criteria

1. THE Landing_Page SHALL display all text content in Spanish as the default language.
2. THE Landing_Page SHALL set the HTML `lang` attribute to `"es"`.
3. WHERE a technical term has no standard Spanish translation, THE Landing_Page SHALL use the English term accompanied by a brief Spanish explanation in parentheses on first use.
