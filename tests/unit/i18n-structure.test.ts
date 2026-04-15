/**
 * Unit tests for HTML structure and internationalization (i18n).
 *
 * HTML structure tests (Requirement 12.4):
 * - BaseLayout.astro has <html lang="es">, <header>, <main>, <footer> slots
 * - index.astro uses BaseLayout, NavBar, and Footer
 *
 * Semantic HTML tests (Requirement 12.4):
 * - NavBar.astro contains <nav element
 * - HeroSection.astro contains <section element
 *
 * Technical terms i18n tests (Requirement 13.3):
 * - FeatureSpecs.astro contains "Specs" with Spanish explanation (Especificaciones)
 * - FeatureHooks.astro contains "Hooks" with Spanish explanation (Automatizaciones)
 * - FeatureSteering.astro contains "Steering" with Spanish explanation (Instrucciones)
 * - FeatureMCP.astro contains "MCP" with Spanish explanation (Model Context Protocol)
 *
 * lang attribute test (Requirement 13.2):
 * - BaseLayout.astro contains lang="es"
 *
 * Validates: Requirements 12.4, 13.2, 13.3
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, beforeAll } from 'vitest';

// ============================================================
// Load component sources once
// ============================================================
let baseLayoutSource: string;
let indexSource: string;
let navBarSource: string;
let heroSource: string;
let featureSpecsSource: string;
let featureHooksSource: string;
let featureSteeringSource: string;
let featureMCPSource: string;

beforeAll(() => {
  baseLayoutSource = readFileSync(
    resolve(process.cwd(), 'src/layouts/BaseLayout.astro'),
    'utf-8'
  );
  indexSource = readFileSync(
    resolve(process.cwd(), 'src/pages/index.astro'),
    'utf-8'
  );
  navBarSource = readFileSync(
    resolve(process.cwd(), 'src/components/NavBar.astro'),
    'utf-8'
  );
  heroSource = readFileSync(
    resolve(process.cwd(), 'src/components/HeroSection.astro'),
    'utf-8'
  );
  featureSpecsSource = readFileSync(
    resolve(process.cwd(), 'src/components/FeatureSpecs.astro'),
    'utf-8'
  );
  featureHooksSource = readFileSync(
    resolve(process.cwd(), 'src/components/FeatureHooks.astro'),
    'utf-8'
  );
  featureSteeringSource = readFileSync(
    resolve(process.cwd(), 'src/components/FeatureSteering.astro'),
    'utf-8'
  );
  featureMCPSource = readFileSync(
    resolve(process.cwd(), 'src/components/FeatureMCP.astro'),
    'utf-8'
  );
});

// ============================================================
// HTML structure tests — BaseLayout.astro (Requirement 12.4)
// ============================================================
describe('BaseLayout.astro — HTML structure (Requirement 12.4)', () => {
  it('contains <html lang="es">', () => {
    expect(baseLayoutSource).toContain('<html lang="es">');
  });

  it('contains a <header> element', () => {
    expect(baseLayoutSource).toContain('<header>');
  });

  it('contains a <main> element', () => {
    expect(baseLayoutSource).toContain('<main');
  });

  it('contains a <footer> element', () => {
    expect(baseLayoutSource).toContain('<footer>');
  });

  it('contains a header slot', () => {
    expect(baseLayoutSource).toContain('slot name="header"');
  });

  it('contains a footer slot', () => {
    expect(baseLayoutSource).toContain('slot name="footer"');
  });
});

// ============================================================
// HTML structure tests — index.astro (Requirement 12.4)
// ============================================================
describe('index.astro — page composition (Requirement 12.4)', () => {
  it('uses <BaseLayout>', () => {
    expect(indexSource).toContain('<BaseLayout');
  });

  it('contains <NavBar', () => {
    expect(indexSource).toContain('<NavBar');
  });

  it('contains <Footer', () => {
    expect(indexSource).toContain('<Footer');
  });
});

// ============================================================
// Semantic HTML tests (Requirement 12.4)
// ============================================================
describe('NavBar.astro — semantic HTML (Requirement 12.4)', () => {
  it('contains a <nav element', () => {
    expect(navBarSource).toContain('<nav');
  });
});

describe('HeroSection.astro — semantic HTML (Requirement 12.4)', () => {
  it('contains a <section element', () => {
    expect(heroSource).toContain('<section');
  });
});

// ============================================================
// lang attribute test (Requirement 13.2)
// ============================================================
describe('BaseLayout.astro — lang attribute (Requirement 13.2)', () => {
  it('contains lang="es" on the html element', () => {
    expect(baseLayoutSource).toContain('lang="es"');
  });
});

// ============================================================
// Technical terms i18n tests (Requirement 13.3)
// ============================================================
describe('FeatureSpecs.astro — i18n technical term (Requirement 13.3)', () => {
  it('contains "Specs" technical term', () => {
    expect(featureSpecsSource).toContain('Specs');
  });

  it('contains Spanish explanation "Especificaciones" or "especificaciones"', () => {
    const hasExplanation =
      featureSpecsSource.includes('Especificaciones') ||
      featureSpecsSource.includes('especificaciones');
    expect(hasExplanation).toBe(true);
  });
});

describe('FeatureHooks.astro — i18n technical term (Requirement 13.3)', () => {
  it('contains "Hooks" technical term', () => {
    expect(featureHooksSource).toContain('Hooks');
  });

  it('contains Spanish explanation "Automatizaciones" or "automatizaciones"', () => {
    const hasExplanation =
      featureHooksSource.includes('Automatizaciones') ||
      featureHooksSource.includes('automatizaciones');
    expect(hasExplanation).toBe(true);
  });
});

describe('FeatureSteering.astro — i18n technical term (Requirement 13.3)', () => {
  it('contains "Steering" technical term', () => {
    expect(featureSteeringSource).toContain('Steering');
  });

  it('contains Spanish explanation "Instrucciones" or "instrucciones"', () => {
    const hasExplanation =
      featureSteeringSource.includes('Instrucciones') ||
      featureSteeringSource.includes('instrucciones');
    expect(hasExplanation).toBe(true);
  });
});

describe('FeatureMCP.astro — i18n technical term (Requirement 13.3)', () => {
  it('contains "MCP" technical term', () => {
    expect(featureMCPSource).toContain('MCP');
  });

  it('contains Spanish explanation "Model Context Protocol" or "protocolo"', () => {
    const hasExplanation =
      featureMCPSource.includes('Model Context Protocol') ||
      featureMCPSource.toLowerCase().includes('protocolo');
    expect(hasExplanation).toBe(true);
  });
});
