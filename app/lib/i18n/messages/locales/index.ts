import { RU } from "./ru";
import { IT } from "./it";
import { ES_AR } from "./es-ar";
import { ES } from "./es";
import type { FILE_LOCALES } from "../../config";
import type { MessageKey } from "..";

export const LOCALE_MESSAGES: Record<
  (typeof FILE_LOCALES)[number],
  Record<MessageKey, string>
> = {
  es: ES,
  "es-ar": ES_AR,
  it: IT,
  ru: RU,
};
