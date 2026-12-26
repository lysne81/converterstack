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
    "question": "O que é o UTC?",
    "answer": "O UTC (Tempo Universal Coordenado) é o padrão mundial que substituiu o GMT como base da hora civil. Cada fuso define-se como um desvio fixo, como UTC−5 ou UTC+9, ajustado numa hora onde há hora de verão."
  },
  {
    "question": "Por que os fusos seguem as fronteiras em vez de linhas retas?",
    "answer": "Um sistema puramente geográfico daria 24 faixas retas de 15 graus. Na prática, os governos ajustam os limites às fronteiras nacionais ou regionais por razões econômicas e administrativas."
  },
  {
    "question": "Todos os países usam a hora de verão?",
    "answer": "Não. A maior parte da Europa e da América do Norte usa; a maior parte de África e da Ásia não. As datas variam e algumas regiões, como o Arizona, não participam."
  },
  {
    "question": "Por que a diferença horária entre cidades muda durante o ano?",
    "answer": "Se os dois lugares mudam os relógios em datas diferentes, a diferença altera-se durante algumas semanas. Nova York e Londres têm normalmente 5 horas, mas só 4 em certas semanas da primavera."
  },
  {
    "question": "Quem decidiu onde ficam os fusos?",
    "answer": "O sistema atual vem da conferência de 1884 em Washington, onde 25 países escolheram Greenwich como referência. Depois, cada país foi alterando os limites dos fusos e as regras da hora de verão."
  }
];

const CF_FAQ: ArticleFaqItem[] = [
  {
    "question": "Qual é a fórmula para converter Celsius em Fahrenheit?",
    "answer": "Multiplique os Celsius por 9/5 (1,8) e some 32: °F = (°C × 9/5) + 32. No sentido inverso, subtraia 32 e multiplique por 5/9: °C = (°F − 32) × 5/9."
  },
  {
    "question": "Por que a água congela a 32 °F e não a 0 °F?",
    "answer": "Fahrenheit baseou a escala numa salmoura (0 °F) e na temperatura do corpo (inicialmente cerca de 96 °F). Os 32 °F e 212 °F da água foram uma consequência, enquanto Celsius usou a água diretamente para 0 e 100."
  },
  {
    "question": "Há uma temperatura igual em Celsius e Fahrenheit?",
    "answer": "Sim: −40 °C e −40 °F são a mesma temperatura, onde as duas escalas se cruzam."
  },
  {
    "question": "Que países ainda usam Fahrenheit?",
    "answer": "Principalmente os EUA e alguns territórios como as Bahamas, Belize e as Ilhas Caimão. Quase todos os outros usam Celsius."
  }
];

const MI_FAQ: ArticleFaqItem[] = [
  {
    "question": "Que países ainda usam o sistema imperial?",
    "answer": "Principalmente os EUA. Também se citam a Libéria e Mianmar, embora ambos tenham avançado para o métrico. O Reino Unido usa um sistema misto: milhas nas estradas e métrico em quase tudo o resto."
  },
  {
    "question": "Os EUA alguma vez tentaram adotar o sistema métrico?",
    "answer": "Sim. A lei de 1975 tornou-o preferido e incentivou a conversão voluntária sem prazos nem obrigação, e estagnou. Na ciência, medicina, defesa e exportação, o métrico é o padrão."
  },
  {
    "question": "Quais são as unidades base do sistema métrico?",
    "answer": "O SI define sete: metro, quilograma, segundo, ampere, kelvin, mole e candela. As restantes derivam destas."
  },
  {
    "question": "O sistema imperial é menos preciso?",
    "answer": "Não. Ambos podem exprimir uma grandeza com a precisão que se quiser. O métrico é apenas mais prático por usar potências de dez, enquanto o imperial tem relações irregulares, como 12 polegadas num pé."
  }
];

const BK_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quantas gramas tem uma xícara?",
    "answer": "Depende do ingrediente. Uma xícara americana de farinha pesa cerca de 120–125 g, de açúcar cerca de 200 g e de água quase exatamente 240 g."
  },
  {
    "question": "Quantas colheres de sopa há numa xícara?",
    "answer": "Há 16 colheres de sopa numa xícara americana, e uma colher de sopa são 3 colheres de chá."
  },
  {
    "question": "A xícara americana é igual à métrica?",
    "answer": "Não. A americana tem 240 ml e a métrica usada na Austrália, Nova Zelândia e Reino Unido tem 250 ml: pouco na cozinha corrente, relevante na pastelaria precisa."
  },
  {
    "question": "Por que os pasteleiros profissionais pesam em vez de usar xícaras?",
    "answer": "O volume varia com a forma de encher a xícara, e a mesma receita pode dar resultados diferentes. Pesar elimina essa variação."
  }
];

const MW_FAQ: ArticleFaqItem[] = [
  {
    "question": "Massa e peso são a mesma coisa?",
    "answer": "Não. A massa não depende do local; o peso é a força da gravidade sobre a massa e varia. Na Lua, a mesma massa pesa menos."
  },
  {
    "question": "Quantas libras há num quilograma?",
    "answer": "Cerca de 2,20462 libras."
  },
  {
    "question": "Quantas onças há numa libra?",
    "answer": "16 onças avoirdupois. A onça troy dos metais preciosos é um pouco mais pesada e não segue esta relação."
  },
  {
    "question": "Por que no dia a dia chamamos quilogramas e libras de peso?",
    "answer": "Porque a gravidade da Terra é quase constante e massa e peso são proporcionais, embora o quilograma meça massa e a libra-força meça peso."
  }
];

