import type { Metadata } from "next";
import Link from "next/link";
import {
  ARTICLE_CATEGORY_LABELS,
  type ArticleCategory,
} from "../articles/articles";
import { getLocalizedArticles, type LocalizedArticle } from "../articles/localized";
import { LOCALE_INFO, localizeHref, type Locale } from "../lib/i18n/config";
import { pageMetadata } from "../lib/i18n/metadata";
import { getT } from "../lib/i18n/server";

const CATEGORY_ORDER: ArticleCategory[] = [
  "measurement-systems",
  "temperature",
  "mass-weight",
  "cooking",
  "area",
  "power",
  "energy",
  "pressure",
  "speed",
  "time",
  "general",
];

function groupByCategory(
  articles: LocalizedArticle[],
): { category: ArticleCategory; articles: LocalizedArticle[] }[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    articles: articles.filter((article) => article.category === category),
  })).filter((group) => group.articles.length > 0);
}

export function articlesMetadata(locale: Locale): Metadata {
  const t = getT(locale);
  const hasArticles = getLocalizedArticles(locale).length > 0;
  return {
    ...pageMetadata(locale, "/articles", {
      title: t("Articles"),
      description: t("Practical guides to unit conversions, exchange rates, and time zones."),
      shareTitle: t("Articles"),
    }),
    robots: { index: hasArticles, follow: true },
  };
}

export default function ArticlesView({ locale }: { locale: Locale }) {
  const t = getT(locale);
  const groups = groupByCategory(getLocalizedArticles(locale));

  return (
    <div className="app-bg flex flex-1 items-start justify-center px-6 pb-16 pt-6">
      <main className="flex w-full max-w-2xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">{t("Articles")}</h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            {t("Practical guides for understanding units and making accurate conversions.")}
          </p>
        </header>

        {groups.length > 0 ? (
          <div className="flex flex-col gap-10">
            {groups.map((group) => (
              <section
                key={group.category}
                aria-labelledby={`category-${group.category}`}
                className="flex flex-col gap-4"
              >
                <h2
                  id={`category-${group.category}`}
                  className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
                >
                  {t(ARTICLE_CATEGORY_LABELS[group.category])}
                </h2>
                <ul className="flex flex-col gap-4">
                  {group.articles.map((article) => (
                    <li key={article.slug}>
                      <Link
                        href={localizeHref(locale, `/articles/${article.slug}`)}
                        className="block rounded-2xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-zinc-900"
                      >
                        {article.locale !== locale && (
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            {t("In English")}
                          </p>
                        )}
                        <h3 lang={LOCALE_INFO[article.locale].lang} dir="auto" className="text-lg font-semibold">
                          {article.title}
                        </h3>
                        <p lang={LOCALE_INFO[article.locale].lang} dir="auto" className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                          {article.description}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white p-6 text-zinc-600 shadow-sm dark:bg-zinc-900 dark:text-zinc-400">
            <p>{t("New conversion guides are coming soon.")}</p>
          </div>
        )}
      </main>
    </div>
  );
}
