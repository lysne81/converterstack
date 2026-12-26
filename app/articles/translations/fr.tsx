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
    "question": "Qu’est-ce que l’UTC ?",
    "answer": "L’UTC (temps universel coordonné) est la référence mondiale qui a remplacé le GMT comme base de l’heure civile. L’heure standard de chaque fuseau est définie par un décalage par rapport à l’UTC, par exemple UTC−5 ou UTC+9 ; les fuseaux appliquant l’heure d’été avancent généralement d’une heure une partie de l’année."
  },
  {
    "question": "Pourquoi les fuseaux suivent-ils les frontières plutôt que des lignes droites ?",
    "answer": "Un système purement géographique donnerait 24 bandes droites de 15 degrés. En pratique, les gouvernements ajustent les limites aux frontières pour des raisons économiques et administratives."
  },
  {
    "question": "Tous les pays appliquent-ils l’heure d’été ?",
    "answer": "Non. La plupart des pays d’Europe et d’Amérique du Nord l’appliquent, mais pas la plupart des pays d’Afrique et d’Asie. Les dates varient et certaines régions s’en dispensent, comme la majeure partie de l’Arizona aux États-Unis (la nation navajo l’applique)."
  },
  {
    "question": "Pourquoi le décalage entre deux villes change-t-il au cours de l’année ?",
    "answer": "Quand deux lieux changent d’heure à des dates différentes, l’écart varie pendant quelques semaines. New York et Londres ont d’ordinaire 5 heures d’écart, mais 4 seulement pendant quelques semaines au printemps."
  },
  {
    "question": "Qui a décidé du découpage des fuseaux horaires ?",
    "answer": "Le cadre remonte à la Conférence internationale du méridien de 1884 à Washington, réunissant des délégués de 25 pays, qui a recommandé Greenwich comme méridien d’origine. Elle n’a pas fixé les fuseaux actuels : les pays les ont adoptés séparément et ont depuis ajusté leurs limites et leurs règles d’heure d’été."
  }
];

const CF_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quelle est la formule pour convertir des Celsius en Fahrenheit ?",
    "answer": "Multipliez la température en Celsius par 9/5 (1,8) et ajoutez 32 : °F = (°C × 9/5) + 32. Dans l’autre sens, retranchez 32 et multipliez par 5/9 : °C = (°F − 32) × 5/9."
  },
  {
    "question": "Pourquoi l’eau gèle-t-elle à 32 °F et non à 0 °F ?",
    "answer": "Fahrenheit a construit son échelle sur une saumure de laboratoire (0 °F) et la température du corps (fixée à l’origine vers 96 °F) : la congélation et l’ébullition de l’eau sont ainsi tombées à 32 °F et 212 °F. Celsius, lui, a fondé son échelle sur l’eau : d’abord 0 pour l’ébullition et 100 pour la congélation, puis l’inverse."
  },
  {
    "question": "Existe-t-il une température identique en Celsius et en Fahrenheit ?",
    "answer": "Oui : −40 °C et −40 °F sont la même température, au croisement des deux échelles."
  },
  {
    "question": "Quels pays utilisent encore le Fahrenheit ?",
    "answer": "Principalement les États-Unis, ainsi que quelques territoires comme les Bahamas, le Belize et les îles Caïmans. Presque tous les autres utilisent le Celsius."
  }
];

const MI_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quels pays utilisent encore le système impérial ?",
    "answer": "Surtout les États-Unis. On cite souvent aussi le Libéria et la Birmanie, qui ont pourtant adopté le métrique à des degrés divers. Le Royaume-Uni mélange les deux : miles sur les routes, métrique ailleurs."
  },
  {
    "question": "Les États-Unis ont-ils essayé de passer au système métrique ?",
    "answer": "Oui. La loi de 1975 sur la conversion métrique a organisé une transition volontaire sans échéance, qui s’est largement enlisée. Un amendement de 1988 a fait du système métrique le système préféré pour le commerce. Il est déjà la norme dans la science, la médecine, l’armée et l’industrie exportatrice."
  },
  {
    "question": "Quelles sont les unités de base du système métrique ?",
    "answer": "Le SI en définit sept : mètre, kilogramme, seconde, ampère, kelvin, mole et candela. Toutes les autres en dérivent."
  },
  {
    "question": "Le système impérial est-il moins précis que le métrique ?",
    "answer": "Non, les deux expriment une grandeur avec la précision voulue. Le métrique est simplement plus commode, car il suit les puissances de dix, alors que l’impérial a des rapports irréguliers comme 12 pouces par pied."
  }
];

const BK_FAQ: ArticleFaqItem[] = [
  {
    "question": "Combien de grammes y a-t-il dans une tasse ?",
    "answer": "Cela dépend de l’ingrédient, car une tasse mesure un volume et le gramme une masse. Une tasse américaine de farine pèse environ 120 à 125 g, une tasse de sucre environ 200 g et une tasse d’eau environ 237 g."
  },
  {
    "question": "Combien de cuillères à soupe dans une tasse ?",
    "answer": "Une tasse US contient 16 cuillères à soupe, et une cuillère à soupe 3 cuillères à café."
  },
  {
    "question": "La tasse US est-elle identique à la tasse métrique ?",
    "answer": "Non. La tasse américaine usuelle contient environ 237 ml (arrondis à 240 ml sur les étiquettes nutritionnelles), alors que la tasse métrique d’Australie, de Nouvelle-Zélande et de certaines recettes britanniques contient 250 ml, soit environ 6 % de plus. Sans importance en cuisine courante, mais pas en pâtisserie de précision."
  },
  {
    "question": "Pourquoi les professionnels pèsent-ils plutôt que d’utiliser des tasses ?",
    "answer": "Les volumes dépendent de la façon de remplir la tasse, si bien qu’une même recette peut varier. La pesée supprime cette variabilité."
  }
];

const MW_FAQ: ArticleFaqItem[] = [
  {
    "question": "La masse et le poids sont-ils la même chose ?",
    "answer": "Non. La masse ne dépend pas du lieu, alors que le poids, force de gravité exercée sur cette masse, en dépend. Un objet pèse moins sur la Lune à masse égale."
  },
  {
    "question": "Combien de livres dans un kilogramme ?",
    "answer": "Un kilogramme vaut environ 2,20462 livres."
  },
  {
    "question": "Combien d’onces dans une livre ?",
    "answer": "16 onces avoirdupois. L’once troy des métaux précieux est un peu plus lourde et ne suit pas ce rapport."
  },
  {
    "question": "Pourquoi kilogrammes et livres servent-ils tous deux de poids au quotidien ?",
    "answer": "À la surface de la Terre, la pesanteur est presque constante, donc le poids est proportionnel à la masse. Le kilogramme et la livre (lb) mesurent tous deux une masse, que le langage courant appelle poids. La livre-force (lbf), comme le newton, est une unité distincte qui mesure une force."
  }
];

