import Link from "next/link";
import type { ReactNode } from "react";
import { getRelatedArticles } from "../../articles/articles";
import { localizeArticle, type LocalizedArticle } from "../../articles/localized";
import { LOCALE_INFO, localizeHref, type Locale } from "../../lib/i18n/config";
import { getT } from "../../lib/i18n/server";
import RelatedGuides from "./RelatedGuides";

function ArticleDate({ date, locale }: { date: string; locale: Locale }) {
  const formatter = new Intl.DateTimeFormat(LOCALE_INFO[locale].intl, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  return (
    <time dateTime={date}>
      {formatter.format(new Date(`${date}T00:00:00Z`))}
    </time>
  );
}

export default function ArticleLayout({
  article,
  locale,
  children,
}: {
  article: LocalizedArticle;
  locale: Locale;
  children: ReactNode;
}) {
  const t = getT(locale);
  return (
    <div className="app-bg flex flex-1 items-start justify-center px-6 pb-16 pt-6">
      <main className="w-full max-w-2xl">
        <article className="flex flex-col gap-8">
          <header className="flex flex-col gap-3">
            <Link
              href={localizeHref(locale, "/articles")}
              className="w-fit text-sm text-zinc-500 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-400"
            >
              <span aria-hidden className="inline-block rtl:-scale-x-100">←</span>{" "}
              {t("Articles")}
            </Link>
            {article.status === "draft" && (
              <p className="w-fit rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                {t("Draft preview")}
              </p>
            )}
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {article.title}
            </h1>
            <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              {article.description}
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {t("Published")} <ArticleDate date={article.publishedAt} locale={locale} />
              {article.updatedAt && (
                <>
                  {` · ${t("Updated")} `}
                  <ArticleDate date={article.updatedAt} locale={locale} />
                </>
              )}
            </p>
          </header>

          <div className="flex flex-col gap-8 leading-7">{children}</div>

          <RelatedGuides
            locale={locale}
            articles={getRelatedArticles(article.slug).map((related) =>
              localizeArticle(related, locale),
            )}
          />
        </article>
      </main>
    </div>
  );
}
