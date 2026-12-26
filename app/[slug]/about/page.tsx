import AboutView, { aboutMetadata } from "@/app/views/AboutView";
import { localeStaticParams, type Locale } from "@/app/lib/i18n/config";

export const generateStaticParams = localeStaticParams;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: Locale }> };

export async function generateMetadata({ params }: Props) {
  return aboutMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <AboutView locale={(await params).slug} />;
}
