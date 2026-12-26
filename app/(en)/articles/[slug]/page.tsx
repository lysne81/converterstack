import ArticleView, { articleMetadata } from "@/app/views/ArticleView";
import { getAllArticles } from "@/app/articles/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllArticles().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  return articleMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ArticleView locale="en" slug={(await params).slug} />;
}
