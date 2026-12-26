import { LOCALES, type Locale } from "./config";
import { MESSAGES } from "./messages";
import { createT, type Dictionary, type T } from "./translate";

/** One locale's column of the message table. Server side only. */
export function getDictionary(locale: Locale): Dictionary | undefined {
  if (locale === "en") return undefined;
  const column = LOCALES.indexOf(locale);
  return Object.fromEntries(
    Object.entries(MESSAGES).map(([key, values]) => [key, values[column]]),
  );
}

export function getT(locale: Locale): T {
  return createT(getDictionary(locale));
}
