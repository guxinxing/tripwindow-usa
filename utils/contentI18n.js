// True 10-Language Core Content Localization Engine + Bilingual Place Names
import { getLang, t } from "./i18n.js";
import { DEST_NAMES, ATTR_NAMES, PARK_PREFIX } from "../data/placeNames.js";

/* ======================== 1. BILINGUAL PLACE NAMES ======================== */
export function getLocalizedPlaceName(dest, lang = getLang()) {
  if (!dest) return "";
  if (lang === "en") return dest.name;

  const entry = DEST_NAMES[dest.id];
  if (entry && entry[lang]) return entry[lang];

  // Auto-localize National Park titles for Latin-script languages if not explicitly overridden
  if (dest.kind === "park") {
    const base = dest.name
      .replace(" National Park & Preserve", "")
      .replace(" National Park", "");
    const rule = PARK_PREFIX[lang];
    if (rule) {
      return rule.prefix ? `${rule.prefix}${base}` : `${base}${rule.suffix}`;
    }
  }
  return dest.name;
}

export function formatBilingualPlaceHtml(dest, lang = getLang()) {
  if (lang === "en") return dest.name;
  const loc = getLocalizedPlaceName(dest, lang);
  if (!loc || loc === dest.name) return dest.name;
  return `${loc} <span class="bilingual-en">(${dest.name})</span>`;
}

export function formatBilingualPlaceText(dest, lang = getLang()) {
  if (lang === "en") return dest.name;
  const loc = getLocalizedPlaceName(dest, lang);
  if (!loc || loc === dest.name) return dest.name;
  return `${loc} (${dest.name})`;
}

export function formatBilingualAttrHtml(attr, dest, lang = getLang()) {
  if (lang === "en") return attr.name;

  const entry = ATTR_NAMES[attr.id];
  if (entry && entry[lang] && entry[lang] !== attr.name) {
    return `${entry[lang]} <span class="bilingual-en">(${attr.name})</span>`;
  }

  // Generic normalized park main attraction: "<Park> — Entry, Permits & Lodging"
  if (attr.id.endsWith("-main") && dest) {
    const suffixMap = {
      "zh-CN": "入园许可、营地与住宿预订",
      ja: "入園許可・キャンプ・宿泊予約",
      ko: "입장 허가·캠핑·숙박 예약",
      es: "Entrada, permisos y alojamiento",
      pt: "Entrada, permissões e hospedagem",
      fr: "Entrée, permis et hébergement",
      de: "Eintritt, Permits & Unterkunft",
      fil: "Pagpasok, Permit at Tuluyan",
      vi: "Vé vào cổng, giấy phép & lưu trú"
    };
    const locPark = getLocalizedPlaceName(dest, lang);
    return `${locPark} — ${suffixMap[lang] || "Entry & Permits"} <span class="bilingual-en">(${dest.name})</span>`;
  }

  return attr.name;
}

export function formatBilingualAttrText(attr, dest, lang = getLang()) {
  if (lang === "en") return attr.name;
  const entry = ATTR_NAMES[attr.id];
  if (entry && entry[lang] && entry[lang] !== attr.name) {
    return `${entry[lang]} (${attr.name})`;
  }
  if (attr.id.endsWith("-main") && dest) {
    return `${getLocalizedPlaceName(dest, lang)} (${dest.name})`;
  }
  return attr.name;
}

