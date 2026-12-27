import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import PairSelector from "../components/PairSelector";
import ConverterSearch from "../components/ConverterSearch";
import ReferenceTable from "../components/ReferenceTable";
import ConverterCard from "../components/ConverterCard";
import RecentConverters from "../components/RecentConverters";
import SectionHeading from "../components/SectionHeading";
import RelatedArticles from "../components/articles/RelatedArticles";
import UnitDefinitionLinks from "../components/definitions/UnitDefinitionLinks";
import { CategoryIcon, KIND_STYLE } from "../components/ConverterIcons";
import {
  describeConversion,
  exampleFor,
  getConversionPairs,
  getRelatedPairs,
  parseSlug,
  searchName,
  slugFor,
  workedExample,
} from "../lib/units";
import { isLocale, localeStaticParams } from "../lib/i18n/config";
import HomeView, { homeMetadata } from "../views/HomeView";
import { SITE_URL, OG_IMAGE } from "../lib/site";

type Params = { slug: string };

/** The segment is either a locale (its home page) or a unit pair. */
export function generateStaticParams(): Params[] {
  return [
    ...localeStaticParams(),
    ...getConversionPairs().map(({ from, to }) => ({
      slug: slugFor(from, to),
    })),
  ];
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (isLocale(slug)) return homeMetadata(slug);
  const parsed = parseSlug(slug);
  if (!parsed) return { title: "Unit Converter" };
  const { from, to } = parsed;
  const names = `${searchName(from)} to ${searchName(to)}`;
  // Leave unit symbols such as "cm" or "mmHg" in their own casing.
  const heading =
    searchName(from) === from.symbol
      ? names
      : names.charAt(0).toUpperCase() + names.slice(1);
  const title = `${heading} converter (with formula)`;
  const description = `Convert ${names}: ${exampleFor(from, to)}. See the formula ${describeConversion(from, to)}, a worked example and a quick reference table.`;
  const canonical = `${SITE_URL}/${slugFor(from, to)}`;
  return {
    // The layout's title template does not reach the page in its own segment.
    title: { absolute: `${title} · ConverterStack` },
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function ConverterPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  if (isLocale(slug)) return <HomeView locale={slug} />;
  const parsed = parseSlug(slug);
  if (!parsed) notFound();
  const { from, to } = parsed;
  const theme = KIND_STYLE[from.category];
  const example = workedExample(from, to);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `Convert ${from.label} to ${to.label}`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: `Convert ${from.label} (${from.symbol}) to ${to.label} (${to.symbol}). ${describeConversion(from, to)}`,
  };

  return (
    <div className="app-bg flex flex-1 items-start justify-center px-6 pb-16 pt-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="flex w-full max-w-2xl flex-col gap-6 sm:gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
            <span className={theme.text}>
              <CategoryIcon kind={from.category} className="h-6 w-6" />
            </span>
            {from.label} to {to.label}
          </h1>
          <p className="hidden text-sm text-zinc-600 sm:block dark:text-zinc-400">
            Convert {from.label} ({from.symbol}) to {to.label} ({to.symbol}) —
            live as you type.
          </p>
        </div>

        <ConverterSearch />

        <section className="flex flex-col gap-8 rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-900">
          <Suspense fallback={<div className="h-80" />}>
            <PairSelector
              initialFromId={from.id}
              initialToId={to.id}
              recordRecent
              lockUnits
            />
          </Suspense>

          <div className="flex flex-col gap-4 rounded-xl border border-black/10 bg-black/[.03] p-5 text-sm dark:border-white/15 dark:bg-white/[.04]">
            <div className="flex flex-col gap-2">
              <h2 className="font-semibold">
                {from.label} to {to.label} formula
              </h2>
              <p className="font-mono text-xl font-semibold" dir="ltr">
                {describeConversion(from, to)}
              </p>
            </div>
            <div className="flex flex-col gap-1 border-t border-black/10 pt-4 dark:border-white/15">
              <h3 className="font-medium">Example: {example.question}</h3>
              <p className="font-mono" dir="ltr">
                {example.calculation}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-black/5 pt-6 dark:border-white/10">
            <SectionHeading
              icon={
                <span className={theme.text}>
                  <CategoryIcon kind={from.category} />
                </span>
              }
            >
              Quick reference
            </SectionHeading>
            <ReferenceTable from={from} to={to} />
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <SectionHeading
            icon={
              <span className={theme.text}>
                <CategoryIcon kind={from.category} />
              </span>
            }
          >
            Related converters
          </SectionHeading>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {getRelatedPairs(from, to).map((pair) => (
              <li key={slugFor(pair.from, pair.to)}>
                <ConverterCard
                  href={`/${slugFor(pair.from, pair.to)}`}
                  from={pair.from}
                  to={pair.to}
                />
              </li>
            ))}
          </ul>
        </section>

        <RecentConverters />

        <UnitDefinitionLinks units={[from, to]} />

        <RelatedArticles route={`/${slug}`} />
      </main>
    </div>
  );
}
