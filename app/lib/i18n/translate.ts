import type { MessageKey } from "./messages";

export type Dictionary = Partial<Record<string, string>>;

export type T = (
  key: MessageKey,
  vars?: Record<string, string | number>,
) => string;

/** Messages are keyed by their English text, so English needs no dictionary. */
export function createT(dictionary?: Dictionary): T {
  return (key, vars) => {
    const message = dictionary?.[key] ?? key;
    if (!vars) return message;
    return message.replace(/\{(\w+)\}/g, (match, name: string) =>
      name in vars ? String(vars[name]) : match,
    );
  };
}

export const englishT: T = createT();
