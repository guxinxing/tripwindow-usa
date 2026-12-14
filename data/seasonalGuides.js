// Recommended Visit Dates, Seasonal Highlights, Special Events & Severe Weather Warnings
// Covers all 20 US Cities, key National Parks (with climate-region fallbacks for all 63 parks), and attraction-specific notes.

export const SEASONAL_UI_LABELS = {
  en: {
    sectionTitle: "Recommended Visit Dates & Weather Alerts",
    bestDates: "Best Dates to Visit",
    bySeason: "Seasonal Highlights & Experiences",
    specialEvents: "Special Events & Peak Dates",
    weatherHazards: "Severe Weather & Closure Warnings",
    attrNoteLabel: "Seasonal & Weather Note"
  },
  "zh-CN": {
    sectionTitle: "推荐访问日期与灾害天气警告",
    bestDates: "最佳访问日期",
    bySeason: "不同季节玩法与看点",
    specialEvents: "特殊活动与高光日期",
    weatherHazards: "灾害天气与封路警告",
    attrNoteLabel: "季节与天气提示"
  },
  es: {
    sectionTitle: "Fechas Recomendadas y Alertas Climáticas",
    bestDates: "Mejores Fechas",
    bySeason: "Experiencias por Temporada",
    specialEvents: "Eventos Especiales",
    weatherHazards: "Alertas de Clima y Cierres",
    attrNoteLabel: "Nota de Temporada y Clima"
  },
  ja: {
    sectionTitle: "おすすめ訪問時期・気象警戒ガイド",
    bestDates: "ベストシーズン",
    bySeason: "季節ごとの見どころ・楽しみ方",
    specialEvents: "特別イベント・注目日程",
    weatherHazards: "悪天候・閉鎖の注意点",
    attrNoteLabel: "季節・天候メモ"
  },
  pt: {
    sectionTitle: "Melhores Datas e Alertas Climáticos",
    bestDates: "Melhores Datas",
    bySeason: "Destaques por Estação",
    specialEvents: "Eventos Especiais",
    weatherHazards: "Alertas de Clima e Fechamentos",
    attrNoteLabel: "Nota Sazonal e Climática"
  },
  ko: {
    sectionTitle: "추천 방문 시기 및 기상 주의보",
    bestDates: "최적 방문 시기",
    bySeason: "계절별 즐길거리 및 볼거리",
    specialEvents: "특별 행사 및 주요 일정",
    weatherHazards: "기상 악화 및 폐쇄 주의",
    attrNoteLabel: "계절·기상 안내"
  },
  fr: {
    sectionTitle: "Meilleures Dates & Alertes Météo",
    bestDates: "Meilleures Périodes",
    bySeason: "Expériences par Saison",
    specialEvents: "Événements Spéciaux",
    weatherHazards: "Alerte Météo & Fermetures",
    attrNoteLabel: "Note Saisonnière & Météo"
  },
  de: {
    sectionTitle: "Beste Reisezeiten & Wetterwarnungen",
    bestDates: "Beste Reisezeit",
    bySeason: "Highlights nach Jahreszeit",
    specialEvents: "Besondere Events & Termine",
    weatherHazards: "Unwetter- & Sperrungswarnungen",
    attrNoteLabel: "Saison- & Wetterhinweis"
  },
  fil: {
    sectionTitle: "Pinakamainam na Petsa at Babala sa Panahon",
    bestDates: "Pinakamainam na Petsa",
    bySeason: "Mga Karanasan Bawat Panahon",
    specialEvents: "Mga Espesyal na Event",
    weatherHazards: "Babala sa Masamang Panahon",
    attrNoteLabel: "Paalala sa Panahon"
  },
  vi: {
    sectionTitle: "Thời điểm đẹp nhất & Cảnh báo Thời tiết",
    bestDates: "Thời điểm Lý tưởng",
    bySeason: "Trải nghiệm Theo Mùa",
    specialEvents: "Sự kiện Đặc biệt",
    weatherHazards: "Cảnh báo Thời tiết & Đóng cửa",
    attrNoteLabel: "Lưu ý Theo mùa & Thời tiết"
  }
};

