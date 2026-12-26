# ConverterStack

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/lysne81/converterstack/blob/main/LICENSE)

ConverterStack is a fast, free, no-fuss converter for units, exchange rates,
time zones and files, built with [Next.js](https://nextjs.org). Most
conversions run entirely in the browser.

- **Repository:** https://github.com/lysne81/converterstack
- **Issues / feature requests:** https://github.com/lysne81/converterstack/issues
- **License:** [MIT](./LICENSE)

## Getting Started

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Languages

English is served at `/`. The other languages are served under their own prefix: `/de` German, `/fr` French, `/nb` Norwegian, `/ja` Japanese, `/zh` Chinese, `/ar` Arabic, `/es` Spanish (Spain), `/es-ar` Spanish (Argentina), `/it` Italian, `/ru` Russian, `/pt` Portuguese (Portugal), `/pt-br` Portuguese (Brazil) and `/hi` Hindi. The main pages and articles are translated; unit-pair pages and definitions are English.

Messages (the key is the English text) are stored in two ways in `app/lib/i18n/messages/`:

- **Tables** (`TABLE_LOCALES`: de, fr, nb, ja, zh, ar): `common.ts`, `files.ts`, `pages.ts` and `units.ts` hold one tuple per string, with values in that order.
- **Files** (`FILE_LOCALES`, all other languages): one file per locale in `locales/`.

Common tasks:

- **Add a string:** add it to a table file and to every file in `locales/`, then use `t("…")`. TypeScript reports missing ones.
- **Add a language:** add a file in `locales/`, register it in `locales/index.ts`, and add the code to `FILE_LOCALES` and `LOCALE_INFO` in `app/lib/i18n/config.ts`. Add its flag to `public/flags/`.
- **Add a localized page:** put the body in `app/views/`, add routes under `app/(en)/` and `app/[slug]/`, and add the path to `LOCALIZED_PATHS`.
- **Translate an article:** add its slug in `app/lib/i18n/translatedArticles.ts`, then add the text in `app/articles/translations/<locale>.tsx`. A new locale file must also be registered in `app/articles/localized.ts`.

## Contributing

Issues and pull requests are welcome on
[GitHub](https://github.com/lysne81/converterstack), though the project is working on and maintained sporadically. See the `/licenses`
page in the app for third-party attributions.


## License

This project is licensed under the [MIT License](./LICENSE).
