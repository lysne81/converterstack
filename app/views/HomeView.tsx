import { Suspense } from "react";
import type { Metadata } from "next";
import HomeConverter from "../components/HomeConverter";
import PopularConverters from "../components/PopularConverters";
import RecentConverters from "../components/RecentConverters";
import ConverterSearch from "../components/ConverterSearch";
import type { Locale } from "../lib/i18n/config";
import { pageMetadata } from "../lib/i18n/metadata";
import { getT } from "../lib/i18n/server";

export function homeMetadata(locale: Locale): Metadata {
  const t = getT(locale);
  const title = t("ConverterStack — Unit, Exchange Rate & Time Zone Converter");
  return {
    ...pageMetadata(locale, "/", {
      description: t(
        "ConverterStack is a fast, free converter for length, mass, temperature and more, plus daily exchange rates and time zones. Convert instantly as you type, copy results, and switch between light and dark mode.",
      ),
      shareTitle: title,
    }),
    title: { absolute: title },
  };
}

export default function HomeView({ locale }: { locale: Locale }) {
  const t = getT(locale);
  return (
    <div className="app-bg flex flex-1 items-start justify-center px-6 pb-16 pt-6">
      <main className="flex w-full max-w-2xl flex-col gap-8">
        <p className="hidden text-zinc-600 sm:block dark:text-zinc-400">
          {t(
            "Fast, live conversions for units, files, exchange rates, time zones and more.",
          )}
        </p>

        <ConverterSearch />

        <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
          <Suspense fallback={<div className="h-80" />}>
            <HomeConverter />
          </Suspense>
        </section>

        <RecentConverters />

        <PopularConverters locale={locale} />
      </main>
    </div>
  );
}