// Destination-level 4-part seasonal guides (en + zh-CN; other languages fall back cleanly to en)
export const DEST_SEASONAL_GUIDES = {
  // ======================== 20 US CITIES ========================
  "new-york-city": {
    en: {
      bestDates: "Mid-April – mid-June & mid-September – early November (crisp 60–75°F skies, peak walking weather).",
      bySeason: "Spring: Central Park cherry blossoms & outdoor cafés. Summer: rooftop bars, Governors Island, free Bryant Park movies. Fall: golden Central Park foliage. Winter: Rockefeller Christmas Tree, holiday markets & Broadway deals.",
      specialEvents: "Macy's Thanksgiving Parade (late Nov), Rockefeller Tree Lighting (early Dec), New Year's Eve Times Square, NYC Marathon (1st Sun of Nov), US Open Tennis (late Aug–early Sep).",
      weatherHazards: "Jan–Feb: Nor'easter blizzards & icy winds can delay flights and close outdoor decks. Jul–Aug: humid 90–100°F heatwaves & brief tropical storm remnants (Aug–Oct)."
    },
    "zh-CN": {
      bestDates: "4月中旬–6月中旬、9月中旬–11月上旬（15–24°C，晴朗干爽，最适合暴走打卡）。",
      bySeason: "春季：中央公园樱花与街头露天餐座；夏季：屋顶酒吧、中央公园免费演出；秋季：中央公园红叶金秋；冬季：洛克菲勒圣诞树、圣诞集市与百老汇淡季特惠。",
      specialEvents: "梅西感恩节大游行（11月下旬）、洛克菲勒圣诞树点灯（12月初）、时代广场跨年落球、纽约马拉松（11月首个周日）、美网公开赛（8月底–9月初）。",
      weatherHazards: "1–2月强冷空气与暴风雪（Nor'easter）可能导致航班延误及室外露天观景台关闭；7–8月湿热高温；8–10月偶有热带风暴残余带来强降雨。"
    }
  },
  "washington-dc": {
    en: {
      bestDates: "Late March – mid-May (cherry blossoms) & late September – early November (mild autumn).",
      bySeason: "Spring: pink Yoshino cherry blossoms ringing the Tidal Basin. Summer: long daylight & evening monument walks. Fall: golden foliage along the Mall. Winter: quiet, crowd-free Smithsonian galleries.",
      specialEvents: "National Cherry Blossom Festival (late Mar – mid-Apr, peak bloom ~Mar 28–Apr 8), July 4th National Mall Fireworks, Smithsonian Folklife Festival (late Jun–early Jul).",
      weatherHazards: "Jun–Aug: intense Mid-Atlantic heat & high humidity (heat index 100°F+) plus sudden afternoon thunderstorms. Jan–Feb: occasional freezing rain or snowstorms that close federal buildings."
    },
    "zh-CN": {
      bestDates: "3月下旬–5月中旬（樱花季）及9月下旬–11月上旬（秋高气爽）。",
      bySeason: "春季：潮汐湖畔吉野樱盛开；夏季：白昼长，适合夜游林肯纪念堂与国家广场；秋季：红叶映衬大理石纪念碑；冬季：史密森尼各大博物馆几乎免排队。",
      specialEvents: "国家樱花节（3月下旬–4月中旬，盛花期多在3月底至4月初）、7月4日国庆烟花盛典、史密森尼民俗节（6月底–7月初）。",
      weatherHazards: "6–8月闷热潮湿（体感温度常破38°C）且午后易发雷暴；1–2月偶有冻雨与暴风雪，可能导致联邦博物馆及国会山临时闭馆。"
    }
  },
  boston: {
    en: {
      bestDates: "Mid-May – June & mid-September – late October (crisp New England autumn foliage).",
      bySeason: "Spring: Swan Boats launch & Public Garden tulips. Summer: whale watching on Stellwagen Bank & harbor ferries. Fall: peak crimson foliage in Beacon Hill & day trips north. Winter: cozy museums & historic pubs.",
      specialEvents: "Boston Marathon (Patriots' Day, 3rd Mon of Apr), July 4th Boston Pops Fireworks Spectacular, Head of the Charles Regatta (mid-Oct), Salem Haunted Happenings (Oct).",
      weatherHazards: "Dec–Mar: harsh Nor'easter snowstorms, icy cobblestones, and sub-freezing wind chill; Whale Watch & Swan Boats suspend operations Nov–Mar."
    },
    "zh-CN": {
      bestDates: "5月中旬–6月、9月中旬–10月下旬（新英格兰红叶巅峰期）。",
      bySeason: "春季：公共花园郁金香与天鹅船复航；夏季：出海观鲸与港口渡轮；秋季：灯塔山与查尔斯河畔绝美红叶；冬季：室内艺术馆与历史酒馆。",
      specialEvents: "波士顿马拉松（4月第三个周一爱国者日）、7月4日波士顿交响烟花音乐会、查尔斯河赛艇大会（10月中旬）。",
      weatherHazards: "12–3月东北暴风雪（Nor'easter）频发、路面结冰寒风刺骨；出海观鲸与天鹅船于11月–次年3月停航。"
    }
  },
  philadelphia: {
    en: {
      bestDates: "April – June & September – October (comfortable 60–78°F for walking Old City).",
      bySeason: "Spring: cherry blossoms in Fairmount Park & Philly Flower Show. Summer: riverfront beer gardens & murals. Fall: crisp Museum Mile walks & Halloween Nights. Winter: Christmas Village at LOVE Park.",
      specialEvents: "Philadelphia Flower Show (early Mar), Wawa Welcome America / July 4th Festival (late Jun–Jul 4), Mummers Parade (Jan 1), Made in America / autumn festivals.",
      weatherHazards: "Jul–Aug: sticky 90–95°F heatwaves & severe summer thunderstorms. Jan–Feb: snow and freezing rain can make Old City cobblestones slick."
    },
    "zh-CN": {
      bestDates: "4–6月、9–10月（16–25°C，最适合步行游览老城与博物馆大道）。",
      bySeason: "春季：费尔蒙特公园樱花与国际花展；夏季：滨河露天夜市；秋季：秋色宜人且东州教养所有万圣节夜场；冬季：LOVE 公园德国圣诞村。",
      specialEvents: "费城国际花展（3月初）、独立日庆典（6月底–7月4日）、新年化妆大游行（1月1日）。",
      weatherHazards: "7–8月湿热且易有强雷雨；1–2月偶有降雪冻雨，历史砖石路面较湿滑。"
    }
  },
  chicago: {
    en: {
      bestDates: "May – June & September – mid-October (warm lakefront breezes, full river cruise season).",
      bySeason: "Spring: tulips along Michigan Ave & architecture cruises reopen mid-Apr. Summer: Lake Michigan beaches, free Navy Pier fireworks, outdoor concerts. Fall: golden parks & marathon energy. Winter: Christkindlmarket & museum warmth.",
      specialEvents: "St. Patrick's Day Green River Dyeing (mid-Mar), Air & Water Show (mid-Aug), Lollapalooza (early Aug), Chicago Marathon (mid-Oct), Christkindlmarket (late Nov–Dec 24).",
      weatherHazards: "Dec–Mar: extreme Lake Michigan polar vortex wind chills (-10°F to 15°F) & lake-effect snowstorms; River Architecture Cruises close Dec – early Apr."
    },
    "zh-CN": {
      bestDates: "5–6月、9月–10月中旬（气候宜人、建筑游船全线通航）。",
      bySeason: "春季：密歇根大道郁金香盛开、4月中旬游船复航；夏季：密歇根湖沙滩与海军码头免费烟花；秋季：金秋公园与马拉松；冬季：圣诞集市与各大世界级博物馆。",
      specialEvents: "圣帕特里克节芝加哥河染绿（3月中旬）、Lollapalooza 音乐节（8月初）、芝加哥航空水上表演（8月中旬）、芝加哥马拉松（10月中旬）。",
      weatherHazards: "12–3月极地寒流与大湖效应暴风雪（风寒体感常低于 -20°C）；芝加哥河建筑游船于12月–次年4月初停航。"
    }
  },
  minneapolis: {
    en: {
      bestDates: "June – early October (warm lake kayaking, roaring waterfalls, and fiery Midwest fall colors).",
      bySeason: "Summer: paddleboarding Chain of Lakes, outdoor patios & Minnesota State Fair. Fall: peak golden foliage along the Mississippi River (late Sep–mid-Oct). Winter: frozen turquoise ice curtain at Minnehaha Falls & indoor skyways.",
      specialEvents: "Twin Cities Pride (late Jun), Aquatennial Fireworks (late Jul), Minnesota State Fair (late Aug–Labor Day), Holidazzle (Dec).",
      weatherHazards: "Nov–Mar: severe sub-zero Arctic cold (-15°F to 10°F) & heavy blizzards; May–Jul: occasional severe Midwest thunderstorms & tornado watches."
    },
    "zh-CN": {
      bestDates: "6月–10月上旬（湖区皮划艇、丰水期瀑布与中西部绝美秋色）。",
      bySeason: "夏季：链湖划船、露天餐饮与州博览会；秋季：9月底–10月中旬密西西比河沿岸红叶巅峰；冬季：明尼哈哈冰瀑奇观与全城室内连廊系统。",
      specialEvents: "明尼苏达州博览会（8月底–劳工节，全美规模最大之一）、Aquatennial 烟花节（7月下旬）。",
      weatherHazards: "11–3月极寒暴风雪（气温常跌破 -20°C）；5–7月偶有中西部强雷暴及龙卷风预警。"
    }
  },
  "san-francisco": {
    en: {
      bestDates: "September – October ('Indian Summer': warmest, clearest, least foggy months of the year) & April – May.",
      bySeason: "Spring: lush Marin Headlands wildflowers. Summer: famously chilly & foggy ('Karl the Fog', 55–65°F)—pack layers! Fall: sunny 70–75°F blue skies over Golden Gate. Winter: green hills, low crowds & occasional Pacific storms.",
      specialEvents: "Chinese New Year Parade (Feb), Pride Parade (late Jun), Outside Lands Music Festival (Aug), Fleet Week Air Show (early Oct).",
      weatherHazards: "Dec–Mar: atmospheric river winter rainstorms can cause coastal wind gusts & mudslides on Highway 1. Jun–Aug: dense coastal fog frequently obscures the Golden Gate Bridge."
    },
    "zh-CN": {
      bestDates: "9–10月（全年最温暖晴朗、大雾最少的“小阳春”）及4–5月。",
      bySeason: "春季：马林岬野花盛开；夏季：海雾浓重气温仅13–18°C，务必带防风外套；秋季：金门大桥晴空万里；冬季：游客少、山丘翠绿但偶有冬雨。",
      specialEvents: "旧金山农历新年大游行（2月）、Outside Lands 音乐节（8月）、舰队周蓝天使飞行表演（10月初）。",
      weatherHazards: "12–3月太平洋“大气河流”暴雨可能引发一号公路塌方与沿海大风；6–8月浓雾常完全遮蔽金门大桥。"
    }
  },
  "los-angeles": {
    en: {
      bestDates: "March – May & September – November (sunny 70–80°F, clear mountain visibility, lighter crowds).",
      bySeason: "Spring: bright blue skies & blooming Getty gardens. Summer: beach season & Hollywood Bowl concerts ('June Gloom' morning marine layer in May–Jun). Fall: warm ocean water & golden sunsets. Winter: crisp clear skies after rain.",
      specialEvents: "Rose Parade (Jan 1), Oscars season (Mar), Hollywood Bowl Summer Concerts (Jun–Sep), Universal Halloween Horror Nights (Sep–Oct).",
      weatherHazards: "Sep–Nov: dry Santa Ana winds elevate wildfire smoke & brushfire risk in hillside parks (Griffith Park/Hollywood Hills). Jan–Mar: heavy winter rain can trigger hillside mudslides."
    },
    "zh-CN": {
      bestDates: "3–5月、9–11月（21–27°C 阳光明媚、能见度高且避开暑期高峰）。",
      bySeason: "春季：空气通透、盖蒂花园盛放；夏季：海滩与好莱坞露天剧场音乐季（5–6月沿海早晨多云雾）；秋季：海水最暖、日落绝美；冬季：雨后天际线极清晰。",
      specialEvents: "帕萨迪纳玫瑰花车游行（1月1日）、好莱坞露天剧场夏季音乐季（6–9月）、环球影城万圣节惊魂夜（9–10月）。",
      weatherHazards: "9–11月干燥的圣安娜焚风（Santa Ana Winds）易引发山火与烟霾，可能导致格里菲斯公园等山丘步道临时关闭；1–3月偶有暴雨引发滑坡。"
    }
  },
  "san-diego": {
    en: {
      bestDates: "March – May & September – October (mild 70–77°F, sunny skies, and far smaller beach crowds than July–August).",
      bySeason: "Spring: Balboa Park blooms & gray whale migration ends. Summer: warm beaches & La Jolla snorkeling (May–Jun often has morning 'May Gray / June Gloom'). Fall: warmest ocean temps & clearest sunsets. Winter: whale watching (Dec–Apr) & negative-tide tidepooling.",
      specialEvents: "San Diego Comic-Con (mid-Jul—hotels sell out months ahead!), December Nights in Balboa Park (early Dec), La Jolla Art & Wine Festival (Oct).",
      weatherHazards: "Very mild year-round; watch for high winter surf/king tides along La Jolla cliffs (Dec–Feb) and occasional autumn Santa Ana wildfire haze inland."
    },
    "zh-CN": {
      bestDates: "3–5月、9–10月（全年气候最舒适的美国城市之一，避开7–8月海滩高峰）。",
      bySeason: "春季：巴尔博亚公园百花盛开；夏季：拉霍亚浮潜与海滩旺季（5–6月早晨常有海雾）；秋季：海水最暖、天空最蓝；冬季：12–4月出海观灰鲸与低潮赶海最佳。",
      specialEvents: "圣地亚哥国际动漫展 Comic-Con（7月中旬，酒店需提前数月预订）、巴尔博亚公园12月圣诞夜（12月初）。",
      weatherHazards: "全年灾害极少；12–2月拉霍亚海岸偶有冬季巨浪与天文大潮；秋季内陆偶有山火烟雾。"
    }
  },
  seattle: {
    en: {
      bestDates: "July – September (driest, warmest 72–82°F weather with the highest chance of clear Mount Rainier views).",
      bySeason: "Spring: UW Quad cherry blossoms (late Mar–early Apr) & Skagit tulips (Apr). Summer: long daylight till 9:30 PM, Puget Sound ferries & clear mountain vistas. Fall: golden larch & cozy coffeehouses. Winter: overcast drizzle—ideal for indoor museums.",
      specialEvents: "Skagit Valley Tulip Festival (Apr), Seafair Fleet & Blue Angels (early Aug), Bumbershoot (Labor Day weekend), Ballard Locks salmon run (Jun–Sep).",
      weatherHazards: "Nov–Feb: persistent coastal rain, windstorms & short daylight (sunset ~4:20 PM). Aug–Sep: occasional regional wildfire smoke can haze Space Needle views."
    },
    "zh-CN": {
      bestDates: "7–9月（全年最干爽晴朗，看到雪山雷尼尔清晰倒影的概率最高）。",
      bySeason: "春季：华大樱花（3月底–4月初）与郁金香花海；夏季：日照长达晚上9:30，最适合渡轮与雪山观景；秋季：层林尽染；冬季：阴雨绵绵，适合博物馆与咖啡馆。",
      specialEvents: "斯卡吉特郁金香节（4月）、Seafair 海洋节飞行表演（8月初）、巴拉德船闸鲑鱼洄游（6–9月）。",
      weatherHazards: "11–2月阴雨连绵且日落早至下午4:20；8–9月偶受太平洋西北山火烟雾影响，降低太空针塔能见度。"
    }
  },
  portland: {
    en: {
      bestDates: "June – September (sunny, dry skies & peak rose garden blooms) & mid-to-late October (Japanese Garden fall maples).",
      bySeason: "Spring: roaring waterfalls in the Columbia River Gorge & cherry blossoms. Summer: peak roses at Washington Park & dry Forest Park hikes. Fall: blazing crimson maples in October. Winter: lush emerald moss & misty waterfalls.",
      specialEvents: "Portland Rose Festival (late May–Jun), Waterfront Blues Festival (Jul 4 weekend), Portland Japanese Garden Peak Autumn Maples (mid–late Oct).",
      weatherHazards: "Nov–Mar: steady rain & occasional ice storms that close I-84 and Historic Columbia River Highway in the Gorge. Aug–Sep: wildfire smoke risk."
    },
    "zh-CN": {
      bestDates: "6–9月（晴朗少雨、玫瑰园盛花期）及10月中下旬（日本花园红枫绝美）。",
      bySeason: "春季：哥伦比亚河谷瀑布水量最充沛；夏季：玫瑰试验园万朵齐放、森林公园徒步干爽；秋季：10月红枫巅峰；冬季：翠绿苔藓与烟雨瀑布。",
      specialEvents: "波特兰玫瑰节（5月底–6月）、日本花园红枫季（10月中下旬）。",
      weatherHazards: "11–3月持续降雨，哥伦比亚河谷冬季偶发冻雨冰暴导致 I-84 及瀑布公路封闭；8–9月偶有山火烟雾。"
    }
  },
  "las-vegas": {
    en: {
      bestDates: "March – May & October – November (sunny 68–85°F—perfect for both the Strip and Red Rock / Hoover Dam).",
      bySeason: "Spring: pool season opens & desert wildflowers bloom at Red Rock. Summer: indoor resorts, Sphere & pool clubs (extreme desert heat outdoors). Fall: ideal hiking & outdoor dining. Winter: crisp sunny days & lower hotel rates.",
      specialEvents: "CES Tech Show (early Jan), EDC Electric Daisy Carnival (mid-May), Formula 1 Las Vegas Grand Prix (late Nov—major Strip road closures!), New Year's Eve Strip Fireworks.",
      weatherHazards: "Jun–Sep: life-threatening extreme heat (105–118°F)—avoid midday hikes at Red Rock or Valley of Fire! Jul–Aug: sudden desert monsoon flash floods."
    },
    "zh-CN": {
      bestDates: "3–5月、10–11月（20–29°C，既适合逛大道也适合红岩峡谷与胡佛水坝）。",
      bySeason: "春季：泳池季开启、沙漠野花绽放；夏季：室内演出与泳池派对（户外酷热难耐）；秋季：户外徒步与高空项目最佳；冬季：晴朗微凉、酒店性价比高。",
      specialEvents: "CES 消费电子展（1月初）、EDC 电音节（5月中旬）、F1 拉斯维加斯大奖赛（11月下旬，大道大规模封路且房价飙升）、跨年烟花。",
      weatherHazards: "6–9月极端致命高温（40–48°C），严禁正午在红岩峡谷或火焰谷徒步；7–8月夏季季风可能引发沙漠山洪。"
    }
  },
  denver: {
    en: {
      bestDates: "May – June & September – early October (warm sunny days, Red Rocks concerts & golden Rocky Mountain aspens).",
      bySeason: "Spring: blooms at Botanic Gardens & snowy mountain backdrops. Summer: prime Red Rocks concert season & high-alpine day trips. Fall: golden aspen foliage in late Sep. Winter: sunny 45°F city days & world-class ski access.",
      specialEvents: "National Western Stock Show (Jan), Red Rocks Concert Season (Apr–Nov), Great American Beer Festival (Oct), Rocky Mountain Golden Aspens (mid–late Sep).",
      weatherHazards: "Oct–May: sudden Rocky Mountain blizzards can close I-70 & high passes with little warning. Jun–Aug: afternoon lightning storms & hail—start outdoor hikes early and hydrate for 5,280-ft altitude."
    },
    "zh-CN": {
      bestDates: "5–6月、9月–10月上旬（晴朗温暖、红石露天剧场演出季与落基山金秋白杨）。",
      bySeason: "春季：雪山映衬城市花开；夏季：红石剧场演唱会旺季与高山避暑；秋季：9月中下旬绝美金黄白杨林；冬季：市区阳光充足、直通世界级滑雪场。",
      specialEvents: "西部牛仔畜牧展（1月）、红石剧场音乐季（4–11月）、美国精酿啤酒节（10月）。",
      weatherHazards: "10–5月山区突发暴风雪常致 I-70 高速封路；6–8月午后易发强雷电与冰雹；海拔1,600米需注意防晒与补水防高反。"
    }
  },
  "antelope-canyon": {
    en: {
      bestDates: "Late March – early October for Upper Antelope Canyon's famous midday light beams (best May – August); April–May & Sep–Oct for cooler temperatures.",
      bySeason: "Spring: pleasant 65–80°F highs & light beams begin in Upper Canyon. Summer: peak vertical sunbeams (10:30 AM–1:00 PM) but hot desert temps. Fall: soft golden canyon glow & fewer crowds. Winter: no sunbeams in Upper, but quiet & surreal.",
      specialEvents: "Peak Upper Antelope Canyon Sunbeam Season (May – August, 11:00 AM – 12:30 PM Arizona Time).",
      weatherHazards: "Jul–Sep: Arizona Monsoon flash-flood season—slot canyons close IMMEDIATELY if rain falls even miles upstream! Jun–Aug: 95–105°F desert heat at Horseshoe Bend (zero shade)."
    },
    "zh-CN": {
      bestDates: "3月下旬–10月初（上羚羊谷“天堂光束”季，其中5–8月光柱最垂直震撼）；4–5月及9–10月气温最舒适。",
      bySeason: "春季：气温舒适且光束开始出现；夏季：5–8月正午11:00–12:30天堂光束巅峰；秋季：光影柔和、游客减少；冬季：上羚羊谷无光束但极清静。",
      specialEvents: "上羚羊谷巅峰光束季（5–8月亚利桑那时间每日11:00–12:30）。",
      weatherHazards: "7–9月西南季风山洪高发期——即便几十公里外下雨，狭缝峡谷也会立刻紧急关闭撤离！6–8月马蹄湾无遮荫且高温可达40°C。"
    }
  },
  honolulu: {
    en: {
      bestDates: "April – May & September – October (warm trade winds, low rainfall, and noticeably lighter crowds & hotel prices).",
      bySeason: "Spring & Fall: ideal snorkeling at Hanauma Bay & sunny Waikiki days. Summer: calmest South & North Shore waters for swimming. Winter (Dec–Mar): legendary 30–50 ft North Shore surf & humpback whale migration.",
      specialEvents: "Honolulu Festival (Mar), King Kamehameha Parade (Jun), Vans Triple Crown of Surfing on North Shore (Nov–Dec), Pearl Harbor Remembrance Day (Dec 7).",
      weatherHazards: "Jun–Nov: Central Pacific hurricane season (rare direct hits, but heavy rain & surf). Nov–Feb: dangerous giant winter surf on North Shore beaches—strictly obey lifeguard flags."
    },
    "zh-CN": {
      bestDates: "4–5月、9–10月（信风凉爽、少雨且酒店与机票相对实惠）。",
      bySeason: "春秋：恐龙湾浮潜与威基基海滩最佳；夏季：南北岸海浪平缓适合戏水；冬季（12–3月）：北海岸世界级巨浪冲浪季及座头鲸洄游季。",
      specialEvents: "卡美哈美哈国王游行（6月）、北海岸世界冲浪三冠王赛（11–12月）、珍珠港纪念日（12月7日）。",
      weatherHazards: "6–11月为中太平洋飓风季（虽少正面登陆但可能有暴雨大风）；11–2月北海岸冬季巨浪极危险，务必遵守救生员警示旗。"
    }
  },
  orlando: null,
  "orlando-space-coast": {
    en: {
      bestDates: "Mid-January – early March & mid-October – mid-December (pleasant 70–78°F weather, low humidity, shortest park lines).",
      bySeason: "Winter & Early Spring: dry, mild sunshine—ideal for full days at Disney, Universal & Kennedy Space Center. Summer: long park hours & water parks, but hot & stormy. Fall: EPCOT Food & Wine and Halloween events.",
      specialEvents: "EPCOT Flower & Garden Festival (Mar–Jun), EPCOT Food & Wine Festival (Aug–Nov), Universal Halloween Horror Nights (Sep–Oct), Mickey's Very Merry Christmas Party (Nov–Dec), SpaceX/NASA rocket launches year-round.",
      weatherHazards: "Jun 1 – Nov 30: Atlantic Hurricane Season (peak Aug–Oct)—major storms can close theme parks & cancel KSC tours. Jun–Sep: daily 3–5 PM lightning thunderstorms & 95°F+ heat index."
    },
    "zh-CN": {
      bestDates: "1月中旬–3月初、10月中旬–12月中旬（21–26°C 干爽晴朗，主题乐园排队时间最短）。",
      bySeason: "冬春：干爽温暖，最适合全天畅玩迪士尼、环球影城与肯尼迪航天中心；夏季：开放时间长但湿热多雷雨；秋季：EPCOT 美食节与万圣节主题夜。",
      specialEvents: "EPCOT 国际花卉节（3–6月）、EPCOT 国际美食美酒节（8–11月）、环球万圣节惊魂夜（9–10月）、圣诞派对（11–12月）、全年不定期火箭发射。",
      weatherHazards: "6月1日–11月30日为大西洋飓风季（8–10月最高发），强飓风会导致乐园停业与航天中心关闭；6–9月每日午后常有强雷暴与酷暑。"
    }
  },
  miami: {
    en: {
      bestDates: "December – April (dry season: 72–80°F sunshine, low humidity, calm seas & prime Everglades wildlife).",
      bySeason: "Winter & Early Spring: peak beach weather & dry Everglades trails packed with alligators and birds. Summer: tropical heat, lower hotel prices & coral-reef snorkeling. Fall: quietest beaches before Art Basel.",
      specialEvents: "Art Basel Miami Beach (early Dec), South Beach Wine & Food Festival (Feb), Ultra Music Festival (late Mar), Calle Ocho Music Festival (Mar), Miami Open Tennis (Mar).",
      weatherHazards: "Jun 1 – Nov 30: Atlantic Hurricane Season (peak Aug–Oct) brings tropical storms & coastal flooding. May–Oct: intense heat, humidity & heavy mosquitoes in the Everglades."
    },
    "zh-CN": {
      bestDates: "12月–次年4月（旱季：22–27°C 干爽晴朗，大沼泽地蚊虫最少且野生动物最集中）。",
      bySeason: "冬春：黄金海滩季与大沼泽地旱季观鳄最佳；夏季：热带酷暑但酒店便宜、适合比斯坎礁浮潜；秋季：巴塞尔艺术展前最清静。",
      specialEvents: "迈阿密巴塞尔艺术展（12月初）、南滩美食美酒节（2月）、Ultra 电音节（3月下旬）、八街狂欢节（3月）。",
      weatherHazards: "6月1日–11月30日大西洋飓风季（8–10月最高发），强风暴可致沿海淹水及景点停业；5–10月大沼泽地湿热且蚊虫极多。"
    }
  },
  atlanta: {
    en: {
      bestDates: "March – May (dogwoods & azaleas in bloom) & late September – November (crisp fall foliage).",
      bySeason: "Spring: lush Piedmont Park & Atlanta Botanical Garden blossoms. Summer: air-conditioned downtown icons (Georgia Aquarium, World of Coca-Cola). Fall: vibrant autumn trees along the BeltLine. Winter: Garden Lights holiday displays.",
      specialEvents: "Atlanta Dogwood Festival (Apr), Dragon Con (Labor Day weekend), Music Midtown / Fall BeltLine Lantern Parade (Sep), Botanical Garden Lights (Nov–Jan).",
      weatherHazards: "Jun–Aug: high 90–96°F heat & humidity with afternoon thunderstorms. Mar–May: occasional severe Southeastern thunderstorms & tornado watches."
    },
    "zh-CN": {
      bestDates: "3–5月（山茱萸与杜鹃花盛开）及9月下旬–11月（秋高气爽）。",
      bySeason: "春季：皮埃蒙特公园与植物园繁花似锦；夏季：适合佐治亚水族馆等室内地标避暑；秋季：环城步道秋色宜人；冬季：植物园圣诞灯展。",
      specialEvents: "亚特兰大山茱萸花节（4月）、Dragon Con 动漫大会（劳工节周末）、植物园冬季灯光节（11–1月）。",
      weatherHazards: "6–8月湿热高温伴午后雷暴；3–5月东南部偶有强对流雷暴与龙卷风预警。"
    }
  },
  "new-orleans": {
    en: {
      bestDates: "February – May & October – December (festive mild 65–78°F days without brutal summer humidity).",
      bySeason: "Late Winter & Spring: peak parade & music festival energy. Summer: quiet French Quarter deals & museums (hot/humid). Fall: golden evenings & live jazz on Frenchmen Street. Winter: Réveillon holiday dining & mild walks.",
      specialEvents: "Mardi Gras (Feb/early Mar—book 6+ months ahead!), French Quarter Festival (mid-Apr), New Orleans Jazz & Heritage Festival (late Apr–early May), Essence Festival (Jul 4).",
      weatherHazards: "Jun 1 – Nov 30: Gulf Coast Hurricane Season (peak Aug–Oct) can cause major evacuations & flooding. Jun–Sep: oppressive 95–105°F heat index & torrential afternoon downpours."
    },
    "zh-CN": {
      bestDates: "2–5月、10–12月（18–26°C 温暖舒适，全美最具活力的音乐节庆季）。",
      bySeason: "冬末春初：狂欢节与爵士音乐节巅峰；夏季：酷热潮湿但博物馆清静且房价低；秋季：法国街夜生活与凉爽河风；冬季：节日大餐与舒适漫步。",
      specialEvents: "马蒂·格拉斯狂欢节 Mardi Gras（2月/3月初，需提前半年订房）、法国区免费音乐节（4月中旬）、新奥尔良爵士音乐节（4月底–5月初）。",
      weatherHazards: "6月1日–11月30日墨西哥湾飓风季（8–10月最高发），强风暴可致停业与内涝；6–9月极度闷热并常有午后倾盆暴雨。"
    }
  },
  "savannah-charleston": {
    en: {
      bestDates: "March – May (azaleas & jasmine in bloom) & October – November (warm, dry Lowcountry autumn).",
      bySeason: "Spring: peak blooms at Magnolia Plantation & mild Fort Sumter harbor breezes. Summer: beach escapes & morning historic walks (very humid). Fall: golden light on Rainbow Row & oyster roasts. Winter: mild 55–65°F historic strolls.",
      specialEvents: "Charleston Wine + Food (early Mar), Festival of Houses and Gardens (Mar–Apr), Spoleto Festival USA (late May–early Jun), MOJA Arts Festival (late Sep–Oct).",
      weatherHazards: "Jun 1 – Nov 30: Atlantic Hurricane Season (peak Aug–Oct) & king-tide street flooding in low-lying peninsula areas. Jul–Aug: oppressive heat & humidity."
    },
    "zh-CN": {
      bestDates: "3–5月（杜鹃与茉莉盛放）及10–11月（干爽温暖的南方金秋）。",
      bySeason: "春季：木兰种植园百花齐放、萨姆特堡海风宜人；夏季：适合清晨漫步与海滩避暑；秋季：彩虹街金秋光影与生蚝季；冬季：温暖少人适合历史漫游。",
      specialEvents: "查尔斯顿美食美酒节（3月初）、历史宅邸花园节（3–4月）、斯波莱托国际艺术节（5月底–6月初）。",
      weatherHazards: "6月1日–11月30日大西洋飓风季（8–10月高发），且半岛低洼街道在天文大潮或暴雨时易短时积水；7–8月湿热难耐。"
    }
  },

  // ======================== KEY NATIONAL PARKS ========================
  yellowstone: {
    en: {
      bestDates: "Mid-May – June (rushing waterfalls, baby bison & elk calves) & September – early October (bugling elk, golden aspens, smaller crowds).",
      bySeason: "Spring (Apr–May): roads open gradually; active bears & newborns. Summer (Jul–Aug): all roads & lodges open, warm days, peak crowds. Fall (Sep–Oct): crisp air & wildlife rut. Winter (Dec–Mar): magical snowcoach tours to Old Faithful.",
      specialEvents: "Elk Rutting Season (Sep–mid-Oct), Bison Calving (May), Snowcoach Winter Season (mid-Dec – mid-Mar).",
      weatherHazards: "SEVERE SNOW CLOSURES: Most park roads close Nov 1 – late Apr (Dunraven Pass closes mid-Oct). Snowstorms can strike even in June or September—always check NPS road alerts."
    },
    "zh-CN": {
      bestDates: "5月中旬–6月（瀑布丰水、新生小野牛与幼鹿）及9月–10月初（麋鹿鸣叫季、金秋少人）。",
      bySeason: "春季：道路陆续解封、熊与新生动物活跃；夏季：全园道路与酒店开放、人流巅峰；秋季：金秋斑斓、观兽绝佳；冬季：仅开放雪地巴士深入老忠实泉。",
      specialEvents: "野牛产崽季（5月）、麋鹿求偶鸣叫季（9月–10月中旬）、冬季雪地巴士季（12月中旬–3月中旬）。",
      weatherHazards: "大雪封山警告：每年11月初至次年4月下旬绝大部分园区公路因大雪封闭（仅北门至东北门通车）；即便6月或9月也可能突发降雪。"
    }
  },
  yosemite: {
    en: {
      bestDates: "May – June (roaring snowmelt waterfalls) & September – October (open high-country passes, crisp fall colors, fewer crowds).",
      bySeason: "Spring: peak Yosemite & Bridalveil Falls. Summer: Tioga Road, Glacier Point & Half Dome cables open. Fall: golden Valley oaks (waterfalls may dry up by Aug–Sep). Winter: snow-dusted Half Dome & Firefall.",
      specialEvents: "Horsetail Fall 'Firefall' Sunset Glow (mid–late Feb, requires peak-day reservation), Half Dome Cable Season (late May – mid-Oct).",
      weatherHazards: "SNOW & WILDFIRE CLOSURES: Tioga Road & Glacier Point Road close for snow Nov – late May/June (tire chains often mandatory in winter). Jul–Oct: Sierra wildfire smoke can impact visibility."
    },
    "zh-CN": {
      bestDates: "5–6月（融雪瀑布最壮观）及9–10月（高海拔公路全通、秋色宜人且人少）。",
      bySeason: "春季：瀑布水量全年巅峰；夏季：蒂奥加公路、冰川点与半圆顶铁链全开；秋季：谷底金秋橡树（但部分瀑布可能断流）；冬季：雪中半圆顶与火瀑布。",
      specialEvents: "马尾瀑布“火瀑布”奇观（2月中下旬日落，需预约）、半圆顶铁链开放季（5月底–10月中旬）。",
      weatherHazards: "封山与山火警告：11月–次年5月底/6月蒂奥加公路（Tioga Road）与冰川点因积雪封路，冬季进谷常强制防滑链；7–10月加州山火可能带来烟霾。"
    }
  },
  "grand-canyon": {
    en: {
      bestDates: "April – May & September – October (comfortable rim temperatures 60–75°F and safer inner-canyon hiking).",
      bySeason: "Spring & Fall: ideal for both rim overlooks and Bright Angel Trail hikes. Summer: North Rim opens (May 15–Oct 15), but inner gorge hits dangerous heat. Winter: dramatic snow-dusted red canyon walls on South Rim.",
      specialEvents: "Grand Canyon Star Party (June), North Rim Open Season (May 15 – Oct 15).",
      weatherHazards: "EXTREME HEAT & SNOW: Inner canyon reaches 105–120°F Jun–Sep (heatstroke rescues daily!). North Rim Highway 67 closes for heavy snow Oct 15 – May 15; Jul–Aug monsoon lightning on rim."
    },
    "zh-CN": {
      bestDates: "4–5月、9–10月（崖边16–24°C，最适合下谷徒步与日出日落观景）。",
      bySeason: "春秋：崖边观景与下谷徒步双料最佳；夏季：北缘开放（5月15日–10月15日），但谷底酷热；冬季：南缘全年开放，红岩覆雪极其震撼。",
      specialEvents: "大峡谷星空派对（6月）、北缘开放季（5月15日–10月15日）。",
      weatherHazards: "高温与封山警告：6–9月谷底极端高温达41–49°C（严禁正午下谷）；北缘公路10月15日–5月15日因大雪封山；7–8月崖边午后易发雷击。"
    }
  },
  zion: {
    en: {
      bestDates: "April – May & September – November (pleasant canyon temps, golden cottonwoods in Nov, lower flash-flood risk).",
      bySeason: "Spring: wildflowers & high Virgin River snowmelt (The Narrows often closed Apr–May). Summer: warm river wading in The Narrows. Fall: vibrant crimson maples & yellow cottonwoods. Winter: quiet canyon & private cars allowed on Scenic Drive.",
      specialEvents: "Peak Fall Foliage (late Oct – mid-Nov), Angels Landing Seasonal Permit Lotteries (Jan/Apr/Jul/Oct).",
      weatherHazards: "FLASH FLOODS & HEAT: Jul–Sep monsoon storms trigger deadly flash floods in The Narrows & slot canyons; Apr–May high snowmelt closes The Narrows (>150 cfs). Jun–Aug canyon temps exceed 100°F."
    },
    "zh-CN": {
      bestDates: "4–5月、9–11月（峡谷凉爽舒适，11月金秋白杨绝美且山洪风险低）。",
      bySeason: "春季：野花盛开但融雪期狭缝溪流（The Narrows）常因高水位关闭；夏季：最适合涉水徒步 The Narrows；秋季：10月底–11月中旬枫叶与白杨金黄；冬季：清静且可自驾进峡谷。",
      specialEvents: "金秋红叶季（10月底–11月中旬）、天使降临顶季度抽签（1/4/7/10月）。",
      weatherHazards: "山洪与高温警告：7–9月季风雷雨易在 The Narrows 引发致命山洪；4–5月融雪水位超标会关闭 The Narrows；6–8月峡谷高温常破38°C。"
    }
  },
  glacier: {
    en: {
      bestDates: "Mid-July – mid-September (the ONLY reliable window when Going-to-the-Sun Road & high alpine trails are snow-free).",
      bySeason: "Early Summer (Jun): valley lakes & waterfalls roar while plows clear Logan Pass. Peak Summer (Jul–Aug): full alpine access & wildflowers. Early Fall (Sep–Oct): golden larches & quieter roads. Winter: cross-country skiing only.",
      specialEvents: "Going-to-the-Sun Road Full Opening (typically late Jun – early Jul), Golden Larch Peak (early–mid Oct).",
      weatherHazards: "HEAVY SNOWPACK CLOSURES: Going-to-the-Sun Road is closed by deep snow mid-Oct through late June/early July! Grizzly bears are active spring–fall (carry bear spray); Aug–Sep wildfire smoke risk."
    },
    "zh-CN": {
      bestDates: "7月中旬–9月中旬（唯一能确保向阳大道全线通车且高山步道无积雪的黄金窗口）。",
      bySeason: "初夏（6月）：瀑布澎湃但洛根山口仍在铲雪；盛夏（7–8月）：高山野花与全线步道开放；初秋（9–10月）：金黄落叶松；冬季：仅适合滑雪与雪鞋。",
      specialEvents: "向阳大道全线通车（通常6月底–7月初）、金黄落叶松巅峰（10月上中旬）。",
      weatherHazards: "大雪封山警告：向阳大道（Going-to-the-Sun Road）每年10月中旬至次年6月底/7月初因厚雪封山！春夏秋灰熊活跃需备防熊喷雾；8–9月偶有山火烟雾。"
    }
  },
  acadia: {
    en: {
      bestDates: "June – mid-October (warm coastal hikes, full Park Loop Road access & legendary Maine fall foliage in October).",
      bySeason: "Spring: quiet trails & blooming lupines (Jun). Summer: sea kayaking, carriage roads & Jordan Pond popovers. Fall: peak scarlet maples (Oct 5–20). Winter: peaceful snowy coastline (most of Park Loop Road closed).",
      specialEvents: "Peak New England Fall Foliage (Oct 5–20), First US Sunrise from Cadillac Mountain (Oct 7 – Mar 6).",
      weatherHazards: "Dec–mid-Apr: Park Loop Road & Cadillac Summit Road close for snow/ice. Autumn Nor'easters & thick coastal fog can reduce summit visibility to zero."
    },
    "zh-CN": {
      bestDates: "6月–10月中旬（海滨徒步舒适，10月上中旬为全美顶级红叶胜地）。",
      bySeason: "春季：6月鲁冰花海与清静步道；夏季：海上皮划艇与马车道骑行；秋季：10月5日–20日绝美红叶；冬季：雪覆礁石海岸（环园公路大部封闭）。",
      specialEvents: "缅因红叶巅峰期（10月5日–20日）、凯迪拉克山全美第一缕日出季（10月7日–3月6日）。",
      weatherHazards: "12月–次年4月中旬环园公路与凯迪拉克山顶路因冰雪封山；海雾频发常致山顶能见度归零。"
    }
  },
  "rocky-mountain": {
    en: {
      bestDates: "Late June – early October (Trail Ridge Road open, alpine lakes thawed & elk rut in September).",
      bySeason: "Summer (Jul–Aug): alpine tundra wildflowers & full high-country hiking. Fall (Sep–Oct): golden aspens & bugling elk in Moraine Park. Winter & Spring: snowshoeing around frozen Bear Lake.",
      specialEvents: "Elk Rutting Season & Golden Aspens (mid-Sep – early Oct), Trail Ridge Road Open Season (late May – mid-Oct).",
      weatherHazards: "SNOW & LIGHTNING: Trail Ridge Road (12,183 ft) closes for snow mid-Oct – late May. Jul–Aug: daily afternoon alpine lightning storms—be below treeline by noon!"
    },
    "zh-CN": {
      bestDates: "6月下旬–10月初（脊线公路全线通车、高山湖解冻，9月有麋鹿求偶与金秋白杨）。",
      bySeason: "夏季：高山苔原野花与高海拔徒步；秋季：9月中下旬金黄白杨与麋鹿鸣叫；冬春：熊湖雪鞋徒步。",
      specialEvents: "麋鹿鸣叫季与金黄白杨巅峰（9月中旬–10月初）、脊线公路开放季（5月底–10月中旬）。",
      weatherHazards: "封山与雷电警告：海拔3,713米的 Trail Ridge Road 于10月中旬–次年5月底因大雪封山；7–8月午后高山雷击频发，务必中午前下撤至林线以下。"
    }
  },
  "great-smoky-mountains": {
    en: {
      bestDates: "Mid-April – June (wildflowers & synchronous fireflies) & October (spectacular Appalachian fall foliage).",
      bySeason: "Spring: 1,500+ wildflower species & rushing waterfalls. Summer: cool 5,000-ft ridge escapes. Fall: peak foliage mid-Oct (high ridges) to late Oct (valleys). Winter: peaceful historic cabins & snowy Newfound Gap.",
      specialEvents: "Synchronous Fireflies Lottery (late May – early Jun), Peak Fall Foliage (mid–late Oct).",
      weatherHazards: "Nov–Mar: snow & ice frequently close Clingmans Dome Road (Dec–Mar) and Newfound Gap Road (US-441). Heavy mountain rain can cause slick roads & flash flooding in creeks."
    },
    "zh-CN": {
      bestDates: "4月中旬–6月（野花与同步萤火虫奇观）及10月（美东最壮丽秋叶季）。",
      bySeason: "春季：千余种野花与瀑布；夏季：高海拔山脊避暑；秋季：10月中旬山顶至月底谷底红叶层染；冬季：雪中历史木屋与清静山路。",
      specialEvents: "同步闪烁萤火虫抽签观赏（5月底–6月初）、红叶巅峰期（10月中下旬）。",
      weatherHazards: "12–3月克林曼斯穹顶公路因冰雪封山，纽芬德山口亦常因降雪临时封闭；山区暴雨易致溪谷涨水。"
    }
  },
  "death-valley": {
    en: {
      bestDates: "November – March (delightful 65–78°F sunny winter days—the absolute best time to explore Badwater Basin & sand dunes).",
      bySeason: "Winter & Early Spring: ideal hiking, stargazing & rare desert superblooms (late Feb–Mar after wet winters). Late Spring & Fall: hot afternoons—hike at sunrise only. Summer: extreme survival-level heat.",
      specialEvents: "Dark Sky Festival (Feb/Mar), Rare Wildflower Superblooms (late Feb–Mar in wet years).",
      weatherHazards: "LETHAL EXTREME HEAT: May–Sep regularly hits 115–130°F—do NOT hike after 10 AM! Rare desert rainstorms (Aug–Oct) cause catastrophic road-washing flash floods."
    },
    "zh-CN": {
      bestDates: "11月–次年3月（18–26°C 温暖晴朗，探索恶水盆地与沙丘的唯一舒适黄金季）。",
      bySeason: "冬春：徒步、观星及多雨年份2月底–3月的沙漠超级花海；夏末初秋仅限日出前短暂游览。",
      specialEvents: "暗夜星空节（2–3月）、罕见沙漠超级花海（多雨年份2月底–3月）。",
      weatherHazards: "致命极端高温警告：5–9月气温常飙升至46–54°C，上午10点后严禁徒步！偶发沙漠暴雨（8–10月）易引发冲毁公路的山洪。"
    }
  },
  everglades: {
    en: {
      bestDates: "December – April (dry season: mild 75°F weather, low mosquitoes & concentrated wildlife at water holes).",
      bySeason: "Dry Season (Dec–Apr): peak birding, Anhinga Trail alligators, ranger programs & Shark Valley biking. Wet Season (May–Nov): lush green marshes, airboat rides, heavy afternoon rain & intense mosquitoes.",
      specialEvents: "Dry-Season Migratory Bird & Manatee Viewing (Dec–Mar).",
      weatherHazards: "Jun 1 – Nov 30: Atlantic Hurricane Season (storms can close Flamingo & Shark Valley). May–Oct: extreme heat index, lightning storms & dense swarms of mosquitoes."
    },
    "zh-CN": {
      bestDates: "12月–次年4月（旱季：24°C 干爽少蚊，鳄鱼与水鸟高度聚集在水潭边）。",
      bySeason: "旱季（12–4月）：观鳄、观鸟与骑行最佳；雨季（5–11月）：草木葱郁但闷热多雷雨且蚊虫肆虐。",
      specialEvents: "冬季候鸟与海牛观赏季（12–3月）。",
      weatherHazards: "6月1日–11月30日飓风季可致园区关闭；5–10月酷热湿气重、午后雷暴且蚊群极多。"
    }
  },
  "mount-rainier": {
    en: {
      bestDates: "Mid-July – September (wildflower meadows at Paradise & Sunrise Road fully open without snow).",
      bySeason: "Summer (Jul–Aug): iconic subalpine wildflowers (peak early Aug). Early Fall (Sep–Oct): crimson huckleberry slopes & crisp reflections. Winter & Spring: deep snowpack (20+ ft) for snowshoeing at Paradise.",
      specialEvents: "Peak Paradise Wildflower Bloom (late Jul – mid-Aug), Fall Foliage (late Sep – mid-Oct).",
      weatherHazards: "HEAVY SNOW CLOSURES: Sunrise Road & Stevens Canyon Road close Oct – late June/early July! Tire chains are mandatory in vehicles Nov 1 – May 1."
    },
    "zh-CN": {
      bestDates: "7月中旬–9月（天堂区高山野花盛放，日出区公路无雪全通）。",
      bySeason: "盛夏（7–8月）：绝美高山野花（8月初巅峰）；初秋（9–10月）：漫山红叶映雪峰；冬春：积雪深达6米以上，仅天堂区可雪鞋徒步。",
      specialEvents: "天堂区野花盛放期（7月底–8月中旬）、高山秋色（9月底–10月中旬）。",
      weatherHazards: "大雪封山警告：日出区（Sunrise）及南环公路10月–次年6月底/7月初因厚雪封闭；11月1日–5月1日所有车辆必须随车携带防滑链。"
    }
  },
  arches: {
    en: {
      bestDates: "April – May & September – October (sunny 65–80°F desert weather, ideal for Delicate Arch & Devils Garden).",
      bySeason: "Spring & Fall: prime red-rock hiking & stargazing. Summer: blazing midday heat—hike at dawn/sunset only. Winter: crisp quiet trails with occasional magical snow dusting on red arches.",
      specialEvents: "Peak Spring Wildflowers (Apr–May), Dark Sky Milky Way Viewing (Apr–Sep).",
      weatherHazards: "Jun–Aug: extreme desert heat (100–108°F) with zero shade on Delicate Arch trail. Jul–Sep: monsoon flash floods & exposed-rock lightning."
    },
    "zh-CN": {
      bestDates: "4–5月、9–10月（18–27°C 晴朗干爽，精致拱门与恶魔花园徒步最佳）。",
      bySeason: "春秋：红岩徒步与星空拍摄黄金季；夏季：正午酷热仅限清晨/黄昏徒步；冬季：红岩落雪且无需抢分时预约。",
      specialEvents: "春季沙漠野花（4–5月）、银河暗夜观星季（4–9月）。",
      weatherHazards: "6–8月沙漠高温达38–42°C且步道几乎无遮荫；7–9月季风雷雨易致裸岩雷击与山洪。"
    }
  },
  "bryce-canyon": {
    en: {
      bestDates: "May – June & September – October (mild daytime highs at 8,000–9,000 ft elevation without winter ice).",
      bySeason: "Spring & Fall: crisp blue skies & comfortable hoodoo hikes. Summer: cooler than Zion/Arches (75–85°F) with afternoon storms. Winter: fairytale white snow contrasting with orange hoodoos.",
      specialEvents: "Bryce Canyon Astronomy Festival (June), Winter Festival (Feb).",
      weatherHazards: "HIGH-ELEVATION SNOW & ICE: Snow can fall Oct – May; Wall Street section of Navajo Loop closes for winter ice/rockfall. Jul–Aug: frequent rim lightning storms."
    },
    "zh-CN": {
      bestDates: "5–6月、9–10月（海拔2,400–2,700米气候凉爽宜人，步道无结冰）。",
      bySeason: "春秋：蓝天映橙红石林最佳；夏季：比锡安和拱门凉爽避暑；冬季：白雪覆红石林宛如童话（需冰爪）。",
      specialEvents: "布莱斯峡谷天文星空节（6月）、冰雪节（2月）。",
      weatherHazards: "高海拔冰雪警告：10月–次年5月随时可能降雪，纳瓦霍环线 Wall Street 段冬季常因结冰落石封闭；7–8月崖边多午后雷电。"
    }
  },
  denali: {
    en: {
      bestDates: "Mid-June – early September (park transit buses operate, long subarctic daylight & peak tundra colors in late Aug).",
      bySeason: "June–July: Midnight Sun (20+ hours daylight) & wildflowers. Late Aug–early Sep: breathtaking crimson & gold autumn tundra ('termination dust' snow on peaks). Winter: aurora borealis & sled dogs (road closed at Mile 3).",
      specialEvents: "Summer Solstice Midnight Sun (Jun 21), Peak Autumn Tundra Colors (Aug 25 – Sep 10), Aurora Season (Sep–Mar).",
      weatherHazards: "SUBARCTIC SNOW CLOSURES: Denali Park Road beyond Mile 3 closes mid-Sep – mid-May; sudden blizzards can occur in September. Note Pretty Rocks landslide limits road access to Mile 43 until bridge completion."
    },
    "zh-CN": {
      bestDates: "6月中旬–9月初（园区接驳大巴运营，8月底–9月初苔原秋色极震撼）。",
      bySeason: "6–7月：极昼午夜太阳与野花；8月底–9月初：漫山绯红金黄苔原；冬季：极光与雪橇犬（公路仅通至3英里处）。",
      specialEvents: "夏至午夜太阳（6月21日）、苔原红秋巅峰（8月25日–9月10日）、极光季（9–3月）。",
      weatherHazards: "严寒封路警告：9月中旬–次年5月中旬园区公路3英里外因大雪封山；9月随时可能突发暴雪；注意滑坡路段修复期间车辆通行限制。"
    }
  },
  "crater-lake": {
    en: {
      bestDates: "Mid-July – September (Rim Drive fully plowed, wizard-island boat tours running & deep sapphire lake views).",
      bySeason: "Summer (Jul–Sep): full 33-mile Rim Drive & Cleetwood Cove boat tours. Fall (Oct): crisp skies before first blizzard. Winter & Spring: averaged 40+ ft of snow—only South entrance to Rim Village stays plowed.",
      specialEvents: "Ride the Rim Car-Free Bike Days (two Saturdays in Sep).",
      weatherHazards: "EXTREME SNOWPACK: North Entrance & Rim Drive are buried under snow Oct/Nov through late June or mid-July! Aug–Sep wildfire smoke can obscure lake views."
    },
    "zh-CN": {
      bestDates: "7月中旬–9月（环湖公路全线除雪通车、湖面湛蓝且游船开放）。",
      bySeason: "盛夏（7–9月）：33英里环湖公路与湖心岛游船全开；冬春：年均降雪超12米，仅南门至湖边村通车。",
      specialEvents: "环湖无车骑行日（9月指定周六）。",
      weatherHazards: "极端厚雪封山：北门及环湖公路每年10/11月至次年6月底甚至7月中旬因厚雪封闭；8–9月偶有山火烟雾。"
    }
  },
  "hawaii-volcanoes": {
    en: {
      bestDates: "Year-round (April–May & September–October offer the driest, clearest views of Kīlauea).",
      bySeason: "Year-round tropical mountain climate—cooler and rainier at 4,000-ft Kīlauea summit (55–70°F) than Hilo or Kona beaches; bring a rain jacket.",
      specialEvents: "Active Kīlauea volcanic eruption episodes (unpredictable—check USGS HVO daily for live lava glow!).",
      weatherHazards: "VOLCANIC & WEATHER HAZARDS: Volcanic gas (vog/SO₂), sudden eruption road closures, and sharp lava glass; Jun–Nov Pacific hurricane season brings heavy rain."
    },
    "zh-CN": {
      bestDates: "全年皆宜（4–5月及9–10月雨水较少、火山口能见度最佳）。",
      bySeason: "全年温和但山顶海拔1,200米偏凉多雨（13–21°C），需备防雨外套；夜间若遇喷发可观炽热熔岩光晕。",
      specialEvents: "基拉韦厄火山不定期喷发奇观（出发前务必查看 USGS 实时火山动态）。",
      weatherHazards: "火山与气候警告：火山二氧化硫烟雾（vog）对哮喘敏感者有害，喷发期间可能临时封路；6–11月太平洋飓风季多强降雨。"
    }
  }
};

