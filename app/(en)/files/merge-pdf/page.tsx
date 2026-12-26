import MergePdfView, { mergePdfMetadata } from "@/app/views/MergePdfView";

export const metadata = mergePdfMetadata("en");

export default function Page() {
  return <MergePdfView locale="en" />;
}