/* ======================== 2. CURATED FLAGSHIP CORE COPY ======================== */
const FLAGSHIP_COPY = {
  yellowstone: {
    "zh-CN": {
      tagline: "地热间歇泉、美洲野牛群，以及提前 13 个月开抢的园内传奇酒店。",
      overview: "作为美国第一座国家公园，黄石不实行分时入园预约，但园内由 Xanterra 运营的老忠实客栈（Old Faithful Inn）等酒店在提前 13 个月的每月 5 日凌晨放房，旺季几分钟内即售罄。"
    },
    ja: {
      tagline: "間欠泉、バイソンの群れ、そして13ヶ月前に発売される園内名門ロッジ。",
      overview: "世界初の国立公園。入園の時間指定予約は不要ですが、オールドフェイスフル・イン等の園内ロッジは13ヶ月前の毎月5日午前0時（山岳時間）に発売され、夏期は数分で満室になります。"
    },
    ko: {
      tagline: "간헐천과 들소 떼, 그리고 13개월 전 오픈되는 공원 내 인기 롯지.",
      overview: "옐로스톤은 입장 예약제는 없지만, 올드 페이스풀 인 등 공원 내 공식 숙소가 13개월 전 매월 5일 자정(MT)에 열리며 성수기 객실은 수 분 만에 마감됩니다."
    },
    es: {
      tagline: "Géiseres, bisontes y hoteles dentro del parque que abren con 13 meses de antelación.",
      overview: "Yellowstone no exige reserva de entrada horaria, pero sus hoteles oficiales (como Old Faithful Inn) abren 13 meses antes el día 5 de cada mes a medianoche (MT)."
    },
    pt: {
      tagline: "Gêiseres, bisões e hotéis dentro do parque que abrem com 13 meses de antecedência.",
      overview: "Yellowstone não exige ingresso com hora marcada, mas seus lodges oficiais abrem 13 meses antes no dia 5 de cada mês à meia-noite (MT)."
    },
    fr: {
      tagline: "Geysers, bisons et lodges officiels ouverts 13 mois à l'avance.",
      overview: "Aucun permis d'entrée horodaté n'est requis, mais les hôtels historiques du parc (Old Faithful Inn) ouvrent 13 mois avant le 5 de chaque mois à minuit (MT)."
    },
    de: {
      tagline: "Geysire, Bisons und Park-Lodges, die 13 Monate im Voraus freigeschaltet werden.",
      overview: "Für Yellowstone ist kein Timed-Entry nötig, aber offizielle Park-Lodges öffnen 13 Monate vorher am 5. jedes Monats um 0:00 Uhr MT."
    },
    fil: {
      tagline: "Mga geyser, bison, at opisyal na lodge na nagbubukas 13 buwan bago ang biyahe.",
      overview: "Walang timed entry sa Yellowstone, ngunit ang mga opisyal na hotel sa loob ng parke ay nagbubukas tuwing ika-5 ng buwan, 13 buwan bago ang biyahe."
    },
    vi: {
      tagline: "Mạch nước phun, bò rừng bison và khách sạn trong công viên mở đặt trước 13 tháng.",
      overview: "Yellowstone không yêu cầu vé vào cửa theo giờ, nhưng các khách sạn chính thức trong công viên mở đặt trước 13 tháng vào ngày mùng 5 hàng tháng."
    }
  },
  "new-york-city": {
    "zh-CN": {
      tagline: "极难抢的自由女神皇冠票、装饰艺术摩天大楼与世界级艺术殿堂。",
      overview: "纽约多数博物馆与观景台提前 1–2 周预订即可，但自由女神像皇冠（Crown）每日仅约 500 个名额，通常需提前 3–6 个月通过唯一官方渡轮 Statue City Cruises 锁定。"
    },
    ja: {
      tagline: "超希少な自由の女神クラウン入場券、摩天楼、世界最高峰の美術館。",
      overview: "多くの美術館や展望台は1〜2週間前で十分ですが、自由の女神のクラウン（王冠）は1日約500名限定のため3〜6ヶ月前の公式予約が必須です。"
    },
    ko: {
      tagline: "희소한 자유의 여신상 왕관 티켓, 초고층 전망대, 세계 최고 미술관.",
      overview: "대부분의 박물관과 전망대는 1~2주 전 예약으로 충분하지만, 자유의 여신상 왕관 티켓은 하루 약 500명 한정이라 3~6개월 전 공식 페리 사이트에서 예약해야 합니다."
    },
    es: {
      tagline: "La escasa corona de la Estatua de la Libertad, rascacielos Art Déco y museos icónicos.",
      overview: "La mayoría de museos se reservan 1–2 semanas antes, pero las entradas a la Corona de la Estatua de la Libertad se agotan con 3–6 meses de antelación."
    },
    pt: {
      tagline: "A disputada coroa da Estátua da Liberdade, arranha-céus e museus lendários.",
      overview: "Museus e mirantes podem ser reservados 1–2 semanas antes, mas ingressos para a Coroa da Estátua da Liberdade esgotam com 3–6 meses de antecedência."
    },
    fr: {
      tagline: "La rare couronne de la Statue de la Liberté, gratte-ciel Art déco et grands musées.",
      overview: "Si les musées se réservent 1 à 2 semaines avant, l'accès à la Couronne de la Statue de la Liberté part 3 à 6 mois à l'avance."
    },
    de: {
      tagline: "Seltene Freiheitsstatue-Kronentickets, Wolkenkratzer und Weltklasse-Museen.",
      overview: "Die meisten Museen lassen sich 1–2 Wochen vorher buchen, doch Kronentickets für die Freiheitsstatue sind oft 3–6 Monate im Voraus ausverkauft."
    },
    fil: {
      tagline: "Bihirang Crown ticket ng Statue of Liberty, mga skyscraper, at sikat na museo.",
      overview: "Karamihan ng museo ay 1–2 linggo lang ang kailangan, pero ang Statue of Liberty Crown ay nauubos 3–6 buwan bago ang biyahe."
    },
    vi: {
      tagline: "Vé vương miện Tượng Nữ thần Tự do siêu hiếm, tòa nhà chọc trời và bảo tàng đẳng cấp.",
      overview: "Hầu hết bảo tàng chỉ cần đặt trước 1–2 tuần, riêng vé lên Vương miện Tượng Nữ thần Tự do thường hết sạch trước 3–6 tháng."
    }
  },
  "antelope-canyon": {
    "zh-CN": "佩吉与羚羊谷",
    "zh-CN": {
      tagline: "绝美砂岩光束奇观——同时也是美国西南最容易踩坑的预订陷阱。",
      overview: "重要提示：羚羊谷属于纳瓦霍族保留地（Navajo Nation），并非美国国家公园，国家公园年票无效且严禁自由行进入，必须提前 3–6 个月预订官方授权的纳瓦霍向导团（注意亚利桑那州不实行夏令时的时差陷阱）。"
    },
    ja: {
      tagline: "幻想的な砂岩の光の柱——米国南西部で最も注意が必要な予約スポット。",
      overview: "アンテロープキャニオンは国立公園ではなくナバホ族の管轄地です。個人入場は不可で、3〜6ヶ月前に公認ナバホツアーの予約が必要です（アリゾナ州の夏時間ルールにも要注意）。"
    },
    ko: {
      tagline: "신비로운 사암 빛기둥 — 미국 남서부에서 가장 놓치기 쉬운 예약 필수 명소.",
      overview: "앤텔로프 캐년은 국립공원이 아닌 나바호 자치구 관할로 개별 입장이 불가합니다. 3~6개월 전 공인 나바호 가이드 투어를 예약해야 합니다."
    },
    es: {
      tagline: "Haces de luz en cañones de arenisca — reserva obligatoria con guías navajos.",
      overview: "Antelope Canyon pertenece a la Nación Navajo (no es Parque Nacional). No se permite el acceso por libre; reserva un tour guiado autorizado con 3–6 meses de antelación."
    },
    pt: {
      tagline: "Feixes de luz em cânions de arenito — entrada somente com guia Navajo.",
      overview: "O Antelope Canyon pertence à Nação Navajo (não é Parque Nacional). Reserve um tour autorizado com 3–6 meses de antecedência para os horários de luz do meio-dia."
    },
    fr: {
      tagline: "Faisceaux lumineux dans le grès — visite guidée navajo obligatoire.",
      overview: "Antelope Canyon se situe en territoire Navajo (hors réseau NPS). L'accès libre est interdit : réservez un tour agréé 3 à 6 mois à l'avance."
    },
    de: {
      tagline: "Lichtstrahlen im roten Sandstein — nur mit autorisierter Navajo-Tour zugänglich.",
      overview: "Der Antelope Canyon liegt auf Navajo-Gebiet (kein Nationalpark). Ein geführter Besuch muss für Mittags-Slots 3–6 Monate vorab gebucht werden."
    },
    fil: {
      tagline: "Kamangha-manghang liwanag sa sandstone canyon — kailangan ng Navajo guided tour.",
      overview: "Ang Antelope Canyon ay nasa lupain ng Navajo Nation (hindi National Park). Mag-book ng opisyal na guided tour 3–6 buwan bago ang biyahe."
    },
    vi: {
      tagline: "Tia nắng huyền ảo trong hẻm đá sa thạch — bắt buộc đặt tour hướng dẫn người Navajo.",
      overview: "Antelope Canyon thuộc vùng tự trị Navajo (không thuộc hệ thống Công viên Quốc gia). Không được tự vào tham quan; cần đặt tour trước 3–6 tháng."
    }
  },
  yosemite: {
    "zh-CN": {
      tagline: "花岗岩绝壁、飞瀑谷地，以及旺季分时入园预约与半圆顶（Half Dome）抽签。",
      overview: "优胜美地是加州人气最高的国家公园，夏季与火瀑布季节通常实行分时入园预约；谷内营地提前 5 个月在每月 15 日放票，几秒钟内即抢空。"
    },
    ja: {
      tagline: "花崗岩の絶壁、大滝、繁忙期の入園予約とハーフドーム抽選。",
      overview: "カリフォルニア屈指の人気公園。夏期や週末は入園予約が必要になることが多く、園内キャンプ場は5ヶ月前の毎月15日に瞬殺されます。"
    },
    ko: {
      tagline: "화강암 절벽과 폭포, 성수기 시간제 입장 예약 및 하프돔 추첨.",
      overview: "캘리포니아 최고 인기 국립공원입니다. 성수기 시간제 입장과 5개월 전 매월 15일 오픈되는 캠핑장 예약이 매우 치열합니다."
    },
    es: {
      tagline: "Acantilados de granito, cascadas, entrada horaria en temporada alta y lotería de Half Dome.",
      overview: "Los campings del valle abren el día 15 con 5 meses de antelación y se agotan en segundos; revisa siempre la reserva horaria de verano."
    },
    pt: {
      tagline: "Penhascos de granito, cachoeiras, entrada horária e loteria de Half Dome.",
      overview: "Os campings abrem no dia 15 com 5 meses de antecedência e esgotam em segundos."
    },
    fr: {
      tagline: "Falaises de granit, cascades, réservation saisonnière et loterie Half Dome.",
      overview: "Les campings ouvrent le 15 du mois 5 mois à l'avance et partent en quelques secondes."
    },
    de: {
      tagline: "Granitfelsen, Wasserfälle, saisonales Timed-Entry und Half-Dome-Lotterie.",
      overview: "Campingplätze öffnen am 15. des Monats (5 Monate vorher) und sind binnen Sekunden vergriffen."
    },
    fil: {
      tagline: "Mga bangin ng granito, talon, peak timed-entry, at Half Dome lottery.",
      overview: "Nagbubukas ang camping tuwing ika-15 ng buwan (5 buwan bago ang biyahe) at nauubos agad."
    },
    vi: {
      tagline: "Vách đá granit, thác nước hùng vĩ, vé vào giờ cao điểm và bốc thăm Half Dome.",
      overview: "Khu cắm trại mở bán vào ngày 15 hàng tháng (trước 5 tháng) và thường hết sạch chỉ trong vài giây."
    }
  },
  chicago: {
    "zh-CN": {
      tagline: "现代摩天大楼发源地——乘芝加哥河建筑游船欣赏天际线最震撼。",
      overview: "芝加哥汇集全美口碑第一的芝加哥河建筑游船（CAC）、芝加哥艺术博物馆以及 103 层全透明玻璃悬空观景台，旺季周末建议提前 2–4 周预订。"
    },
    ja: {
      tagline: "超高層ビル発祥の地——シカゴ川建築クルーズが圧巻。",
      overview: "全米屈指の人気を誇る建築クルーズ、シカゴ美術館、ウィリス・タワーのガラス展望台が揃います。週末は2〜4週間前の予約が安心です。"
    },
    ko: {
      tagline: "마천루의 발상지 — 시카고 강 건축 보트 투어로 감상하는 스카이라인.",
      overview: "미국 최고 평점의 건축 보트 투어, 시카고 미술관, 윌리스 타워 스카이덱을 모두 즐길 수 있으며 주말에는 2~4주 전 예약을 권장합니다."
    },
    es: {
      tagline: "Cuna del rascacielos — imprescindible el crucero de arquitectura por el río Chicago.",
      overview: "Combina el mejor crucero arquitectónico de EE. UU. con el Art Institute y el mirador de cristal de Willis Tower."
    },
    pt: {
      tagline: "Berço dos arranha-céus — imperdível o passeio de barco de arquitetura.",
      overview: "Combine o famoso cruzeiro arquitetônico com o Art Institute e o mirante de vidro Skydeck."
    },
    fr: {
      tagline: "Berceau du gratte-ciel — la croisière d'architecture sur la rivière est incontournable.",
      overview: "Associez la croisière CAC, l'Art Institute of Chicago et le Skydeck en verre."
    },
    de: {
      tagline: "Wiege der Wolkenkratzer — legendäre Architektur-Bootstour auf dem Chicago River.",
      overview: "Kombiniere die CAC-Bootstour mit dem Art Institute und dem gläsernen Skydeck."
    },
    fil: {
      tagline: "Tahanan ng mga skyscraper — sikat ang Chicago River Architecture Tour.",
      overview: "Pinagsama ang boat cruise, Art Institute of Chicago, at Skydeck glass ledge."
    },
    vi: {
      tagline: "Cái nôi của nhà chọc trời — tuyệt nhất khi ngắm từ du thuyền sông Chicago.",
      overview: "Kết hợp du thuyền kiến trúc CAC, Viện Nghệ thuật Chicago và đài quan sát kính Skydeck."
    }
  },
  "grand-canyon": {
    "zh-CN": {
      tagline: "一英里深的地质奇观：南缘崖边酒店提前 13 个月放房，谷底木屋提前 15 个月抽签。",
      overview: "大峡谷南缘全年 365 天开放。入住崖边历史酒店（El Tovar / Bright Angel）可省去每天往返门户小镇 90 分钟车程，务必提前 13 个月锁定。"
    },
    ja: {
      tagline: "南縁ロッジは13ヶ月前発売、谷底のファントムランチは15ヶ月前抽選。",
      overview: "サウスリムは年中無休。崖沿いの歴史的ロッジ（エル・トバール等）は13ヶ月前の毎月1日に予約開始されます。"
    },
    ko: {
      tagline: "사우스림 호텔은 13개월 전 오픈, 협곡 바닥 팬텀 랜치는 15개월 전 추첨.",
      overview: "사우스림은 연중무휴로 개방되며, 협곡 바로 옆 역사적인 호텔들은 13개월 전 매월 1일에 예약이 열립니다."
    },
    es: {
      tagline: "Hoteles al borde del cañón con 13 meses de antelación y lotería de Phantom Ranch a 15 meses.",
      overview: "El Borde Sur abre todo el año; reservar en El Tovar o Bright Angel evita 90 minutos de trayecto diario."
    },
    pt: {
      tagline: "Hotéis na borda abrem 13 meses antes e Phantom Ranch tem loteria 15 meses antes.",
      overview: "A Borda Sul abre o ano todo; hospedar-se na borda economiza horas de deslocamento."
    },
    fr: {
      tagline: "Hôtels en bord de canyon 13 mois avant et loterie Phantom Ranch 15 mois avant.",
      overview: "La Rive Sud est ouverte toute l'année ; réservez El Tovar ou Bright Angel dès l'ouverture."
    },
    de: {
      tagline: "Rim-Hotels öffnen 13 Monate vorher, Phantom-Ranch-Lotterie 15 Monate vorher.",
      overview: "Der South Rim ist ganzjährig offen; direkt am Rand zu übernachten spart lange Anfahrten."
    },
    fil: {
      tagline: "Nagbubukas ang rim hotel 13 buwan bago at 15-buwang lottery para sa Phantom Ranch.",
      overview: "Bukas ang South Rim buong taon; mas sulit mag-book nang maaga sa mismong rim."
    },
    vi: {
      tagline: "Khách sạn ven vực mở đặt trước 13 tháng và bốc thăm Phantom Ranch trước 15 tháng.",
      overview: "Bờ Nam mở cửa quanh năm; đặt phòng El Tovar sớm giúp bạn ngắm bình minh ngay sát mép vực."
    }
  },
  seattle: {
    "zh-CN": {
      tagline: "旋转玻璃地板太空针塔、奇胡利玻璃花园与派克市场海滨风光。",
      overview: "翡翠之城西雅图将地标观景台、全新海洋馆与雷尼尔山/奥林匹克国家公园一日游完美衔接，夏季日落时段建议提前 1–2 周订票。"
    },
    ja: {
      tagline: "回転ガラス床のスペースニードル、チフーリ美術館、パイクプレイス市場。",
      overview: "エメラルドシティ・シアトルは展望台・水族館に加え、レーニア山やオリンピック国立公園への拠点としても最適です。"
    },
    ko: {
      tagline: "회전 유리 바닥 스페이스 니들, 치훌리 유리 정원, 파이크 플레이스 마켓.",
      overview: "시애틀의 대표 전망대와 수족관은 물론 레이니어산·올림픽 국립공원 당일치기의 최적 거점입니다."
    },
    es: {
      tagline: "Space Needle con suelo de cristal giratorio, jardín Chihuly y Pike Place Market.",
      overview: "Combina vistas al Puget Sound con excursiones fáciles a Mount Rainier y Olympic."
    },
    pt: {
      tagline: "Space Needle com piso de vidro giratório, Jardim Chihuly e Pike Place Market.",
      overview: "Base perfeita para passeios urbanos e bate-voltas a Mount Rainier e Olympic."
    },
    fr: {
      tagline: "Space Needle au sol vitré rotatif, jardin Chihuly et Pike Place Market.",
      overview: "Combinez panoramas sur le Puget Sound et excursions vers Mount Rainier et Olympic."
    },
    de: {
      tagline: "Space Needle mit drehbarem Glasboden, Chihuly Garden und Pike Place Market.",
      overview: "Perfekter Ausgangspunkt für Stadt-Highlights sowie Mount Rainier und Olympic."
    },
    fil: {
      tagline: "Space Needle na umiikot ang glass floor, Chihuly Garden, at Pike Place Market.",
      overview: "Pinagsama ang tanawin ng lungsod at madaling biyahe papuntang Mount Rainier at Olympic."
    },
    vi: {
      tagline: "Tháp Space Needle sàn kính xoay, vườn thủy tinh Chihuly và chợ Pike Place.",
      overview: "Kết hợp đài quan sát biểu tượng, thủy cung mới và cửa ngõ đi Mount Rainier cùng Olympic."
    }
  },
  honolulu: {
    "zh-CN": {
      tagline: "珍珠港亚利桑那号纪念馆（提前 8 周抢票）与钻石头山火山口全景。",
      overview: "夏威夷瓦胡岛的两大必去地标均实行严格的线上实名/分时预约：珍珠港在提前 8 周的夏威夷时间下午 3 点放票，钻石头山提前 30 天开放。"
    },
    ja: {
      tagline: "パールハーバー（8週間前発売）とダイヤモンドヘッドの絶景ハイキング。",
      overview: "オアフ島の2大スポットはどちらも事前オンライン予約が必須です（パールハーバーは8週間前のHST午後3時、ダイヤモンドヘッドは30日前）。"
    },
    ko: {
      tagline: "진주만 애리조나 기념관(8주 전 오픈)과 다이아몬드 헤드 화산 전망.",
      overview: "오아후의 두 대표 명소는 모두 사전 온라인 예약이 필수입니다."
    },
    es: {
      tagline: "Pearl Harbor (8 semanas antes) y las vistas volcánicas de Diamond Head (30 días antes).",
      overview: "Los dos grandes monumentos de Oahu exigen reserva online estricta."
    },
    pt: {
      tagline: "Pearl Harbor (8 semanas antes) e o mirante vulcânico Diamond Head (30 dias antes).",
      overview: "Ambos os ícones de Oahu exigem reserva online antecipada."
    },
    fr: {
      tagline: "Pearl Harbor (8 semaines avant) et le cratère de Diamond Head (30 jours avant).",
      overview: "Ces deux incontournables d'Oahu exigent une réservation en ligne préalable."
    },
    de: {
      tagline: "Pearl Harbor (8 Wochen vorher) und der Vulkanblick vom Diamond Head (30 Tage vorher).",
      overview: "Beide Top-Sehenswürdigkeiten auf Oahu erfordern eine strikte Online-Reservierung."
    },
    fil: {
      tagline: "Pearl Harbor (8 linggo bago) at tanawin ng Diamond Head (30 araw bago).",
      overview: "Parehong kailangan ng maagang online reservation ang dalawang sikat na pasyalan sa Oahu."
    },
    vi: {
      tagline: "Trân Châu Cảng (mở trước 8 tuần) và đỉnh núi lửa Diamond Head (trước 30 ngày).",
      overview: "Cả hai địa danh hàng đầu ở Oahu đều yêu cầu đặt vé trực tuyến trước."
    }
  }
};

