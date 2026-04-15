export interface GetStartedContent {
  motivationalMessage: string; // ≤ 20 palabras
  primaryCTA: {
    label: string;
    href: string;
  };
  secondaryCTA: {
    label: string;
    href: string;
  };
}

export function getGetStartedContent(): GetStartedContent {
  return {
    motivationalMessage:
      'Empieza a construir más rápido hoy mismo con el agente IA integrado en tu IDE.',
    primaryCTA: {
      label: 'Descargar Kiro',
      href: 'https://kiro.dev/download',
    },
    secondaryCTA: {
      label: 'Explorar la documentación',
      href: 'https://kiro.dev/docs',
    },
  };
}
