/**
 * Lightweight SVG data URI fallback that never requires a network request
 * and prevents any infinite image error loops.
 */
export const FALLBACK_RECIPE_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">' +
  '<rect width="800" height="500" fill="%23F3ECE1"/>' +
  '<g fill="%232D6A4F" opacity="0.6" transform="translate(360, 190)">' +
  '<path d="M40 0C17.9 0 0 17.9 0 40c0 17.7 11.5 32.7 27.5 37.9v14.1h25V77.9C68.5 72.7 80 57.7 80 40c0-22.1-17.9-40-40-40z"/>' +
  '</g>' +
  '<text x="400" y="295" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="%232D6A4F" text-anchor="middle">Recipe Book</text>' +
  '<text x="400" y="325" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="%235C6765" text-anchor="middle">Fresh %26 Delicious Home Cooking</text>' +
  '</svg>';

/**
 * Reusable image error handler for <img> elements.
 * Immediately clears onerror to prevent infinite error loops.
 */
export const handleImageError = (e) => {
  if (e && e.currentTarget) {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_RECIPE_IMAGE;
  }
};