/* ======================== 3. STRUCTURED FIELD TRANSLATORS ======================== */
const MONTH_MAP = {
  "zh-CN": { January: "1月", February: "2月", March: "3月", April: "4月", May: "5月", June: "6月", July: "7月", August: "8月", September: "9月", October: "10月", November: "11月", December: "12月", "Year-round": "全年适宜", Spring: "春季", Summer: "夏季", Fall: "秋季", Winter: "冬季", "dry season": "旱季", "fall foliage": "红叶季", wildflowers: "野花季", early: "初", mid: "中旬", late: "下旬" },
  ja: { January: "1月", February: "2月", March: "3月", April: "4月", May: "5月", June: "6月", July: "7月", August: "8月", September: "9月", October: "10月", November: "11月", December: "12月", "Year-round": "通年", Spring: "春", Summer: "夏", Fall: "秋", Winter: "冬", "dry season": "乾季", "fall foliage": "紅葉", wildflowers: "高山植物" },
  ko: { January: "1월", February: "2월", March: "3월", April: "4월", May: "5월", June: "6월", July: "7월", August: "8월", September: "9월", October: "10월", November: "11월", December: "12월", "Year-round": "연중 내내", Spring: "봄", Summer: "여름", Fall: "가을", Winter: "겨울", "dry season": "건기", "fall foliage": "단풍", wildflowers: "야생화" },
  es: { January: "Enero", February: "Febrero", March: "Marzo", April: "Abril", May: "Mayo", June: "Junio", July: "Julio", August: "Agosto", September: "Septiembre", October: "Octubre", November: "Noviembre", December: "Diciembre", "Year-round": "Todo el año", Spring: "Primavera", Summer: "Verano", Fall: "Otoño", Winter: "Invierno", "dry season": "temporada seca" },
  pt: { January: "Janeiro", February: "Fevereiro", March: "Março", April: "Abril", May: "Maio", June: "Junho", July: "Julho", August: "Agosto", September: "Setembro", October: "Outubro", November: "Novembro", December: "Dezembro", "Year-round": "Ano todo", Spring: "Primavera", Summer: "Verão", Fall: "Outono", Winter: "Inverno", "dry season": "estação seca" },
  fr: { January: "Janvier", February: "Février", March: "Mars", April: "Avril", May: "Mai", June: "Juin", July: "Juillet", August: "Août", September: "Septembre", October: "Octobre", November: "Novembre", December: "Décembre", "Year-round": "Toute l'année", Spring: "Printemps", Summer: "Été", Fall: "Automne", Winter: "Hiver", "dry season": "saison sèche" },
  de: { January: "Januar", February: "Februar", March: "März", April: "April", May: "Mai", June: "Juni", July: "Juli", August: "August", September: "September", October: "Oktober", November: "November", December: "Dezember", "Year-round": "Ganzjährig", Spring: "Frühling", Summer: "Sommer", Fall: "Herbst", Winter: "Winter", "dry season": "Trockenzeit" },
  fil: { "Year-round": "Buong taon", Spring: "Tagsibol", Summer: "Tag-init", Fall: "Taglagas", Winter: "Taglamig", "dry season": "tag-araw" },
  vi: { January: "Tháng 1", February: "Tháng 2", March: "Tháng 3", April: "Tháng 4", May: "Tháng 5", June: "Tháng 6", July: "Tháng 7", August: "Tháng 8", September: "Tháng 9", October: "Tháng 10", November: "Tháng 11", December: "Tháng 12", "Year-round": "Quanh năm", Spring: "Mùa xuân", Summer: "Mùa hè", Fall: "Mùa thu", Winter: "Mùa đông", "dry season": "mùa khô" }
};

