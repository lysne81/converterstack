"use client";

import { useI18n } from "../lib/i18n/client";
import { useSyncExternalStore } from "react";
import { getRecentSnapshot, subscribeRecent } from "../lib/recent";
import { parseSlug } from "../lib/units";
import { parseFileSlug } from "../lib/files/registry";
import { FILE_TOOLS } from "../lib/files/tools";
import ConverterCard from "./ConverterCard";
import SectionHeading, { HistoryIcon } from "./SectionHeading";

const EMPTY_SERVER: ReturnType<typeof getRecentSnapshot> = [];

export default function RecentConverters() {
  const { t } = useI18n();
  const recent = useSyncExternalStore(
    subscribeRecent,
    getRecentSnapshot,
    () => EMPTY_SERVER,
  );

  if (recent.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <SectionHeading icon={<HistoryIcon />}>{t("Recently used")}</SectionHeading>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {recent.map((entry) => {
          const pair = parseSlug(entry.slug);
          if (pair) {
            return (
              <li key={entry.slug}>
                <ConverterCard
                  href={`/${entry.slug}`}
                  from={pair.from}
                  to={pair.to}
                />
              </li>
            );
          }
          if (entry.slug.startsWith("files/")) {
            const slug = entry.slug.slice("files/".length);
            const tool = FILE_TOOLS.find((t) => t.slug === slug);
            if (tool) {
              return (
                <li key={entry.slug}>
                  <ConverterCard
                    href={tool.href}
                    kind="file"
                    eyebrow={t("PDF tool")}
                    title={t(tool.title)}
                    subtitle={t(tool.subtitle)}
                  />
                </li>
              );
            }
            const conversion = parseFileSlug(slug);
            if (!conversion) return null;
            return (
              <li key={entry.slug}>
                <ConverterCard
                  href={`/${entry.slug}`}
                  kind="file"
                  eyebrow={t("File")}
                  title={`${entry.fromLabel} → ${entry.toLabel}`}
                  subtitle={t("Convert files without uploading them")}
                />
              </li>
            );
          }
          if (
            entry.slug.startsWith("exchangerate") ||
            entry.slug.startsWith("currency")
          ) {
            // Normalize legacy "currency?..." slugs to the current route.
            const href = `/${entry.slug.replace(/^currency/, "exchangerate")}`;
            return (
              <li key={entry.slug}>
                <ConverterCard
                  href={href}
                  kind="currency"
                  eyebrow={t("Exchange rates")}
                  title={`${entry.fromLabel} → ${entry.toLabel}`}
                  subtitle={t("Convert money at daily exchange rates")}
                />
              </li>
            );
          }
          return (
            <li key={entry.slug}>
              <ConverterCard
                href={`/${entry.slug}`}
                kind="timezone"
                eyebrow={t("Time zone")}
                title={`${entry.fromLabel} → ${entry.toLabel}`}
                subtitle={t("Convert time between zones and cities")}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
