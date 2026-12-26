import { Suspense } from "react";
import type { Metadata } from "next";
import ConverterSearch from "../components/ConverterSearch";
import ConverterCard from "../components/ConverterCard";
import RecentConverters from "../components/RecentConverters";
import SectionHeading, { FlameIcon } from "../components/SectionHeading";
import RelatedArticles from "../components/articles/RelatedArticles";
import SupportBadge from "../components/SupportBadge";
import FileConverter from "../components/files/FileConverter";
import {
  POPULAR_FILE_SLUGS,
  conversionTitle,
  describeFileConversion,
  fileSlugFor,
  getFileConversionsByKind,
  getPopularFileConversions,
} from "../lib/files/registry";
import { FORMAT_KIND_HEADINGS } from "../lib/files/formats";
import { FILE_TOOLS } from "../lib/files/tools";
import { localizeHref, type Locale } from "../lib/i18n/config";
import type { MessageKey } from "../lib/i18n/messages";
import { localizedUrl, pageMetadata } from "../lib/i18n/metadata";
import { getT } from "../lib/i18n/server";
import type { T } from "../lib/i18n/translate";
import Faq, { faqJsonLd, type FaqEntry } from "./Faq";
import JsonLd from "./JsonLd";
import type { FileConversion, FileFormat, FormatKind } from "../lib/files/types";

const DESCRIPTION =
  "Convert images, audio, video and PDF files — HEIC, PNG, JPG, WEBP, MP3, WAV, FLAC, MP4, MOV, MKV and more — directly in your browser, without uploading anything.";

export function filesMetadata(locale: Locale): Metadata {
  const t = getT(locale);
  return pageMetadata(locale, "/files", {
    title: t("File converter"),
    description: t(DESCRIPTION),
    shareTitle: t("File converter — no upload, runs in your browser"),
  });
}

/**
 * Questions people actually search before trusting a converter. Rendered both
 * as visible copy and as FAQPage structured data, so the "nothing is uploaded"
 * answer can surface directly in search results.
 */
const FAQ: FaqEntry[] = [
  {
    question: "Are my files uploaded to a server?",
    answer:
      "No. Every conversion runs locally in your browser using your own device's CPU. Your files are never uploaded, never transmitted over the network and never stored on a server.",
  },
  {
    question: "Is there a file size limit?",
    answer:
      "There is no imposed limit, because nothing is uploaded. The practical ceiling is your device's available memory, so very large video files may be slower on older hardware.",
  },
  {
    question: "Does it work offline?",
    answer:
      "Yes, once the converter for your format has loaded. Files are processed on your device, but the first conversion in some formats needs an internet connection to download the converter.",
  },
  {
    question: "Do I need to sign up or install anything?",
    answer:
      "No. There is no sign-up, no account and no software to install. Open the page, pick a file and convert.",
  },
  {
    question: "Is it free?",
    answer:
      "Yes, all conversions are free to use, with no watermarks and no daily quota.",
  },
];

const FEATURES: MessageKey[] = [
  "No file upload required — conversion runs locally in your browser",
  "Files never leave your device",
  "No sign-up or installation",
  "No file size limit imposed by a server",
  "Works offline once the converter has loaded",
  "Image, audio, video and PDF conversion",
  "Merge several PDF files into one",
];

function jsonLd(locale: Locale, t: T) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: t("File converter"),
    url: localizedUrl(locale, "/files"),
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    browserRequirements: t("Requires a modern browser with JavaScript enabled."),
    isAccessibleForFree: true,
    permissions: "none",
    storageRequirements: t(
      "No server storage — files are processed in memory on your device.",
    ),
    featureList: FEATURES.map((feature) => t(feature)),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: t(
      "Convert image, audio, video and PDF files between formats: HEIC, PNG, JPG, WEBP, AVIF, SVG, MP3, WAV, M4A, FLAC, OPUS, MP4, WEBM, MOV, MKV and PDF. Conversion runs locally in the browser, so files are never uploaded.",
    ),
  };
}

/** One-line summary shown under each kind heading. */
const KIND_INTRO: Record<FormatKind, MessageKey> = {
  image:
    "Photos, screenshots and graphics — iPhone HEIC, vector SVG, modern AVIF and the everyday PNG, JPG and WEBP.",
  audio:
    "Music, voice memos and recordings — from lossless FLAC and WAV down to compact MP3, M4A and Opus.",
  video:
    "Clips and screen recordings — swap container, re-encode, or pull the soundtrack out as an audio file.",
  document:
    "Turn every page of a PDF into an image, turn images into a PDF, or merge several PDFs into one.",
};

const POPULAR_RANK = new Map<string, number>(
  POPULAR_FILE_SLUGS.map((slug, i) => [slug, i]),
);

function rank(conversion: FileConversion): number {
  return (
    POPULAR_RANK.get(fileSlugFor(conversion.from, conversion.to)) ??
    Number.MAX_SAFE_INTEGER
  );
}

