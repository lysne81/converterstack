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
    "question": "¿Qué es UTC?",
    "answer": "UTC (tiempo universal coordinado) es la referencia mundial que sustituyó al GMT como base de la hora civil. La hora estándar de cada huso se define como un desfase respecto a UTC, como UTC−5 o UTC+9, y los husos con horario de verano suelen adelantar el reloj una hora durante parte del año."
  },
  {
    "question": "¿Por qué los husos siguen fronteras y no líneas rectas?",
    "answer": "Un sistema puramente geográfico tendría 24 franjas rectas de 15 grados. En la práctica, los gobiernos ajustan los límites a las fronteras por razones económicas y administrativas."
  },
  {
    "question": "¿Todos los países usan el horario de verano?",
    "answer": "No. La mayor parte de Europa y Norteamérica lo aplica, pero la mayoría de países de África y Asia no. Las fechas varían y algunas regiones no participan, como la mayor parte de Arizona en EE. UU. (la Nación Navajo sí lo aplica)."
  },
  {
    "question": "¿Por qué cambia la diferencia horaria entre dos ciudades durante el año?",
    "answer": "Cuando dos lugares cambian la hora en fechas distintas, la diferencia varía unas semanas. Nueva York y Londres suelen tener 5 horas de diferencia, pero solo 4 durante unas semanas en primavera."
  },
  {
    "question": "¿Quién decidió dónde están los husos?",
    "answer": "El marco se remonta a la Conferencia Internacional del Meridiano de 1884 en Washington, con delegados de 25 países, que recomendó Greenwich como meridiano de origen. No fijó los husos actuales: cada país los adoptó por separado y desde entonces ha ajustado sus límites y sus reglas de horario de verano."
  }
];

const CF_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿Cuál es la fórmula para pasar de Celsius a Fahrenheit?",
    "answer": "Multiplicá los Celsius por 9/5 (1,8) y sumá 32: °F = (°C × 9/5) + 32. Para lo contrario, restá 32 y multiplicá por 5/9: °C = (°F − 32) × 5/9."
  },
  {
    "question": "¿Por qué el agua se congela a 32 °F y no a 0 °F?",
    "answer": "Fahrenheit construyó su escala a partir de una salmuera de laboratorio (0 °F) y la temperatura corporal (fijada al principio en unos 96 °F), así que la congelación y la ebullición del agua quedaron en 32 °F y 212 °F. Celsius, en cambio, basó su escala en el agua: al principio 0 para la ebullición y 100 para la congelación, y después se invirtió."
  },
  {
    "question": "¿Hay una temperatura igual en Celsius y Fahrenheit?",
    "answer": "Sí: −40 °C y −40 °F son la misma temperatura, donde las escalas se cruzan."
  },
  {
    "question": "¿Qué países siguen usando Fahrenheit?",
    "answer": "Principalmente Estados Unidos, además de algunos territorios como Bahamas, Belice y las islas Caimán. Casi todos los demás usan Celsius."
  }
];

const MI_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿Qué países siguen usando el sistema imperial?",
    "answer": "Principalmente Estados Unidos. Suelen citarse también Liberia y Myanmar, aunque ambos han adoptado el métrico en distinto grado. El Reino Unido mezcla: millas en carretera y métrico en casi todo lo demás."
  },
  {
    "question": "¿Ha intentado Estados Unidos pasar al sistema métrico?",
    "answer": "Sí. La Ley de Conversión Métrica de 1975 organizó un cambio voluntario sin plazos, que en gran medida se estancó. Una enmienda de 1988 declaró el sistema métrico preferente para el comercio. Ya es el estándar en la ciencia, la medicina, el ejército y la industria exportadora."
  },
  {
    "question": "¿Cuáles son las unidades básicas del sistema métrico?",
    "answer": "El SI define siete: metro, kilogramo, segundo, amperio, kelvin, mol y candela. Las demás derivan de ellas."
  },
  {
    "question": "¿Es el sistema imperial menos preciso que el métrico?",
    "answer": "No. Ambos expresan una cantidad con la precisión que haga falta. El métrico es más cómodo porque va en potencias de diez, mientras que el imperial tiene relaciones irregulares como 12 pulgadas por pie."
  }
];

const BK_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿Cuántos gramos tiene una taza?",
    "answer": "Depende del ingrediente, porque una taza mide volumen y el gramo, masa. Una taza estadounidense de harina pesa unos 120–125 g, una de azúcar unos 200 g y una de agua unos 237 g."
  },
  {
    "question": "¿Cuántas cucharadas hay en una taza?",
    "answer": "Una taza estadounidense tiene 16 cucharadas, y una cucharada son 3 cucharaditas."
  },
  {
    "question": "¿Es igual la taza estadounidense que la métrica?",
    "answer": "No. La taza habitual de EE. UU. tiene unos 237 ml (las etiquetas nutricionales la redondean a 240 ml), mientras que la taza métrica de Australia, Nueva Zelanda y algunas recetas británicas tiene 250 ml, un 6 % más. En la cocina diaria rara vez importa, pero en repostería de precisión sí."
  },
  {
    "question": "¿Por qué los profesionales pesan en vez de usar tazas?",
    "answer": "Porque el volumen depende de cómo se llene la taza y la misma receta puede salir distinta. Pesar elimina esa variación."
  }
];

const MW_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿Son lo mismo la masa y el peso?",
    "answer": "No. La masa no cambia con el lugar; el peso es la fuerza de la gravedad sobre esa masa y sí cambia. En la Luna un objeto pesa menos con la misma masa."
  },
  {
    "question": "¿Cuántas libras tiene un kilogramo?",
    "answer": "Un kilogramo equivale a unas 2,20462 libras."
  },
  {
    "question": "¿Cuántas onzas tiene una libra?",
    "answer": "16 onzas avoirdupois. La onza troy de los metales preciosos es algo más pesada y no sigue esa relación."
  },
  {
    "question": "¿Por qué se usan kilos y libras como peso en el día a día?",
    "answer": "En la superficie de la Tierra la gravedad es casi constante, así que el peso es proporcional a la masa. El kilogramo y la libra (lb) miden masa, que en el habla cotidiana llamamos peso. La libra-fuerza (lbf), como el newton, es otra unidad que mide fuerza."
  }
];

