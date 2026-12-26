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
    "question": "UTCとは何ですか？",
    "answer": "UTC（協定世界時）は、グリニッジ平均時（GMT）に代わって常用時の基準となった世界共通の時刻です。各タイムゾーンの標準時はUTC−5やUTC+9のようにUTCとの時差で定められ、サマータイムを実施する地域では一年の一部の期間、通常1時間進めます。"
  },
  {
    "question": "なぜ時間帯はまっすぐな線ではなく国境に沿うのですか？",
    "answer": "地理だけで決めれば15度幅の24本の帯になります。実際には、政府が経済や行政の都合で国や州の境界に合わせて調整しています。"
  },
  {
    "question": "すべての国がサマータイムを実施していますか？",
    "answer": "いいえ。ヨーロッパと北米の大部分は実施していますが、アフリカとアジアのほとんどの国は実施していません。開始日と終了日は国によって異なり、米国アリゾナ州の大部分のように実施しない地域もあります（ナバホ・ネーションは実施しています）。"
  },
  {
    "question": "なぜ2都市の時差が年の中で変わるのですか？",
    "answer": "2地点が異なる日に時計を切り替えると、数週間だけ時差が変わります。ニューヨークとロンドンは通常5時間差ですが、春の数週間は4時間差です。"
  },
  {
    "question": "タイムゾーンの境界は誰が決めたのですか？",
    "answer": "起源は1884年にワシントンで開かれた国際子午線会議です。25か国の代表が参加し、グリニッジを本初子午線とすることを勧告しました。現在のタイムゾーンを定めたわけではなく、各国がそれぞれ導入し、その後も境界やサマータイムの規則を変更しています。"
  }
];

const CF_FAQ: ArticleFaqItem[] = [
  {
    "question": "摂氏を華氏に変換する式は？",
    "answer": "摂氏に9/5（1.8）を掛けて32を足します：°F = (°C × 9/5) + 32。逆は32を引いて5/9を掛けます：°C = (°F − 32) × 5/9。"
  },
  {
    "question": "なぜ水は0°Fではなく32°Fで凍るのですか？",
    "answer": "ファーレンハイトは実験室の塩水混合物（0°F）と体温（当初は約96°F）を基準に目盛りを作ったため、水の凝固点と沸点は32°Fと212°Fになりました。一方セルシウスは水そのものを基準にし、当初は沸点を0、凝固点を100としましたが、後に逆にされました。"
  },
  {
    "question": "摂氏と華氏が同じになる温度はありますか？",
    "answer": "はい。−40°Cと−40°Fは同じ温度で、2つの目盛りが交わる点です。"
  },
  {
    "question": "今も華氏を使っている国は？",
    "answer": "主にアメリカで、バハマ、ベリーズ、ケイマン諸島などの一部地域でも使われています。ほかのほとんどの国は摂氏です。"
  }
];

const MI_FAQ: ArticleFaqItem[] = [
  {
    "question": "今もヤード・ポンド法を使う国は？",
    "answer": "主にアメリカです。リベリアやミャンマーもよく挙げられますが、両国もある程度メートル法を導入しています。イギリスは道路はマイル、多くはメートル法という併用です。"
  },
  {
    "question": "アメリカはメートル法に切り替えようとしたことがありますか？",
    "answer": "はい。1975年のメートル法転換法は期限のない自主的な移行を進めましたが、ほとんど停滞しました。1988年の改正で、メートル法は貿易と商業の優先的な単位系とされました。科学、医療、軍事、輸出向け製造ではすでに標準です。"
  },
  {
    "question": "メートル法の基本単位は？",
    "answer": "SIはメートル、キログラム、秒、アンペア、ケルビン、モル、カンデラの7つを定め、他の単位はこれらから導かれます。"
  },
  {
    "question": "ヤード・ポンド法はメートル法より不正確ですか？",
    "answer": "いいえ。どちらも必要な精度で表せます。メートル法は10の累乗で扱いやすいのに対し、ヤード・ポンド法は1フィート12インチのような不規則な比率があります。"
  }
];

const BK_FAQ: ArticleFaqItem[] = [
  {
    "question": "1カップは何グラムですか？",
    "answer": "材料によって異なります。カップは体積、グラムは質量の単位だからです。米国の1カップは、小麦粉（all-purpose flour）で約120〜125g、グラニュー糖で約200g、水で約237gです。"
  },
  {
    "question": "1カップは大さじ何杯ですか？",
    "answer": "USカップ1杯は大さじ16杯、大さじ1は小さじ3です。"
  },
  {
    "question": "USカップとメートルカップは同じですか？",
    "answer": "いいえ。米国の慣用カップは約237mL（米国の栄養成分表示では240mLに丸めます）ですが、オーストラリアやニュージーランド、英国の一部のレシピで使うメートルカップは250mLで、約6%多くなります。普段の料理ではほぼ問題になりませんが、分量を正確に量る必要があるパンやお菓子作りでは影響します。"
  },
  {
    "question": "プロがカップではなく重さを量るのはなぜ？",
    "answer": "体積は入れ方で変わり、同じレシピでも仕上がりが変わるからです。重さを量ればそのばらつきがなくなります。"
  }
];

const MW_FAQ: ArticleFaqItem[] = [
  {
    "question": "質量と重さは同じですか？",
    "answer": "いいえ。質量は場所によらず一定ですが、重さは質量にはたらく重力なので場所で変わります。月では質量は同じでも軽くなります。"
  },
  {
    "question": "1キログラムは何ポンドですか？",
    "answer": "約2.20462ポンドです。"
  },
  {
    "question": "1ポンドは何オンスですか？",
    "answer": "常衡で16オンスです。貴金属のトロイオンスは少し重く、この比率は当てはまりません。"
  },
  {
    "question": "日常でキログラムもポンドも「重さ」に使うのはなぜ？",
    "answer": "地表では重力がほぼ一定なので、重さは質量に比例します。キログラムとポンド（lb）はどちらも質量の単位で、日常ではこれを「重さ」と呼んでいます。力を表す重量ポンド（lbf）は、ニュートンと同じく別の単位です。"
  }
];

