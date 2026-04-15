// Feature: kiro-landing-page, Property 2: comparison notes ≤ 20 words
// Validates: Requirement 10.4
import fc from 'fast-check';
import { getComparisonDimensions } from '../../src/data/comparison';

test('todas las notas de dimensiones tienen ≤ 20 palabras', () => {
  const dimensions = getComparisonDimensions();
  fc.assert(
    fc.property(fc.constantFrom(...dimensions), (dim) => {
      const wordCount = dim.note.trim().split(/\s+/).length;
      return wordCount <= 20;
    }),
    { numRuns: 100 }
  );
});
