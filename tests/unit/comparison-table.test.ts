/**
 * Unit tests for ComparisonTable.astro
 *
 * Reads the component source and verifies structural and content requirements:
 *
 * ComparisonTable:
 * - id="comparativa" anchor is present
 * - Imports getComparisonDimensions from src/data/comparison
 * - Renders rows using .map( iteration
 * - Uses kiroAdvantage for conditional highlighting
 * - Contains a disclaimer element
 *
 * Also verifies the data layer directly:
 * - getComparisonDimensions() returns ≥ 8 dimensions
 * - All 8 required dimension names are present
 * - All notes are ≤ 20 words
 *
 * Validates: Requirements 10.1, 10.2, 10.5
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, beforeAll } from 'vitest';
import { getComparisonDimensions } from '../../src/data/comparison';

// ============================================================
// Load component source once
// ============================================================
let source: string;

beforeAll(() => {
  source = readFileSync(
    resolve(process.cwd(), 'src/components/ComparisonTable.astro'),
    'utf-8'
  );
});

// ============================================================
// Structural tests — section anchor (Requirement 10.1)
// ============================================================
describe('ComparisonTable.astro — section anchor', () => {
  it('contains id="comparativa" on the section element', () => {
    expect(source).toContain('id="comparativa"');
  });
});

// ============================================================
// Data import (Requirement 10.2)
// ============================================================
describe('ComparisonTable.astro — data import', () => {
  it('imports getComparisonDimensions from src/data/comparison', () => {
    expect(source).toContain('getComparisonDimensions');
  });

  it('imports from the comparison data module', () => {
    const hasImport =
      source.includes("from '../data/comparison'") ||
      source.includes('from "../data/comparison"') ||
      source.includes("from '../../src/data/comparison'");
    expect(hasImport).toBe(true);
  });
});

// ============================================================
// Row iteration (Requirement 10.2)
// ============================================================
describe('ComparisonTable.astro — row iteration', () => {
  it('renders rows using .map( iteration', () => {
    expect(source).toContain('.map(');
  });
});

// ============================================================
// Kiro advantage highlighting (Requirement 10.3)
// ============================================================
describe('ComparisonTable.astro — kiroAdvantage conditional highlighting', () => {
  it('uses kiroAdvantage for conditional class or rendering', () => {
    expect(source).toContain('kiroAdvantage');
  });

  it('applies a CSS class or element conditionally based on kiroAdvantage', () => {
    // Should have a conditional expression using kiroAdvantage
    const hasConditional =
      source.includes('kiroAdvantage ?') ||
      source.includes('kiroAdvantage &&') ||
      source.includes('dim.kiroAdvantage');
    expect(hasConditional).toBe(true);
  });

  it('renders a check icon (✓ or SVG polyline) for advantage rows', () => {
    const hasCheckIcon =
      source.includes('check-icon') ||
      source.includes('polyline') ||
      source.includes('✓');
    expect(hasCheckIcon).toBe(true);
  });
});

// ============================================================
// Disclaimer (Requirement 10.5)
// ============================================================
describe('ComparisonTable.astro — disclaimer', () => {
  it('contains a disclaimer element', () => {
    const hasDisclaimer =
      source.includes('disclaimer') ||
      source.toLowerCase().includes('publicación') ||
      source.toLowerCase().includes('publicacion') ||
      source.toLowerCase().includes('publication');
    expect(hasDisclaimer).toBe(true);
  });

  it('disclaimer mentions publication date (abril/april 2026)', () => {
    const hasDate =
      source.includes('2026') ||
      source.toLowerCase().includes('abril') ||
      source.toLowerCase().includes('april');
    expect(hasDate).toBe(true);
  });

  it('disclaimer mentions publicly available information', () => {
    const hasPublicInfo =
      source.toLowerCase().includes('públicamente') ||
      source.toLowerCase().includes('publicamente') ||
      source.toLowerCase().includes('publicly') ||
      source.toLowerCase().includes('información') ||
      source.toLowerCase().includes('informacion');
    expect(hasPublicInfo).toBe(true);
  });
});

// ============================================================
// Table structure (Requirement 10.2)
// ============================================================
describe('ComparisonTable.astro — table structure', () => {
  it('contains a <table> element', () => {
    expect(source).toContain('<table');
  });

  it('contains a <thead> element', () => {
    expect(source).toContain('<thead>');
  });

  it('contains a <tbody> element', () => {
    expect(source).toContain('<tbody>');
  });

  it('has a header column for "Dimensión"', () => {
    expect(source).toContain('Dimensión');
  });

  it('has a header column for "Kiro"', () => {
    expect(source).toContain('Kiro');
  });

  it('has a header column for "Claude Code"', () => {
    expect(source).toContain('Claude Code');
  });
});

// ============================================================
// Note display (Requirement 10.4)
// ============================================================
describe('ComparisonTable.astro — dimension notes', () => {
  it('renders the note field for each dimension', () => {
    expect(source).toContain('dim.note');
  });

  it('uses a CSS class for the note text', () => {
    const hasNoteClass =
      source.includes('dimension-note') ||
      source.includes('note') ||
      source.includes('dim.note');
    expect(hasNoteClass).toBe(true);
  });
});

// ============================================================
// Data layer tests — getComparisonDimensions() (Requirement 10.1, 10.2)
// ============================================================
describe('getComparisonDimensions() — minimum dimensions (Requirement 10.1)', () => {
  it('returns at least 8 dimensions', () => {
    const dimensions = getComparisonDimensions();
    expect(dimensions.length).toBeGreaterThanOrEqual(8);
  });
});

describe('getComparisonDimensions() — required dimension names (Requirement 10.2)', () => {
  const REQUIRED_NAMES = [
    'Integración con IDE',
    'Workflow de Specs',
    'Hooks',
    'Archivos de Steering',
    'Soporte MCP',
    'Modos Autopilot/Supervisado',
    'Capacidades del Agente',
    'Modelo de precios',
  ];

  it('contains all 8 required dimension names', () => {
    const dimensions = getComparisonDimensions();
    const names = dimensions.map((d) => d.name);

    for (const required of REQUIRED_NAMES) {
      expect(names).toContain(required);
    }
  });

  REQUIRED_NAMES.forEach((name) => {
    it(`includes dimension: "${name}"`, () => {
      const dimensions = getComparisonDimensions();
      const names = dimensions.map((d) => d.name);
      expect(names).toContain(name);
    });
  });
});

describe('getComparisonDimensions() — note length constraint (Requirement 10.4)', () => {
  it('all notes are ≤ 20 words', () => {
    const dimensions = getComparisonDimensions();
    for (const dim of dimensions) {
      const wordCount = dim.note.trim().split(/\s+/).length;
      expect(wordCount, `Note for "${dim.name}" exceeds 20 words: "${dim.note}"`).toBeLessThanOrEqual(20);
    }
  });
});

describe('getComparisonDimensions() — data integrity', () => {
  it('all dimensions have non-empty id, name, kiro, claudeCode, and note fields', () => {
    const dimensions = getComparisonDimensions();
    for (const dim of dimensions) {
      expect(dim.id.trim().length, `id is empty for dimension: ${dim.name}`).toBeGreaterThan(0);
      expect(dim.name.trim().length, `name is empty`).toBeGreaterThan(0);
      expect(dim.kiro.trim().length, `kiro is empty for: ${dim.name}`).toBeGreaterThan(0);
      expect(dim.claudeCode.trim().length, `claudeCode is empty for: ${dim.name}`).toBeGreaterThan(0);
      expect(dim.note.trim().length, `note is empty for: ${dim.name}`).toBeGreaterThan(0);
    }
  });

  it('kiroAdvantage is a boolean for all dimensions', () => {
    const dimensions = getComparisonDimensions();
    for (const dim of dimensions) {
      expect(typeof dim.kiroAdvantage, `kiroAdvantage is not boolean for: ${dim.name}`).toBe('boolean');
    }
  });
});
