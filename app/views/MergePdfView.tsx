import Link from "next/link";
import type { Metadata } from "next";
import ConverterSearch from "../components/ConverterSearch";
import RecentConverters from "../components/RecentConverters";
import SectionHeading from "../components/SectionHeading";
import RelatedArticles from "../components/articles/RelatedArticles";
import PdfMerger from "../components/files/PdfMerger";
import { CategoryIcon, KIND_STYLE } from "../components/ConverterIcons";
import { fileSlugFor, getFileConversions } from "../lib/files/registry";
import { MERGE_PDF_TOOL } from "../lib/files/tools";
import type { Locale } from "../lib/i18n/config";
import type { MessageKey } from "../lib/i18n/messages";
import { localizedUrl, pageMetadata } from "../lib/i18n/metadata";
import { getT } from "../lib/i18n/server";
import type { T } from "../lib/i18n/translate";
import Faq, { faqJsonLd, type FaqEntry } from "./Faq";
import JsonLd from "./JsonLd";

export function mergePdfMetadata(locale: Locale): Metadata {
  const t = getT(locale);
  return pageMetadata(locale, MERGE_PDF_TOOL.href, {
    title: t("Merge PDF files"),
    description: t(
      "Merge PDF files into one document in your browser — free, private and never uploaded. Reorder files, keep text selectable and download a single PDF.",
    ),
    shareTitle: t("Merge PDF files — no upload, runs in your browser"),
  });
}

/**
 * Rendered both as visible copy and as FAQPage structured data, so the
 * "nothing is uploaded" answer can surface directly in search results.
 */
const FAQ: FaqEntry[] = [
  {
    question: "Are my PDF files uploaded to a server?",
    answer:
      "No. The PDFs are merged locally in your browser using your own device. Your files are never uploaded, never transmitted over the network and never stored on a server.",
  },
  {
    question: "Does merging reduce the quality of my PDFs?",
    answer:
      "No. Pages are copied into the new document as they are, not re-rendered, so text stays selectable and vector graphics stay sharp. Links that jump between pages may not work after merging.",
  },
  {
    question: "What if my PDFs have different page sizes?",
    answer:
      "By default every page is scaled to the size of the first page and centred, so the merged document looks consistent. You can also choose A4 or US Letter, or keep each page's original size. Portrait and landscape pages keep their orientation, and scaling is lossless.",
  },
  {
    question: "Can I change the order of the files?",
    answer:
      "Yes. Drag a file to a new position, or use the up and down arrows. Pages are combined from the top of the list to the bottom.",
  },
  {
    question: "Can I merge password-protected PDFs?",
    answer:
      "PDFs that only restrict editing or printing can be merged. PDFs that need a password to open cannot, and are skipped.",
  },
  {
    question: "Is there a limit on file size or number of files?",
    answer:
      "You can merge up to 50 files at a time. There is no size limit imposed by a server, because nothing is uploaded — the practical ceiling is your device's available memory.",
  },
  {
    question: "Is it free?",
    answer: "Yes, merging PDFs is free, with no watermarks, no sign-up and no daily quota.",
  },
];

const FEATURES: MessageKey[] = [
  "No file upload required — merging runs locally in your browser",
  "Files never leave your device",
  "Reorder files before merging",
  "Pages are copied losslessly — text stays selectable",
  "No sign-up, no watermark",
];

function jsonLd(locale: Locale, t: T) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: t("Merge PDF files"),
    url: localizedUrl(locale, MERGE_PDF_TOOL.href),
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
      "Combine several PDF files into a single document. Merging runs locally in the browser, so files are never uploaded.",
    ),
  };
}

export default function MergePdfView({ locale }: { locale: Locale }) {
  const t = getT(locale);
  const theme = KIND_STYLE.file;
  const pdfConversions = getFileConversions().filter(
    (c) => c.from.id === "pdf" || c.to.id === "pdf",
  );

  return (
    <div className="app-bg flex flex-1 items-start justify-center px-6 pb-16 pt-6">
      <JsonLd data={jsonLd(locale, t)} />
      <JsonLd data={faqJsonLd(FAQ, t)} />
      <main className="flex w-full max-w-2xl flex-col gap-6 sm:gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
            <span className={theme.text}>
              <CategoryIcon kind="file" className="h-6 w-6" />
            </span>
            {t(MERGE_PDF_TOOL.title)}
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {t("Combine several PDFs into one document, in the order you choose. Everything happens on your device — no upload, no sign-up.")}
          </p>
        </div>

        <ConverterSearch />

        <section
          aria-label={t("Merge PDF files")}
          className="rounded-2xl bg-white p-5 shadow-sm sm:p-8 dark:bg-zinc-900"
        >
          <PdfMerger />
        </section>

        {pdfConversions.length > 0 && (
          <section className="flex flex-col gap-3">
            <SectionHeading>{t("Other PDF tools")}</SectionHeading>
            <ul className="flex flex-wrap gap-2">
              {pdfConversions.map((c) => (
                <li key={fileSlugFor(c.from, c.to)}>
                  <Link
                    href={`/files/${fileSlugFor(c.from, c.to)}`}
                    className="inline-block rounded-full border border-black/10 px-3 py-1.5 text-sm transition-colors hover:bg-black/[.05] dark:border-white/15 dark:hover:bg-white/[.08]"
                  >
                    {t("{from} to {to}", { from: c.from.label, to: c.to.label })}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <RecentConverters />

        <Faq
          faq={FAQ}
          intro="This PDF merger runs locally, using your own browser. Your files are never uploaded to a server, so they stay on your device from start to finish."
          t={t}
        />

        <RelatedArticles route={MERGE_PDF_TOOL.href} locale={locale} />
      </main>
    </div>
  );
}
