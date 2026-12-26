import TimeZoneView, { timeZoneMetadata } from "@/app/views/TimeZoneView";

export const metadata = timeZoneMetadata("en");

export default function Page() {
  return <TimeZoneView locale="en" />;
}