export function localizeSeason(text, lang = getLang()) {
  if (!text || lang === "en") return text || "";
  const map = MONTH_MAP[lang];
  if (!map) return text;
  let out = text;
  Object.entries(map).forEach(([en, loc]) => {
    out = out.replace(new RegExp(`\\b${en}\\b`, "gi"), loc);
  });
  return out;
}

export function localizeUrgency(rule, urgency, fallbackEn, lang = getLang()) {
  if (lang === "en") return fallbackEn || "";
  if (!rule) return fallbackEn || "";

  const m = rule.months || rule.monthsPrior;
  const d = rule.days;
  const w = rule.weeks;

  const templates = {
    "zh-CN": {
      "monthly-drop": `提前 ${m} 个月放票（每月 ${rule.dropDay || 1} 日）`,
      "rolling-months": `提前 ${m} 个月开放预订`,
      "rolling-days": `提前 ${d} 天开放抢票`,
      "fixed-seasonal": `季节性放票（${rule.releaseMonth} 月 ${rule.releaseDay} 日）`,
      "recommended-weeks": `建议提前 ${w}–${w * 2} 周预订`,
      walkup: "免提前预约 • 随时入园"
    },
    ja: {
      "monthly-drop": `${m}ヶ月前発売（毎月${rule.dropDay || 1}日）`,
      "rolling-months": `${m}ヶ月前から予約受付`,
      "rolling-days": `${d}日前から発売`,
      "fixed-seasonal": `季節枠（${rule.releaseMonth}月${rule.releaseDay}日開始）`,
      "recommended-weeks": `${w}〜${w * 2}週間前予約推奨`,
      walkup: "事前予約不要"
    },
    ko: {
      "monthly-drop": `${m}개월 전 오픈 (매월 ${rule.dropDay || 1}일)`,
      "rolling-months": `${m}개월 전 예약 오픈`,
      "rolling-days": `${d}일 전 티켓 오픈`,
      "fixed-seasonal": `시즌 오픈 (${rule.releaseMonth}월 ${rule.releaseDay}일)`,
      "recommended-weeks": `${w}~${w * 2}주 전 예약 권장`,
      walkup: "사전 예약 불필요"
    },
    es: {
      "monthly-drop": `${m} meses antes (día ${rule.dropDay || 1})`,
      "rolling-months": `Reservar ${m} meses antes`,
      "rolling-days": `Abre ${d} días antes`,
      "fixed-seasonal": `Apertura estacional (${rule.releaseDay}/${rule.releaseMonth})`,
      "recommended-weeks": `Reservar ${w}–${w * 2} semanas antes`,
      walkup: "Sin reserva previa"
    },
    pt: {
      "monthly-drop": `${m} meses antes (dia ${rule.dropDay || 1})`,
      "rolling-months": `Reservar ${m} meses antes`,
      "rolling-days": `Abre ${d} dias antes`,
      "fixed-seasonal": `Abertura sazonal (${rule.releaseDay}/${rule.releaseMonth})`,
      "recommended-weeks": `Reservar ${w}–${w * 2} semanas antes`,
      walkup: "Sem reserva prévia"
    },
    fr: {
      "monthly-drop": `${m} mois avant (le ${rule.dropDay || 1})`,
      "rolling-months": `Réserver ${m} mois avant`,
      "rolling-days": `Ouvre ${d} jours avant`,
      "fixed-seasonal": `Ouverture saisonnière (${rule.releaseDay}/${rule.releaseMonth})`,
      "recommended-weeks": `Réserver ${w}–${w * 2} semaines avant`,
      walkup: "Sans réservation"
    },
    de: {
      "monthly-drop": `${m} Monate vorher (am ${rule.dropDay || 1}.)`,
      "rolling-months": `${m} Monate im Voraus buchen`,
      "rolling-days": `Öffnet ${d} Tage vorher`,
      "fixed-seasonal": `Saisonstart (${rule.releaseDay}.${rule.releaseMonth}.)`,
      "recommended-weeks": `${w}–${w * 2} Wochen vorher buchen`,
      walkup: "Keine Vorabbuchung nötig"
    },
    fil: {
      "monthly-drop": `${m} buwan bago (tuwing ika-${rule.dropDay || 1})`,
      "rolling-months": `Mag-book ${m} buwan bago`,
      "rolling-days": `Bukas ${d} araw bago`,
      "fixed-seasonal": `Seasonal open (${rule.releaseMonth}/${rule.releaseDay})`,
      "recommended-weeks": `Mag-book ${w}–${w * 2} linggo bago`,
      walkup: "Hindi kailangan ng permit"
    },
    vi: {
      "monthly-drop": `Mở trước ${m} tháng (ngày ${rule.dropDay || 1})`,
      "rolling-months": `Đặt trước ${m} tháng`,
      "rolling-days": `Mở bán trước ${d} ngày`,
      "fixed-seasonal": `Mở theo mùa (${rule.releaseDay}/${rule.releaseMonth})`,
      "recommended-weeks": `Nên đặt trước ${w}–${w * 2} tuần`,
      walkup: "Không cần đặt trước"
    }
  };

  return (templates[lang] && templates[lang][rule.type]) || fallbackEn || "";
}

