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

const TZ_FAQ: ArticleFaqItem[] = [
  {
    "question": "Was ist UTC?",
    "answer": "UTC (koordinierte Weltzeit) ist die globale Zeitreferenz, die GMT als Grundlage der bürgerlichen Zeitmessung abgelöst hat. Die Standardzeit jeder Zone ist als Versatz zu UTC festgelegt, etwa UTC−5 oder UTC+9; Zonen mit Sommerzeit stellen die Uhr für einen Teil des Jahres in der Regel um eine Stunde vor."
  },
  {
    "question": "Warum folgen Zeitzonen Grenzen statt geraden Linien?",
    "answer": "Rein geografisch ergäben sich 24 gerade Streifen zu je 15 Längengraden. In der Praxis passen Regierungen die Grenzen aus wirtschaftlichen und administrativen Gründen an Staats- und Landesgrenzen an, deshalb verlaufen sie im Zickzack."
  },
  {
    "question": "Haben alle Länder Sommerzeit?",
    "answer": "Nein. Die meisten Länder Europas und Nordamerikas stellen um, die meisten in Afrika und Asien nicht. Die Termine sind unterschiedlich, und manche Regionen nehmen nicht teil, etwa der größte Teil Arizonas in den USA (die Navajo Nation stellt um)."
  },
  {
    "question": "Warum ändert sich der Zeitunterschied zwischen zwei Städten im Jahresverlauf?",
    "answer": "Wenn zwei Orte an verschiedenen Tagen umstellen, verschiebt sich der Abstand für einige Wochen. New York und London trennen meist 5 Stunden, im Frühjahr aber kurzzeitig nur 4."
  },
  {
    "question": "Wer hat die Einteilung der Zeitzonen festgelegt?",
    "answer": "Die Grundlage stammt von der Internationalen Meridiankonferenz 1884 in Washington, an der Delegierte aus 25 Nationen teilnahmen und die Greenwich als Nullmeridian empfahl. Die heutigen Zeitzonen legte sie nicht fest: Die Länder führten sie einzeln ein und haben Grenzen und Sommerzeitregeln seither angepasst."
  }
];

const CF_FAQ: ArticleFaqItem[] = [
  {
    "question": "Wie lautet die Formel zur Umrechnung von Celsius in Fahrenheit?",
    "answer": "Die Celsius-Temperatur mit 9/5 (1,8) multiplizieren und 32 addieren: °F = (°C × 9/5) + 32. Umgekehrt 32 abziehen und mit 5/9 multiplizieren: °C = (°F − 32) × 5/9."
  },
  {
    "question": "Warum gefriert Wasser bei 32 °F und nicht bei 0 °F?",
    "answer": "Fahrenheit baute seine Skala auf einer Salzlösung aus dem Labor (0 °F) und der Körpertemperatur (ursprünglich etwa 96 °F) auf, sodass Gefrier- und Siedepunkt von Wasser bei 32 °F und 212 °F landeten. Celsius dagegen stützte seine Skala auf das Wasser selbst: zunächst 0 für das Sieden und 100 für das Gefrieren, später umgekehrt."
  },
  {
    "question": "Gibt es eine Temperatur, bei der Celsius und Fahrenheit gleich sind?",
    "answer": "Ja: −40 °C und −40 °F sind dieselbe Temperatur, dort kreuzen sich die beiden Skalen."
  },
  {
    "question": "Welche Länder verwenden noch Fahrenheit?",
    "answer": "Vor allem die USA, dazu wenige Gebiete wie die Bahamas, Belize und die Cayman Islands. Fast alle anderen Länder nutzen Celsius."
  }
];

const MI_FAQ: ArticleFaqItem[] = [
  {
    "question": "Welche Länder verwenden noch das angloamerikanische System?",
    "answer": "Vor allem die USA. Oft werden auch Liberia und Myanmar genannt, die jedoch metrische Einheiten in unterschiedlichem Maß eingeführt haben. Großbritannien mischt: Meilen auf Straßenschildern, sonst meist metrisch."
  },
  {
    "question": "Haben die USA je versucht, auf das metrische System umzustellen?",
    "answer": "Ja. Der Metric Conversion Act von 1975 organisierte eine freiwillige Umstellung ohne Fristen, die weitgehend ins Stocken geriet. Eine Änderung von 1988 erklärte das metrische System für Handel und Wirtschaft zum bevorzugten System. In Wissenschaft, Medizin, Militär und Exportindustrie ist es längst Standard."
  },
  {
    "question": "Was sind die Basiseinheiten des metrischen Systems?",
    "answer": "Das SI kennt sieben: Meter, Kilogramm, Sekunde, Ampere, Kelvin, Mol und Candela. Alle anderen Einheiten sind davon abgeleitet."
  },
  {
    "question": "Ist das angloamerikanische System ungenauer als das metrische?",
    "answer": "Nein, beide können jede Größe beliebig genau angeben. Metrische Einheiten sind nur einfacher zu rechnen, weil sie in Zehnerschritten gestaffelt sind, während angloamerikanische Verhältnisse wie 12 Zoll je Fuß unregelmäßig sind."
  }
];

const BK_FAQ: ArticleFaqItem[] = [
  {
    "question": "Wie viel Gramm sind ein Cup?",
    "answer": "Das hängt von der Zutat ab, denn ein Cup misst das Volumen und Gramm die Masse. Ein US-Cup Weizenmehl sind etwa 120–125 g, ein Cup Kristallzucker rund 200 g und ein Cup Wasser etwa 237 g."
  },
  {
    "question": "Wie viele Esslöffel sind ein Cup?",
    "answer": "Ein US-Cup hat 16 Esslöffel, ein Esslöffel 3 Teelöffel."
  },
  {
    "question": "Ist ein US-Cup so groß wie ein metrischer Cup?",
    "answer": "Nein. Der US-Cup fasst etwa 237 ml (auf US-Nährwertangaben auf 240 ml gerundet), der metrische Cup in Australien, Neuseeland und manchen britischen Rezepten 250 ml, also rund 6 % mehr. Beim Alltagskochen macht das selten etwas aus, beim präzisen Backen schon."
  },
  {
    "question": "Warum wiegen Profibäcker, statt Cups zu verwenden?",
    "answer": "Volumenmaße hängen davon ab, wie die Zutat eingefüllt wird, sodass dasselbe Rezept unterschiedlich ausfallen kann. Wiegen beseitigt diese Schwankung."
  }
];

const MW_FAQ: ArticleFaqItem[] = [
  {
    "question": "Ist Masse dasselbe wie Gewicht?",
    "answer": "Nein. Die Masse ändert sich nicht mit dem Ort, das Gewicht als Schwerkraft auf die Masse schon. Auf dem Mond wiegt ein Körper weniger, bei gleicher Masse."
  },
  {
    "question": "Wie viele englische Pfund sind ein Kilogramm?",
    "answer": "Ein Kilogramm sind etwa 2,20462 Pound."
  },
  {
    "question": "Wie viele Unzen sind ein Pound?",
    "answer": "16 Avoirdupois-Unzen. Die Feinunze für Edelmetalle ist etwas schwerer und folgt nicht diesem Verhältnis."
  },
  {
    "question": "Warum taugen Kilogramm und Pfund beide als Gewichtsangabe im Alltag?",
    "answer": "An der Erdoberfläche ist die Fallbeschleunigung nahezu konstant, das Gewicht also proportional zur Masse. Kilogramm und Pfund (lb) messen beide die Masse, die man im Alltag Gewicht nennt. Die Pfundkraft (lbf) ist wie das Newton eine eigene Einheit für die Kraft."
  }
];

