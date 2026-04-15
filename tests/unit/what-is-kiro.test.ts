/**
 * Unit tests for WhatIsKiro.astro
 *
 * Reads the component source and verifies structural and content requirements:
 * - id="que-es-kiro" anchor for nav links
 * - Mentions of Autopilot mode
 * - Mentions of Supervised / Supervisado mode
 * - Presence of a <picture> element for the interface screenshot
 *
 * Validates: Requirements 3.1, 3.3
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, beforeAll } from 'vitest';

// ---- Load WhatIsKiro source once ----
let source: string;

beforeAll(() => {
  source = readFileSync(
    resolve(process.cwd(), 'src/components/WhatIsKiro.astro'),
    'utf-8'
  );
});

// ============================================================
// 1. Section anchor ID (Requirement 3.1)
// ============================================================
describe('WhatIsKiro.astro — section anchor', () => {
  it('contains id="que-es-kiro" on the section element', () => {
    expect(source).toContain('id="que-es-kiro"');
  });
});

// ============================================================
// 2. Autopilot mode (Requirement 3.3)
// ============================================================
describe('WhatIsKiro.astro — Autopilot mode', () => {
  it('mentions Autopilot (or Autopilot_Mode or autopilot)', () => {
    const hasAutopilot =
      source.includes('Autopilot') ||
      source.includes('Autopilot_Mode') ||
      source.includes('autopilot');
    expect(hasAutopilot).toBe(true);
  });
});

// ============================================================
// 3. Supervised mode (Requirement 3.3)
// ============================================================
describe('WhatIsKiro.astro — Supervised mode', () => {
  it('mentions Supervisado or Supervised', () => {
    const hasSupervised =
      source.includes('Supervisado') ||
      source.includes('supervisado') ||
      source.includes('Supervised');
    expect(hasSupervised).toBe(true);
  });
});

// ============================================================
// 4. Picture element for interface screenshot (Requirement 3.4, 12.3)
// ============================================================
describe('WhatIsKiro.astro — picture element', () => {
  it('contains a <picture> element', () => {
    expect(source).toContain('<picture>');
  });

  it('uses /images/kiro-interface.webp as WebP source', () => {
    expect(source).toContain('/images/kiro-interface.webp');
  });

  it('uses /images/kiro-interface.png as PNG fallback', () => {
    expect(source).toContain('/images/kiro-interface.png');
  });

  it('image has loading="lazy" attribute', () => {
    expect(source).toContain('loading="lazy"');
  });

  it('image has a non-empty alt attribute', () => {
    // Match alt="..." with non-empty content
    const altMatch = source.match(/alt="([^"]+)"/);
    expect(altMatch).not.toBeNull();
    expect(altMatch![1].trim().length).toBeGreaterThan(0);
  });
});

// ============================================================
// 5. Structured workflows (Requirement 3.2)
// ============================================================
describe('WhatIsKiro.astro — structured workflows', () => {
  it('mentions Specs', () => {
    expect(source).toContain('Specs');
  });

  it('mentions Hooks', () => {
    expect(source).toContain('Hooks');
  });

  it('mentions Steering', () => {
    expect(source).toContain('Steering');
  });
});

// ============================================================
// 6. VS Code / IDE description (Requirement 3.1)
// ============================================================
describe('WhatIsKiro.astro — IDE description', () => {
  it('mentions VS Code', () => {
    expect(source).toContain('VS Code');
  });
});
