/**
 * Unit tests for FeatureMCP.astro and FeatureAgent.astro
 *
 * Reads each component source and verifies structural and content requirements.
 *
 * FeatureMCP:
 * - id="mcp" anchor (Requirement 8.1)
 * - Lists at least 3 integrations: databases, APIs, cloud services (Requirement 8.3)
 * - Contains a <pre> and <code> element for the config example (Requirement 8.4)
 * - Contains an external link to the MCP registry (Requirement 8.5)
 *
 * FeatureAgent:
 * - id="agente" anchor (Requirement 9.1)
 * - Mentions Autopilot mode (Requirement 9.3)
 * - Mentions Supervised / Supervisado mode (Requirement 9.4)
 * - Mentions switching modes (Requirement 9.6)
 * - Mentions agent capabilities: leer/read, escribir/write, ejecutar/run, buscar/search (Requirement 9.2)
 *
 * Validates: Requirements 8.3, 8.5, 9.3, 9.4, 9.6
 */

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, beforeAll } from 'vitest';

// ============================================================
// Load component sources once
// ============================================================
let mcpSource: string;
let agentSource: string;

beforeAll(() => {
  mcpSource = readFileSync(
    resolve(process.cwd(), 'src/components/FeatureMCP.astro'),
    'utf-8'
  );
  agentSource = readFileSync(
    resolve(process.cwd(), 'src/components/FeatureAgent.astro'),
    'utf-8'
  );
});

// ============================================================
// FeatureMCP tests
// ============================================================
describe('FeatureMCP.astro — section anchor (Requirement 8.1)', () => {
  it('contains id="mcp" on the section element', () => {
    expect(mcpSource).toContain('id="mcp"');
  });
});

describe('FeatureMCP.astro — integrations list (Requirement 8.3)', () => {
  it('mentions databases (base, datos, or database)', () => {
    const hasDatabases =
      mcpSource.toLowerCase().includes('base') ||
      mcpSource.toLowerCase().includes('datos') ||
      mcpSource.toLowerCase().includes('database');
    expect(hasDatabases).toBe(true);
  });

  it('mentions APIs (API or api)', () => {
    const hasAPIs =
      mcpSource.includes('API') ||
      mcpSource.toLowerCase().includes('api');
    expect(hasAPIs).toBe(true);
  });

  it('mentions cloud services (cloud or nube)', () => {
    const hasCloud =
      mcpSource.toLowerCase().includes('cloud') ||
      mcpSource.toLowerCase().includes('nube');
    expect(hasCloud).toBe(true);
  });

  it('lists at least 3 distinct integration categories', () => {
    const hasDatabases =
      mcpSource.toLowerCase().includes('base') ||
      mcpSource.toLowerCase().includes('datos') ||
      mcpSource.toLowerCase().includes('database');
    const hasAPIs =
      mcpSource.includes('API') ||
      mcpSource.toLowerCase().includes('api');
    const hasCloud =
      mcpSource.toLowerCase().includes('cloud') ||
      mcpSource.toLowerCase().includes('nube');

    const count = [hasDatabases, hasAPIs, hasCloud].filter(Boolean).length;
    expect(count).toBeGreaterThanOrEqual(3);
  });
});

describe('FeatureMCP.astro — config code block (Requirement 8.4)', () => {
  it('contains a <pre> element', () => {
    expect(mcpSource).toContain('<pre');
  });

  it('contains a <code> element', () => {
    expect(mcpSource).toContain('<code');
  });

  it('shows an MCP server configuration example', () => {
    const hasMcpServers =
      mcpSource.includes('mcpServers') ||
      mcpSource.includes('mcp-config') ||
      mcpSource.includes('mcp_servers');
    expect(hasMcpServers).toBe(true);
  });
});

describe('FeatureMCP.astro — external MCP registry link (Requirement 8.5)', () => {
  it('contains a link to modelcontextprotocol.io or mcp.io', () => {
    const hasMcpLink =
      mcpSource.includes('modelcontextprotocol.io') ||
      mcpSource.includes('mcp.io');
    expect(hasMcpLink).toBe(true);
  });

  it('the MCP link opens in a new tab (target="_blank")', () => {
    expect(mcpSource).toContain('target="_blank"');
  });

  it('the MCP link has rel="noopener noreferrer" for security', () => {
    expect(mcpSource).toContain('rel="noopener noreferrer"');
  });
});

// ============================================================
// FeatureAgent tests
// ============================================================
describe('FeatureAgent.astro — section anchor (Requirement 9.1)', () => {
  it('contains id="agente" on the section element', () => {
    expect(agentSource).toContain('id="agente"');
  });
});

