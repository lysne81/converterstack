import type { Locale } from "../lib/i18n/config";
import {
  getArticle,
  getPublishedArticles,
  type ArticleDefinition,
} from "./articles";
import { NB_ARTICLES } from "./translations/nb";
import { DE_ARTICLES } from "./translations/de";
import { FR_ARTICLES } from "./translations/fr";
import { JA_ARTICLES } from "./translations/ja";
import { ZH_ARTICLES } from "./translations/zh";
import { AR_ARTICLES } from "./translations/ar";
import { ES_ARTICLES } from "./translations/es";
import { ES_AR_ARTICLES } from "./translations/es-ar";
import { IT_ARTICLES } from "./translations/it";
import { RU_ARTICLES } from "./translations/ru";
import { PT_ARTICLES } from "./translations/pt";
import { PT_BR_ARTICLES } from "./translations/pt-br";
import { HI_ARTICLES } from "./translations/hi";
import type { ArticleTranslation } from "./translations/types";

const TRANSLATIONS: Partial<Record<Locale, Record<string, ArticleTranslation>>> = {
  nb: NB_ARTICLES,
  de: DE_ARTICLES,
  fr: FR_ARTICLES,
  ja: JA_ARTICLES,
  zh: ZH_ARTICLES,
  ar: AR_ARTICLES,
  es: ES_ARTICLES,
  "es-ar": ES_AR_ARTICLES,
  it: IT_ARTICLES,
  ru: RU_ARTICLES,
  pt: PT_ARTICLES,
  "pt-br": PT_BR_ARTICLES,
  hi: HI_ARTICLES,
};

export type LocalizedArticle = ArticleDefinition & {
  /** The language the text is in: English when there is no translation. */
  locale: Locale;
};

export function localizeArticle(
  article: ArticleDefinition,
  locale: Locale,
): LocalizedArticle {
  const translation = TRANSLATIONS[locale]?.[article.slug];
  return translation
    ? { ...article, ...translation, locale }
    : { ...article, locale: "en" };
}

export function getLocalizedArticle(
  slug: string,
  locale: Locale,
): LocalizedArticle | undefined {
  const article = getArticle(slug);
  return article && localizeArticle(article, locale);
}

export function getLocalizedArticles(locale: Locale): LocalizedArticle[] {
  return getPublishedArticles().map((article) => localizeArticle(article, locale));
}