const LA_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿Cuántos metros cuadrados tiene un acre?",
    "answer": "Unos 4047 m², o 0,405 hectáreas."
  },
  {
    "question": "¿Para qué se usa la hectárea?",
    "answer": "La hectárea (10 000 m²) es la unidad habitual para granjas, bosques, parques y urbanismo en la mayoría de los países fuera de Estados Unidos."
  },
  {
    "question": "¿De dónde viene el acre?",
    "answer": "De la Inglaterra medieval: la superficie que una yunta araba en un día, más o menos un furlong por una cadena, de ahí su tamaño tan peculiar."
  },
  {
    "question": "¿Cuántos acres tiene un campo de fútbol americano?",
    "answer": "Unos 1,32 acres (0,53 hectáreas) con las zonas de anotación."
  }
];

const HP_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿Cuántos kilovatios son 100 caballos?",
    "answer": "100 caballos mecánicos son unos 74,6 kW (1 hp ≈ 0,746 kW)."
  },
  {
    "question": "¿Por qué las fichas europeas indican kW?",
    "answer": "La UE usa el sistema métrico en las fichas oficiales. Muchos fabricantes indican kW y caballos, porque estos siguen siendo familiares."
  },
  {
    "question": "¿El caballo de fuerza es una unidad de energía o de potencia?",
    "answer": "De potencia: como el vatio, mide la rapidez con que se hace un trabajo. Watt lo definió para comparar las máquinas de vapor con los caballos."
  },
  {
    "question": "¿Son iguales todos los «caballos»?",
    "answer": "No. El mecánico, el métrico y el eléctrico difieren un poco; el métrico es un 1,4 % menor que el mecánico."
  }
];

const CJ_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿La Caloría de los alimentos es la caloría de la física?",
    "answer": "No. La Caloría alimentaria (kcal) son 1000 calorías físicas: un snack de 200 «calorías» son 200 000."
  },
  {
    "question": "¿Cuántos julios tiene una caloría?",
    "answer": "Una caloría pequeña son unos 4,184 J; una kilocaloría, unos 4184 J o 4,18 kJ."
  },
  {
    "question": "¿Por qué las etiquetas usan kilocalorías?",
    "answer": "Por tradición: el etiquetado en calorías es de finales del siglo XIX, antes de que se generalizara el julio. En la UE hoy aparecen kJ y kcal."
  },
  {
    "question": "¿De dónde viene el nombre «julio»?",
    "answer": "De James Prescott Joule, físico inglés del siglo XIX que estableció la relación entre calor, trabajo y energía mecánica."
  }
];

const BP_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿Cuántos PSI son un bar?",
    "answer": "Unos 14,5 PSI."
  },
  {
    "question": "¿Qué es un pascal, en pocas palabras?",
    "answer": "La unidad de presión del SI: un newton sobre un metro cuadrado. Es muy pequeña, así que los partes meteorológicos suelen usar hectopascales (hPa), o kilopascales (kPa) en algunos países, y en ingeniería se usan a menudo megapascales (MPa)."
  },
  {
    "question": "¿Qué presión deben tener mis neumáticos?",
    "answer": "Depende del auto y del neumático: seguí la recomendación del fabricante, no la máxima impresa en el flanco."
  },
  {
    "question": "¿Por qué unos países usan bar y otros PSI?",
    "answer": "El bar está cerca de la presión atmosférica y encaja con el sistema métrico. El PSI sigue en Estados Unidos por razones históricas."
  }
];

const KN_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿Por qué barcos y aviones usan nudos y no mph?",
    "answer": "Un nudo es una milla náutica por hora, y una milla náutica se aproxima a un minuto de latitud. Así la velocidad se relaciona fácilmente con las posiciones en la carta, y por eso se sigue usando en el mar y en el aire."
  },
  {
    "question": "¿Cuántas mph es un nudo?",
    "answer": "Unas 1,15 mph, o exactamente 1,852 km/h."
  },
  {
    "question": "¿Por qué el Reino Unido usa mph en carretera y métrico en lo demás?",
    "answer": "Su paso al métrico a finales del siglo XX fue parcial: cambiar las señales era caro y habría trastocado el tráfico."
  },
  {
    "question": "¿En qué se diferencian la milla náutica y la terrestre?",
    "answer": "La milla náutica (exactamente 1852 m) es más larga que la milla terrestre (unos 1,609 km). La primera se basa en la circunferencia de la Tierra; la segunda, en antiguas medidas agrarias romanas e inglesas."
  }
];

const MH_FAQ: ArticleFaqItem[] = [
  {
    "question": "¿Quién creó el sistema métrico?",
    "answer": "Científicos franceses durante la Revolución, por encargo de la Academia de Ciencias, para sustituir las unidades locales por un sistema decimal racional."
  },
  {
    "question": "¿Cómo se define hoy el metro?",
    "answer": "Desde 1983, como la distancia que recorre la luz en el vacío en 1/299 792 458 de segundo, y ya no con una barra de platino."
  },
  {
    "question": "¿Qué países no usan el sistema métrico?",
    "answer": "Estados Unidos es la mayor economía que no lo ha adoptado del todo en la vida diaria. La mayoría de los demás lo usan oficialmente, aunque quedan unidades antiguas como la pinta en los pubs británicos."
  },
  {
    "question": "¿Por qué fue un avance un sistema decimal?",
    "answer": "Las unidades variaban según la región y seguían proporciones irregulares (12 pulgadas por pie, 3 pies por yarda). Las potencias de diez simplificaron el cálculo, la ciencia y el comercio."
  }
];