describe('FeatureAgent.astro — Autopilot mode (Requirement 9.3)', () => {
  it('mentions Autopilot or autopilot', () => {
    const hasAutopilot =
      agentSource.includes('Autopilot') ||
      agentSource.toLowerCase().includes('autopilot');
    expect(hasAutopilot).toBe(true);
  });

  it('describes Autopilot as executing without user confirmation', () => {
    const hasAutonomousDesc =
      agentSource.toLowerCase().includes('sin solicitar') ||
      agentSource.toLowerCase().includes('sin confirmación') ||
      agentSource.toLowerCase().includes('sin confirmacion') ||
      agentSource.toLowerCase().includes('without') ||
      agentSource.toLowerCase().includes('autónoma') ||
      agentSource.toLowerCase().includes('autonoma');
    expect(hasAutonomousDesc).toBe(true);
  });
});

describe('FeatureAgent.astro — Supervised mode (Requirement 9.4)', () => {
  it('mentions Supervisado or Supervised', () => {
    const hasSupervised =
      agentSource.includes('Supervisado') ||
      agentSource.includes('supervisado') ||
      agentSource.includes('Supervised') ||
      agentSource.includes('supervised');
    expect(hasSupervised).toBe(true);
  });

  it('describes Supervised as requiring user approval', () => {
    const hasApprovalDesc =
      agentSource.toLowerCase().includes('aprobación') ||
      agentSource.toLowerCase().includes('aprobacion') ||
      agentSource.toLowerCase().includes('approval') ||
      agentSource.toLowerCase().includes('confirma');
    expect(hasApprovalDesc).toBe(true);
  });
});

describe('FeatureAgent.astro — mode switching (Requirement 9.6)', () => {
  it('mentions switching modes (cambiar or switch)', () => {
    const hasSwitching =
      agentSource.toLowerCase().includes('cambiar') ||
      agentSource.toLowerCase().includes('switch') ||
      agentSource.toLowerCase().includes('cambio');
    expect(hasSwitching).toBe(true);
  });

  it('explains that mode can be changed at any time', () => {
    const hasAnyTime =
      agentSource.toLowerCase().includes('cualquier momento') ||
      agentSource.toLowerCase().includes('any time') ||
      agentSource.toLowerCase().includes('anytime') ||
      agentSource.toLowerCase().includes('en cualquier');
    expect(hasAnyTime).toBe(true);
  });
});

describe('FeatureAgent.astro — agent capabilities (Requirement 9.2)', () => {
  it('mentions reading files (leer or read)', () => {
    const hasRead =
      agentSource.toLowerCase().includes('leer') ||
      agentSource.toLowerCase().includes('read');
    expect(hasRead).toBe(true);
  });

  it('mentions writing code (escribir or write)', () => {
    const hasWrite =
      agentSource.toLowerCase().includes('escribir') ||
      agentSource.toLowerCase().includes('write');
    expect(hasWrite).toBe(true);
  });

  it('mentions running commands (ejecutar or run)', () => {
    const hasRun =
      agentSource.toLowerCase().includes('ejecutar') ||
      agentSource.toLowerCase().includes('run');
    expect(hasRun).toBe(true);
  });

  it('mentions searching the web (buscar or search)', () => {
    const hasSearch =
      agentSource.toLowerCase().includes('buscar') ||
      agentSource.toLowerCase().includes('search');
    expect(hasSearch).toBe(true);
  });

  it('mentions all four capabilities', () => {
    const hasRead = agentSource.toLowerCase().includes('leer') || agentSource.toLowerCase().includes('read');
    const hasWrite = agentSource.toLowerCase().includes('escribir') || agentSource.toLowerCase().includes('write');
    const hasRun = agentSource.toLowerCase().includes('ejecutar') || agentSource.toLowerCase().includes('run');
    const hasSearch = agentSource.toLowerCase().includes('buscar') || agentSource.toLowerCase().includes('search');

    const count = [hasRead, hasWrite, hasRun, hasSearch].filter(Boolean).length;
    expect(count).toBe(4);
  });
});

describe('FeatureAgent.astro — visual comparison (Requirement 9.5)', () => {
  it('contains a side-by-side or comparison layout for the two modes', () => {
    const hasComparison =
      agentSource.includes('modes-grid') ||
      agentSource.includes('mode-card') ||
      agentSource.includes('comparison') ||
      agentSource.includes('comparaci');
    expect(hasComparison).toBe(true);
  });
});
