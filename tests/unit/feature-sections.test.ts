/**
 * Unit tests for FeatureSpecs.astro, FeatureHooks.astro, and FeatureSteering.astro
 *
 * Reads each component source and verifies structural and content requirements:
 *
 * FeatureSpecs:
 * - id="specs" anchor
 * - Mentions the three phases: Requisitos, Diseño, Tareas
 * - Contains a <picture> element
 * - Mentions the Agent executing tasks with context
 *
 * FeatureHooks:
 * - id="hooks" anchor
 * - Lists at least 4 event types
 * - Contains a code block (<pre> or <code>)
 * - Mentions both askAgent and runCommand
 *
 * FeatureSteering:
 * - id="steering" anchor
 * - Mentions the 3 inclusion modes
 * - Contains a code block
 * - Mentions team conventions or coding standards
 *
 * Validates: Requirements 5.1, 6.3, 7.3
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, beforeAll } from 'vitest';

// ============================================================
// Load component sources once
// ============================================================
let specsSource: string;
let hooksSource: string;
let steeringSource: string;

beforeAll(() => {
  specsSource = readFileSync(
    resolve(process.cwd(), 'src/components/FeatureSpecs.astro'),
    'utf-8'
  );
  hooksSource = readFileSync(
    resolve(process.cwd(), 'src/components/FeatureHooks.astro'),
    'utf-8'
  );
  steeringSource = readFileSync(
    resolve(process.cwd(), 'src/components/FeatureSteering.astro'),
    'utf-8'
  );
});

// ============================================================
// FeatureSpecs tests (Requirement 5.1, 5.2, 5.3, 5.4, 5.5)
// ============================================================
describe('FeatureSpecs.astro — section anchor', () => {
  it('contains id="specs" on the section element', () => {
    expect(specsSource).toContain('id="specs"');
  });
});

describe('FeatureSpecs.astro — three phases (Requirement 5.3)', () => {
  it('mentions "Requisitos" phase', () => {
    expect(specsSource).toContain('Requisitos');
  });

  it('mentions "Diseño" phase', () => {
    expect(specsSource).toContain('Diseño');
  });

  it('mentions "Tareas" phase', () => {
    expect(specsSource).toContain('Tareas');
  });
});

describe('FeatureSpecs.astro — visual example (Requirement 5.4, 12.3)', () => {
  it('contains a <picture> element', () => {
    expect(specsSource).toContain('<picture>');
  });

  it('uses /images/spec-example.webp as WebP source', () => {
    expect(specsSource).toContain('/images/spec-example.webp');
  });

  it('uses /images/spec-example.png as PNG fallback', () => {
    expect(specsSource).toContain('/images/spec-example.png');
  });

  it('image has loading="lazy" attribute', () => {
    expect(specsSource).toContain('loading="lazy"');
  });

  it('image has a non-empty alt attribute', () => {
    const altMatch = specsSource.match(/alt="([^"]+)"/);
    expect(altMatch).not.toBeNull();
    expect(altMatch![1].trim().length).toBeGreaterThan(0);
  });
});

describe('FeatureSpecs.astro — agent context (Requirement 5.5)', () => {
  it('mentions the agent executing tasks with context', () => {
    const hasAgentContext =
      specsSource.includes('agente ejecutar tareas con contexto') ||
      specsSource.includes('agente') && specsSource.includes('contexto') ||
      specsSource.includes('Agent') && specsSource.includes('context');
    expect(hasAgentContext).toBe(true);
  });

  it('mentions "contexto completo" or full context', () => {
    const hasFullContext =
      specsSource.includes('contexto completo') ||
      specsSource.includes('full context');
    expect(hasFullContext).toBe(true);
  });
});

describe('FeatureSpecs.astro — spec description (Requirement 5.2)', () => {
  it('mentions that a Spec is composed of requirements, design, and tasks', () => {
    // The component should describe the three-part structure
    const hasRequisitos = specsSource.includes('requisitos') || specsSource.includes('Requisitos');
    const hasDiseño = specsSource.includes('diseño') || specsSource.includes('Diseño');
    const hasTareas = specsSource.includes('tareas') || specsSource.includes('Tareas');
    expect(hasRequisitos && hasDiseño && hasTareas).toBe(true);
  });
});

// ============================================================
// FeatureHooks tests (Requirement 6.1, 6.2, 6.3, 6.4, 6.5)
// ============================================================
describe('FeatureHooks.astro — section anchor', () => {
  it('contains id="hooks" on the section element', () => {
    expect(hooksSource).toContain('id="hooks"');
  });
});

describe('FeatureHooks.astro — event types (Requirement 6.3)', () => {
  it('mentions fileEdited or "archivo editado"', () => {
    const hasFileEdited =
      hooksSource.includes('fileEdited') ||
      hooksSource.toLowerCase().includes('archivo editado');
    expect(hasFileEdited).toBe(true);
  });

  it('mentions fileCreated or "archivo creado"', () => {
    const hasFileCreated =
      hooksSource.includes('fileCreated') ||
      hooksSource.toLowerCase().includes('archivo creado');
    expect(hasFileCreated).toBe(true);
  });

  it('mentions promptSubmit or "prompt enviado"', () => {
    const hasPromptSubmit =
      hooksSource.includes('promptSubmit') ||
      hooksSource.toLowerCase().includes('prompt enviado');
    expect(hasPromptSubmit).toBe(true);
  });

  it('mentions agentStop or "agente detenido"', () => {
    const hasAgentStop =
      hooksSource.includes('agentStop') ||
      hooksSource.toLowerCase().includes('agente detenido');
    expect(hasAgentStop).toBe(true);
  });

  it('lists at least 4 event types in total', () => {
    const eventTypes = [
      hooksSource.includes('fileEdited') || hooksSource.toLowerCase().includes('archivo editado'),
      hooksSource.includes('fileCreated') || hooksSource.toLowerCase().includes('archivo creado'),
      hooksSource.includes('promptSubmit') || hooksSource.toLowerCase().includes('prompt enviado'),
      hooksSource.includes('agentStop') || hooksSource.toLowerCase().includes('agente detenido'),
    ];
    const count = eventTypes.filter(Boolean).length;
    expect(count).toBeGreaterThanOrEqual(4);
  });
});

describe('FeatureHooks.astro — code block (Requirement 6.4)', () => {
  it('contains a <pre> element', () => {
    expect(hooksSource).toContain('<pre');
  });

  it('contains a <code> element', () => {
    expect(hooksSource).toContain('<code');
  });

  it('shows the example Hook JSON with fileEdited type', () => {
    expect(hooksSource).toContain('fileEdited');
  });

  it('shows the example Hook JSON with runCommand action', () => {
    expect(hooksSource).toContain('runCommand');
  });
});

describe('FeatureHooks.astro — hook actions (Requirement 6.5)', () => {
  it('mentions askAgent', () => {
    expect(hooksSource).toContain('askAgent');
  });

  it('mentions runCommand', () => {
    expect(hooksSource).toContain('runCommand');
  });

  it('explains the difference between askAgent and runCommand', () => {
    // Both should appear in the component, indicating a comparison/explanation
    const hasAskAgent = hooksSource.includes('askAgent');
    const hasRunCommand = hooksSource.includes('runCommand');
    expect(hasAskAgent && hasRunCommand).toBe(true);
  });
});

// ============================================================
// FeatureSteering tests (Requirement 7.1, 7.2, 7.3, 7.4, 7.5)
// ============================================================
describe('FeatureSteering.astro — section anchor', () => {
  it('contains id="steering" on the section element', () => {
    expect(steeringSource).toContain('id="steering"');
  });
});

describe('FeatureSteering.astro — inclusion modes (Requirement 7.3)', () => {
  it('mentions "siempre" or "always" inclusion mode', () => {
    const hasAlways =
      steeringSource.toLowerCase().includes('siempre') ||
      steeringSource.includes('always');
    expect(hasAlways).toBe(true);
  });

  it('mentions "fileMatch" or "patrón" file-pattern mode', () => {
    const hasFileMatch =
      steeringSource.includes('fileMatch') ||
      steeringSource.toLowerCase().includes('patrón') ||
      steeringSource.toLowerCase().includes('patron');
    expect(hasFileMatch).toBe(true);
  });

  it('mentions "manual" activation mode', () => {
    expect(steeringSource.toLowerCase()).toContain('manual');
  });

  it('describes all 3 inclusion modes', () => {
    const hasAlways = steeringSource.toLowerCase().includes('siempre') || steeringSource.includes('always');
    const hasFileMatch = steeringSource.includes('fileMatch') || steeringSource.toLowerCase().includes('patrón') || steeringSource.toLowerCase().includes('patron');
    const hasManual = steeringSource.toLowerCase().includes('manual');
    expect(hasAlways && hasFileMatch && hasManual).toBe(true);
  });
});

describe('FeatureSteering.astro — code block (Requirement 7.4)', () => {
  it('contains a <pre> element', () => {
    expect(steeringSource).toContain('<pre');
  });

  it('contains a <code> element', () => {
    expect(steeringSource).toContain('<code');
  });

  it('shows a Steering file snippet with inclusion frontmatter', () => {
    expect(steeringSource).toContain('inclusion:');
  });

  it('shows the Markdown example with team conventions', () => {
    const hasConventions =
      steeringSource.includes('Convenciones') ||
      steeringSource.includes('convenciones') ||
      steeringSource.includes('TypeScript');
    expect(hasConventions).toBe(true);
  });
});

describe('FeatureSteering.astro — team conventions (Requirement 7.5)', () => {
  it('mentions team conventions or coding standards', () => {
    const hasConventions =
      steeringSource.toLowerCase().includes('convenciones') ||
      steeringSource.toLowerCase().includes('estándares') ||
      steeringSource.toLowerCase().includes('estandares') ||
      steeringSource.toLowerCase().includes('standards') ||
      steeringSource.toLowerCase().includes('conventions');
    expect(hasConventions).toBe(true);
  });

  it('mentions coding standards or code quality', () => {
    const hasCodingStandards =
      steeringSource.toLowerCase().includes('estándares de código') ||
      steeringSource.toLowerCase().includes('estandares de codigo') ||
      steeringSource.toLowerCase().includes('coding standards') ||
      steeringSource.toLowerCase().includes('typescript') ||
      steeringSource.toLowerCase().includes('código');
    expect(hasCodingStandards).toBe(true);
  });

  it('mentions domain knowledge', () => {
    const hasDomainKnowledge =
      steeringSource.toLowerCase().includes('dominio') ||
      steeringSource.toLowerCase().includes('domain') ||
      steeringSource.toLowerCase().includes('conocimiento');
    expect(hasDomainKnowledge).toBe(true);
  });
});

describe('FeatureSteering.astro — persistent instructions (Requirement 7.2)', () => {
  it('mentions Markdown documents or files', () => {
    const hasMarkdown =
      steeringSource.includes('Markdown') ||
      steeringSource.includes('markdown') ||
      steeringSource.includes('.md');
    expect(hasMarkdown).toBe(true);
  });

  it('mentions persistent instructions', () => {
    const hasPersistent =
      steeringSource.toLowerCase().includes('persistentes') ||
      steeringSource.toLowerCase().includes('persistent') ||
      steeringSource.toLowerCase().includes('siempre') ||
      steeringSource.toLowerCase().includes('automáticamente');
    expect(hasPersistent).toBe(true);
  });
});
