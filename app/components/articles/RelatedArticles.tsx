import { LOCALE_INFO, localizeHref, type Locale } from "../../lib/i18n/config";
import { getT } from "../../lib/i18n/server";
import Link from "next/link";
import { getPublishedArticlesForRoute } from "../../articles/articles";
import { localizeArticle } from "../../articles/localized";

export default function RelatedArticles({
  route,
  locale = "en",
}: {
  route: string;
  locale?: Locale;
}) {
  const articles = getPublishedArticlesForRoute(route).map((article) =>
    localizeArticle(article, locale),
  );
  if (articles.length === 0) return null;
  const t = getT(locale);

  return (
    <aside
      aria-labelledby="related-articles-heading"
      className="flex flex-col gap-3 border-t border-black/[.06] pt-6 dark:border-white/[.08]"
    >
      <h2
        id="related-articles-heading"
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
