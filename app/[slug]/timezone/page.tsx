import TimeZoneView, { timeZoneMetadata } from "@/app/views/TimeZoneView";
import { localeStaticParams, type Locale } from "@/app/lib/i18n/config";

export const generateStaticParams = localeStaticParams;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: Locale }> };

export async function generateMetadata({ params }: Props) {
  return timeZoneMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <TimeZoneView locale={(await params).slug} />;
}
