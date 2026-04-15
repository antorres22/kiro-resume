export interface OnboardingStep {
  number: number;
  title: string;
  description: string; // ≤ 40 palabras
  visual: {
    src: string;
    alt: string;
    type: 'image' | 'code-snippet';
    code?: string;
    language?: string;
  };
}

export function getOnboardingSteps(): OnboardingStep[] {
  return [
    {
      number: 1,
      title: 'Instalar Kiro',
      description:
        'Descarga e instala Kiro desde el sitio oficial. Es un IDE basado en VS Code, por lo que la instalación es familiar y rápida. Compatible con Windows, macOS y Linux.',
      visual: {
        src: '/assets/images/install-kiro.webp',
        alt: 'Pantalla de instalación de Kiro mostrando el asistente de configuración',
        type: 'image',
      },
    },
    {
      number: 2,
      title: 'Abrir un proyecto',
      description:
        'Abre cualquier proyecto existente o crea uno nuevo desde Kiro. El agente IA analiza automáticamente la estructura del proyecto y está listo para ayudarte de inmediato.',
      visual: {
        src: '/assets/images/open-project.webp',
        alt: 'Kiro mostrando un proyecto abierto con el explorador de archivos y el agente IA activo',
        type: 'image',
      },
    },
    {
      number: 3,
      title: 'Crear un Spec',
      description:
        'Define los requisitos, diseño y tareas de tu funcionalidad usando el flujo de Specs. Kiro guía al agente con contexto completo para ejecutar el trabajo de forma estructurada.',
      visual: {
        src: '',
        alt: 'Ejemplo de un archivo Spec con secciones de requisitos, diseño y tareas',
        type: 'code-snippet',
        code: `# Mi nueva funcionalidad\n\n## Requisitos\n- El usuario puede iniciar sesión con email\n\n## Diseño\nFlujo de autenticación con JWT\n\n## Tareas\n- [ ] Crear endpoint /login\n- [ ] Validar credenciales`,
        language: 'markdown',
      },
    },
    {
      number: 4,
      title: 'Ejecutar el agente',
      description:
        'Activa el agente para que ejecute las tareas del Spec de forma autónoma. Elige entre modo Autopilot para máxima velocidad o modo Supervisado para revisar cada acción.',
      visual: {
        src: '',
        alt: 'Panel del agente de Kiro ejecutando tareas con indicador de progreso',
        type: 'code-snippet',
        code: `// El agente ejecuta las tareas automáticamente\n// Modo Autopilot: sin interrupciones\n// Modo Supervisado: aprobación en cada paso`,
        language: 'typescript',
      },
    },
  ];
}
