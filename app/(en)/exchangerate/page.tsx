import ExchangeRateView, { exchangeRateMetadata } from "@/app/views/ExchangeRateView";

export const metadata = exchangeRateMetadata("en");

export default function Page() {
  return <ExchangeRateView locale="en" />;
}
