"use client";

import {useI18n} from "./i18n/client";
import { useEffect, useMemo, useState } from "react";
import { getCurrencies, isCurrencyCode, type Currency } from "./currency";

const EMPTY: readonly Currency[] = [];

/**
 * Currency list from /currencies.json. Empty on the server and on first paint,
 * then populated once the lazy fetch resolves. `getCurrencies()` is memoised,
 * so any number of mounted components share a single request.
 */
export function useCurrencies(): readonly Currency[] {
    const {locale, intl} = useI18n();
    const [currencies, setCurrencies] = useState<readonly Currency[]>(EMPTY);

    useEffect(() => {
        let cancelled = false;
        getCurrencies()
            .then((loaded) => {
                if (!cancelled) setCurrencies(loaded);
            })
            .catch(() => {
                // The UI degrades to bare codes; nothing to surface here.
            });
        return () => {
            cancelled = true;
        };
    }, []);

    return useMemo(() => {
        if (locale === "en") return currencies;
        const names = new Intl.DisplayNames(intl, {type: "currency", fallback: "none"});
        // `of` throws on anything but three letters, e.g. the crypto code AVAX.
        return currencies.map((c) => ({
            ...c,
            name: (isCurrencyCode(c.code) && names.of(c.code)) || c.name,
        }));
    }, [currencies, locale, intl]);
}