export function localizeDestTagline(dest, lang = getLang()) {
  if (lang === "en") return dest.tagline;
  if (FLAGSHIP_COPY[dest.id]?.[lang]?.tagline) return FLAGSHIP_COPY[dest.id][lang].tagline;

  const season = localizeSeason(dest.bestSeason, lang);
  const urg = localizeUrgency(dest.attractions[0]?.bookingRule, dest.urgency, dest.urgencyLabel, lang);
  const templates = {
    "zh-CN": `${dest.state} 热门目的地 • ${urg} • 最佳季节：${season}`,
    ja: `${dest.state}の人気スポット • ${urg} • ベストシーズン：${season}`,
    ko: `${dest.state} 인기 여행지 • ${urg} • 추천 시즌: ${season}`,
    es: `Destino destacado en ${dest.state} • ${urg} • Mejor época: ${season}`,
    pt: `Destino em destaque em ${dest.state} • ${urg} • Melhor época: ${season}`,
    fr: `Destination phare (${dest.state}) • ${urg} • Meilleure saison : ${season}`,
    de: `Top-Ziel in ${dest.state} • ${urg} • Beste Zeit: ${season}`,
    fil: `Sikat na pasyalan sa ${dest.state} • ${urg} • Pinakamagandang panahon: ${season}`,
    vi: `Điểm đến nổi bật tại ${dest.state} • ${urg} • Mùa đẹp nhất: ${season}`
  };
  return templates[lang] || dest.tagline;
}

