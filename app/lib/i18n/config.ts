import type { MessageKey } from "./messages";

/** Translated locales. The order matches the tuples in ./messages. */
export const LOCALES = ["de", "fr", "nb", "ja", "zh", "ar"] as const;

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
};

/** Pages that exist in every locale. Everything else is English only. */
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

/** `/browse` → `/de/browse`. Paths without a translation are returned as is. */
export function localizeHref(locale: Locale, href: string): string {
  if (locale === "en") return href;
  const [, path, suffix] = /^([^?#]*)(.*)$/.exec(href)!;
  if (!LOCALIZED_PATHS.includes(path)) return href;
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