const LA_FAQ: ArticleFaqItem[] = [
  {
    "question": "1エーカーは何平方メートルですか？",
    "answer": "約4,047平方メートル、0.405ヘクタールです。"
  },
  {
    "question": "ヘクタールは何に使いますか？",
    "answer": "ヘクタール（10,000平方メートル）は、アメリカ以外の多くの国で農地、森林、公園、都市計画の標準単位です。"
  },
  {
    "question": "エーカーはどこから来ましたか？",
    "answer": "中世イングランドで、牛1組が1日に耕せる面積（約1ハロン×1チェーン）として始まりました。"
  },
  {
    "question": "アメリカンフットボール場は何エーカーですか？",
    "answer": "エンドゾーン込みで約1.32エーカー（0.53ヘクタール）です。"
  }
];

const HP_FAQ: ArticleFaqItem[] = [
  {
    "question": "100馬力は何キロワットですか？",
    "answer": "100英馬力（hp）は約74.6kWです（1hp≒0.746kW）。"
  },
  {
    "question": "欧州の車の仕様がkW表示なのはなぜ？",
    "answer": "EUは公式仕様にメートル法を使うためです。なじみがあるので多くのメーカーは馬力も併記します。"
  },
  {
    "question": "馬力はエネルギーと仕事率のどちらの単位ですか？",
    "answer": "仕事率です。ワットと同じく仕事をする速さを表し、ワットは蒸気機関を馬と比べるためにこれを定義しました。"
  },
  {
    "question": "「馬力」はすべて同じですか？",
    "answer": "いいえ。英馬力（hp）、仏馬力（PS）、電気馬力は少し異なり、仏馬力は英馬力より約1.4％小さいです。"
  }
];

const CJ_FAQ: ArticleFaqItem[] = [
  {
    "question": "食品のカロリーは物理のカロリーと同じですか？",
    "answer": "いいえ。食品のカロリー（kcal）は物理のカロリーの1,000倍で、200「カロリー」は200,000小カロリーです。"
  },
  {
    "question": "1カロリーは何ジュールですか？",
    "answer": "小カロリーは約4.184J、キロカロリーは約4,184J（4.18kJ）です。"
  },
  {
    "question": "食品表示がキロカロリーを使うのはなぜ？",
    "answer": "伝統です。カロリー表示はジュールが広まる前の19世紀後半に始まりました。EUでは現在kJとkcalを併記します。"
  },
  {
    "question": "「ジュール」の名前の由来は？",
    "answer": "熱、仕事、力学的エネルギーの関係を確立した19世紀イギリスの物理学者ジェームズ・プレスコット・ジュールです。"
  }
];

const BP_FAQ: ArticleFaqItem[] = [
  {
    "question": "1バールは何PSIですか？",
    "answer": "約14.5PSIです。"
  },
  {
    "question": "パスカルとは簡単に言うと？",
    "answer": "圧力のSI単位で、1平方メートルに1ニュートンの力がかかる圧力です。非常に小さいため、天気予報では一般にヘクトパスカル（hPa）、国によってはキロパスカル（kPa）、工学ではメガパスカル（MPa）がよく使われます。"
  },
  {
    "question": "タイヤの空気圧はいくつにすべきですか？",
    "answer": "車とタイヤによります。側面の最大圧力ではなく、車両メーカーの推奨値に従ってください。"
  },
  {
    "question": "なぜ国によってバールとPSIが違うのですか？",
    "answer": "バールは大気圧に近くメートル法に合います。PSIは歴史的な理由でアメリカの標準として残っています。"
  }
];

const KN_FAQ: ArticleFaqItem[] = [
  {
    "question": "船や飛行機がmphではなくノットを使うのはなぜ？",
    "answer": "1ノットは1時間に1海里進む速さで、1海里は緯度1分の長さにほぼ等しくなります。速度を海図上の位置と結び付けやすいため、海と空の航行で今も使われています。"
  },
  {
    "question": "1ノットは何mphですか？",
    "answer": "約1.15mph、正確には1.852km/hです。"
  },
  {
    "question": "イギリスが道路ではmphなのに他はメートル法なのはなぜ？",
    "answer": "20世紀後半のメートル法化が一部にとどまったためです。標識の交換は高額で交通に混乱を招きます。"
  },
  {
    "question": "海里と陸のマイルの違いは？",
    "answer": "海里（正確に1,852m）は、法定マイル（陸のマイル、約1.609km）より長い単位です。海里は地球の円周に基づき、法定マイルは古代ローマや英国の土地の測り方に由来します。"
  }
];

const MH_FAQ: ArticleFaqItem[] = [
  {
    "question": "メートル法を作ったのは誰ですか？",
    "answer": "フランス革命期の科学者たちが、科学アカデミーの委託で、地方の単位を置き換える合理的な10進制度として作りました。"
  },
  {
    "question": "現在のメートルの定義は？",
    "answer": "1983年以降、光が真空中を299,792,458分の1秒の間に進む距離で、白金の棒ではありません。"
  },
  {
    "question": "メートル法を使わない国は？",
    "answer": "日常で完全に採用していない最大の経済国はアメリカです。他のほとんどの国は公式に使っていますが、英国のパブのパイントのように古い単位も一部残ります。"
  },
  {
    "question": "10進法の制度はなぜ進歩だったのですか？",
    "answer": "以前の単位は地域ごとに違い、比率も不規則でした（1フィート12インチ、1ヤード3フィート）。10の累乗は計算、科学、商業を簡単にしました。"
  }
];

