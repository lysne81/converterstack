import {
  ArticleFAQ,
  ArticleSection,
  ArticleSubsection,
  ConverterLink,
  type ArticleFaqItem,
} from "../../components/articles/ArticleContent";
import type { TranslationsFor } from "./types";

const CELSIUS_FAHRENHEIT_FAQ: ArticleFaqItem[] = [
  {
    question: "Hva er formelen for å regne om fra celsius til fahrenheit?",
    answer:
      "Gang celsiustemperaturen med 9/5 (1,8) og legg til 32: °F = (°C × 9/5) + 32. Går du andre veien, trekker du fra 32 og ganger med 5/9: °C = (°F − 32) × 5/9.",
  },
  {
    question: "Hvorfor fryser vann ved 32 °F og ikke ved 0 °F?",
    answer:
      "Daniel Fahrenheit bygde skalaen rundt en saltlake i laboratoriet (0 °F) og, uavhengig av det, kroppstemperaturen hos mennesker (opprinnelig satt til rundt 96 °F). At vannets fryse- og kokepunkt havnet på 32 °F og 212 °F, var nærmest tilfeldig. Celsius valgte derimot de runde tallene 0 og 100.",
  },
  {
    question: "Finnes det en temperatur der celsius og fahrenheit er like?",
    answer:
      "Ja, −40 °C og −40 °F er samme temperatur. Der krysser de to lineære skalaene hverandre.",
  },
  {
    question: "Hvilke land bruker fortsatt fahrenheit?",
    answer:
      "USA er det viktigste landet som bruker fahrenheit til daglig, sammen med noen få andre områder, som Bahamas, Belize og Caymanøyene. Nesten alle andre land bruker celsius.",
  },
];

export const NB_ARTICLES: TranslationsFor<"nb"> = {
  "celsius-fahrenheit-formula-and-history": {
    title: "Celsius og fahrenheit: formelen og historien bak to temperaturskalaer",
    description:
      "Formelen for å regne mellom celsius og fahrenheit, hvordan skalaene ble definert, og hvorfor USA fortsatt måler temperatur i fahrenheit når det meste av verden bruker celsius.",
    faq: CELSIUS_FAHRENHEIT_FAQ,
    howTo: {
      name: "Regn om fra celsius til fahrenheit",
      steps: [
        { name: "Gang med 9/5", text: "Gang celsiustemperaturen med 9/5 (1,8)." },
        { name: "Legg til 32", text: "Legg 32 til resultatet for å få temperaturen i fahrenheit." },
      ],
    },
    content: (
      <>
        <p>
          Celsius og fahrenheit er begge lineære temperaturskalaer, så du regner
          mellom dem med en fast formel: Gang en celsiusverdi med 9/5 og legg til
          32 for å få fahrenheit, eller trekk fra 32 og gang med 5/9 for å gå fra
          fahrenheit til celsius. Skalaene er ulike fordi de ble definert ut fra
          forskjellige referansepunkter med omtrent to tiårs mellomrom, ikke
          fordi den ene er mer vitenskapelig grunnleggende enn den andre.
        </p>

        <ArticleSection title="Slik ble skalaene definert">
          <ArticleSubsection title="Fahrenheit: en laboratorieblanding og kroppstemperaturen">
            <p>
              Den tyske fysikeren Daniel Gabriel Fahrenheit la frem skalaen sin
              rundt 1724. Han satte 0&nbsp;°F nær frysepunktet til en mettet
              saltlake (salt og is), en av de kaldeste stabile temperaturene han
              kunne lage i et laboratorium på den tiden. Uavhengig av det satte
              han kroppstemperaturen til rundt 96&nbsp;°F. Med den kalibreringen
              havnet vannets fryse- og kokepunkt på 32&nbsp;°F og 212&nbsp;°F,
              altså 180 grader fra hverandre. Derfor virker inndelingen noe
              tilfeldig.
            </p>
          </ArticleSubsection>
          <ArticleSubsection title="Celsius: bygd på vann">
            <p>
              Den svenske astronomen Anders Celsius la frem skalaen sin i 1742 og
              brukte vannets fryse- og kokepunkt direkte: først 0° for koking og
              100° for frysing, senere snudd til dagens 0&nbsp;°C for frysing og
              100&nbsp;°C for koking. Fordi skalaen har runde tall for et stoff
              som finnes overalt, ble celsius grunnlaget for temperaturenheten i
              det metriske systemet og senere for kelvin.
            </p>
          </ArticleSubsection>
        </ArticleSection>

        <ArticleSection title="Omregningsformelen">
          <p>Begge skalaene er lineære, så én formel holder i hver retning:</p>
          <ul className="list-disc space-y-1 ps-5">
            <li>
              <strong>Celsius til fahrenheit:</strong> °F = (°C × 9/5) + 32
            </li>
            <li>
              <strong>Fahrenheit til celsius:</strong> °C = (°F − 32) × 5/9
            </li>
          </ul>
          <p>
            Skalaene møtes ved −40 grader: −40&nbsp;°C er nøyaktig −40&nbsp;°F,
            det eneste punktet der de er like.
          </p>
        </ArticleSection>

        <ArticleSection title="Hvorfor USA fortsatt bruker fahrenheit">
          <p>
            Fahrenheit er fortsatt hverdagsstandarden i USA (og brukes sammen med
            celsius noen få andre steder), mest på grunn av treghet. Da det
            metriske systemet spredte seg på 1800- og 1900-tallet, var fahrenheit
            allerede godt innarbeidet i værmeldinger, termostater og matlaging i
            USA. Mange amerikanere synes også at den finere inndelingen passer
            godt til å beskrive været, siden vanlige utetemperaturer fordeler seg
            over flere hele tall (omtrent 0–100) enn i celsius.
          </p>
        </ArticleSection>

        <ArticleFAQ locale="nb" items={CELSIUS_FAHRENHEIT_FAQ} />

        <ConverterLink
          href="/celsius-fahrenheit"
          title="Kalkulator fra celsius til fahrenheit"
          description="Regn om en bestemt temperatur mellom celsius og fahrenheit."
        />
      </>
    ),
  },
};
