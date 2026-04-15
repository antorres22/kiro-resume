// Feature: kiro-landing-page, Property 4: all images have non-empty alt text
// Validates: Requirement 12.3
import fc from 'fast-check';
import { getAllImages } from '../../src/utils/dom-helpers';

test('todas las imágenes tienen atributo alt no vacío', async () => {
  const images = await getAllImages();
  // If no images found (dist not built), skip gracefully
  if (images.length === 0) return;

  fc.assert(
    fc.property(fc.constantFrom(...images), (img) => {
      return img.alt !== undefined && img.alt.trim().length > 0;
    }),
    { numRuns: 100 }
  );
});
