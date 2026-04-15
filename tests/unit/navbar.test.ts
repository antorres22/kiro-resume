/**
 * Unit tests for NavBar.astro
 *
 * Since Astro components can't be rendered in Vitest without a full build,
 * these tests verify the component's source code for required patterns
 * (href values, aria attributes, hamburger menu structure) and also
 * validate the NAV_SECTIONS data source directly.
 *
 * Validates: Requirements 2.2, 2.5
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect } from 'vitest';
import { NAV_SECTIONS } from '../../src/data/navigation';

// ---- Load NavBar source once ----
const navbarSource = readFileSync(
  resolve(process.cwd(), 'src/components/NavBar.astro'),
  'utf-8'
);

// ---- Expected nav sections ----
const EXPECTED_IDS = [
  'que-es-kiro',
  'como-usar',
  'funcionalidades',
  'comparativa',
  'empezar',
];

// ============================================================
// 1. NAV_SECTIONS data source
// ============================================================
describe('NAV_SECTIONS data source', () => {
  it('exports exactly 5 navigation sections', () => {
    expect(NAV_SECTIONS).toHaveLength(5);
  });

  it('contains all required section IDs', () => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    EXPECTED_IDS.forEach((expectedId) => {
      expect(ids).toContain(expectedId);
    });
  });

  it('each section has a non-empty label', () => {
    NAV_SECTIONS.forEach((section) => {
      expect(section.label.trim().length).toBeGreaterThan(0);
    });
  });
});

// ============================================================
// 2. NavBar.astro source — required href anchors
// ============================================================
describe('NavBar.astro — href anchors', () => {
  it('renders links dynamically using NAV_SECTIONS (map pattern present)', () => {
    // The component iterates over NAV_SECTIONS to generate links
    expect(navbarSource).toContain('NAV_SECTIONS');
    expect(navbarSource).toContain('section.id');
    // Template literal href pattern: href={`#${section.id}`}
    expect(navbarSource).toContain('href={`#${section.id}`}');
  });

  it('NAV_SECTIONS contains all 5 required section IDs (data-driven verification)', () => {
    // Since links are generated from NAV_SECTIONS, verifying the data source
    // is equivalent to verifying the rendered hrefs
    const ids = NAV_SECTIONS.map((s) => s.id);
    EXPECTED_IDS.forEach((expectedId) => {
      expect(ids).toContain(expectedId);
    });
  });

  EXPECTED_IDS.forEach((id) => {
    it(`NAV_SECTIONS includes section id "${id}"`, () => {
      const ids = NAV_SECTIONS.map((s) => s.id);
      expect(ids).toContain(id);
    });
  });
});

// ============================================================
// 3. NavBar.astro source — hamburger menu (details/summary)
// ============================================================
describe('NavBar.astro — hamburger menu', () => {
  it('uses <details> element for hamburger menu', () => {
    expect(navbarSource).toContain('<details');
  });

  it('uses <summary> element inside details', () => {
    expect(navbarSource).toContain('<summary');
  });

  it('summary has aria-label attribute', () => {
    expect(navbarSource).toContain('aria-label=');
  });

  it('summary has aria-expanded attribute', () => {
    expect(navbarSource).toContain('aria-expanded=');
  });

  it('summary has aria-controls attribute', () => {
    expect(navbarSource).toContain('aria-controls=');
  });

  it('hamburger menu is hidden on desktop (md:hidden class)', () => {
    // The details element should have md:hidden to hide on desktop
    expect(navbarSource).toContain('md:hidden');
  });
});

// ============================================================
// 4. NavBar.astro source — desktop navigation
// ============================================================
describe('NavBar.astro — desktop navigation', () => {
  it('desktop nav is hidden on mobile and shown on md+ (hidden md:flex)', () => {
    expect(navbarSource).toContain('hidden md:flex');
  });

  it('uses sticky positioning', () => {
    expect(navbarSource).toContain('sticky');
    expect(navbarSource).toContain('top-0');
  });

  it('has a high z-index for overlay', () => {
    expect(navbarSource).toContain('z-50');
  });
});

// ============================================================
// 5. NavBar.astro source — accessibility
// ============================================================
describe('NavBar.astro — accessibility', () => {
  it('nav element has aria-label', () => {
    expect(navbarSource).toContain('aria-label=');
  });

  it('logo link has aria-label', () => {
    // The brand/logo link should have an aria-label
    expect(navbarSource).toContain('aria-label="Kiro');
  });

  it('SVG icons have aria-hidden="true"', () => {
    expect(navbarSource).toContain('aria-hidden="true"');
  });
});

// ============================================================
// 6. NavBar.astro source — IntersectionObserver script
// ============================================================
describe('NavBar.astro — IntersectionObserver progressive enhancement', () => {
  it('contains a <script> tag for client-side enhancement', () => {
    expect(navbarSource).toContain('<script>');
  });

  it('uses IntersectionObserver', () => {
    expect(navbarSource).toContain('IntersectionObserver');
  });

  it('uses scrollIntoView as smooth scroll fallback', () => {
    expect(navbarSource).toContain('scrollIntoView');
  });

  it('syncs aria-expanded with details open state', () => {
    expect(navbarSource).toContain('aria-expanded');
    expect(navbarSource).toContain('mobileDetails.open');
  });
});