export const JA_ARTICLES: TranslationsFor<"ja"> = {
  "how-time-zones-work-utc-dst": {
    title: "タイムゾーンの仕組み：UTC、サマータイム、世界で時刻が異なる理由",
    description: "タイムゾーンの決め方、UTCが世界の基準になった理由、境界が経線ではなく国境に沿う理由、そしてサマータイムによって2地点の時差が年の中で変わる仕組みを解説します。",
    faq: TZ_FAQ,
    content: (
<>
<p>{"タイムゾーンとは同じ標準時を使う地域のことで、通常は協定世界時（UTC）からの固定した時差で定義されます。地球は24時間で360度、つまり1時間に経度15度ずつ自転するため、世界にはおよそ24の時間帯があります。経度が違えば太陽が見えるタイミングも違うので、「正午」が太陽の南中に近くなるよう、異なる時刻が必要になります。地域によってはサマータイムで季節的に1時間進めるため、2都市の時差が年に2回変わることがあります。"}</p>

<ArticleSection title={"タイムゾーンとは何か、なぜ必要なのか"}>
<ArticleSubsection title={"地方太陽時"}>
<p>{"歴史の大半で、時刻は地域ごとのものでした。町は太陽に合わせて時計を設定し、太陽が最も高くなる南中時に時計が正午を打ちました。この地方太陽時は、移動がゆっくりで、町ごとの数分の差が問題にならない農耕社会には適していました。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"鉄道の問題"}>
<p>{"鉄道がすべてを変えました。列車は長距離を移動するため、駅ごとの正午を基準にした時刻表は運用できなくなりました。19世紀のアメリカでは鉄道会社が何十種類もの「標準時」を使い、混乱や衝突事故の原因になることもありました。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"グリニッジ子午線とUTC"}>
<p>{"解決策は標準化されたタイムゾーンでした。1884年にワシントンで開かれた国際子午線会議には25か国の代表が参加し、英国のグリニッジを本初子午線（経度0°）とすることを勧告しました。理論上、地球は経度15度ずつ、1時間差の24の帯に分けられますが、実際の法定タイムゾーンは各国が個別に導入しました。現在の時差は、基準としてグリニッジ平均時（GMT）を引き継いだUTCから、UTC−5やUTC+9のように表します。"}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"なぜ時間帯は東西に分かれるのか"}>
<p>{"時間帯は、北極と南極を結ぶ経度で決まり、緯度では決まりません。"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"東西が重要な理由："}</strong>{" 地球は西から東へ自転するため、太陽は東から昇るように見えます。経度が違えば太陽に向くタイミングが違うので、ロンドンが正午のとき、ニューヨークは夜明けで、東京は夜です。ニューヨーク―ロンドンのような東西の飛行で時差ぼけが起き、ニューヨーク―ボゴタのようなほぼ南北の飛行では起きないのもこのためです。"}</li>
<li><strong>{"南北が関係ない理由："}</strong>{"緯度は気候や昼の長さに影響しますが、太陽時には影響しません。北極圏から熱帯まで、同じ経線上の場所は太陽時がほぼ同じですが、時計の時刻や明るさ、日の出の時刻が同じとは限りません。"}</li>
</ul>
</ArticleSection>

<ArticleSection title={"時間帯の境界がジグザグになる理由"}>
<p>{"理論上は、時間帯は15度幅のまっすぐな帯です。実際の地図では、境界は国や州の境目に沿っています。政府は経済的・政治的なまとまりを優先するためです。中国は地理的には5つの時間帯にまたがりますが、公式には北京時間の1つだけです。アメリカでは州境が境界を決めることがよくあります。そのため時刻を換算するには、経度だけでなく政治的な境界を知る必要があります。"}</p>
</ArticleSection>

<ArticleSection title={"サマータイムとは何か、なぜあるのか"}>
<ArticleSubsection title={"仕組み"}>
<p>{"暖かい季節に時計を1時間進め、秋に戻します。実施中は、UTCとの時差が標準時より1時間大きくなります。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"導入の理由"}>
<p>{"農家のためという説がよく知られていますが、家畜は時計ではなく太陽に従うため、農家はむしろ反対してきました。広まったのは第一次世界大戦中で、まずドイツと同盟国が、朝の明るい時間を1時間夕方に移して石炭を節約するために導入しました。その後は商業、屋外活動、交通安全などが理由とされました。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"換算が難しくなる理由"}>
<p>{"サマータイムの実施は一様ではありません。"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"ヨーロッパと北米の多くの国は実施しています。"}</li>
<li>{"アフリカとアジアの多くの国は実施していません。"}</li>
<li>{"切り替え日は地域で異なり、アメリカとEUは同じ週に時計を進めません。"}</li>
<li>{"国内でも実施しない地域があります（米国アリゾナ州の大部分など）。"}</li>
</ul>
<p>{"そのため2地点の時差は年の中で変わることがあります。ニューヨークとロンドンは通常5時間差ですが、春の数週間はアメリカが先に切り替えるため4時間差になります。"}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleFAQ locale="ja" items={TZ_FAQ} />

<ArticleCallout title={"タイムゾーンやサマータイムの日程を調べる"}>
<p><Link href="/definitions/timezones/daylight-saving-time" className="underline">{"サマータイムの定義"}</Link>{"では、主な地域の規則と通常の切り替え日を確認できます（英語）。"}<Link href="/definitions/timezones" className="underline">{"タイムゾーンの一覧"}</Link>{"には、それぞれのUTCとの時差が載っています（英語）。"}</p>
</ArticleCallout>

<ConverterLink
locale="ja"
href="/timezone"
title={"タイムゾーン変換ツール"}
description={"本日の時差（サマータイムを含む）を使って、2つのタイムゾーン間で時刻を換算します。"}
/>
</>
    ),
  },
  "celsius-fahrenheit-formula-and-history": {
    title: "摂氏と華氏：変換式と2つの温度目盛りの歴史",
    description: "摂氏と華氏の変換式、それぞれの目盛りの定義、そして世界の多くが摂氏を使うなかでアメリカが今も華氏を使う理由を解説します。",
    faq: CF_FAQ,
    howTo: {"name":"摂氏を華氏に変換する方法","steps":[{"name":"9/5を掛ける","text":"摂氏の温度に9/5（1.8）を掛けます。"},{"name":"32を足す","text":"その結果に32を足すと華氏の温度になります。"}]},
    content: (
<>
<p>{"摂氏と華氏はどちらも直線的な目盛りなので、決まった式で変換できます。摂氏に9/5を掛けて32を足すと華氏になり、逆は32を引いて5/9を掛けます。両者が異なるのは、約20年の間隔をおいて別々の基準点から定義されたためで、どちらかがより根本的だからではありません。"}</p>

<ArticleSection title={"それぞれの目盛りの定義"}>
<ArticleSubsection title={"華氏：実験室の混合物と人体"}>
<p>{"ドイツの物理学者ガブリエル・ファーレンハイトは1724年ごろに目盛りを提案しました。当時安定して作れる最も低い温度の一つだった飽和食塩水の凍る点の付近を0°F、体温付近を約96°Fとしました。その結果、水の凝固点は32°F、沸点は212°Fとなり、ちょうど180度離れることになりました。これが中途半端に見える数字の理由です。"}</p>
</ArticleSubsection>
<ArticleSubsection title={"摂氏：水を基準に"}>
<p>{"スウェーデンの天文学者アンデルス・セルシウスは1742年に、水を直接の基準とする目盛りを提案しました。当初は沸点が0度、凝固点が100度でしたが、のちに現在の向きに反転されました。どこでも手に入る物質できりのよい数字になるため、メートル法の温度単位となり、後にケルビン目盛りの基礎にもなりました。"}</p>
</ArticleSubsection>
</ArticleSection>

<ArticleSection title={"変換式"}>
<p>{"各方向の式は一つだけです。"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"摂氏から華氏："}</strong>{" °F = (°C × 9/5) + 32"}</li>
<li><strong>{"華氏から摂氏："}</strong>{" °C = (°F − 32) × 5/9"}</li>
</ul>
<p>{"2つの目盛りは−40で一致し、−40°Cはちょうど−40°Fです。"}</p>
</ArticleSection>

<ArticleSection title={"アメリカが華氏を使い続ける理由"}>
<p>{"アメリカの日常で華氏が使われ続けるのは、主に慣性のためです。メートル法が広まった頃には、天気予報、サーモスタット、料理に深く根付いていました。日常の気温がより多くの整数（およそ0〜100）に分かれ、摂氏より細かいと感じる人も多くいます。"}</p>
</ArticleSection>

<ArticleFAQ locale="ja" items={CF_FAQ} />

<ConverterLink
locale="ja"
href="/celsius-fahrenheit"
title={"摂氏・華氏変換ツール"}
description={"摂氏と華氏の温度を相互に変換します。"}
/>
</>
    ),
  },
  "metric-vs-imperial-why-the-us-is-different": {
    title: "メートル法とヤード・ポンド法：アメリカが今もマイル、ポンド、華氏を使う理由",
    description: "ほぼ全世界がメートル、キログラム、摂氏を使うのはなぜか、アメリカがマイル、ポンド、華氏を使い続ける理由、そしてメートル法の基本単位を解説します。",
    faq: MI_FAQ,
    content: (
<>
<p>{"ほぼすべての国がメートル法（国際単位系、SI）を公式に採用しています。最も有名な例外は米国で、1988年の法律でメートル法が貿易と商業の優先的な単位系とされたにもかかわらず、日常生活ではマイル、ポンド、華氏が使われ続けています。"}</p>

<ArticleSection title={"ヤード・ポンド法の起源"}>
<p>{"インチ、フィート、マイル、ポンド、オンスは、ローマ、アングロ・サクソン、中世の単位から何世紀もかけて発展し、足の長さのような身近な基準に結び付いていることが多くあります。イギリスは1824年にこれらを公式化しました。アメリカは植民地時代の以前の版を受け継ぎ、イギリスがメートル法に移行した後も大部分を維持しました。"}</p>
</ArticleSection>

<ArticleSection title={"アメリカが切り替えなかった理由"}>
<p>{"1975年のメートル法転換法は、自主的な移行を調整する委員会を設けましたが、期限も義務も定めませんでした。国民や産業界の反発と、工具・標識・規格の交換費用のため、取り組みは1980年代までに停滞しました。1988年の改正はメートル法を貿易と商業の優先的な単位系とし、例外を設けつつ連邦機関に使用を義務付けました。"}</p>
<p>{"実際には、科学、医療、軍事、輸出産業ではすでにメートル法が広く使われ、包装にも併記されています。ヤード・ポンド法が残るのは主に日常生活（道路標識、レシピ、天気、体重）です。"}</p>
</ArticleSection>

<ArticleSection title={"メートル法の仕組み"}>
<p>{"利点は単位が10の累乗で増減することで、小数点を移動するだけで換算できます。SIは7つの基本単位を定めています。"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"メートル（m）：長さ"}</li>
<li>{"キログラム（kg）：質量"}</li>
<li>{"秒（s）：時間"}</li>
<li>{"アンペア（A）：電流"}</li>
<li>{"ケルビン（K）：温度"}</li>
<li>{"モル（mol）：物質量"}</li>
<li>{"カンデラ（cd）：光度"}</li>
</ul>
<p>{"平方メートルからキロワット時まで、他の単位はすべてここから導かれます。"}</p>
</ArticleSection>

<ArticleFAQ locale="ja" items={MI_FAQ} />

<ConverterLink
locale="ja"
href="/km-miles"
title={"キロメートル・マイル変換ツール"}
description={"キロメートルとマイルの距離を相互に変換します。"}
/>
</>
    ),
  },
  "baking-conversions-cups-tablespoons-grams": {
    title: "お菓子作りの計量：カップ、大さじ、グラム",
    description: "カップ、大さじ、グラムの換算方法、同じ1カップでも材料で重さが違う理由、そして重さを量るほうが仕上がりが安定する理由を解説します。",
    faq: BK_FAQ,
    howTo: {"name":"お菓子作りでカップをグラムに換算する方法","steps":[{"name":"材料を確認する","text":"密度によって1カップのグラム数が違うため、何を量るかを確認します（小麦粉、砂糖、バターはそれぞれ異なります）。"},{"name":"材料ごとの係数を使う","text":"カップ数に1カップあたりのグラム数を掛けます（米国の一般的な小麦粉（all-purpose flour）なら約120g）。"},{"name":"正確さには重さを量る","text":"配合が重要な場合は、体積は誤差が大きいので、はかりを使います。"}]},
    content: (
<>
<p>{"カップや大さじは体積、グラムは質量（レシピでは「重さ」）の単位なので、共通の換算はなく、材料の密度によって答えが変わります。1カップの小麦粉と砂糖は体積が同じでも重さが違うため、特に製菓では、重さで指定する精密なレシピが増えています。"}</p>

<ArticleSection title={"料理における体積と重さ"}>
<p>{"計量カップや計量スプーンは材料が占める体積を量り、キッチンスケールは質量をグラムやオンスで量ります。水や牛乳はグラム数がミリリットル数とほぼ同じですが、小麦粉、砂糖、油には当てはまりません。"}</p>
</ArticleSection>

<ArticleSection title={"よく使う換算"}>
<p>{"覚えておくと便利な目安です。"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1USカップ＝大さじ16＝小さじ48"}</li>
<li>{"大さじ1＝小さじ3"}</li>
<li>{"米国の1カップの水 ≈ 237g"}</li>
<li>{"小麦粉1USカップ（すくって入れ、押し固めない）≒120〜125g"}</li>
<li>{"砂糖1USカップ≒200g"}</li>
</ul>
<p>{"これらは銘柄、粒の細かさ、入れ方で変わるため、仕上がりを安定させたい人は、はかりを好みます。"}</p>
</ArticleSection>

<ArticleSection title={"USカップとメートルカップ"}>
<p>{"米国の慣用カップは236.6mLです（米国の栄養成分表示では240mL）。オーストラリア、ニュージーランド、英国の一部のレシピの「メートルカップ」は250mLで、約6%大きくなります。普段の料理ではほぼ問題ありませんが、パンや焼き菓子のように配合比が重要なレシピでは影響することがあります。"}</p>
</ArticleSection>

<ArticleFAQ locale="ja" items={BK_FAQ} />

<ConverterLink
locale="ja"
href="/cup-tbsp"
title={"カップ・大さじ変換ツール"}
description={"カップと大さじの体積を相互に変換します。"}
/>
</>
    ),
  },
  "mass-vs-weight-kg-lb-oz-explained": {
    title: "質量と重さ：キログラム、ポンド、オンスを理解する",
    description: "質量と重さの物理的な違い、キログラム、ポンド、オンスの関係、そして日常のはかりやレシピで両者を区別せず使っても問題ない理由を解説します。",
    faq: MW_FAQ,
    howTo: {"name":"キログラムをポンドに変換する方法","steps":[{"name":"2.20462を掛ける","text":"キログラムの値に2.20462を掛けるとポンドになります。"},{"name":"必要なら残りをオンスにする","text":"ポンドの小数部分に16を掛けるとオンスになります。"}]},
    content: (
<>
<p>{"質量と重さは混同されがちですが、別のものです。質量は物体の物質の量で、場所によって変わりません。重さはその質量に重力がはたらく力で、同じ物でも月では地球より軽くなります。"}</p>

<ArticleSection title={"この区別がほとんど問題にならない理由"}>
<p>{"地表では重力加速度がほぼ一定なので、人が暮らすほぼどこでも重さは質量に比例します。キログラムとポンド（lb）はどちらも質量の単位なので、体重、食品、配送に使えます。重量ポンド（lbf）は力を表す別の単位です。"}</p>
</ArticleSection>

<ArticleSection title={"キログラム、ポンド、オンス"}>
<p>{"キログラムはSIの質量の単位です。ポンドとオンスはヤード・ポンド法の対応する単位です。"}</p>
<ul className="list-disc space-y-1 ps-5">
<li>{"1キログラム≒2.20462ポンド"}</li>
<li>{"1ポンド＝16オンス（常衡）"}</li>
<li>{"1ポンド≒453.6グラム"}</li>
</ul>
<p>{"日常の品物に使う常衡オンスは、貴金属のトロイオンスとは異なります。トロイオンスは重く（約31.1g、常衡は約28.3g）、トロイポンドは12トロイオンスです。"}</p>
</ArticleSection>

<ArticleFAQ locale="ja" items={MW_FAQ} />

<ConverterLink
locale="ja"
href="/kg-lb"
title={"キログラム・ポンド変換ツール"}
description={"キログラムとポンドの質量を相互に変換します。"}
/>
</>
    ),
  },
  "acres-hectares-square-meters-land-area-guide": {
    title: "エーカー、ヘクタール、平方メートル：面積単位ガイド",
    description: "エーカーの由来、ヘクタールや平方メートルとの比較、身近な面積をイメージする目安を紹介します。",
    faq: LA_FAQ,
    howTo: {"name":"エーカーをヘクタールに変換する方法","steps":[{"name":"0.405を掛ける","text":"エーカーの面積に約0.405を掛けるとヘクタールになります。"},{"name":"必要なら平方メートルにする","text":"エーカーの面積に約4,047を掛けます。"}]},
    content: (
<>
<p>{"土地の面積は、ヤード・ポンド法の国ではエーカー、メートル法ではヘクタールや平方メートルで表します。1エーカーは約4,047平方メートル、つまり0.405ヘクタールです。この中途半端な比率は、農業の計測に由来する名残です。"}</p>

<ArticleSection title={"エーカーの由来"}>
<p>{"エーカーは中世イングランドに遡り、牛1組が1日で耕せる面積を指しました。のちに1ハロン（660フィート）×1チェーン（66フィート）の長方形、43,560平方フィートに標準化されました。農業が起源のため、換算がきれいになりません。"}</p>
</ArticleSection>

<ArticleSection title={"ヘクタールと平方メートル"}>
<p>{"ヘクタールは土地のメートル法の単位で、一辺100mの正方形、10,000平方メートルです。アメリカ以外の多くの国で農地、森林、公園、都市計画に使われます。平方メートルは住宅などの小さな面積に使います。"}</p>
</ArticleSection>

<ArticleSection title={"大きさをイメージする"}>
<ul className="list-disc space-y-1 ps-5">
<li>{"1エーカー≒4,047平方メートル≒0.405ヘクタール"}</li>
<li>{"1ヘクタール＝10,000平方メートル≒2.47エーカー"}</li>
<li>{"エンドゾーンを含むアメリカンフットボール場は約1.32エーカー（0.53ヘクタール）。"}</li>
<li>{"アメリカの多くの都市の一般的な街区は約2〜5エーカーです。"}</li>
</ul>
</ArticleSection>

<ArticleFAQ locale="ja" items={LA_FAQ} />

<ConverterLink
locale="ja"
href="/acre-hectare"
title={"エーカー・ヘクタール変換ツール"}
description={"エーカーとヘクタールの面積を相互に変換します。"}
/>
</>
    ),
  },
  "horsepower-vs-kilowatts-engine-power-explained": {
    title: "馬力とキロワット：国ごとのエンジン出力の比べ方",
    description: "馬力とキロワットがどちらも仕事率を測ること、欧州の仕様書がキロワットを使う理由、そして馬力の定義によって数値が少し違う理由を解説します。",
    faq: HP_FAQ,
    howTo: {"name":"馬力をキロワットに変換する方法","steps":[{"name":"馬力の種類を確認する","text":"英馬力（hp）、仏馬力（PS）、電気馬力のどれかを確認します。"},{"name":"対応する係数を掛ける","text":"英馬力は約0.7457kW、仏馬力は約0.7355kW、電気馬力は正確に0.746kWを掛けます。"}]},
    content: (
<>
<p>{"馬力とキロワットは、どちらも仕事をする速さ（仕事率）の単位で、エネルギーの単位ではありません。1英馬力（hp）は約0.746kWです。広告でどちらが使われるかは、その国の規制がどの単位系に基づくかによります。"}</p>

<ArticleSection title={"馬力の由来"}>
<p>{"スコットランドの技術者ジェームズ・ワットは18世紀、蒸気機関の出力を馬の仕事と比べて宣伝するためにこの言葉を作りました。蒸気機関の後も残り、今もアメリカなどで自動車の出力の表示に使われています。"}</p>
</ArticleSection>

<ArticleSection title={"欧州がキロワットを使う理由"}>
<p>{"EUの公式仕様はメートル法に従うため、出力は法的にキロワットで表示されます。多くのメーカーは、顧客に分かりやすい馬力（PS）も併記します。"}</p>
</ArticleSection>

<ArticleSection title={"すべての馬力が同じではない"}>
<p>{"いくつかの定義があります。"}</p>
<DefinitionTable
caption={"馬力の定義の比較"}
head={<>
<DefinitionTableHeadCell>{"定義"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"値"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"使われる場面"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"英馬力（機械馬力、hp）"}</DefinitionTableCell>
<DefinitionTableCell>{"≒745.7ワット"}</DefinitionTableCell>
<DefinitionTableCell>{"アメリカ・イギリスの車両やエンジンの仕様"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"仏馬力（メートル馬力、PS）"}</DefinitionTableCell>
<DefinitionTableCell>{"≒735.5ワット"}</DefinitionTableCell>
<DefinitionTableCell>{"欧州大陸の多くや日本"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"電気馬力"}</DefinitionTableCell>
<DefinitionTableCell>{"ちょうど746ワット"}</DefinitionTableCell>
<DefinitionTableCell>{"電気工学"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"おおまかな比較では差は小さいですが、資料によって数値が少し違う理由になります。"}</p>
</ArticleSection>

<ArticleFAQ locale="ja" items={HP_FAQ} />

<ConverterLink
locale="ja"
href="/hp-kw"
title={"馬力・キロワット変換ツール"}
description={"馬力とキロワットの仕事率を相互に変換します。"}
/>
</>
    ),
  },
  "calories-vs-joules-energy-units-explained": {
    title: "カロリーとジュール：食品と物理のエネルギー単位",
    description: "食品の「カロリー」と物理のカロリーの違い、ジュールとの関係、食品表示と科学で単位が違う理由を解説します。",
    faq: CJ_FAQ,
    howTo: {"name":"キロカロリーをキロジュールに変換する方法","steps":[{"name":"値を確認する","text":"キロカロリー（kcal、日常では「カロリー」）の値を確認します。"},{"name":"4.184を掛ける","text":"kcalの値に4.184を掛けるとキロジュール（kJ）になります。"}]},
    content: (
<>
<p>{"カロリーとジュールはどちらもエネルギーの単位ですが、伝統が異なります。ジュールはSI単位で、物理学や工学で使われます。水を温めることで定義されたより古いカロリーは、今もキロカロリーとして食品表示で主流です。"}</p>

<ArticleSection title={"食品のカロリーと物理のカロリー"}>
<p>{"最もよくある混乱です。食品表示の「カロリー（Cal）」は実際にはキロカロリー（kcal）で、物理の小カロリーの1,000倍です。200「カロリー」のおやつは200,000小カロリーです。この慣習は19世紀の栄養学に由来します。"}</p>
</ArticleSection>

<ArticleSection title={"カロリーとジュールの換算"}>
<DefinitionTable
caption={"カロリーとジュールの換算"}
head={<>
<DefinitionTableHeadCell>{"単位"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"値"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1小カロリー（cal）"}</DefinitionTableCell>
<DefinitionTableCell>{"≒4.184ジュール"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1キロカロリー（kcal）"}</DefinitionTableCell>
<DefinitionTableCell>{"≒4,184ジュール≒4.18kJ"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
<p>{"ジュールはジェームズ・プレスコット・ジュールにちなみます。19世紀の実験で熱と力学的仕事の等価性を示しました。SI単位として科学や工学で好まれます（電気料金のkWhを除く）。"}</p>
</ArticleSection>

<ArticleSection title={"食品表示がカロリーをやめない理由"}>
<p>{"EUではキロカロリーとともにキロジュールの表示が義務です。アメリカなどは、食事の理解に深く根付いているためカロリーのみを表示します。"}</p>
</ArticleSection>

<ArticleFAQ locale="ja" items={CJ_FAQ} />

<ConverterLink
locale="ja"
href="/kwh-kcal"
title={"キロワット時・キロカロリー変換ツール"}
description={"キロワット時とキロカロリーのエネルギー量を相互に変換します。"}
/>
</>
    ),
  },
  "bar-psi-pascal-pressure-units-explained": {
    title: "バール、PSI、パスカル：圧力の単位を理解する",
    description: "パスカル、バール、PSIが何を測るのか、その関係、そして天気予報、タイヤ圧計、技術仕様で異なる単位が好まれる理由を解説します。",
    faq: BP_FAQ,
    howTo: {"name":"PSIをバールに変換する方法","steps":[{"name":"0.0689を掛ける","text":"PSIの値に約0.0689を掛けるとバールになります。"},{"name":"必要ならパスカルにする","text":"PSIの値に約6,895を掛けます。"}]},
    content: (
<>
<p>{"圧力は面積にかかる力で、分野によってパスカル（SI）、バール（欧州のタイヤ圧などで一般的）、PSI（平方インチあたりの重量ポンド、アメリカの標準）で表されます。3つとも同じ量を異なる尺度で表しています。"}</p>

<ArticleSection title={"SI単位のパスカル"}>
<p>{"1パスカル（Pa）は1平方メートルあたり1ニュートンです。とても小さい単位で、標準大気圧は約101,325Paです。そのため天気予報ではヘクトパスカル（hPa）、工学ではメガパスカル（MPa）がよく使われます。"}</p>
</ArticleSection>

<ArticleSection title={"日常のバールとPSI"}>
<p>{"バールはちょうど100,000Paで、海面の気圧に近く（1bar≒0.987atm）、タイヤ圧や水圧に便利です。PSIはアメリカの標準であるヤード・ポンド系の単位です。"}</p>
<DefinitionTable
caption={"圧力単位の換算"}
head={<>
<DefinitionTableHeadCell>{"単位"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"値"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 bar"}</DefinitionTableCell>
<DefinitionTableCell>{"≒14.5 PSI"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 atm"}</DefinitionTableCell>
<DefinitionTableCell>{"≒1.013 bar≒14.7 PSI"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 PSI"}</DefinitionTableCell>
<DefinitionTableCell>{"≒6,895 Pa（6.895 kPa）"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleSection title={"タイヤの指定空気圧の読み方"}>
<p>{"適正な空気圧は車両メーカーが決めており、通常は運転席ドアの内側のラベルや取扱説明書に記載されています。タイヤ側面の最大圧力は上限で、推奨値ではありません。アメリカ以外では、圧力計の多くはバールやkPaで表示されます。"}</p>
</ArticleSection>

<ArticleFAQ locale="ja" items={BP_FAQ} />

<ConverterLink
locale="ja"
href="/bar-psi"
title={"バール・PSI変換ツール"}
description={"バールとPSIの圧力を相互に変換します。"}
/>
</>
    ),
  },
  "knots-mph-kmh-speed-units-explained": {
    title: "ノット、mph、km/h：陸・空・海で速度の単位が違う理由",
    description: "船や飛行機がノットで速度を測る理由、mphやkm/hとの関係、そして一部の国が道路でマイル毎時を使い続ける理由を解説します。",
    faq: KN_FAQ,
    howTo: {"name":"ノットをmphに変換する方法","steps":[{"name":"1.15078を掛ける","text":"ノットの値に約1.15078を掛けます。"},{"name":"必要ならkm/hにする","text":"ノットの値に約1.852を掛けます。"}]},
    content: (
<>
<p>{"速度の単位は分野で異なります。道路ではmphやkm/h、海と空ではノットです。1ノットは1時間に1海里で、約1.15mph、1.852km/hです。海図との直接の対応があるため、今も使われています。"}</p>

<ArticleSection title={"ノットがある理由"}>
<p>{"海里は正確に1,852mで、緯度1分の長さにほぼ等しいため、距離を海図上の位置と結び付けられます。そのため1時間あたりの海里数（ノット）は、そのまま海図上の距離に置き換えられます。名称は、結び目を付けた綱を一定時間繰り出して船の速さを測った昔の方法に由来します。"}</p>
</ArticleSection>

<ArticleSection title={"航空でも使われる理由"}>
<p>{"航空も海里とノットを引き継ぎました。長距離の航法は同じ緯度経度の仕組みを使うためです。世界中で航空管制、飛行計画、対気速度計は一般にノットを使います。"}</p>
</ArticleSection>

<ArticleSection title={"道路ではmphかkm/h"}>
<p>{"多くの国は速度制限をkm/h、アメリカはmphで示します。イギリスは一部例外で、ほぼメートル法ながら道路はマイルのままです。主な理由は標識の交換費用です。"}</p>
<DefinitionTable
caption={"速度単位の換算"}
head={<>
<DefinitionTableHeadCell>{"単位"}</DefinitionTableHeadCell>
<DefinitionTableHeadCell>{"値"}</DefinitionTableHeadCell>
</>}
>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1ノット"}</DefinitionTableCell>
<DefinitionTableCell>{"≒1.15 mph≒1.852 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
<DefinitionTableRow>
<DefinitionTableCell isHeader>{"1 mph"}</DefinitionTableCell>
<DefinitionTableCell>{"≒1.609 km/h"}</DefinitionTableCell>
</DefinitionTableRow>
</DefinitionTable>
</ArticleSection>

<ArticleFAQ locale="ja" items={KN_FAQ} />

<ConverterLink
locale="ja"
href="/kmh-mph"
title={"km/h・mph変換ツール"}
description={"km/hとmphの速度を相互に変換します。"}
/>
</>
    ),
  },
  "history-of-the-metric-system": {
    title: "メートル法の簡単な歴史",
    description: "メートル法がフランス革命の中で生まれた経緯、メートルが金属の棒から物理定数へと定義し直された過程、そして世界標準になった歩みをたどります。",
    faq: MH_FAQ,
    content: (
<>
<p>{"メートル法は1790年代、フランス革命期に、商業や科学を複雑にしていた地方ごとの単位を置き換えるために作られました。王令や慣習ではなく、10の累乗と再現できる定数に基づくという原則が、国際単位系（SI）の土台となりました。"}</p>

<ArticleSection title={"革命的な計量制度"}>
<p>{"それ以前のフランスだけでも、長さ、重さ、体積の地方単位が何百もあり、町ごとに違うこともありました。科学アカデミーは、自然に基づく統一的で合理的な制度の設計を任されました。メートルは、パリを通る子午線に沿った北極から赤道までの距離の1000万分の1と定義されました。"}</p>
</ArticleSection>

<ArticleSection title={"棒から定数へ"}>
<p>{"長い間、メートルは物体で定義されていました。最初は白金の棒、後にパリ近郊に保管された白金イリジウムの棒です。1960年にはクリプトン86が出す光の波長で再定義されました。1983年以降は、光が真空中を299,792,458分の1秒の間に進む距離とされ、傷ついたり変化したりする物体に左右されません。"}</p>
</ArticleSection>

<ArticleSection title={"世界的な普及"}>
<p>{"この制度は19〜20世紀に、まず欧州大陸へ、次にほぼすべての国の公式制度へと広まりました。1960年に定められたSIは現在世界の主流で、日常生活での最も目立つ例外はアメリカです。"}</p>
</ArticleSection>

<ArticleFAQ locale="ja" items={MH_FAQ} />

<ConverterLink
locale="ja"
href="/km-miles"
title={"キロメートル・マイル変換ツール"}
description={"キロメートルとマイルの距離を相互に変換します。"}
/>
</>
    ),
  },
  "why-imperial-units-make-sense": {
    title: "フィート、インチ、半分：ヤード・ポンド法が理にかなっていた理由",
    description: "ヤード・ポンド法の単位の起源、足や親指、大麦の粒で測るのが実用的だった理由、そしてインチが今も2分の1、4分の1、8分の1に分けられる理由を解説します。",
    content: (
      <>
<p>{"メートル法と比べると、フィート、インチ、ポンドは恣意的に見えるかもしれません。これらは一つの体系として設計されたものではありません。日々の仕事の中から生まれたもので、手近にあり、計算せずに分けられる尺度こそが最良の尺度でした。"}</p>

<ArticleSection title={"帝国単位（インペリアル法）の成り立ち"}>
<p>{"単位そのものは、この名称よりずっと古いものです。ローマ、アングロ・サクソン、中世イングランドの尺度に由来します。「マイル」はラテン語の mille passus（1000複歩）、「インチ」は uncia（12分の1）が語源です。"}</p>
<p>{"時がたつにつれ、同じ名前でも町や商品によって大きさが異なることがありました。支配者は取引や課税をより公平にするために基準を定め、1824年のイギリスの度量衡法がそれらを帝国単位としてまとめました。主に、すでに使われていた単位を整理したものです。"}</p>
</ArticleSection>

<ArticleSection title={"なぜ体や身近な物で測ったのか"}>
<p>{"安くて正確な定規がなかった時代、便利な単位は、すぐに用意でき、大きさを思い浮かべやすいものでなければなりませんでした。"}</p>
<ul className="list-disc space-y-1 ps-5">
<li><strong>{"インチ："}</strong>{"親指の幅ほど。中世イングランドの規則では、大麦の粒3つを縦に並べた長さとも定義されました。"}</li>
<li><strong>{"フット："}</strong>{"足の長さほど。部屋や土地を歩いて測るのに便利です。"}</li>
<li><strong>{"ヤード："}</strong>{"3フィート。大股の一歩に近い長さです。"}</li>
<li><strong>{"ハロン："}</strong>{"「畝の長さ」。牛を使った耕作に結びついた距離です。"}</li>
<li><strong>{"エーカー："}</strong>{"牛の一組が1日に耕せるおおよその広さです。"}</li>
</ul>
<p>{"体の大きさは人それぞれなので、これだけでは取引に使えるほど正確ではありません。そのため公的な基準が定められました。それでも身近な目安は役立ちます。多くの人は道具がなくても、足や親指の幅で長さを見積もれます。現在、1インチは正確に25.4mmと定義されています。"}</p>
</ArticleSection>

<ArticleSection title={"なぜ2分の1、4分の1、8分の1なのか"}>
<p>{"半分に分けることは、目分量で正確に行いやすい作業の一つです。二つの部分が等しいかを見極めるのは、10分の1や5分の1の位置に印を付けるよりずっと簡単です。実際に確かめることもできます。ひもや紙テープを二つに折ったり、天秤の二つの皿が釣り合うまで品物を分けたりすればよいのです。"}</p>
<p>{"半分にする作業を繰り返すと4分の1、8分の1、16分の1ができ、多くのインチ定規には今もそのように目盛りが刻まれています。新しい目盛りは常に間隔の真ん中に来るので、職人は一つの既知の長さから細かい目盛りを作れました。同じ倍と半分の関係は、4クォートまたは8パイントに分かれるガロンや、16オンスで1ポンドになる重さにも見られます。"}</p>
<p>{"すべてが2の累乗というわけではありません。1フィートは12インチで、2等分、3等分、4等分、6等分がきれいにでき、これは別の意味で便利です。1ヤードは3フィート、1マイルは1760ヤードです。"}</p>
</ArticleSection>

<ArticleSection title={"引き換えになるもの"}>
<p>{"手で分けやすいものが、計算しやすいとは限りません。3/8インチと5/16インチを足すのは、ミリメートルの長さを二つ足すより手間がかかりますし、マイルをインチに換算するには複数の係数を覚える必要があります。メートル法は計算に向いていて、すべての段階が10の累乗です。古い単位は、現実の世界で見積もったり分けたりするのに向いています。"}</p>
</ArticleSection>

<ConverterLink
locale="ja"
href="/cm-inches"
title={"センチメートルをインチに換算"}
description={"長さをセンチメートルとインチの間で換算します。"}
/>
</>
    ),
  },
};
