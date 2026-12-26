"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useI18n } from "../lib/i18n/client";
import {
  ALL_LOCALES,
  hasTranslation,
  LOCALE_INFO,
  localizeHref,
  stripLocale,
  type Locale,
} from "../lib/i18n/config";

function Flag({ locale }: { locale: Locale }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/flags/${LOCALE_INFO[locale].flag}.svg`}
      alt=""
      width={24}
      height={18}
      className="h-[18px] w-6 shrink-0 rounded-sm object-cover ring-1 ring-black/10 dark:ring-white/15"
    />
  );
}

export default function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const path = stripLocale(usePathname());
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function close(e: Event) {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e.type === "mousedown" && ref.current?.contains(e.target as Node)) {
        return;
      }
      ref.current?.removeAttribute("open");
    }
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={ref} className="relative">
      <summary
        aria-label={`${t("Language")}: ${LOCALE_INFO[locale].name}`}
        className="flex h-11 cursor-pointer list-none items-center gap-1.5 rounded-full border border-black/10 px-3 text-base font-medium uppercase transition-colors hover:bg-black/[.04] dark:border-white/15 dark:hover:bg-white/[.08] [&::-webkit-details-marker]:hidden"
      >
        <Flag locale={locale} />
        {locale}
      </summary>
      <ul className="absolute end-0 top-12 z-30 max-h-[70vh] w-56 overflow-y-auto rounded-lg border border-black/10 bg-white p-1 shadow-lg dark:border-white/15 dark:bg-zinc-900">
        {ALL_LOCALES.map((option) => (
          // Untranslated pages send the visitor to the chosen language's front page.
          <li key={option}>
            <Link
              href={localizeHref(option, hasTranslation(option, path) ? path : "/")}
              hrefLang={LOCALE_INFO[option].lang}
              lang={LOCALE_INFO[option].lang}
              aria-current={option === locale ? "true" : undefined}
              onClick={() => ref.current?.removeAttribute("open")}
              className={`flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-base transition-colors hover:bg-black/[.04] dark:hover:bg-white/[.08] ${
                option === locale ? "bg-black/[.06] dark:bg-white/[.1]" : ""
              }`}
            >
              <Flag locale={option} />
              {LOCALE_INFO[option].name}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
