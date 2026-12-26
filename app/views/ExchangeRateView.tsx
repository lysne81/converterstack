import { Suspense } from "react";
import type { Metadata } from "next";
import CurrencyConverter from "../components/CurrencyConverter";
import ConverterSearch from "../components/ConverterSearch";
import RecentConverters from "../components/RecentConverters";
import RelatedArticles from "../components/articles/RelatedArticles";
import type { Locale } from "../lib/i18n/config";
import { pageMetadata } from "../lib/i18n/metadata";
import { getT } from "../lib/i18n/server";
import JsonLd from "./JsonLd";

export function exchangeRateMetadata(locale: Locale): Metadata {
  const t = getT(locale);
  const title = t("Exchange rates converter");
  return pageMetadata(locale, "/exchangerate", {
    title,
    description: t("Convert between world currencies using daily exchange rates."),
    shareTitle: title,
  });
}

export default function ExchangeRateView({ locale }: { locale: Locale }) {
  const t = getT(locale);
  return (
    <div className="app-bg flex flex-1 items-start justify-center px-6 pb-16 pt-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: t("Exchange rates converter"),
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          description: t(
            "Convert between world currencies using daily reference exchange rates.",
          ),
        }}
      />
      <main className="flex w-full max-w-2xl flex-col gap-6 sm:gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {t("Exchange rates converter")}
          </h1>
          <p className="hidden text-sm text-zinc-600 sm:block dark:text-zinc-400">
            {t(
              "Convert between major world currencies using daily European Central Bank reference rates.",
            )}
          </p>
        </div>

        <ConverterSearch />

        <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-8 dark:bg-zinc-900">
          <Suspense fallback={<div className="h-72" />}>
            <CurrencyConverter />
          </Suspense>
        </section>

        <RecentConverters />

        <RelatedArticles route="/exchangerate" locale={locale} />
      </main>
    </div>
  );
}
