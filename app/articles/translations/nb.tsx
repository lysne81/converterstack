import Link from "next/link";
import {
  ArticleCallout,
  ArticleFAQ,
  ArticleSection,
  ArticleSubsection,
  ConverterLink,
  type ArticleFaqItem,
} from "../../components/articles/ArticleContent";
import {
  DefinitionTable,
  DefinitionTableCell,
  DefinitionTableHeadCell,
  DefinitionTableRow,
} from "../../components/definitions/DefinitionTable";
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
      "Daniel Fahrenheit bygde skalaen rundt en saltlake i laboratoriet (0 °F) og kroppstemperaturen (opprinnelig satt til omtrent 96 °F), og dermed havnet vannets frysepunkt og kokepunkt på 32 °F og 212 °F. Celsius tok i stedet utgangspunkt i vannet selv: først 0 for koking og 100 for frysing, senere byttet om.",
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

const TZ_FAQ: ArticleFaqItem[] = [
  {
    "question": "Hva er UTC?",
    "answer": "UTC (koordinert universaltid) er den globale tidsreferansen som erstattet Greenwich middeltid som grunnlag for sivil tid. Normaltiden i hver sone er definert som et avvik fra UTC, for eksempel UTC−5 eller UTC+9, og soner med sommertid stiller vanligvis klokka én time fram deler av året."
  },
  {
    "question": "Hvorfor følger tidssonene grenser i stedet for rette linjer?",
    "answer": "Et rent geografisk system ville delt verden i 24 rette belter på 15 lengdegrader. I praksis justerer myndighetene grensene slik at de følger lande- og delstatsgrenser av økonomiske og administrative hensyn. Derfor går tidssonekartet i sikksakk."
  },
  {
    "question": "Har alle land sommertid?",
    "answer": "Nei. Det meste av Europa og Nord-Amerika har sommertid, men de fleste land i Afrika og Asia har det ikke. Datoene varierer, og noen områder står utenfor, for eksempel det meste av Arizona i USA (Navajo Nation har sommertid)."
  },
  {
    "question": "Hvorfor endrer tidsforskjellen mellom to byer seg gjennom året?",
    "answer": "Når to steder stiller klokken på ulike datoer, kan antall timer mellom dem endre seg i noen uker hvert år. New York og London har for eksempel vanligvis 5 timers forskjell, men bare 4 timer i noen uker om våren fordi USA starter sommertiden før Storbritannia."
  },
  {
    "question": "Hvem bestemte hvordan tidssonene skulle deles inn?",
    "answer": "Rammeverket går tilbake til den internasjonale meridiankonferansen i Washington i 1884, med utsendinger fra 25 nasjoner, som anbefalte Greenwich som nullmeridian. Den fastsatte ikke dagens tidssoner: Landene innførte dem hver for seg og har siden justert grenser og sommertidsregler."
  }
];

const MI_FAQ: ArticleFaqItem[] = [
  {
    "question": "Hvilke land bruker fortsatt de britisk-amerikanske enhetene?",
    "answer": "USA er det tydeligste eksempelet, med engelske mil, pund og fahrenheit til daglig. Liberia og Myanmar nevnes også ofte, selv om begge har innført metriske enheter i varierende grad. Storbritannia bruker en blanding, med engelske mil på veiskiltene og metriske enheter i det meste ellers."
  },
  {
    "question": "Har USA prøvd å gå over til det metriske systemet?",
    "answer": "Ja. Metric Conversion Act fra 1975 la opp til frivillig omlegging uten frister, og arbeidet stoppet i stor grad opp. En endring i 1988 gjorde metriske enheter til det foretrukne systemet for handel og næringsliv. De er allerede standard i amerikansk forskning, medisin, forsvar og eksportindustri."
  },
  {
    "question": "Hva er grunnenhetene i det metriske systemet?",
    "answer": "SI definerer sju grunnenheter: meter (lengde), kilogram (masse), sekund (tid), ampere (elektrisk strøm), kelvin (temperatur), mol (stoffmengde) og candela (lysstyrke). Alle andre metriske enheter avledes av disse."
  },
  {
    "question": "Er det britisk-amerikanske systemet mindre nøyaktig enn det metriske?",
    "answer": "Nei, begge kan uttrykke en størrelse så nøyaktig du vil. Forskjellen i praksis er at metriske enheter følger tierpotenser, som gjør regningen enklere, mens de britisk-amerikanske har uregelmessige forhold som 12 tommer i en fot og 16 unser i et pund."
  }
];

const BK_FAQ: ArticleFaqItem[] = [
  {
    "question": "Hvor mange gram er det i en kopp?",
    "answer": "Det kommer an på ingrediensen, for en kopp måler volum og gram måler masse. En amerikansk kopp hvetemel er omtrent 120–125 g, en kopp sukker omtrent 200 g og en kopp vann omtrent 237 g."
  },
  {
    "question": "Hvor mange spiseskjeer er det i en kopp?",
    "answer": "Det er 16 spiseskjeer i en amerikansk kopp og 3 teskjeer i en spiseskje."
  },
  {
    "question": "Er en amerikansk kopp like stor som en metrisk kopp?",
    "answer": "Nei. Den amerikanske koppen rommer omtrent 237 ml (avrundet til 240 ml på amerikanske næringsdeklarasjoner), mens den metriske koppen i Australia, New Zealand og noen britiske oppskrifter er 250 ml, omtrent 6 % mer. Det betyr sjelden noe i vanlig matlaging, men kan gjøre det i presis baking."
  },
  {
    "question": "Hvorfor veier profesjonelle bakere ingrediensene i stedet for å bruke kopper?",
    "answer": "Volummål som kopper påvirkes av hvordan ingrediensen pakkes eller øses, så samme oppskrift kan gi ulikt resultat. Veiing fjerner den variasjonen, og derfor er vektmål standard i profesjonell og metrisk baking."
  }
];

const MW_FAQ: ArticleFaqItem[] = [
  {
    "question": "Er masse det samme som vekt?",
    "answer": "Nei. Masse er mengden stoff i en gjenstand og endrer seg ikke med stedet. Vekt er tyngdekraften som virker på massen, og den endrer seg. En gjenstand veier mindre på månen enn på jorda, selv om massen er den samme."
  },
  {
    "question": "Hvor mange pund er det i et kilogram?",
    "answer": "Ett kilogram er omtrent 2,20462 pund."
  },
  {
    "question": "Hvor mange unser er det i et pund?",
    "answer": "Det er 16 avoirdupois-unser i et pund, systemet som brukes til hverdagsvarer og kroppsvekt. Troy-unsen for edle metaller er litt tyngre og følger ikke samme forhold."
  },
  {
    "question": "Hvorfor kan både kilogram og pund brukes som vektenheter til daglig?",
    "answer": "På jordoverflaten er tyngdekraften nesten konstant, så vekten er proporsjonal med massen. Både kilogram og pund (lb) måler masse, som vi til daglig kaller vekt. Pund-kraft (lbf) er, i likhet med newton, en egen enhet for kraft."
  }
];