const LA_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quantos metros quadrados tem um acre?",
    "answer": "Cerca de 4047 m², ou 0,405 hectares."
  },
  {
    "question": "Para que se usa o hectare?",
    "answer": "O hectare (10 000 m²) é a unidade habitual para agricultura, florestas, parques e urbanismo na maioria dos países fora dos EUA."
  },
  {
    "question": "De onde vem o acre?",
    "answer": "Da Inglaterra medieval: a área que uma junta de bois lavrava num dia, cerca de um furlong por uma cadeia, daí o tamanho invulgar."
  },
  {
    "question": "Quantos acres tem um campo de futebol americano?",
    "answer": "Cerca de 1,32 acres (0,53 hectares), com as zonas finais."
  }
];

const HP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quantos quilowatts são 100 cavalos?",
    "answer": "100 cavalos mecânicos são cerca de 74,6 kW (1 hp ≈ 0,746 kW)."
  },
  {
    "question": "Por que as fichas europeias usam quilowatts?",
    "answer": "Na UE, as fichas oficiais usam unidades métricas. Muitos fabricantes indicam os kW e os cavalos."
  },
  {
    "question": "O cavalo-vapor mede energia ou potência?",
    "answer": "Potência: tal como o watt, indica a rapidez com que se realiza trabalho. Watt introduziu-o para comparar máquinas a vapor com cavalos."
  },
  {
    "question": "Todos os «cavalos-vapor» são iguais?",
    "answer": "Não. O mecânico, o métrico e o elétrico diferem um pouco; o métrico é cerca de 1,4 % menor do que o mecânico."
  }
];

const CJ_FAQ: ArticleFaqItem[] = [
  {
    "question": "A caloria alimentar é a caloria dos físicos?",
    "answer": "Não. A «caloria» alimentar (kcal) equivale a 1000 calorias físicas: um lanche de 200 «calorias» são 200 000."
  },
  {
    "question": "Quantos joules tem uma caloria?",
    "answer": "Uma caloria pequena são cerca de 4,184 J; uma quilocaloria, cerca de 4184 J, ou 4,18 kJ."
  },
  {
    "question": "Por que os rótulos usam quilocalorias?",
    "answer": "Por tradição: a rotulagem em calorias surgiu no fim do século XIX, antes de o joule se difundir. Na UE indicam-se hoje kJ e kcal."
  },
  {
    "question": "De onde vem o nome «joule»?",
    "answer": "De James Prescott Joule, físico inglês do século XIX que estabeleceu a relação entre calor, trabalho e energia mecânica."
  }
];

const BP_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quantos PSI há num bar?",
    "answer": "Cerca de 14,5 PSI."
  },
  {
    "question": "O que é um pascal, em termos simples?",
    "answer": "A unidade SI de pressão: um newton de força sobre um metro quadrado. É muito pequena, por isso usam-se hecto, quilo e megapascais."
  },
  {
    "question": "Que pressão devem ter os pneus?",
    "answer": "Depende do veículo e do pneu: siga a recomendação do fabricante do veículo e não o máximo da lateral."
  },
  {
    "question": "Por que uns países usam bar e outros PSI?",
    "answer": "O bar está próximo da pressão atmosférica e encaixa no sistema métrico. O PSI mantém-se nos EUA por razões históricas."
  }
];

const KN_FAQ: ArticleFaqItem[] = [
  {
    "question": "Por que navios e aviões usam nós em vez de mph?",
    "answer": "Um nó é uma milha náutica por hora e a milha náutica corresponde a um minuto de latitude, o que liga a velocidade à posição na carta."
  },
  {
    "question": "Quantas mph tem um nó?",
    "answer": "Cerca de 1,15 mph (1,852 km/h)."
  },
  {
    "question": "Por que o Reino Unido usa mph mas o resto é métrico?",
    "answer": "A conversão no fim do século XX foi parcial: mudar a sinalização seria caro e perturbador."
  },
  {
    "question": "Qual a diferença entre milha náutica e milha terrestre?",
    "answer": "A náutica (cerca de 1,852 km) é maior do que a terrestre (cerca de 1,609 km). A primeira baseia-se na circunferência da Terra; a segunda, em antigas medidas romanas e inglesas."
  }
];

const MH_FAQ: ArticleFaqItem[] = [
  {
    "question": "Quem criou o sistema métrico?",
    "answer": "Cientistas franceses durante a Revolução, por encargo da Academia das Ciências, para substituir as unidades locais por um sistema decimal racional."
  },
  {
    "question": "Como se define hoje o metro?",
    "answer": "Desde 1983, é a distância que a luz percorre no vácuo em 1/299 792 458 de segundo, em vez de uma barra de platina."
  },
  {
    "question": "Que países não usam o sistema métrico?",
    "answer": "Os Estados Unidos são a maior economia que não o adotou plenamente no cotidiano. Quase todos os outros o usam oficialmente, ainda que sobrevivam unidades antigas, como o pint nos pubs britânicos."
  },
  {
    "question": "Por que o sistema decimal foi um progresso?",
    "answer": "As unidades antigas variavam de região para região e tinham relações irregulares (12 polegadas por pé, 3 pés por jarda). As potências de dez simplificaram o cálculo, a ciência e o comércio."
  }
];

