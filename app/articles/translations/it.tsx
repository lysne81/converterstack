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
    "question": "Che cos’è l’UTC?",
    "answer": "L’UTC (Tempo Coordinato Universale) è lo standard mondiale che ha sostituito il GMT come base dell’ora civile. Ogni fuso è uno scarto fisso, come UTC−5 o UTC+9, che cambia di un’ora dove vige l’ora legale."
  },
  {
    "question": "Perché i fusi seguono le frontiere e non linee rette?",
    "answer": "Un sistema puramente geografico avrebbe 24 fasce dritte di 15 gradi. In pratica i governi adattano i confini alle frontiere per ragioni economiche e amministrative."
  },
  {
    "question": "Tutti i Paesi usano l’ora legale?",
    "answer": "No. La usano quasi tutta l’Europa e il Nord America, ma non la maggior parte di Africa e Asia. Variano anche le date e alcune zone, come l’Arizona, ne sono escluse."
  },
  {
    "question": "Perché la differenza tra due città cambia durante l’anno?",
    "answer": "Se due luoghi cambiano ora in date diverse, la differenza varia per qualche settimana. New York e Londra hanno di solito 5 ore di differenza, ma solo 4 per alcune settimane in primavera."
  },
  {
    "question": "Chi ha deciso dove si trovano i fusi orari?",
    "answer": "Il quadro attuale risale alla Conferenza del meridiano del 1884 a Washington, dove 25 nazioni scelsero il meridiano di Greenwich come riferimento. I singoli Paesi hanno poi modificato confini e regole sull’ora legale."
  }
];

const CF_FAQ: ArticleFaqItem[] = [
  {
    "question": "Qual è la formula per convertire Celsius in Fahrenheit?",
    "answer": "Moltiplica i Celsius per 9/5 (1,8) e aggiungi 32: °F = (°C × 9/5) + 32. Per l’inverso sottrai 32 e moltiplica per 5/9: °C = (°F − 32) × 5/9."
  },
  {
    "question": "Perché l’acqua gela a 32 °F e non a 0 °F?",
    "answer": "Fahrenheit basò la scala su una salamoia (0 °F) e sulla temperatura corporea (in origine circa 96 °F). I 32 °F e 212 °F dell’acqua ne sono conseguenza, mentre Celsius scelse 0 e 100."
  },
  {
    "question": "Esiste una temperatura uguale in Celsius e Fahrenheit?",
    "answer": "Sì: −40 °C e −40 °F sono la stessa temperatura, dove le scale si incrociano."
  },
  {
    "question": "Quali Paesi usano ancora i Fahrenheit?",
    "answer": "Principalmente gli Stati Uniti, oltre a pochi territori come Bahamas, Belize e Isole Cayman. Quasi tutti gli altri usano i Celsius."
  }
];

const MI_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quali Paesi usano ancora il sistema imperiale?",
    "answer": "Soprattutto gli Stati Uniti. Si citano spesso anche Liberia e Myanmar, che però hanno adottato il metrico in varia misura. Il Regno Unito mescola: miglia sulle strade, metrico quasi ovunque altrove."
  },
  {
    "question": "Gli Stati Uniti hanno provato a passare al metrico?",
    "answer": "Sì. La legge del 1975 lo dichiarò preferito e incoraggiò una conversione volontaria, senza scadenze né obblighi, e l’iniziativa si spense. Il metrico è lo standard in scienza, medicina, esercito ed export."
  },
  {
    "question": "Quali sono le unità di base del sistema metrico?",
    "answer": "Il SI ne definisce sette: metro, chilogrammo, secondo, ampere, kelvin, mole e candela. Le altre derivano da queste."
  },
  {
    "question": "Il sistema imperiale è meno preciso di quello metrico?",
    "answer": "No. Entrambi esprimono una quantità con la precisione voluta. Il metrico è solo più comodo perché segue le potenze di dieci, mentre l’imperiale ha rapporti irregolari come 12 pollici per piede."
  }
];

const BK_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quanti grammi ci sono in una tazza?",
    "answer": "Dipende dall’ingrediente. Una tazza USA di farina pesa circa 120–125 g, di zucchero circa 200 g e di acqua quasi esattamente 240 g."
  },
  {
    "question": "Quanti cucchiai ci sono in una tazza?",
    "answer": "Una tazza USA ha 16 cucchiai, e un cucchiaio 3 cucchiaini."
  },
  {
    "question": "La tazza USA è uguale a quella metrica?",
    "answer": "No. Quella USA è di 240 ml, quella metrica di Australia, Nuova Zelanda e Regno Unito di 250 ml: poco in cucina, rilevante nei dolci di precisione."
  },
  {
    "question": "Perché i professionisti pesano invece di usare le tazze?",
    "answer": "Perché il volume dipende da come si riempie la tazza e la stessa ricetta può riuscire diversa. Pesare elimina la variabilità."
  }
];

const MW_FAQ: ArticleFaqItem[] = [
  {
    "question": "Massa e peso sono la stessa cosa?",
    "answer": "No. La massa non cambia con il luogo; il peso è la forza di gravità su quella massa e cambia. Sulla Luna un oggetto pesa meno a parità di massa."
  },
  {
    "question": "Quante libbre ci sono in un chilogrammo?",
    "answer": "Un chilogrammo vale circa 2,20462 libbre."
  },
  {
    "question": "Quante once ci sono in una libbra?",
    "answer": "16 once avoirdupois. L’oncia troy dei metalli preziosi è un po’ più pesante e non segue questo rapporto."
  },
  {
    "question": "Perché nella vita quotidiana chili e libbre indicano il peso?",
    "answer": "Perché la gravità terrestre è quasi costante e massa e peso sono proporzionali, anche se il chilogrammo misura la massa e la libbra-forza il peso."
  }
];

