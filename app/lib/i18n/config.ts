import type { MessageKey } from "./messages";
import { TRANSLATED_ARTICLES } from "./translatedArticles";

/** Locales translated in the shared message tables. The order matches their tuples. */
export const TABLE_LOCALES = ["de", "fr", "nb", "ja", "zh", "ar"] as const;

/** Locales with a dictionary of their own in ./messages/locales. */
export const FILE_LOCALES = ["es", "es-ar", "it", "ru", "pt", "pt-br", "hi"] as const;

export const LOCALES = [...TABLE_LOCALES, ...FILE_LOCALES] as const;

export type Locale = "en" | (typeof LOCALES)[number];

export const ALL_LOCALES: readonly Locale[] = ["en", ...LOCALES];

export const LOCALE_INFO: Record<
  Locale,
  { name: string; lang: string; intl: string; dir: "ltr" | "rtl"; og: string; flag: string }
> = {
  en: { name: "English", lang: "en", intl: "en-US", dir: "ltr", og: "en_US", flag: "us" },
  de: { name: "Deutsch", lang: "de", intl: "de-DE", dir: "ltr", og: "de_DE", flag: "de" },
  fr: { name: "Français", lang: "fr", intl: "fr-FR", dir: "ltr", og: "fr_FR", flag: "fr" },
  nb: { name: "Norsk bokmål", lang: "nb", intl: "nb-NO", dir: "ltr", og: "nb_NO", flag: "no" },
  ja: { name: "日本語", lang: "ja", intl: "ja-JP", dir: "ltr", og: "ja_JP", flag: "jp" },
  zh: { name: "简体中文", lang: "zh-Hans", intl: "zh-CN", dir: "ltr", og: "zh_CN", flag: "cn" },
  // Latin digits, to match what number inputs accept.
  ar: { name: "العربية", lang: "ar", intl: "ar-u-nu-latn", dir: "rtl", og: "ar_AR", flag: "sa" },
  es: { name: "Español (España)", lang: "es", intl: "es-ES", dir: "ltr", og: "es_ES", flag: "es" },
  "es-ar": { name: "Español (Argentina)", lang: "es-AR", intl: "es-AR", dir: "ltr", og: "es_AR", flag: "ar" },
  it: { name: "Italiano", lang: "it", intl: "it-IT", dir: "ltr", og: "it_IT", flag: "it" },
  ru: { name: "Русский", lang: "ru", intl: "ru-RU", dir: "ltr", og: "ru_RU", flag: "ru" },
  pt: { name: "Português (Portugal)", lang: "pt", intl: "pt-PT", dir: "ltr", og: "pt_PT", flag: "pt" },
  "pt-br": { name: "Português (Brasil)", lang: "pt-BR", intl: "pt-BR", dir: "ltr", og: "pt_BR", flag: "br" },
  hi: { name: "हिन्दी", lang: "hi", intl: "hi-IN", dir: "ltr", og: "hi_IN", flag: "in" },
};

/** Pages that exist in every locale. Articles depend on TRANSLATED_ARTICLES; the rest is English only. */
export const LOCALIZED_PATHS: readonly string[] = [
  "/",
  "/browse",
  "/timezone",
  "/exchangerate",
  "/files",
  "/files/merge-pdf",
  "/about",
];

export function isLocale(value: string): value is (typeof LOCALES)[number] {
  return (LOCALES as readonly string[]).includes(value);
}

/** Locales that have at least one translated article, and so an article index. */
export function articleLocales(): (keyof typeof TRANSLATED_ARTICLES)[] {
  return Object.keys(TRANSLATED_ARTICLES) as (keyof typeof TRANSLATED_ARTICLES)[];
}

export function hasTranslation(locale: Locale, path: string): boolean {
  if (locale === "en" || LOCALIZED_PATHS.includes(path)) return true;
  const slugs: readonly string[] | undefined =
    TRANSLATED_ARTICLES[locale as keyof typeof TRANSLATED_ARTICLES];
  if (!slugs) return false;
  return path === "/articles" || slugs.some((slug) => path === `/articles/${slug}`);
}

/** `/browse` → `/de/browse`. Paths without a translation are returned as is. */
export function localizeHref(locale: Locale, href: string): string {
  if (locale === "en") return href;
  const [, path, suffix] = /^([^?#]*)(.*)$/.exec(href)!;
  if (!hasTranslation(locale, path)) return href;
  return `/${locale}${path === "/" ? "" : path}${suffix}`;
}

/** The English path behind a possibly localized pathname. */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : pathname;
}

export function localeStaticParams(): { slug: string }[] {
  return LOCALES.map((slug) => ({ slug }));
}

export type { MessageKey };
