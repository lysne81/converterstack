import { TABLE_LOCALES, type Locale } from "./config";
import { MESSAGES } from "./messages";
import { LOCALE_MESSAGES } from "./messages/locales";
import { createT, type Dictionary, type T } from "./translate";

/** One locale's messages. Server side only. */
export function getDictionary(locale: Locale): Dictionary | undefined {
  if (locale === "en") return undefined;
  const column = (TABLE_LOCALES as readonly string[]).indexOf(locale);
  if (column < 0) {
    return LOCALE_MESSAGES[locale as keyof typeof LOCALE_MESSAGES];
  }
  return Object.fromEntries(
    Object.entries(MESSAGES).map(([key, values]) => [key, values[column]]),
  );
}

export function getT(locale: Locale): T {
  return createT(getDictionary(locale));
}
