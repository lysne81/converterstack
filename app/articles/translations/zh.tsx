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
    "question": "什么是 UTC？",
    "answer": "UTC（协调世界时）是取代 GMT 成为民用时间基准的全球标准。每个时区都以相对 UTC 的固定偏移量定义，如 UTC−5 或 UTC+9，实行夏令时的地区会变动一小时。"
  },
  {
    "question": "时区为什么沿国界而不是直线划分？",
    "answer": "纯地理划分会得到 24 条宽 15 度的直线带。实际上，政府出于经济和行政原因，会按国界和州界调整。"
  },
  {
    "question": "所有国家都实行夏令时吗？",
    "answer": "不是。欧洲和北美多数国家实行，非洲和亚洲多数国家不实行；切换日期也不同，亚利桑那州等地区则完全不实行。"
  },
  {
    "question": "为什么两座城市的时差一年中会变化？",
    "answer": "两地在不同日期拨钟时，时差会在几周内发生变化。纽约和伦敦通常相差 5 小时，春季有几周只差 4 小时。"
  },
  {
    "question": "时区边界是谁决定的？",
    "answer": "现行框架源自 1884 年华盛顿国际子午线会议，25 个国家选定格林尼治子午线为基准。此后各国自行调整时区边界和夏令时规则。"
  }
];

const CF_FAQ: ArticleFaqItem[] = [
  {
    "question": "摄氏度换算成华氏度的公式是什么？",
    "answer": "摄氏温度乘以 9/5（1.8）再加 32：°F = (°C × 9/5) + 32。反向换算则先减 32 再乘以 5/9：°C = (°F − 32) × 5/9。"
  },
  {
    "question": "水为什么在 32°F 而不是 0°F 结冰？",
    "answer": "华伦海特以盐水（0°F）和体温（最初约 96°F）为参照，水的 32°F 和 212°F 是由此推出的；摄尔修斯则为水选了整数 0 和 100。"
  },
  {
    "question": "摄氏度和华氏度有相等的温度吗？",
    "answer": "有。−40°C 和 −40°F 是同一温度，即两种温标的交点。"
  },
  {
    "question": "哪些国家仍使用华氏度？",
    "answer": "主要是美国，还有巴哈马、伯利兹、开曼群岛等少数地区。其他国家几乎都用摄氏度。"
  }
];

const MI_FAQ: ArticleFaqItem[] = [
  {
    "question": "哪些国家仍使用英制？",
    "answer": "主要是美国。利比里亚和缅甸也常被提及，但两国都在不同程度上采用了公制。英国则混用：道路用英里，多数场合用公制。"
  },
  {
    "question": "美国尝试过改用公制吗？",
    "answer": "尝试过。1975 年的法律宣布公制为首选并鼓励自愿转换，但没有期限和强制力，最终不了了之。科学、医药、军事和出口领域仍以公制为准。"
  },
  {
    "question": "公制的基本单位有哪些？",
    "answer": "国际单位制规定了米、千克、秒、安培、开尔文、摩尔和坎德拉七个基本单位，其他单位由此导出。"
  },
  {
    "question": "英制不如公制精确吗？",
    "answer": "不是。两者都能达到所需精度。公制只是更方便，因为按十的幂递进，而英制有 1 英尺等于 12 英寸这样不规则的换算。"
  }
];

const BK_FAQ: ArticleFaqItem[] = [
  {
    "question": "一杯是多少克？",
    "answer": "取决于食材。一美制杯面粉约 120–125 克，糖约 200 克，水几乎正好 240 克。"
  },
  {
    "question": "一杯等于多少汤匙？",
    "answer": "一美制杯等于 16 汤匙，一汤匙等于 3 茶匙。"
  },
  {
    "question": "美制杯和公制杯一样吗？",
    "answer": "不一样。美制杯为 240 毫升，澳大利亚、新西兰和英国的公制杯为 250 毫升。日常烹饪差别很小，精细烘焙中则有影响。"
  },
  {
    "question": "专业烘焙师为什么称重而不用量杯？",
    "answer": "体积受装杯方式影响，同一食谱的结果可能因人而异；称重可以消除这种波动。"
  }
];

const MW_FAQ: ArticleFaqItem[] = [
  {
    "question": "质量和重量是一回事吗？",
    "answer": "不是。质量不随地点改变，重量是重力作用于质量的力，随地点而变。同样质量的物体在月球上更轻。"
  },
  {
    "question": "1 千克等于多少磅？",
    "answer": "约 2.20462 磅。"
  },
  {
    "question": "1 磅等于多少盎司？",
    "answer": "16 常衡盎司。贵金属使用的金衡盎司稍重，不适用这一比例。"
  },
  {
    "question": "为什么日常生活中千克和磅都被用来表示“重量”？",
    "answer": "因为地球重力几乎恒定，质量与重量成正比。严格来说，千克表示质量，磅力表示重量。"
  }
];

