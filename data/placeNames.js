// Bilingual Place Names for All 83 US Destinations (20 Cities + 63 National Parks) & Key Attractions
// Non-English UI displays: "<Localized Name> (<English Name>)" whenever they differ.

export const PARK_PREFIX = {
  "zh-CN": { suffix: "国家公园" },
  ja: { suffix: "国立公園" },
  ko: { suffix: " 국립공원" },
  es: { prefix: "Parque Nacional " },
  pt: { prefix: "Parque Nacional " },
  fr: { prefix: "Parc national " },
  de: { suffix: "-Nationalpark" },
  fil: { prefix: "Pambansang Parke ng " },
  vi: { prefix: "Công viên Quốc gia " }
};

// Explicit localized names by destination ID
export const DEST_NAMES = {
  // ===== 20 US CITIES =====
  "new-york-city": {
    "zh-CN": "纽约市", ja: "ニューヨーク市", ko: "뉴욕시",
    es: "Nueva York", pt: "Nova York", fr: "New York", de: "New York City", fil: "Lungsod ng New York", vi: "Thành phố New York"
  },
  "washington-dc": {
    "zh-CN": "华盛顿特区", ja: "ワシントンD.C.", ko: "워싱턴 D.C.",
    es: "Washington D. C.", pt: "Washington, D.C.", fr: "Washington D.C.", de: "Washington, D.C.", fil: "Washington, D.C.", vi: "Washington, D.C."
  },
  boston: {
    "zh-CN": "波士顿", ja: "ボストン", ko: "보스턴"
  },
  philadelphia: {
    "zh-CN": "费城", ja: "フィラデルフィア", ko: "필라델피아",
    es: "Filadelfia", pt: "Filadélfia", fr: "Philadelphie", de: "Philadelphia", fil: "Philadelphia", vi: "Philadelphia"
  },
  chicago: {
    "zh-CN": "芝加哥", ja: "シカゴ", ko: "시카고"
  },
  minneapolis: {
    "zh-CN": "明尼阿波利斯与圣保罗", ja: "ミネアポリス＆セントポール", ko: "미니애폴리스 & 세인트폴",
    es: "Mineápolis y Saint Paul", pt: "Minneapolis e Saint Paul", fr: "Minneapolis et Saint Paul", de: "Minneapolis & St. Paul", vi: "Minneapolis & St. Paul"
  },
  "san-francisco": {
    "zh-CN": "旧金山与蒙特雷湾", ja: "サンフランシスコ＆モントレー湾", ko: "샌프란시스코 & 몬터레이 베이",
    es: "San Francisco y Bahía de Monterrey", pt: "São Francisco e Baía de Monterey", fr: "San Francisco et baie de Monterey", de: "San Francisco & Monterey Bay", vi: "San Francisco & Vịnh Monterey"
  },
  "los-angeles": {
    "zh-CN": "洛杉矶", ja: "ロサンゼルス", ko: "로스앤젤레스",
    es: "Los Ángeles", pt: "Los Angeles"
  },
  "san-diego": {
    "zh-CN": "圣地亚哥", ja: "サンディエゴ", ko: "샌디에이고"
  },
  seattle: {
    "zh-CN": "西雅图", ja: "シアトル", ko: "시애틀"
  },
  portland: {
    "zh-CN": "波特兰与哥伦比亚河谷", ja: "ポートランド＆コロンビア川渓谷", ko: "포틀랜드 & 컬럼비아강 협곡",
    es: "Portland y Garganta del Río Columbia", pt: "Portland e Garganta do Rio Columbia", fr: "Portland et gorges du Columbia", de: "Portland & Columbia River Gorge", vi: "Portland & Hẻm núi Sông Columbia"
  },
  "antelope-canyon": {
    "zh-CN": "佩吉与羚羊谷", ja: "ペイジ＆アンテロープキャニオン", ko: "페이지 & 앤텔로프 캐년",
    es: "Page y Cañón del Antílope", pt: "Page e Antelope Canyon", fr: "Page et Antelope Canyon", de: "Page & Antelope Canyon", fil: "Page at Antelope Canyon", vi: "Page & Hẻm núi Antelope"
  },
  "las-vegas": {
    "zh-CN": "拉斯维加斯与红岩峡谷", ja: "ラスベガス＆レッドロック", ko: "라스베이거스 & 레드록",
    es: "Las Vegas y Red Rock", pt: "Las Vegas e Red Rock", fr: "Las Vegas et Red Rock", de: "Las Vegas & Red Rock", vi: "Las Vegas & Red Rock"
  },
  denver: {
    "zh-CN": "丹佛与科罗拉多前岭", ja: "デンバー＆フロントレンジ", ko: "덴버 & 콜로라도 프런트레인지",
    es: "Denver y Colorado Front Range", pt: "Denver e Colorado Front Range", fr: "Denver et Colorado Front Range", de: "Denver & Colorado Front Range", vi: "Denver & Dãy Front Range"
  },
  atlanta: {
    "zh-CN": "亚特兰大", ja: "アトランタ", ko: "애틀랜타"
  },
  "orlando-space-coast": {
    "zh-CN": "奥兰多与太空海岸", ja: "オーランド＆スペースコースト", ko: "올랜도 & 스페이스 코스트",
    es: "Orlando y Costa Espacial", pt: "Orlando e Costa Espacial", fr: "Orlando et Space Coast", de: "Orlando & Space Coast", vi: "Orlando & Bờ biển Vũ trụ"
  },
  miami: {
    "zh-CN": "迈阿密与基韦斯特", ja: "マイアミ＆キーウェスト", ko: "마이애미 & 키웨스트",
    es: "Miami y Cayo Hueso", pt: "Miami e Key West", fr: "Miami et Key West", de: "Miami & Key West", vi: "Miami & Key West"
  },
  "new-orleans": {
    "zh-CN": "新奥尔良", ja: "ニューオーリンズ", ko: "뉴올리언스",
    es: "Nueva Orleans", pt: "Nova Orleans", fr: "La Nouvelle-Orléans", de: "New Orleans", vi: "New Orleans"
  },
  "savannah-charleston": {
    "zh-CN": "萨凡纳与查尔斯顿", ja: "サバンナ＆チャールストン", ko: "사바나 & 찰스턴",
    es: "Savannah y Charleston", pt: "Savannah e Charleston", fr: "Savannah et Charleston", de: "Savannah & Charleston", vi: "Savannah & Charleston"
  },
  honolulu: {
    "zh-CN": "檀香山（夏威夷瓦胡岛）", ja: "ホノルル（オアフ島）", ko: "호놀룰루 (하와이 오아후)",
    es: "Honolulu (Oahu, Hawái)", pt: "Honolulu (Oahu, Havaí)", fr: "Honolulu (Oahu, Hawaï)", de: "Honolulu (Oahu, Hawaii)", fil: "Honolulu (Oahu, Hawaii)", vi: "Honolulu (Oahu, Hawaii)"
  },

  // ===== ALL 63 US NATIONAL PARKS =====
  acadia: { "zh-CN": "阿卡迪亚国家公园", ja: "アーカディア国立公園", ko: "아카디아 국립공원" },
  "american-samoa": { "zh-CN": "美属萨摩亚国家公园", ja: "アメリカ領サモア国立公園", ko: "아메리칸사모아 국립공원", es: "Parque Nacional de Samoa Americana", pt: "Parque Nacional da Samoa Americana", fr: "Parc national des Samoa américaines", de: "Nationalpark von Amerikanisch-Samoa", vi: "Công viên Quốc gia Samoa thuộc Mỹ" },
  arches: { "zh-CN": "拱门国家公园", ja: "アーチーズ国立公園", ko: "아치스 국립공원" },
  badlands: { "zh-CN": "恶地国家公园", ja: "バッドランズ国立公園", ko: "배드랜즈 국립공원" },
  "big-bend": { "zh-CN": "大弯国家公园", ja: "ビッグベンド国立公園", ko: "빅벤드 국립공원" },
  biscayne: { "zh-CN": "比斯坎国家公园", ja: "ビスケーン国立公園", ko: "비스케인 국립공원" },
  "black-canyon": { "zh-CN": "甘尼逊黑峡谷国家公园", ja: "ブラックキャニオン国立公園", ko: "블랙캐년 국립공원" },
  "bryce-canyon": { "zh-CN": "布莱斯峡谷国家公园", ja: "ブライスキャニオン国立公園", ko: "브라이스캐년 국립공원" },
  canyonlands: { "zh-CN": "峡谷地国家公园", ja: "キャニオンランズ国立公園", ko: "캐년랜즈 국립공원" },
  "capitol-reef": { "zh-CN": "圆顶礁国家公园", ja: "キャピトルリーフ国立公園", ko: "캐피톨리프 국립공원" },
  "carlsbad-caverns": { "zh-CN": "卡尔斯巴德洞窟国家公园", ja: "カールズバッド洞窟群国立公園", ko: "칼즈배드 동굴 국립공원" },
  "channel-islands": { "zh-CN": "海峡群岛国家公园", ja: "チャネル諸島国立公園", ko: "채널제도 국립공원" },
  congaree: { "zh-CN": "康加里国家公园", ja: "コンガリー国立公園", ko: "콩가리 국립공원" },
  "crater-lake": { "zh-CN": "火山口湖国家公园", ja: "クレーターレイク国立公園", ko: "크레이터 레이크 국립공원" },
  "cuyahoga-valley": { "zh-CN": "凯霍加谷国家公园", ja: "カイヤホガバレー国立公園", ko: "쿠야호가 밸리 국립공원" },
  "death-valley": { "zh-CN": "死亡谷国家公园", ja: "デスバレー国立公園", ko: "데스밸리 국립공원", es: "Parque Nacional del Valle de la Muerte", pt: "Parque Nacional do Vale da Morte", fr: "Parc national de la Vallée de la Mort", de: "Death-Valley-Nationalpark", vi: "Công viên Quốc gia Thung lũng Chết" },
  denali: { "zh-CN": "迪纳利国家公园", ja: "デナリ国立公園", ko: "데날리 국립공원" },
  "dry-tortugas": { "zh-CN": "干龟岛国家公园", ja: "ドライ・トートゥガス国立公園", ko: "드라이 토르투가스 국립공원" },
  everglades: { "zh-CN": "大沼泽地国家公园", ja: "エバーグレーズ国立公園", ko: "에버글레이즈 국립공원" },
  "gates-of-the-arctic": { "zh-CN": "北极门国家公园", ja: "ゲイツ・オブ・ジ・アークティック国立公園", ko: "게이츠 오브 디 아크틱 국립공원" },
  "gateway-arch": { "zh-CN": "大拱门国家公园", ja: "ゲートウェイ・アーチ国立公園", ko: "게이트웨이 아치 국립공원" },
  glacier: { "zh-CN": "冰川国家公园", ja: "グレーシャー国立公園", ko: "글레이셔 국립공원" },
  "glacier-bay": { "zh-CN": "冰川湾国家公园", ja: "グレーシャーベイ国立公園", ko: "글레이셔 베이 국립공원" },
  "grand-canyon": { "zh-CN": "大峡谷国家公园", ja: "グランドキャニオン国立公園", ko: "그랜드 캐년 국립공원", es: "Parque Nacional del Gran Cañón", pt: "Parque Nacional do Grand Canyon", fr: "Parc national du Grand Canyon", de: "Grand-Canyon-Nationalpark", vi: "Công viên Quốc gia Grand Canyon" },
  "grand-teton": { "zh-CN": "大提顿国家公园", ja: "グランドティトン国立公園", ko: "그랜드 티턴 국립공원" },
  "great-basin": { "zh-CN": "大盆地国家公园", ja: "グレートベースン国立公園", ko: "그레이트베이슨 국립공원" },
  "great-sand-dunes": { "zh-CN": "大沙丘国家公园", ja: "グレートサンドデューンズ国立公園", ko: "그레이트 샌드 듄스 국립공원" },
  "great-smoky-mountains": { "zh-CN": "大雾山国家公园", ja: "グレートスモーキー山脈国立公園", ko: "그레이트 스모키 산맥 국립공원", es: "Parque Nacional de las Grandes Montañas Humeantes", fr: "Parc national des Great Smoky Mountains" },
  "guadalupe-mountains": { "zh-CN": "瓜达卢佩山国家公园", ja: "グアダルーペ山脈国立公園", ko: "과달루페 산맥 국립공원" },
  haleakala: { "zh-CN": "哈雷阿卡拉国家公园", ja: "ハレアカラ国立公園", ko: "할레아칼라 국립공원" },
  "hawaii-volcanoes": { "zh-CN": "夏威夷火山国家公园", ja: "ハワイ火山国立公園", ko: "하와이 화산 국립공원", es: "Parque Nacional de los Volcanes de Hawái", pt: "Parque Nacional dos Vulcões do Havaí", fr: "Parc national des volcans d'Hawaï", de: "Hawaii-Volcanoes-Nationalpark", vi: "Công viên Quốc gia Núi lửa Hawaii" },
  "hot-springs": { "zh-CN": "温泉国家公园", ja: "ホットスプリングス国立公園", ko: "핫스프링스 국립공원" },
  "indiana-dunes": { "zh-CN": "印第安纳沙丘国家公园", ja: "インディアナ・デューンズ国立公園", ko: "인디애나 듄스 국립공원" },
  "isle-royale": { "zh-CN": "罗亚尔岛国家公园", ja: "アイルロイヤル国立公園", ko: "아일 로얄 국립공원" },
  "joshua-tree": { "zh-CN": "约书亚树国家公园", ja: "ジョシュアツリー国立公園", ko: "조슈아 트리 국립공원" },
  katmai: { "zh-CN": "卡特迈国家公园", ja: "カトマイ国立公園", ko: "카트마이 국립공원" },
  "kenai-fjords": { "zh-CN": "基奈峡湾国家公园", ja: "キーナイフィヨルド国立公園", ko: "키나이 피요르드 국립공원" },
  "kings-canyon": { "zh-CN": "国王峡谷国家公园", ja: "キングスキャニオン国立公園", ko: "킹스 캐년 국립공원" },
  "kobuk-valley": { "zh-CN": "科伯克谷国家公园", ja: "コバックバレー国立公園", ko: "코벅 밸리 국립공원" },
  "lake-clark": { "zh-CN": "克拉克湖国家公园", ja: "レイク・クラーク国立公園", ko: "레이크 클라크 국립공원" },
  "lassen-volcanic": { "zh-CN": "拉森火山国家公园", ja: "ラッセン火山国立公園", ko: "라센 화산 국립공원" },
  "mammoth-cave": { "zh-CN": "猛犸洞国家公园", ja: "マンモス・ケーブ国立公園", ko: "매머드 동굴 국립공원" },
  "mesa-verde": { "zh-CN": "梅萨维德国家公园", ja: "メサベルデ国立公園", ko: "메사 베르데 국립공원" },
  "mount-rainier": { "zh-CN": "雷尼尔山国家公园", ja: "レーニア山国立公園", ko: "레이니어산 국립공원" },
  "new-river-gorge": { "zh-CN": "新河峡谷国家公园", ja: "ニューリバーゴージ国立公園", ko: "뉴리버 고지 국립공원" },
  "north-cascades": { "zh-CN": "北喀斯喀特国家公园", ja: "ノースカスケード国立公園", ko: "노스 캐스케이즈 국립공원" },
  olympic: { "zh-CN": "奥林匹克国家公园", ja: "オリンピック国立公園", ko: "올림픽 국립공원" },
  "petrified-forest": { "zh-CN": "石化林国家公园", ja: "化石の森国立公園", ko: "페트리파이드 포레스트 국립공원" },
  pinnacles: { "zh-CN": "尖顶国家公园", ja: "ピナクルズ国立公園", ko: "피너클스 국립공원" },
  redwood: { "zh-CN": "红木国家公园", ja: "レッドウッド国立公園", ko: "레드우드 국립공원" },
  "rocky-mountain": { "zh-CN": "落基山国家公园", ja: "ロッキーマウンテン国立公園", ko: "로키산맥 국립공원", es: "Parque Nacional de las Montañas Rocosas", pt: "Parque Nacional das Montanhas Rochosas", fr: "Parc national des Rocheuses", de: "Rocky-Mountain-Nationalpark" },
  saguaro: { "zh-CN": "仙人掌国家公园", ja: "サワロ国立公園", ko: "사구아로 국립공원" },
  sequoia: { "zh-CN": "红杉国家公园", ja: "セコイア国立公園", ko: "세쿼이아 국립공원" },
  shenandoah: { "zh-CN": "仙纳度国家公园", ja: "シェナンドー国立公園", ko: "셰넌도어 국립공원" },
  "theodore-roosevelt": { "zh-CN": "西奥多·罗斯福国家公园", ja: "セオドア・ルーズベルト国立公園", ko: "시어도어 루스벨트 국립공원" },
  "virgin-islands": { "zh-CN": "维尔京群岛国家公园", ja: "ヴァージン諸島国立公園", ko: "버진아일랜드 국립공원", es: "Parque Nacional de las Islas Vírgenes", pt: "Parque Nacional das Ilhas Virgens", fr: "Parc national des Îles Vierges", de: "Virgin-Islands-Nationalpark" },
  voyageurs: { "zh-CN": "探险家国家公园", ja: "ボエジャーズ国立公園", ko: "보이저스 국립공원" },
  "white-sands": { "zh-CN": "白沙国家公园", ja: "ホワイトサンズ国立公園", ko: "화이트 샌즈 국립공원" },
  "wind-cave": { "zh-CN": "风洞国家公园", ja: "ウィンドケーブ国立公園", ko: "윈드 동굴 국립공원" },
  "wrangell-st-elias": { "zh-CN": "朗格尔-圣伊莱亚斯国家公园", ja: "ランゲル・セントイライアス国立公園", ko: "랭겔 세인트엘리아스 국립공원" },
  yellowstone: { "zh-CN": "黄石国家公园", ja: "イエローストーン国立公園", ko: "옐로스톤 국립공원" },
  yosemite: { "zh-CN": "优胜美地国家公园", ja: "ヨセミテ国立公園", ko: "요세미티 국립공원" },
  zion: { "zh-CN": "锡安国家公园", ja: "ザイオン国立公園", ko: "자이언 국립공원" }
};

