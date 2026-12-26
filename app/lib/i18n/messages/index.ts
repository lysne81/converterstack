import { COMMON_MESSAGES } from "./common";
import { FILE_MESSAGES } from "./files";
import { PAGE_MESSAGES } from "./pages";
import type { Entries } from "./types";
import { UNIT_MESSAGES } from "./units";

export const MESSAGES = {
  ...UNIT_MESSAGES,
  ...COMMON_MESSAGES,
  ...FILE_MESSAGES,
  ...PAGE_MESSAGES,
} satisfies Entries;

export type MessageKey = keyof typeof MESSAGES;
