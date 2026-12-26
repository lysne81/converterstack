import FilesView, { filesMetadata } from "@/app/views/FilesView";
import { localeStaticParams, type Locale } from "@/app/lib/i18n/config";

export const generateStaticParams = localeStaticParams;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: Locale }> };

export async function generateMetadata({ params }: Props) {
  return filesMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <FilesView locale={(await params).slug} />;
}
