// Feature: kiro-landing-page, Property 6: no horizontal overflow at any width [320, 2560]
// Validates: Requirement 12.6
import fc from 'fast-check';
import { checkHorizontalOverflow } from '../../src/utils/responsive-helpers';

test('no hay desbordamiento horizontal en ningún ancho entre 320 y 2560 px', async () => {
  await fc.assert(
    fc.asyncProperty(fc.integer({ min: 320, max: 2560 }), async (width) => {
      const hasOverflow = await checkHorizontalOverflow(width);
      return !hasOverflow;
    }),
    { numRuns: 100 }
  );
}, 30000); // 30s timeout for async property test
