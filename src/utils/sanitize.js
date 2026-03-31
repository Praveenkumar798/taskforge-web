/**
 * Sanitizes user input to prevent XSS attacks.
 * Strips HTML/script tags and trims whitespace.
 * @param {string} input - Raw user input.
 * @returns {string} Sanitized, safe string.
 */
export function sanitize(input) {
  if (typeof input !== "string") return "";

  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/javascript:/gi, "")
    .replace(/on\w+\s*=/gi, "")
    .trim();
}