export const ES_AR_ARTICLES: TranslationsFor<"es-ar"> = {
  "how-time-zones-work-utc-dst": {
    title: "Cómo funcionan los husos horarios: UTC, horario de verano y por qué la hora cambia en el mundo",
    description: "Cómo se definen los husos horarios, por qué UTC es la referencia mundial, por qué sus límites siguen fronteras y no meridianos, y cómo el horario de verano cambia la diferencia entre dos lugares a lo largo del año.",
    faq: TZ_FAQ,
    content: (
<>
<p>{"Un huso horario es una región que comparte la misma hora oficial, definida normalmente como un desfase fijo respecto al Tiempo Universal Coordinado (UTC). En el mundo hay unos 24 husos porque la Tierra gira 360 grados cada 24 horas, es decir, 15 grados de longitud por hora. Los lugares situados en longitudes distintas ven el sol en momentos distintos y necesitan horas distintas para que el «mediodía» siga cerca del punto más alto del sol. En algunas regiones, el horario de verano añade una hora estacional, así que la diferencia entre dos ciudades puede cambiar dos veces al año."}</p>

<ArticleSection title={"¿Qué es un huso horario y por qué hace falta?"}>
<ArticleSubsection title={"La hora solar local"}>
<p>{"Durante casi toda la historia, la hora era local. Cada pueblo ajustaba su reloj al sol: cuando alcanzaba el punto más alto (mediodía solar), sonaban las doce. Esta hora solar local servía a sociedades agrarias en las que se viajaba despacio y unos minutos de diferencia entre dos pueblos no importaban."}</p>
</ArticleSubsection>
<ArticleSubsection title={"El problema del ferrocarril"}>
<p>{"El ferrocarril lo cambió todo. Los trenes recorrían tales distancias que los horarios basados en el mediodía de cada estación dejaron de ser viables. En el siglo XIX, las compañías estadounidenses usaban decenas de horas «oficiales» distintas, lo que causaba confusión y a veces choques."}</p>
</ArticleSubsection>
<ArticleSubsection title={"El meridiano de Greenwich y UTC"}>
<p>{"La solución fueron los husos normalizados. A la Conferencia Internacional del Meridiano de 1884, en Washington, asistieron delegados de 25 países, y recomendó Greenwich, en Inglaterra, como meridiano de origen (0°). En teoría el globo se divide en 24 franjas de 15 grados separadas por una hora, pero los gobiernos adoptaron sus husos oficiales por separado. Hoy los desfases se expresan respecto a UTC, que sucedió al tiempo medio de Greenwich (GMT) como referencia, por ejemplo UTC−5 o UTC+9."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"Por qué los husos van de este a oeste"}>
<p>{"Los husos se definen por la longitud, las líneas que unen los polos, no por la latitud."}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Por qué importan el este y el oeste:"}</strong>{" la Tierra gira de oeste a este, así que el sol parece salir por el este. Como cada longitud mira al sol en un momento distinto, cuando es mediodía en Londres amanece en Nueva York y es de noche en Tokio. Por eso un vuelo hacia el este o el oeste (Nueva York–Londres) provoca jet lag, y uno casi norte-sur (Nueva York–Bogotá) no."}</li>
<li><strong>{"Por qué no importan el norte y el sur:"}</strong>{" La latitud influye en el clima y en la duración del día, pero no en la hora solar. Los lugares de un mismo meridiano, del Ártico a los trópicos, tienen aproximadamente la misma hora solar, pero no necesariamente la misma hora oficial, luz ni hora de salida del sol."}</li>
</ul>
</ArticleSection>

<ArticleSection title={"Por qué los límites de los husos zigzaguean"}>
<p>{"En teoría, los husos serían franjas rectas de 15 grados. En un mapa real, sus límites siguen las fronteras de países y estados. Los gobiernos priorizan la unidad económica y política: China abarca cinco husos geográficos pero oficialmente usa solo la hora de Pekín, y en Estados Unidos los límites estatales suelen marcar la línea. Por eso convertir horas exige conocer las fronteras políticas, no solo la longitud."}</p>
</ArticleSection>

<ArticleSection title={"Qué es el horario de verano y por qué existe"}>
<ArticleSubsection title={"En qué consiste"}>
<p>{"Se adelantan los relojes una hora en los meses cálidos y se atrasan en otoño. Mientras está vigente, el desfase respecto a UTC es una hora mayor que en horario estándar."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Por qué se implantó"}>
<p>{"Se suele decir que fue por los agricultores, pero históricamente se opusieron, porque el ganado sigue al sol y no al reloj. Se extendió durante la Primera Guerra Mundial, primero en Alemania y sus aliados, para ahorrar carbón trasladando una hora de luz de la mañana a la tarde. Después se justificó por el comercio, el ocio al aire libre y la seguridad vial."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Por qué complica las conversiones"}>
<p>{"El horario de verano no se aplica de forma uniforme:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"La mayoría de los países de Europa y Norteamérica lo observan."}</li>
<li>{"La mayoría de los de África y Asia no."}</li>
<li>{"Las fechas de cambio difieren: Estados Unidos y la UE no adelantan los relojes la misma semana."}</li>
<li>{"Algunas regiones de un país no participan (la mayor parte de Arizona en EE. UU., por ejemplo)."}</li>
</ul>
<p>{"La diferencia entre dos lugares puede variar durante el año. Entre Nueva York y Londres suele ser de 5 horas, pero pasa a 4 durante unas semanas en primavera, porque Estados Unidos cambia antes."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={TZ_FAQ} />

<ArticleCallout title={"Consultar un huso o las fechas del horario de verano"}>
<p>{"La "}<Link href="/definitions/timezones/daylight-saving-time" className="underline">{"definición del horario de verano"}</Link>{" reúne las reglas y las fechas habituales de cambio de algunas regiones (en inglés). La "}<Link href="/definitions/timezones" className="underline">{"lista completa de husos horarios"}</Link>{" muestra el desfase UTC de cada uno (en inglés)."}</p>
</ArticleCallout>

<ConverterLink
locale="es-ar"
href="/timezone"
title={"Conversor de husos horarios"}
description={"Convertí una hora entre dos husos con los desfases de hoy, incluido el horario de verano."}
/>
</>
    ),
  },
  "celsius-fahrenheit-formula-and-history": {
    title: "Celsius y Fahrenheit: la fórmula de conversión y la historia de dos escalas",
    description: "La fórmula para convertir entre Celsius y Fahrenheit, cómo se definió cada escala y por qué Estados Unidos sigue midiendo en Fahrenheit mientras casi todo el mundo usa Celsius.",
    faq: CF_FAQ,
    howTo: {"name":"Cómo convertir de Celsius a Fahrenheit","steps":[{"name":"Multiplicar por 9/5","text":"Multiplicá la temperatura en Celsius por 9/5 (1,8)."},{"name":"Sumar 32","text":"Sumá 32 al resultado para obtener la temperatura en Fahrenheit."}]},
    content: (
<>
<p>{"Las escalas Celsius y Fahrenheit son lineales, así que se convierten con una fórmula fija: multiplicá los Celsius por 9/5 y sumá 32 para obtener Fahrenheit, o restá 32 y multiplicá por 5/9 para lo contrario. Difieren porque se definieron con unos veinte años de diferencia y a partir de referencias distintas, no porque una sea más fundamental."}</p>

<ArticleSection title={"Cómo se definió cada escala"}>
<ArticleSubsection title={"Fahrenheit: una mezcla de laboratorio y el cuerpo humano"}>
<p>{"El físico alemán Daniel Gabriel Fahrenheit propuso su escala hacia 1724. Fijó 0 °F cerca del punto de congelación de una salmuera saturada, una de las temperaturas más frías que podía producir de forma fiable, y unos 96 °F cerca de la temperatura corporal. En esta escala, a presión atmosférica normal, el agua se congela a 32 °F y hierve a 212 °F, con 180 grados entre ambos puntos, de ahí esas cifras aparentemente arbitrarias."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Celsius: basada en el agua"}>
<p>{"El astrónomo sueco Anders Celsius propuso en 1742 una escala basada directamente en el agua: primero con 0 para la ebullición y 100 para la congelación, y luego invertida a la forma actual. Sus números redondos para una sustancia disponible en todas partes hicieron que la escala se adoptara para expresar temperaturas en el sistema métrico. El grado Celsius tiene el mismo tamaño que el kelvin, aunque las escalas parten de orígenes distintos."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"La fórmula de conversión"}>
<p>{"Basta una fórmula en cada sentido:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"De Celsius a Fahrenheit:"}</strong>{" °F = (°C × 9/5) + 32"}</li>
<li><strong>{"De Fahrenheit a Celsius:"}</strong>{" °C = (°F − 32) × 5/9"}</li>
</ul>
<p>{"Las dos escalas se cruzan en −40: −40 °C son exactamente −40 °F."}</p>
</ArticleSection>

<ArticleSection title={"Por qué Estados Unidos conserva Fahrenheit"}>
<p>{"Fahrenheit sigue siendo la norma cotidiana en Estados Unidos sobre todo por inercia: cuando se extendió el sistema métrico ya estaba arraigada en el pronóstico, los termostatos y la cocina. Muchos estadounidenses valoran además su detalle, porque las temperaturas habituales abarcan más números enteros (de 0 a 100 aproximadamente) que en Celsius."}</p>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={CF_FAQ} />

<ConverterLink
locale="es-ar"
href="/celsius-fahrenheit"
title={"Conversor de Celsius a Fahrenheit"}
description={"Convertí temperaturas entre Celsius y Fahrenheit."}
/>
</>
    ),
  },
  "metric-vs-imperial-why-the-us-is-different": {
    title: "Métrico frente a imperial: por qué Estados Unidos sigue usando millas, libras y Fahrenheit",
    description: "Por qué casi todo el mundo mide en metros, kilogramos y Celsius, por qué Estados Unidos mantiene millas, libras y Fahrenheit, y cuáles son las unidades básicas del sistema métrico.",
    faq: MI_FAQ,
    content: (
<>
<p>{"Casi todos los países usan oficialmente el sistema métrico (Sistema Internacional de Unidades, SI). La excepción más conocida es Estados Unidos, que sigue usando millas, libras y grados Fahrenheit a diario, aunque una ley de 1988 declaró el sistema métrico preferente para el comercio."}</p>

<ArticleSection title={"De dónde viene el sistema imperial"}>
<p>{"Pulgadas, pies, millas, libras y onzas evolucionaron durante siglos a partir de medidas romanas, anglosajonas y medievales, a menudo ligadas a referencias cotidianas como el largo de un pie. Gran Bretaña las formalizó en 1824. Estados Unidos heredó versiones anteriores de la época colonial y las conservó en gran medida, incluso cuando el Reino Unido pasó al métrico."}</p>
</ArticleSection>

<ArticleSection title={"Por qué Estados Unidos no cambió"}>
<p>{"La Ley de Conversión Métrica de 1975 creó un organismo para coordinar un cambio voluntario, sin plazos ni obligaciones. La resistencia del público y de la industria, junto con el costo de sustituir herramientas, señales y normas, estancó el proceso hacia los años ochenta. Una enmienda de 1988 designó el sistema métrico como preferente para el comercio y obligó a las agencias federales a usarlo, con excepciones."}</p>
<p>{"En la práctica, Estados Unidos ya usa mucho el métrico en ciencia, medicina, ejército e industria exportadora, y los envases lo indican. El imperial persiste sobre todo en la vida diaria: señales, recetas, el tiempo y el peso corporal."}</p>
</ArticleSection>

<ArticleSection title={"Cómo funciona el sistema métrico"}>
<p>{"Su ventaja es que las unidades escalan en potencias de diez: convertir es mover la coma decimal. El SI define siete unidades básicas:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"Metro (m): longitud"}</li>
<li>{"Kilogramo (kg): masa"}</li>
<li>{"Segundo (s): tiempo"}</li>
<li>{"Amperio (A): corriente eléctrica"}</li>
<li>{"Kelvin (K): temperatura"}</li>
<li>{"Mol (mol): cantidad de sustancia"}</li>
<li>{"Candela (cd): intensidad luminosa"}</li>
</ul>
<p>{"Todas las demás unidades métricas, del metro cuadrado al kilovatio-hora, derivan de ellas."}</p>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={MI_FAQ} />

<ConverterLink
locale="es-ar"
href="/km-miles"
title={"Conversor de kilómetros a millas"}
description={"Convertí distancias entre kilómetros y millas."}
/>
</>
    ),
  },
  "baking-conversions-cups-tablespoons-grams": {
    title: "Medidas en repostería: tazas, cucharadas y gramos",
    description: "Cómo convertir entre tazas, cucharadas y gramos, por qué una misma taza pesa distinto según el ingrediente y por qué pesar da resultados más constantes.",
    faq: BK_FAQ,
    howTo: {"name":"Cómo convertir tazas a gramos en repostería","steps":[{"name":"Identificar el ingrediente","text":"Fijate en qué estás midiendo, porque los gramos por taza varían con la densidad (harina, azúcar y manteca difieren)."},{"name":"Usar el factor del ingrediente","text":"Multiplicá las tazas por los gramos por taza de ese ingrediente, por ejemplo unos 120 g para la harina común."},{"name":"Pesar para mayor precisión","text":"Usá una balanza cuando importen las proporciones, porque medir por volumen varía demasiado."}]},
    content: (
<>
<p>{"Las tazas y las cucharadas miden volumen, mientras que los gramos miden masa (llamada «peso» en las recetas), así que no hay una conversión única: depende de la densidad del ingrediente. Una taza de harina y una de azúcar tienen el mismo volumen pero pesan diferente, y por eso las recetas precisas, sobre todo de repostería, indican cada vez más el peso."}</p>

<ArticleSection title={"Volumen y peso en la cocina"}>
<p>{"Las tazas y cucharas medidoras miden el espacio que ocupa un ingrediente; la balanza de cocina mide su masa, normalmente en gramos u onzas. En el agua y la leche, los gramos equivalen aproximadamente a los mililitros; no ocurre así con la harina, el azúcar o el aceite."}</p>
</ArticleSection>

<ArticleSection title={"Conversiones habituales"}>
<p>{"Referencias que conviene recordar:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 taza estadounidense = 16 cucharadas = 48 cucharaditas"}</li>
<li>{"1 cucharada = 3 cucharaditas"}</li>
<li>{"1 taza estadounidense de agua ≈ 237 g"}</li>
<li>{"1 taza de harina (servida con cuchara, sin apretar) ≈ 120–125 g"}</li>
<li>{"1 taza de azúcar ≈ 200 g"}</li>
</ul>
<p>{"Estas cifras cambian según la marca, la molienda y la forma de llenar la taza, por eso quienes buscan resultados constantes prefieren la balanza."}</p>
</ArticleSection>

<ArticleSection title={"Taza estadounidense y taza métrica"}>
<p>{"La taza habitual de EE. UU. tiene 236,6 ml (las etiquetas nutricionales usan 240 ml). La «taza métrica» de las recetas australianas, neozelandesas y algunas británicas tiene 250 ml, un 6 % más. La diferencia rara vez importa a diario, pero puede afectar a recetas de proporciones precisas, como el pan o la repostería."}</p>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={BK_FAQ} />

<ConverterLink
locale="es-ar"
href="/cup-tbsp"
title={"Conversor de tazas a cucharadas"}
description={"Convertí volúmenes entre tazas y cucharadas."}
/>
</>
    ),
  },
  "mass-vs-weight-kg-lb-oz-explained": {
    title: "Masa y peso: entender kilogramos, libras y onzas",
    description: "La diferencia física entre masa y peso, la relación entre kilogramos, libras y onzas, y por qué balanzas y recetas pueden mezclarlos sin problema.",
    faq: MW_FAQ,
    howTo: {"name":"Cómo convertir kilogramos a libras","steps":[{"name":"Multiplicar por 2,20462","text":"Multiplicá la masa en kilogramos por 2,20462 para obtener libras."},{"name":"Pasar el resto a onzas si hace falta","text":"Multiplicá la parte decimal de las libras por 16."}]},
    content: (
<>
<p>{"Masa y peso se confunden a menudo, pero son cosas distintas. La masa es la cantidad de materia de un objeto y no cambia según el lugar. El peso es la fuerza que la gravedad ejerce sobre esa masa, así que un mismo objeto pesa menos en la Luna que en la Tierra."}</p>

<ArticleSection title={"Por qué la distinción casi nunca importa"}>
<p>{"En la superficie de la Tierra la gravedad es casi constante, así que el peso es proporcional a la masa en casi cualquier lugar habitado. El kilogramo y la libra (lb) miden masa, por lo que sirven para el peso corporal, los alimentos y los envíos. La libra-fuerza (lbf) es otra unidad, de fuerza."}</p>
</ArticleSection>

<ArticleSection title={"Kilogramos, libras y onzas"}>
<p>{"El kilogramo es la unidad de masa del SI; la libra y la onza son sus equivalentes imperiales:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 kilogramo ≈ 2,20462 libras"}</li>
<li>{"1 libra = 16 onzas (avoirdupois)"}</li>
<li>{"1 libra ≈ 453,6 gramos"}</li>
</ul>
<p>{"La onza avoirdupois de los productos cotidianos no es la onza troy de los metales preciosos. La troy es más pesada (unos 31,1 g frente a 28,3 g) y la libra troy solo tiene 12."}</p>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={MW_FAQ} />

<ConverterLink
locale="es-ar"
href="/kg-lb"
title={"Conversor de kilogramos a libras"}
description={"Convertí masas entre kilogramos y libras."}
/>
</>
    ),
  },
  "acres-hectares-square-meters-land-area-guide": {
    title: "Acres, hectáreas y metros cuadrados: guía de unidades de superficie",
    description: "De dónde viene el acre, cómo se compara con la hectárea y el metro cuadrado, y referencias prácticas para imaginar superficies habituales.",
    faq: LA_FAQ,
    howTo: {"name":"Cómo convertir acres a hectáreas","steps":[{"name":"Multiplicar por 0,405","text":"Multiplicá la superficie en acres por 0,405 aproximadamente para obtener hectáreas."},{"name":"Pasar a metros cuadrados si hace falta","text":"Multiplicá la superficie en acres por 4047 aproximadamente."}]},
    content: (
<>
<p>{"La superficie de un terreno se mide en acres en los países de unidades imperiales, y en hectáreas o metros cuadrados en el sistema métrico. Un acre son unos 4047 m², es decir, 0,405 hectáreas: una relación poco redonda heredada de su origen agrícola."}</p>

<ArticleSection title={"El origen del acre"}>
<p>{"El acre viene de la Inglaterra medieval y era la superficie que una yunta de bueyes podía arar en un día. Luego se fijó como un rectángulo de un furlong (660 pies) por una cadena (66 pies), es decir, 43 560 pies cuadrados. Su origen agrícola explica sus conversiones poco redondas."}</p>
</ArticleSection>

<ArticleSection title={"La hectárea y el metro cuadrado"}>
<p>{"La hectárea es la unidad métrica de terreno: un cuadrado de 100 m de lado, 10 000 m². Se usa para granjas, bosques, parques y urbanismo en la mayoría de los países fuera de Estados Unidos. El metro cuadrado se usa para superficies pequeñas como las viviendas."}</p>
</ArticleSection>

<ArticleSection title={"Cómo imaginar las unidades"}>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 acre ≈ 4047 m² ≈ 0,405 hectáreas"}</li>
<li>{"1 hectárea = 10 000 m² ≈ 2,47 acres"}</li>
<li>{"Un campo de fútbol americano con las zonas de anotación mide unos 1,32 acres, o 0,53 hectáreas."}</li>
<li>{"Una manzana típica de muchas ciudades estadounidenses ocupa entre 2 y 5 acres."}</li>
</ul>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={LA_FAQ} />

<ConverterLink
locale="es-ar"
href="/acre-hectare"
title={"Conversor de acres a hectáreas"}
description={"Convertí superficies entre acres y hectáreas."}
/>
</>
    ),
  },
  "horsepower-vs-kilowatts-engine-power-explained": {
    title: "Caballos de fuerza y kilovatios: comparar la potencia de motores entre países",
    description: "Cómo miden potencia los caballos y los kilovatios, por qué las fichas europeas indican kilovatios y por qué las distintas definiciones de caballo dan cifras algo diferentes.",
    faq: HP_FAQ,
    howTo: {"name":"Cómo convertir caballos de fuerza a kilovatios","steps":[{"name":"Verificá el tipo de caballo","text":"Averiguá si son caballos mecánicos (hp), métricos (PS/CV) o eléctricos."},{"name":"Multiplicá por el factor correspondiente","text":"Usá unos 0,7457 kW por hp mecánico, 0,7355 kW por CV métrico y exactamente 0,746 kW por caballo eléctrico."}]},
    content: (
<>
<p>{"Los caballos de fuerza y los kilovatios miden potencia, es decir, la rapidez con que se realiza un trabajo, no energía. Un caballo mecánico (hp) equivale a unos 0,746 kW. La unidad que aparece en los anuncios depende del sistema de medida en que se base la normativa de cada país."}</p>

<ArticleSection title={"De dónde viene el caballo de fuerza"}>
<p>{"El ingeniero escocés James Watt acuñó el término en el siglo XVIII para vender sus máquinas de vapor comparando su potencia con la de un caballo. La unidad sobrevivió al vapor y sigue siendo la forma habitual de describir la potencia de los autos en Estados Unidos y otros países."}</p>
</ArticleSection>

<ArticleSection title={"Por qué Europa usa kilovatios"}>
<p>{"Las fichas oficiales de la Unión Europea siguen el sistema métrico, así que la potencia se expresa legalmente en kilovatios. Muchos fabricantes añaden los caballos (CV), que resultan más familiares."}</p>
</ArticleSection>

<ArticleSection title={"No todos los caballos son iguales"}>
<p>{"Hay varias definiciones habituales:"}</p>
<DefinitionTable
caption={"Comparación de las distintas unidades de potencia denominadas «caballo»"}
head={<>
<DefinitionTableHeadCell>{"Definición"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Equivale a"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Dónde se usa"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Caballo mecánico (hp)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 745,7 vatios"}</DefinitionTableCell>
<DefinitionTableCell>{"Fichas de vehículos y motores en Estados Unidos y el Reino Unido"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Caballo métrico (CV o PS)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 735,5 vatios"}</DefinitionTableCell>
<DefinitionTableCell>{"Gran parte de Europa continental"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Caballo eléctrico"}</DefinitionTableCell>
<DefinitionTableCell>{"Exactamente 746 vatios"}</DefinitionTableCell>
<DefinitionTableCell>{"Ingeniería eléctrica"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Las diferencias son insignificantes para comparar a grandes rasgos, pero explican variaciones de unas décimas entre fuentes."}</p>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={HP_FAQ} />

<ConverterLink
locale="es-ar"
href="/hp-kw"
title={"Conversor de caballos a kilovatios"}
description={"Convertí potencias entre caballos y kilovatios."}
/>
</>
    ),
  },
  "calories-vs-joules-energy-units-explained": {
    title: "Calorías y julios: las unidades de energía en alimentos y física",
    description: "La diferencia entre la Caloría de los alimentos y la caloría de la física, su relación con el julio y por qué las etiquetas y la ciencia usan unidades distintas.",
    faq: CJ_FAQ,
    howTo: {"name":"Cómo convertir kilocalorías a kilojulios","steps":[{"name":"Localizar el valor","text":"Anotá la energía en kilocalorías (kcal), llamadas normalmente «calorías»."},{"name":"Multiplicar por 4,184","text":"Multiplicá las kcal por 4,184 para obtener kilojulios (kJ)."}]},
    content: (
<>
<p>{"La caloría y el julio miden energía, pero vienen de tradiciones distintas. El julio es la unidad del SI, usada en física e ingeniería. La caloría, más antigua y definida a partir del calentamiento del agua, sigue dominando las etiquetas en forma de kilocaloría."}</p>

<ArticleSection title={"La Caloría de los alimentos y la de la física"}>
<p>{"Es la confusión más común: la «Caloría» de las etiquetas es en realidad una kilocaloría, 1000 calorías pequeñas. Un snack de 200 «calorías» tiene 200 000. La costumbre viene de la nutrición del siglo XIX."}</p>
</ArticleSection>

<ArticleSection title={"Convertir entre calorías y julios"}>
<DefinitionTable
caption={"Conversiones de calorías y julios"}
head={<>
<DefinitionTableHeadCell>{"Unidad"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Equivale a"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 caloría pequeña (cal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4,184 julios"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 kilocaloría (kcal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4184 julios ≈ 4,18 kJ"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"El julio debe su nombre a James Prescott Joule, cuyos experimentos demostraron en el siglo XIX la equivalencia entre calor y trabajo mecánico. Como unidad del SI, se prefiere en ciencia e ingeniería (salvo el kWh de las facturas de la luz)."}</p>
</ArticleSection>

<ArticleSection title={"Por qué las etiquetas no dejan las calorías"}>
<p>{"En la UE hay que indicar kilojulios junto a las kilocalorías. Estados Unidos y otros países solo muestran calorías, porque el concepto está muy arraigado."}</p>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={CJ_FAQ} />

<ConverterLink
locale="es-ar"
href="/kwh-kcal"
title={"Conversor de kilovatios-hora a kilocalorías"}
description={"Convertí energía entre kilovatios-hora y kilocalorías."}
/>
</>
    ),
  },
  "bar-psi-pascal-pressure-units-explained": {
    title: "Bar, PSI y pascal: entender las unidades de presión",
    description: "Qué miden el pascal, el bar y el PSI, cómo se relacionan y por qué la meteorología, los manómetros y las fichas técnicas prefieren unidades distintas.",
    faq: BP_FAQ,
    howTo: {"name":"Cómo convertir PSI a bar","steps":[{"name":"Multiplicar por 0,0689","text":"Multiplicá la presión en PSI por 0,0689 aproximadamente para obtener bares."},{"name":"Pasar a pascales si hace falta","text":"Multiplicá la presión en PSI por 6895 aproximadamente."}]},
    content: (
<>
<p>{"La presión, una fuerza repartida sobre una superficie, se mide según el campo en pascales (SI), en bares (habituales en Europa, por ejemplo en neumáticos) o en PSI, libras por pulgada cuadrada (la norma en Estados Unidos). Las tres describen la misma magnitud a distinta escala."}</p>

<ArticleSection title={"El pascal, la unidad del SI"}>
<p>{"Un pascal (Pa) es un newton por metro cuadrado. Es una unidad pequeña: la presión atmosférica estándar son unos 101 325 Pa. Por eso la meteorología usa hectopascales (hPa) y la ingeniería a menudo megapascales (MPa)."}</p>
</ArticleSection>

<ArticleSection title={"Bar y PSI en el día a día"}>
<p>{"El bar son exactamente 100 000 Pa, cerca de la presión al nivel del mar (1 bar ≈ 0,987 atm), lo que lo hace cómodo para neumáticos y agua. El PSI, unidad imperial, sigue siendo la norma en Estados Unidos."}</p>
<DefinitionTable
caption={"Conversiones de unidades de presión"}
head={<>
<DefinitionTableHeadCell>{"Unidad"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Equivale a"}</DefinitionTableHeadCell>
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

<ArticleSection title={"Cómo leer la presión recomendada de los neumáticos"}>
<p>{"La presión correcta la fija el fabricante del auto y suele figurar en una etiqueta en el marco de la puerta del conductor o en el manual. La presión máxima del flanco del neumático es un límite, no el valor recomendado. Fuera de Estados Unidos, los manómetros suelen marcar bares."}</p>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={BP_FAQ} />

<ConverterLink
locale="es-ar"
href="/bar-psi"
title={"Conversor de bar a PSI"}
description={"Convertí presiones entre bar y PSI."}
/>
</>
    ),
  },
  "knots-mph-kmh-speed-units-explained": {
    title: "Nudos, mph y km/h: por qué cambian las unidades de velocidad en tierra, mar y aire",
    description: "Por qué barcos y aviones miden la velocidad en nudos, cómo se relacionan con las mph y los km/h y por qué algunos países conservan las millas por hora en carretera.",
    faq: KN_FAQ,
    howTo: {"name":"Cómo convertir nudos a mph","steps":[{"name":"Multiplicar por 1,15078","text":"Multiplicá la velocidad en nudos por 1,15078 aproximadamente."},{"name":"Pasar a km/h si hace falta","text":"Multiplicá la velocidad en nudos por 1,852 aproximadamente."}]},
    content: (
<>
<p>{"La velocidad se mide de forma distinta según el ámbito: mph o km/h en carretera y nudos en la navegación marítima y aérea. Un nudo es una milla náutica por hora, unas 1,15 mph o 1,852 km/h. Se mantiene sobre todo por su relación directa con las cartas de navegación."}</p>

<ArticleSection title={"Por qué existen los nudos"}>
<p>{"La milla náutica mide exactamente 1852 m, cerca de un minuto de latitud, lo que relaciona la distancia con la posición en la carta. Así, la velocidad en millas náuticas por hora (nudos) se traslada directamente a la carta. El nombre viene de un antiguo método en el que se largaba una cuerda con nudos durante un tiempo fijo."}</p>
</ArticleSection>

<ArticleSection title={"Por qué la aviación los mantiene"}>
<p>{"La aviación heredó la milla náutica y el nudo porque la navegación de larga distancia usa el mismo sistema de latitud y longitud. El control aéreo, los planes de vuelo y los indicadores de velocidad aerodinámica suelen usar nudos."}</p>
</ArticleSection>

<ArticleSection title={"En carretera: mph o km/h"}>
<p>{"La mayoría de los países expresan los límites en km/h y Estados Unidos en mph. El Reino Unido es una excepción parcial: es mayormente métrico, pero mantuvo las millas en carretera, sobre todo por el costo de cambiar las señales."}</p>
<DefinitionTable
caption={"Conversiones de unidades de velocidad"}
head={<>
<DefinitionTableHeadCell>{"Unidad"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Equivale a"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 nudo"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,15 mph ≈ 1,852 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 mph"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,609 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={KN_FAQ} />

<ConverterLink
locale="es-ar"
href="/kmh-mph"
title={"Conversor de km/h a mph"}
description={"Convertí velocidades entre km/h y mph."}
/>
</>
    ),
  },
  "history-of-the-metric-system": {
    title: "Breve historia del sistema métrico",
    description: "Cómo nació el sistema métrico en la Revolución francesa, cómo el metro pasó de una barra a una constante física y cómo se convirtió en el estándar mundial.",
    faq: MH_FAQ,
    content: (
<>
<p>{"El sistema métrico se creó en Francia en la década de 1790, durante la Revolución, para sustituir un mosaico de medidas regionales que complicaba el comercio y la ciencia. Su principio (potencias de diez y constantes reproducibles en lugar de decretos reales o costumbres) es la base del Sistema Internacional de Unidades (SI)."}</p>

<ArticleSection title={"Un sistema de medida revolucionario"}>
<p>{"Antes, solo Francia tenía cientos de unidades locales de longitud, peso y volumen, a menudo distintas de un pueblo a otro. La Academia de Ciencias recibió el encargo de diseñar un sistema unificado y racional basado en la naturaleza, y definió el metro como la diezmillonésima parte de la distancia del Polo Norte al ecuador por el meridiano de París."}</p>
</ArticleSection>

<ArticleSection title={"De una barra a una constante"}>
<p>{"Durante mucho tiempo el metro se definió con objetos: primero una barra de platino y luego una de platino e iridio guardada cerca de París. En 1960 se redefinió con la longitud de onda de una luz emitida por el kriptón 86. Desde 1983 es la distancia que recorre la luz en el vacío en 1/299 792 458 de segundo, una constante que ningún objeto dañado puede alterar."}</p>
</ArticleSection>

<ArticleSection title={"Adopción mundial"}>
<p>{"El sistema se difundió en los siglos XIX y XX, primero por Europa continental y después por casi todos los países para uso oficial. El SI, formalizado en 1960, domina hoy el mundo, con Estados Unidos como la excepción más notable en la vida diaria."}</p>
</ArticleSection>

<ArticleFAQ locale="es-ar" items={MH_FAQ} />

<ConverterLink
locale="es-ar"
href="/km-miles"
title={"Conversor de kilómetros a millas"}
description={"Convertí distancias entre kilómetros y millas."}
/>
</>
    ),
  },
  "why-imperial-units-make-sense": {
    title: "Pies, pulgadas y mitades: por qué las unidades imperiales tenían sentido",
    description: "De dónde vienen las unidades imperiales, por qué era práctico medir con pies, pulgares y granos de cebada, y por qué la pulgada todavía se divide en mitades, cuartos y octavos.",
    content: (
      <>
<p>{"Los pies, las pulgadas y las libras pueden parecer arbitrarios al lado del sistema métrico. No se diseñaron como un único sistema. Surgieron del trabajo diario, donde la mejor medida era la que tenías a mano y podías dividir sin hacer cálculos."}</p>

<ArticleSection title={"Cómo surgió el sistema imperial"}>
<p>{"Las unidades son mucho más antiguas que el nombre. Proceden de medidas romanas, anglosajonas e inglesas medievales: la palabra «milla» viene del latín mille passus, mil pasos dobles, e «inch» (pulgada) de uncia, una doceava parte."}</p>
<p>{"Con el tiempo, un mismo nombre podía significar tamaños distintos según la ciudad o la mercancía. Los gobernantes fijaron patrones para que el comercio y los impuestos fueran más justos, y la ley británica de pesos y medidas de 1824 los reunió en el sistema imperial. Sobre todo puso orden en unidades que la gente ya usaba."}</p>
</ArticleSection>

<ArticleSection title={"¿Por qué medir con el cuerpo y con objetos?"}>
<p>{"Antes de que hubiera reglas baratas y precisas, una unidad útil tenía que ser fácil de encontrar y de imaginar:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Pulgada:"}</strong>{" aproximadamente el ancho de un pulgar. Una norma inglesa medieval también la definía como tres granos de cebada puestos en fila."}</li>
<li><strong>{"Pie:"}</strong>{" más o menos la longitud de un pie, práctico para medir a pasos una habitación o un terreno."}</li>
<li><strong>{"Yarda:"}</strong>{" tres pies, cerca de una zancada larga."}</li>
<li><strong>{"Furlong:"}</strong>{" el «largo de un surco», una distancia asociada a arar con bueyes."}</li>
<li><strong>{"Acre:"}</strong>{" aproximadamente lo que una yunta de bueyes podía arar en un día."}</li>
</ul>
<p>{"Los cuerpos son distintos, así que estas medidas por sí solas no eran lo bastante precisas para comerciar. Por eso llegaron los patrones oficiales. La referencia familiar sigue siendo útil: casi todo el mundo puede calcular a ojo una longitud en pies o en anchos de pulgar sin herramientas. Hoy la pulgada se define como exactamente 25,4 mm."}</p>
</ArticleSection>

<ArticleSection title={"¿Por qué mitades, cuartos y octavos?"}>
<p>{"Partir por la mitad es una de las cosas más fáciles de hacer con precisión a ojo. Juzgar si dos partes son iguales es mucho más sencillo que marcar una décima o una quinta parte. También se puede comprobar físicamente: doblando en dos un cordel o una tira de papel, o repartiendo un producto entre los dos platillos de una balanza hasta que quede en equilibrio."}</p>
<p>{"Al repetir la división salen cuartos, octavos y dieciseisavos, y así siguen marcadas muchas reglas en pulgadas. Cada nueva marca queda en medio de un hueco, de modo que un artesano podía hacer divisiones finas a partir de una sola longitud conocida. El mismo doblar y partir aparece en el galón, que se divide en 4 cuartos u 8 pintas, y en las 16 onzas de una libra."}</p>
<p>{"No todos los pasos son potencias de dos. Un pie tiene 12 pulgadas, que se reparten exactamente en mitades, tercios, cuartos y sextos, algo útil de otra manera. Una yarda tiene 3 pies y una milla, 1760 yardas."}</p>
</ArticleSection>

<ArticleSection title={"La contrapartida"}>
<p>{"Lo que es fácil de dividir a mano no siempre es fácil de calcular. Sumar 3/8 y 5/16 de pulgada da más trabajo que sumar dos longitudes en milímetros, y para pasar de millas a pulgadas hay que recordar varios factores. El sistema métrico favorece el cálculo: cada paso es una potencia de diez. Las unidades antiguas favorecen estimar y repartir cosas en el mundo físico."}</p>
</ArticleSection>

<ConverterLink
locale="es-ar"
href="/cm-inches"
title={"Convertir centímetros a pulgadas"}
description={"Convertí una longitud entre centímetros y pulgadas."}
/>
</>
    ),
  },
};
