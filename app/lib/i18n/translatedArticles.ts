/** Articles that have a translation, per locale. Add the slug here first; TypeScript then asks for the text. */
export const TRANSLATED_ARTICLES = {
  nb: ["celsius-fahrenheit-formula-and-history"],
} as const satisfies Record<string, readonly string[]>;
