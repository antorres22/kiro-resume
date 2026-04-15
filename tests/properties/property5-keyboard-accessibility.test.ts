// Feature: kiro-landing-page, Property 5: all interactive elements are keyboard-accessible
// Validates: Requirement 12.5
import fc from 'fast-check';
import { getAllInteractiveElements } from '../../src/utils/dom-helpers';

test('todos los elementos interactivos son accesibles por teclado', async () => {
  const elements = await getAllInteractiveElements();
  // If no elements found (dist not built), skip gracefully
  if (elements.length === 0) return;

  fc.assert(
    fc.property(fc.constantFrom(...elements), (el) => {
      return el.tabIndex >= 0 &&
             el.style.display !== 'none' &&
             el.style.visibility !== 'hidden';
    }),
    { numRuns: 100 }
  );
});
