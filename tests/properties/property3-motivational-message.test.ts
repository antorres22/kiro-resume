// Feature: kiro-landing-page, Property 3: motivational message ≤ 20 words
// Validates: Requirement 11.4
import { getGetStartedContent } from '../../src/data/getStarted';

test('el mensaje motivacional tiene ≤ 20 palabras', () => {
  const content = getGetStartedContent();
  const wordCount = content.motivationalMessage.trim().split(/\s+/).length;
  expect(wordCount).toBeLessThanOrEqual(20);
});
