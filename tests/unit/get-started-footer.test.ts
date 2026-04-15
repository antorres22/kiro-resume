/**
 * Unit tests for GetStarted.astro and Footer.astro
 *
 * GetStarted tests:
 * - id="empezar" is present on the section element
 * - Imports getGetStartedContent from src/data/getStarted
 * - Contains the primary CTA with href to the download page
 * - Contains the secondary CTA with href to the docs page
 * - Renders content.motivationalMessage
 * - getGetStartedContent().motivationalMessage is ≤ 20 words
 *
 * Footer tests:
 * - Contains the logo/brand link
 * - Contains legal links (Privacidad, Términos)
 * - Contains social links with target="_blank" and aria-label
 * - Contains copyright text with "2026"
 *
 * Validates: Requirements 11.2, 11.3, 11.4, 12.4, 12.5
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, beforeAll } from 'vitest';
import { getGetStartedContent } from '../../src/data/getStarted';

// ============================================================
// Load component sources once
// ============================================================
let getStartedSource: string;
let footerSource: string;

beforeAll(() => {
  getStartedSource = readFileSync(
    resolve(process.cwd(), 'src/components/GetStarted.astro'),
    'utf-8'
  );
  footerSource = readFileSync(
    resolve(process.cwd(), 'src/components/Footer.astro'),
    'utf-8'
  );
});

// ============================================================
// GetStarted — Section anchor (Requirement 11.1)
// ============================================================
describe('GetStarted.astro — section anchor', () => {
  it('contains id="empezar" on the section element', () => {
    expect(getStartedSource).toContain('id="empezar"');
  });

  it('uses a <section> element', () => {
    expect(getStartedSource).toContain('<section');
  });
});

// ============================================================
// GetStarted — Data import
// ============================================================
describe('GetStarted.astro — data import', () => {
  it('imports getGetStartedContent', () => {
    expect(getStartedSource).toContain('getGetStartedContent');
  });

  it('imports from the getStarted data module', () => {
    const hasImport =
      getStartedSource.includes("from '../data/getStarted'") ||
      getStartedSource.includes('from "../data/getStarted"') ||
      getStartedSource.includes("from '../../src/data/getStarted'");
    expect(hasImport).toBe(true);
  });

  it('calls getGetStartedContent() to get content', () => {
    expect(getStartedSource).toContain('getGetStartedContent()');
  });
});

// ============================================================
// GetStarted — Primary CTA (Requirement 11.2)
// ============================================================
describe('GetStarted.astro — primary CTA', () => {
  it('contains the primary CTA label reference', () => {
    expect(getStartedSource).toContain('content.primaryCTA.label');
  });

  it('contains the primary CTA href reference', () => {
    expect(getStartedSource).toContain('content.primaryCTA.href');
  });

  it('primary CTA href points to the download page', () => {
    const content = getGetStartedContent();
    expect(content.primaryCTA.href).toContain('kiro.dev');
    expect(content.primaryCTA.href.toLowerCase()).toMatch(/download|descargar/);
  });

  it('primary CTA label is "Descargar Kiro"', () => {
    const content = getGetStartedContent();
    expect(content.primaryCTA.label).toBe('Descargar Kiro');
  });
});

// ============================================================
// GetStarted — Secondary CTA (Requirement 11.3)
// ============================================================
describe('GetStarted.astro — secondary CTA', () => {
  it('contains the secondary CTA label reference', () => {
    expect(getStartedSource).toContain('content.secondaryCTA.label');
  });

  it('contains the secondary CTA href reference', () => {
    expect(getStartedSource).toContain('content.secondaryCTA.href');
  });

  it('secondary CTA href points to the docs page', () => {
    const content = getGetStartedContent();
    expect(content.secondaryCTA.href).toContain('kiro.dev');
    expect(content.secondaryCTA.href.toLowerCase()).toMatch(/docs|documentaci/);
  });

  it('secondary CTA label is "Explorar la documentación"', () => {
    const content = getGetStartedContent();
    expect(content.secondaryCTA.label).toBe('Explorar la documentación');
  });
});

// ============================================================
// GetStarted — Motivational message (Requirement 11.4)
// ============================================================
describe('GetStarted.astro — motivational message', () => {
  it('renders content.motivationalMessage', () => {
    expect(getStartedSource).toContain('content.motivationalMessage');
  });

  it('motivational message from data is ≤ 20 words', () => {
    const content = getGetStartedContent();
    const wordCount = content.motivationalMessage.trim().split(/\s+/).length;
    expect(wordCount).toBeLessThanOrEqual(20);
  });

  it('motivational message is a non-empty string', () => {
    const content = getGetStartedContent();
    expect(content.motivationalMessage.trim().length).toBeGreaterThan(0);
  });
});

// ============================================================
// GetStarted — Data integrity
// ============================================================
describe('getGetStartedContent() — data integrity', () => {
  it('returns an object with motivationalMessage, primaryCTA, and secondaryCTA', () => {
    const content = getGetStartedContent();
    expect(content).toHaveProperty('motivationalMessage');
    expect(content).toHaveProperty('primaryCTA');
    expect(content).toHaveProperty('secondaryCTA');
  });

  it('primaryCTA has label and href', () => {
    const content = getGetStartedContent();
    expect(content.primaryCTA.label.trim().length).toBeGreaterThan(0);
    expect(content.primaryCTA.href.trim().length).toBeGreaterThan(0);
  });

  it('secondaryCTA has label and href', () => {
    const content = getGetStartedContent();
    expect(content.secondaryCTA.label.trim().length).toBeGreaterThan(0);
    expect(content.secondaryCTA.href.trim().length).toBeGreaterThan(0);
  });

  it('primaryCTA href is a valid URL', () => {
    const content = getGetStartedContent();
    expect(() => new URL(content.primaryCTA.href)).not.toThrow();
  });

  it('secondaryCTA href is a valid URL', () => {
    const content = getGetStartedContent();
    expect(() => new URL(content.secondaryCTA.href)).not.toThrow();
  });
});

// ============================================================
// Footer — Logo / Brand (Requirement 12.4, 12.5)
// ============================================================
describe('Footer.astro — logo and brand', () => {
  it('contains the "Kiro" brand name', () => {
    expect(footerSource).toContain('Kiro');
  });

  it('contains a logo link element', () => {
    const hasLogoLink =
      footerSource.includes('footer-logo') ||
      footerSource.includes('href="/"') ||
      footerSource.includes("href='/'");
    expect(hasLogoLink).toBe(true);
  });

  it('logo link has a valid href', () => {
    const hasValidHref =
      footerSource.includes('href="/"') ||
      footerSource.includes("href='/'") ||
      footerSource.includes('href="#"');
    expect(hasValidHref).toBe(true);
  });

  it('logo link has an aria-label for accessibility', () => {
    expect(footerSource).toContain('aria-label');
  });
});

// ============================================================
// Footer — Legal links (Requirement 12.4, 12.5)
// ============================================================
describe('Footer.astro — legal links', () => {
  it('contains "Privacidad" link', () => {
    expect(footerSource).toContain('Privacidad');
  });

  it('contains "Términos" link', () => {
    const hasTerminos =
      footerSource.includes('Términos') ||
      footerSource.includes('Terminos') ||
      footerSource.includes('términos');
    expect(hasTerminos).toBe(true);
  });

  it('legal links have valid href attributes (not empty)', () => {
    // href="#" is acceptable as a placeholder
    const hasHref =
      footerSource.includes('href="#"') ||
      footerSource.includes("href='#'") ||
      footerSource.includes('href="/privacidad"') ||
      footerSource.includes('href="/terminos"');
    expect(hasHref).toBe(true);
  });

  it('does not use tabindex="-1" on legal links', () => {
    // Ensure links are keyboard accessible
    const hasNegativeTabindex = footerSource.includes('tabindex="-1"') &&
      (footerSource.indexOf('tabindex="-1"') < footerSource.indexOf('Privacidad'));
    expect(hasNegativeTabindex).toBe(false);
  });
});

// ============================================================
// Footer — Social links (Requirement 12.5)
// ============================================================
describe('Footer.astro — social links', () => {
  it('contains GitHub link', () => {
    expect(footerSource).toContain('github.com');
  });

  it('contains Twitter/X link', () => {
    const hasTwitter =
      footerSource.includes('twitter.com') ||
      footerSource.includes('x.com');
    expect(hasTwitter).toBe(true);
  });

  it('social links use target="_blank"', () => {
    expect(footerSource).toContain('target="_blank"');
  });

  it('social links use rel="noopener noreferrer"', () => {
    expect(footerSource).toContain('rel="noopener noreferrer"');
  });

  it('social links have aria-label attributes', () => {
    // Count occurrences of aria-label — should have at least 2 (one per social link)
    const matches = footerSource.match(/aria-label/g);
    expect(matches).not.toBeNull();
    expect(matches!.length).toBeGreaterThanOrEqual(2);
  });

  it('GitHub link points to the correct URL', () => {
    expect(footerSource).toContain('https://github.com/aws/kiro');
  });

  it('Twitter link points to the correct URL', () => {
    expect(footerSource).toContain('https://twitter.com/kiro_dev');
  });
});

// ============================================================
// Footer — Copyright (Requirement 12.4)
// ============================================================
describe('Footer.astro — copyright', () => {
  it('contains copyright text with "2026"', () => {
    expect(footerSource).toContain('2026');
  });

  it('contains "Amazon Web Services" in copyright', () => {
    expect(footerSource).toContain('Amazon Web Services');
  });

  it('contains copyright symbol ©', () => {
    expect(footerSource).toContain('©');
  });

  it('contains "Todos los derechos reservados"', () => {
    const hasRights =
      footerSource.includes('Todos los derechos reservados') ||
      footerSource.toLowerCase().includes('derechos reservados');
    expect(hasRights).toBe(true);
  });
});

// ============================================================
// Footer — Semantic HTML (Requirement 12.4)
// ============================================================
describe('Footer.astro — semantic HTML', () => {
  it('uses a <footer> element', () => {
    expect(footerSource).toContain('<footer');
  });

  it('footer has role="contentinfo" or is a semantic footer', () => {
    const hasSemanticFooter =
      footerSource.includes('<footer') &&
      (footerSource.includes('role="contentinfo"') || footerSource.includes('<footer'));
    expect(hasSemanticFooter).toBe(true);
  });

  it('uses a <nav> element for legal navigation', () => {
    expect(footerSource).toContain('<nav');
  });
});
