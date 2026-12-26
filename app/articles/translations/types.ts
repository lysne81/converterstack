import type { TRANSLATED_ARTICLES } from "../../lib/i18n/translatedArticles";
import type { ArticleDefinition } from "../articles";

export type ArticleTranslation = Pick<
  ArticleDefinition,
  "title" | "description" | "faq" | "howTo" | "content"
>;

export type TranslationsFor<L extends keyof typeof TRANSLATED_ARTICLES> = Record<
  (typeof TRANSLATED_ARTICLES)[L][number],
  ArticleTranslation
>;
