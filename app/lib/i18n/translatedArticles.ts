/** Articles that have a translation, per locale. Add the slug here first; TypeScript then asks for the text. */
export const TRANSLATED_ARTICLES = {
  nb: [
    "how-time-zones-work-utc-dst",
    "celsius-fahrenheit-formula-and-history",
    "metric-vs-imperial-why-the-us-is-different",
    "baking-conversions-cups-tablespoons-grams",
    "mass-vs-weight-kg-lb-oz-explained",
    "acres-hectares-square-meters-land-area-guide",
    "horsepower-vs-kilowatts-engine-power-explained",
    "calories-vs-joules-energy-units-explained",
    "bar-psi-pascal-pressure-units-explained",
    "knots-mph-kmh-speed-units-explained",
    "history-of-the-metric-system",
  ],
  de: [
    "how-time-zones-work-utc-dst",
    "celsius-fahrenheit-formula-and-history",
    "metric-vs-imperial-why-the-us-is-different",
    "baking-conversions-cups-tablespoons-grams",
    "mass-vs-weight-kg-lb-oz-explained",
    "acres-hectares-square-meters-land-area-guide",
    "horsepower-vs-kilowatts-engine-power-explained",
    "calories-vs-joules-energy-units-explained",
    "bar-psi-pascal-pressure-units-explained",
    "knots-mph-kmh-speed-units-explained",
    "history-of-the-metric-system",
  ],
} as const satisfies Record<string, readonly string[]>;
