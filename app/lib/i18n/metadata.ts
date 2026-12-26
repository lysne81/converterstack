import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL } from "../site";
import {
  ALL_LOCALES,
  LOCALE_INFO,
  localizeHref,
  type Locale,
} from "./config";

export function localizedUrl(locale: Locale, path: string): string {
  const localized = localizeHref(locale, path);
  return localized === "/" ? SITE_URL : `${SITE_URL}${localized}`;
}

/** `hreflang` map for a page that exists in every locale. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(
      ALL_LOCALES.map((l) => [LOCALE_INFO[l].lang, localizedUrl(l, path)]),
    ),
    "x-default": localizedUrl("en", path),
  };
}

export function pageMetadata(
  locale: Locale,
  path: string,
  {
    title,
    description,
    shareTitle,
  }: { title?: string; description: string; shareTitle: string },
): Metadata {
  const canonical = localizedUrl(locale, path);
  return {
    ...(title && { title }),
    description,
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: "ConverterStack",
      locale: LOCALE_INFO[locale].og,
      url: canonical,
      title: shareTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary",
      title: shareTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