// Regional climate fallbacks so ALL 63 National Parks always show accurate 4-part guidance
const REGIONAL_PARK_FALLBACKS = {
  "mountain-west": {
    en: {
      bestDates: "Late June – September (high-elevation roads & alpine passes snow-free, mild daytime highs).",
      bySeason: "Summer: full road access, alpine wildflowers & lakes. Fall (Sep–Oct): golden aspens, crisp air & active wildlife. Winter & Spring: deep mountain snowpack ideal for snowshoeing, with limited road access.",
      specialEvents: "Peak Alpine Wildflowers (Jul–early Aug) & Golden Aspen/Larch Foliage (mid-Sep – early Oct).",
      weatherHazards: "SNOW CLOSURES & LIGHTNING: High-altitude park roads commonly close Oct/Nov – late May/June for deep snow. Afternoon alpine thunderstorms & lightning peak Jul–Aug."
    },
    "zh-CN": {
      bestDates: "6月下旬–9月（高海拔公路与高山垭口积雪消融、日间气候最宜人）。",
      bySeason: "夏季：全园公路开放、高山野花与湖泊；秋季（9–10月）：金秋白杨与活跃野生动物；冬春：厚雪覆盖、多条山区道路封闭。",
      specialEvents: "高山野花盛放（7月–8月初）及金秋白杨/落叶松季（9月中旬–10月初）。",
      weatherHazards: "封山与雷电警告：高海拔园区公路通常10/11月至次年5月底/6月因大雪封山；7–8月午后高山雷暴频发，需提早下撤。"
    }
  },
  southwest: {
    en: {
      bestDates: "March – May & September – November (comfortable 65–82°F desert highs & vivid red-rock light).",
      bySeason: "Spring & Fall: prime canyon hiking, wildflowers & clear dark-sky stargazing. Summer: blazing midday heat—hike at dawn only. Winter: crisp sunny days, quiet trails & occasional snow on canyon rims.",
      specialEvents: "Spring Desert Wildflowers (Mar–May) & Dark-Sky Milky Way Season (Apr–Sep).",
      weatherHazards: "EXTREME HEAT & FLASH FLOODS: Jun–Sep desert temperatures often exceed 100–115°F with little shade. Jul–Sep monsoon storms trigger sudden deadly flash floods in canyons & washes."
    },
    "zh-CN": {
      bestDates: "3–5月、9–11月（18–28°C 干爽舒适，最适合红岩峡谷徒步与观星）。",
      bySeason: "春秋：峡谷徒步与沙漠野花黄金季；夏季：正午酷热仅限清晨出行；冬季：晴朗清静，高海拔崖边偶有红岩落雪。",
      specialEvents: "春季沙漠野花（3–5月）与暗夜银河季（4–9月）。",
      weatherHazards: "高温与山洪警告：6–9月沙漠高温常破38–46°C且无遮荫；7–9月西南季风雷雨易在峡谷与干河床引发致命山洪。"
    }
  },
  "west-coast": {
    en: {
      bestDates: "May – October (warm dry skies, open mountain roads & clearest coastal or alpine views).",
      bySeason: "Spring: lush green hills, rushing waterfalls & whale migration. Summer: dry trails & full high-country access. Fall: warm coastal sunshine & fewer crowds. Winter: misty rainforests, storm-watching & mountain snow.",
      specialEvents: "Spring Wildflowers & Waterfall Peak (Apr–Jun), Clear Coastal Autumn (Sep–Oct).",
      weatherHazards: "SNOW & WILDFIRE SEASON: High Sierra/Cascade roads close for snow Nov–May/June; Aug–Oct wildfire smoke can affect air quality and close trails; winter atmospheric rivers bring heavy rain."
    },
    "zh-CN": {
      bestDates: "5–10月（晴朗少雨、山区公路全通、海岸与雪山能见度最佳）。",
      bySeason: "春季：瀑布充沛与沿海观鲸；夏季：干爽徒步与高海拔公路开放；秋季：海岸晴暖且人流回落；冬季：雨林青翠、山区积雪封路。",
      specialEvents: "春季野花瀑布季（4–6月）、晴朗金秋海岸（9–10月）。",
      weatherHazards: "封山与山火警告：内华达与喀斯喀特高海拔公路11月–次年5/6月因大雪封山；8–10月偶有山火烟霾；冬季太平洋暴雨易致海岸塌方。"
    }
  },
  northeast: {
    en: {
      bestDates: "May – October (warm lush forests in summer and vibrant crimson/gold fall foliage in October).",
      bySeason: "Spring: blooming rhododendrons & waterfalls. Summer: cool ridge hikes & kayaking. Fall: peak East Coast autumn colors (Oct). Winter: serene snowy trails with select scenic roads closed.",
      specialEvents: "Peak Appalachian & New England Fall Foliage (Oct).",
      weatherHazards: "Nov–Apr: snow, freezing rain & ice frequently close high-elevation scenic drives (Skyline Drive, Park Loop Road). Summer thunderstorms & autumn coastal storms."
    },
    "zh-CN": {
      bestDates: "5–10月（夏季山林清凉避暑，10月迎来美东顶级红叶盛景）。",
      bySeason: "春季：杜鹃花与瀑布；夏季：山脊避暑与划船；秋季：10月红叶巅峰；冬季：雪景静谧但部分高海拔景观公路封闭。",
      specialEvents: "美东红叶巅峰季（10月）。",
      weatherHazards: "11月–次年4月降雪与冻雨常导致高海拔景观公路（如天际线公路等）临时封路；夏季多午后雷雨。"
    }
  },
  south: {
    en: {
      bestDates: "November – April for coastal/subtropical parks; April – May & October for Appalachian & inland parks.",
      bySeason: "Winter & Spring: mild temperatures, low humidity & active wildlife. Summer: lush green scenery with hot humid afternoons. Fall: golden leaves in northern parks & calmer crowds.",
      specialEvents: "Winter Dry-Season Wildlife Viewing (Dec–Mar) & Autumn Foliage in Highland Parks (Oct).",
      weatherHazards: "HURRICANES & HEAT: Jun 1 – Nov 30 Atlantic/Gulf Hurricane Season can close coastal parks & ferries; Jun–Sep intense heat, humidity & afternoon lightning storms."
    },
    "zh-CN": {
      bestDates: "沿海与亚热带公园最佳为11月–次年4月；内陆与山地公园最佳为4–5月及10月。",
      bySeason: "冬春：气温宜人、蚊虫少且野生动物活跃；夏季：草木繁茂但湿热多雷雨；秋季：山地红叶、客流平缓。",
      specialEvents: "冬季旱季野生动物观赏（12–3月）、高地公园红叶季（10月）。",
      weatherHazards: "飓风与酷暑警告：6月1日–11月30日大西洋/墨西哥湾飓风季可能导致沿海公园与渡轮停运；6–9月湿热且午后雷暴频发。"
    }
  },
  midwest: {
    en: {
      bestDates: "May – October (warm lake & prairie weather, ferry access to island parks & crisp autumn colors).",
      bySeason: "Spring: migrating birds & lush prairies. Summer: boating, swimming & open island ferries. Fall: fiery Great Lakes foliage (late Sep–mid-Oct). Winter: snowshoeing & ice caves (ferries & many facilities closed).",
      specialEvents: "Great Lakes Fall Foliage (late Sep – mid-Oct) & Prairie Wildflower Peak (Jun–Jul).",
      weatherHazards: "WINTER CLOSURES & STORMS: Nov–Apr heavy snow & sub-zero Arctic cold (Isle Royale closes Nov 1 – Apr 15); May–Aug severe Midwest thunderstorms & high lake waves."
    },
    "zh-CN": {
      bestDates: "5–10月（气候温暖、岛屿渡轮通航及五大湖区绝美红叶）。",
      bySeason: "春季：候鸟迁徙与草原返青；夏季：划船戏水与岛屿渡轮全开；秋季：9月底–10月中旬红叶；冬季：极寒冰雪（部分岛屿公园闭园）。",
      specialEvents: "五大湖金秋红叶（9月底–10月中旬）、草原野花季（6–7月）。",
      weatherHazards: "冬季闭园与强对流警告：11–4月极寒暴雪（如罗亚尔岛11月1日–4月15日闭园）；5–8月偶有强雷暴与大湖风浪。"
    }
  },
  islands: {
    en: {
      bestDates: "December – April for Caribbean/USVI; April – May & September – October for Hawaii & Pacific parks.",
      bySeason: "Dry Season: calmest turquoise water for snorkeling & clear volcanic summit views. Wet/Summer Season: warm ocean water, lush tropical waterfalls & lighter crowds.",
      specialEvents: "Winter Humpback Whale Migration (Dec–Apr in Hawaii), Calm Reef Snorkeling Season (spring–summer).",
      weatherHazards: "HURRICANES & SURF: Jun 1 – Nov 30 Hurricane/Cyclone Season (Atlantic/Caribbean & Central Pacific) can cancel ferries & close parks; winter high surf warnings on exposed beaches."
    },
    "zh-CN": {
      bestDates: "加勒比海岛最佳为12月–次年4月；夏威夷与太平洋海岛最佳为4–5月及9–10月。",
      bySeason: "旱季：海水清澈平静最适合浮潜与火山观景；雨季：瀑布充沛、游客更少。",
      specialEvents: "夏威夷冬季座头鲸洄游（12–4月）、春夏平静珊瑚礁浮潜季。",
      weatherHazards: "飓风与海浪警告：6月1日–11月30日为飓风/热带气旋季，强风暴可致渡轮停航与闭园；冬季迎风海岸注意巨浪预警。"
    }
  }
};