export function localizeDestOverview(dest, lang = getLang()) {
  if (lang === "en") return dest.overview;
  if (FLAGSHIP_COPY[dest.id]?.[lang]?.overview) return FLAGSHIP_COPY[dest.id][lang].overview;

  const locName = formatBilingualPlaceText(dest, lang);
  const season = localizeSeason(dest.bestSeason, lang);
  const urg = localizeUrgency(dest.attractions[0]?.bookingRule, dest.urgency, dest.urgencyLabel, lang);

  const templates = {
    "zh-CN": `${locName} 位于美国 ${dest.state}，最佳游览季节为 ${season}。核心预订节奏：${urg}。建议在下方选择出行日期并导出免费 .ICS 日历提醒，以免错过官方放票窗口。`,
    ja: `${locName}（米国${dest.state}州）のベストシーズンは ${season} です。予約の目安は「${urg}」。下のカレンダー計算機で出発日を入力し、無料の .ICS アラームを登録しておきましょう。`,
    ko: `${locName}(미국 ${dest.state})의 추천 방문 시기는 ${season}입니다. 핵심 예약 일정은 '${urg}'이며, 아래 계산기에서 무료 .ICS 캘린더 알람을 바로 저장할 수 있습니다.`,
    es: `${locName} (${dest.state}, EE. UU.) se disfruta mejor en ${season}. Regla clave de reserva: ${urg}. Usa la calculadora inferior para añadir un recordatorio .ICS gratuito.`,
    pt: `${locName} (${dest.state}, EUA) tem melhor época em ${season}. Regra principal de reserva: ${urg}. Use a calculadora abaixo para salvar seu alerta .ICS gratuito.`,
    fr: `${locName} (${dest.state}, États-Unis) se visite idéalement en ${season}. Règle clé : ${urg}. Utilisez le calculateur ci-dessous pour générer votre alerte .ICS gratuite.`,
    de: `${locName} (${dest.state}, USA) ist am schönsten in ${season}. Wichtigste Buchungsregel: ${urg}. Nutze den Rechner unten für deinen kostenlosen .ICS-Kalenderalarm.`,
    fil: `Ang ${locName} (${dest.state}, US) ay pinakamagandang bisitahin sa ${season}. Gabay sa booking: ${urg}. Gamitin ang calculator sa ibaba para sa libreng .ICS alarm.`,
    vi: `${locName} (${dest.state}, Mỹ) đẹp nhất vào ${season}. Quy tắc đặt vé chính: ${urg}. Hãy chọn ngày đi bên dưới để tải lịch nhắc .ICS miễn phí.`
  };
  return templates[lang] || dest.overview;
}