const LA_FAQ: ArticleFaqItem[] = [
  {
    "question": "Wie viele Quadratmeter hat ein Acre?",
    "answer": "Etwa 4.047 m², also rund 0,405 Hektar."
  },
  {
    "question": "Wofür wird der Hektar verwendet?",
    "answer": "Der Hektar (10.000 m², 100 m × 100 m) ist außerhalb der USA die Standardeinheit für Höfe, Wälder, Parks und Stadtplanung."
  },
  {
    "question": "Woher kommt der Acre?",
    "answer": "Aus dem mittelalterlichen England: die Tagesleistung eines Ochsengespanns beim Pflügen, etwa ein Furlong lang und eine Chain breit. Daher die ungewöhnliche Größe."
  },
  {
    "question": "Wie groß ist ein Footballfeld in Acre?",
    "answer": "Mit Endzonen etwa 1,32 Acre (rund 0,53 Hektar)."
  }
];

const HP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Wie viele Kilowatt sind 100 PS (hp)?",
    "answer": "100 mechanische Pferdestärken (hp) sind etwa 74,6 kW (1 hp ≈ 0,746 kW)."
  },
  {
    "question": "Warum stehen in europäischen Fahrzeugdaten kW?",
    "answer": "Die EU nutzt für amtliche Angaben das metrische System. Viele Hersteller nennen kW und PS, weil PS den Kunden vertrauter ist."
  },
  {
    "question": "Ist die Pferdestärke eine Einheit für Energie oder Leistung?",
    "answer": "Für Leistung. Sie misst wie das Watt die Geschwindigkeit, mit der Arbeit verrichtet wird. James Watt führte sie ein, um Dampfmaschinen mit Pferden zu vergleichen."
  },
  {
    "question": "Sind alle Pferdestärken gleich?",
    "answer": "Nein. Mechanische, metrische (PS/CV) und elektrische unterscheiden sich leicht – die metrische ist etwa 1,4 % kleiner als die mechanische."
  }
];

const CJ_FAQ: ArticleFaqItem[] = [
  {
    "question": "Ist eine Lebensmittelkalorie dasselbe wie eine physikalische Kalorie?",
    "answer": "Nein. Die Lebensmittelkalorie (kcal) sind 1.000 physikalische Kalorien. Ein Snack mit 200 „Kalorien“ hat also 200.000 cal."
  },
  {
    "question": "Wie viele Joule sind eine Kalorie?",
    "answer": "Eine kleine Kalorie sind etwa 4,184 J, eine Kilokalorie etwa 4.184 J oder 4,18 kJ."
  },
  {
    "question": "Warum werden auf Lebensmitteln Kilokalorien verwendet?",
    "answer": "Aus historischen Gründen: Die Kennzeichnung begann Ende des 19. Jahrhunderts und setzte sich fest, bevor das Joule zur SI-Einheit wurde. In der EU stehen heute kJ und kcal."
  },
  {
    "question": "Nach wem ist das Joule benannt?",
    "answer": "Nach James Prescott Joule, einem englischen Physiker des 19. Jahrhunderts, der den Zusammenhang von Wärme, Arbeit und mechanischer Energie nachwies."
  }
];

const BP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Wie viele PSI sind ein Bar?",
    "answer": "Etwa 14,5 PSI."
  },
  {
    "question": "Was ist ein Pascal, einfach erklärt?",
    "answer": "Die SI-Einheit für Druck: ein Newton auf einem Quadratmeter. Weil sie sehr klein ist, verwenden Wetterberichte meist Hektopascal (hPa), in manchen Ländern Kilopascal (kPa), und die Technik oft Megapascal (MPa)."
  },
  {
    "question": "Welchen Reifendruck brauche ich?",
    "answer": "Das hängt von Fahrzeug und Reifen ab. Maßgeblich ist die Herstellerempfehlung an der Fahrertür oder im Handbuch, nicht der Höchstdruck auf dem Reifen."
  },
  {
    "question": "Warum nutzen manche Länder Bar und andere PSI?",
    "answer": "Bar liegt nahe am Luftdruck und passt ins metrische System. PSI ist in den USA aus historischen Gründen für Reifen, Werkzeuge und Industrieanlagen Standard."
  }
];

const KN_FAQ: ArticleFaqItem[] = [
  {
    "question": "Warum verwenden Schiffe und Flugzeuge Knoten statt mph?",
    "answer": "Ein Knoten ist eine Seemeile pro Stunde, und eine Seemeile entspricht ungefähr einer Breitenminute. So lässt sich die Geschwindigkeit leicht auf die Position auf der Seekarte beziehen, weshalb sich die Einheit in See- und Luftfahrt gehalten hat."
  },
  {
    "question": "Wie viele mph ist ein Knoten?",
    "answer": "Etwa 1,15 mph beziehungsweise genau 1,852 km/h."
  },
  {
    "question": "Warum nutzt Großbritannien mph auf Schildern und sonst metrische Einheiten?",
    "answer": "Die Umstellung im späten 20. Jahrhundert blieb unvollständig; Meilen blieben auf den Straßen, weil neue Schilder teuer und aufwendig gewesen wären."
  },
  {
    "question": "Was unterscheidet Seemeile und Landmeile?",
    "answer": "Die Seemeile (genau 1.852 m) ist länger als die englische Landmeile (ca. 1,609 km). Sie beruht auf dem Erdumfang, die Landmeile dagegen auf alten römischen und englischen Landmaßen."
  }
];

const MH_FAQ: ArticleFaqItem[] = [
  {
    "question": "Wer hat das metrische System geschaffen?",
    "answer": "Französische Wissenschaftler in der Revolution der 1790er-Jahre im Auftrag der Akademie der Wissenschaften, um die lokalen Einheiten durch ein rationales Dezimalsystem zu ersetzen."
  },
  {
    "question": "Wie ist der Meter heute definiert?",
    "answer": "Seit 1983 als die Strecke, die Licht im Vakuum in 1/299.792.458 Sekunde zurücklegt, also über eine Naturkonstante statt über den früheren Platinstab."
  },
  {
    "question": "Welche Länder verwenden das metrische System nicht?",
    "answer": "Die USA sind die größte Volkswirtschaft, die es im Alltag nicht vollständig eingeführt hat, obwohl Wissenschaft, Medizin und Industrie es nutzen. Die meisten Länder verwenden es amtlich, auch wenn einzelne alte Maße fortleben, etwa das Pint im britischen Pub."
  },
  {
    "question": "Warum war ein Dezimalsystem ein Fortschritt?",
    "answer": "Zuvor waren die Einheiten regional verschieden und oft unregelmäßig gestaffelt (12 Zoll je Fuß, 3 Fuß je Yard), was Handel und Rechnen erschwerte. Zehnerpotenzen machten alles einfacher."
  }
];

