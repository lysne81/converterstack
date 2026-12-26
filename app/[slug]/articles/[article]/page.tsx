import ArticleView, { articleMetadata } from "@/app/views/ArticleView";
import { articleLocales, type Locale } from "@/app/lib/i18n/config";
import { TRANSLATED_ARTICLES } from "@/app/lib/i18n/translatedArticles";

export function generateStaticParams() {
  return articleLocales().flatMap((slug) =>
    TRANSLATED_ARTICLES[slug].map((article) => ({ slug, article })),
  );
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: Locale; article: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug, article } = await params;
  return articleMetadata(slug, article);
}

export default async function Page({ params }: Props) {
  const { slug, article } = await params;
  return <ArticleView locale={slug} slug={article} />;
}
