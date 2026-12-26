import type { TABLE_LOCALES } from "../config";

type Translations<T> = { [K in keyof T]: string };

/** English text → one translation per locale, in the order of `TABLE_LOCALES`. */
export type Entries = Record<string, Translations<typeof TABLE_LOCALES>>;
