import RootShell from "@/app/components/RootShell";

export { rootMetadata as metadata } from "@/app/components/rootMetadata";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <RootShell locale="en">{children}</RootShell>;
}
