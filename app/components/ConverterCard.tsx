"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useI18n } from "../lib/i18n/client";
import { CATEGORY_LABELS, exampleFor, type Unit } from "../lib/units";
import { CategoryIcon, KIND_STYLE, type CardKind } from "./ConverterIcons";

type CommonProps = {
  href: string;
  active?: boolean;
  onMouseEnter?: () => void;
  /**
   * Optional slot on the eyebrow row, used by file cards to flag conversions
   * this browser cannot run. Pass a client component so the badge only appears
   * once capability probing has resolved — the card itself stays server-rendered.
   */
  badge?: ReactNode;
};

type Props = CommonProps &
  (
    | { from: Unit; to: Unit }
    | { kind: CardKind; eyebrow: string; title: ReactNode; subtitle: ReactNode }
  );

export default function ConverterCard(props: Props) {
  const { href, active = false, onMouseEnter, badge } = props;
  const isPair = "from" in props;
  const { t, href: localize, intl } = useI18n();

  const kind: CardKind = isPair ? props.from.category : props.kind;
  const eyebrow = isPair ? t(CATEGORY_LABELS[props.from.category]) : props.eyebrow;
  const subtitle = isPair ? exampleFor(props.from, props.to, intl) : props.subtitle;
  const style = KIND_STYLE[kind];

  return (
    <Link
      href={localize(href)}
      onMouseEnter={onMouseEnter}
      className={`relative flex h-full flex-col overflow-hidden rounded-lg border py-2.5 ps-4 pe-3 shadow-sm transition-colors ${
        active
          ? "border-transparent bg-black/[.06] shadow-md dark:bg-white/[.1]"
          : "border-black/10 bg-black/[.02] hover:border-transparent hover:bg-black/[.06] hover:shadow-md dark:border-white/15 dark:bg-white/[.03] dark:hover:bg-white/[.1]"
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-0 start-0 w-[3px] ${style.bar}`}
      />
      <span
        className={`flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide ${style.text}`}
      >
        <CategoryIcon kind={kind} />
        {eyebrow}
        {badge}
      </span>

      {isPair ? (
        <span className="mt-0.5 text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">
            {t(props.from.label)}
          </span>
          <span className={`mx-1 ${style.text}`} aria-hidden>
            <span className="inline-block rtl:-scale-x-100">→</span>
          </span>
          <span className="font-semibold">{t(props.to.label)}</span>
        </span>
      ) : (
        <span className="mt-0.5 text-sm font-medium">{props.title}</span>
      )}

      <span className="text-xs text-zinc-500 dark:text-zinc-400">
        {subtitle}
      </span>
    </Link>
  );
}
