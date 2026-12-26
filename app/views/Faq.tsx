import type { MessageKey } from "../lib/i18n/messages";
import type { T } from "../lib/i18n/translate";

export type FaqEntry = { question: MessageKey; answer: MessageKey };

export function faqJsonLd(faq: FaqEntry[], t: T) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: t(question),
      acceptedAnswer: { "@type": "Answer", text: t(answer) },
    })),
  };
}

/** The "nothing is uploaded" section of the file tool pages. */
export default function Faq({
  faq,
  intro,
  t,
}: {
  faq: FaqEntry[];
  intro: MessageKey;
  t: T;
}) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="flex scroll-mt-6 flex-col gap-4"
    >
      <h2 id="faq-heading" className="text-lg font-semibold tracking-tight">
        {t("Private by design — no upload, no sign-up")}
      </h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{t(intro)}</p>
      <dl className="flex flex-col gap-4">
        {faq.map(({ question, answer }) => (
          <div key={question} className="flex flex-col gap-1">
            <dt className="text-sm font-semibold">{t(question)}</dt>
            <dd className="text-sm text-zinc-600 dark:text-zinc-400">
              {t(answer)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