export function localizeAttractionFields(attr, dest, lang = getLang()) {
  if (lang === "en") {
    return {
      urgencyLabel: attr.urgencyLabel,
      summary: attr.summary,
      bookingWindow: attr.bookingWindow,
      bookingMethod: attr.bookingMethod,
      openingHours: attr.openingHours,
      priceHint: attr.priceHint,
      tips: attr.tips
    };
  }

  const urg = localizeUrgency(attr.bookingRule, attr.urgency, attr.urgencyLabel, lang);
  const clock = attr.bookingRule?.releaseHour != null
    ? `${attr.bookingRule.releaseHour % 12 === 0 ? 12 : attr.bookingRule.releaseHour % 12}:${String(attr.bookingRule.releaseMinute || 0).padStart(2, "0")} ${attr.bookingRule.releaseHour >= 12 ? "PM" : "AM"} ${attr.bookingRule.releaseTzLabel || ""}`.trim()
    : "";

  const winTemplates = {
    "zh-CN": `${urg}${clock ? `（官方放票时间：${clock}）` : ""}。可使用下方计算器精准倒推抢票日期。`,
    ja: `${urg}${clock ? `（公式発売時刻：${clock}）` : ""}。下の計算機で具体的なアラーム日を確認できます。`,
    ko: `${urg}${clock ? ` (공식 오픈 시간: ${clock})` : ""}. 아래 계산기로 정확한 알람 날짜를 확인하세요.`,
    es: `${urg}${clock ? ` (hora oficial: ${clock})` : ""}. Usa la calculadora inferior para fijar tu alarma.`,
    pt: `${urg}${clock ? ` (horário oficial: ${clock})` : ""}. Use a calculadora abaixo para gerar seu alerta.`,
    fr: `${urg}${clock ? ` (heure officielle : ${clock})` : ""}. Utilisez le calculateur ci-dessous pour votre alerte.`,
    de: `${urg}${clock ? ` (offizielle Zeit: ${clock})` : ""}. Nutze den Rechner unten für dein genaues Datum.`,
    fil: `${urg}${clock ? ` (opisyal na oras: ${clock})` : ""}. Gamitin ang calculator sa ibaba para sa eksaktong alarm.`,
    vi: `${urg}${clock ? ` (giờ mở bán chính thức: ${clock})` : ""}. Dùng công cụ bên dưới để tính ngày nhắc lịch.`
  };

  // Preserve official portal names while translating surrounding context
  const methodTemplates = {
    "zh-CN": `通过官方渠道预订：${attr.bookingMethod}`,
    ja: `公式予約窓口：${attr.bookingMethod}`,
    ko: `공식 예약 채널: ${attr.bookingMethod}`,
    es: `Reserva oficial vía: ${attr.bookingMethod}`,
    pt: `Reserva oficial via: ${attr.bookingMethod}`,
    fr: `Réservation officielle via : ${attr.bookingMethod}`,
    de: `Offizielle Buchung über: ${attr.bookingMethod}`,
    fil: `Opisyal na booking sa: ${attr.bookingMethod}`,
    vi: `Đặt vé chính thức qua: ${attr.bookingMethod}`
  };

  const hoursReplace = {
    "zh-CN": [
      [/Open 24 hours daily/gi, "全天 24 小时开放"],
      [/seasonal road & visitor center hours apply/gi, "道路及游客中心按季节开放"],
      [/Daily/gi, "每日"],
      [/Closed Wednesdays/gi, "每周三闭馆"],
      [/Closed Tuesdays/gi, "每周二闭馆"],
      [/Closed Mondays/gi, "每周一闭馆"],
      [/Seasonal/gi, "季节性开放"],
      [/Sunrise to sunset/gi, "日出至日落"]
    ],
    ja: [
      [/Open 24 hours daily/gi, "24時間開放"],
      [/seasonal road & visitor center hours apply/gi, "道路・ビジターセンターは季節営業"],
      [/Daily/gi, "毎日"],
      [/Closed Wednesdays/gi, "水曜休館"],
      [/Closed Tuesdays/gi, "火曜休館"],
      [/Closed Mondays/gi, "月曜休館"],
      [/Seasonal/gi, "季節営業"]
    ],
    ko: [
      [/Open 24 hours daily/gi, "연중 24시간 개방"],
      [/seasonal road & visitor center hours apply/gi, "도로 및 방문자 센터는 계절별 운영"],
      [/Daily/gi, "매일"],
      [/Closed Wednesdays/gi, "매주 수요일 휴관"],
      [/Closed Tuesdays/gi, "매주 화요일 휴관"],
      [/Closed Mondays/gi, "매주 월요일 휴관"],
      [/Seasonal/gi, "시즌 운영"]
    ],
    es: [[/Open 24 hours daily/gi, "Abierto 24 horas"], [/Daily/gi, "Todos los días"], [/Seasonal/gi, "De temporada"]],
    pt: [[/Open 24 hours daily/gi, "Aberto 24 horas"], [/Daily/gi, "Diariamente"], [/Seasonal/gi, "Sazonal"]],
    fr: [[/Open 24 hours daily/gi, "Ouvert 24h/24"], [/Daily/gi, "Tous les jours"], [/Seasonal/gi, "Saisonnier"]],
    de: [[/Open 24 hours daily/gi, "Täglich 24 Stunden geöffnet"], [/Daily/gi, "Täglich"], [/Seasonal/gi, "Saisonal"]],
    fil: [[/Open 24 hours daily/gi, "Bukas 24 oras araw-araw"], [/Daily/gi, "Araw-araw"]],
    vi: [[/Open 24 hours daily/gi, "Mở cửa 24/24 hàng ngày"], [/Daily/gi, "Hàng ngày"], [/Seasonal/gi, "Theo mùa"]]
  };

  let hours = attr.openingHours || "";
  (hoursReplace[lang] || []).forEach(([re, rep]) => {
    hours = hours.replace(re, rep);
  });

  const priceReplace = {
    "zh-CN": [
      [/FREE/g, "免费"],
      [/\/vehicle/gi, "/车"],
      [/\/adult/gi, "/成人"],
      [/\/person/gi, "/人"],
      [/\/night/gi, "/晚"],
      [/America the Beautiful Pass/gi, "美国国家公园年票 (America the Beautiful Pass)"]
    ],
    ja: [[/FREE/g, "無料"], [/\/vehicle/gi, "/車1台"], [/\/adult/gi, "/大人"], [/\/person/gi, "/名"], [/\/night/gi, "/泊"]],
    ko: [[/FREE/g, "무료"], [/\/vehicle/gi, "/차량 1대"], [/\/adult/gi, "/성인"], [/\/person/gi, "/인"], [/\/night/gi, "/박"]],
    es: [[/FREE/g, "GRATIS"], [/\/vehicle/gi, "/vehículo"], [/\/adult/gi, "/adulto"], [/\/person/gi, "/persona"], [/\/night/gi, "/noche"]],
    pt: [[/FREE/g, "GRÁTIS"], [/\/vehicle/gi, "/veículo"], [/\/adult/gi, "/adulto"], [/\/person/gi, "/pessoa"], [/\/night/gi, "/noite"]],
    fr: [[/FREE/g, "GRATUIT"], [/\/vehicle/gi, "/véhicule"], [/\/adult/gi, "/adulte"], [/\/person/gi, "/personne"], [/\/night/gi, "/nuit"]],
    de: [[/FREE/g, "KOSTENLOS"], [/\/vehicle/gi, "/Fahrzeug"], [/\/adult/gi, "/Erwachsener"], [/\/person/gi, "/Person"], [/\/night/gi, "/Nacht"]],
    fil: [[/FREE/g, "LIBRE"]],
    vi: [[/FREE/g, "MIỄN PHÍ"], [/\/vehicle/gi, "/xe"], [/\/adult/gi, "/người lớn"], [/\/person/gi, "/người"], [/\/night/gi, "/đêm"]]
  };

  let price = attr.priceHint || "";
  (priceReplace[lang] || []).forEach(([re, rep]) => {
    price = price.replace(re, rep);
  });

  const locAttrName = formatBilingualAttrText(attr, dest, lang);
  const summaryTemplates = {
    "zh-CN": `${locAttrName} 的官方核心预订指南。请留意放票时区与提前量（${urg}），直接通过官方入口购票可避免第三方高额加价。`,
    ja: `${locAttrName} の公式予約ガイド。発売タイミング（${urg}）と現地時差を確認し、公式サイトから直接予約するのが確実です。`,
    ko: `${locAttrName} 공식 예약 가이드입니다. 예약 시점(${urg})과 현지 시간대를 확인하고 공식 포털에서 직접 예매하세요.`,
    es: `Guía oficial de reserva para ${locAttrName}. Revisa la ventana recomendada (${urg}) y reserva siempre en el portal oficial.`,
    pt: `Guia oficial de reserva para ${locAttrName}. Confira a janela recomendada (${urg}) e reserve diretamente no portal oficial.`,
    fr: `Guide officiel de réservation pour ${locAttrName}. Vérifiez la fenêtre recommandée (${urg}) et réservez sur le portail officiel.`,
    de: `Offizieller Buchungsguide für ${locAttrName}. Beachte das Buchungsfenster (${urg}) und buche direkt über das offizielle Portal.`,
    fil: `Opisyal na gabay sa pag-book para sa ${locAttrName}. Sundin ang booking window (${urg}) sa opisyal na website.`,
    vi: `Hướng dẫn đặt vé chính thức cho ${locAttrName}. Lưu ý khung giờ mở bán (${urg}) và đặt trực tiếp trên cổng chính thức.`
  };

  const localizedTips = {
    "zh-CN": [
      `请提前 5–10 分钟登录官方网站（${attr.bookingMethod}）并保存好支付方式，热门时段常在开售数分钟内售罄。`,
      `出行前 48 小时务必复查官网天气、封路或临时维护通知。`
    ],
    ja: [
      `発売時刻の5〜10分前には公式サイト（${attr.bookingMethod}）へログインして待機するのがおすすめです。`,
      `出発48時間前に道路規制・天候・営業時間の最新情報を公式サイトで確認してください。`
    ],
    ko: [
      `오픈 5~10분 전 공식 사이트(${attr.bookingMethod})에 미리 로그인해 두면 인기 시간대 예매 확률이 높아집니다.`,
      `방문 48시간 전 날씨 및 도로 통제 공지를 반드시 확인하세요.`
    ],
    es: [
      `Inicia sesión 5–10 minutos antes en el portal oficial (${attr.bookingMethod}) para asegurar los mejores horarios.`,
      `Confirma clima, accesos y horarios 48 horas antes de tu visita.`
    ],
    pt: [
      `Faça login 5–10 minutos antes no portal oficial (${attr.bookingMethod}) para garantir os horários mais concorridos.`,
      `Verifique clima, estradas e horários 48 horas antes do passeio.`
    ],
    fr: [
      `Connectez-vous 5 à 10 minutes avant l'ouverture sur le portail officiel (${attr.bookingMethod}).`,
      `Vérifiez la météo, les routes et les horaires 48 heures avant votre visite.`
    ],
    de: [
      `Logge dich 5–10 Minuten vor Freigabe im offiziellen Portal (${attr.bookingMethod}) ein.`,
      `Prüfe 48 Stunden vorher Wetter, Straßensperrungen und aktuelle Öffnungszeiten.`
    ],
    fil: [
      `Mag-log in 5–10 minuto bago magbukas ang slot sa opisyal na portal (${attr.bookingMethod}).`,
      `Suriin ang lagay ng panahon at anunsyo 48 oras bago ang biyahe.`
    ],
    vi: [
      `Đăng nhập trước 5–10 phút trên cổng chính thức (${attr.bookingMethod}) để tăng cơ hội giữ khung giờ đẹp.`,
      `Kiểm tra thời tiết và thông báo đóng đường trước chuyến đi 48 giờ.`
    ]
  };

  return {
    urgencyLabel: urg,
    summary: summaryTemplates[lang] || attr.summary,
    bookingWindow: winTemplates[lang] || attr.bookingWindow,
    bookingMethod: methodTemplates[lang] || attr.bookingMethod,
    openingHours: hours,
    priceHint: price,
    tips: localizedTips[lang] || attr.tips
  };
}

