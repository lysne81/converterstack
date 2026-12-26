import type { Locale } from "./config";

type SearchTerms = {
  /** Words such as "to" that join two units and match nothing by themselves. */
  connectors?: string[];
  timezone?: string[];
  currency?: string[];
  file?: string[];
};

const SPANISH: SearchTerms = {
  connectors: ["a", "en"],
  timezone: ["huso", "husos", "horario", "horarios", "hora"],
  currency: ["moneda", "monedas", "divisas", "cambio", "cotizaciones"],
  file: ["archivo", "archivos"],
};

const PORTUGUESE: SearchTerms = {
  connectors: ["para", "em"],
  timezone: ["fuso", "fusos", "horário", "horários", "hora"],
  currency: ["moeda", "moedas", "câmbio", "câmbios", "cotações"],
  file: ["ficheiro", "ficheiros", "arquivo", "arquivos"],
};

export const SEARCH_TERMS: Partial<Record<Locale, SearchTerms>> = {
  de: {
    connectors: ["in", "nach", "zu"],
    timezone: ["zeitzone", "zeitzonen", "uhrzeit"],
    currency: ["währung", "währungen", "wechselkurs", "wechselkurse"],
    file: ["datei", "dateien"],
  },
  fr: {
    connectors: ["en", "à", "vers"],
    timezone: ["fuseau", "fuseaux", "horaire", "horaires", "heure"],
    currency: ["devise", "devises", "monnaie", "change"],
    file: ["fichier", "fichiers"],
  },
  nb: {
    connectors: ["til"],
    timezone: ["tidssone", "tidssoner", "klokke"],
    currency: ["valuta", "valutaer", "valutakurs"],
    file: ["fil", "filer"],
  },
  ja: {
    timezone: ["タイムゾーン", "時差"],
    currency: ["為替", "通貨"],
    file: ["ファイル"],
  },
  zh: {
    timezone: ["时区", "时差"],
    currency: ["汇率", "货币"],
    file: ["文件"],
  },
  ar: {
    connectors: ["إلى", "من"],
    timezone: ["المناطق", "منطقة", "الزمنية", "التوقيت"],
    currency: ["العملات", "عملة", "الصرف"],
    file: ["ملف", "ملفات", "الملفات"],
  },
  es: SPANISH,
  "es-ar": SPANISH,
  it: {
    connectors: ["a", "in"],
    timezone: ["fuso", "fusi", "orario", "orari"],
    currency: ["valuta", "valute", "cambio"],
    file: ["file"],
  },
  ru: {
    connectors: ["в"],
    timezone: ["часовой", "часовые", "пояс", "пояса", "время"],
    currency: ["валюта", "валют", "валюты", "курс", "курсы"],
    file: ["файл", "файлы"],
  },
  pt: PORTUGUESE,
  "pt-br": PORTUGUESE,
  hi: {
    connectors: ["से", "में"],
    timezone: ["समय", "क्षेत्र"],
    currency: ["मुद्रा", "विनिमय"],
    file: ["फ़ाइल", "फ़ाइलें"],
  },
};
