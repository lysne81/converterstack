import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "../globals.css";
import { I18nProvider } from "../lib/i18n/client";
import { LOCALE_INFO, type Locale } from "../lib/i18n/config";
import { getDictionary } from "../lib/i18n/server";
import { THEME_INIT_SCRIPT } from "../lib/theme";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import ThemeSync from "./ThemeSync";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** The document shell shared by the English and the localized root layouts. */
export default function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const { lang, dir } = LOCALE_INFO[locale];
  return (
    <html
      lang={lang}
      dir={dir}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <I18nProvider locale={locale} messages={getDictionary(locale)}>
          <ThemeSync />
          <SiteHeader />
          {children}
          <SiteFooter locale={locale} />
        </I18nProvider>
      </body>
    </html>
  );
}
