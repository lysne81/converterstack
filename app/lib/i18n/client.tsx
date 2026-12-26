"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { LOCALE_INFO, localizeHref, type Locale } from "./config";
import { createT, englishT, type Dictionary, type T } from "./translate";

type I18n = {
  locale: Locale;
  t: T;
  href: (path: string) => string;
  /** BCP 47 tag for `Intl` formatters. */
  intl: string;
};

const I18nContext = createContext<I18n>({
  locale: "en",
  t: englishT,
  href: (path) => path,
  intl: "en-US",
});

export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages?: Dictionary;
  children: ReactNode;
}) {
  const value = useMemo<I18n>(
    () => ({
      locale,
      t: createT(messages),
      href: (path) => localizeHref(locale, path),
      intl: LOCALE_INFO[locale].intl,
    }),
    [locale, messages],
  );
  return <I18nContext value={value}>{children}</I18nContext>;
}

export function useI18n(): I18n {
  return useContext(I18nContext);
}
