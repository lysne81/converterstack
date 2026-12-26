import Link from "next/link";
import type { LocalizedArticle } from "../../articles/localized";
import { LOCALE_INFO, localizeHref, type Locale } from "../../lib/i18n/config";
import { getT } from "../../lib/i18n/server";

/**
 * Cross-links a published article to other curated, topically related
 * articles (via `relatedArticleSlugs`), distinct from `RelatedArticles`,
 * which links converter pages to articles.
 */
export default function RelatedGuides({
  articles,
  locale,
}: {
  articles: LocalizedArticle[];
  locale: Locale;
}) {
  if (articles.length === 0) return null;
  const t = getT(locale);

  return (
    <aside
      aria-labelledby="related-guides-heading"
      className="flex flex-col gap-3 border-t border-black/[.06] pt-6 dark:border-white/[.08]"
    >
      <h2
        id="related-guides-heading"
        className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
      >
        {t("Related guides")}
      </h2>
      <ul className="flex flex-col gap-2">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={localizeHref(locale, `/articles/${article.slug}`)}
              className="group block rounded-xl border border-black/[.06] px-4 py-3 hover:border-blue-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-white/[.08] dark:hover:border-blue-900 dark:hover:bg-zinc-900"
            >
              {article.locale !== locale && (
                <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                  {t("In English")}
                </span>
              )}
              <span lang={LOCALE_INFO[article.locale].lang} dir="auto" className="block font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300">
                {article.title}
              </span>
              <span lang={LOCALE_INFO[article.locale].lang} dir="auto" className="mt-0.5 block text-sm text-zinc-600 dark:text-zinc-400">
                {article.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