/* ======================== 4. LOCALIZED INFO PAGES ======================== */
export function getLocalizedInfoPage(type, lang = getLang()) {
  const pages = {
    en: {
      about: {
        title: "About TripWindow USA",
        body: `<p>TripWindow USA is an independent, 100% free travel timing directory covering all 63 US National Parks and 20 major American cities. Our mission is simple: help travelers lock in official lodging, campground, timed-entry, and landmark reservations before they sell out.</p>
               <p>Every destination links directly to official government or venue portals and provides a free browser-based .ICS calendar reminder generator.</p>`
      },
      privacy: {
        title: "Privacy Policy",
        body: `<p>TripWindow USA is a privacy-first static website with zero ads and zero tracking cookies. Your travel dates, recently viewed destinations, language preferences, and .ICS calendar files are processed 100% locally in your browser.</p>
               <p>High-resolution destination photos are fetched via Wikipedia's public MediaWiki API (Wikimedia Commons) and cached locally for faster loads.</p>`
      },
      terms: {
        title: "Terms of Use",
        body: `<p>TripWindow USA is provided for informational and trip-planning purposes only. National park timed-entry rules, lottery windows, road closures, and venue hours can change without notice.</p>
               <p>Always confirm final policies and fees directly on the official NPS.gov, Recreation.gov, or venue website before booking travel.</p>`
      }
    },
    "zh-CN": {
      about: {
        title: "关于 TripWindow USA",
        body: `<p>TripWindow USA 是一个独立、完全免费且无广告的美国旅行预订时间指南，完整收录全美 63 个国家公园与 20 座热门旅游城市。</p>
               <p>每个目的地都直接链接至美国政府或景点官方订票网站，并提供免费的本地 .ICS 日历放票提醒生成工具。</p>`
      },
      privacy: {
        title: "隐私政策",
        body: `<p>TripWindow USA 是一款隐私优先的纯静态网站，无广告、无追踪 Cookie。你的出行日期、最近浏览记录、语言选择及 .ICS 日历文件均在浏览器本地完成处理。</p>
               <p>高清景点实景图片通过维基百科公开 MediaWiki API（Wikimedia Commons）加载并缓存于本地以提升访问速度。</p>`
      },
      terms: {
        title: "使用条款",
        body: `<p>TripWindow USA 仅作旅行规划参考。美国国家公园分时入园政策、抽签窗口、道路开放状态与场馆营业时间可能随时调整。</p>
               <p>请在最终预订前务必以 NPS.gov、Recreation.gov 或各景点官方网站最新公告为准。</p>`
      }
    }
  };

  if (pages[lang]?.[type]) return pages[lang][type];

  // Clean fallback in target language for es, ja, pt, ko, fr, de, fil, vi
  const titleMap = { about: t("about"), privacy: t("privacy"), terms: t("terms") };
  return {
    title: titleMap[type] || pages.en.about.title,
    body: `<p>${t("heroSubtitle")}</p><p>${t("footerNote")}</p>`
  };
}
