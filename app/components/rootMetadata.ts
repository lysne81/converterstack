import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL } from "../lib/site";

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ConverterStack — Unit, Exchange Rate & Time Zone Converter",
    template: "%s · ConverterStack",
  },
  description:
    "ConverterStack is a fast, free converter for length, mass, temperature and more, plus daily exchange rates and time zones. Convert instantly as you type, copy results, and switch between light and dark mode.",
  applicationName: "ConverterStack",
  keywords: [
    "unit converter",
    "measurement converter",
    "length converter",
    "mass converter",
    "temperature converter",
    "currency converter",
    "exchange rates",
    "time zone converter",
  ],
  openGraph: {
    type: "website",
    siteName: "ConverterStack",
    url: SITE_URL,
    title: "ConverterStack — Unit, Exchange Rate & Time Zone Converter",
    description:
      "Free converters for units, daily exchange rates, time zones and files. File conversions run entirely in your browser — nothing is ever uploaded.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary",
    title: "ConverterStack — Unit, Exchange Rate & Time Zone Converter",
    description:
      "Free converters for units, daily exchange rates, time zones and files. File conversions run entirely in your browser — nothing is ever uploaded.",
    images: [OG_IMAGE.url],
  },
};
