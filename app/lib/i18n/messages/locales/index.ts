import type { FILE_LOCALES } from "../../config";
import type { MessageKey } from "..";

export const LOCALE_MESSAGES: Record<
  (typeof FILE_LOCALES)[number],
  Record<MessageKey, string>
> = {};
