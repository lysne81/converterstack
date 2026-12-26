import RootShell from "@/app/components/RootShell";
import { isLocale } from "@/app/lib/i18n/config";

export { rootMetadata as metadata } from "@/app/components/rootMetadata";

/**
 * Root layout for everything under the dynamic segment, which is either a
 * locale (`/de/...`) or an English unit pair (`/cm-inches`).
 */
export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[slug]">) {
  const { slug } = await params;
  return (
    <RootShell locale={isLocale(slug) ? slug : "en"}>{children}</RootShell>
  );
}
