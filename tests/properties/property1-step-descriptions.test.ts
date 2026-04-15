// Feature: kiro-landing-page, Property 1: step descriptions ≤ 40 words
// Validates: Requirement 4.3
import fc from 'fast-check';
import { getOnboardingSteps } from '../../src/data/onboarding';

test('todas las descripciones de pasos tienen ≤ 40 palabras', () => {
  const steps = getOnboardingSteps();
  fc.assert(
    fc.property(fc.constantFrom(...steps), (step) => {
      const wordCount = step.description.trim().split(/\s+/).length;
      return wordCount <= 40;
    }),
    { numRuns: 100 }
  );
});