/**
 * Conversions of one kind, bucketed by source format. Both the buckets and the
 * conversions inside them lead with the most searched ones, so the popular
 * jobs sit at the top of every group.
 */
function bySourceFormat(
  conversions: FileConversion[],
): { format: FileFormat; conversions: FileConversion[] }[] {
  const buckets = new Map<string, { format: FileFormat; conversions: FileConversion[] }>();
  for (const conversion of conversions) {
    const bucket = buckets.get(conversion.from.id);
    if (bucket) bucket.conversions.push(conversion);
    else buckets.set(conversion.from.id, { format: conversion.from, conversions: [conversion] });
  }
  return [...buckets.values()]
    .map((bucket) => ({
      ...bucket,
      conversions: [...bucket.conversions].sort((a, b) => rank(a) - rank(b)),
    }))
    .sort((a, b) => rank(a.conversions[0]) - rank(b.conversions[0]));
}

/**
 * The card stays a server component; only the badge is a client component, and
 * it renders nothing until the browser probe resolves. The link is kept live —
 * the dedicated page explains what this browser cannot do and offers
 * alternatives.
 */
function FileCard({ conversion, t }: { conversion: FileConversion; t: T }) {
  return (
    <ConverterCard
      href={`/files/${fileSlugFor(conversion.from, conversion.to)}`}
      kind="file"
      eyebrow={t("File")}
      title={conversionTitle(conversion)}
      subtitle={describeFileConversion(conversion, t)}
      badge={<SupportBadge conversion={conversion} />}
    />
  );
}

export default function FilesView({ locale }: { locale: Locale }) {
  const t = getT(locale);
  const popular = getPopularFileConversions();
  const groups = getFileConversionsByKind();

  return (
    <div className="app-bg flex flex-1 items-start justify-center px-6 pb-16 pt-6">
      <JsonLd data={jsonLd(locale, t)} />
      <JsonLd data={faqJsonLd(FAQ, t)} />
      <main className="flex w-full max-w-2xl flex-col gap-6 sm:gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {t("File converter")}
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {t("Convert images, audio, video and PDF files right here in the browser. Your files never leave your device.")}
          </p>
        </div>

        <ConverterSearch />

        <section
          aria-label={t("File converter")}
          className="rounded-2xl bg-white p-5 shadow-sm sm:p-8 dark:bg-zinc-900"
        >
          <Suspense fallback={<div className="h-96" />}>
            <FileConverter />
          </Suspense>
        </section>

        <section className="flex flex-col gap-3">
          <SectionHeading icon={<FlameIcon />}>{t("Most used")}</SectionHeading>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {popular.map((conversion) => (
              <li key={fileSlugFor(conversion.from, conversion.to)}>
                <FileCard conversion={conversion} t={t} />
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label={t("File converter groups")} className="flex flex-wrap gap-2">
          {groups.map(({ kind }) => (
            <a
              key={kind}
              href={`#${kind}-converters`}
              className="rounded-full bg-black/[.05] px-4 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-black/[.1] dark:bg-white/[.08] dark:text-zinc-400 dark:hover:bg-white/[.14]"
            >
              {t(FORMAT_KIND_HEADINGS[kind])}
            </a>
          ))}
        </nav>

        {groups.map(({ kind, conversions }) => (
          <section
            key={kind}
            id={`${kind}-converters`}
            className="flex scroll-mt-6 flex-col gap-5"
          >
            <div className="flex flex-col gap-2">
              <SectionHeading>{t(FORMAT_KIND_HEADINGS[kind])}</SectionHeading>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {t(KIND_INTRO[kind])}
              </p>
            </div>
            {kind === "document" && (
              <div className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold">{t("PDF tools")}</h3>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {FILE_TOOLS.map((tool) => (
                    <li key={tool.slug}>
                      <ConverterCard
                        href={localizeHref(locale, tool.href)}
                        kind="file"
                        eyebrow={t("PDF tool")}
                        title={t(tool.title)}
                        subtitle={t(tool.subtitle)}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {bySourceFormat(conversions).map((bucket) => (
              <div key={bucket.format.id} className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold">
                  {bucket.format.label}{" "}
                  <span className="font-normal text-zinc-500 dark:text-zinc-400">
                    — {bucket.format.name}
                  </span>
                </h3>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {bucket.conversions.map((conversion) => (
                    <li key={fileSlugFor(conversion.from, conversion.to)}>
                      <FileCard conversion={conversion} t={t} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}

        <RecentConverters />

        <Faq
          faq={FAQ}
          intro="ConverterStack converts files locally, using your own browser. Your files are never uploaded to a server, so they stay on your device from start to finish."
          t={t}
        />

        <RelatedArticles route="/files" locale={locale} />
      </main>
    </div>
  );
}
