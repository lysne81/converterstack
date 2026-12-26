import BrowseView, { browseMetadata } from "@/app/views/BrowseView";

export const metadata = browseMetadata("en");

export default function Page() {
  return <BrowseView locale="en" />;
}
