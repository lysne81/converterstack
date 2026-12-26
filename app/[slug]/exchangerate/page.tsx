import ExchangeRateView, { exchangeRateMetadata } from "@/app/views/ExchangeRateView";
import { localeStaticParams, type Locale } from "@/app/lib/i18n/config";

export const generateStaticParams = localeStaticParams;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: Locale }> };

export async function generateMetadata({ params }: Props) {
  return exchangeRateMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <ExchangeRateView locale={(await params).slug} />;
}