const LA_FAQ: ArticleFaqItem[] = [
  {
    "question": "Combien de mètres carrés dans un acre ?",
    "answer": "Environ 4 047 m², soit 0,405 hectare."
  },
  {
    "question": "À quoi sert l’hectare ?",
    "answer": "L’hectare (10 000 m²) est l’unité standard pour les fermes, forêts, parcs et l’urbanisme dans la plupart des pays hors des États-Unis."
  },
  {
    "question": "D’où vient l’acre ?",
    "answer": "De l’Angleterre médiévale : la surface labourée en un jour par un attelage de bœufs, environ un furlong sur une chaîne, d’où sa taille inhabituelle."
  },
  {
    "question": "Combien d’acres mesure un terrain de football américain ?",
    "answer": "Avec les en-buts, environ 1,32 acre (0,53 hectare)."
  }
];

const HP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Combien de kilowatts font 100 chevaux ?",
    "answer": "100 chevaux mécaniques valent environ 74,6 kW (1 hp ≈ 0,746 kW)."
  },
  {
    "question": "Pourquoi les fiches européennes indiquent-elles des kW ?",
    "answer": "L’UE utilise le système métrique dans les fiches officielles. Beaucoup de constructeurs indiquent kW et chevaux, ces derniers restant familiers."
  },
  {
    "question": "Le cheval-vapeur est-il une unité d’énergie ou de puissance ?",
    "answer": "De puissance : comme le watt, il mesure la vitesse à laquelle un travail est effectué. James Watt l’a défini pour comparer ses machines aux chevaux."
  },
  {
    "question": "Tous les « chevaux » sont-ils identiques ?",
    "answer": "Non. Les chevaux mécaniques, métriques et électriques diffèrent un peu ; le cheval métrique est environ 1,4 % plus petit que le mécanique."
  }
];

const CJ_FAQ: ArticleFaqItem[] = [
  {
    "question": "Une Calorie alimentaire est-elle une calorie physique ?",
    "answer": "Non. La Calorie alimentaire (kcal) vaut 1 000 calories physiques : un en-cas de 200 « calories » en représente 200 000."
  },
  {
    "question": "Combien de joules dans une calorie ?",
    "answer": "Une petite calorie vaut environ 4,184 J, une kilocalorie environ 4 184 J, soit 4,18 kJ."
  },
  {
    "question": "Pourquoi les étiquettes utilisent-elles des kilocalories ?",
    "answer": "Par tradition : l’étiquetage en calories date de la fin du XIXe siècle, avant l’adoption du joule. L’UE affiche désormais kJ et kcal."
  },
  {
    "question": "D’où vient le nom « joule » ?",
    "answer": "De James Prescott Joule, physicien anglais du XIXe siècle qui a établi le lien entre chaleur, travail et énergie mécanique."
  }
];

const BP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Combien de PSI dans un bar ?",
    "answer": "Environ 14,5 PSI."
  },
  {
    "question": "Qu’est-ce qu’un pascal, simplement ?",
    "answer": "L’unité SI de pression : un newton sur un mètre carré. Très petite, elle cède la place à l’hectopascal (hPa) en météo, au kilopascal (kPa) dans certains pays, et souvent au mégapascal (MPa) en ingénierie."
  },
  {
    "question": "Quelle pression mettre dans mes pneus ?",
    "answer": "Cela dépend du véhicule et du pneu : suivez la recommandation du constructeur, pas la pression maximale inscrite sur le flanc."
  },
  {
    "question": "Pourquoi certains pays utilisent-ils le bar et d’autres le PSI ?",
    "answer": "Le bar est proche de la pression atmosphérique et s’intègre au système métrique. Le PSI reste la norme américaine pour des raisons historiques."
  }
];

const KN_FAQ: ArticleFaqItem[] = [
  {
    "question": "Pourquoi navires et avions utilisent-ils les nœuds plutôt que les mph ?",
    "answer": "Un nœud est un mille marin par heure, et le mille marin est proche d’une minute de latitude. La vitesse se rapporte ainsi facilement aux positions sur la carte, ce qui explique que l’usage se maintienne en mer et dans les airs."
  },
  {
    "question": "Combien de mph vaut un nœud ?",
    "answer": "Environ 1,15 mph, soit exactement 1,852 km/h."
  },
  {
    "question": "Pourquoi le Royaume-Uni affiche-t-il des mph mais utilise le métrique ailleurs ?",
    "answer": "Sa conversion au métrique, à la fin du XXe siècle, est restée partielle : remplacer les panneaux aurait coûté cher et perturbé la circulation."
  },
  {
    "question": "Quelle différence entre mille marin et mile terrestre ?",
    "answer": "Le mille marin (exactement 1 852 m) est plus long que le mile terrestre (environ 1,609 km). Le premier repose sur la circonférence de la Terre, le second sur d’anciennes mesures agraires romaines et anglaises."
  }
];

const MH_FAQ: ArticleFaqItem[] = [
  {
    "question": "Qui a créé le système métrique ?",
    "answer": "Des savants français pendant la Révolution, à la demande de l’Académie des sciences, pour remplacer les unités locales par un système décimal rationnel."
  },
  {
    "question": "Comment le mètre est-il défini aujourd’hui ?",
    "answer": "Depuis 1983, comme la distance parcourue par la lumière dans le vide en 1/299 792 458 de seconde, et non plus par une barre de platine."
  },
  {
    "question": "Quels pays n’utilisent pas le système métrique ?",
    "answer": "Les États-Unis sont la plus grande économie à ne pas l’avoir pleinement adopté au quotidien. La plupart des autres pays l’utilisent officiellement, même si quelques unités anciennes subsistent, comme la pinte dans les pubs britanniques."
  },
  {
    "question": "Pourquoi un système décimal était-il un progrès ?",
    "answer": "Les unités variaient selon les régions et suivaient des rapports irréguliers (12 pouces par pied, 3 pieds par yard). Les puissances de dix ont simplifié les calculs, la science et le commerce."
  }
];