const LA_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quanti metri quadrati ci sono in un acro?",
    "answer": "Circa 4047 m², ovvero 0,405 ettari."
  },
  {
    "question": "A che cosa serve l’ettaro?",
    "answer": "L’ettaro (10 000 m²) è l’unità standard per aziende agricole, boschi, parchi e urbanistica nella maggior parte dei Paesi fuori dagli Stati Uniti."
  },
  {
    "question": "Da dove viene l’acro?",
    "answer": "Dall’Inghilterra medievale: la superficie arata in un giorno da una coppia di buoi, circa un furlong per una catena, da cui la dimensione insolita."
  },
  {
    "question": "Quanti acri misura un campo da football americano?",
    "answer": "Circa 1,32 acri (0,53 ettari) con le aree di meta."
  }
];

const HP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quanti chilowatt sono 100 cavalli?",
    "answer": "100 cavalli meccanici sono circa 74,6 kW (1 hp ≈ 0,746 kW)."
  },
  {
    "question": "Perché le schede europee indicano i kW?",
    "answer": "L’UE usa il sistema metrico nelle schede ufficiali. Molti costruttori indicano kW e cavalli, perché questi restano familiari."
  },
  {
    "question": "Il cavallo vapore è un’unità di energia o di potenza?",
    "answer": "Di potenza: come il watt, misura la rapidità con cui si compie un lavoro. Watt la definì per confrontare le macchine a vapore con i cavalli."
  },
  {
    "question": "Tutti i «cavalli» sono uguali?",
    "answer": "No. Meccanico, metrico ed elettrico differiscono un poco; quello metrico è circa l’1,4 % più piccolo di quello meccanico."
  }
];

const CJ_FAQ: ArticleFaqItem[] = [
  {
    "question": "La Caloria alimentare è la caloria della fisica?",
    "answer": "No. La Caloria alimentare (kcal) vale 1000 calorie fisiche: uno spuntino da 200 «calorie» ne vale 200 000."
  },
  {
    "question": "Quanti joule ci sono in una caloria?",
    "answer": "Una piccola caloria vale circa 4,184 J; una chilocaloria circa 4184 J, cioè 4,18 kJ."
  },
  {
    "question": "Perché le etichette usano le chilocalorie?",
    "answer": "Per tradizione: l’etichettatura in calorie è di fine Ottocento, prima della diffusione del joule. Nell’UE oggi compaiono kJ e kcal."
  },
  {
    "question": "Da dove viene il nome «joule»?",
    "answer": "Da James Prescott Joule, fisico inglese dell’Ottocento che stabilì la relazione tra calore, lavoro ed energia meccanica."
  }
];

const BP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quanti PSI ci sono in un bar?",
    "answer": "Circa 14,5 PSI."
  },
  {
    "question": "Che cos’è un pascal, in breve?",
    "answer": "L’unità di pressione del SI: un newton su un metro quadrato. È molto piccola, perciò si usano ettopascal, chilopascal o megapascal."
  },
  {
    "question": "Che pressione devono avere i miei pneumatici?",
    "answer": "Dipende da auto e pneumatico: segui le indicazioni del costruttore, non la pressione massima stampata sul fianco."
  },
  {
    "question": "Perché alcuni Paesi usano i bar e altri i PSI?",
    "answer": "Il bar è vicino alla pressione atmosferica e si inserisce nel sistema metrico. Il PSI resta negli Stati Uniti per ragioni storiche."
  }
];

const KN_FAQ: ArticleFaqItem[] = [
  {
    "question": "Perché navi e aerei usano i nodi e non le mph?",
    "answer": "Un nodo è un miglio nautico all’ora, e un miglio nautico corrisponde a un primo di latitudine: la velocità si lega direttamente alla posizione sulla carta."
  },
  {
    "question": "Quante mph è un nodo?",
    "answer": "Circa 1,15 mph (1,852 km/h)."
  },
  {
    "question": "Perché il Regno Unito usa le mph su strada ma il metrico altrove?",
    "answer": "La conversione al metrico a fine Novecento fu parziale: cambiare i cartelli era costoso e avrebbe disturbato la circolazione."
  },
  {
    "question": "Che differenza c’è tra miglio nautico e terrestre?",
    "answer": "Il miglio nautico (circa 1,852 km) è più lungo di quello terrestre (circa 1,609 km). Il primo si basa sulla circonferenza della Terra, il secondo su antiche misure romane e inglesi."
  }
];

const MH_FAQ: ArticleFaqItem[] = [
  {
    "question": "Chi ha creato il sistema metrico?",
    "answer": "Scienziati francesi durante la Rivoluzione, su incarico dell’Accademia delle scienze, per sostituire le unità locali con un sistema decimale razionale."
  },
  {
    "question": "Come è definito oggi il metro?",
    "answer": "Dal 1983 come la distanza percorsa dalla luce nel vuoto in 1/299 792 458 di secondo, non più con una sbarra di platino."
  },
  {
    "question": "Quali Paesi non usano il sistema metrico?",
    "answer": "Gli Stati Uniti sono la più grande economia a non averlo adottato del tutto nella vita quotidiana. Quasi tutti gli altri lo usano ufficialmente, anche se restano unità antiche come la pinta nei pub britannici."
  },
  {
    "question": "Perché un sistema decimale fu un progresso?",
    "answer": "Le unità variavano da regione a regione con rapporti irregolari (12 pollici per piede, 3 piedi per iarda). Le potenze di dieci semplificarono calcoli, scienza e commercio."
  }
];

