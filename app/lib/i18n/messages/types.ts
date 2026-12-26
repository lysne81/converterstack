import type { LOCALES } from "../config";

type Translations<T> = { [K in keyof T]: string };

/** English text → one translation per locale, in the order of `LOCALES`. */
export type Entries = Record<string, Translations<typeof LOCALES>>;
