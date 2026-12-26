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

English is served at `/`. German, French, Norwegian, Japanese, Chinese and Arabic are served under `/de`, `/fr`, `/nb`, `/ja`, `/zh` and `/ar`. Only the UI of the main pages is translated; unit-pair pages, articles and definitions are English.

- **Add a string:** add it to a file in `app/lib/i18n/messages/` (the key is the English text, the values are in the order de, fr, nb, ja, zh, ar), then use `t("…")`.
- **Add a language:** add it in `app/lib/i18n/config.ts` and add its translation to every message. TypeScript reports missing ones.
- **Add a localized page:** put the body in `app/views/`, add routes under `app/(en)/` and `app/[slug]/`, and add the path to `LOCALIZED_PATHS`.

## Contributing

Issues and pull requests are welcome on
[GitHub](https://github.com/lysne81/converterstack), though the project is working on and maintained sporadically. See the `/licenses`
page in the app for third-party attributions.


## License

This project is licensed under the [MIT License](./LICENSE).