const LA_FAQ: ArticleFaqItem[] = [
  {
    "question": "Hvor mange kvadratmeter er det i en acre?",
    "answer": "Én acre er omtrent 4 047 kvadratmeter, eller ca. 0,405 hektar."
  },
  {
    "question": "Hva brukes hektar til?",
    "answer": "Hektar (10 000 kvadratmeter, eller 100 m × 100 m) er den metriske standardenheten for landareal og brukes om gårder, skog, parker og arealplanlegging i de fleste land utenom USA."
  },
  {
    "question": "Hvor kommer acre fra?",
    "answer": "Acre oppsto i middelalderens England som arealet et oksespann kunne pløye på en dag, omtrent én furlong (660 fot) lang og én chain (66 fot) bred. Derfor har den en uvanlig størrelse sammenlignet med moderne kvadratenheter."
  },
  {
    "question": "Hvor stor er en fotballbane i acre?",
    "answer": "En vanlig amerikansk fotballbane med målsonene dekker omtrent 1,32 acre (ca. 0,53 hektar)."
  }
];

const HP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Hvor mange kilowatt er 100 hestekrefter?",
    "answer": "100 mekaniske hestekrefter er omtrent 74,6 kilowatt, med standardomregningen 1 hp ≈ 0,746 kW."
  },
  {
    "question": "Hvorfor oppgir europeiske biler effekten i kW?",
    "answer": "EU bruker det metriske systemet i offisielle kjøretøyspesifikasjoner, så effekten måles i kilowatt. Mange produsenter oppgir både kW og hestekrefter (PS), siden hestekrefter fortsatt er kjent for kundene."
  },
  {
    "question": "Er hestekraft en enhet for energi eller effekt?",
    "answer": "Effekt. Hestekrefter måler hvor raskt arbeid utføres (som watt), ikke mengden energi. James Watt definerte enheten for å sammenligne dampmaskiner med en hest."
  },
  {
    "question": "Er alle «hestekrefter» like?",
    "answer": "Nei. Mekaniske, metriske (PS eller CV) og elektriske hestekrefter er litt ulike – de metriske er ca. 1,4 % mindre enn de mekaniske – så omregnede tall kan variere litt etter hvilken definisjon produsenten bruker."
  }
];

const CJ_FAQ: ArticleFaqItem[] = [
  {
    "question": "Er en matkalori det samme som en kalori i fysikken?",
    "answer": "Nei. En matkalori (kcal) er 1 000 fysiske kalorier (cal). Næringsdeklarasjoner bruker kilokalorier, så en matbit på 200 «kalorier» inneholder egentlig 200 000 fysiske kalorier."
  },
  {
    "question": "Hvor mange joule er det i en kalori?",
    "answer": "Én liten kalori er omtrent 4,184 joule. Én matkalori (kilokalori) er omtrent 4 184 joule, eller ca. 4,18 kJ."
  },
  {
    "question": "Hvorfor bruker matvarer kilokalorier i stedet for joule?",
    "answer": "Det er historisk: Kalorimerkingen begynte sent på 1800-tallet og festet seg før joule ble innført som SI-enhet. Mange land, blant annet i EU, oppgir nå både kJ og kcal."
  },
  {
    "question": "Hvem er joule oppkalt etter?",
    "answer": "Joule er oppkalt etter James Prescott Joule, en engelsk fysiker på 1800-tallet som påviste sammenhengen mellom varme, arbeid og mekanisk energi."
  }
];

const BP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Hvor mange PSI er det i en bar?",
    "answer": "Én bar er omtrent 14,5 PSI (pund per kvadrattomme)."
  },
  {
    "question": "Hva er en pascal, enkelt forklart?",
    "answer": "SI-enheten for trykk: én newton på én kvadratmeter. Den er svært liten, så værmeldinger bruker vanligvis hektopascal (hPa), eller kilopascal (kPa) i noen land, og teknikken ofte megapascal (MPa)."
  },
  {
    "question": "Hvilket dekktrykk bør jeg ha?",
    "answer": "Det kommer an på bilen og dekket. Bruk produsentens anbefaling, vanligvis på et klistremerke ved førerdøren eller i instruksjonsboken, ikke maksimaltrykket på dekksiden."
  },
  {
    "question": "Hvorfor bruker noen land bar og andre PSI?",
    "answer": "Bar er vanlig i Europa og mye av verden fordi det ligger nær normalt lufttrykk og passer inn i det metriske systemet. PSI er standard i USA fordi enheten historisk er brukt for dekk, verktøy og industriutstyr."
  }
];

const KN_FAQ: ArticleFaqItem[] = [
  {
    "question": "Hvorfor bruker skip og fly knop i stedet for mph?",
    "answer": "En knop er én nautisk mil i timen, og en nautisk mil er omtrent ett bueminutt i breddegrad. Dermed er farten lett å knytte til posisjoner på sjøkartet, og derfor har enheten holdt seg til sjøs og i lufta."
  },
  {
    "question": "Hvor mange mph er én knop?",
    "answer": "Omtrent 1,15 mph, eller nøyaktig 1,852 km/t."
  },
  {
    "question": "Hvorfor bruker Storbritannia mph på veiskilt, men metriske enheter ellers?",
    "answer": "Storbritannia la delvis om til metriske enheter sent på 1900-tallet, men beholdt miles på veiene på grunn av kostnaden og bryet med å bytte skilt. Det meste av resten av verden bruker km/t."
  },
  {
    "question": "Hva er forskjellen på en nautisk mil og en engelsk mil?",
    "answer": "En nautisk mil (nøyaktig 1852 m) er lengre enn en engelsk landmil (ca. 1,609 km). Den nautiske bygger på jordas omkrets, mens landmilen har røtter i gamle romerske og engelske flatemål."
  }
];

