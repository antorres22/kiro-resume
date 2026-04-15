/**
 * dom-helpers.ts
 * Utilidades para extraer elementos del HTML generado (dist/index.html).
 * Usadas en pruebas de propiedades para verificar accesibilidad.
 *
 * Requisitos: 12.3, 12.5
 */

import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

/**
 * Lee el HTML generado desde dist/index.html.
 * Devuelve null si el archivo no existe.
 */
function readBuiltHtml(): string | null {
  const distPath = join(process.cwd(), 'dist', 'index.html');
  if (!existsSync(distPath)) {
    return null;
  }
  return readFileSync(distPath, 'utf-8');
}

/**
 * Extrae todos los elementos <img> del HTML generado.
 * Usada en pruebas de propiedades para verificar el atributo alt.
 *
 * Requisito 12.3
 */
export async function getAllImages(): Promise<Array<{ alt: string | undefined; src: string }>> {
  const html = readBuiltHtml();
  if (!html) {
    return [];
  }

  const images: Array<{ alt: string | undefined; src: string }> = [];

  // Regex para encontrar elementos <img> con sus atributos
  const imgRegex = /<img\b([^>]*?)(?:\/>|>)/gi;
  let match: RegExpExecArray | null;

  while ((match = imgRegex.exec(html)) !== null) {
    const attrs = match[1];

    // Extraer atributo src
    const srcMatch = /\bsrc\s*=\s*(?:"([^"]*?)"|'([^']*?)'|([^\s>]*))/i.exec(attrs);
    const src = srcMatch ? (srcMatch[1] ?? srcMatch[2] ?? srcMatch[3] ?? '') : '';

    // Extraer atributo alt
    const altMatch = /\balt\s*=\s*(?:"([^"]*?)"|'([^']*?)'|([^\s>]*))/i.exec(attrs);
    const alt = altMatch ? (altMatch[1] ?? altMatch[2] ?? altMatch[3] ?? '') : undefined;

    images.push({ alt, src });
  }

  return images;
}

/**
 * Extrae todos los elementos interactivos del HTML generado.
 * Elementos: <a>, <button>, <input>, <select>, <textarea>
 * Usada en pruebas de propiedades para verificar accesibilidad por teclado.
 *
 * Requisito 12.5
 */
export async function getAllInteractiveElements(): Promise<Array<{
  tagName: string;
  tabIndex: number;
  style: { display: string; visibility: string };
  href?: string;
}>> {
  const html = readBuiltHtml();
  if (!html) {
    return [];
  }

  const elements: Array<{
    tagName: string;
    tabIndex: number;
    style: { display: string; visibility: string };
    href?: string;
  }> = [];

  // Tags interactivos a buscar
  const interactiveTags = ['a', 'button', 'input', 'select', 'textarea'];

  for (const tag of interactiveTags) {
    // Regex para encontrar la etiqueta de apertura del elemento
    const tagRegex = new RegExp(`<${tag}\\b([^>]*?)(?:\\/>|>)`, 'gi');
    let match: RegExpExecArray | null;

    while ((match = tagRegex.exec(html)) !== null) {
      const attrs = match[1];

      // Omitir elementos con aria-hidden="true" — son decorativos y no deben ser accesibles
      const ariaHiddenMatch = /\baria-hidden\s*=\s*(?:"true"|'true'|true)/i.exec(attrs);
      if (ariaHiddenMatch) {
        continue;
      }

      // Extraer tabindex
      const tabIndexMatch = /\btabindex\s*=\s*(?:"([^"]*?)"|'([^']*?)'|(-?\d+))/i.exec(attrs);
      let tabIndex = 0; // Por defecto, los elementos interactivos tienen tabIndex 0
      if (tabIndexMatch) {
        const rawValue = tabIndexMatch[1] ?? tabIndexMatch[2] ?? tabIndexMatch[3] ?? '0';
        tabIndex = parseInt(rawValue, 10);
        if (isNaN(tabIndex)) tabIndex = 0;
      }

      // Extraer estilos inline
      const styleMatch = /\bstyle\s*=\s*(?:"([^"]*?)"|'([^']*?)')/i.exec(attrs);
      const styleStr = styleMatch ? (styleMatch[1] ?? styleMatch[2] ?? '') : '';

      // Extraer display del estilo inline
      const displayMatch = /\bdisplay\s*:\s*([^;]+)/i.exec(styleStr);
      const display = displayMatch ? displayMatch[1].trim() : '';

      // Extraer visibility del estilo inline
      const visibilityMatch = /\bvisibility\s*:\s*([^;]+)/i.exec(styleStr);
      const visibility = visibilityMatch ? visibilityMatch[1].trim() : '';

      // Extraer href (solo para <a>)
      let href: string | undefined;
      if (tag === 'a') {
        const hrefMatch = /\bhref\s*=\s*(?:"([^"]*?)"|'([^']*?)'|([^\s>]*))/i.exec(attrs);
        href = hrefMatch ? (hrefMatch[1] ?? hrefMatch[2] ?? hrefMatch[3] ?? '') : undefined;
      }

      elements.push({
        tagName: tag,
        tabIndex,
        style: { display, visibility },
        ...(href !== undefined ? { href } : {}),
      });
    }
  }

  return elements;
}