export const IT_ARTICLES: TranslationsFor<"it"> = {
  "how-time-zones-work-utc-dst": {
    title: "Come funzionano i fusi orari: UTC, ora legale e perché l’ora cambia nel mondo",
    description: "Come sono definiti i fusi orari, perché l’UTC è il riferimento mondiale, perché i confini seguono le frontiere e non i meridiani e come l’ora legale cambia la differenza tra due luoghi nel corso dell’anno.",
    faq: TZ_FAQ,
    content: (
<>
<p>{"Un fuso orario è una regione che adotta la stessa ora standard, definita di norma come uno scarto fisso dal Tempo Coordinato Universale (UTC). Nel mondo ci sono circa 24 fusi perché la Terra ruota di 360 gradi in 24 ore, cioè 15 gradi di longitudine all’ora. Luoghi a longitudini diverse vedono il sole in momenti diversi e hanno bisogno di orari diversi perché il «mezzogiorno» resti vicino al punto più alto del sole. In alcune regioni l’ora legale aggiunge un’ora stagionale, così la differenza tra due città può cambiare due volte l’anno."}</p>

<ArticleSection title={"Che cos’è un fuso orario e perché serve?"}>
<ArticleSubsection title={"L’ora solare locale"}>
<p>{"Per gran parte della storia l’ora è stata locale. Le città regolavano gli orologi sul sole: quando era al culmine, suonava mezzogiorno. Questa ora solare media bastava in una società agricola in cui si viaggiava lentamente e pochi minuti di differenza tra paesi non contavano."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Il problema delle ferrovie"}>
<p>{"Le ferrovie cambiarono tutto. I treni percorrevano distanze tali che gli orari basati sul mezzogiorno di ogni stazione divennero impraticabili. Nell’Ottocento le compagnie statunitensi usavano decine di ore «ufficiali» diverse, causando confusione e talvolta scontri."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Il meridiano di Greenwich e l’UTC"}>
<p>{"La soluzione fu creare fusi standard. Alla Conferenza internazionale del meridiano di Washington del 1884, i rappresentanti di 25 nazioni concordarono che il meridiano fondamentale (0°) passasse per l’osservatorio di Greenwich. Il globo fu diviso in 24 spicchi di 15 gradi, distanziati di un’ora. Quel riferimento, il Tempo medio di Greenwich (GMT), è oggi l’UTC. Ogni fuso si può esprimere come scarto, per esempio UTC−5 o UTC+9."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"Perché i fusi vanno da est a ovest"}>
<p>{"I fusi sono definiti dalla longitudine, le linee che uniscono i poli, non dalla latitudine."}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Perché contano est e ovest:"}</strong>{" la Terra ruota da ovest a est, quindi il sole sembra sorgere a est. Poiché longitudini diverse si rivolgono al sole in momenti diversi, quando a Londra è mezzogiorno a New York è l’alba e a Tokyo è sera. Per questo un volo verso est o ovest (New York–Londra) provoca il jet lag, uno quasi nord-sud (New York–Bogotá) no."}</li>
<li><strong>{"Perché nord e sud non contano:"}</strong>{" la latitudine determina il clima e la durata del giorno, non l’ora. Tutti i punti dello stesso meridiano, dall’Artico ai tropici, vivono lo stesso momento della giornata."}</li>
</ul>
</ArticleSection>

<ArticleSection title={"Perché i confini dei fusi sono a zigzag"}>
<p>{"In teoria i fusi sarebbero fasce dritte di 15 gradi. Sulle mappe reali seguono i confini di Stati e regioni, perché i governi privilegiano l’unità economica e politica: la Cina copre cinque fusi geografici ma usa ufficialmente solo l’ora di Pechino, e negli Stati Uniti i confini statali spesso determinano la linea. Per convertire un orario bisogna quindi conoscere i confini politici, non solo la longitudine."}</p>
</ArticleSection>

<ArticleSection title={"Che cos’è l’ora legale e perché esiste"}>
<ArticleSubsection title={"Di che cosa si tratta"}>
<p>{"Si spostano avanti di un’ora le lancette nei mesi caldi e indietro in autunno. Mentre è in vigore, lo scarto dall’UTC è maggiore di un’ora rispetto all’ora solare."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Perché fu introdotta"}>
<p>{"Si dice spesso che fu pensata per gli agricoltori, ma questi si sono storicamente opposti, perché il bestiame segue il sole. Si diffuse durante la Prima guerra mondiale, adottata per prima dalla Germania e dai suoi alleati per risparmiare carbone spostando un’ora di luce dalla mattina alla sera. In seguito fu giustificata con il commercio, le attività all’aperto e la sicurezza stradale."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Perché complica le conversioni"}>
<p>{"L’ora legale non è applicata in modo uniforme:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"La maggior parte dei Paesi europei e nordamericani la adotta."}</li>
<li>{"La maggior parte di quelli africani e asiatici no."}</li>
<li>{"Le date del cambio differiscono: Stati Uniti e UE non spostano gli orologi la stessa settimana."}</li>
<li>{"Alcune zone non la applicano affatto (l’Arizona, per esempio)."}</li>
</ul>
<p>{"La differenza tra due luoghi può quindi variare nell’anno. Tra New York e Londra di solito è di 5 ore, ma scende a 4 per alcune settimane in primavera, perché gli Stati Uniti cambiano prima."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleFAQ locale="it" items={TZ_FAQ} />

<ArticleCallout title={"Cercare un fuso o le date dell’ora legale"}>
<p>{"La "}<Link href="/definitions/timezones/daylight-saving-time" className="underline">{"definizione di ora legale"}</Link>{" riporta le date esatte di ogni regione (in inglese). L’"}<Link href="/definitions/timezones" className="underline">{"elenco completo dei fusi"}</Link>{" mostra lo scarto UTC di ciascuno."}</p>
</ArticleCallout>

<ConverterLink
locale="it"
href="/timezone"
title={"Convertitore di fusi orari"}
description={"Converti un orario tra due fusi, con l’ora legale applicata automaticamente."}
/>
</>
    ),
  },
  "celsius-fahrenheit-formula-and-history": {
    title: "Celsius e Fahrenheit: la formula di conversione e la storia di due scale",
    description: "La formula per convertire tra Celsius e Fahrenheit, come fu definita ciascuna scala e perché gli Stati Uniti usano ancora i Fahrenheit mentre quasi tutto il mondo usa i Celsius.",
    faq: CF_FAQ,
    howTo: {"name":"Come convertire da Celsius a Fahrenheit","steps":[{"name":"Moltiplicare per 9/5","text":"Moltiplica la temperatura in Celsius per 9/5 (1,8)."},{"name":"Aggiungere 32","text":"Aggiungi 32 al risultato per ottenere la temperatura in Fahrenheit."}]},
    content: (
<>
<p>{"Le scale Celsius e Fahrenheit sono lineari, quindi si convertono con una formula fissa: moltiplica i Celsius per 9/5 e aggiungi 32 per ottenere i Fahrenheit, oppure sottrai 32 e moltiplica per 5/9 per l’inverso. Differiscono perché furono definite a circa vent’anni di distanza e con riferimenti diversi, non perché una sia più fondamentale."}</p>

<ArticleSection title={"Come fu definita ciascuna scala"}>
<ArticleSubsection title={"Fahrenheit: una miscela di laboratorio e il corpo umano"}>
<p>{"Il fisico tedesco Daniel Gabriel Fahrenheit propose la sua scala intorno al 1724. Fissò 0 °F vicino al punto di congelamento di una salamoia satura, una delle temperature più basse che riusciva a produrre in modo affidabile, e circa 96 °F vicino alla temperatura corporea. L’acqua risultò gelare a 32 °F e bollire a 212 °F, con 180 gradi di distanza: da qui quei numeri apparentemente arbitrari."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Celsius: basata sull’acqua"}>
<p>{"L’astronomo svedese Anders Celsius propose nel 1742 una scala basata direttamente sull’acqua: prima con 0 per l’ebollizione e 100 per il congelamento, poi invertita nella forma attuale. I numeri tondi per una sostanza disponibile ovunque ne fecero l’unità del sistema metrico e poi la base del kelvin."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"La formula di conversione"}>
<p>{"Basta una formula per direzione:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Da Celsius a Fahrenheit:"}</strong>{" °F = (°C × 9/5) + 32"}</li>
<li><strong>{"Da Fahrenheit a Celsius:"}</strong>{" °C = (°F − 32) × 5/9"}</li>
</ul>
<p>{"Le due scale si incrociano a −40: −40 °C equivalgono esattamente a −40 °F."}</p>
</ArticleSection>

<ArticleSection title={"Perché gli Stati Uniti mantengono i Fahrenheit"}>
<p>{"I Fahrenheit restano la norma quotidiana negli Stati Uniti soprattutto per inerzia: quando si diffuse il sistema metrico erano già radicati in previsioni, termostati e cucina. Molti americani ne apprezzano anche la finezza, dato che le temperature comuni coprono più numeri interi (circa 0–100) che in Celsius."}</p>
</ArticleSection>

<ArticleFAQ locale="it" items={CF_FAQ} />

<ConverterLink
locale="it"
href="/celsius-fahrenheit"
title={"Convertitore Celsius-Fahrenheit"}
description={"Converti temperature tra Celsius e Fahrenheit."}
/>
</>
    ),
  },
  "metric-vs-imperial-why-the-us-is-different": {
    title: "Metrico o imperiale: perché gli Stati Uniti usano ancora miglia, libbre e Fahrenheit",
    description: "Perché quasi tutto il mondo misura in metri, chilogrammi e Celsius, perché gli Stati Uniti mantengono miglia, libbre e Fahrenheit e quali sono le unità di base del sistema metrico.",
    faq: MI_FAQ,
    content: (
<>
<p>{"Quasi tutti i Paesi adottano ufficialmente il sistema metrico (Sistema internazionale di unità, SI). L’eccezione più nota sono gli Stati Uniti, che usano ancora miglia, libbre e Fahrenheit ogni giorno, nonostante il metrico sia il sistema ufficialmente preferito dal 1975."}</p>

<ArticleSection title={"Da dove viene il sistema imperiale"}>
<p>{"Pollici, piedi, miglia, libbre e once si sono evoluti nei secoli da misure romane, anglosassoni e medievali, spesso legate a riferimenti quotidiani come la lunghezza di un piede. La Gran Bretagna le formalizzò nel 1824. Gli Stati Uniti ereditarono versioni precedenti di epoca coloniale e le hanno in gran parte mantenute, anche dopo il passaggio del Regno Unito al metrico."}</p>
</ArticleSection>

<ArticleSection title={"Perché gli Stati Uniti non sono passati al metrico"}>
<p>{"Il Metric Conversion Act del 1975 dichiarò il sistema metrico preferito per il commercio e creò un comitato per coordinare una conversione volontaria. A differenza di altri Paesi non fissò scadenze né obblighi, e la resistenza di pubblico e industria, insieme ai costi di sostituire attrezzi, cartelli e norme, fece arenare il progetto negli anni Ottanta."}</p>
<p>{"In pratica gli Stati Uniti usano già ampiamente il metrico in scienza, medicina, esercito e industria d’esportazione, e le confezioni lo riportano. L’imperiale resiste soprattutto nella vita quotidiana: cartelli, ricette, meteo e peso corporeo."}</p>
</ArticleSection>

<ArticleSection title={"Come funziona il sistema metrico"}>
<p>{"Il suo vantaggio è che le unità scalano per potenze di dieci: convertire significa spostare la virgola. Il SI definisce sette unità di base:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"Metro (m): lunghezza"}</li>
<li>{"Chilogrammo (kg): massa"}</li>
<li>{"Secondo (s): tempo"}</li>
<li>{"Ampere (A): corrente elettrica"}</li>
<li>{"Kelvin (K): temperatura"}</li>
<li>{"Mole (mol): quantità di sostanza"}</li>
<li>{"Candela (cd): intensità luminosa"}</li>
</ul>
<p>{"Tutte le altre unità metriche, dal metro quadrato al chilowattora, derivano da queste."}</p>
</ArticleSection>

<ArticleFAQ locale="it" items={MI_FAQ} />

<ConverterLink
locale="it"
href="/km-miles"
title={"Convertitore chilometri-miglia"}
description={"Converti distanze tra chilometri e miglia."}
/>
</>
    ),
  },
  "baking-conversions-cups-tablespoons-grams": {
    title: "Misure in pasticceria: tazze, cucchiai e grammi",
    description: "Come convertire tra tazze, cucchiai e grammi, perché la stessa tazza pesa diversamente a seconda dell’ingrediente e perché pesare dà risultati più costanti.",
    faq: BK_FAQ,
    howTo: {"name":"Come convertire tazze in grammi in pasticceria","steps":[{"name":"Identificare l’ingrediente","text":"Controlla che cosa stai misurando, perché i grammi per tazza variano con la densità (farina, zucchero e burro differiscono)."},{"name":"Usare il fattore dell’ingrediente","text":"Moltiplica le tazze per i grammi a tazza di quell’ingrediente, per esempio circa 120 g per la farina comune."},{"name":"Pesare per la precisione","text":"Usa una bilancia quando contano le proporzioni, perché il volume varia troppo."}]},
    content: (
<>
<p>{"Tazze e cucchiai misurano il volume, i grammi il peso: non esiste quindi una conversione universale, dipende dalla densità dell’ingrediente. Una tazza di farina e una di zucchero hanno lo stesso volume ma non lo stesso peso. Per questo le ricette precise, specie in pasticceria, indicano sempre più spesso il peso."}</p>

<ArticleSection title={"Volume e peso in cucina"}>
<p>{"Le tazze e i cucchiai dosatori (tazze, cucchiai, cucchiaini, once fluide) misurano lo spazio occupato; la bilancia il peso. Per acqua e latte quasi coincidono, avendo densità vicina a 1 g/ml. Per farina, zucchero o burro dipende molto da come si riempie."}</p>
</ArticleSection>

<ArticleSection title={"Conversioni comuni"}>
<p>{"Riferimenti da ricordare:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 tazza USA = 16 cucchiai = 48 cucchiaini"}</li>
<li>{"1 cucchiaio = 3 cucchiaini"}</li>
<li>{"1 tazza di acqua ≈ 240 g"}</li>
<li>{"1 tazza di farina (versata a cucchiaiate, non pressata) ≈ 120–125 g"}</li>
<li>{"1 tazza di zucchero ≈ 200 g"}</li>
</ul>
<p>{"Questi valori cambiano con la marca, la macinatura e il modo di riempire la tazza: per questo chi vuole risultati costanti preferisce la bilancia."}</p>
</ArticleSection>

<ArticleSection title={"Tazza USA e tazza metrica"}>
<p>{"La tazza USA è di 240 ml. La «tazza metrica» delle ricette australiane, neozelandesi e talvolta britanniche è di 250 ml, circa il 4 % in più. Nella cucina quotidiana conta poco, ma nel pane o nei dolci delicati può farsi sentire."}</p>
</ArticleSection>

<ArticleFAQ locale="it" items={BK_FAQ} />

<ConverterLink
locale="it"
href="/cup-tbsp"
title={"Convertitore tazze-cucchiai"}
description={"Converti volumi tra tazze e cucchiai."}
/>
</>
    ),
  },
  "mass-vs-weight-kg-lb-oz-explained": {
    title: "Massa e peso: capire chilogrammi, libbre e once",
    description: "La differenza fisica tra massa e peso, il rapporto tra chilogrammi, libbre e once e perché bilance e ricette possono usarli indifferentemente.",
    faq: MW_FAQ,
    howTo: {"name":"Come convertire chilogrammi in libbre","steps":[{"name":"Moltiplicare per 2,20462","text":"Moltiplica la massa in chilogrammi per 2,20462 per ottenere le libbre."},{"name":"Convertire il resto in once se serve","text":"Moltiplica la parte decimale delle libbre per 16."}]},
    content: (
<>
<p>{"Massa e peso vengono spesso confusi ma sono cose diverse. La massa è la quantità di materia di un oggetto e non cambia con il luogo. Il peso è la forza che la gravità esercita su quella massa, quindi lo stesso oggetto pesa meno sulla Luna che sulla Terra."}</p>

<ArticleSection title={"Perché la distinzione conta di rado"}>
<p>{"Sulla superficie terrestre la gravità è quasi costante e il peso è proporzionale alla massa. Perciò si possono usare indifferentemente il chilogrammo (unità di massa) e la libbra (usata per massa e forza) per peso corporeo, alimenti o pacchi."}</p>
</ArticleSection>

<ArticleSection title={"Chilogrammi, libbre e once"}>
<p>{"Il chilogrammo è l’unità di massa del SI; libbra e oncia ne sono gli equivalenti imperiali:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 chilogrammo ≈ 2,20462 libbre"}</li>
<li>{"1 libbra = 16 once (avoirdupois)"}</li>
<li>{"1 libbra ≈ 453,6 grammi"}</li>
</ul>
<p>{"L’oncia avoirdupois dei prodotti comuni non è l’oncia troy dei metalli preziosi. Quest’ultima è più pesante (circa 31,1 g contro 28,3 g) e la libbra troy ne ha solo 12."}</p>
</ArticleSection>

<ArticleFAQ locale="it" items={MW_FAQ} />

<ConverterLink
locale="it"
href="/kg-lb"
title={"Convertitore chilogrammi-libbre"}
description={"Converti masse tra chilogrammi e libbre."}
/>
</>
    ),
  },
  "acres-hectares-square-meters-land-area-guide": {
    title: "Acri, ettari e metri quadrati: guida alle unità di superficie",
    description: "Da dove viene l’acro, come si confronta con ettaro e metro quadrato e alcuni riferimenti pratici per immaginare le superfici più comuni.",
    faq: LA_FAQ,
    howTo: {"name":"Come convertire acri in ettari","steps":[{"name":"Moltiplicare per 0,405","text":"Moltiplica la superficie in acri per circa 0,405 per ottenere gli ettari."},{"name":"Convertire in metri quadrati se serve","text":"Moltiplica la superficie in acri per circa 4047."}]},
    content: (
<>
<p>{"La superficie dei terreni si misura in acri nei Paesi con unità imperiali, in ettari o metri quadrati nel sistema metrico. Un acro equivale a circa 4047 m², cioè 0,405 ettari: un rapporto poco tondo ereditato dalla sua origine agricola."}</p>

<ArticleSection title={"L’origine dell’acro"}>
<p>{"L’acro risale all’Inghilterra medievale e indicava la superficie che una coppia di buoi poteva arare in un giorno. Fu poi standardizzato come un rettangolo di un furlong (660 piedi) per una catena (66 piedi), cioè 43 560 piedi quadrati. L’origine agricola spiega le conversioni poco tonde."}</p>
</ArticleSection>

<ArticleSection title={"Ettaro e metro quadrato"}>
<p>{"L’ettaro è l’unità metrica dei terreni: un quadrato di 100 m di lato, 10 000 m². Si usa per aziende agricole, boschi, parchi e urbanistica nella maggior parte dei Paesi fuori dagli Stati Uniti. Il metro quadrato si usa per superfici piccole come le abitazioni."}</p>
</ArticleSection>

<ArticleSection title={"Immaginare le unità"}>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 acro ≈ 4047 m² ≈ 0,405 ettari"}</li>
<li>{"1 ettaro = 10 000 m² ≈ 2,47 acri"}</li>
<li>{"Un campo da football americano con le aree di meta misura circa 1,32 acri, 0,53 ettari."}</li>
<li>{"Un tipico isolato di molte città statunitensi copre circa 2–5 acri."}</li>
</ul>
</ArticleSection>

<ArticleFAQ locale="it" items={LA_FAQ} />

<ConverterLink
locale="it"
href="/acre-hectare"
title={"Convertitore acri-ettari"}
description={"Converti superfici tra acri ed ettari."}
/>
</>
    ),
  },
  "horsepower-vs-kilowatts-engine-power-explained": {
    title: "Cavalli e chilowatt: confrontare la potenza dei motori tra Paesi",
    description: "Come cavalli e chilowatt misurano la potenza, perché le schede europee riportano i chilowatt e perché le diverse definizioni di cavallo danno numeri leggermente diversi.",
    faq: HP_FAQ,
    howTo: {"name":"Come convertire cavalli in chilowatt","steps":[{"name":"Moltiplicare per 0,746","text":"Moltiplica la potenza in cavalli meccanici (hp) per 0,746."},{"name":"Controllare la definizione usata","text":"Verifica se si tratta di cavalli meccanici, metrici (CV) o elettrici, perché i fattori differiscono leggermente."}]},
    content: (
<>
<p>{"Cavalli e chilowatt misurano la potenza, cioè la rapidità con cui si compie un lavoro, non l’energia. Un cavallo meccanico (hp) equivale a circa 0,746 kW. L’unità che vedi negli annunci dipende dal sistema di misura su cui si basano le norme del Paese."}</p>

<ArticleSection title={"Da dove viene il cavallo vapore"}>
<p>{"L’ingegnere scozzese James Watt coniò il termine nel Settecento per vendere le sue macchine a vapore confrontandone la resa con il lavoro di un cavallo. L’unità è sopravvissuta al vapore ed è ancora il modo abituale di descrivere la potenza delle auto negli Stati Uniti e altrove."}</p>
</ArticleSection>

<ArticleSection title={"Perché l’Europa usa i chilowatt"}>
<p>{"Le schede ufficiali dell’Unione europea seguono il sistema metrico, quindi la potenza è espressa per legge in chilowatt. Molti costruttori aggiungono anche i cavalli (CV), più familiari ai clienti."}</p>
</ArticleSection>

<ArticleSection title={"Non tutti i cavalli sono uguali"}>
<p>{"Esistono diverse definizioni:"}</p>
<DefinitionTable
caption={"Confronto tra le definizioni di cavallo"}
head={<>
<DefinitionTableHeadCell>{"Definizione"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Vale"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Dove si usa"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Cavallo meccanico (hp)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 745,7 watt"}</DefinitionTableCell>
<DefinitionTableCell>{"Schede di veicoli e motori in USA e Regno Unito"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Cavallo metrico (CV o PS)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 735,5 watt"}</DefinitionTableCell>
<DefinitionTableCell>{"Gran parte dell’Europa continentale"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Cavallo elettrico"}</DefinitionTableCell>
<DefinitionTableCell>{"Esattamente 746 watt"}</DefinitionTableCell>
<DefinitionTableCell>{"Elettrotecnica"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Le differenze sono trascurabili per un confronto di massima, ma spiegano scarti di qualche decimo tra le fonti."}</p>
</ArticleSection>

<ArticleFAQ locale="it" items={HP_FAQ} />

<ConverterLink
locale="it"
href="/hp-kw"
title={"Convertitore cavalli-chilowatt"}
description={"Converti potenze tra cavalli e chilowatt."}
/>
</>
    ),
  },
  "calories-vs-joules-energy-units-explained": {
    title: "Calorie e joule: le unità di energia negli alimenti e in fisica",
    description: "La differenza tra la Caloria alimentare e la caloria della fisica, il legame con il joule e perché etichette e scienza usano unità diverse.",
    faq: CJ_FAQ,
    howTo: {"name":"Come convertire chilocalorie in chilojoule","steps":[{"name":"Trovare il valore","text":"Annota l’energia in chilocalorie (kcal), chiamate comunemente «calorie»."},{"name":"Moltiplicare per 4,184","text":"Moltiplica le kcal per 4,184 per ottenere i chilojoule (kJ)."}]},
    content: (
<>
<p>{"Calorie e joule misurano l’energia ma vengono da tradizioni diverse. Il joule è l’unità del SI, usata in fisica e ingegneria. La caloria, più antica e definita a partire dal riscaldamento dell’acqua, domina ancora le etichette sotto forma di chilocaloria."}</p>

<ArticleSection title={"Caloria alimentare e caloria fisica"}>
<p>{"È la confusione più comune: la «Caloria» delle etichette è in realtà una chilocaloria, 1000 piccole calorie. Uno spuntino da 200 «calorie» ne contiene 200 000. L’uso risale alla scienza dell’alimentazione dell’Ottocento."}</p>
</ArticleSection>

<ArticleSection title={"Convertire tra calorie e joule"}>
<DefinitionTable
caption={"Conversioni tra calorie e joule"}
head={<>
<DefinitionTableHeadCell>{"Unità"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Vale"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 piccola caloria (cal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4,184 joule"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 chilocaloria (kcal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4184 joule ≈ 4,18 kJ"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Il joule prende nome da James Prescott Joule, i cui esperimenti dimostrarono nell’Ottocento l’equivalenza tra calore e lavoro meccanico. Unità del SI, è preferito in scienza e ingegneria (a parte i kWh delle bollette)."}</p>
</ArticleSection>

<ArticleSection title={"Perché le etichette non abbandonano le calorie"}>
<p>{"Nell’UE bisogna indicare i chilojoule accanto alle chilocalorie. Stati Uniti e altri Paesi mostrano solo le calorie, tanto il concetto è radicato."}</p>
</ArticleSection>

<ArticleFAQ locale="it" items={CJ_FAQ} />

<ConverterLink
locale="it"
href="/kwh-kcal"
title={"Convertitore chilowattora-chilocalorie"}
description={"Converti energia tra chilowattora e chilocalorie."}
/>
</>
    ),
  },
  "bar-psi-pascal-pressure-units-explained": {
    title: "Bar, PSI e pascal: capire le unità di pressione",
    description: "Che cosa misurano pascal, bar e PSI, come sono collegati e perché meteo, manometri e schede tecniche preferiscono unità diverse.",
    faq: BP_FAQ,
    howTo: {"name":"Come convertire PSI in bar","steps":[{"name":"Moltiplicare per 0,0689","text":"Moltiplica la pressione in PSI per circa 0,0689 per ottenere i bar."},{"name":"Convertire in pascal se serve","text":"Moltiplica la pressione in PSI per circa 6895."}]},
    content: (
<>
<p>{"La pressione, una forza distribuita su una superficie, si misura secondo i settori in pascal (SI), in bar (comuni in Europa, per esempio per gli pneumatici) o in PSI, libbre per pollice quadrato (lo standard negli Stati Uniti). Descrivono la stessa grandezza su scale diverse."}</p>

<ArticleSection title={"Il pascal, l’unità del SI"}>
<p>{"Un pascal (Pa) è un newton per metro quadrato. È un’unità piccola: la pressione atmosferica standard è di circa 101 325 Pa. Per questo il meteo usa gli ettopascal (hPa) e l’ingegneria spesso i megapascal (MPa)."}</p>
</ArticleSection>

<ArticleSection title={"Bar e PSI nella vita quotidiana"}>
<p>{"Il bar vale esattamente 100 000 Pa, vicino alla pressione al livello del mare (1 bar ≈ 0,987 atm), ed è comodo per pneumatici e acqua. Il PSI, unità imperiale, resta lo standard negli Stati Uniti."}</p>
<DefinitionTable
caption={"Conversioni delle unità di pressione"}
head={<>
<DefinitionTableHeadCell>{"Unità"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Vale"}</DefinitionTableHeadCell>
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
<DefinitionTableCell>{"≈ 6895 Pa (6,895 kPa)"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleSection title={"Leggere la pressione consigliata degli pneumatici"}>
<p>{"La pressione corretta è stabilita dal costruttore dell’auto, di solito su un’etichetta nel telaio della portiera del guidatore o nel manuale. La pressione massima sul fianco dello pneumatico è un limite, non il valore consigliato. Fuori dagli Stati Uniti i manometri indicano perlopiù i bar."}</p>
</ArticleSection>

<ArticleFAQ locale="it" items={BP_FAQ} />

<ConverterLink
locale="it"
href="/bar-psi"
title={"Convertitore bar-PSI"}
description={"Converti pressioni tra bar e PSI."}
/>
</>
    ),
  },
  "knots-mph-kmh-speed-units-explained": {
    title: "Nodi, mph e km/h: perché le unità di velocità cambiano tra terra, aria e mare",
    description: "Perché navi e aerei misurano la velocità in nodi, come si rapportano a mph e km/h e perché alcuni Paesi mantengono le miglia orarie sulle strade.",
    faq: KN_FAQ,
    howTo: {"name":"Come convertire i nodi in mph","steps":[{"name":"Moltiplicare per 1,15078","text":"Moltiplica la velocità in nodi per circa 1,15078."},{"name":"Convertire in km/h se serve","text":"Moltiplica la velocità in nodi per circa 1,852."}]},
    content: (
<>
<p>{"La velocità si misura diversamente secondo l’ambito: mph o km/h su strada, nodi nella navigazione marittima e aerea. Un nodo è un miglio nautico all’ora, circa 1,15 mph o 1,852 km/h. Resiste soprattutto per il legame diretto con le carte nautiche."}</p>

<ArticleSection title={"Perché esistono i nodi"}>
<p>{"Il miglio nautico fu definito in modo che un primo di latitudine fosse un miglio. La distanza è così legata alla posizione sulla carta e la velocità in nodi si traduce senza conversioni in distanza percorsa. Il nome viene da un metodo antico: si filava una cima con dei nodi per un tempo fisso e li si contava."}</p>
</ArticleSection>

<ArticleSection title={"Perché l’aviazione li conserva"}>
<p>{"L’aviazione ha ereditato miglio nautico e nodo perché la navigazione a lungo raggio usa lo stesso sistema di latitudine e longitudine. Controllo del traffico, piani di volo e anemometri usano i nodi in tutto il mondo."}</p>
</ArticleSection>

<ArticleSection title={"Su strada: mph o km/h"}>
<p>{"La maggior parte dei Paesi esprime i limiti in km/h, gli Stati Uniti in mph. Il Regno Unito è un’eccezione parziale: in gran parte metrico, ha mantenuto le miglia sulle strade, soprattutto per il costo di sostituire la segnaletica."}</p>
<DefinitionTable
caption={"Conversioni delle unità di velocità"}
head={<>
<DefinitionTableHeadCell>{"Unità"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Vale"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 nodo"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,15 mph ≈ 1,852 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 mph"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,609 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleFAQ locale="it" items={KN_FAQ} />

<ConverterLink
locale="it"
href="/kmh-mph"
title={"Convertitore km/h-mph"}
description={"Converti velocità tra km/h e mph."}
/>
</>
    ),
  },
  "history-of-the-metric-system": {
    title: "Breve storia del sistema metrico",
    description: "Come nacque il sistema metrico durante la Rivoluzione francese, come il metro passò da una sbarra a una costante fisica e come diventò lo standard mondiale.",
    faq: MH_FAQ,
    content: (
<>
<p>{"Il sistema metrico fu creato in Francia negli anni Novanta del Settecento, durante la Rivoluzione, per sostituire un mosaico di misure regionali che complicava commercio e scienza. Il suo principio (potenze di dieci e costanti riproducibili anziché decreti regi o consuetudini) è alla base del Sistema internazionale di unità (SI)."}</p>

<ArticleSection title={"Un sistema di misura rivoluzionario"}>
<p>{"Prima, la sola Francia aveva centinaia di unità locali di lunghezza, peso e volume, spesso diverse da un paese all’altro. L’Accademia delle scienze fu incaricata di progettare un sistema unificato e razionale basato sulla natura e definì il metro come la decimilionesima parte della distanza dal Polo Nord all’equatore lungo il meridiano di Parigi."}</p>
</ArticleSection>

<ArticleSection title={"Da una sbarra a una costante"}>
<p>{"A lungo il metro fu definito da oggetti: prima una sbarra di platino, poi una di platino-iridio conservata vicino a Parigi. Nel 1960 fu ridefinito con la lunghezza d’onda di una luce emessa dal cripto-86. Dal 1983 è la distanza percorsa dalla luce nel vuoto in 1/299 792 458 di secondo, una costante che nessun oggetto danneggiato può alterare."}</p>
</ArticleSection>

<ArticleSection title={"Un’adozione mondiale"}>
<p>{"Il sistema si diffuse tra Ottocento e Novecento, prima nell’Europa continentale e poi in quasi tutti i Paesi per l’uso ufficiale. Il SI, formalizzato nel 1960, domina oggi il mondo, con gli Stati Uniti come eccezione più evidente nella vita quotidiana."}</p>
</ArticleSection>

<ArticleFAQ locale="it" items={MH_FAQ} />

<ConverterLink
locale="it"
href="/km-miles"
title={"Convertitore chilometri-miglia"}
description={"Converti distanze tra chilometri e miglia."}
/>
</>
    ),
  },
};