const MH_FAQ: ArticleFaqItem[] = [
  {
    "question": "Hvem skapte det metriske systemet?",
    "answer": "Franske vitenskapsfolk utviklet det under revolusjonen på 1790-tallet, på oppdrag fra det franske vitenskapsakademiet, for å erstatte lappeteppet av lokale enheter med et rasjonelt desimalsystem."
  },
  {
    "question": "Hvordan er meteren definert i dag?",
    "answer": "Siden 1983 har meteren vært definert som avstanden lyset går i vakuum på 1/299 792 458 sekund, altså en naturkonstant og ikke en gjenstand som den gamle platinastaven."
  },
  {
    "question": "Hvilke land bruker ikke det metriske systemet?",
    "answer": "USA er den største økonomien som ikke har innført det fullt ut i dagliglivet, selv om det brukes i vitenskap, medisin og mye av industrien. De fleste andre land har metriske enheter som offisielt system, selv om enkelte gamle enheter lever videre, som pint på britiske puber."
  },
  {
    "question": "Hvorfor var et desimalsystem en forbedring?",
    "answer": "Før varierte enhetene fra område til område og hadde ofte uregelmessige forhold (12 tommer i en fot, 3 fot i en yard), som gjorde handel tungvint. Tierpotenser gjorde regning, vitenskap og internasjonal handel langt enklere."
  }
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
  "how-time-zones-work-utc-dst": {
    title: "Slik virker tidssoner: UTC, sommertid og hvorfor klokkene går ulikt rundt i verden",
    description: "Hvordan tidssoner defineres, hvorfor UTC er det globale referansepunktet, hvorfor sonegrensene følger landegrenser i stedet for rette lengdegrader, og hvorfor sommertid endrer tidsforskjellen mellom to steder i løpet av året.",
    faq: TZ_FAQ,
    content: (
<>
<p>{"En tidssone er et område som bruker ett felles klokkeslett, vanligvis definert som en fast forskjell fra koordinert universaltid (UTC). Verden er delt inn i omtrent 24 slike soner fordi jorda roterer 360 grader på 24 timer, altså 15 lengdegrader i timen. Steder på ulike lengdegrader ser derfor sola til ulike tider og trenger ulike klokkeslett for at «kl. 12» skal ligge nær tidspunktet da sola står høyest. Sommertid legger i noen områder til en sesongbestemt time på toppen av dette, og derfor kan tidsforskjellen mellom to byer endre seg to ganger i året."}</p>

<ArticleSection title={"Hva er tidssoner, og hvorfor trenger vi dem?"}>
<ArticleSubsection title={"Lokal soltid"}>
<p>{"I det meste av historien var tid noe lokalt. Byene stilte klokkene etter sola: Når den sto høyest (sann middag), slo klokka tolv. Denne lokale soltiden holdt i jordbrukssamfunn der man reiste sakte og noen minutters forskjell mellom to byer ikke betydde noe."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Jernbaneproblemet"}>
<p>{"Jernbanen endret dette. Tog kunne bevege seg så langt at rutetabeller basert på hver stasjons egen middagstid fort ble umulige å bruke. På 1800-tallet brukte jernbaneselskapene i USA flere titalls ulike lokale «standardtider», noe som førte til forvirring og noen ganger kollisjoner."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Greenwich-meridianen og UTC"}>
<p>{"Løsningen var standardiserte soner. Den internasjonale meridiankonferansen i Washington i 1884, med utsendinger fra 25 nasjoner, anbefalte Greenwich i England som nullmeridian (0°). I teorien kan kloden deles i 24 belter på 15 grader med én times mellomrom, men statene innførte de offisielle tidssonene hver for seg. Dagens avvik oppgis i forhold til UTC, som har etterfulgt Greenwich middeltid (GMT) som referanse, for eksempel UTC−5 eller UTC+9."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"Hvorfor tidssonene går øst–vest, ikke nord–sør"}>
<p>{"Tidssoner defineres av lengdegradene, linjene fra Nordpolen til Sydpolen, ikke av breddegradene."}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Hvorfor øst og vest betyr noe:"}</strong>{" Jorda roterer fra vest mot øst, og derfor ser det ut som sola står opp i øst og går ned i vest. Siden ulike lengdegrader vender mot sola til ulike tider, er det middag i London når det er grytidlig morgen i New York og kveld i Tokyo. Det er også derfor du får jetlag av å fly østover eller vestover (for eksempel fra New York til London), men ikke av å fly nesten rett nord eller sør (for eksempel fra New York til Bogotá)."}</li>
<li><strong>{"Hvorfor nord og sør ikke gjør det:"}</strong>{" Breddegraden påvirker klimaet og hvor lenge det er dagslys, men ikke soltiden. Steder på samme lengdegrad, fra Arktis til tropene, har omtrent samme soltid, men ikke nødvendigvis samme klokkeslett, dagslys eller soloppgang."}</li>
</ul>
</ArticleSection>

<ArticleSection title={"Hvorfor sonegrensene går i sikksakk"}>
<p>{"I et rent matematisk system ville tidssonene vært rette linjer med 15 graders mellomrom. På et ekte kart følger grensene i stedet lande- og delstatsgrenser. Myndighetene prioriterer økonomisk og politisk enhet foran geografisk presisjon: Kina strekker seg over fem geografiske tidssoner, men bruker offisielt bare én, Beijing-tid. I USA avgjør delstatsgrensene ofte hvor sonegrensen går, slik at en delstat ikke deles i to. Derfor må du slå opp politiske grenser for å regne mellom tidssoner, ikke bare regne på lengdegrader."}</p>
</ArticleSection>

<ArticleSection title={"Hva er sommertid, og hvorfor finnes den?"}>
<ArticleSubsection title={"Hva sommertid er"}>
<p>{"Sommertid betyr at klokkene stilles én time frem i den varme delen av året og tilbake igjen om høsten. Mens sommertiden gjelder, er stedets forskjell fra UTC én time større enn ved normaltid."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Hvorfor sommertid ble innført"}>
<p>{"Mange tror sommertid ble innført for bøndenes skyld, men bønder har tradisjonelt vært imot den, fordi husdyr følger sola og ikke klokken. Ordningen ble utbredt under første verdenskrig, først i Tyskland og allierte land, for å spare kull ved å flytte en time dagslys fra morgenen (når de fleste sover) til kvelden (når det brukes mer strøm til lys). Senere er den også begrunnet med handel, friluftsliv og trafikksikkerhet om kvelden."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Hvorfor sommertid gjør omregningen vanskelig"}>
<p>{"Sommertid praktiseres ulikt rundt i verden, og det gjør det vanskeligere å regne mellom tidssoner enn med en fast forskjell:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"Det meste av Europa og Nord-Amerika har sommertid."}</li>
<li>{"Det meste av Afrika og Asia har det ikke."}</li>
<li>{"Land med sommertid stiller klokken på ulike datoer. USA og EU begynner og slutter for eksempel i ulike uker."}</li>
<li>{"Noen områder i et land står utenfor (for eksempel det meste av Arizona i USA)."}</li>
</ul>
<p>{"Derfor kan tidsforskjellen mellom to steder endre seg gjennom året. Mellom New York og London er det vanligvis 5 timer, men bare 4 timer i noen uker hver vår, fordi USA starter sommertiden før Storbritannia."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleFAQ locale="nb" items={TZ_FAQ} />

<ArticleCallout title={"Slå opp en bestemt tidssone eller sommertidsplan"}>
<p><Link href="/definitions/timezones/daylight-saving-time" className="underline">{"Definisjonen av sommertid"}</Link>{" viser reglene og de vanlige skiftedatoene for utvalgte regioner (på engelsk). Den "}<Link href="/definitions/timezones" className="underline">{"fullstendige listen over tidssoner"}</Link>{" viser UTC-avviket for hver sone (på engelsk)."}</p>
</ArticleCallout>

<ConverterLink
locale="nb"
href="/timezone"
title={"Tidssonekalkulator"}
description={"Regn om et klokkeslett mellom to soner med dagens avvik, medregnet sommertid."}
/>
</>
    ),
  },
  "metric-vs-imperial-why-the-us-is-different": {
    title: "Metrisk mot britisk-amerikansk: hvorfor USA fortsatt bruker engelske mil, pund og fahrenheit",
    description: "Hvorfor det meste av verden måler i meter, kilogram og celsius, hvorfor USA fortsatt bruker engelske mil, pund og fahrenheit, og hva grunnenhetene i det metriske systemet egentlig er.",
    faq: MI_FAQ,
    content: (
<>
<p>{"Nesten alle land bruker offisielt det metriske systemet (Det internasjonale enhetssystemet, SI). USA er det mest kjente unntaket, der miles, pund og fahrenheit fortsatt brukes til daglig, selv om en lov fra 1988 gjorde metriske enheter til det foretrukne systemet for handel og næringsliv."}</p>

<ArticleSection title={"Hvor de britisk-amerikanske enhetene kommer fra"}>
<p>{"Enhetene som i dag kalles «imperial» – tommer, fot, engelske mil, pund og unser – utviklet seg gjennom århundrer fra romerske, angelsaksiske og engelske middelaldermål, ofte basert på hverdagslige referanser som lengden på en fot eller hvor mye en person kunne bære. Storbritannia formaliserte dem i 1824. USA arvet eldre utgaver av enhetene fra kolonitiden og har beholdt stort sett de samme definisjonene, også etter at Storbritannia selv gikk over mot metriske mål."}</p>
</ArticleSection>

<ArticleSection title={"Hvorfor USA ikke har gått helt over"}>
<p>{"Metric Conversion Act fra 1975 opprettet et råd for frivillig omlegging, men satte ingen frister eller krav. Motstand i befolkningen og industrien, sammen med kostnadene ved å bytte verktøy, skilt og standarder, gjorde at arbeidet rant ut i sanden på 1980-tallet. En endring i 1988 utpekte det metriske systemet som foretrukket for handel og næringsliv og påla føderale etater å bruke det, med unntak."}</p>
<p>{"I praksis bruker USA allerede metriske enheter mye: i vitenskap, medisin, forsvaret og eksportindustrien. Metriske mål står også på amerikanske varer ved siden av de tradisjonelle. Det er særlig i hverdagen – veiskilt, oppskrifter, værmeldinger og kroppsvekt – at de gamle enhetene lever videre."}</p>
</ArticleSection>

<ArticleSection title={"Hva det metriske systemet bygger på"}>
<p>{"Styrken i det metriske systemet er at enhetene følger tierpotenser, så omregning handler om å flytte et komma, ikke gange med et uregelmessig forholdstall. SI definerer sju grunnenheter:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"Meter (m): lengde"}</li>
<li>{"Kilogram (kg): masse"}</li>
<li>{"Sekund (s): tid"}</li>
<li>{"Ampere (A): elektrisk strøm"}</li>
<li>{"Kelvin (K): temperatur"}</li>
<li>{"Mol (mol): stoffmengde"}</li>
<li>{"Candela (cd): lysstyrke"}</li>
</ul>
<p>{"Alle andre metriske enheter, fra kvadratmeter til kilowattimer, er avledet av disse sju."}</p>
</ArticleSection>

<ArticleFAQ locale="nb" items={MI_FAQ} />

<ConverterLink
locale="nb"
href="/km-miles"
title={"Kalkulator fra kilometer til engelske mil"}
description={"Regn om en bestemt avstand mellom kilometer og engelske mil."}
/>
</>
    ),
  },
  "baking-conversions-cups-tablespoons-grams": {
    title: "Målenheter i baking: kopper, spiseskjeer og gram",
    description: "Slik regner du mellom kopper, spiseskjeer og gram når du baker, hvorfor vekten av en kopp avhenger av hva du fyller den med, og hvorfor veiing gir jevnere resultat.",
    faq: BK_FAQ,
    howTo: {"name":"Regn om fra kopper til gram når du baker","steps":[{"name":"Finn ingrediensen","text":"Merk deg hva du måler, siden gram per kopp varierer med tettheten (mel, sukker og smør er alle forskjellige)."},{"name":"Bruk riktig omregningsfaktor","text":"Gang antall kopper med ingrediensens gram per kopp, for eksempel rundt 120 g per kopp hvetemel."},{"name":"Vei for å være nøyaktig","text":"Bruk kjøkkenvekt når oppskriften krever presise forhold, siden volummål varierer mer enn én faktor kan rette opp."}]},
    content: (
<>
<p>{"Kopper og spiseskjeer måler volum, mens gram måler masse (kalt vekt i oppskrifter). Derfor finnes det ingen felles omregning – svaret avhenger av tettheten til ingrediensen. En kopp mel og en kopp sukker har samme volum, men veier ulikt, og derfor oppgir presise oppskrifter, særlig for baking, stadig oftere vekt."}</p>

<ArticleSection title={"Volum og vekt på kjøkkenet"}>
<p>{"Målebeger og måleskjeer måler hvor mye plass en ingrediens tar. En kjøkkenvekt måler massen, vanligvis i gram eller unser. For vann og melk er antall gram omtrent lik antall milliliter; det gjelder ikke mel, sukker eller olje."}</p>
</ArticleSection>

<ArticleSection title={"Vanlige omregninger"}>
<p>{"Noen holdepunkter som er nyttige i matlaging og baking:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 amerikansk kopp = 16 spiseskjeer = 48 teskjeer"}</li>
<li>{"1 spiseskje = 3 teskjeer"}</li>
<li>{"1 amerikansk kopp vann ≈ 237 g"}</li>
<li>{"1 amerikansk kopp hvetemel (fylt med skje, ikke pakket) ≈ 120–125 g"}</li>
<li>{"1 amerikansk kopp sukker ≈ 200 g"}</li>
</ul>
<p>{"Tallene varierer med merke, hvor finmalt ingrediensen er, og hvordan den måles (øst rett fra posen eller fylt med skje og strøket av). Det er en av grunnene til at bakere som vil ha jevne resultater, bruker kjøkkenvekt."}</p>
</ArticleSection>

<ArticleSection title={"Amerikanske og metriske kopper"}>
<p>{"Den amerikanske koppen er 236,6 ml (amerikanske næringsdeklarasjoner bruker 240 ml). Den «metriske koppen» i australske, newzealandske og noen britiske oppskrifter er 250 ml, omtrent 6 % større. Det betyr sjelden noe til daglig, men kan påvirke oppskrifter med nøyaktige forhold, som brød og bakverk."}</p>
</ArticleSection>

<ArticleFAQ locale="nb" items={BK_FAQ} />

<ConverterLink
locale="nb"
href="/cup-tbsp"
title={"Kalkulator fra kopper til spiseskjeer"}
description={"Regn om et bestemt volum mellom kopper og spiseskjeer."}
/>
</>
    ),
  },
  "mass-vs-weight-kg-lb-oz-explained": {
    title: "Masse og vekt: forstå kilogram, pund og unser",
    description: "Den fysiske forskjellen på masse og vekt, hvordan kilogram, pund og unser henger sammen, og hvorfor vekter og oppskrifter til daglig kan behandle masse og vekt som det samme.",
    faq: MW_FAQ,
    howTo: {"name":"Regn om fra kilogram til pund","steps":[{"name":"Gang med 2,20462","text":"Gang massen i kilogram med 2,20462 for å få den i pund."},{"name":"Regn om resten til unser ved behov","text":"Gang desimaldelen av pundverdien med 16 for å få unser."}]},
    content: (
<>
<p>{"Masse og vekt brukes ofte om hverandre, men måler ulike ting. Massen er mengden stoff i en gjenstand og er den samme uansett hvor gjenstanden er. Vekten er kraften tyngdekraften utøver på massen, og den avhenger av stedet. Den samme gjenstanden veier mindre på månen enn på jorda, selv om massen er uendret."}</p>

<ArticleSection title={"Hvorfor forskjellen sjelden betyr noe til daglig"}>
<p>{"På jordoverflaten er tyngdeakselerasjonen nesten konstant, så vekten er proporsjonal med massen nesten overalt der folk bor. Både kilogram og pund (lb) måler masse og fungerer derfor for kroppsvekt, matvarer og frakt. Pund-kraft (lbf) er en egen enhet for kraft."}</p>
</ArticleSection>

<ArticleSection title={"Kilogram, pund og unser"}>
<p>{"Kilogram er SI-grunnenheten for masse. Pund og unse er de tilsvarende britisk-amerikanske enhetene:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 kilogram ≈ 2,20462 pund"}</li>
<li>{"1 pund = 16 unser (avoirdupois)"}</li>
<li>{"1 pund ≈ 453,6 gram"}</li>
</ul>
<p>{"Avoirdupois-unsen, som brukes til hverdagsvarer som mat og kroppsvekt, er ikke den samme som troy-unsen for edle metaller som gull og sølv. En troy-unse er tyngre (ca. 31,1 g mot 28,3 g), og det går bare 12 troy-unser i et troy-pund, ikke 16."}</p>
</ArticleSection>

<ArticleFAQ locale="nb" items={MW_FAQ} />

<ConverterLink
locale="nb"
href="/kg-lb"
title={"Kalkulator fra kilogram til pund"}
description={"Regn om en bestemt masse mellom kilogram og pund."}
/>
</>
    ),
  },
  "acres-hectares-square-meters-land-area-guide": {
    title: "Acre, hektar og kvadratmeter: en guide til arealenheter",
    description: "Hvor acre kommer fra, hvordan den forholder seg til hektar og kvadratmeter, og nyttige holdepunkter for å se for seg vanlige arealenheter.",
    faq: LA_FAQ,
    howTo: {"name":"Regn om fra acre til hektar","steps":[{"name":"Gang med 0,405","text":"Gang arealet i acre med omtrent 0,405 for å få hektar."},{"name":"Regn om til kvadratmeter ved behov","text":"Gang arealet i acre med omtrent 4 047 for å få kvadratmeter."}]},
    content: (
<>
<p>{"Areal måles ulikt i ulike systemer: i acre i land med britisk-amerikanske enheter, og i hektar eller kvadratmeter i det metriske systemet. Én acre er omtrent 4 047 kvadratmeter, eller ca. 0,405 hektar. Det merkelige forholdstallet skyldes at acre oppsto som et praktisk landbruksmål, ikke som en matematisk definert enhet."}</p>

<ArticleSection title={"Hvor acre kommer fra"}>
<p>{"Acre stammer fra middelalderens England og beskrev opprinnelig hvor mye jord et oksespann kunne pløye på en dag. Den ble fastsatt som et rektangel på én furlong (660 fot) ganger én chain (66 fot), altså 43 560 kvadratfot. Fordi opphavet er jordbruk og ikke geometri, går acre ikke opp i runde tall i andre enheter."}</p>
</ArticleSection>

<ArticleSection title={"Hektar og kvadratmeter"}>
<p>{"Hektar er den metriske standardenheten for land: et kvadrat med 100 meter lange sider, altså 10 000 kvadratmeter. Den brukes om gårder, skog, parker og arealplanlegging i de fleste land utenom USA. Kvadratmeter brukes om mindre arealer, som leiligheter og plantegninger."}</p>
</ArticleSection>

<ArticleSection title={"Enhetene i perspektiv"}>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 acre ≈ 4 047 m² ≈ 0,405 hektar"}</li>
<li>{"1 hektar = 10 000 m² ≈ 2,47 acre"}</li>
<li>{"En vanlig amerikansk fotballbane (med målsonene) er ca. 1,32 acre, eller omtrent 0,53 hektar."}</li>
<li>{"Et typisk kvartal i mange amerikanske byer dekker omtrent 2 til 5 acre."}</li>
</ul>
</ArticleSection>

<ArticleFAQ locale="nb" items={LA_FAQ} />

<ConverterLink
locale="nb"
href="/acre-hectare"
title={"Kalkulator fra acre til hektar"}
description={"Regn om et bestemt areal mellom acre og hektar."}
/>
</>
    ),
  },
  "horsepower-vs-kilowatts-engine-power-explained": {
    title: "Hestekrefter mot kilowatt: sammenlign motoreffekt på tvers av land",
    description: "Hvordan hestekrefter og kilowatt begge måler effekt, hvorfor europeiske bilspesifikasjoner oppgir kilowatt, og hvorfor ulike definisjoner av hestekraft gir litt ulike tall.",
    faq: HP_FAQ,
    howTo: {"name":"Regn om fra hestekrefter til kilowatt","steps":[{"name":"Sjekk hvilken hestekraft det er","text":"Finn ut om det er mekaniske (hp), metriske (PS/CV/hk) eller elektriske hestekrefter."},{"name":"Gang med riktig faktor","text":"Regn omtrent 0,7457 kW per mekanisk hp, 0,7355 kW per metrisk hestekraft og nøyaktig 0,746 kW per elektrisk hestekraft."}]},
    content: (
<>
<p>{"Hestekrefter og kilowatt måler begge effekt – hvor raskt arbeid utføres eller energi overføres – ikke energi. Én mekanisk hestekraft er omtrent 0,746 kilowatt. At bilannonser noen ganger viser den ene enheten og noen ganger den andre, skyldes hvilket målesystem landets kjøretøyregler bygger på."}</p>

<ArticleSection title={"Hvor hestekraften kommer fra"}>
<p>{"Den skotske ingeniøren James Watt innførte ordet «hestekraft» på 1700-tallet for å markedsføre sine forbedrede dampmaskiner ved å sammenligne dem med arbeidet til en hest. Enheten har overlevd lenge etter at dampmaskinene ble avløst av forbrennings- og elmotorer, og er fortsatt den vanlige måten å oppgi bileffekt på i USA og flere andre land."}</p>
</ArticleSection>

<ArticleSection title={"Hvorfor Europa bruker kilowatt"}>
<p>{"EUs offisielle kjøretøyspesifikasjoner bruker det metriske systemet, så motoreffekt oppgis juridisk i kilowatt. Mange europeiske produsenter oppgir likevel hestekrefter (eller PS/CV) ved siden av kW, fordi hestekrefter fortsatt sier folk flest mer."}</p>
</ArticleSection>

<ArticleSection title={"Alle hestekrefter er ikke like"}>
<p>{"Det finnes flere historiske definisjoner, og de gir ikke helt samme svar:"}</p>
<DefinitionTable
caption={"Definisjoner av hestekraft"}
head={<>
<DefinitionTableHeadCell>{"Definisjon"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Tilsvarer"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Brukes i"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Mekanisk hestekraft (hp)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 745,7 watt"}</DefinitionTableCell>
<DefinitionTableCell>{"Kjøretøy- og motorspesifikasjoner i USA og Storbritannia"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Metrisk hestekraft (PS eller CV)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 735,5 watt"}</DefinitionTableCell>
<DefinitionTableCell>{"Store deler av det europeiske fastlandet"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Elektrisk hestekraft"}</DefinitionTableCell>
<DefinitionTableCell>{"Nøyaktig 746 watt"}</DefinitionTableCell>
<DefinitionTableCell>{"Elektroteknikk"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Forskjellene er små nok til å overse i en rask sammenligning, men forklarer hvorfor en omregning fra produsentens tall kan avvike noen tideler fra en annen kilde."}</p>
</ArticleSection>

<ArticleFAQ locale="nb" items={HP_FAQ} />

<ConverterLink
locale="nb"
href="/hp-kw"
title={"Kalkulator fra hestekrefter til kilowatt"}
description={"Regn om en bestemt effekt mellom hestekrefter og kilowatt."}
/>
</>
    ),
  },
  "calories-vs-joules-energy-units-explained": {
    title: "Kalorier mot joule: energienheter i mat og fysikk",
    description: "Forskjellen på en matkalori og en fysisk kalori, hvordan kalorier henger sammen med joule, og hvorfor næringsdeklarasjoner og vitenskap bruker ulike energienheter.",
    faq: CJ_FAQ,
    howTo: {"name":"Regn om fra matkalorier til kilojoule","steps":[{"name":"Finn kaloriverdien","text":"Merk deg energiinnholdet i kilokalorier (kcal), det som på matvarer kalles «kalorier»."},{"name":"Gang med 4,184","text":"Gang kcal-verdien med 4,184 for å få kilojoule (kJ)."}]},
    content: (
<>
<p>{"Kalorien og joulen måler begge energi, men kommer fra ulike vitenskapelige tradisjoner. Joule er SI-enheten for energi og brukes i fysikk og teknikk. Kalorien er en eldre enhet, opprinnelig definert ut fra oppvarming av vann, og dominerer fortsatt matmerkingen som kilokalori – «kaloriene» på næringsdeklarasjonen."}</p>

<ArticleSection title={"Matkalorien mot den fysiske kalorien"}>
<p>{"Dette er den vanligste kilden til forvirring: «Kalorien» på næringsdeklarasjonen (kcal) er egentlig en kilokalori, altså 1 000 små kalorier. En matbit på 200 kalorier inneholder 200 000 små kalorier. Skikken med å kalle kilokalorien «kalori» går tilbake til 1800-tallets ernæringsvitenskap og har holdt seg."}</p>
</ArticleSection>

<ArticleSection title={"Omregning mellom kalorier og joule"}>
<DefinitionTable
caption={"Omregning mellom kalorier og joule"}
head={<>
<DefinitionTableHeadCell>{"Enhet"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Tilsvarer"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 liten kalori (cal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4,184 joule"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 kilokalori (kcal, matkalori)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4 184 joule ≈ 4,18 kJ"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Joule er oppkalt etter James Prescott Joule, som på 1800-tallet viste at varme og mekanisk arbeid er likeverdige – et grunnleggende resultat i termodynamikken. Siden joule er SI-enheten, foretrekkes den vanligvis i vitenskap og teknikk (med unntak av strømregningen i kWh)."}</p>
</ArticleSection>

<ArticleSection title={"Hvorfor matmerkingen ikke bare bruker joule"}>
<p>{"I noen land, blant annet i EU og Norge, må kilojoule stå på emballasjen sammen med kilokalorier. USA og flere andre land bruker fortsatt bare kilokalorier, mest fordi «kalorier» er så innarbeidet i folks forståelse av kosthold."}</p>
</ArticleSection>

<ArticleFAQ locale="nb" items={CJ_FAQ} />

<ConverterLink
locale="nb"
href="/kwh-kcal"
title={"Kalkulator fra kilowattimer til kilokalorier"}
description={"Regn om en bestemt energimengde mellom kilowattimer og kilokalorier."}
/>
</>
    ),
  },
  "bar-psi-pascal-pressure-units-explained": {
    title: "Bar, PSI og pascal: forstå trykkenheter",
    description: "Hva pascal, bar og PSI måler, hvordan de henger sammen, og hvorfor værmeldinger, dekktrykkmålere og tekniske spesifikasjoner bruker ulike trykkenheter.",
    faq: BP_FAQ,
    howTo: {"name":"Regn om fra PSI til bar","steps":[{"name":"Gang med 0,0689","text":"Gang trykket i PSI med omtrent 0,0689 for å få bar."},{"name":"Regn om til pascal ved behov","text":"Gang trykket i PSI med omtrent 6 895 for å få pascal."}]},
    content: (
<>
<p>{"Trykk – kraft fordelt på et areal – måles i flere enheter: pascal (SI-enheten), bar (vanlig i Europa, blant annet for dekktrykk) og PSI, pund per kvadrattomme (standard i USA for dekk, verktøy og rør). Alle tre beskriver den samme fysiske størrelsen, bare med ulik skala."}</p>

<ArticleSection title={"Pascal: SI-enheten for trykk"}>
<p>{"Én pascal (Pa) er én newton fordelt på én kvadratmeter. Det er en liten enhet: Normalt lufttrykk er ca. 101 325 Pa. Derfor bruker værmeldinger hektopascal (hPa) eller kilopascal (kPa), og tekniske spesifikasjoner ofte megapascal (MPa)."}</p>
</ArticleSection>

<ArticleSection title={"Bar og PSI til daglig"}>
<p>{"Én bar er definert som nøyaktig 100 000 Pa, valgt fordi det ligger nær lufttrykket ved havnivå (1 bar ≈ 0,987 atm). Det gjør bar praktisk for trykk folk kjenner, som dekktrykk og vanntrykk. PSI er den britisk-amerikanske enheten som fortsatt er standard i USA."}</p>
<DefinitionTable
caption={"Omregning av trykkenheter"}
head={<>
<DefinitionTableHeadCell>{"Enhet"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Tilsvarer"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 bar"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 14,5 PSI"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 atm"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,013 bar ≈ 14,7 PSI"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 PSI"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 6 895 Pa (6,895 kPa)"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleSection title={"Slik leser du anbefalt dekktrykk"}>
<p>{"Riktig dekktrykk bestemmes av bilprodusenten og står vanligvis på et klistremerke ved førerdøren eller i instruksjonsboken. Det er ikke det samme som maksimaltrykket på dekksiden, som er dekkets øvre grense. Trykkmålere utenfor USA viser vanligvis bar, i USA PSI."}</p>
</ArticleSection>

<ArticleFAQ locale="nb" items={BP_FAQ} />

<ConverterLink
locale="nb"
href="/bar-psi"
title={"Kalkulator fra bar til PSI"}
description={"Regn om et bestemt trykk mellom bar og PSI."}
/>
</>
    ),
  },
  "knots-mph-kmh-speed-units-explained": {
    title: "Knop, mph og km/t: hvorfor fartsenhetene er ulike på land, i lufta og til sjøs",
    description: "Hvorfor skip og fly måler fart i knop, hvordan knop henger sammen med mph og km/t, og hvorfor noen land fortsatt bruker engelske mil i timen på veiene.",
    faq: KN_FAQ,
    howTo: {"name":"Regn om fra knop til mph","steps":[{"name":"Gang med 1,15078","text":"Gang farten i knop med omtrent 1,15078 for å få engelske mil i timen (mph)."},{"name":"Regn om til km/t ved behov","text":"Gang farten i knop med omtrent 1,852 for å få kilometer i timen."}]},
    content: (
<>
<p>{"Fart måles i ulike enheter etter bruksområde: mph eller km/t på veien og knop til sjøs og i lufta. Én knop er én nautisk mil i timen, omtrent 1,15 mph eller 1,852 km/t. Enheten lever videre i skip og fly mest fordi den henger direkte sammen med navigasjonskartene."}</p>

<ArticleSection title={"Hvorfor vi har knop"}>
<p>{"Den nautiske milen er nøyaktig 1852 m, omtrent ett bueminutt i breddegrad, noe som knytter avstand til posisjonen på kartet. Fart i nautiske mil i timen (knop) kan derfor overføres direkte til kartet. Navnet kommer fra en gammel målemetode der man lot en line med knuter løpe ut i en bestemt tid."}</p>
</ArticleSection>

<ArticleSection title={"Hvorfor luftfarten beholdt knop"}>
<p>{"Moderne luftfart overtok nautiske mil og knop fra sjøfarten, siden navigasjon over lange avstander bruker det samme systemet med bredde- og lengdegrader. Flygeledere, flygeplaner og fartsmålere over hele verden bruker vanligvis knop, uansett hvilke enheter landet bruker på bakken."}</p>
</ArticleSection>

<ArticleSection title={"Fart på veien: mph eller km/t"}>
<p>{"På land oppgir de fleste land fartsgrensene i kilometer i timen. USA bruker engelske mil i timen. Storbritannia er et delvis unntak: Landet bruker metriske enheter i det meste, men har beholdt engelske mil på veiene, mest fordi det er dyrt og krevende å bytte alle skiltene."}</p>
<DefinitionTable
caption={"Omregning av fartsenheter"}
head={<>
<DefinitionTableHeadCell>{"Enhet"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Tilsvarer"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 knop"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,15 mph ≈ 1,852 km/t"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 mph"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,609 km/t"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleFAQ locale="nb" items={KN_FAQ} />

<ConverterLink
locale="nb"
href="/kmh-mph"
title={"Kalkulator fra km/t til mph"}
description={"Regn om en bestemt fart mellom kilometer i timen og engelske mil i timen."}
/>
</>
    ),
  },
  "history-of-the-metric-system": {
    title: "Det metriske systemets korte historie",
    description: "Hvordan det metriske systemet ble til under den franske revolusjonen, hvordan definisjonen av meteren gikk fra en fysisk stav til en naturkonstant, og hvordan systemet ble global standard.",
    faq: MH_FAQ,
    content: (
<>
<p>{"Det metriske systemet ble skapt i Frankrike på 1790-tallet, under revolusjonen, for å erstatte et virvar av lokale mål som gjorde handel og vitenskap unødig vanskelig. Grunntanken – at enhetene skal følge tierpotenser og bygge på etterprøvbare naturkonstanter, ikke på kongelige påbud eller lokal skikk – er grunnen til at det ble grunnlaget for dagens internasjonale enhetssystem (SI)."}</p>

<ArticleSection title={"Et revolusjonært målesystem"}>
<p>{"Før det metriske systemet brukte Frankrike alene hundrevis av lokale enheter for lengde, vekt og volum, mange ulike fra by til by. Det franske vitenskapsakademiet fikk i oppdrag å lage et enhetlig, fornuftig system bygd på naturen. Resultatet fra 1790-tallet definerte meteren som en timilliondel av avstanden fra Nordpolen til ekvator langs meridianen gjennom Paris."}</p>
</ArticleSection>

<ArticleSection title={"Fra metallstav til naturkonstant"}>
<p>{"Gjennom det meste av historien ble meteren definert av fysiske gjenstander: først en platinastav, senere en stav av platina og iridium oppbevart nær Paris. I 1960 ble meteren definert ut fra bølgelengden til lys fra krypton-86. Siden 1983 har den vært definert som avstanden lyset går i vakuum på 1/299 792 458 sekund – en naturkonstant i stedet for en gjenstand som kan skades, mistes eller endre seg over tid."}</p>
</ArticleSection>

<ArticleSection title={"Global utbredelse"}>
<p>{"Det metriske systemet spredte seg gradvis på 1800- og 1900-tallet, først i store deler av det europeiske fastlandet og til slutt til nesten alle land for offisiell bruk. SI ble vedtatt i 1960 og standardiserte de moderne grunnenhetene. I dag er det verdens dominerende målesystem, med USA som det tydeligste unntaket i dagliglivet."}</p>
</ArticleSection>

<ArticleFAQ locale="nb" items={MH_FAQ} />

<ConverterLink
locale="nb"
href="/km-miles"
title={"Kalkulator fra kilometer til engelske mil"}
description={"Regn om en bestemt avstand mellom kilometer og engelske mil."}
/>
</>
    ),
  },
  "why-imperial-units-make-sense": {
    title: "Fot, tommer og halveringer: derfor ga de britiske enhetene mening",
    description: "Hvor de britiske enhetene kom fra, hvorfor det var praktisk å måle med føtter, tomler og byggkorn, og hvorfor tommer fortsatt deles i halve, fjerdedeler og åttedeler.",
    content: (
      <>
<p>{"Fot, tommer og pund kan virke tilfeldige sammenlignet med det metriske systemet. De ble ikke utformet som ett system. De vokste fram av hverdagsarbeidet, der det beste målet var det du hadde for hånden og kunne dele uten å regne."}</p>

<ArticleSection title={"Slik ble det britiske målesystemet til"}>
<p>{"Enhetene er mye eldre enn systemet. De bygger på romerske, angelsaksiske og engelske middelaldermål: Ordet «mile» kommer fra latin mille passus, tusen dobbeltskritt, og «inch» (tomme) fra uncia, en tolvtedel."}</p>
<p>{"Over tid kunne samme navn bety ulike størrelser, alt etter by eller vareslag. Herskere innførte standarder for å gjøre handel og skattlegging mer rettferdig, og den britiske mål- og vektloven fra 1824 samlet dem i «imperial»-systemet. Loven ryddet for det meste opp i enheter folk allerede brukte."}</p>
</ArticleSection>

<ArticleSection title={"Hvorfor måle med kroppen og gjenstander?"}>
<p>{"Før det fantes billige, nøyaktige linjaler, måtte en nyttig enhet være lett å få tak i og lett å se for seg:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Tomme:"}</strong>{" omtrent bredden av en tommelfinger. En engelsk middelalderregel definerte den også som tre byggkorn lagt etter hverandre."}</li>
<li><strong>{"Fot:"}</strong>{" omtrent lengden av en fot, praktisk når du skritter opp et rom eller en tomt."}</li>
<li><strong>{"Yard:"}</strong>{" tre fot, nær et langt skritt."}</li>
<li><strong>{"Furlong:"}</strong>{" en «furelengde», avstanden man forbandt med pløying med okser."}</li>
<li><strong>{"Acre:"}</strong>{" omtrent det et okseforspann kunne pløye på en dag."}</li>
</ul>
<p>{"Kropper er ulike, så målene var ikke nøyaktige nok for handel alene. Derfor kom det offisielle standarder. Den kjente referansen hjelper likevel: De fleste kan anslå en lengde i fot eller tommelbredder uten verktøy. I dag er en tomme definert som nøyaktig 25,4 mm."}</p>
</ArticleSection>

<ArticleSection title={"Hvorfor halve, fjerdedeler og åttedeler?"}>
<p>{"Å halvere er noe av det enkleste å gjøre nøyaktig på øyemål. Det er mye lettere å se om to deler er like, enn å merke av en tidel eller en femtedel. Du kan også kontrollere det fysisk: Brett en snor eller en papirstrimmel i to, eller fordel varer mellom de to skålene på en skålvekt til de står i vater."}</p>
<p>{"Gjentar du halveringen, får du fjerdedeler, åttedeler og sekstendedeler, og slik er mange tommestokker fortsatt merket. Hvert nytt merke står midt i et mellomrom, så en håndverker kunne lage fine inndelinger ut fra én kjent lengde. Den samme doblingen og halveringen finnes i gallonen, som deles i 4 quart eller 8 pint, og i de 16 unsene i et pund."}</p>
<p>{"Ikke alle trinn er en toerpotens. En fot har 12 tommer, som går opp i halve, tredjedeler, fjerdedeler og sjettedeler, og det er nyttig på en annen måte. En yard har 3 fot, og en engelsk mil har 1760 yard."}</p>
</ArticleSection>

<ArticleSection title={"Ulempen"}>
<p>{"Det som er lett å dele for hånd, er ikke alltid lett å regne med. Å legge sammen 3/8 og 5/16 tomme er mer arbeid enn å legge sammen to lengder i millimeter, og for å gjøre engelske mil om til tommer må du huske flere faktorer. Det metriske systemet er laget for regning: Hvert trinn er en tierpotens. De eldre enhetene er gode til å anslå og dele ting i den fysiske verden."}</p>
</ArticleSection>

<ConverterLink
locale="nb"
href="/cm-inches"
title={"Regn om centimeter til tommer"}
description={"Regn om en bestemt lengde mellom centimeter og tommer."}
/>
</>
    ),
  },
};