const LA_FAQ: ArticleFaqItem[] = [
  {
    "question": "1 英亩是多少平方米？",
    "answer": "约 4047 平方米，即 0.405 公顷。"
  },
  {
    "question": "公顷用在哪里？",
    "answer": "公顷（10000 平方米）是美国以外多数国家农场、森林、公园和城市规划的标准单位。"
  },
  {
    "question": "英亩从何而来？",
    "answer": "来自中世纪英格兰：一对耕牛一天能犁的面积，大约 1 弗隆乘 1 链，因此大小很特别。"
  },
  {
    "question": "一个美式橄榄球场有多少英亩？",
    "answer": "含端区约 1.32 英亩（0.53 公顷）。"
  }
];

const HP_FAQ: ArticleFaqItem[] = [
  {
    "question": "100 马力是多少千瓦？",
    "answer": "100 机械马力约为 74.6 千瓦（1 hp ≈ 0.746 kW）。"
  },
  {
    "question": "欧洲汽车规格为什么用千瓦？",
    "answer": "欧盟在官方规格中使用公制。许多厂商同时标注千瓦和马力，因为马力更为人熟悉。"
  },
  {
    "question": "马力是能量单位还是功率单位？",
    "answer": "功率单位。它和瓦一样衡量做功的快慢，瓦特定义它是为了把蒸汽机与马作比较。"
  },
  {
    "question": "所有“马力”都相同吗？",
    "answer": "不同。机械马力、公制马力和电工马力略有差别，公制马力比机械马力小约 1.4%。"
  }
];

const CJ_FAQ: ArticleFaqItem[] = [
  {
    "question": "食品的“大卡”和物理卡路里一样吗？",
    "answer": "不一样。食品大卡（kcal）等于 1000 物理小卡，200“大卡”就是 200000 小卡。"
  },
  {
    "question": "1 卡路里等于多少焦耳？",
    "answer": "1 小卡约 4.184 焦耳，1 千卡约 4184 焦耳（4.18 千焦）。"
  },
  {
    "question": "食品标签为什么用千卡？",
    "answer": "源于传统：以卡路里标示始于 19 世纪末，早于焦耳的普及。欧盟现在同时标注 kJ 和 kcal。"
  },
  {
    "question": "“焦耳”这个名称从何而来？",
    "answer": "来自 19 世纪英国物理学家詹姆斯·普雷斯科特·焦耳，他确立了热、功与机械能之间的关系。"
  }
];

const BP_FAQ: ArticleFaqItem[] = [
  {
    "question": "1 bar 是多少 PSI？",
    "answer": "约 14.5 PSI。"
  },
  {
    "question": "帕斯卡是什么？",
    "answer": "国际单位制的压力单位：1 平方米上作用 1 牛顿的力。它非常小，所以常用百帕、千帕或兆帕。"
  },
  {
    "question": "轮胎应该打多少气压？",
    "answer": "取决于车辆和轮胎。请按汽车制造商的推荐值，而不是胎侧标注的最大压力。"
  },
  {
    "question": "为什么有的国家用 bar，有的用 PSI？",
    "answer": "bar 接近大气压且契合公制；PSI 则由于历史原因仍是美国的标准。"
  }
];

const KN_FAQ: ArticleFaqItem[] = [
  {
    "question": "船和飞机为什么用节而不是 mph？",
    "answer": "1 节是每小时 1 海里，而 1 海里对应 1 分纬度，速度因此直接对应海图上的位置。"
  },
  {
    "question": "1 节是多少 mph？",
    "answer": "约 1.15 mph（1.852 km/h）。"
  },
  {
    "question": "英国为什么道路用 mph，其他方面用公制？",
    "answer": "20 世纪后期的公制化只完成了一部分，更换路牌费用高昂且会干扰交通。"
  },
  {
    "question": "海里和陆地英里有什么区别？",
    "answer": "海里（约 1.852 公里）比法定英里（约 1.609 公里）长。前者基于地球周长，后者源于罗马和英格兰的旧度量。"
  }
];

const MH_FAQ: ArticleFaqItem[] = [
  {
    "question": "公制是谁创立的？",
    "answer": "法国大革命时期的科学家受科学院委托创立，用合理的十进制取代各地单位。"
  },
  {
    "question": "现在米是怎样定义的？",
    "answer": "自 1983 年起，米是光在真空中于 1/299,792,458 秒内行进的距离，而不再是铂制米尺。"
  },
  {
    "question": "哪些国家不使用公制？",
    "answer": "美国是日常生活中未全面采用公制的最大经济体。其他多数国家官方使用公制，但仍保留少数旧单位，如英国酒吧的品脱。"
  },
  {
    "question": "十进制计量为什么是进步？",
    "answer": "旧单位因地区而异且换算不规则（1 英尺 12 英寸、1 码 3 英尺），十的幂让计算、科学和贸易更简便。"
  }
];

