import type { Metadata } from "next";
import RootShell from "./components/RootShell";

export const metadata: Metadata = {
  title: "404: This page could not be found · ConverterStack",
};

// Needed because there are two root layouts, so no single layout can wrap the 404.
export default function GlobalNotFound() {
  return (
    <RootShell locale="en">
      <main className="flex flex-1 items-center justify-center gap-4 px-6 py-24">
        <h1 className="text-2xl font-semibold">404</h1>
        <p>This page could not be found.</p>
      </main>
    </RootShell>
  );
}