export const DE_ARTICLES: TranslationsFor<"de"> = {
  "how-time-zones-work-utc-dst": {
    title: "So funktionieren Zeitzonen: UTC, Sommerzeit und warum die Uhren weltweit unterschiedlich gehen",
    description: "Wie Zeitzonen festgelegt werden, warum UTC der weltweite Bezugspunkt ist, warum Zonengrenzen Landesgrenzen statt Längengraden folgen und warum die Sommerzeit den Zeitunterschied zwischen zwei Orten im Jahresverlauf verändert.",
    faq: TZ_FAQ,
    content: (
<>
<p>{"Eine Zeitzone ist ein Gebiet mit einer gemeinsamen Uhrzeit, meist definiert als fester Versatz zur koordinierten Weltzeit (UTC). Die Welt ist in rund 24 solcher Zonen geteilt, weil sich die Erde in 24 Stunden um 360 Grad dreht, also um 15 Längengrade pro Stunde. Orte auf verschiedenen Längengraden sehen die Sonne daher zu verschiedenen Zeiten und brauchen unterschiedliche Uhrzeiten, damit „12 Uhr“ nahe am Sonnenhöchststand liegt. Die Sommerzeit legt in manchen Regionen eine saisonale Stunde obendrauf, weshalb sich der Zeitunterschied zwischen zwei Städten zweimal im Jahr ändern kann."}</p>

<ArticleSection title={"Was ist eine Zeitzone und wozu brauchen wir sie?"}>
<ArticleSubsection title={"Lokale Sonnenzeit"}>
<p>{"Die längste Zeit der Geschichte war die Zeit etwas Lokales. Städte stellten ihre Uhren nach der Sonne: Stand sie am höchsten (Sonnenmittag), schlug die Uhr zwölf. Diese lokale Sonnenzeit genügte einer Agrargesellschaft, in der man langsam reiste und ein paar Minuten Unterschied zwischen zwei Städten keine Rolle spielten."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Das Eisenbahnproblem"}>
<p>{"Die Eisenbahn änderte das. Züge legten so große Strecken zurück, dass Fahrpläne auf Basis der Ortszeit jedes Bahnhofs bald unbrauchbar waren. Im 19. Jahrhundert fuhren US-Bahngesellschaften nach Dutzenden verschiedener „Standardzeiten“ – mit Verwirrung und bisweilen Zusammenstößen als Folge."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Der Meridian von Greenwich und UTC"}>
<p>{"Die Lösung waren einheitliche Zonen. An der Internationalen Meridiankonferenz 1884 in Washington nahmen Delegierte aus 25 Nationen teil; sie empfahl Greenwich in England als Nullmeridian (0°). Theoretisch lässt sich die Erde in 24 Streifen zu je 15 Grad mit je einer Stunde Abstand teilen, die gesetzlichen Zeitzonen führten die Staaten jedoch einzeln ein. Heutige Versätze werden gegenüber UTC angegeben, das die mittlere Greenwich-Zeit (GMT) als Referenz abgelöst hat, etwa UTC−5 oder UTC+9."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"Warum Zeitzonen von Ost nach West verlaufen"}>
<p>{"Zeitzonen richten sich nach den Längengraden, die vom Nordpol zum Südpol verlaufen, nicht nach den Breitengraden."}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Warum Ost und West zählen:"}</strong>{" Die Erde dreht sich von West nach Ost, deshalb geht die Sonne scheinbar im Osten auf und im Westen unter. Weil verschiedene Längengrade zu verschiedenen Zeiten zur Sonne zeigen, ist Mittag in London früher Morgen in New York und Abend in Tokio. Deshalb verursachen Flüge nach Osten oder Westen (etwa New York–London) Jetlag, Flüge nahezu nach Norden oder Süden (etwa New York–Bogotá) dagegen nicht."}</li>
<li><strong>{"Warum Nord und Süd nicht zählen:"}</strong>{" Der Breitengrad beeinflusst das Klima und die Tageslänge, aber nicht die Sonnenzeit. Orte auf demselben Längengrad, von der Arktis bis zu den Tropen, haben ungefähr dieselbe Sonnenzeit, jedoch nicht unbedingt dieselbe Uhrzeit, dasselbe Tageslicht oder denselben Sonnenaufgang."}</li>
</ul>
</ArticleSection>

<ArticleSection title={"Warum Zeitzonengrenzen im Zickzack verlaufen"}>
<p>{"Rein mathematisch wären Zeitzonen gerade Linien im Abstand von 15 Grad. Auf echten Karten folgen die Grenzen jedoch Staats- und Landesgrenzen. Regierungen stellen wirtschaftliche und politische Einheit über geografische Genauigkeit: China erstreckt sich über fünf geografische Zeitzonen, nutzt offiziell aber nur eine, die Peking-Zeit, und in den USA bestimmen oft die Grenzen der Bundesstaaten den Verlauf. Zum Umrechnen braucht man daher politische Grenzen, nicht nur den Längengrad."}</p>
</ArticleSection>

<ArticleSection title={"Was ist die Sommerzeit und warum gibt es sie?"}>
<ArticleSubsection title={"Was die Sommerzeit ist"}>
<p>{"Bei der Sommerzeit werden die Uhren in den warmen Monaten um eine Stunde vor- und im Herbst wieder zurückgestellt. Solange sie gilt, ist der Versatz eines Ortes zu UTC eine Stunde größer als zur Normalzeit."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Warum sie eingeführt wurde"}>
<p>{"Oft heißt es, die Sommerzeit sei für die Landwirtschaft erfunden worden, doch Bauern haben sie traditionell abgelehnt, weil sich das Vieh nach der Sonne richtet. Verbreitet hat sie sich im Ersten Weltkrieg, zuerst in Deutschland und bei seinen Verbündeten, um Kohle zu sparen, indem eine Stunde Tageslicht vom Morgen in den Abend verlegt wurde. Später wurde sie auch mit Einzelhandel, Sport im Freien und Verkehrssicherheit begründet."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Warum sie das Umrechnen erschwert"}>
<p>{"Die Sommerzeit wird weltweit uneinheitlich gehandhabt:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"Der größte Teil Europas und Nordamerikas nutzt sie."}</li>
<li>{"Der größte Teil Afrikas und Asiens nicht."}</li>
<li>{"Die Umstellungstage unterscheiden sich; USA und EU beginnen und beenden sie in verschiedenen Wochen."}</li>
<li>{"Manche Regionen nehmen nicht teil (etwa der größte Teil Arizonas in den USA)."}</li>
</ul>
<p>{"Deshalb kann sich der Zeitunterschied zwischen zwei Orten im Jahr ändern. Zwischen New York und London liegen meist 5 Stunden, im Frühjahr aber einige Wochen lang nur 4, weil die USA früher umstellen."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleFAQ locale="de" items={TZ_FAQ} />

<ArticleCallout title={"Eine bestimmte Zeitzone oder Sommerzeitregel nachschlagen"}>
<p>{"Die "}<Link href="/definitions/timezones/daylight-saving-time" className="underline">{"Definition der Sommerzeit"}</Link>{" nennt die Regeln und üblichen Umstellungstermine ausgewählter Regionen (auf Englisch). Die "}<Link href="/definitions/timezones" className="underline">{"vollständige Liste der Zeitzonen"}</Link>{" zeigt den UTC-Versatz jeder Zone (auf Englisch)."}</p>
</ArticleCallout>

<ConverterLink
locale="de"
href="/timezone"
title={"Zeitzonenrechner"}
description={"Eine Uhrzeit zwischen zwei Zonen mit den heutigen Versätzen umrechnen, einschließlich Sommerzeit."}
/>
</>
    ),
  },
  "celsius-fahrenheit-formula-and-history": {
    title: "Celsius und Fahrenheit: die Umrechnungsformel und die Geschichte zweier Temperaturskalen",
    description: "Die Formel zur Umrechnung zwischen Celsius und Fahrenheit, wie beide Skalen definiert wurden und warum die USA weiterhin in Fahrenheit messen, während fast die ganze Welt Celsius nutzt.",
    faq: CF_FAQ,
    howTo: {"name":"Celsius in Fahrenheit umrechnen","steps":[{"name":"Mit 9/5 multiplizieren","text":"Die Temperatur in Celsius mit 9/5 (1,8) multiplizieren."},{"name":"32 addieren","text":"Zum Ergebnis 32 addieren, um die Temperatur in Fahrenheit zu erhalten."}]},
    content: (
<>
<p>{"Celsius und Fahrenheit sind beide linear, die Umrechnung folgt also einer festen Formel: Celsius mal 9/5 plus 32 ergibt Fahrenheit; 32 abziehen und mit 5/9 multiplizieren führt zurück. Die Skalen unterscheiden sich, weil sie im Abstand von rund zwei Jahrzehnten an verschiedenen Bezugspunkten festgelegt wurden, nicht weil eine wissenschaftlich grundlegender wäre."}</p>

<ArticleSection title={"Wie die Skalen definiert wurden"}>
<ArticleSubsection title={"Fahrenheit: Labormischung und Körpertemperatur"}>
<p>{"Der deutsche Physiker Daniel Gabriel Fahrenheit stellte seine Skala um 1724 vor. 0 °F legte er nahe dem Gefrierpunkt einer gesättigten Salz-Eis-Lösung fest, einer der kältesten Temperaturen, die er damals verlässlich erzeugen konnte, und rund 96 °F nahe der Körpertemperatur. Gefrier- und Siedepunkt von Wasser ergaben sich daraus bei 32 °F und 212 °F – 180 Grad auseinander, daher die etwas willkürlich wirkende Teilung."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Celsius: auf Wasser gegründet"}>
<p>{"Der schwedische Astronom Anders Celsius nutzte 1742 direkt Gefrier- und Siedepunkt von Wasser: ursprünglich 0° für das Sieden und 100° für das Gefrieren, später umgekehrt zur heutigen Konvention. Wegen der runden Zahlen für einen überall verfügbaren Stoff wurde Celsius zur Grundlage der metrischen Temperatureinheit und später des Kelvin."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"Die Umrechnungsformel"}>
<p>{"Eine Formel je Richtung genügt:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Celsius in Fahrenheit:"}</strong>{" °F = (°C × 9/5) + 32"}</li>
<li><strong>{"Fahrenheit in Celsius:"}</strong>{" °C = (°F − 32) × 5/9"}</li>
</ul>
<p>{"Bei −40 Grad schneiden sich die Skalen: −40 °C sind genau −40 °F."}</p>
</ArticleSection>

<ArticleSection title={"Warum die USA weiter Fahrenheit verwenden"}>
<p>{"Fahrenheit ist in den USA vor allem aus Gewohnheit Alltagsstandard geblieben: Als sich das metrische System verbreitete, war Fahrenheit längst in Wetterberichten, Thermostaten und Küchen verankert. Viele Amerikaner schätzen auch die feinere Abstufung, weil übliche Außentemperaturen mehr ganze Zahlen umfassen (etwa 0–100) als in Celsius."}</p>
</ArticleSection>

<ArticleFAQ locale="de" items={CF_FAQ} />

<ConverterLink
locale="de"
href="/celsius-fahrenheit"
title={"Celsius-Fahrenheit-Umrechner"}
description={"Eine bestimmte Temperatur zwischen Celsius und Fahrenheit umrechnen."}
/>
</>
    ),
  },
  "metric-vs-imperial-why-the-us-is-different": {
    title: "Metrisch oder angloamerikanisch: warum die USA noch Meilen, Pfund und Fahrenheit nutzen",
    description: "Warum fast die ganze Welt in Metern, Kilogramm und Celsius misst, warum die USA bei Meilen, Pfund und Fahrenheit bleiben und was die Basiseinheiten des metrischen Systems sind.",
    faq: MI_FAQ,
    content: (
<>
<p>{"Fast alle Länder nutzen offiziell das metrische System (Internationales Einheitensystem, SI). Die bekannteste Ausnahme sind die USA, wo im Alltag weiter Meilen, Pfund und Fahrenheit üblich sind, obwohl ein Gesetz von 1988 das metrische System für Handel und Wirtschaft zum bevorzugten erklärt hat."}</p>

<ArticleSection title={"Woher die angloamerikanischen Einheiten stammen"}>
<p>{"Zoll, Fuß, Meile, Pfund und Unze entwickelten sich über Jahrhunderte aus römischen, angelsächsischen und mittelalterlichen englischen Maßen, oft nach alltäglichen Bezügen wie der Länge eines Fußes. Großbritannien fasste sie 1824 im Imperial System zusammen. Die USA übernahmen ältere Fassungen aus der Kolonialzeit und behielten sie weitgehend bei, auch als Großbritannien selbst zum metrischen System überging."}</p>
</ArticleSection>

<ArticleSection title={"Warum die USA nicht ganz umgestellt haben"}>
<p>{"Der Metric Conversion Act von 1975 schuf ein Gremium für die freiwillige Umstellung, setzte aber keine Fristen oder Pflichten. Widerstand in Bevölkerung und Industrie sowie die Kosten für neue Werkzeuge, Schilder und Normen ließen das Vorhaben bis in die 1980er-Jahre versanden. Eine Änderung von 1988 erklärte das metrische System für Handel und Wirtschaft zum bevorzugten und verpflichtete Bundesbehörden mit Ausnahmen zu seiner Nutzung."}</p>
<p>{"Dabei nutzen die USA metrische Einheiten längst in Wissenschaft, Medizin, Militär und Exportindustrie, und sie stehen auch auf Verpackungen. Vor allem im Alltag – Straßenschilder, Rezepte, Wetter, Körpergewicht – haben sich die alten Einheiten gehalten."}</p>
</ArticleSection>

<ArticleSection title={"Worauf das metrische System beruht"}>
<p>{"Seine Stärke ist die Staffelung in Zehnerpotenzen: Umrechnen heißt, das Komma zu verschieben. Das SI definiert sieben Basiseinheiten:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"Meter (m): Länge"}</li>
<li>{"Kilogramm (kg): Masse"}</li>
<li>{"Sekunde (s): Zeit"}</li>
<li>{"Ampere (A): elektrische Stromstärke"}</li>
<li>{"Kelvin (K): Temperatur"}</li>
<li>{"Mol (mol): Stoffmenge"}</li>
<li>{"Candela (cd): Lichtstärke"}</li>
</ul>
<p>{"Alle anderen metrischen Einheiten, vom Quadratmeter bis zur Kilowattstunde, leiten sich daraus ab."}</p>
</ArticleSection>

<ArticleFAQ locale="de" items={MI_FAQ} />

<ConverterLink
locale="de"
href="/km-miles"
title={"Kilometer-Meilen-Umrechner"}
description={"Eine bestimmte Strecke zwischen Kilometern und Meilen umrechnen."}
/>
</>
    ),
  },
  "baking-conversions-cups-tablespoons-grams": {
    title: "Maße beim Backen: Cups, Esslöffel und Gramm umrechnen",
    description: "Wie man beim Backen zwischen Cups, Esslöffeln und Gramm umrechnet, warum ein Cup je nach Zutat unterschiedlich wiegt und warum Wiegen gleichmäßigere Ergebnisse liefert.",
    faq: BK_FAQ,
    howTo: {"name":"Cups beim Backen in Gramm umrechnen","steps":[{"name":"Zutat bestimmen","text":"Notieren, was gemessen wird, denn Gramm je Cup hängen von der Dichte ab (Mehl, Zucker und Butter unterscheiden sich)."},{"name":"Passenden Faktor anwenden","text":"Die Zahl der Cups mit dem Grammwert der Zutat multiplizieren, etwa rund 120 g je Cup Weizenmehl."},{"name":"Für Genauigkeit wiegen","text":"Eine Küchenwaage nutzen, wenn es auf genaue Verhältnisse ankommt, denn Volumenmaße schwanken stärker."}]},
    content: (
<>
<p>{"Cups und Esslöffel messen das Volumen, Gramm die Masse (in Rezepten „Gewicht“ genannt). Eine allgemeingültige Umrechnung gibt es daher nicht – sie hängt von der Dichte der Zutat ab. Ein Cup Mehl und ein Cup Zucker haben dasselbe Volumen, wiegen aber unterschiedlich viel. Deshalb geben präzise Rezepte, vor allem beim Backen, zunehmend Gewichte an."}</p>

<ArticleSection title={"Volumen und Gewicht in der Küche"}>
<p>{"Messbecher und -löffel messen, wie viel Raum eine Zutat einnimmt, die Küchenwaage dagegen ihre Masse, meist in Gramm oder Unzen. Bei Wasser und Milch entsprechen die Gramm ungefähr den Millilitern; für Mehl, Zucker oder Öl gilt das nicht."}</p>
</ArticleSection>

<ArticleSection title={"Gängige Umrechnungen"}>
<p>{"Einige Anhaltspunkte für Küche und Backstube:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 US-Cup = 16 Esslöffel = 48 Teelöffel"}</li>
<li>{"1 Esslöffel = 3 Teelöffel"}</li>
<li>{"1 US-Cup Wasser ≈ 237 g"}</li>
<li>{"1 US-Cup Weizenmehl (gelöffelt, nicht gepresst) ≈ 120–125 g"}</li>
<li>{"1 US-Cup Zucker ≈ 200 g"}</li>
</ul>
<p>{"Die Werte schwanken je nach Marke, Mahlgrad und Messmethode (direkt aus der Tüte geschöpft oder eingelöffelt und glattgestrichen) – ein Grund, warum Bäcker lieber wiegen."}</p>
</ArticleSection>

<ArticleSection title={"US-Cups und metrische Cups"}>
<p>{"Der US-Cup fasst 236,6 ml (US-Nährwertangaben rechnen mit 240 ml). Der „metrische Cup“ in australischen, neuseeländischen und manchen britischen Rezepten fasst 250 ml, also rund 6 % mehr. Im Alltag ist das selten wichtig, bei Rezepten mit genauen Verhältnissen wie Brot oder Gebäck kann es aber eine Rolle spielen."}</p>
</ArticleSection>

<ArticleFAQ locale="de" items={BK_FAQ} />

<ConverterLink
locale="de"
href="/cup-tbsp"
title={"Cup-Esslöffel-Umrechner"}
description={"Ein bestimmtes Volumen zwischen Cups und Esslöffeln umrechnen."}
/>
</>
    ),
  },
  "mass-vs-weight-kg-lb-oz-explained": {
    title: "Masse und Gewicht: Kilogramm, Pfund und Unzen verstehen",
    description: "Der physikalische Unterschied zwischen Masse und Gewicht, wie Kilogramm, Pfund und Unzen zusammenhängen und warum Waagen und Rezepte im Alltag beides gleichsetzen können.",
    faq: MW_FAQ,
    howTo: {"name":"Kilogramm in Pfund umrechnen","steps":[{"name":"Mit 2,20462 multiplizieren","text":"Die Masse in Kilogramm mit 2,20462 multiplizieren, um englische Pfund zu erhalten."},{"name":"Rest bei Bedarf in Unzen umrechnen","text":"Den Nachkommaanteil der Pfundzahl mit 16 multiplizieren."}]},
    content: (
<>
<p>{"Masse und Gewicht werden im Alltag oft gleichgesetzt, messen aber Verschiedenes. Die Masse wird in Kilogramm gemessen und ändert sich nicht mit dem Ort. Das Gewicht ist die Kraft, mit der die Schwerkraft auf diese Masse wirkt, und hängt vom Ort ab – derselbe Gegenstand wiegt auf dem Mond weniger als auf der Erde."}</p>

<ArticleSection title={"Warum der Unterschied im Alltag selten zählt"}>
<p>{"An der Erdoberfläche ist die Fallbeschleunigung nahezu konstant, das Gewicht also fast überall proportional zur Masse. Kilogramm und Pfund (lb) messen beide die Masse und eignen sich daher für Körpergewicht, Lebensmittel und Versand. Die Pfundkraft (lbf) ist eine eigene Einheit der Kraft."}</p>
</ArticleSection>

<ArticleSection title={"Kilogramm, Pfund und Unzen"}>
<p>{"Das Kilogramm ist die SI-Basiseinheit der Masse. Pound und Unze sind die angloamerikanischen Gegenstücke (das englische Pound ist leichter als das deutsche Pfund zu 500 g):"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 Kilogramm ≈ 2,20462 Pound"}</li>
<li>{"1 Pound = 16 Unzen (Avoirdupois)"}</li>
<li>{"1 Pound ≈ 453,6 Gramm"}</li>
</ul>
<p>{"Die Avoirdupois-Unze für Lebensmittel und Körpergewicht ist nicht die Feinunze für Edelmetalle. Die Feinunze ist schwerer (ca. 31,1 g statt 28,3 g), und ein Troy-Pfund hat nur 12 davon statt 16."}</p>
</ArticleSection>

<ArticleFAQ locale="de" items={MW_FAQ} />

<ConverterLink
locale="de"
href="/kg-lb"
title={"Kilogramm-Pfund-Umrechner"}
description={"Eine bestimmte Masse zwischen Kilogramm und Pfund umrechnen."}
/>
</>
    ),
  },
  "acres-hectares-square-meters-land-area-guide": {
    title: "Acre, Hektar und Quadratmeter: ein Leitfaden zu Flächeneinheiten",
    description: "Woher der Acre stammt, wie er sich in Hektar und Quadratmeter umrechnen lässt und wie groß diese Flächen im Alltag sind.",
    faq: LA_FAQ,
    howTo: {"name":"Acre in Hektar umrechnen","steps":[{"name":"Mit 0,405 multiplizieren","text":"Die Fläche in Acre mit etwa 0,405 multiplizieren, um Hektar zu erhalten."},{"name":"Bei Bedarf in Quadratmeter umrechnen","text":"Die Fläche in Acre mit etwa 4.047 multiplizieren."}]},
    content: (
<>
<p>{"Flächen misst man je nach System unterschiedlich: in Acre in Ländern mit angloamerikanischen Einheiten, in Hektar oder Quadratmetern im metrischen System. Ein Acre sind etwa 4.047 m² oder 0,405 Hektar – ein krummes Verhältnis, weil der Acre als praktisches Ackermaß entstand."}</p>

<ArticleSection title={"Woher der Acre stammt"}>
<p>{"Der Acre stammt aus dem mittelalterlichen England und bezeichnete die Fläche, die ein Ochsengespann an einem Tag pflügen konnte. Er wurde als Rechteck von einem Furlong (660 Fuß) mal einer Chain (66 Fuß) festgelegt, also 43.560 Quadratfuß. Wegen dieses bäuerlichen Ursprungs lässt er sich nicht glatt umrechnen."}</p>
</ArticleSection>

<ArticleSection title={"Hektar und Quadratmeter"}>
<p>{"Der Hektar ist die metrische Einheit für Land: ein Quadrat mit 100 m Seitenlänge, also 10.000 m². Er wird außerhalb der USA für Höfe, Wälder, Parks und Stadtplanung genutzt, der Quadratmeter für kleinere Flächen wie Wohnungen."}</p>
</ArticleSection>

<ArticleSection title={"Die Einheiten anschaulich"}>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 Acre ≈ 4.047 m² ≈ 0,405 Hektar"}</li>
<li>{"1 Hektar = 10.000 m² ≈ 2,47 Acre"}</li>
<li>{"Ein American-Football-Feld mit Endzonen misst etwa 1,32 Acre oder 0,53 Hektar."}</li>
<li>{"Ein typischer Häuserblock in vielen US-Städten umfasst etwa 2 bis 5 Acre."}</li>
</ul>
</ArticleSection>

<ArticleFAQ locale="de" items={LA_FAQ} />

<ConverterLink
locale="de"
href="/acre-hectare"
title={"Acre-Hektar-Umrechner"}
description={"Eine bestimmte Fläche zwischen Acre und Hektar umrechnen."}
/>
</>
    ),
  },
  "horsepower-vs-kilowatts-engine-power-explained": {
    title: "PS, Pferdestärken und Kilowatt: Motorleistung international vergleichen",
    description: "Wie Pferdestärken und Kilowatt beide die Leistung messen, warum europäische Fahrzeugdaten Kilowatt angeben und warum verschiedene Definitionen der Pferdestärke leicht abweichende Werte liefern.",
    faq: HP_FAQ,
    howTo: {"name":"Horsepower in Kilowatt umrechnen","steps":[{"name":"Art der Pferdestärke prüfen","text":"Klären, ob mechanische (hp), metrische (PS/CV) oder elektrische Pferdestärken gemeint sind."},{"name":"Mit dem passenden Faktor multiplizieren","text":"Je mechanischem hp etwa 0,7457 kW, je metrischem PS/CV etwa 0,7355 kW und je elektrischer Pferdestärke genau 0,746 kW rechnen."}]},
    content: (
<>
<p>{"Pferdestärken und Kilowatt messen beide die Leistung – wie schnell Arbeit verrichtet oder Energie übertragen wird –, nicht die Energie. Eine mechanische Pferdestärke (hp) sind etwa 0,746 kW. Welche Einheit in Autoanzeigen steht, hängt davon ab, auf welchem Maßsystem die Fahrzeugvorschriften eines Landes beruhen."}</p>

<ArticleSection title={"Woher die Pferdestärke kommt"}>
<p>{"Der schottische Ingenieur James Watt prägte im 18. Jahrhundert den Begriff „horsepower“, um seine Dampfmaschinen zu vermarkten, indem er sie mit der Arbeit eines Pferdes verglich. Die Einheit hat die Dampfmaschine überlebt und ist in den USA und anderen Ländern noch immer die übliche Angabe für Autos."}</p>
</ArticleSection>

<ArticleSection title={"Warum Europa Kilowatt verwendet"}>
<p>{"Die amtlichen Fahrzeugdaten der EU nutzen das metrische System, die Motorleistung wird also rechtlich in Kilowatt angegeben. Viele Hersteller nennen in der Werbung trotzdem zusätzlich PS, weil die Zahl anschaulicher ist."}</p>
</ArticleSection>

<ArticleSection title={"Nicht jede Pferdestärke ist gleich"}>
<p>{"Es gibt mehrere Definitionen, die nicht identisch umrechnen:"}</p>
<DefinitionTable
caption={"Definitionen der Pferdestärke im Vergleich"}
head={<>
<DefinitionTableHeadCell>{"Definition"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Entspricht"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Verwendung"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Mechanische Pferdestärke (hp)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 745,7 Watt"}</DefinitionTableCell>
<DefinitionTableCell>{"Fahrzeug- und Motordaten in den USA und Großbritannien"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Metrische Pferdestärke (PS oder CV)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 735,5 Watt"}</DefinitionTableCell>
<DefinitionTableCell>{"Weite Teile Kontinentaleuropas"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Elektrische Pferdestärke"}</DefinitionTableCell>
<DefinitionTableCell>{"Genau 746 Watt"}</DefinitionTableCell>
<DefinitionTableCell>{"Elektrotechnik"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Für grobe Vergleiche sind die Unterschiede vernachlässigbar, sie erklären aber, warum umgerechnete Herstellerangaben um einige Zehntel abweichen können."}</p>
</ArticleSection>

<ArticleFAQ locale="de" items={HP_FAQ} />

<ConverterLink
locale="de"
href="/hp-kw"
title={"Pferdestärke-Kilowatt-Umrechner (hp)"}
description={"Eine bestimmte Leistung zwischen Horsepower und Kilowatt umrechnen."}
/>
</>
    ),
  },
  "calories-vs-joules-energy-units-explained": {
    title: "Kalorien und Joule: Energieeinheiten in Ernährung und Physik",
    description: "Der Unterschied zwischen Lebensmittelkalorie und physikalischer Kalorie, wie Kalorien und Joule zusammenhängen und warum Nährwertangaben und Wissenschaft verschiedene Einheiten nutzen.",
    faq: CJ_FAQ,
    howTo: {"name":"Kilokalorien in Kilojoule umrechnen","steps":[{"name":"Kalorienwert ablesen","text":"Den Energiegehalt in Kilokalorien (kcal) notieren – das, was umgangssprachlich „Kalorien“ heißt."},{"name":"Mit 4,184 multiplizieren","text":"Den kcal-Wert mit 4,184 multiplizieren, um Kilojoule (kJ) zu erhalten."}]},
    content: (
<>
<p>{"Kalorie und Joule messen beide Energie, stammen aber aus verschiedenen Traditionen. Das Joule ist die SI-Einheit in Physik und Technik. Die Kalorie ist älter, ursprünglich über das Erwärmen von Wasser definiert, und prägt als Kilokalorie bis heute die Lebensmittelkennzeichnung."}</p>

<ArticleSection title={"Lebensmittelkalorie und physikalische Kalorie"}>
<p>{"Das ist die häufigste Verwirrung: Die „Kalorie“ auf Verpackungen (kcal) ist eigentlich eine Kilokalorie, also 1.000 kleine Kalorien. Ein Snack mit 200 „Kalorien“ enthält 200.000 kleine Kalorien. Der Sprachgebrauch stammt aus der Ernährungslehre des 19. Jahrhunderts."}</p>
</ArticleSection>

<ArticleSection title={"Zwischen Kalorien und Joule umrechnen"}>
<DefinitionTable
caption={"Umrechnung von Kalorien und Joule"}
head={<>
<DefinitionTableHeadCell>{"Einheit"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Entspricht"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 kleine Kalorie (cal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4,184 Joule"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 Kilokalorie (kcal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4.184 Joule ≈ 4,18 kJ"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Das Joule ist nach James Prescott Joule benannt, dessen Experimente im 19. Jahrhundert die Gleichwertigkeit von Wärme und mechanischer Arbeit zeigten. Als SI-Einheit wird es in Wissenschaft und Technik bevorzugt (abgesehen von Stromrechnungen in kWh)."}</p>
</ArticleSection>

<ArticleSection title={"Warum Verpackungen nicht nur Joule angeben"}>
<p>{"In der EU müssen Kilojoule neben Kilokalorien stehen. In den USA und einigen anderen Ländern steht nur der Kalorienwert auf der Packung, weil der Begriff so fest im Ernährungsverständnis verankert ist."}</p>
</ArticleSection>

<ArticleFAQ locale="de" items={CJ_FAQ} />

<ConverterLink
locale="de"
href="/kwh-kcal"
title={"Kilowattstunden-Kilokalorien-Umrechner"}
description={"Eine bestimmte Energiemenge zwischen Kilowattstunden und Kilokalorien umrechnen."}
/>
</>
    ),
  },
  "bar-psi-pascal-pressure-units-explained": {
    title: "Bar, PSI und Pascal: Druckeinheiten verstehen",
    description: "Was Pascal, Bar und PSI messen, wie sie zusammenhängen und warum Wetterberichte, Reifendruckmesser und technische Angaben unterschiedliche Einheiten bevorzugen.",
    faq: BP_FAQ,
    howTo: {"name":"PSI in Bar umrechnen","steps":[{"name":"Mit 0,0689 multiplizieren","text":"Den Druck in PSI mit etwa 0,0689 multiplizieren, um Bar zu erhalten."},{"name":"Bei Bedarf in Pascal umrechnen","text":"Den Druck in PSI mit etwa 6.895 multiplizieren."}]},
    content: (
<>
<p>{"Druck – Kraft je Fläche – wird je nach Gebiet in verschiedenen Einheiten gemessen: Pascal (SI), Bar (in Europa etwa beim Reifendruck) und PSI, Pfund pro Quadratzoll (in den USA Standard). Alle drei beschreiben dieselbe Größe in unterschiedlicher Skalierung."}</p>

<ArticleSection title={"Das Pascal: die SI-Einheit"}>
<p>{"Ein Pascal (Pa) ist ein Newton je Quadratmeter. Die Einheit ist klein – der normale Luftdruck beträgt rund 101.325 Pa. Deshalb nutzen Wetterberichte Hektopascal (hPa) oder Kilopascal und technische Angaben oft Megapascal (MPa)."}</p>
</ArticleSection>

<ArticleSection title={"Bar und PSI im Alltag"}>
<p>{"Ein Bar ist als genau 100.000 Pa definiert, nahe am Luftdruck auf Meereshöhe (1 bar ≈ 0,987 atm), und damit praktisch für Reifen- oder Wasserdruck. PSI ist die angloamerikanische Einheit, die in den USA für Reifen, Kompressoren und Rohrleitungen üblich ist."}</p>
<DefinitionTable
caption={"Umrechnung von Druckeinheiten"}
head={<>
<DefinitionTableHeadCell>{"Einheit"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Entspricht"}</DefinitionTableHeadCell>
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
<DefinitionTableCell>{"≈ 6.895 Pa (6,895 kPa)"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleSection title={"Die Reifendruckempfehlung lesen"}>
<p>{"Den richtigen Reifendruck gibt der Fahrzeughersteller vor, meist auf einem Aufkleber an der Fahrertür oder in der Betriebsanleitung. Der auf der Reifenflanke aufgedruckte Höchstdruck ist die Obergrenze, nicht der empfohlene Wert. Messgeräte außerhalb der USA zeigen meist Bar."}</p>
</ArticleSection>

<ArticleFAQ locale="de" items={BP_FAQ} />

<ConverterLink
locale="de"
href="/bar-psi"
title={"Bar-PSI-Umrechner"}
description={"Einen bestimmten Druck zwischen Bar und PSI umrechnen."}
/>
</>
    ),
  },
  "knots-mph-kmh-speed-units-explained": {
    title: "Knoten, mph und km/h: warum es zu Land, in der Luft und auf See verschiedene Einheiten gibt",
    description: "Warum Schiffe und Flugzeuge in Knoten messen, wie Knoten mit mph und km/h zusammenhängen und warum manche Länder auf Straßen noch Meilen pro Stunde nutzen.",
    faq: KN_FAQ,
    howTo: {"name":"Knoten in mph umrechnen","steps":[{"name":"Mit 1,15078 multiplizieren","text":"Die Geschwindigkeit in Knoten mit etwa 1,15078 multiplizieren."},{"name":"Bei Bedarf in km/h umrechnen","text":"Die Geschwindigkeit in Knoten mit etwa 1,852 multiplizieren."}]},
    content: (
<>
<p>{"Geschwindigkeit wird je nach Bereich verschieden gemessen: mph oder km/h auf der Straße, Knoten in See- und Luftfahrt. Ein Knoten ist eine Seemeile pro Stunde, etwa 1,15 mph oder 1,852 km/h. Er hält sich vor allem wegen seines direkten Bezugs zu Navigationskarten."}</p>

<ArticleSection title={"Warum es Knoten gibt"}>
<p>{"Die Seemeile ist genau 1.852 m lang und entspricht ungefähr einer Breitenminute. So hängt die Strecke mit der Position auf der Karte zusammen, und Geschwindigkeiten in Seemeilen pro Stunde (Knoten) lassen sich direkt auf die Karte übertragen. Der Name stammt von einer alten Messmethode, bei der man eine geknotete Leine eine bestimmte Zeit lang auslaufen ließ."}</p>
</ArticleSection>

<ArticleSection title={"Warum die Luftfahrt bei Knoten blieb"}>
<p>{"Die Luftfahrt übernahm Seemeile und Knoten, weil die Langstreckennavigation dasselbe System aus Breite und Länge nutzt. Flugsicherung, Flugpläne und Fahrtmesser verwenden weltweit meist Knoten."}</p>
</ArticleSection>

<ArticleSection title={"Auf der Straße: mph oder km/h"}>
<p>{"Die meisten Länder geben Tempolimits in km/h an, die USA in mph. Großbritannien ist teilweise eine Ausnahme: sonst weitgehend metrisch, aber auf Straßen bei Meilen geblieben, vor allem wegen der Kosten für neue Schilder."}</p>
<DefinitionTable
caption={"Umrechnung von Geschwindigkeitseinheiten"}
head={<>
<DefinitionTableHeadCell>{"Einheit"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Entspricht"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 Knoten"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,15 mph ≈ 1,852 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 mph"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,609 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleFAQ locale="de" items={KN_FAQ} />

<ConverterLink
locale="de"
href="/kmh-mph"
title={"km/h-mph-Umrechner"}
description={"Eine bestimmte Geschwindigkeit zwischen km/h und mph umrechnen."}
/>
</>
    ),
  },
  "history-of-the-metric-system": {
    title: "Eine kurze Geschichte des metrischen Systems",
    description: "Wie das metrische System in der Französischen Revolution entstand, wie der Meter vom Metallstab zur Naturkonstante wurde und wie das System zum weltweiten Standard wurde.",
    faq: MH_FAQ,
    content: (
<>
<p>{"Das metrische System entstand in den 1790er-Jahren im revolutionären Frankreich, um ein Wirrwarr regionaler Maße zu ersetzen, das Handel und Wissenschaft unnötig erschwerte. Sein Grundgedanke – Zehnerpotenzen und reproduzierbare Naturkonstanten statt königlicher Erlasse oder lokaler Bräuche – machte es zur Basis des heutigen Internationalen Einheitensystems (SI)."}</p>

<ArticleSection title={"Ein revolutionäres Maßsystem"}>
<p>{"Vorher gab es allein in Frankreich Hunderte lokaler Einheiten für Länge, Gewicht und Volumen, oft von Ort zu Ort verschieden. Die Französische Akademie der Wissenschaften sollte ein einheitliches, in der Natur begründetes System entwerfen. Sie definierte den Meter als zehnmillionsten Teil der Strecke vom Nordpol zum Äquator auf dem Meridian durch Paris."}</p>
</ArticleSection>

<ArticleSection title={"Vom Stab zur Naturkonstante"}>
<p>{"Lange war der Meter durch Gegenstände festgelegt: erst ein Platinstab, später ein Stab aus Platin-Iridium nahe Paris. 1960 wurde er über die Wellenlänge des Lichts von Krypton-86 neu definiert. Seit 1983 ist er die Strecke, die Licht im Vakuum in 1/299.792.458 Sekunde zurücklegt – unabhängig von Objekten, die beschädigt werden oder sich verändern könnten."}</p>
</ArticleSection>

<ArticleSection title={"Weltweite Verbreitung"}>
<p>{"Das System verbreitete sich im 19. und 20. Jahrhundert, zuerst in weiten Teilen Kontinentaleuropas und schließlich amtlich in fast allen Ländern. Das 1960 formalisierte SI ist heute das vorherrschende Maßsystem; die USA sind im Alltag die bekannteste Ausnahme."}</p>
</ArticleSection>

<ArticleFAQ locale="de" items={MH_FAQ} />

<ConverterLink
locale="de"
href="/km-miles"
title={"Kilometer-Meilen-Umrechner"}
description={"Eine bestimmte Strecke zwischen Kilometern und Meilen umrechnen."}
/>
</>
    ),
  },
  "why-imperial-units-make-sense": {
    title: "Fuß, Zoll und Hälften: Warum imperiale Einheiten sinnvoll waren",
    description: "Woher die imperialen Einheiten stammen, warum das Messen mit Füßen, Daumen und Gerstenkörnern praktisch war und warum Zoll noch heute in Halbe, Viertel und Achtel geteilt werden.",
    content: (
      <>
<p>{"Fuß, Zoll und Pfund wirken neben dem metrischen System willkürlich. Sie wurden nicht als ein System entworfen. Sie sind aus der täglichen Arbeit entstanden, in der das beste Maß jenes war, das man zur Hand hatte und ohne Rechnen teilen konnte."}</p>

<ArticleSection title={"Wie das imperiale System entstand"}>
<p>{"Die Einheiten sind viel älter als der Name. Sie gehen auf römische, angelsächsische und mittelalterliche englische Maße zurück: Das Wort „Meile“ kommt vom lateinischen mille passus, tausend Doppelschritte, und „inch“ (Zoll) von uncia, ein Zwölftel."}</p>
<p>{"Mit der Zeit konnte derselbe Name je nach Stadt oder Ware verschiedene Größen bezeichnen. Herrscher erließen Normen, um Handel und Besteuerung gerechter zu machen, und das britische Maß- und Gewichtsgesetz von 1824 fasste sie zum imperialen System zusammen. Es ordnete vor allem Einheiten, die ohnehin schon üblich waren."}</p>
</ArticleSection>

<ArticleSection title={"Warum mit Körperteilen und Gegenständen messen?"}>
<p>{"Bevor es billige, genaue Lineale gab, musste eine brauchbare Einheit leicht verfügbar und leicht vorstellbar sein:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Zoll:"}</strong>{" etwa die Breite eines Daumens. Eine mittelalterliche englische Regel definierte ihn auch als drei hintereinandergelegte Gerstenkörner."}</li>
<li><strong>{"Fuß:"}</strong>{" ungefähr die Länge eines Fußes, praktisch zum Abschreiten eines Raums oder Grundstücks."}</li>
<li><strong>{"Yard:"}</strong>{" drei Fuß, etwa ein großer Schritt."}</li>
<li><strong>{"Furlong:"}</strong>{" eine „Furchenlänge“, die mit dem Pflügen mit Ochsen verbundene Strecke."}</li>
<li><strong>{"Acre:"}</strong>{" ungefähr die Fläche, die ein Ochsengespann an einem Tag pflügen konnte."}</li>
</ul>
<p>{"Körper sind verschieden, deshalb waren diese Maße allein für den Handel nicht genau genug. Darum folgten amtliche Normen. Der vertraute Bezug hilft trotzdem: Die meisten können eine Länge in Fuß oder Daumenbreiten ohne Werkzeug schätzen. Heute ist der Zoll auf genau 25,4 mm festgelegt."}</p>
</ArticleSection>

<ArticleSection title={"Warum Halbe, Viertel und Achtel?"}>
<p>{"Halbieren gehört zu dem, was man mit bloßem Auge am leichtesten genau hinbekommt. Zu beurteilen, ob zwei Teile gleich sind, ist viel einfacher, als ein Zehntel oder Fünftel abzumessen. Man kann es auch praktisch prüfen: eine Schnur oder einen Papierstreifen in der Mitte falten oder Ware auf die beiden Schalen einer Balkenwaage verteilen, bis sie im Gleichgewicht sind."}</p>
<p>{"Wiederholt man das Halbieren, erhält man Viertel, Achtel und Sechzehntel, und so sind viele Zoll-Lineale bis heute unterteilt. Jeder neue Strich liegt in der Mitte eines Abstands, sodass ein Handwerker aus einer bekannten Länge feine Teilungen herstellen konnte. Dasselbe Verdoppeln und Halbieren steckt in der Gallone, die in 4 Quart oder 8 Pints zerfällt, und in den 16 Unzen eines Pfunds."}</p>
<p>{"Nicht jeder Schritt ist eine Zweierpotenz. Ein Fuß hat 12 Zoll und lässt sich glatt in Hälften, Drittel, Viertel und Sechstel teilen, was auf andere Weise nützlich ist. Ein Yard hat 3 Fuß und eine Meile 1.760 Yards."}</p>
</ArticleSection>

<ArticleSection title={"Der Kompromiss"}>
<p>{"Was sich von Hand leicht teilen lässt, lässt sich nicht immer leicht berechnen. 3/8 Zoll und 5/16 Zoll zu addieren macht mehr Mühe, als zwei Längen in Millimetern zusammenzuzählen, und um Meilen in Zoll umzurechnen, muss man sich mehrere Faktoren merken. Das metrische System ist aufs Rechnen ausgelegt: Jeder Schritt ist eine Zehnerpotenz. Die älteren Einheiten eignen sich zum Schätzen und zum Aufteilen in der greifbaren Welt."}</p>
</ArticleSection>

<ConverterLink
locale="de"
href="/cm-inches"
title={"Zentimeter in Zoll umrechnen"}
description={"Eine bestimmte Länge zwischen Zentimetern und Zoll umrechnen."}
/>
</>
    ),
  },
};