export const FR_ARTICLES: TranslationsFor<"fr"> = {
  "how-time-zones-work-utc-dst": {
    title: "Comment fonctionnent les fuseaux horaires : UTC, heure d’été et pourquoi l’heure diffère dans le monde",
    description: "Comment les fuseaux horaires sont définis, pourquoi l’UTC sert de référence mondiale, pourquoi leurs limites suivent les frontières plutôt que les méridiens et pourquoi l’heure d’été modifie le décalage entre deux lieux au cours de l’année.",
    faq: TZ_FAQ,
    content: (
<>
<p>{"Un fuseau horaire est une région qui partage la même heure, généralement définie par un décalage fixe par rapport au temps universel coordonné (UTC). Le monde compte environ 24 fuseaux, car la Terre tourne de 360 degrés en 24 heures, soit 15 degrés de longitude par heure. Les lieux situés à des longitudes différentes voient donc le soleil à des moments différents et ont besoin d’heures différentes pour que « midi » reste proche du moment où le Soleil est le plus haut dans le ciel. Dans certaines régions, l’heure d’été ajoute une heure saisonnière, si bien que le décalage entre deux villes peut changer deux fois par an."}</p>

<ArticleSection title={"Qu’est-ce qu’un fuseau horaire et pourquoi en faut-il ?"}>
<ArticleSubsection title={"L’heure solaire locale"}>
<p>{"Pendant la majeure partie de l’histoire, l’heure était locale. Les villes réglaient leurs horloges sur le soleil : quand il était au plus haut (midi solaire), l’horloge sonnait douze heures. Cette heure solaire locale convenait à des sociétés agricoles où l’on voyageait lentement et où quelques minutes d’écart entre deux villes importaient peu."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Le problème du chemin de fer"}>
<p>{"Le chemin de fer a tout changé. Les trains parcouraient de telles distances que des horaires fondés sur le midi de chaque gare sont vite devenus impraticables. Au XIXe siècle, les compagnies américaines utilisaient des dizaines d’heures « standard » différentes, source de confusion et parfois de collisions."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Le méridien de Greenwich et l’UTC"}>
<p>{"La solution fut de créer des fuseaux normalisés. La Conférence internationale du méridien de 1884 à Washington, réunissant des délégués de 25 pays, a recommandé Greenwich, en Angleterre, comme méridien d’origine (0°). En théorie, le globe se divise en 24 bandes de 15 degrés espacées d’une heure, mais les États ont adopté leurs fuseaux légaux séparément. Les décalages s’expriment aujourd’hui par rapport à l’UTC, qui a succédé au temps moyen de Greenwich (GMT) comme référence, par exemple UTC−5 ou UTC+9."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"Pourquoi les fuseaux s’étendent d’est en ouest"}>
<p>{"Les fuseaux sont définis par la longitude, les lignes reliant le pôle Nord au pôle Sud, et non par la latitude."}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Pourquoi l’est et l’ouest comptent :"}</strong>{" la Terre tourne d’ouest en est, et le soleil semble donc se lever à l’est. Comme les longitudes font face au soleil à des moments différents, quand il est midi à Londres, c’est l’aube à New York et le soir à Tokyo. C’est aussi pourquoi un vol vers l’est ou l’ouest (New York–Londres) peut provoquer les effets du décalage horaire, contrairement à un vol presque nord-sud (New York–Bogotá)."}</li>
<li><strong>{"Pourquoi le nord et le sud ne comptent pas :"}</strong>{" La latitude influe sur le climat et la durée du jour, mais pas sur l’heure solaire. Les lieux situés sur un même méridien, de l’Arctique aux tropiques, ont à peu près la même heure solaire, mais pas forcément la même heure légale, la même lumière ni le même lever du soleil."}</li>
</ul>
</ArticleSection>

<ArticleSection title={"Pourquoi les limites des fuseaux zigzaguent"}>
<p>{"En théorie, les fuseaux seraient des bandes droites de 15 degrés. Sur une vraie carte, leurs limites suivent les frontières des pays et des États. Les gouvernements privilégient l’unité économique et politique : la Chine s’étend sur cinq fuseaux géographiques mais n’en observe officiellement qu’un, l’heure de Pékin, et aux États-Unis les limites des États déterminent souvent le tracé. Pour convertir une heure, il faut donc connaître les frontières politiques, pas seulement la longitude."}</p>
</ArticleSection>

<ArticleSection title={"Qu’est-ce que l’heure d’été et pourquoi existe-t-elle ?"}>
<ArticleSubsection title={"Le principe"}>
<p>{"On avance les horloges d’une heure pendant les mois chauds, puis on les recule à l’automne. Tant qu’elle est en vigueur, le décalage par rapport à l’UTC est supérieur d’une heure à celui de l’heure normale."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Pourquoi elle a été introduite"}>
<p>{"On croit souvent qu’elle a été créée pour les agriculteurs, mais ceux-ci s’y sont traditionnellement opposés, car le bétail suit le soleil. Elle s’est répandue pendant la Première Guerre mondiale, d’abord en Allemagne et chez ses alliés, pour économiser le charbon en déplaçant une heure de lumière du matin vers le soir. On l’a ensuite justifiée par le commerce, les activités de plein air et la sécurité routière."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Pourquoi elle complique les conversions"}>
<p>{"L’heure d’été est appliquée de façon inégale :"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"La plupart des pays d’Europe et d’Amérique du Nord l’observent."}</li>
<li>{"La plupart des pays d’Afrique et d’Asie ne l’observent pas."}</li>
<li>{"Les dates de changement diffèrent : les États-Unis et l’UE n’avancent pas leurs horloges la même semaine."}</li>
<li>{"Certaines régions s’en dispensent (la majeure partie de l’Arizona aux États-Unis, par exemple)."}</li>
</ul>
<p>{"Le décalage entre deux lieux peut donc varier dans l’année. Entre New York et Londres, il est généralement de 5 heures, mais tombe à 4 pendant quelques semaines au printemps, les États-Unis changeant d’heure les premiers."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleFAQ locale="fr" items={TZ_FAQ} />

<ArticleCallout title={"Consulter un fuseau ou un calendrier d’heure d’été"}>
<p>{"La "}<Link href="/definitions/timezones/daylight-saving-time" className="underline">{"définition de l’heure d’été"}</Link>{" indique les règles et les dates habituelles de changement pour certaines régions (en anglais). La "}<Link href="/definitions/timezones" className="underline">{"liste complète des fuseaux"}</Link>{" donne le décalage UTC de chaque fuseau (en anglais)."}</p>
</ArticleCallout>

<ConverterLink
locale="fr"
href="/timezone"
title={"Convertisseur de fuseaux horaires"}
description={"Convertissez une heure entre deux fuseaux avec les décalages du jour, heure d’été comprise."}
/>
</>
    ),
  },
  "celsius-fahrenheit-formula-and-history": {
    title: "Celsius et Fahrenheit : la formule de conversion et l’histoire de deux échelles",
    description: "La formule pour convertir entre Celsius et Fahrenheit, la définition de chaque échelle et pourquoi les États-Unis mesurent toujours en Fahrenheit alors que le reste du monde utilise le Celsius.",
    faq: CF_FAQ,
    howTo: {"name":"Convertir des Celsius en Fahrenheit","steps":[{"name":"Multiplier par 9/5","text":"Multipliez la température en Celsius par 9/5 (1,8)."},{"name":"Ajouter 32","text":"Ajoutez 32 au résultat pour obtenir la température en Fahrenheit."}]},
    content: (
<>
<p>{"Les échelles Celsius et Fahrenheit sont linéaires : une formule fixe suffit. Multipliez des Celsius par 9/5 et ajoutez 32 pour obtenir des Fahrenheit, ou retranchez 32 et multipliez par 5/9 pour l’inverse. Elles diffèrent parce qu’elles ont été définies à une vingtaine d’années d’intervalle à partir de repères différents, et non parce que l’une serait plus fondamentale."}</p>

<ArticleSection title={"Comment chaque échelle a été définie"}>
<ArticleSubsection title={"Fahrenheit : un mélange de laboratoire et le corps humain"}>
<p>{"Le physicien allemand Daniel Gabriel Fahrenheit a proposé son échelle vers 1724. Il a fixé 0 °F près du point de congélation d’une saumure saturée, l’une des températures les plus froides qu’il pouvait produire de façon stable, et environ 96 °F près de la température du corps. La congélation et l’ébullition de l’eau tombaient alors à 32 °F et 212 °F, soit 180 degrés d’écart, d’où cette graduation d’apparence arbitraire."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Celsius : fondée sur l’eau"}>
<p>{"L’astronome suédois Anders Celsius a proposé en 1742 une échelle fondée directement sur l’eau : d’abord 0° pour l’ébullition et 100° pour la congélation, puis l’inverse, comme aujourd’hui. Ses nombres ronds pour une substance disponible partout en ont fait l’unité de température du système métrique, puis la base du kelvin."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"La formule de conversion"}>
<p>{"Une formule suffit dans chaque sens :"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Celsius vers Fahrenheit :"}</strong>{" °F = (°C × 9/5) + 32"}</li>
<li><strong>{"Fahrenheit vers Celsius :"}</strong>{" °C = (°F − 32) × 5/9"}</li>
</ul>
<p>{"Les deux échelles se croisent à −40 : −40 °C valent exactement −40 °F."}</p>
</ArticleSection>

<ArticleSection title={"Pourquoi les États-Unis gardent le Fahrenheit"}>
<p>{"Le Fahrenheit reste la norme quotidienne aux États-Unis surtout par inertie : lorsque le système métrique s’est répandu, il était déjà ancré dans la météo, les thermostats et la cuisine. Beaucoup d’Américains apprécient aussi sa finesse, les températures extérieures courantes couvrant plus de nombres entiers (environ 0 à 100) qu’en Celsius."}</p>
</ArticleSection>

<ArticleFAQ locale="fr" items={CF_FAQ} />

<ConverterLink
locale="fr"
href="/celsius-fahrenheit"
title={"Convertisseur Celsius-Fahrenheit"}
description={"Convertir une température entre Celsius et Fahrenheit."}
/>
</>
    ),
  },
  "metric-vs-imperial-why-the-us-is-different": {
    title: "Métrique ou impérial : pourquoi les États-Unis utilisent encore miles, livres et Fahrenheit",
    description: "Pourquoi presque tout le monde mesure en mètres, kilogrammes et Celsius, pourquoi les États-Unis conservent miles, livres et Fahrenheit, et quelles sont les unités de base du système métrique.",
    faq: MI_FAQ,
    content: (
<>
<p>{"Presque tous les pays utilisent officiellement le système métrique (Système international d’unités, SI). Les États-Unis sont l’exception la plus connue : miles, livres et degrés Fahrenheit y restent d’usage courant, bien qu’une loi de 1988 ait fait du système métrique le système préféré pour le commerce."}</p>

<ArticleSection title={"D’où vient le système impérial"}>
<p>{"Pouces, pieds, miles, livres et onces ont évolué pendant des siècles à partir de mesures romaines, anglo-saxonnes et médiévales, souvent liées à des repères quotidiens comme la longueur d’un pied. La Grande-Bretagne les a officialisées en 1824. Les États-Unis ont hérité de versions antérieures datant de l’époque coloniale et les ont largement conservées, même après le passage du Royaume-Uni au métrique."}</p>
</ArticleSection>

<ArticleSection title={"Pourquoi les États-Unis n’ont pas basculé"}>
<p>{"La loi de 1975 sur la conversion métrique a créé un organisme chargé de coordonner une transition volontaire, sans échéance ni obligation. La résistance du public et de l’industrie, ainsi que le coût du remplacement des outils, des panneaux et des normes, ont enlisé l’effort dans les années 1980. Un amendement de 1988 a désigné le système métrique comme système préféré pour le commerce et l’a imposé aux agences fédérales, avec des exceptions."}</p>
<p>{"En pratique, les États-Unis utilisent déjà largement le métrique dans les sciences, la médecine, l’armée et l’industrie d’exportation, et les emballages l’affichent. C’est surtout dans la vie courante (panneaux, recettes, météo, poids corporel) que l’impérial persiste."}</p>
</ArticleSection>

<ArticleSection title={"Sur quoi repose le système métrique"}>
<p>{"Sa force tient à des unités qui varient par puissances de dix : convertir revient à déplacer la virgule. Le SI définit sept unités de base :"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"Mètre (m) : longueur"}</li>
<li>{"Kilogramme (kg) : masse"}</li>
<li>{"Seconde (s) : temps"}</li>
<li>{"Ampère (A) : courant électrique"}</li>
<li>{"Kelvin (K) : température"}</li>
<li>{"Mole (mol) : quantité de matière"}</li>
<li>{"Candela (cd) : intensité lumineuse"}</li>
</ul>
<p>{"Toutes les autres unités métriques, du mètre carré au kilowattheure, en dérivent."}</p>
</ArticleSection>

<ArticleFAQ locale="fr" items={MI_FAQ} />

<ConverterLink
locale="fr"
href="/km-miles"
title={"Convertisseur kilomètres-miles"}
description={"Convertir une distance entre kilomètres et miles."}
/>
</>
    ),
  },
  "baking-conversions-cups-tablespoons-grams": {
    title: "Mesures en pâtisserie : tasses, cuillères à soupe et grammes",
    description: "Comment convertir entre tasses, cuillères à soupe et grammes, pourquoi une même tasse ne pèse pas pareil selon l’ingrédient et pourquoi peser donne des résultats plus réguliers.",
    faq: BK_FAQ,
    howTo: {"name":"Convertir des tasses en grammes en pâtisserie","steps":[{"name":"Identifier l’ingrédient","text":"Notez ce que vous mesurez, car les grammes par tasse varient avec la densité (farine, sucre et beurre diffèrent)."},{"name":"Appliquer le facteur de l’ingrédient","text":"Multipliez le nombre de tasses par les grammes par tasse, par exemple environ 120 g pour la farine de blé."},{"name":"Peser pour la précision","text":"Utilisez une balance quand les proportions comptent, car les mesures en volume varient trop."}]},
    content: (
<>
<p>{"Les tasses et les cuillères mesurent un volume, les grammes une masse (appelée « poids » dans les recettes). Il n’existe donc pas de conversion unique : tout dépend de la densité de l’ingrédient. Une tasse de farine et une tasse de sucre ont le même volume mais pas le même poids ; c’est pourquoi les recettes précises, surtout en pâtisserie, indiquent de plus en plus des grammes."}</p>

<ArticleSection title={"Volume et poids en cuisine"}>
<p>{"Les tasses et cuillères doseuses mesurent l’espace occupé par un ingrédient ; la balance mesure sa masse, généralement en grammes ou en onces. Pour l’eau et le lait, le nombre de grammes est à peu près égal au nombre de millilitres ; ce n’est pas le cas pour la farine, le sucre ou l’huile."}</p>
</ArticleSection>

<ArticleSection title={"Conversions courantes"}>
<p>{"Quelques repères utiles :"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 tasse US = 16 cuillères à soupe = 48 cuillères à café"}</li>
<li>{"1 cuillère à soupe = 3 cuillères à café"}</li>
<li>{"1 tasse américaine d’eau ≈ 237 g"}</li>
<li>{"1 tasse US de farine (versée à la cuillère, non tassée) ≈ 120–125 g"}</li>
<li>{"1 tasse US de sucre ≈ 200 g"}</li>
</ul>
<p>{"Ces valeurs varient selon la marque, la mouture et la façon de remplir la tasse, ce qui explique que les pâtissiers soucieux de régularité préfèrent la balance."}</p>
</ArticleSection>

<ArticleSection title={"Tasses US et tasses métriques"}>
<p>{"La tasse américaine usuelle contient 236,6 ml (les étiquettes nutritionnelles utilisent 240 ml). La « tasse métrique » des recettes australiennes, néo-zélandaises et de certaines recettes britanniques contient 250 ml, soit environ 6 % de plus. L’écart compte rarement au quotidien, mais peut peser sur des recettes aux proportions précises, comme le pain ou la pâtisserie."}</p>
</ArticleSection>

<ArticleFAQ locale="fr" items={BK_FAQ} />

<ConverterLink
locale="fr"
href="/cup-tbsp"
title={"Convertisseur tasses-cuillères à soupe"}
description={"Convertir un volume entre tasses et cuillères à soupe."}
/>
</>
    ),
  },
  "mass-vs-weight-kg-lb-oz-explained": {
    title: "Masse et poids : comprendre les kilogrammes, les livres et les onces",
    description: "La différence physique entre masse et poids, les rapports entre kilogrammes, livres et onces, et pourquoi balances et recettes les confondent sans problème.",
    faq: MW_FAQ,
    howTo: {"name":"Convertir des kilogrammes en livres","steps":[{"name":"Multiplier par 2,20462","text":"Multipliez la masse en kilogrammes par 2,20462 pour obtenir des livres."},{"name":"Convertir le reste en onces au besoin","text":"Multipliez la partie décimale en livres par 16."}]},
    content: (
<>
<p>{"Masse et poids sont souvent confondus mais désignent des choses différentes. La masse est la quantité de matière d’un objet et ne change pas selon le lieu. Le poids est la force que la gravité exerce sur cette masse : un même objet pèse moins sur la Lune que sur la Terre."}</p>

<ArticleSection title={"Pourquoi la distinction compte rarement"}>
<p>{"À la surface de la Terre, la pesanteur est presque constante : le poids est proportionnel à la masse presque partout où l’on vit. Le kilogramme et la livre (lb) mesurent tous deux une masse et conviennent donc pour le poids corporel, les aliments et les colis. La livre-force (lbf) est une unité de force distincte."}</p>
</ArticleSection>

<ArticleSection title={"Kilogrammes, livres et onces"}>
<p>{"Le kilogramme est l’unité de masse du SI. La livre et l’once en sont les équivalents impériaux (la livre anglo-saxonne diffère de la livre française de 500 g) :"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 kilogramme ≈ 2,20462 livres"}</li>
<li>{"1 livre = 16 onces (avoirdupois)"}</li>
<li>{"1 livre ≈ 453,6 grammes"}</li>
</ul>
<p>{"L’once avoirdupois des produits courants n’est pas l’once troy des métaux précieux. Cette dernière est plus lourde (environ 31,1 g contre 28,3 g), et la livre troy n’en compte que 12."}</p>
</ArticleSection>

<ArticleFAQ locale="fr" items={MW_FAQ} />

<ConverterLink
locale="fr"
href="/kg-lb"
title={"Convertisseur kilogrammes-livres"}
description={"Convertir une masse entre kilogrammes et livres."}
/>
</>
    ),
  },
  "acres-hectares-square-meters-land-area-guide": {
    title: "Acres, hectares et mètres carrés : guide des unités de surface",
    description: "D’où vient l’acre, comment le convertir en hectares ou en mètres carrés et quelques exemples pour se représenter ces surfaces.",
    faq: LA_FAQ,
    howTo: {"name":"Convertir des acres en hectares","steps":[{"name":"Multiplier par 0,405","text":"Multipliez la surface en acres par environ 0,405 pour obtenir des hectares."},{"name":"Convertir en mètres carrés au besoin","text":"Multipliez la surface en acres par environ 4 047."}]},
    content: (
<>
<p>{"La surface d’un terrain se mesure en acres dans les pays à unités impériales, en hectares ou en mètres carrés dans le système métrique. Un acre vaut environ 4 047 m², soit 0,405 hectare : un facteur de conversion inhabituel, hérité d’une ancienne mesure agricole."}</p>

<ArticleSection title={"L’origine de l’acre"}>
<p>{"L’acre remonte à l’Angleterre médiévale et désignait la surface qu’un attelage de bœufs pouvait labourer en un jour. Il a été fixé à un rectangle d’un furlong (660 pieds) sur une chaîne (66 pieds), soit 43 560 pieds carrés. Cette origine agricole explique ses facteurs de conversion inhabituels."}</p>
</ArticleSection>

<ArticleSection title={"L’hectare et le mètre carré"}>
<p>{"L’hectare est l’unité métrique des terrains : un carré de 100 m de côté, soit 10 000 m². Il sert pour les fermes, forêts, parcs et l’urbanisme dans la plupart des pays hors des États-Unis. Le mètre carré s’emploie pour les petites surfaces comme les logements."}</p>
</ArticleSection>

<ArticleSection title={"Se représenter les unités"}>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 acre ≈ 4 047 m² ≈ 0,405 hectare"}</li>
<li>{"1 hectare = 10 000 m² ≈ 2,47 acres"}</li>
<li>{"Un terrain de football américain avec ses en-buts mesure environ 1,32 acre, soit 0,53 hectare."}</li>
<li>{"Un îlot urbain typique de nombreuses villes américaines couvre environ 2 à 5 acres."}</li>
</ul>
</ArticleSection>

<ArticleFAQ locale="fr" items={LA_FAQ} />

<ConverterLink
locale="fr"
href="/acre-hectare"
title={"Convertisseur acres-hectares"}
description={"Convertir une surface entre acres et hectares."}
/>
</>
    ),
  },
  "horsepower-vs-kilowatts-engine-power-explained": {
    title: "Chevaux et kilowatts : comparer la puissance des moteurs selon les pays",
    description: "Comment chevaux et kilowatts mesurent tous deux la puissance, pourquoi les fiches européennes indiquent des kilowatts et pourquoi les différentes définitions du cheval donnent des valeurs légèrement différentes.",
    faq: HP_FAQ,
    howTo: {"name":"Convertir des chevaux en kilowatts","steps":[{"name":"Vérifier le type de cheval","text":"Déterminez s’il s’agit de chevaux mécaniques (hp), métriques (PS/ch) ou électriques."},{"name":"Multiplier par le facteur correspondant","text":"Comptez environ 0,7457 kW par hp mécanique, 0,7355 kW par cheval métrique (PS/ch) et exactement 0,746 kW par cheval électrique."}]},
    content: (
<>
<p>{"Chevaux et kilowatts mesurent la puissance, c’est-à-dire la vitesse à laquelle un travail est effectué, et non l’énergie. Un cheval-vapeur mécanique (hp) vaut environ 0,746 kW. L’unité affichée dans les annonces dépend du système de mesure sur lequel repose la réglementation du pays."}</p>

<ArticleSection title={"D’où vient le cheval-vapeur"}>
<p>{"L’ingénieur écossais James Watt a forgé le terme au XVIIIe siècle pour vendre ses machines à vapeur en comparant leur puissance à celle d’un cheval. L’unité a survécu à la vapeur et reste la façon habituelle de décrire la puissance des voitures aux États-Unis et ailleurs."}</p>
</ArticleSection>

<ArticleSection title={"Pourquoi l’Europe utilise le kilowatt"}>
<p>{"Les fiches officielles de l’Union européenne suivent le système métrique : la puissance y est légalement exprimée en kilowatts. Beaucoup de constructeurs mentionnent aussi les chevaux (ch), plus parlants pour les clients."}</p>
</ArticleSection>

<ArticleSection title={"Tous les chevaux ne se valent pas"}>
<p>{"Plusieurs définitions coexistent :"}</p>
<DefinitionTable
caption={"Comparaison des définitions du cheval-vapeur"}
head={<>
<DefinitionTableHeadCell>{"Définition"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Équivaut à"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Usage"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Cheval mécanique (hp)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 745,7 watts"}</DefinitionTableCell>
<DefinitionTableCell>{"Fiches véhicules et moteurs aux États-Unis et au Royaume-Uni"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Cheval métrique (ch ou PS)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 735,5 watts"}</DefinitionTableCell>
<DefinitionTableCell>{"Une grande partie de l’Europe continentale"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Cheval électrique"}</DefinitionTableCell>
<DefinitionTableCell>{"Exactement 746 watts"}</DefinitionTableCell>
<DefinitionTableCell>{"Électrotechnique"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Les écarts sont négligeables pour une comparaison rapide, mais expliquent des différences de quelques dixièmes d’une source à l’autre."}</p>
</ArticleSection>

<ArticleFAQ locale="fr" items={HP_FAQ} />

<ConverterLink
locale="fr"
href="/hp-kw"
title={"Convertisseur chevaux-kilowatts"}
description={"Convertir une puissance entre chevaux et kilowatts."}
/>
</>
    ),
  },
  "calories-vs-joules-energy-units-explained": {
    title: "Calories et joules : les unités d’énergie dans l’alimentation et la physique",
    description: "La différence entre la Calorie alimentaire et la calorie du physicien, le lien avec le joule et pourquoi étiquettes et sciences emploient des unités différentes.",
    faq: CJ_FAQ,
    howTo: {"name":"Convertir des kilocalories en kilojoules","steps":[{"name":"Relever la valeur","text":"Notez l’énergie en kilocalories (kcal), appelées couramment « calories »."},{"name":"Multiplier par 4,184","text":"Multipliez la valeur en kcal par 4,184 pour obtenir des kilojoules (kJ)."}]},
    content: (
<>
<p>{"La calorie et le joule mesurent l’énergie mais viennent de traditions différentes. Le joule est l’unité du SI, employée en physique et en ingénierie. La calorie, plus ancienne et définie à partir du chauffage de l’eau, domine encore l’étiquetage alimentaire sous la forme de la kilocalorie."}</p>

<ArticleSection title={"Calorie alimentaire et calorie physique"}>
<p>{"C’est la confusion la plus fréquente : la « Calorie » des étiquettes (kcal) est en réalité une kilocalorie, soit 1 000 petites calories. Un en-cas de 200 « calories » en contient 200 000. Cet usage remonte à la nutrition du XIXe siècle."}</p>
</ArticleSection>

<ArticleSection title={"Convertir entre calories et joules"}>
<DefinitionTable
caption={"Conversions entre calories et joules"}
head={<>
<DefinitionTableHeadCell>{"Unité"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Équivaut à"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 petite calorie (cal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4,184 joules"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 kilocalorie (kcal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4 184 joules ≈ 4,18 kJ"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Le joule doit son nom à James Prescott Joule, dont les expériences ont démontré au XIXe siècle l’équivalence de la chaleur et du travail mécanique. Unité du SI, il est préféré en sciences et en ingénierie (hormis les kWh des factures d’électricité)."}</p>
</ArticleSection>

<ArticleSection title={"Pourquoi les étiquettes n’ont pas abandonné les calories"}>
<p>{"Dans l’UE, les kilojoules doivent figurer à côté des kilocalories. Les États-Unis et d’autres pays n’affichent que les calories, tant la notion est ancrée dans la compréhension de l’alimentation."}</p>
</ArticleSection>

<ArticleFAQ locale="fr" items={CJ_FAQ} />

<ConverterLink
locale="fr"
href="/kwh-kcal"
title={"Convertisseur kilowattheures-kilocalories"}
description={"Convertir une quantité d’énergie entre kilowattheures et kilocalories."}
/>
</>
    ),
  },
  "bar-psi-pascal-pressure-units-explained": {
    title: "Bar, PSI et pascal : comprendre les unités de pression",
    description: "Ce que mesurent le pascal, le bar et le PSI, leurs rapports, et pourquoi la météo, les manomètres et les fiches techniques préfèrent des unités différentes.",
    faq: BP_FAQ,
    howTo: {"name":"Convertir des PSI en bars","steps":[{"name":"Multiplier par 0,0689","text":"Multipliez la pression en PSI par environ 0,0689 pour obtenir des bars."},{"name":"Convertir en pascals au besoin","text":"Multipliez la pression en PSI par environ 6 895."}]},
    content: (
<>
<p>{"La pression, force répartie sur une surface, se mesure selon les domaines en pascals (SI), en bars (courants en Europe, par exemple pour les pneus) ou en PSI, livres par pouce carré (la norme aux États-Unis). Toutes trois décrivent la même grandeur à des échelles différentes."}</p>

<ArticleSection title={"Le pascal, unité du SI"}>
<p>{"Un pascal (Pa) correspond à un newton par mètre carré. C’est une petite unité : la pression atmosphérique normale vaut environ 101 325 Pa. La météo utilise donc l’hectopascal (hPa) et l’ingénierie souvent le mégapascal (MPa)."}</p>
</ArticleSection>

<ArticleSection title={"Bar et PSI au quotidien"}>
<p>{"Le bar vaut exactement 100 000 Pa, proche de la pression au niveau de la mer (1 bar ≈ 0,987 atm), ce qui le rend commode pour les pneus ou l’eau. Le PSI, unité anglo-saxonne, reste la norme aux États-Unis."}</p>
<DefinitionTable
caption={"Conversions d’unités de pression"}
head={<>
<DefinitionTableHeadCell>{"Unité"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Équivaut à"}</DefinitionTableHeadCell>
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

<ArticleSection title={"Lire la pression recommandée des pneus"}>
<p>{"La bonne pression est fixée par le constructeur, généralement indiquée sur une étiquette dans la portière conducteur ou dans le manuel. La pression maximale inscrite sur le flanc du pneu est une limite, pas la valeur conseillée. Hors des États-Unis, les manomètres affichent le plus souvent des bars."}</p>
</ArticleSection>

<ArticleFAQ locale="fr" items={BP_FAQ} />

<ConverterLink
locale="fr"
href="/bar-psi"
title={"Convertisseur bar-PSI"}
description={"Convertir une pression entre bar et PSI."}
/>
</>
    ),
  },
  "knots-mph-kmh-speed-units-explained": {
    title: "Nœuds, mph et km/h : pourquoi les unités de vitesse diffèrent sur terre, en l’air et en mer",
    description: "Pourquoi navires et avions mesurent leur vitesse en nœuds, le lien avec les mph et les km/h, et pourquoi certains pays gardent les miles par heure sur la route.",
    faq: KN_FAQ,
    howTo: {"name":"Convertir des nœuds en mph","steps":[{"name":"Multiplier par 1,15078","text":"Multipliez la vitesse en nœuds par environ 1,15078."},{"name":"Convertir en km/h au besoin","text":"Multipliez la vitesse en nœuds par environ 1,852."}]},
    content: (
<>
<p>{"La vitesse se mesure différemment selon le domaine : mph ou km/h sur la route, nœuds en navigation maritime et aérienne. Un nœud vaut un mille marin par heure, soit environ 1,15 mph ou 1,852 km/h. Il persiste surtout grâce à son lien direct avec les cartes de navigation."}</p>

<ArticleSection title={"Pourquoi les nœuds existent"}>
<p>{"Le mille marin vaut exactement 1 852 m, soit à peu près une minute de latitude, ce qui relie la distance à la position sur la carte. Une vitesse en milles marins par heure (nœuds) se reporte donc directement sur la carte. Le nom vient d’une ancienne méthode de mesure : on laissait filer une corde à nœuds pendant une durée donnée."}</p>
</ArticleSection>

<ArticleSection title={"Pourquoi l’aviation les a gardés"}>
<p>{"L’aviation a repris le mille marin et le nœud, car la navigation longue distance utilise le même système de latitude et de longitude. Le contrôle aérien, les plans de vol et les anémomètres emploient généralement les nœuds partout dans le monde."}</p>
</ArticleSection>

<ArticleSection title={"Sur la route : mph ou km/h"}>
<p>{"La plupart des pays expriment les limitations en km/h ; les États-Unis en mph. Le Royaume-Uni fait exception en partie : largement métrique, il a conservé les miles sur les routes, surtout à cause du coût du remplacement des panneaux."}</p>
<DefinitionTable
caption={"Conversions d’unités de vitesse"}
head={<>
<DefinitionTableHeadCell>{"Unité"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Équivaut à"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 nœud"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,15 mph ≈ 1,852 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 mph"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,609 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleFAQ locale="fr" items={KN_FAQ} />

<ConverterLink
locale="fr"
href="/kmh-mph"
title={"Convertisseur km/h-mph"}
description={"Convertir une vitesse entre km/h et mph."}
/>
</>
    ),
  },
  "history-of-the-metric-system": {
    title: "Brève histoire du système métrique",
    description: "Comment le système métrique est né pendant la Révolution française, comment le mètre est passé d’une barre à une constante physique et comment le système est devenu la norme mondiale.",
    faq: MH_FAQ,
    content: (
<>
<p>{"Le système métrique a été créé en France dans les années 1790, pendant la Révolution, pour remplacer une mosaïque de mesures régionales qui compliquait le commerce et la science. Son principe (des puissances de dix et des constantes reproductibles plutôt que des décrets royaux ou des coutumes) en a fait la base du Système international d’unités (SI)."}</p>

<ArticleSection title={"Un système de mesure révolutionnaire"}>
<p>{"Auparavant, la France comptait à elle seule des centaines d’unités locales de longueur, de poids et de volume, variant souvent d’une ville à l’autre. L’Académie des sciences fut chargée de concevoir un système unifié et rationnel fondé sur la nature. Elle définit le mètre comme la dix-millionième partie de la distance du pôle Nord à l’équateur, le long du méridien passant par Paris."}</p>
</ArticleSection>

<ArticleSection title={"D’une barre à une constante"}>
<p>{"Longtemps, le mètre a été défini par des objets : d’abord une barre de platine, puis de platine iridié conservée près de Paris. En 1960, il fut redéfini par la longueur d’onde d’une lumière émise par le krypton 86. Depuis 1983, c’est la distance parcourue par la lumière dans le vide en 1/299 792 458 de seconde, une constante qu’aucun objet abîmé ou dérivant ne peut altérer."}</p>
</ArticleSection>

<ArticleSection title={"Une adoption mondiale"}>
<p>{"Le système s’est diffusé aux XIXe et XXe siècles, d’abord en Europe continentale, puis dans presque tous les pays pour l’usage officiel. Le SI, formalisé en 1960, domine aujourd’hui le monde, les États-Unis restant l’exception la plus notable dans la vie courante."}</p>
</ArticleSection>

<ArticleFAQ locale="fr" items={MH_FAQ} />

<ConverterLink
locale="fr"
href="/km-miles"
title={"Convertisseur kilomètres-miles"}
description={"Convertir une distance entre kilomètres et miles."}
/>
</>
    ),
  },
  "why-imperial-units-make-sense": {
    title: "Pieds, pouces et moitiés : pourquoi les unités impériales avaient du sens",
    description: "D’où viennent les unités impériales, pourquoi il était pratique de mesurer avec des pieds, des pouces et des grains d’orge, et pourquoi le pouce se divise encore en moitiés, quarts et huitièmes.",
    content: (
      <>
<p>{"Les pieds, les pouces et les livres peuvent sembler arbitraires à côté du système métrique. Ils n’ont pas été conçus comme un système unique. Ils sont nés du travail quotidien, où la meilleure mesure était celle qu’on avait sous la main et qu’on pouvait diviser sans calcul."}</p>

<ArticleSection title={"Comment le système impérial est né"}>
<p>{"Les unités sont bien plus anciennes que le nom. Elles viennent de mesures romaines, anglo-saxonnes et anglaises du Moyen Âge : le mot « mile » vient du latin mille passus, mille doubles pas, et « inch » (pouce) de uncia, un douzième."}</p>
<p>{"Avec le temps, un même nom pouvait désigner des tailles différentes selon la ville ou la marchandise. Les souverains ont fixé des étalons pour rendre le commerce et l’impôt plus justes, et la loi britannique sur les poids et mesures de 1824 les a réunis dans le système impérial. Elle a surtout mis de l’ordre dans des unités déjà en usage."}</p>
</ArticleSection>

<ArticleSection title={"Pourquoi mesurer avec le corps et des objets ?"}>
<p>{"Avant les règles précises et bon marché, une unité utile devait être facile à trouver et à se représenter :"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Pouce :"}</strong>{" environ la largeur d’un pouce. Une règle anglaise médiévale le définissait aussi comme trois grains d’orge mis bout à bout."}</li>
<li><strong>{"Pied :"}</strong>{" à peu près la longueur d’un pied, commode pour arpenter une pièce ou un terrain."}</li>
<li><strong>{"Yard :"}</strong>{" trois pieds, proche d’une grande enjambée."}</li>
<li><strong>{"Furlong :"}</strong>{" la « longueur d’un sillon », une distance liée au labour avec des bœufs."}</li>
<li><strong>{"Acre :"}</strong>{" environ ce qu’un attelage de bœufs pouvait labourer en un jour."}</li>
</ul>
<p>{"Les corps diffèrent, et ces mesures n’étaient donc pas assez précises à elles seules pour le commerce. D’où les étalons officiels. La référence familière reste utile : la plupart des gens peuvent estimer une longueur en pieds ou en largeurs de pouce sans outil. Aujourd’hui, le pouce vaut exactement 25,4 mm."}</p>
</ArticleSection>

<ArticleSection title={"Pourquoi des moitiés, des quarts et des huitièmes ?"}>
<p>{"Partager en deux est l’une des opérations les plus faciles à réussir à l’œil. Juger si deux parts sont égales est bien plus simple que de marquer un dixième ou un cinquième. On peut aussi le vérifier concrètement : plier en deux une ficelle ou une bande de papier, ou répartir une marchandise entre les deux plateaux d’une balance jusqu’à l’équilibre."}</p>
<p>{"En répétant l’opération, on obtient des quarts, des huitièmes et des seizièmes, et beaucoup de règles en pouces sont encore graduées ainsi. Chaque nouveau trait tombe au milieu d’un intervalle : un artisan pouvait donc créer des divisions fines à partir d’une seule longueur connue. On retrouve ces doublements et ces moitiés dans le gallon, qui se divise en 4 quarts ou 8 pintes, et dans les 16 onces d’une livre."}</p>
<p>{"Toutes les étapes ne sont pas des puissances de deux. Un pied compte 12 pouces, ce qui se divise exactement en moitiés, tiers, quarts et sixièmes, une autre forme de commodité. Un yard vaut 3 pieds et un mile 1 760 yards."}</p>
</ArticleSection>

<ArticleSection title={"Le revers de la médaille"}>
<p>{"Ce qui se divise facilement à la main ne se calcule pas toujours facilement. Additionner 3/8 et 5/16 de pouce demande plus de travail que d’additionner deux longueurs en millimètres, et convertir des miles en pouces oblige à retenir plusieurs facteurs. Le système métrique privilégie le calcul : chaque étape est une puissance de dix. Les anciennes unités privilégient l’estimation et le partage dans le monde physique."}</p>
</ArticleSection>

<ConverterLink
locale="fr"
href="/cm-inches"
title={"Convertir des centimètres en pouces"}
description={"Convertir une longueur entre centimètres et pouces."}
/>
</>
    ),
  },
};
