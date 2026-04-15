// Feature: kiro-landing-page, Property 7: comparison table has ≥ 8 dimensions
// Validates: Requirement 10.1
import { getComparisonDimensions } from '../../src/data/comparison';

test('la tabla comparativa tiene al menos 8 dimensiones', () => {
  const dimensions = getComparisonDimensions();
  expect(dimensions.length).toBeGreaterThanOrEqual(8);
});
