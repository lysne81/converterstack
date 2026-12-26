import ArticlesView, { articlesMetadata } from "@/app/views/ArticlesView";
import { articleLocales, type Locale } from "@/app/lib/i18n/config";

export function generateStaticParams() {
  return articleLocales().map((slug) => ({ slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: Locale }> };

export async function generateMetadata({ params }: Props) {
  return articlesMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <ArticlesView locale={(await params).slug} />;
}
