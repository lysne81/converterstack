import ArticlesView, { articlesMetadata } from "@/app/views/ArticlesView";

export const metadata = articlesMetadata("en");

export default function Page() {
  return <ArticlesView locale="en" />;
}