// Attraction-specific seasonal / event / weather callouts
export const ATTR_SEASONAL_NOTES = {
  "alcatraz-island": {
    en: "Best Sep–Oct (clearest bay views). Jun–Aug brings cold 55°F fog & wind—bring a jacket; winter storms rarely cancel ferries.",
    "zh-CN": "9–10月海湾最晴朗；6–8月海风湿冷多雾务必带防风外套；冬季强风暴偶有渡轮调整。"
  },
  "chicago-river-tour": {
    en: "Seasonal only (mid-April – November). Closed Dec – early Apr due to winter ice; book golden-hour sailings May–Oct.",
    "zh-CN": "仅限4月中旬–11月季节性通航（冬季冰冻停航）；5–10月日落航次最抢手。"
  },
  "multnomah-falls": {
    en: "Peak waterfall flow Apr–Jun; timed permit required May–Sep (9 AM–6 PM). Winter ice storms can close I-84 & Gorge highway.",
    "zh-CN": "4–6月瀑布水量最大；5–9月9:00–18:00需分时预约；冬季冻雨冰暴可能导致峡谷公路封路。"
  },
  "antelope-canyon-tour": {
    en: "Famous midday light beams appear late Mar – early Oct (peak May–Aug). Jul–Sep monsoon rain triggers instant flash-flood closures!",
    "zh-CN": "3月底–10月初可见“天堂光束”（5–8月巅峰）；7–9月季风雷雨会触发山洪紧急关闭。"
  },
  "yosemite-half-dome": {
    en: "Cables are ONLY up late May – mid-October (weather permitting). Never climb if afternoon thunderclouds form—lightning on granite is fatal!",
    "zh-CN": "铁链仅在5月底–10月中旬架设；若午后积聚雷雨云严禁攀登（花岗岩顶雷击极危险）。"
  },
  "kennedy-space-center": {
    en: "Rocket launches happen year-round (check launch calendar!). Jun–Nov hurricane season & summer afternoon lightning can scrub launches.",
    "zh-CN": "全年不定期有火箭发射（出行前查发射表）；6–11月飓风季及夏季午后雷电常致发射推迟。"
  },
  "red-rock-canyon": {
    en: "Timed entry required Oct 1 – May 31 (best hiking weather!). Jun–Sep desert heat tops 105–115°F—hike before 8 AM only.",
    "zh-CN": "10月1日–5月31日需分时预约（也是徒步最佳季）；6–9月酷热达40–46°C，仅限清晨8点前徒步。"
  },
  "new-england-aquarium": {
    en: "Stellwagen Bank whale-watch catamarans run Apr–Oct only (peak humpback sightings Jun–Sep); aquarium itself is open year-round.",
    "zh-CN": "出海观鲸游船仅限4–10月运营（6–9月座头鲸最活跃）；水族馆室内全年开放。"
  },
  "lincoln-memorial": {
    en: "Spectacular during late March – mid-April Cherry Blossom peak; summer afternoons exceed 95°F—visit at sunrise or illuminated at night.",
    "zh-CN": "3月底–4月中旬樱花季最美；夏季午后炎热，强烈推荐清晨或夜间灯光亮起时游览。"
  },
  "preservation-hall": {
    en: "Books out months ahead during Mardi Gras (Feb/Mar) and Jazz Fest (late Apr–early May); no A/C in the historic room during humid summer.",
    "zh-CN": "狂欢节（2–3月）与爵士节（4月底–5月初）需提前数月抢票；历史老厅无强力空调，盛夏较闷热。"
  }
};

export function getSeasonalGuide(dest, lang = "en") {
  const exact = DEST_SEASONAL_GUIDES[dest.id];
  const source = exact || REGIONAL_PARK_FALLBACKS[dest.region] || REGIONAL_PARK_FALLBACKS["west-coast"];
  return source[lang] || source.en;
}

export function getAttractionSeasonalNote(attrId, lang = "en") {
  const note = ATTR_SEASONAL_NOTES[attrId];
  if (!note) return "";
  return note[lang] || note.en || "";
}

export function getSeasonalLabels(lang = "en") {
  return SEASONAL_UI_LABELS[lang] || SEASONAL_UI_LABELS.en;
}
