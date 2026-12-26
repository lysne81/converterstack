import BrowseView, { browseMetadata } from "@/app/views/BrowseView";
import { localeStaticParams, type Locale } from "@/app/lib/i18n/config";

export const generateStaticParams = localeStaticParams;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: Locale }> };

export async function generateMetadata({ params }: Props) {
  return browseMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <BrowseView locale={(await params).slug} />;
}
