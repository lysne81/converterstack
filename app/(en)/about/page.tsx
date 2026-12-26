import AboutView, { aboutMetadata } from "@/app/views/AboutView";

export const metadata = aboutMetadata("en");

export default function Page() {
  return <AboutView locale="en" />;
}
