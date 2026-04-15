export interface ComparisonDimension {
  id: string;
  name: string;
  kiro: string;
  claudeCode: string;
  kiroAdvantage: boolean;
  note: string; // ≤ 20 palabras
}

export function getComparisonDimensions(): ComparisonDimension[] {
  return [
    {
      id: 'ide-integration',
      name: 'Integración con IDE',
      kiro: 'IDE completo basado en VS Code',
      claudeCode: 'Herramienta de línea de comandos',
      kiroAdvantage: true,
      note: 'Kiro ofrece un entorno integrado; Claude Code opera desde la terminal.',
    },
    {
      id: 'spec-workflow',
      name: 'Workflow de Specs',
      kiro: 'Sí — Requisitos, Diseño, Tareas',
      claudeCode: 'No',
      kiroAdvantage: true,
      note: 'Los Specs estructuran el trabajo del agente con contexto completo de la funcionalidad.',
    },
    {
      id: 'hooks',
      name: 'Hooks',
      kiro: 'Sí — eventos IDE automatizados',
      claudeCode: 'No',
      kiroAdvantage: true,
      note: 'Los Hooks disparan acciones del agente automáticamente ante eventos del IDE.',
    },
    {
      id: 'steering-files',
      name: 'Archivos de Steering',
      kiro: 'Sí — instrucciones persistentes',
      claudeCode: 'No',
      kiroAdvantage: true,
      note: 'Los archivos Steering codifican convenciones de equipo y guían al agente siempre.',
    },
    {
      id: 'mcp-support',
      name: 'Soporte MCP',
      kiro: 'Sí — protocolo estándar abierto',
      claudeCode: 'Sí',
      kiroAdvantage: false,
      note: 'Ambas herramientas soportan MCP para conectar servicios y herramientas externas.',
    },
    {
      id: 'autopilot-supervised',
      name: 'Modos Autopilot/Supervisado',
      kiro: 'Sí — ambos modos disponibles',
      claudeCode: 'Parcial',
      kiroAdvantage: true,
      note: 'Kiro permite cambiar entre autonomía total y aprobación manual en cualquier momento.',
    },
    {
      id: 'agent-capabilities',
      name: 'Capacidades del Agente',
      kiro: 'Leer, escribir, ejecutar, buscar web',
      claudeCode: 'Leer, escribir, ejecutar',
      kiroAdvantage: true,
      note: 'El agente de Kiro también puede buscar información en la web de forma autónoma.',
    },
    {
      id: 'pricing-model',
      name: 'Modelo de precios',
      kiro: 'Freemium / suscripción',
      claudeCode: 'Por uso (tokens)',
      kiroAdvantage: true,
      note: 'Kiro ofrece un plan gratuito; Claude Code cobra según el consumo de tokens.',
    },
    {
      id: 'context-management',
      name: 'Gestión de contexto',
      kiro: 'Specs y Steering como contexto estructurado',
      claudeCode: 'Contexto manual por sesión',
      kiroAdvantage: true,
      note: 'Kiro mantiene contexto persistente entre sesiones mediante Specs y Steering.',
    },
    {
      id: 'team-collaboration',
      name: 'Colaboración en equipo',
      kiro: 'Steering y Specs versionables en Git',
      claudeCode: 'Sin soporte nativo de equipo',
      kiroAdvantage: true,
      note: 'Los archivos de Kiro se versionan en Git y se comparten fácilmente entre equipos.',
    },
  ];
}
