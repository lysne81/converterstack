import Link from "next/link";
import { localizeHref, type Locale } from "../lib/i18n/config";
import { getT } from "../lib/i18n/server";
import type { MessageKey } from "../lib/i18n/messages";

const LINKS: { href: string; label: MessageKey }[] = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Browse" },
  { href: "/timezone", label: "Time zones" },
  { href: "/exchangerate", label: "Exchange rates" },
  { href: "/articles", label: "Articles" },
  { href: "/definitions", label: "Definitions" },
  { href: "/about", label: "About" },
  { href: "/licenses", label: "Licences" },
];

export default function SiteFooter({ locale }: { locale: Locale }) {
  const t = getT(locale);
  return (
    <footer className="mt-auto border-t border-black/[.06] py-8 dark:border-white/[.08]">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-3 px-6 text-center">
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={localizeHref(locale, link.href)}
              className="hover:underline"
            >
              {t(link.label)}
            </Link>
          ))}
          <a
            href="https://github.com/lysne81/converterstack"
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
        </nav>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {t("Fast, no-fuss converters.")}
        </p>
      </div>
    </footer>
  );
}
