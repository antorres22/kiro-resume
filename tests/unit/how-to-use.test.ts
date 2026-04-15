/**
 * Unit tests for HowToUse.astro
 *
 * Reads the component source and verifies structural and content requirements:
 * - id="como-usar" anchor for nav links
 * - Imports getOnboardingSteps
 * - Renders steps (iteration pattern)
 * - Contains CTA "Leer la documentación completa"
 * - Contains link to https://kiro.dev/docs
 *
 * Also imports getOnboardingSteps() directly to verify it returns exactly 4 steps.
 *
 * Validates: Requirements 4.1, 4.2, 4.4
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, beforeAll } from 'vitest';
import { getOnboardingSteps } from '../../src/data/onboarding';

// ---- Load HowToUse source once ----
let source: string;

beforeAll(() => {
  source = readFileSync(
    resolve(process.cwd(), 'src/components/HowToUse.astro'),
    'utf-8'
  );
});

// ============================================================
// 1. Section anchor ID (Requirement 4.1)
// ============================================================
describe('HowToUse.astro — section anchor', () => {
  it('contains id="como-usar" on the section element', () => {
    expect(source).toContain('id="como-usar"');
  });
});

// ============================================================
// 2. Data import (Requirement 4.1, 4.2)
// ============================================================
describe('HowToUse.astro — data import', () => {
  it('imports getOnboardingSteps from data/onboarding', () => {
    expect(source).toContain('getOnboardingSteps');
  });

  it('imports from the correct module path', () => {
    // Should import from ../data/onboarding or similar relative path
    const hasImport =
      source.includes("from '../data/onboarding'") ||
      source.includes('from "../data/onboarding"') ||
      source.includes("from '../../src/data/onboarding'");
    expect(hasImport).toBe(true);
  });
});

// ============================================================
// 3. Step rendering — iteration pattern (Requirement 4.2)
// ============================================================
describe('HowToUse.astro — step rendering', () => {
  it('iterates over steps using map()', () => {
    expect(source).toContain('.map(');
  });

  it('renders step numbers', () => {
    // The template should reference step.number
    expect(source).toContain('step.number');
  });

  it('renders step titles', () => {
    expect(source).toContain('step.title');
  });

  it('renders step descriptions', () => {
    expect(source).toContain('step.description');
  });

  it('handles code-snippet visual type', () => {
    expect(source).toContain("code-snippet");
  });

  it('handles image visual type', () => {
    expect(source).toContain("'image'");
  });
});

// ============================================================
// 4. CTA (Requirement 4.4)
// ============================================================
describe('HowToUse.astro — CTA', () => {
  it('contains the CTA text "Leer la documentación completa"', () => {
    expect(source).toContain('Leer la documentación completa');
  });

  it('contains a link to https://kiro.dev/docs', () => {
    expect(source).toContain('https://kiro.dev/docs');
  });
});

// ============================================================
// 5. getOnboardingSteps() data — exactly 4 steps (Requirement 4.2)
// ============================================================
describe('getOnboardingSteps() — data integrity', () => {
  it('returns exactly 4 steps', () => {
    const steps = getOnboardingSteps();
    expect(steps).toHaveLength(4);
  });

  it('step numbers are 1 through 4 in order', () => {
    const steps = getOnboardingSteps();
    steps.forEach((step, index) => {
      expect(step.number).toBe(index + 1);
    });
  });

  it('each step has a non-empty title', () => {
    const steps = getOnboardingSteps();
    steps.forEach((step) => {
      expect(step.title.trim().length).toBeGreaterThan(0);
    });
  });

  it('each step has a non-empty description', () => {
    const steps = getOnboardingSteps();
    steps.forEach((step) => {
      expect(step.description.trim().length).toBeGreaterThan(0);
    });
  });

  it('covers the four required onboarding topics (Requirement 4.2)', () => {
    const steps = getOnboardingSteps();
    const titles = steps.map((s) => s.title.toLowerCase());

    // Step 1: installing Kiro
    expect(titles.some((t) => t.includes('instalar') || t.includes('install'))).toBe(true);
    // Step 2: opening a project
    expect(titles.some((t) => t.includes('proyecto') || t.includes('project') || t.includes('abrir'))).toBe(true);
    // Step 3: creating a spec
    expect(titles.some((t) => t.includes('spec') || t.includes('especificaci'))).toBe(true);
    // Step 4: running the agent
    expect(titles.some((t) => t.includes('agente') || t.includes('agent') || t.includes('ejecutar'))).toBe(true);
  });

  it('each step has a visual with a type', () => {
    const steps = getOnboardingSteps();
    steps.forEach((step) => {
      expect(['image', 'code-snippet']).toContain(step.visual.type);
    });
  });

  it('each step visual has a non-empty alt text', () => {
    const steps = getOnboardingSteps();
    steps.forEach((step) => {
      expect(step.visual.alt.trim().length).toBeGreaterThan(0);
    });
  });
});