// Localized names for key attractions & landmarks (shown bilingually with English)
export const ATTR_NAMES = {
  "statue-of-liberty": {
    "zh-CN": "自由女神像（皇冠与基座预约）", ja: "自由の女神（クラウン＆台座予約）", ko: "자유의 여신상 (왕관 및 받침대 예약)",
    es: "Estatua de la Libertad (Corona y Pedestal)", pt: "Estátua da Liberdade (Coroa e Pedestal)", fr: "Statue de la Liberté (Couronne et Piédestal)", de: "Freiheitsstatue (Krone & Sockel)", fil: "Statue of Liberty (Crown at Pedestal)", vi: "Tượng Nữ thần Tự do (Vương miện & Bệ tượng)"
  },
  "empire-state-building": {
    "zh-CN": "帝国大厦（86层与102层观景台）", ja: "エンパイア・ステート・ビルディング", ko: "엠파이어 스테이트 빌딩",
    es: "Edificio Empire State", pt: "Empire State Building", fr: "Empire State Building", de: "Empire State Building", vi: "Tòa nhà Empire State"
  },
  "the-met": {
    "zh-CN": "大都会艺术博物馆", ja: "メトロポリタン美術館", ko: "메트로폴리탄 미술관",
    es: "Museo Metropolitano de Arte (The Met)", pt: "Museu Metropolitano de Arte (The Met)", fr: "Metropolitan Museum of Art (The Met)", de: "Metropolitan Museum of Art", vi: "Bảo tàng Nghệ thuật Metropolitan (The Met)"
  },
  "smithsonian-air-space": {
    "zh-CN": "史密森尼国家航空航天博物馆", ja: "スミソニアン国立航空宇宙博物館", ko: "스미스소니언 국립 항공우주박물관",
    es: "Museo Nacional del Aire y el Espacio", pt: "Museu Nacional do Ar e Espaço", fr: "Musée national de l'Air et de l'Espace", de: "National Air and Space Museum", vi: "Bảo tàng Hàng không và Vũ trụ Quốc gia"
  },
  "washington-monument": {
    "zh-CN": "华盛顿纪念碑登顶", ja: "ワシントン記念塔", ko: "워싱턴 기념탑",
    es: "Monumento a Washington", pt: "Monumento a Washington", fr: "Washington Monument", de: "Washington Monument", vi: "Đài tưởng niệm Washington"
  },
  "chicago-river-tour": {
    "zh-CN": "芝加哥河建筑游船（CAC 官方）", ja: "シカゴ川建築クルーズ", ko: "시카고 강 건축 보트 투어",
    es: "Crucero de Arquitectura por el Río Chicago", pt: "Passeio de Arquitetura no Rio Chicago", fr: "Croisière d'architecture sur la rivière Chicago", de: "Chicago River Architektur-Bootstour", vi: "Du thuyền Kiến trúc Sông Chicago"
  },
  "art-institute-chicago": {
    "zh-CN": "芝加哥艺术博物馆", ja: "シカゴ美術館", ko: "시카고 미술관",
    es: "Instituto de Arte de Chicago", pt: "Instituto de Arte de Chicago", fr: "Art Institute of Chicago", de: "Art Institute of Chicago", vi: "Viện Nghệ thuật Chicago"
  },
  "skydeck-chicago": {
    "zh-CN": "芝加哥威利斯大厦玻璃观景台", ja: "スカイデッキ・シカゴ（ウィリス・タワー）", ko: "스카이덱 시카고 (윌리스 타워)",
    es: "Skydeck Chicago (Torre Willis)", pt: "Skydeck Chicago (Willis Tower)", fr: "Skydeck Chicago (Willis Tower)", de: "Skydeck Chicago (Willis Tower)", vi: "Đài quan sát Skydeck Chicago"
  },
  "alcatraz-island": {
    "zh-CN": "恶魔岛（日游与夜游船票）", ja: "アルカトラズ島（デイ＆ナイトツアー）", ko: "알카트라즈 섬 (주간 및 야간 투어)",
    es: "Isla de Alcatraz", pt: "Ilha de Alcatraz", fr: "Île d'Alcatraz", de: "Alcatraz-Insel", vi: "Đảo Alcatraz"
  },
  "monterey-bay-aquarium": {
    "zh-CN": "蒙特雷湾水族馆", ja: "モントレーベイ水族館", ko: "몬터레이 베이 수족관",
    es: "Acuario de la Bahía de Monterrey", pt: "Aquário da Baía de Monterey", fr: "Aquarium de la baie de Monterey", de: "Monterey Bay Aquarium", vi: "Thủy cung Vịnh Monterey"
  },
  "space-needle": {
    "zh-CN": "太空针塔与奇胡利玻璃花园", ja: "スペースニードル＆チフーリ・ガーデン", ko: "스페이스 니들 & 치훌리 가든",
    es: "Space Needle y Jardín de Vidrio Chihuly", pt: "Space Needle e Jardim Chihuly", fr: "Space Needle et Chihuly Garden", de: "Space Needle & Chihuly Garden", vi: "Tháp Space Needle & Vườn thủy tinh Chihuly"
  },
  "seattle-aquarium": {
    "zh-CN": "西雅图水族馆与飞行博物馆", ja: "シアトル水族館＆航空博物館", ko: "시애틀 수족관 & 항공 박물관",
    es: "Acuario de Seattle", pt: "Aquário de Seattle", fr: "Aquarium de Seattle", de: "Seattle Aquarium", vi: "Thủy cung Seattle"
  },
  "antelope-canyon-tour": {
    "zh-CN": "上/下羚羊谷纳瓦霍向导团", ja: "アッパー＆ロウワー・アンテロープキャニオン", ko: "어퍼 & 로어 앤텔로프 캐년 투어",
    es: "Tour Guiado al Cañón del Antílope", pt: "Tour Guiado no Antelope Canyon", fr: "Visite guidée d'Antelope Canyon", de: "Geführte Antelope-Canyon-Tour", vi: "Tour Hướng dẫn Hẻm núi Antelope"
  },
  "horseshoe-bend": {
    "zh-CN": "马蹄湾观景台", ja: "ホースシューベンド", ko: "홀스슈 벤드",
    es: "Mirador de Horseshoe Bend", pt: "Mirante Horseshoe Bend", fr: "Point de vue Horseshoe Bend", de: "Horseshoe Bend Aussichtspunkt", vi: "Điểm ngắm cảnh Horseshoe Bend"
  },
  "pearl-harbor": {
    "zh-CN": "珍珠港亚利桑那号战舰纪念馆", ja: "パールハーバー・アリゾナ記念館", ko: "진주만 애리조나 기념관",
    es: "Monumento USS Arizona en Pearl Harbor", pt: "Memorial USS Arizona em Pearl Harbor", fr: "Mémorial USS Arizona à Pearl Harbor", de: "Pearl Harbor USS Arizona Memorial", vi: "Đài tưởng niệm Trân Châu Cảng USS Arizona"
  },
  "diamond-head": {
    "zh-CN": "钻石头山火山口徒步预约", ja: "ダイヤモンドヘッド州立公園", ko: "다이아몬드 헤드 주립 기념물",
    es: "Monumento Estatal Diamond Head", pt: "Monumento Estadual Diamond Head", fr: "Monument d'État Diamond Head", de: "Diamond Head State Monument", vi: "Đỉnh núi lửa Diamond Head"
  },
  "yellowstone-lodges": {
    "zh-CN": "黄石园内官方酒店（老忠实客栈等）", ja: "イエローストーン園内ロッジ（オールドフェイスフル等）", ko: "옐로스톤 공원 내 공식 롯지",
    es: "Alojamientos oficiales dentro de Yellowstone", pt: "Hotéis oficiais dentro de Yellowstone", fr: "Lodges officiels dans Yellowstone", de: "Offizielle Lodges im Yellowstone", vi: "Khách sạn chính thức trong Yellowstone"
  },
  "yellowstone-campgrounds": {
    "zh-CN": "黄石园内营地", ja: "イエローストーン園内キャンプ場", ko: "옐로스톤 공원 내 캠핑장",
    es: "Campings dentro de Yellowstone", pt: "Campings em Yellowstone", fr: "Campings de Yellowstone", de: "Campingplätze im Yellowstone", vi: "Khu cắm trại trong Yellowstone"
  },
  "yosemite-entry": {
    "zh-CN": "优胜美地旺季分时入园预约", ja: "ヨセミテ繁忙期入園予約", ko: "요세미티 성수기 시간제 입장 예약",
    es: "Reserva de entrada horaria a Yosemite", pt: "Reserva de entrada com hora marcada em Yosemite", fr: "Réservation d'entrée horodatée à Yosemite", de: "Yosemite Zeitfenster-Reservierung", vi: "Đặt lịch vào cửa theo giờ Yosemite"
  },
  "yosemite-half-dome": {
    "zh-CN": "优胜美地半圆顶（Half Dome）铁链抽签", ja: "ヨセミテ・ハーフドーム許可証抽選", ko: "요세미티 하프돔 케이블 추첨",
    es: "Permiso de Cables de Half Dome", pt: "Permissão para Half Dome", fr: "Permis câbles Half Dome", de: "Half Dome Kabel-Permit", vi: "Giấy phép leo dây Half Dome"
  },
  "gc-el-tovar": {
    "zh-CN": "大峡谷南缘崖边酒店（El Tovar 等）", ja: "グランドキャニオン南縁ロッジ（エル・トバール等）", ko: "그랜드 캐년 사우스림 호텔 (엘 토바 등)",
    es: "Hoteles en el Borde Sur (El Tovar)", pt: "Hotéis na Borda Sul (El Tovar)", fr: "Hôtels de la Rive Sud (El Tovar)", de: "South-Rim-Lodges (El Tovar)", vi: "Khách sạn Bờ Nam (El Tovar)"
  },
  "gc-phantom-ranch": {
    "zh-CN": "大峡谷谷底木屋（Phantom Ranch 抽签）", ja: "ファントムランチ（谷底ロッジ抽選）", ko: "팬텀 랜치 (협곡 바닥 캐빈 추첨)",
    es: "Lotería de Phantom Ranch", pt: "Loteria do Phantom Ranch", fr: "Loterie de Phantom Ranch", de: "Phantom Ranch Lotterie", vi: "Bốc thăm nhà gỗ đáy hẻm Phantom Ranch"
  },
  "zion-angels-landing": {
    "zh-CN": "锡安天使降临顶（Angels Landing）抽签", ja: "エンジェルス・ランディング許可証抽選", ko: "엔젤스 랜딩 등산 허가 추첨",
    es: "Lotería de Angels Landing", pt: "Loteria de Angels Landing", fr: "Loterie Angels Landing", de: "Angels Landing Permit-Lotterie", vi: "Bốc thăm giấy phép Angels Landing"
  },
  "georgia-aquarium": {
    "zh-CN": "佐治亚水族馆", ja: "ジョージア水族館", ko: "조지아 수족관",
    es: "Acuario de Georgia", pt: "Aquário da Geórgia", fr: "Aquarium de Géorgie", de: "Georgia Aquarium", vi: "Thủy cung Georgia"
  },
  "kennedy-space-center": {
    "zh-CN": "肯尼迪航天中心游客综合体", ja: "ケネディ宇宙センター", ko: "케네디 우주센터",
    es: "Centro Espacial Kennedy", pt: "Centro Espacial Kennedy", fr: "Centre spatial Kennedy", de: "Kennedy Space Center", vi: "Trung tâm Vũ trụ Kennedy"
  },
  "getty-center": {
    "zh-CN": "盖蒂中心与盖蒂别墅", ja: "ゲティ・センター＆ゲティ・ヴィラ", ko: "게티 센터 & 게티 빌라",
    es: "Centro Getty y Villa Getty", pt: "Getty Center e Getty Villa", fr: "Getty Center et Getty Villa", de: "Getty Center & Getty Villa", vi: "Trung tâm Nghệ thuật Getty"
  },
  "independence-hall": {
    "zh-CN": "独立宫（官方讲解团）", ja: "独立記念館（公式レンジャーツアー）", ko: "독립기념관 (공식 투어)",
    es: "Salón de la Independencia", pt: "Independence Hall", fr: "Independence Hall", de: "Independence Hall", vi: "Hội trường Độc lập"
  },
  "uss-midway": {
    "zh-CN": "中途岛号航空母舰博物馆", ja: "USSミッドウェイ博物館", ko: "USS 미드웨이 항공모함 박물관",
    es: "Museo USS Midway", pt: "Museu USS Midway", fr: "Musée USS Midway", de: "USS Midway Museum", vi: "Bảo tàng Tàu sân bay USS Midway"
  },
  "wwii-museum-nola": {
    "zh-CN": "美国国家二战博物馆", ja: "国立第二次世界大戦博物館", ko: "국립 제2차 세계대전 박물관",
    es: "Museo Nacional de la Segunda Guerra Mundial", pt: "Museu Nacional da Segunda Guerra Mundial", fr: "Musée national de la Seconde Guerre mondiale", de: "National WWII Museum", vi: "Bảo tàng Quốc gia Thế chiến II"
  }
};
