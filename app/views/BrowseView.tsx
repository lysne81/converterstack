import Link from "next/link";
import type { Metadata } from "next";
import ConverterBrowser from "../components/ConverterBrowser";
import ConverterSearch from "../components/ConverterSearch";
import { localizeHref, type Locale } from "../lib/i18n/config";
import { pageMetadata } from "../lib/i18n/metadata";
import { getT } from "../lib/i18n/server";

export function browseMetadata(locale: Locale): Metadata {
  const t = getT(locale);
  const title = t("Browse all converters");
  return pageMetadata(locale, "/browse", {
    title,
    description: t("Browse every available unit converter by category."),
    shareTitle: title,
  });
}

export default function BrowseView({ locale }: { locale: Locale }) {
  const t = getT(locale);
  return (
    <div className="app-bg flex flex-1 items-start justify-center px-6 pb-16 pt-6">
      <main className="flex w-full max-w-2xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <Link
            href={localizeHref(locale, "/")}
            className="text-sm text-zinc-500 hover:underline dark:text-zinc-400"
          >
            <span aria-hidden className="inline-block rtl:-scale-x-100">
              ←
            </span>{" "}
            {t("Home")}
          </Link>
          <h1 className="text-3xl font-semibold tracking-tight">
            {t("All converters")}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            {t("Browse every converter by category.")}
          </p>
        </header>

        <ConverterSearch />

        <ConverterBrowser />
      </main>
    </div>
  );
}