export const ZH_ARTICLES: TranslationsFor<"zh"> = {
  "how-time-zones-work-utc-dst": {
    title: "时区是如何运作的：UTC、夏令时，以及世界各地时间为何不同",
    description: "时区如何划定，UTC 为何成为全球基准，时区边界为何沿国界而非经线，以及夏令时如何让两地的时差在一年中发生变化。",
    faq: TZ_FAQ,
    content: (
<>
<p>{"时区是采用同一标准时间的区域，通常以相对协调世界时（UTC）的固定偏移量来定义。由于地球每 24 小时自转 360 度，即每小时经过 15 度经度，世界上大约有 24 个时区。经度不同，看到太阳的时刻就不同，因此需要不同的钟点，才能让“正午”接近太阳最高的时候。有些地区还会实行夏令时，按季节拨快一小时，因此两座城市之间的时差每年可能变化两次。"}</p>

<ArticleSection title={"什么是时区，为什么需要时区？"}>
<ArticleSubsection title={"地方太阳时"}>
<p>{"在历史的大部分时间里，时间是地方性的。城镇依照太阳校准钟表：太阳最高时，钟敲十二点。在出行缓慢、相邻城镇相差几分钟也无关紧要的农业社会里，这种平均太阳时已经够用。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"铁路带来的问题"}>
<p>{"铁路改变了一切。列车行驶距离很长，以每个车站当地正午为准的时刻表很快无法运行。19 世纪的美国铁路公司使用过几十种不同的“标准时间”，造成混乱，有时还引发撞车事故。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"格林尼治子午线与 UTC"}>
<p>{"解决办法是建立标准时区。1884 年在华盛顿召开的国际子午线会议上，25 个国家的代表同意将本初子午线（经度 0 度）定在英国格林尼治天文台。全球按每 15 度经度划分为 24 个时区，彼此相差一小时。这个基准称为格林尼治标准时间（GMT），如今由协调世界时（UTC）承担。每个时区都可以表示为一个偏移量，例如 UTC−5 或 UTC+9。"}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"时区为何按东西划分"}>
<p>{"时区由连接南北两极的经度决定，而不是纬度。"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"东西方向为何重要："}</strong>{" 地球自西向东自转，所以太阳看起来从东方升起。经度不同，面对太阳的时刻也不同：伦敦正午时，纽约是清晨，东京已是晚上。这也是为什么纽约飞伦敦这样的东西向航班会产生时差反应，而纽约飞波哥大这样几乎南北向的航班则不会。"}</li>
<li><strong>{"南北方向为何无关："}</strong>{" 纬度决定气候和昼长，不决定钟点。同一经线上的各地，从北极圈到热带，处于一天中的同一时刻。"}</li>
</ul>
</ArticleSection>

<ArticleSection title={"时区边界为何弯弯曲曲"}>
<p>{"理论上，时区是宽 15 度的笔直条带。在实际地图上，边界却沿着国界和州界走，因为政府优先考虑经济与政治的统一。中国在地理上横跨五个时区，官方却只使用北京时间；在美国，时区边界常常由州界决定。因此换算时间需要了解行政边界，而不仅是经度。"}</p>
</ArticleSection>

<ArticleSection title={"什么是夏令时，为什么会有夏令时？"}>
<ArticleSubsection title={"做法"}>
<p>{"在温暖的月份把时钟拨快一小时，秋天再拨回来。实行期间，当地相对 UTC 的偏移量比标准时间大一小时。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"起源"}>
<p>{"一个常见的说法是为了农民，但农民历来反对夏令时，因为牲畜按太阳而非时钟作息。它是在第一次世界大战期间普及的，首先由德国及其盟国实行，把早晨的一小时日光挪到傍晚以节约煤炭。后来的理由则包括促进商业、户外活动和交通安全。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"为何让换算变复杂"}>
<p>{"夏令时的实行并不统一："}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"欧洲和北美的大多数国家实行。"}</li>
<li>{"非洲和亚洲的大多数国家不实行。"}</li>
<li>{"切换日期因地区而异，美国和欧盟并不在同一周拨钟。"}</li>
<li>{"有些地区完全不实行（例如亚利桑那州）。"}</li>
</ul>
<p>{"因此两地时差在一年中可能变化。纽约和伦敦通常相差 5 小时，但春季有几周因美国先拨钟而只差 4 小时。"}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleFAQ locale="zh" items={TZ_FAQ} />

<ArticleCallout title={"查询时区或夏令时日期"}>
<p>{"在"}<Link href="/definitions/timezones/daylight-saving-time" className="underline">{"夏令时定义"}</Link>{"页面可查看各地区的确切日期（英文）。"}<Link href="/definitions/timezones" className="underline">{"完整时区列表"}</Link>{"列出了每个时区的 UTC 偏移量。"}</p>
</ArticleCallout>

<ConverterLink
locale="zh"
href="/timezone"
title={"时区换算器"}
description={"在两个时区之间换算时间，并自动计入夏令时。"}
/>
</>
    ),
  },
  "celsius-fahrenheit-formula-and-history": {
    title: "摄氏度与华氏度：换算公式与两种温标的历史",
    description: "摄氏度与华氏度的换算公式、两种温标的定义，以及为什么世界多数国家使用摄氏度而美国仍使用华氏度。",
    faq: CF_FAQ,
    howTo: {"name":"如何把摄氏度换算成华氏度","steps":[{"name":"乘以 9/5","text":"将摄氏温度乘以 9/5（1.8）。"},{"name":"加上 32","text":"在结果上加 32，即得华氏温度。"}]},
    content: (
<>
<p>{"摄氏和华氏都是线性温标，因此用固定公式即可换算：摄氏度乘以 9/5 再加 32 得华氏度，反向则先减 32 再乘以 5/9。两者之所以不同，是因为它们相隔约二十年、依据不同的参照点定义，而不是哪一个更根本。"}</p>

<ArticleSection title={"两种温标是如何定义的"}>
<ArticleSubsection title={"华氏温标：实验室混合物与人体"}>
<p>{"德国物理学家丹尼尔·加布里埃尔·华伦海特约在 1724 年提出他的温标。他把当时能稳定制得的最低温度之一、饱和盐水结冰点附近定为 0°F，把人体体温附近定为约 96°F。结果水的冰点是 32°F、沸点是 212°F，恰好相差 180 度，这就是这些看似随意的数字的由来。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"摄氏温标：以水为基准"}>
<p>{"瑞典天文学家安德斯·摄尔修斯于 1742 年提出直接以水为基准的温标：最初沸点为 0 度、冰点为 100 度，后来颠倒成今天的方向。用随处可得的物质得到整数基准，使它成为公制的温度单位，后来又成为开尔文温标的基础。"}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"换算公式"}>
<p>{"每个方向只需一个公式："}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"摄氏度换华氏度："}</strong>{" °F = (°C × 9/5) + 32"}</li>
<li><strong>{"华氏度换摄氏度："}</strong>{" °C = (°F − 32) × 5/9"}</li>
</ul>
<p>{"两种温标在 −40 处相交：−40°C 正好等于 −40°F。"}</p>
</ArticleSection>

<ArticleSection title={"美国为何保留华氏度"}>
<p>{"美国日常仍用华氏度，主要是惯性：公制普及时，它早已深入天气预报、恒温器和烹饪。许多美国人也认为它刻度更细，日常气温跨越的整数更多（大约 0 到 100）。"}</p>
</ArticleSection>

<ArticleFAQ locale="zh" items={CF_FAQ} />

<ConverterLink
locale="zh"
href="/celsius-fahrenheit"
title={"摄氏度与华氏度换算器"}
description={"在摄氏度和华氏度之间换算温度。"}
/>
</>
    ),
  },
  "metric-vs-imperial-why-the-us-is-different": {
    title: "公制与英制：美国为何仍使用英里、磅和华氏度",
    description: "为什么几乎全世界都用米、千克和摄氏度，美国为何保留英里、磅和华氏度，以及公制的基本单位有哪些。",
    faq: MI_FAQ,
    content: (
<>
<p>{"几乎所有国家都以公制（国际单位制，SI）为官方计量制度。最著名的例外是美国：尽管自 1975 年起公制在官方层面已是首选，日常生活中仍使用英里、磅和华氏度。"}</p>

<ArticleSection title={"英制从何而来"}>
<p>{"英寸、英尺、英里、磅和盎司由罗马、盎格鲁-撒克逊和中世纪的度量历经数百年演变而来，常与脚长之类的日常参照相联系。英国在 1824 年将它们正式化。美国继承的是殖民时期的更早版本，即使英国转向公制后仍大体保留。"}</p>
</ArticleSection>

<ArticleSection title={"美国为何没有改用公制"}>
<p>{"1975 年的《公制转换法》将公制定为贸易首选制度，并设立委员会协调自愿转换。与其他国家不同，它没有设定期限或强制要求；公众和产业界的抵触以及更换工具、路牌和标准的成本，使这项工作在 1980 年代停滞。"}</p>
<p>{"实际上，美国在科学、医药、军事和出口产业中早已广泛使用公制，商品包装也标注公制。英制主要留存于日常生活：路牌、食谱、天气和体重。"}</p>
</ArticleSection>

<ArticleSection title={"公制的原理"}>
<p>{"公制的优势在于单位按十的幂递进，换算只需移动小数点。国际单位制规定了七个基本单位："}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"米（m）：长度"}</li>
<li>{"千克（kg）：质量"}</li>
<li>{"秒（s）：时间"}</li>
<li>{"安培（A）：电流"}</li>
<li>{"开尔文（K）：温度"}</li>
<li>{"摩尔（mol）：物质的量"}</li>
<li>{"坎德拉（cd）：发光强度"}</li>
</ul>
<p>{"从平方米到千瓦时，其他公制单位都由它们导出。"}</p>
</ArticleSection>

<ArticleFAQ locale="zh" items={MI_FAQ} />

<ConverterLink
locale="zh"
href="/km-miles"
title={"公里与英里换算器"}
description={"在公里和英里之间换算距离。"}
/>
</>
    ),
  },
  "baking-conversions-cups-tablespoons-grams": {
    title: "烘焙计量：杯、汤匙与克",
    description: "杯、汤匙与克如何换算，同样一杯为何因食材不同而重量不同，以及为什么称重能让烘焙结果更稳定。",
    faq: BK_FAQ,
    howTo: {"name":"烘焙时如何把杯换算成克","steps":[{"name":"确认食材","text":"不同食材密度不同，每杯克数也不同（面粉、糖、黄油各不相同）。"},{"name":"使用该食材的换算系数","text":"用杯数乘以每杯克数，例如中筋面粉约 120 克。"},{"name":"需要精确时直接称重","text":"配比重要时请用电子秤，因为按体积量取误差太大。"}]},
    content: (
<>
<p>{"杯和汤匙量的是体积，克量的是重量，因此没有通用的换算，结果取决于食材的密度。一杯面粉和一杯糖体积相同，重量却不同。所以要求精确的食谱，尤其是烘焙食谱，越来越多地标注重量。"}</p>

<ArticleSection title={"厨房里的体积与重量"}>
<p>{"量杯和量匙（杯、汤匙、茶匙、液量盎司）衡量所占空间，秤衡量重量。水和牛奶的密度接近 1 克/毫升，两者几乎一致；面粉、糖和黄油则很大程度上取决于装填的松紧。"}</p>
</ArticleSection>

<ArticleSection title={"常用换算"}>
<p>{"值得记住的参考值："}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 美制杯 = 16 汤匙 = 48 茶匙"}</li>
<li>{"1 汤匙 = 3 茶匙"}</li>
<li>{"1 美制杯水 ≈ 240 克"}</li>
<li>{"1 美制杯面粉（用勺舀入、不压实） ≈ 120–125 克"}</li>
<li>{"1 美制杯砂糖 ≈ 200 克"}</li>
</ul>
<p>{"这些数值会因品牌、研磨粗细和装杯方式而变化，所以追求稳定结果的烘焙者更喜欢用秤。"}</p>
</ArticleSection>

<ArticleSection title={"美制杯与公制杯"}>
<p>{"美制杯为 240 毫升。澳大利亚、新西兰以及部分英国食谱中的“公制杯”为 250 毫升，相差约 4%。日常烹饪中影响不大，但做面包或精细烘焙时可能有差别。"}</p>
</ArticleSection>

<ArticleFAQ locale="zh" items={BK_FAQ} />

<ConverterLink
locale="zh"
href="/cup-tbsp"
title={"杯与汤匙换算器"}
description={"在杯和汤匙之间换算体积。"}
/>
</>
    ),
  },
  "mass-vs-weight-kg-lb-oz-explained": {
    title: "质量与重量：理解千克、磅和盎司",
    description: "质量与重量的物理区别，千克、磅和盎司之间的关系，以及为什么日常的秤和食谱可以放心地混用这两个概念。",
    faq: MW_FAQ,
    howTo: {"name":"如何把千克换算成磅","steps":[{"name":"乘以 2.20462","text":"将千克数乘以 2.20462 得到磅数。"},{"name":"需要时把余数换成盎司","text":"将磅的小数部分乘以 16 得到盎司。"}]},
    content: (
<>
<p>{"质量和重量常被混淆，其实含义不同。质量是物体所含物质的多少，不随地点改变。重量是重力作用在该质量上的力，同一物体在月球上比在地球上轻。"}</p>

<ArticleSection title={"为什么这一区别通常无关紧要"}>
<p>{"在地球表面重力几乎恒定，重量与质量成正比。因此称体重、食品或包裹时，可以不加区分地使用千克（质量单位）和磅（既表示质量也表示力）。"}</p>
</ArticleSection>

<ArticleSection title={"千克、磅和盎司"}>
<p>{"千克是国际单位制的质量单位，磅和盎司是对应的英制单位："}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 千克 ≈ 2.20462 磅"}</li>
<li>{"1 磅 = 16 盎司（常衡）"}</li>
<li>{"1 磅 ≈ 453.6 克"}</li>
</ul>
<p>{"日常物品使用的常衡盎司不同于贵金属的金衡盎司。金衡盎司更重（约 31.1 克，常衡约 28.3 克），金衡磅只有 12 金衡盎司。"}</p>
</ArticleSection>

<ArticleFAQ locale="zh" items={MW_FAQ} />

<ConverterLink
locale="zh"
href="/kg-lb"
title={"千克与磅换算器"}
description={"在千克和磅之间换算质量。"}
/>
</>
    ),
  },
  "acres-hectares-square-meters-land-area-guide": {
    title: "英亩、公顷与平方米：土地面积单位指南",
    description: "英亩的由来，它与公顷和平方米的比较，以及帮助想象常见面积的实际参照。",
    faq: LA_FAQ,
    howTo: {"name":"如何把英亩换算成公顷","steps":[{"name":"乘以 0.405","text":"将英亩数乘以约 0.405 得到公顷数。"},{"name":"需要时换算成平方米","text":"将英亩数乘以约 4047。"}]},
    content: (
<>
<p>{"土地面积在英制国家用英亩表示，在公制国家用公顷或平方米。1 英亩约等于 4047 平方米，即 0.405 公顷；这个不整齐的比例源于它最初的农耕计量方式。"}</p>

<ArticleSection title={"英亩的起源"}>
<p>{"英亩可追溯到中世纪的英格兰，指一对耕牛一天能犁完的土地。后来统一为长 1 弗隆（660 英尺）、宽 1 链（66 英尺）的长方形，即 43560 平方英尺。农耕起源决定了它的换算并不整齐。"}</p>
</ArticleSection>

<ArticleSection title={"公顷与平方米"}>
<p>{"公顷是公制的土地面积单位：边长 100 米的正方形，即 10000 平方米。在美国以外的大多数国家，它用于农场、森林、公园和城市规划；平方米则用于住宅等较小面积。"}</p>
</ArticleSection>

<ArticleSection title={"直观感受"}>
<ul className="list-disc space-y-1 ps-5">
<li>{"1 英亩 ≈ 4047 平方米 ≈ 0.405 公顷"}</li>
<li>{"1 公顷 = 10000 平方米 ≈ 2.47 英亩"}</li>
<li>{"含端区的美式橄榄球场约 1.32 英亩，即 0.53 公顷。"}</li>
<li>{"美国许多城市的一个典型街区约 2 到 5 英亩。"}</li>
</ul>
</ArticleSection>

<ArticleFAQ locale="zh" items={LA_FAQ} />

<ConverterLink
locale="zh"
href="/acre-hectare"
title={"英亩与公顷换算器"}
description={"在英亩和公顷之间换算面积。"}
/>
</>
    ),
  },
  "horsepower-vs-kilowatts-engine-power-explained": {
    title: "马力与千瓦：比较各国的发动机功率",
    description: "马力和千瓦如何衡量功率，欧洲规格表为何标千瓦，以及不同的马力定义为何给出略有差异的数值。",
    faq: HP_FAQ,
    howTo: {"name":"如何把马力换算成千瓦","steps":[{"name":"乘以 0.746","text":"将机械马力（hp）数乘以 0.746。"},{"name":"确认使用的定义","text":"区分机械马力、公制马力（PS）和电工马力，系数略有不同。"}]},
    content: (
<>
<p>{"马力和千瓦衡量的都是功率，即做功的快慢，而不是能量。1 机械马力（hp）约等于 0.746 千瓦。广告里标哪个单位，取决于该国法规基于哪种计量制度。"}</p>

<ArticleSection title={"马力的由来"}>
<p>{"苏格兰工程师詹姆斯·瓦特在 18 世纪创造了这个词，用马的做功来宣传蒸汽机的输出。蒸汽时代过去后它依然沿用，至今仍是美国等地描述汽车功率的常用方式。"}</p>
</ArticleSection>

<ArticleSection title={"欧洲为何用千瓦"}>
<p>{"欧盟的官方规格遵循公制，因此功率在法律上以千瓦标示。许多厂商同时标注马力（PS），因为消费者更熟悉。"}</p>
</ArticleSection>

<ArticleSection title={"马力并不都一样"}>
<p>{"常见的定义有几种："}</p>
<DefinitionTable
caption={"各种马力定义的比较"}
head={<>
<DefinitionTableHeadCell>{"定义"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"数值"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"使用场合"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"机械马力（hp）"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 745.7 瓦"}</DefinitionTableCell>
<DefinitionTableCell>{"美国和英国的车辆与发动机规格"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"公制马力（PS）"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 735.5 瓦"}</DefinitionTableCell>
<DefinitionTableCell>{"欧洲大陆许多地区和中国"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"电工马力"}</DefinitionTableCell>
<DefinitionTableCell>{"正好 746 瓦"}</DefinitionTableCell>
<DefinitionTableCell>{"电气工程"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"粗略比较时差别可以忽略，但这解释了为什么不同来源的数值会略有出入。"}</p>
</ArticleSection>

<ArticleFAQ locale="zh" items={HP_FAQ} />

<ConverterLink
locale="zh"
href="/hp-kw"
title={"马力与千瓦换算器"}
description={"在马力和千瓦之间换算功率。"}
/>
</>
    ),
  },
  "calories-vs-joules-energy-units-explained": {
    title: "卡路里与焦耳：食品和物理中的能量单位",
    description: "食品“大卡”与物理学卡路里的区别，它们与焦耳的关系，以及食品标签和科学领域为何使用不同单位。",
    faq: CJ_FAQ,
    howTo: {"name":"如何把千卡换算成千焦","steps":[{"name":"找到数值","text":"记下以千卡（kcal，日常说的“大卡”）为单位的能量值。"},{"name":"乘以 4.184","text":"将千卡数乘以 4.184 得到千焦（kJ）。"}]},
    content: (
<>
<p>{"卡路里和焦耳都是能量单位，但来自不同传统。焦耳是国际单位制单位，用于物理和工程；历史更久、以加热水来定义的卡路里，如今仍以千卡的形式主导食品标签。"}</p>

<ArticleSection title={"食品大卡与物理卡路里"}>
<p>{"这是最常见的混淆：食品标签上的“卡路里（Calorie）”实际上是千卡（kcal），等于 1000 个物理小卡。200“大卡”的零食就是 200000 小卡。这一习惯源自 19 世纪的营养学。"}</p>
</ArticleSection>

<ArticleSection title={"卡路里与焦耳的换算"}>
<DefinitionTable
caption={"卡路里与焦耳换算"}
head={<>
<DefinitionTableHeadCell>{"单位"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"数值"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 小卡（cal）"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4.184 焦耳"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 千卡（kcal）"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 4184 焦耳 ≈ 4.18 千焦"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"焦耳得名于詹姆斯·普雷斯科特·焦耳，他在 19 世纪的实验证明了热与机械功的等价。作为国际单位制单位，它在科学和工程中更受青睐（电费账单上的千瓦时除外）。"}</p>
</ArticleSection>

<ArticleSection title={"食品标签为何保留卡路里"}>
<p>{"欧盟要求同时标注千焦和千卡。美国等国家只标卡路里，因为这个概念在人们对饮食的理解中根深蒂固。"}</p>
</ArticleSection>

<ArticleFAQ locale="zh" items={CJ_FAQ} />

<ConverterLink
locale="zh"
href="/kwh-kcal"
title={"千瓦时与千卡换算器"}
description={"在千瓦时和千卡之间换算能量。"}
/>
</>
    ),
  },
  "bar-psi-pascal-pressure-units-explained": {
    title: "Bar、PSI 与帕斯卡：理解压力单位",
    description: "帕斯卡、bar 和 PSI 分别衡量什么、相互关系如何，以及天气预报、胎压计和工程规格为何偏好不同单位。",
    faq: BP_FAQ,
    howTo: {"name":"如何把 PSI 换算成 bar","steps":[{"name":"乘以 0.0689","text":"将 PSI 数值乘以约 0.0689 得到 bar。"},{"name":"需要时换算成帕斯卡","text":"将 PSI 数值乘以约 6895。"}]},
    content: (
<>
<p>{"压力是单位面积上的力，不同领域分别用帕斯卡（国际单位）、bar（欧洲常用于胎压等）或 PSI（磅力每平方英寸，美国的标准）。三者描述同一个量，只是尺度不同。"}</p>

<ArticleSection title={"国际单位帕斯卡"}>
<p>{"1 帕斯卡（Pa）是每平方米 1 牛顿。这个单位很小，标准大气压约为 101325 Pa，因此天气预报用百帕（hPa），工程上常用兆帕（MPa）。"}</p>
</ArticleSection>

<ArticleSection title={"日常生活中的 bar 和 PSI"}>
<p>{"1 bar 正好等于 100000 Pa，接近海平面气压（1 bar ≈ 0.987 atm），用于胎压和水压很方便。PSI 是英制单位，仍是美国的标准。"}</p>
<DefinitionTable
caption={"压力单位换算"}
head={<>
<DefinitionTableHeadCell>{"单位"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"数值"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 bar"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 14.5 PSI"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 atm"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1.013 bar ≈ 14.7 PSI"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 PSI"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 6895 Pa（6.895 kPa）"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleSection title={"如何看轮胎推荐气压"}>
<p>{"合适的胎压由汽车制造商规定，通常印在驾驶员车门内侧的标签或用户手册上。轮胎侧壁标注的最大压力是上限，不是推荐值。在美国以外，胎压计大多以 bar 或 kPa 显示。"}</p>
</ArticleSection>

<ArticleFAQ locale="zh" items={BP_FAQ} />

<ConverterLink
locale="zh"
href="/bar-psi"
title={"Bar 与 PSI 换算器"}
description={"在 bar 和 PSI 之间换算压力。"}
/>
</>
    ),
  },
  "knots-mph-kmh-speed-units-explained": {
    title: "节、mph 与 km/h：陆地、空中和海上的速度单位为何不同",
    description: "船只和飞机为何用“节”计速，它与 mph 和 km/h 的关系，以及一些国家的道路为何仍使用英里每小时。",
    faq: KN_FAQ,
    howTo: {"name":"如何把节换算成 mph","steps":[{"name":"乘以 1.15078","text":"将节数乘以约 1.15078。"},{"name":"需要时换算成 km/h","text":"将节数乘以约 1.852。"}]},
    content: (
<>
<p>{"不同领域的速度单位不同：道路用 mph 或 km/h，航海和航空用节。1 节等于每小时 1 海里，约 1.15 mph 或 1.852 km/h。节能沿用至今，主要因为它与导航海图直接对应。"}</p>

<ArticleSection title={"为什么会有“节”"}>
<p>{"海里的定义使 1 分纬度等于 1 海里，距离因此直接对应海图上的位置，以节表示的速度无需换算即可得出航行距离。这个名称来自古老的测速方法：放出一根打了结的绳子，在固定时间内数结。"}</p>
</ArticleSection>

<ArticleSection title={"航空为何沿用节"}>
<p>{"航空继承了海里和节，因为远程导航使用同一套经纬度系统。全球的空中交通管制、飞行计划和空速表普遍使用节。"}</p>
</ArticleSection>

<ArticleSection title={"道路上：mph 还是 km/h"}>
<p>{"多数国家以 km/h 标示限速，美国用 mph。英国是部分例外：大部分已采用公制，道路却仍用英里，主要是因为更换路牌成本高。"}</p>
<DefinitionTable
caption={"速度单位换算"}
head={<>
<DefinitionTableHeadCell>{"单位"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"数值"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 节"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1.15 mph ≈ 1.852 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 mph"}</DefinitionTableCell>
<DefinitionTableCell>{"≈ 1.609 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleFAQ locale="zh" items={KN_FAQ} />

<ConverterLink
locale="zh"
href="/kmh-mph"
title={"km/h 与 mph 换算器"}
description={"在 km/h 和 mph 之间换算速度。"}
/>
</>
    ),
  },
  "history-of-the-metric-system": {
    title: "公制简史",
    description: "公制如何诞生于法国大革命，米如何从一根金属棒改为由物理常数定义，以及公制如何成为全球标准。",
    faq: MH_FAQ,
    content: (
<>
<p>{"公制于 1790 年代法国大革命期间创立，用来取代让贸易和科学变得复杂的各地杂乱单位。它的原则是以十的幂和可复现的常数为基础，而非王令或习惯，这也成为国际单位制（SI）的基石。"}</p>

<ArticleSection title={"一场计量革命"}>
<p>{"此前仅法国就有数百种地方性的长度、重量和体积单位，各城镇往往不同。科学院受命设计一套以自然为依据的统一合理制度，将米定义为沿经过巴黎的子午线从北极到赤道距离的一千万分之一。"}</p>
</ArticleSection>

<ArticleSection title={"从金属棒到常数"}>
<p>{"很长一段时间里，米由实物定义：先是铂制米尺，后是保存在巴黎附近的铂铱合金棒。1960 年改用氪-86 发出光的波长定义。1983 年起，米定义为光在真空中于 1/299,792,458 秒内行进的距离，这一常数不会因实物损坏或漂移而改变。"}</p>
</ArticleSection>

<ArticleSection title={"全球普及"}>
<p>{"公制在 19 和 20 世纪先传遍欧洲大陆，后被几乎所有国家采纳为官方制度。1960 年确立的国际单位制如今主导全球，日常生活中最显著的例外是美国。"}</p>
</ArticleSection>

<ArticleFAQ locale="zh" items={MH_FAQ} />

<ConverterLink
locale="zh"
href="/km-miles"
title={"公里与英里换算器"}
description={"在公里和英里之间换算距离。"}
/>
</>
    ),
  },
};