export const PT_BR_ARTICLES: TranslationsFor<"pt-br"> = {
  "how-time-zones-work-utc-dst": {
    title: "Como funcionam os fusos horários: UTC, hora de verão e por que a hora varia no mundo",
    description: "Como se definem os fusos horários, por que o UTC é a referência mundial, por que os limites seguem as fronteiras e não os meridianos, e como a hora de verão altera a diferença entre duas cidades ao longo do ano.",
    faq: TZ_FAQ,
    content: (
<>
<p>{"Um fuso horário é uma região com uma hora legal uniforme, normalmente definida como um desvio fixo em relação ao Tempo Universal Coordenado (UTC). Há cerca de 24 fusos porque a Terra roda 360 graus em 24 horas, ou seja, 15 graus de longitude por hora. Lugares com longitudes diferentes veem o Sol em momentos diferentes e precisam de relógios diferentes para que o «meio-dia» continue próximo de quando o Sol está mais alto. Em alguns lugares, a hora de verão acrescenta um ajuste sazonal de uma hora, pelo que a diferença entre duas cidades pode mudar duas vezes por ano."}</p>

<ArticleSection title={"O que é um fuso horário e para que serve?"}>
<ArticleSubsection title={"A hora solar local"}>
<p>{"Durante quase toda a história, a hora era local. As cidades acertavam os relógios pelo Sol: meio-dia quando estava mais alto. Esta hora solar média bastava a uma sociedade agrícola que viajava devagar e em que poucos minutos de diferença entre cidades não importavam."}</p>
</ArticleSubsection>
<ArticleSubsection title={"O problema dos ferrovias"}>
<p>{"Os trens mudaram tudo. Percorriam distâncias tão grandes que horários baseados no meio-dia local de cada estação se tornaram impraticáveis. No século XIX, as companhias norte-americanas usavam dezenas de horas «padrão» diferentes, o que causava confusão e por vezes colisões."}</p>
</ArticleSubsection>
<ArticleSubsection title={"O meridiano de Greenwich e o UTC"}>
<p>{"A solução foram os fusos padronizados. Em 1884, na Conferência Internacional do Meridiano em Washington, delegados de 25 países acordaram que o meridiano zero passaria pelo Observatório de Greenwich, em Inglaterra. O globo foi dividido em 24 fatias de 15 graus, com uma hora de diferença entre elas. Essa referência, o Tempo Médio de Greenwich (GMT), foi entretanto substituída pelo UTC. Cada fuso pode escrever-se como um desvio, como UTC−5 ou UTC+9."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"Por que os fusos vão de este para oeste"}>
<p>{"Os fusos são definidos pela longitude, linhas que vão de polo a polo, e não pela latitude."}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"Por que este e oeste importam:"}</strong>{" a Terra roda de oeste para este, por isso o Sol parece nascer a este. Longitudes diferentes viram-se para o Sol em momentos diferentes: quando é meio-dia em Londres, amanhece em Nova York e é noite em Tóquio. Por isso, voar para este ou oeste (Nova York–Londres) provoca jet lag, mas um voo quase direto de norte a sul (Nova York–Bogotá) não."}</li>
<li><strong>{"Por que norte e sul não importam:"}</strong>{" a latitude determina o clima e a duração do dia, não a hora do relógio. Todos os pontos de um meridiano, do Ártico aos trópicos, vivem o mesmo momento do dia."}</li>
</ul>
</ArticleSection>

<ArticleSection title={"Por que os limites são irregulares"}>
<p>{"Em teoria, os fusos são faixas retas de 15 graus. No mapa real, os limites seguem as fronteiras nacionais e regionais, porque os governos privilegiam a unidade econômica e política: a China abrange cinco fusos geográficos mas usa oficialmente apenas a hora de Pequim, e nos EUA o limite é muitas vezes definido pelas fronteiras entre estados. Por isso, para converter horas é preciso conhecer as fronteiras políticas e não só a longitude."}</p>
</ArticleSection>

<ArticleSection title={"O que é a hora de verão e por que existe"}>
<ArticleSubsection title={"A ideia"}>
<p>{"Nos meses quentes, o relógio avança uma hora, e volta atrás no outono. Enquanto a hora de verão está em vigor, o desvio em relação ao UTC é uma hora superior ao padrão."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Por que foi adotada"}>
<p>{"Diz-se muitas vezes que foi por causa dos agricultores, mas estes opuseram-se, pois o gado segue o Sol e não o relógio. Generalizou-se na Primeira Guerra Mundial, primeiro na Alemanha e nos seus aliados, para poupar carvão ao transferir uma hora de luz da manhã para a tarde. Mais tarde justificou-se com o comércio, o lazer e a segurança rodoviária."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Por que complica a conversão de horas"}>
<p>{"A hora de verão não se aplica de forma uniforme:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"A maior parte da Europa e da América do Norte aplica-a."}</li>
<li>{"A maior parte de África e da Ásia não."}</li>
<li>{"As datas variam: os EUA e a UE não mudam os relógios na mesma semana."}</li>
<li>{"Algumas regiões não mudam de todo (por exemplo, o Arizona)."}</li>
</ul>
<p>{"Por isso, a diferença entre dois lugares pode variar. Entre Nova York e Londres são normalmente 5 horas, mas 4 em algumas semanas da primavera, por que os EUA mudam primeiro."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={TZ_FAQ} />

<ArticleCallout title={"Encontrar um fuso ou as datas da hora de verão"}>
<p>{"Na "}<Link href="/definitions/timezones/daylight-saving-time" className="underline">{"definição de hora de verão"}</Link>{" encontra as datas exatas por região (em inglês). Na "}<Link href="/definitions/timezones" className="underline">{"lista completa de fusos"}</Link>{" está o desvio de cada um face ao UTC."}</p>
</ArticleCallout>

<ConverterLink
locale="pt-br"
href="/timezone"
title={"Conversor de fusos horários"}
description={"Converta uma hora entre dois fusos com ajuste automático da hora de verão."}
/>
</>
    ),
  },
  "celsius-fahrenheit-formula-and-history": {
    title: "Celsius e Fahrenheit: a fórmula de conversão e a história das duas escalas",
    description: "A fórmula para converter entre Celsius e Fahrenheit, como cada escala foi definida e por que os EUA continuam usando Fahrenheit enquanto quase todo o mundo usa Celsius.",
    faq: CF_FAQ,
    howTo: {"name":"Como converter Celsius em Fahrenheit","steps":[{"name":"Multiplicar por 9/5","text":"Multiplique a temperatura em Celsius por 9/5 (1,8)."},{"name":"Somar 32","text":"Some 32 ao resultado para obter a temperatura em Fahrenheit."}]},
    content: (
<>
<p>{"Celsius e Fahrenheit são escalas lineares, por isso convertem-se com uma fórmula fixa: multiplique os Celsius por 9/5 e some 32, ou subtraia 32 e multiplique por 5/9 no sentido inverso. São diferentes porque foram definidas com cerca de vinte anos de intervalo e com pontos de referência distintos, não porque uma seja mais fundamental."}</p>

<ArticleSection title={"Como se definiram as escalas"}>
<ArticleSubsection title={"Fahrenheit: uma mistura de laboratório e o corpo humano"}>
<p>{"O físico alemão Daniel Gabriel Fahrenheit propôs a sua escala por volta de 1724. Fixou 0 °F perto do ponto de congelação de uma salmoura saturada, uma das temperaturas mais baixas que conseguia produzir de forma fiável, e cerca de 96 °F como a temperatura do corpo humano. Assim, a água congela a 32 °F e ferve a 212 °F, exatamente 180 graus de intervalo."}</p>
</ArticleSubsection>
<ArticleSubsection title={"Celsius: baseada na água"}>
<p>{"O astrônomo sueco Anders Celsius propôs em 1742 uma escala baseada diretamente na água: primeiro 0 para a ebulição e 100 para a congelação, depois invertida. Os números redondos para uma substância universal tornaram-na a unidade do sistema métrico e, mais tarde, a base da escala Kelvin."}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"A fórmula de conversão"}>
<p>{"Basta uma fórmula em cada sentido:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"De Celsius para Fahrenheit:"}</strong>{" °F = (°C × 9/5) + 32"}</li>
<li><strong>{"De Fahrenheit para Celsius:"}</strong>{" °C = (°F − 32) × 5/9"}</li>
</ul>
<p>{"As escalas cruzam-se em −40: −40 °C são exatamente −40 °F."}</p>
</ArticleSection>

<ArticleSection title={"Por que os EUA mantêm o Fahrenheit"}>
<p>{"O Fahrenheit continua sendo o padrão diário nos EUA sobretudo por inércia: quando o sistema métrico se difundiu, já estava enraizado na meteorologia, nos termostatos e na cozinha. Muitos americanos apreciam também a maior resolução: as temperaturas habituais abrangem mais números inteiros (cerca de 0–100) do que em Celsius."}</p>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={CF_FAQ} />

<ConverterLink
locale="pt-br"
href="/celsius-fahrenheit"
title={"Conversor Celsius–Fahrenheit"}
description={"Converta temperaturas entre Celsius e Fahrenheit."}
/>
</>
    ),
  },
  "metric-vs-imperial-why-the-us-is-different": {
    title: "Métrico ou imperial: por que os EUA ainda usam milhas, libras e Fahrenheit",
    description: "Por que quase todo o mundo mede em metros, quilogramas e Celsius, por que os EUA mantêm milhas, libras e Fahrenheit e quais são as unidades base do sistema métrico.",
    faq: MI_FAQ,
    content: (
<>
<p>{"Quase todos os países adotaram oficialmente o sistema métrico (o Sistema Internacional de Unidades, SI). A exceção mais conhecida são os Estados Unidos, onde continuam usando-se milhas, libras e Fahrenheit, embora o sistema métrico seja oficialmente o preferido desde 1975."}</p>

<ArticleSection title={"De onde vem o sistema imperial"}>
<p>{"Polegadas, pés, milhas, libras e onças evoluíram ao longo de séculos a partir de medidas romanas, anglo-saxónicas e medievais, muitas vezes ligadas a referências do cotidiano, como o comprimento de um pé. A Grã-Bretanha fixou-as em 1824. Os EUA herdaram versões coloniais anteriores e mantiveram-nas em grande parte, mesmo depois de a Grã-Bretanha adotar o sistema métrico."}</p>
</ArticleSection>

<ArticleSection title={"Por que os EUA não mudaram"}>
<p>{"A Lei de Conversão Métrica de 1975 declarou o sistema métrico preferido no comércio e criou um conselho para a transição voluntária. Ao contrário de outros países, não fixou prazos nem obrigação, e a resistência do público e da indústria, somada ao custo de substituir ferramentas, sinais e normas, travou o processo nos anos 1980."}</p>
<p>{"Na prática, a ciência, a medicina, as forças armadas e as indústrias exportadoras dos EUA já usam amplamente unidades métricas, que aparecem nas embalagens. As imperiais persistem sobretudo no cotidiano: sinais de trânsito, receitas, meteorologia e peso corporal."}</p>
</ArticleSection>

<ArticleSection title={"Como funciona o sistema métrico"}>
<p>{"A sua vantagem é que as unidades se relacionam por potências de dez: converter é apenas deslocar a vírgula. O SI define sete unidades base:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"Metro (m): comprimento"}</li>
<li>{"Quilograma (kg): massa"}</li>
<li>{"Segundo (s): tempo"}</li>
<li>{"Ampere (A): corrente elétrica"}</li>
<li>{"Kelvin (K): temperatura"}</li>
<li>{"Mole (mol): quantidade de substância"}</li>
<li>{"Candela (cd): intensidade luminosa"}</li>
</ul>
<p>{"Todas as outras unidades métricas, do metro quadrado ao quilowatt-hora, derivam destas."}</p>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={MI_FAQ} />

<ConverterLink
locale="pt-br"
href="/km-miles"
title={"Conversor de quilômetros e milhas"}
description={"Converta distâncias entre quilômetros e milhas."}
/>
</>
    ),
  },
  "baking-conversions-cups-tablespoons-grams": {
    title: "Medidas em pastelaria: xícaras, colheres e gramas",
    description: "Como converter entre xícaras, colheres de sopa e gramas, por que a mesma xícara pesa de forma diferente e por que pesar dá resultados mais consistentes.",
    faq: BK_FAQ,
    howTo: {"name":"Como converter xícaras em gramas na pastelaria","steps":[{"name":"Identificar o ingrediente","text":"Veja o que está medindo: o peso de uma xícara depende da densidade (farinha, açúcar e manteiga são diferentes)."},{"name":"Usar o fator do ingrediente","text":"Multiplique o número de xícaras pelo peso por xícara desse ingrediente, por exemplo cerca de 120 g para farinha de trigo."},{"name":"Pesar para ter precisão","text":"Use uma balança quando as proporções importam: o volume é muito inconsistente."}]},
    content: (
<>
<p>{"Xícaras e colheres medem volume, enquanto as gramas medem peso, por isso não há uma conversão única: depende da densidade do ingrediente. Uma xícara de farinha e uma de açúcar ocupam o mesmo, mas não pesam o mesmo. É por isso que as receitas precisas, sobretudo de pastelaria, indicam cada vez mais o peso."}</p>

<ArticleSection title={"Volume e peso na cozinha"}>
<p>{"As medidas (xícaras, colheres de sopa e de chá, onças fluidas) medem o espaço ocupado; a balança mede o peso. Na água e no leite, os valores quase coincidem, pois a densidade é próxima de 1 g/ml. Na farinha, no açúcar ou na manteiga, depende muito de como se enche a medida."}</p>
</ArticleSection>

<ArticleSection title={"Conversões frequentes"}>
<p>{"Algumas referências úteis:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 xícara EUA = 16 colheres de sopa = 48 colheres de chá"}</li>
<li>{"1 colher de sopa = 3 colheres de chá"}</li>
<li>{"1 xícara de água ≈ 240 g"}</li>
<li>{"1 xícara de farinha (à colher, sem compactar) ≈ 120–125 g"}</li>
<li>{"1 xícara de açúcar ≈ 200 g"}</li>
</ul>
<p>{"Os valores variam com a marca, a moagem e o modo de encher; por isso, quem procura consistência prefere a balança."}</p>
</ArticleSection>

<ArticleSection title={"Xícara americana e xícara métrica"}>
<p>{"A xícara dos EUA tem 240 ml. A «xícara métrica» de receitas australianas, neozelandesas e por vezes britânicas tem 250 ml, mais 4 %. Na cozinha corrente quase não se nota, mas pode fazer diferença em pão e pastelaria delicada."}</p>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={BK_FAQ} />

<ConverterLink
locale="pt-br"
href="/cup-tbsp"
title={"Conversor de xícaras e colheres de sopa"}
description={"Converta volumes entre xícaras e colheres de sopa."}
/>
</>
    ),
  },
  "mass-vs-weight-kg-lb-oz-explained": {
    title: "Massa e peso: perceber quilogramas, libras e onças",
    description: "A diferença física entre massa e peso, a relação entre quilogramas, libras e onças e por que balanças e receitas os misturam sem problema.",
    faq: MW_FAQ,
    howTo: {"name":"Como converter quilogramas em libras","steps":[{"name":"Multiplicar por 2,20462","text":"Multiplique a massa em quilogramas por 2,20462 para obter libras."},{"name":"Converter o resto em onças se necessário","text":"Multiplique a parte decimal das libras por 16."}]},
    content: (
<>
<p>{"Massa e peso confundem-se muitas vezes, mas não são a mesma coisa. A massa é a quantidade de matéria de um corpo e não depende do local. O peso é a força com que a gravidade atua sobre essa massa, por isso um objeto pesa menos na Lua do que na Terra."}</p>

<ArticleSection title={"Por que a diferença raramente importa"}>
<p>{"À superfície da Terra, a gravidade é quase constante e o peso é proporcional à massa. Por isso, o quilograma (unidade de massa) e a libra (usada para massa e força) servem sem problemas para o peso corporal, alimentos e encomendas."}</p>
</ArticleSection>

<ArticleSection title={"Quilogramas, libras e onças"}>
<p>{"O quilograma é a unidade SI de massa; a libra e a onça são os equivalentes imperiais:"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 quilograma ≈ 2,20462 libras"}</li>
<li>{"1 libra = 16 onças (avoirdupois)"}</li>
<li>{"1 libra ≈ 453,6 gramas"}</li>
</ul>
<p>{"A onça avoirdupois dos bens comuns não é a onça troy dos metais preciosos. A troy é mais pesada (cerca de 31,1 g contra 28,3 g) e uma libra troy só tem 12."}</p>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={MW_FAQ} />

<ConverterLink
locale="pt-br"
href="/kg-lb"
title={"Conversor de quilogramas e libras"}
description={"Converta massa entre quilogramas e libras."}
/>
</>
    ),
  },
  "acres-hectares-square-meters-land-area-guide": {
    title: "Acres, hectares e metros quadrados: guia das unidades de área",
    description: "A origem do acre, a sua relação com o hectare e o metro quadrado e referências práticas para imaginar áreas.",
    faq: LA_FAQ,
    howTo: {"name":"Como converter acres em hectares","steps":[{"name":"Multiplicar por 0,405","text":"Multiplique a área em acres por cerca de 0,405 para obter hectares."},{"name":"Converter em metros quadrados se necessário","text":"Multiplique a área em acres por cerca de 4047."}]},
    content: (
<>
<p>{"As áreas de terreno medem-se em acres nos países com unidades imperiais e em hectares ou metros quadrados no sistema métrico. Um acre tem cerca de 4047 m², ou 0,405 hectares: uma relação pouco redonda, herdada da sua origem agrícola."}</p>

<ArticleSection title={"A origem do acre"}>
<p>{"O acre vem da Inglaterra medieval: a área que uma junta de bois conseguia lavrar num dia. Mais tarde foi fixado como um retângulo de um furlong (660 pés) por uma cadeia (66 pés), ou seja, 43 560 pés quadrados. Daí as conversões irregulares."}</p>
</ArticleSection>

<ArticleSection title={"O hectare e o metro quadrado"}>
<p>{"O hectare é a unidade métrica de área de terreno: um quadrado de 100 m de lado, 10 000 m². Usa-se para explorações agrícolas, florestas, parques e terrenos urbanos em quase todo o mundo fora dos EUA. Os metros quadrados servem para áreas menores, como habitações."}</p>
</ArticleSection>

<ArticleSection title={"Como imaginar estas unidades"}>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 acre ≈ 4047 m² ≈ 0,405 hectares"}</li>
<li>{"1 hectare = 10 000 m² ≈ 2,47 acres"}</li>
<li>{"Um campo de futebol americano com as zonas finais tem cerca de 1,32 acres, ou 0,53 hectares."}</li>
<li>{"Um quarteirão típico de muitas cidades dos EUA tem cerca de 2 a 5 acres."}</li>
</ul>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={LA_FAQ} />

<ConverterLink
locale="pt-br"
href="/acre-hectare"
title={"Conversor de acres e hectares"}
description={"Converta áreas entre acres e hectares."}
/>
</>
    ),
  },
  "horsepower-vs-kilowatts-engine-power-explained": {
    title: "Cavalos-vapor e quilowatts: comparar a potência dos motores entre países",
    description: "Como cavalos-vapor e quilowatts medem a potência, por que as fichas europeias indicam quilowatts e por que as várias definições de cavalo-vapor dão números ligeiramente diferentes.",
    faq: HP_FAQ,
    howTo: {"name":"Como converter cavalos-vapor em quilowatts","steps":[{"name":"Multiplicar por 0,746","text":"Multiplique a potência em cavalos mecânicos (hp) por 0,746."},{"name":"Confirmar a definição","text":"Verifique se são cavalos mecânicos, métricos (cv) ou elétricos: os fatores diferem ligeiramente."}]},
    content: (
<>
<p>{"Cavalos-vapor e quilowatts medem potência, isto é, a rapidez com que se realiza trabalho, e não energia. Um cavalo-vapor mecânico (hp) equivale a cerca de 0,746 kW. A unidade que aparece num anúncio depende do sistema de medida previsto na lei do país."}</p>

<ArticleSection title={"A origem do cavalo-vapor"}>
<p>{"O engenheiro escocês James Watt criou o termo no século XVIII para vender máquinas a vapor, comparando o seu rendimento com o trabalho de um cavalo. A unidade sobreviveu à era do vapor e continua sendo uma forma habitual de descrever a potência dos automóveis."}</p>
</ArticleSection>

<ArticleSection title={"Por que a Europa usa quilowatts"}>
<p>{"As fichas técnicas oficiais na União Europeia seguem o sistema métrico, pelo que a potência se indica legalmente em quilowatts. Muitos fabricantes acrescentam os cavalos (cv), mais familiares aos compradores."}</p>
</ArticleSection>

<ArticleSection title={"Nem todos os cavalos são iguais"}>
<p>{"Há várias definições correntes:"}</p>
<DefinitionTable
caption={"Comparação das definições de cavalo-vapor"}
head={<>
<DefinitionTableHeadCell>{"Definição"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Equivale a"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Onde se usa"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Mecânico (hp)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 745,7 watts"}</DefinitionTableCell>
<DefinitionTableCell>{"Fichas de automóveis e motores nos EUA e Reino Unido"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Métrico (cv, PS)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 735,5 watts"}</DefinitionTableCell>
<DefinitionTableCell>{"Grande parte da Europa continental"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"Elétrico"}</DefinitionTableCell>
<DefinitionTableCell>{"exatamente 746 watts"}</DefinitionTableCell>
<DefinitionTableCell>{"Eletrotecnia"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"Para uma comparação aproximada, a diferença é irrelevante, mas explica por que as fontes podem divergir umas décimas."}</p>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={HP_FAQ} />

<ConverterLink
locale="pt-br"
href="/hp-kw"
title={"Conversor de cavalos e quilowatts"}
description={"Converta potência entre cavalos-vapor e quilowatts."}
/>
</>
    ),
  },
  "calories-vs-joules-energy-units-explained": {
    title: "Calorias e joules: as unidades de energia na nutrição e na física",
    description: "A diferença entre a «caloria» alimentar e a caloria dos físicos, a relação com o joule e por que os rótulos e a ciência usam unidades diferentes.",
    faq: CJ_FAQ,
    howTo: {"name":"Como converter quilocalorias em quilojoules","steps":[{"name":"Ver o valor","text":"Tome a energia em quilocalorias (kcal), a que no dia a dia se chama «calorias»."},{"name":"Multiplicar por 4,184","text":"Multiplique o valor em kcal por 4,184 para obter quilojoules (kJ)."}]},
    content: (
<>
<p>{"A caloria e o joule medem energia, mas vêm de tradições diferentes. O joule é a unidade SI, usada na física e na engenharia. A caloria, mais antiga e definida pelo aquecimento da água, continua dominando nos rótulos sob a forma de quilocaloria."}</p>

<ArticleSection title={"Caloria alimentar e caloria física"}>
<p>{"É a confusão mais frequente: a «caloria» de um rótulo é na verdade uma quilocaloria, ou seja, 1000 calorias pequenas. Um lanche de 200 «calorias» contém 200 000 calorias pequenas. Este uso vem da ciência da nutrição do século XIX."}</p>
</ArticleSection>

<ArticleSection title={"Converter entre calorias e joules"}>
<DefinitionTable
caption={"Conversão entre calorias e joules"}
head={<>
<DefinitionTableHeadCell>{"Unidade"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Equivale a"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 caloria pequena (cal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4,184 joules"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 quilocaloria (kcal)"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4184 joules ≈ 4,18 kJ"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"O joule deve o nome a James Prescott Joule, cujas experiências no século XIX mostraram a equivalência entre calor e trabalho mecânico. Como unidade SI, é a preferida na ciência e na engenharia."}</p>
</ArticleSection>

<ArticleSection title={"Por que os rótulos mantêm as calorias"}>
<p>{"Na UE é obrigatório indicar os quilojoules a par das quilocalorias. Nos EUA e noutros países só se indicam calorias, tão enraizado está o conceito."}</p>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={CJ_FAQ} />

<ConverterLink
locale="pt-br"
href="/kwh-kcal"
title={"Conversor de quilowatts-hora e quilocalorias"}
description={"Converta energia entre quilowatts-hora e quilocalorias."}
/>
</>
    ),
  },
  "bar-psi-pascal-pressure-units-explained": {
    title: "Bar, PSI e pascal: perceber as unidades de pressão",
    description: "O que medem o pascal, o bar e o PSI, como se relacionam e por que a meteorologia, os manômetros de pneus e as fichas técnicas preferem unidades diferentes.",
    faq: BP_FAQ,
    howTo: {"name":"Como converter PSI em bar","steps":[{"name":"Multiplicar por 0,0689","text":"Multiplique a pressão em PSI por cerca de 0,0689 para obter bar."},{"name":"Converter em pascais se necessário","text":"Multiplique a pressão em PSI por cerca de 6895."}]},
    content: (
<>
<p>{"A pressão é uma força distribuída por uma área. Consoante o contexto, mede-se em pascais (SI), bares (comuns na Europa, por exemplo nos pneus) ou PSI, libras por polegada quadrada (habituais nos EUA). As três descrevem a mesma grandeza em escalas diferentes."}</p>

<ArticleSection title={"O pascal, unidade SI"}>
<p>{"O pascal (Pa) é um newton por metro quadrado. É uma unidade pequena: a pressão atmosférica normal ronda 101 325 Pa. Por isso, a meteorologia usa hectopascais (hPa) e a engenharia megapascais (MPa)."}</p>
</ArticleSection>

<ArticleSection title={"Bar e PSI no cotidiano"}>
<p>{"Um bar são exatamente 100 000 Pa, perto da pressão ao nível do mar (1 bar ≈ 0,987 atm), o que o torna prático para pneus e encanamentos. O PSI é a unidade imperial que continua sendo a norma nos EUA."}</p>
<DefinitionTable
caption={"Conversão de unidades de pressão"}
head={<>
<DefinitionTableHeadCell>{"Unidade"}</DefinitionTableHeadCell>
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

<ArticleSection title={"Ler a pressão recomendada dos pneus"}>
<p>{"A pressão correta é definida pelo fabricante do veículo, normalmente num adesivo junto à porta do motorista ou no manual. O máximo indicado na lateral do pneu é um limite e não uma recomendação. Fora dos EUA, os manômetros mostram geralmente bar ou quilopascais."}</p>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={BP_FAQ} />

<ConverterLink
locale="pt-br"
href="/bar-psi"
title={"Conversor de bar e PSI"}
description={"Converta pressão entre bar e PSI."}
/>
</>
    ),
  },
  "knots-mph-kmh-speed-units-explained": {
    title: "Nós, mph e km/h: por que as unidades de velocidade diferem em terra, ar e mar",
    description: "Por que navios e aviões medem a velocidade em nós, como se relacionam com mph e km/h e por que alguns países mantêm as milhas por hora nas estradas.",
    faq: KN_FAQ,
    howTo: {"name":"Como converter nós em mph","steps":[{"name":"Multiplicar por 1,15078","text":"Multiplique a velocidade em nós por cerca de 1,15078."},{"name":"Converter em km/h se necessário","text":"Multiplique a velocidade em nós por cerca de 1,852."}]},
    content: (
<>
<p>{"A velocidade mede-se de forma diferente consoante o meio: km/h ou mph nas estradas, nós na navegação marítima e aérea. Um nó é uma milha náutica por hora, cerca de 1,15 mph ou 1,852 km/h. Mantém-se sobretudo pela conexão direta às cartas de navegação."}</p>

<ArticleSection title={"Por que se usam os nós"}>
<p>{"A milha náutica foi definida para que um minuto de latitude valesse uma milha. A distância fica assim ligada à posição no mapa, e uma velocidade em nós traduz-se sem cálculos em distância percorrida. O nome vem da antiga barquinha: soltava-se uma corda com nós durante um tempo fixo e contavam-se."}</p>
</ArticleSection>

<ArticleSection title={"Por que a aviação os manteve"}>
<p>{"A aviação herdou a milha náutica e o nó porque a navegação de longa distância usa o mesmo sistema de latitude e longitude. O controle aéreo, os planos de voo e os anemômetros usam quase sempre nós."}</p>
</ArticleSection>

<ArticleSection title={"Na estrada: mph ou km/h"}>
<p>{"A maioria dos países define os limites em km/h e os EUA em mph. O Reino Unido é uma exceção parcial: sobretudo métrico, manteve as mph nas estradas, em grande parte pelo custo de substituir a sinalização."}</p>
<DefinitionTable
caption={"Conversão de unidades de velocidade"}
head={<>
<DefinitionTableHeadCell>{"Unidade"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"Equivale a"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 nó"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,15 mph ≈ 1,852 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 mph"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1,609 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={KN_FAQ} />

<ConverterLink
locale="pt-br"
href="/kmh-mph"
title={"Conversor de km/h e mph"}
description={"Converta velocidades entre km/h e mph."}
/>
</>
    ),
  },
  "history-of-the-metric-system": {
    title: "Breve história do sistema métrico",
    description: "Como o sistema métrico nasceu na Revolução Francesa, como o metro passou de uma barra de metal a uma constante física e como se tornou o padrão mundial.",
    faq: MH_FAQ,
    content: (
<>
<p>{"O sistema métrico foi criado em França nos anos 1790, durante a Revolução, para substituir uma manta de retalhos de medidas locais que dificultava o comércio e a ciência. O seu princípio, potências de dez e constantes reproduzíveis em vez de decretos reais e costumes, sustenta o atual Sistema Internacional de Unidades (SI)."}</p>

<ArticleSection title={"Um sistema revolucionário"}>
<p>{"Antes, só a França tinha centenas de unidades locais de comprimento, peso e volume, muitas vezes diferentes entre cidades vizinhas. A Academia das Ciências foi encarregada de criar um sistema único e racional baseado na natureza e definiu o metro como a décima milionésima parte da distância do polo norte ao equador ao longo do meridiano de Paris."}</p>
</ArticleSection>

<ArticleSection title={"Da barra à constante"}>
<p>{"Durante muito tempo, o metro foi definido por objetos: primeiro uma barra de platina, depois uma de platina-irídio salva perto de Paris. Em 1960 passou a definir-se por um comprimento de onda da luz do criptônio-86. Desde 1983 é a distância que a luz percorre no vácuo em 1/299 792 458 de segundo, uma constante que não depende de objetos que se degradam."}</p>
</ArticleSection>

<ArticleSection title={"Adoção mundial"}>
<p>{"Nos séculos XIX e XX, o sistema difundiu-se primeiro pela Europa continental e depois por quase todos os países. O SI, formalizado em 1960, domina hoje o mundo; a exceção quotidiana mais notória são os Estados Unidos. Portugal adotou o sistema métrico em 1852 e o Brasil em 1862."}</p>
</ArticleSection>

<ArticleFAQ locale="pt-br" items={MH_FAQ} />

<ConverterLink
locale="pt-br"
href="/km-miles"
title={"Conversor de quilômetros e milhas"}
description={"Converta distâncias entre quilômetros e milhas."}
/>
</>
    ),
  },
};
