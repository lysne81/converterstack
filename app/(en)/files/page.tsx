import FilesView, { filesMetadata } from "@/app/views/FilesView";

export const metadata = filesMetadata("en");

export default function Page() {
  return <FilesView locale="en" />;
}
