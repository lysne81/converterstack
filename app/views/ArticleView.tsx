import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "../components/articles/ArticleLayout";
import { getLocalizedArticle } from "../articles/localized";
import { LOCALE_INFO, type Locale } from "../lib/i18n/config";
import { languageAlternates, localizedUrl } from "../lib/i18n/metadata";
import { SITE_URL, OG_IMAGE } from "../lib/site";

export function articleMetadata(locale: Locale, slug: string): Metadata {
  const article = getLocalizedArticle(slug, locale);
  if (!article) return { title: "Article not found" };

  const path = `/articles/${article.slug}`;
  const canonical = localizedUrl(locale, path);
  const isPublished = article.status === "published";

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical, languages: languageAlternates(path) },
    robots: isPublished
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "article",
      locale: LOCALE_INFO[locale].og,
      url: canonical,
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [OG_IMAGE],
    },
  };
}

export default function ArticleView({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const article = getLocalizedArticle(slug, locale);
  if (!article) notFound();

  const jsonLd =
    article.status === "published"
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt ?? article.publishedAt,
          mainEntityOfPage: localizedUrl(locale, `/articles/${article.slug}`),
          inLanguage: LOCALE_INFO[locale].lang,
          author: {
            "@type": "Organization",
            name: "ConverterStack",
            url: SITE_URL,
          },
          publisher: {
            "@type": "Organization",
            name: "ConverterStack",
            url: SITE_URL,
          },
        }
      : null;

  const faqJsonLd =
    article.status === "published" && article.faq && article.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  const howToJsonLd =
    article.status === "published" && article.howTo
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: article.howTo.name,
          step: article.howTo.steps.map((step) => ({
            "@type": "HowToStep",
            name: step.name,
            text: step.text,
          })),
        }
      : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      {howToJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(howToJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <ArticleLayout article={article} locale={locale}>{article.content}</ArticleLayout>
    </>
  );
}
