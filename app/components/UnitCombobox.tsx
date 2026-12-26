"use client";

import { useI18n } from "../lib/i18n/client";
import { useMemo } from "react";
import type { Unit } from "../lib/units";
import { CATEGORY_LABELS } from "../lib/units";
import Combobox from "./Combobox";

export default function UnitCombobox({
  value,
  options,
  onChange,
  label,
}: {
  value: string;
  options: Unit[];
  onChange: (id: string) => void;
  label: string;
}) {
  const { t } = useI18n();
  const comboOptions = useMemo(
    () =>
      options.map((unit) => ({
        id: unit.id,
        symbol: unit.symbol,
        label: t(unit.label),
        keywords: [unit.label],
        meta: t(CATEGORY_LABELS[unit.category]),
      })),
    [options, t],
  );

  return (
    <Combobox
      value={value}
      options={comboOptions}
      onChange={onChange}
      label={label}
      placeholder={t("Select unit")}
      searchPlaceholder={t("Search units…")}
      searchLabel={t("Search units")}
    />
  );
}
