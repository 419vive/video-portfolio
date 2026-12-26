(function() {
  'use strict';

  const B = "https://jerrylai.netlify.app";
  const M = "https://419vive.github.io/metaverse-video-portfolio";
  const L = "https://419vive.github.io/video-portfolio";

  const mv = (g, zh, en, f, w, h) => ({
    group: g,
    zh: { cat: zh[0], title: zh[1] },
    en: { cat: en[0], title: en[1] },
    src: `${M}/v/${f}.mp4`,
    poster: `${M}/v/${f}.jpg`,
    page: `${M}/`,
    w: w || 720, h: h || 1280
  });

  const lv = (g, zh, en, f, w, h) => ({
    group: g,
    zh: { cat: zh[0], title: zh[1] },
    en: { cat: en[0], title: en[1] },
    src: `${L}/v/${f}.mp4`,
    poster: `${L}/v/${f}.jpg`,
    page: `${L}/v/${f}.mp4`,
    w: w || 400, h: h || 712
  });

  const ex = (g, zh, en, src, poster, page, w, h) => ({
    group: g,
    zh: { cat: zh[0], title: zh[1] },
    en: { cat: en[0], title: en[1] },
    src,
    poster: `${L}/v/poster-${poster}.jpg`,
    page,
    w: w || 400, h: h || 712
  });

  const dm = (g, zh, en, slug, noPage, w, h) => ({
    group: g,
    zh: { cat: "AI 示範・" + zh[0], title: zh[1] },
    en: { cat: "AI Demos: " + en[0], title: en[1] },
    src: `${B}/videos/${slug}.mp4`,
    poster: null,
    page: noPage ? `${B}/videos/${slug}.mp4` : `${B}/demo/${slug}/`,
    w: w || 768, h: h || 512
  });

  const WORKS = [
    mv(0, ["客戶案・建案廣告", "Aldar Canopies 建案廣告｜43 秒"], ["Client Work: Property Ads", "Aldar Canopies Property Ad (43s)"], "ad-aldar-canopies"),
    mv(0, ["客戶案・建案廣告", "Aldar Sei 建案廣告｜46 秒"], ["Client Work: Property Ads", "Aldar Sei Property Ad (46s)"], "ad-aldar-sei"),
    mv(0, ["客戶案・建案廣告", "DAMAC Lagoon Views 建案廣告｜56 秒"], ["Client Work: Property Ads", "DAMAC Lagoon Views Property Ad (56s)"], "ad-damac-lagoon-views"),
    mv(0, ["客戶案・建案廣告", "DAMAC Safa Gate 建案廣告｜59 秒"], ["Client Work: Property Ads", "DAMAC Safa Gate Property Ad (59s)"], "ad-damac-safa-gate"),
    mv(0, ["客戶案・社群短影音", "杜拜真的不靠石油嗎"], ["Client Work: Social Shorts", "Does Dubai Really Not Rely on Oil?"], "s01"),
    mv(0, ["客戶案・社群短影音", "這場說明會你可以問到什麼"], ["Client Work: Social Shorts", "What You Can Ask at This Seminar"], "s02"),
    mv(0, ["客戶案・社群短影音", "買了房子到開始收租中間空了多久"], ["Client Work: Social Shorts", "How Long from Purchase to First Rent?"], "s03"),
    mv(0, ["客戶案・社群短影音", "三個案子三種活法"], ["Client Work: Social Shorts", "Three Projects, Three Lifestyles"], "s04"),
    mv(0, ["客戶案・社群短影音", "同一個地址，辦公室和家"], ["Client Work: Social Shorts", "Same Address: Office and Home"], "s05"),
    mv(0, ["客戶案・社群短影音", "屋頂上有一座切爾西的球場"], ["Client Work: Social Shorts", "A Chelsea Pitch on the Rooftop"], "s06"),
    mv(0, ["客戶案・社群短影音", "誰在搬進杜拜"], ["Client Work: Social Shorts", "Who Is Moving to Dubai?"], "s07"),
    mv(0, ["客戶案・社群短影音", "公園、運河和那條路"], ["Client Work: Social Shorts", "The Park, the Canal, and That Road"], "s08"),
    mv(0, ["客戶案・社群短影音", "買捷運還是買海景"], ["Client Work: Social Shorts", "Metro Access or Ocean View?"], "s09"),
    mv(0, ["客戶案・社群短影音", "1200 萬買杜拜一房，五年後"], ["Client Work: Social Shorts", "Buying a Dubai 1BR for 12M TWD: 5 Years Later"], "s10"),
    mv(0, ["客戶案・社群短影音", "最有價值的常常就是最稀缺的"], ["Client Work: Social Shorts", "The Most Valuable Is Often the Scarcest"], "s11"),
    mv(0, ["客戶案・社群短影音", "Escrow：你的錢匯到哪裡"], ["Client Work: Social Shorts", "Escrow: Where Does Your Money Go?"], "s12"),
    mv(0, ["客戶案・社群短影音", "Safa Gate：公園、運河、大道之間"], ["Client Work: Social Shorts", "Safa Gate: Park, Canal, and Boulevard"], "s13"),
    ex(0, ["客戶案・建案廣告", "房東五件事｜52 秒"], ["Client Work: Property Ads", "5 Things for Landlords (52s)"], `${B}/case/property/v/landlord5.mp4`, "landlord5", `${B}/case-property/`),
    ex(0, ["客戶案・建案廣告", "DAMAC 是誰｜25 秒"], ["Client Work: Property Ads", "Who Is DAMAC? (25s)"], `${B}/case/property/v/damac-who.mp4`, "damac-who", `${B}/case-property/`),
    ex(0, ["客戶案・建案廣告", "Danube A｜商辦稀缺｜30 秒"], ["Client Work: Property Ads", "Danube A: Commercial Scarcity (30s)"], `${B}/case/property/v/danube-a.mp4`, "danube-a", `${B}/case-property/`),
    ex(0, ["客戶案・建案廣告", "Danube B｜交屋就當房東｜28 秒"], ["Client Work: Property Ads", "Danube B: Move-In Ready Rental (28s)"], `${B}/case/property/v/danube-b.mp4`, "danube-b", `${B}/case-property/`),
    ex(0, ["客戶案・建案廣告", "DAMAC Chelsea Residences｜66 秒"], ["Client Work: Property Ads", "DAMAC Chelsea Residences (66s)"], `${B}/case/property/v/damac-chelsea.mp4`, "damac-chelsea", `${B}/case-property/`),
    lv(0, ["客戶案・教育品牌短影音", "小太陽暖陽心育｜001 維維的成長觀察｜110 秒"], ["Client Work: Education Brand", "Xiaotaiyang Education 001: Weiwei Growth Story (110s)"], "xiaotaiyang-001", 540, 960),
    lv(0, ["客戶案・教育品牌短影音", "小太陽暖陽心育｜002 宜謙｜完稿｜211 秒"], ["Client Work: Education Brand", "Xiaotaiyang Education 002: Yiqian (211s)"], "xiaotaiyang-002", 540, 960),
    lv(0, ["客戶案・教育品牌短影音", "小太陽教育｜現代孩子篇｜雙人訪談剪輯｜180 秒"], ["Client Work: Education Brand", "Xiaotaiyang Education: Modern Kids (Dual Interview Edit, 180s)"], "xiaotaiyang-003", 540, 960),
    lv(0, ["客戶案・教育品牌短影音", "小太陽暖陽心育｜圖表動畫模板示範"], ["Client Work: Education Brand", "Xiaotaiyang Education: Animated Chart Template Demo"], "xiaotaiyang-chart-demo"),
    lv(1, ["廣告與提案樣片・廣告片", "阿波羅 90 秒廣告片（含字幕）"], ["Ads & Pitch Samples: Ads", "Apollo 90s Ad (with subtitles)"], "apollo-ad-90s", 640, 360),
    lv(1, ["廣告與提案樣片・金融", "OK消金｜30 秒提案樣片"], ["Ads & Pitch Samples: Finance", "OK Consumer Finance Pitch Reel (30s)"], "ok-finance-30s"),
    lv(1, ["廣告與提案樣片・金融", "Alder Ridge Partners｜投資顧問觀點短片・動態圖表樣片（虛構公司）｜34 秒"], ["Ads & Pitch Samples: Finance", "Alder Ridge Partners: Investment Commentary with Motion Charts (Fictional, 34s)"], "spec-alder-ridge", 1280, 720),
    lv(1, ["廣告與提案樣片・財經", "萬寶投顧盤後解析｜AI 虛擬主播樣片・正式版女聲 A｜68 秒"], ["Ads & Pitch Samples: Markets", "Wanbao Investment After-Hours Analysis: AI Anchor Demo, Formal Voice A (68s)"], "anchor-formal-a", 640, 360),
    lv(1, ["廣告與提案樣片・財經", "萬寶投顧盤後解析｜AI 虛擬主播樣片・正式版女聲 B｜81 秒"], ["Ads & Pitch Samples: Markets", "Wanbao Investment After-Hours Analysis: AI Anchor Demo, Formal Voice B (81s)"], "anchor-formal-b", 640, 360),
    lv(1, ["廣告與提案樣片・財經", "萬寶投顧盤後解析｜AI 虛擬主播樣片・創意版默劇小劇場｜81 秒"], ["Ads & Pitch Samples: Markets", "Wanbao Investment After-Hours Analysis: AI Anchor Demo, Creative Mime Version (81s)"], "anchor-creative-mime", 640, 360),
    lv(1, ["廣告與提案樣片・命理", "命理短影音 01｜財運（手繪動畫）"], ["Ads & Pitch Samples: Fortune", "Fortune Short 01: Wealth (Hand-drawn Animation)"], "mingli-01-wealth"),
    lv(1, ["廣告與提案樣片・命理", "命理短影音 02｜感情（手繪動畫）"], ["Ads & Pitch Samples: Fortune", "Fortune Short 02: Love (Hand-drawn Animation)"], "mingli-02-love"),
    lv(1, ["廣告與提案樣片・命理", "命理短影音 03｜事業（手繪動畫）"], ["Ads & Pitch Samples: Fortune", "Fortune Short 03: Career (Hand-drawn Animation)"], "mingli-03-career"),
    lv(1, ["廣告與提案樣片・命理", "命理短影音 04｜財運（真人質感版）"], ["Ads & Pitch Samples: Fortune", "Fortune Short 04: Wealth (Live-action Style)"], "mingli-04-wealth-live", 400, 728),
    lv(1, ["廣告與提案樣片・命理", "命理短影音 05｜54 秒企劃解說"], ["Ads & Pitch Samples: Fortune", "Fortune Short 05: Concept Explainer (54s)"], "mingli-05-explainer"),
    lv(1, ["廣告與提案樣片・概念片", "陶色隨行杯｜8 秒動態片"], ["Ads & Pitch Samples: Concepts", "Ceramic Travel Mug (8s Motion Clip)"], "spec-tumbler-8s"),
    lv(1, ["廣告與提案樣片・概念片", "Terracotta 01｜暖色調｜12 秒"], ["Ads & Pitch Samples: Concepts", "Terracotta 01: Warm Tones (12s)"], "spec-terracotta-01"),
    lv(1, ["廣告與提案樣片・概念片", "Terracotta 02｜靜物造型｜12 秒"], ["Ads & Pitch Samples: Concepts", "Terracotta 02: Still Life Styling (12s)"], "spec-terracotta-02"),
    lv(1, ["廣告與提案樣片・概念片", "Terracotta 03｜書桌情境｜12 秒"], ["Ads & Pitch Samples: Concepts", "Terracotta 03: Desk Scene (12s)"], "spec-terracotta-03"),
    lv(1, ["廣告與提案樣片・概念片", "Terracotta 04｜配樂與音效剪輯版｜15 秒"], ["Ads & Pitch Samples: Concepts", "Terracotta 04: Music and Sound Design Edit (15s)"], "spec-terracotta-04-sound"),
    lv(1, ["廣告與提案樣片・概念片", "Little Fold｜15 秒概念片（含音效）"], ["Ads & Pitch Samples: Concepts", "Little Fold (15s Concept Film with Sound)"], "spec-little-fold"),
    lv(1, ["廣告與提案樣片・概念片", "Kiln｜15 秒上市廣告"], ["Ads & Pitch Samples: Concepts", "Kiln (15s Launch Ad)"], "spec-kiln-15s"),
    lv(1, ["廣告與提案樣片・概念片", "球鞋動態展示｜15 秒"], ["Ads & Pitch Samples: Concepts", "Sneaker Motion Showcase (15s)"], "spec-sneaker-showreel", 640, 360),
    lv(2, ["Higgsfield 教學與示範・換景換裝", "換背景換衣服｜三格對照示範｜6 秒"], ["Higgsfield Tutorials: Scene & Outfit Swaps", "Background and Outfit Swap: 3-Panel Comparison (6s)"], "swap-compare-6s", 640, 380),
    lv(2, ["Higgsfield 教學與示範・換景換裝", "逐步變化｜原片→換場景→換西裝｜12 秒"], ["Higgsfield Tutorials: Scene & Outfit Swaps", "Step-by-Step: Original to New Scene to Suit (12s)"], "swap-steps-12s"),
    lv(2, ["Higgsfield 教學與示範・教學影片", "Higgsfield 教學影片完整版｜11 分 16 秒"], ["Higgsfield Tutorials: Tutorial Videos", "Higgsfield Full Tutorial (11m 16s)"], "higgsfield-tutorial-full"),
    lv(3, ["真人出鏡", "iPhone Duo 折疊機｜真人出鏡搞笑短片｜50 秒"], ["On-Camera", "iPhone Duo Foldable: Comedy Short (50s)"], "iphone-duo", 540, 960),
    lv(4, ["產品示範・Agentic OS", "RTI Agentic OS｜3D 示範｜2 分 45 秒"], ["Product Demos: Agentic OS", "RTI Agentic OS: 3D Demo (2m 45s)"], "rti-3d-demo", 640, 360),
    lv(4, ["產品示範・Agentic OS", "RTI Agentic OS｜完整操作示範｜23 分 20 秒"], ["Product Demos: Agentic OS", "RTI Agentic OS: Full Walkthrough (23m 20s)"], "rti-demo-full", 640, 360),
    ex(5, ["自主創作・孫子兵法三部曲", "水無常形｜30 秒"], ["Original Work: Sun Tzu Trilogy", "Water Has No Fixed Form (30s)"], "https://419vive.github.io/no-fixed-form/assets/no-fixed-form.mp4", "no-fixed-form", "https://419vive.github.io/no-fixed-form/", 640, 360),
    ex(5, ["自主創作・孫子兵法三部曲", "知地 Know the Ground｜21 秒"], ["Original Work: Sun Tzu Trilogy", "Know the Ground (21s)"], "https://419vive.github.io/no-fixed-form/assets/know-the-ground.mp4", "know-the-ground", "https://419vive.github.io/no-fixed-form/", 640, 360),
    ex(5, ["自主創作・孫子兵法三部曲", "讓價值被看見｜21 秒"], ["Original Work: Sun Tzu Trilogy", "Make Value Visible (21s)"], "https://419vive.github.io/no-fixed-form/assets/value-made-visible.mp4", "value-made-visible", "https://419vive.github.io/no-fixed-form/", 640, 360),
    ex(5, ["自主創作・動態解說", "Beneath the Quiet｜地球科學動態解說｜78 秒"], ["Original Work: Motion Explainers", "Beneath the Quiet: Earth Science Explainer (78s)"], "https://419vive.github.io/no-fixed-form/earth-science/beneath-the-quiet.mp4", "beneath-the-quiet", "https://419vive.github.io/no-fixed-form/earth-science/", 640, 360),
    ex(5, ["自主創作・3D", "AURA 音箱｜3D 產品片"], ["Original Work: 3D", "AURA Speaker: 3D Product Film"], "https://jerrylai-3d.netlify.app/assets/aura-speaker.mp4", "aura-speaker", "https://jerrylai-3d.netlify.app/", 640, 360),
    ex(5, ["自主創作・3D", "ISO 園區｜日轉夜 3D 片"], ["Original Work: 3D", "ISO Campus: Day-to-Night 3D Film"], "https://jerrylai-3d.netlify.app/assets/iso-campus.mp4", "iso-campus", "https://jerrylai-3d.netlify.app/", 640, 360),
    ex(5, ["自主創作・3D", "ORBIT｜3D 標誌動態"], ["Original Work: 3D", "ORBIT: 3D Logo Animation"], "https://jerrylai-3d.netlify.app/assets/orbit-mark.mp4", "orbit-mark", "https://jerrylai-3d.netlify.app/", 640, 360),
    lv(5, ["自主創作・英文教學動畫", "Teacher Jerry's Classroom｜AI 卡通分身與複製聲音｜95 秒"], ["Original Work: English Teaching", "Teacher Jerry's Classroom: AI Avatar and Cloned Voice (95s)"], "teacher-jerry-classroom", 540, 960),
    lv(5, ["自主創作・AI 短劇", "AI 短劇｜AI 微短劇創作樣片｜28 秒"], ["Original Work: AI Short Drama", "AI Short Drama: AI Micro-Drama Sample (28s)"], "ai-short-drama", 720, 1280),
    dm(6, ["房地產", "杜拜預售建案｜日景轉黃昏"], ["Real Estate", "Dubai Pre-sale Property: Day to Dusk"], "property-exterior-day-dusk", false, 1280, 720),
    dm(6, ["房地產", "杜拜城市情境｜國際地段氛圍"], ["Real Estate", "Dubai City Context: International Location"], "property-dubai-skyline-context", false, 1280, 720),
    dm(6, ["房地產", "AI 室內情境｜客廳生活感"], ["Real Estate", "AI Interior: Living Room Lifestyle"], "property-interior-living", false, 1280, 720),
    dm(6, ["房地產", "公設套組｜泳池・健身房・交誼廳"], ["Real Estate", "Amenities Suite: Pool, Gym, Lounge"], "property-amenities-suite", false, 1280, 720),
    dm(6, ["房地產", "預售屋資訊圖卡｜付款與交屋流程"], ["Real Estate", "Pre-sale Info Card: Payment and Handover Process"], "property-investment-info-card", false, 720, 1280),
    dm(6, ["房地產", "台灣市場版｜建案情境剪輯"], ["Real Estate", "Taiwan Market Version: Property Context Edit"], "property-taiwan-localized-cut", false, 1280, 720),
    dm(6, ["故事短片", "賠光之後，他把最後一筆錢買了一片沙"], ["Story Shorts", "After Losing It All, He Spent His Last Bet on Sand"], "realestate-entrepreneur-story-01", false, 720, 1280),
    dm(6, ["故事短片", "又是排隊的一天"], ["Story Shorts", "Another Day in Line"], "realestate-lifestyle-contrast-01", false, 720, 1280),
    dm(6, ["故事短片", "會不會漲，沒人能保證；能不能收租，可以先算"], ["Story Shorts", "No One Can Promise Growth; Rental Income Can Be Calculated"], "realestate-data-trust-01", false, 720, 1280),
    dm(6, ["商品廣告", "機械腕錶｜微距材質敘事"], ["Product Ads", "Mechanical Watch: Macro Material Narrative"], "luxury-watch-macro"),
    dm(6, ["商品廣告", "電商商品變體｜三色後製展示"], ["Product Ads", "E-commerce Product Variants: 3-Color Post-Production"], "ecommerce-product-variants"),
    dm(6, ["商品廣告", "概念車夜間揭幕｜輪廓與反射"], ["Product Ads", "Concept Car Night Reveal: Contours and Reflections"], "automotive-night-reveal"),
    dm(6, ["餐飲", "咖啡流動｜可循環商品鏡頭"], ["Food & Beverage", "Coffee Pour: Loopable Product Shot"], "food-coffee-pour"),
    dm(6, ["餐飲", "夜市鐵板料理｜近距離熱氣"], ["Food & Beverage", "Night Market Griddle: Close-Up Steam"], "food-night-market-sizzle"),
    dm(6, ["人物與時尚", "時尚主視覺｜ABG 未來造型"], ["People & Fashion", "Fashion Key Visual: ABG Futuristic Styling"], "beauty-abg-character-motion", false, 1080, 1920),
    dm(6, ["科技", "SaaS 流程視覺｜抽象模組動態"], ["Tech", "SaaS Process Visual: Abstract Module Animation"], "tech-saas-explainer", false, 1280, 720),
    dm(6, ["旅宿", "旅宿抵達體驗｜大廳到套房"], ["Hospitality", "Hotel Arrival Experience: Lobby to Suite"], "hotel-suite-arrival"),
    dm(6, ["社群短片", "美食對話字幕短片"], ["Social Shorts", "Food Dialogue Short with Subtitles"], "food-dialogue-10s", true, 1080, 1920),
    dm(6, ["社群短片", "旅行自拍敘事短片"], ["Social Shorts", "Travel Selfie Narrative Short"], "travel-selfie-20s", true, 1080, 1920),
    dm(6, ["總覽", "跨產業能力總覽｜精選剪輯"], ["Showcase", "Cross-Industry Capability Reel: Highlights"], "multi-industry-capability-reel")
  ].map((w, i) => ({ ...w, i }));

  const GROUPS = {
    zh: [
      { id: 0, label: "客戶案", note: "「客戶案」是我實際替客戶做的片子。杜拜建案 17 支我負責腳本、剪輯與字幕；小太陽暖陽心育我負責剪輯、字幕、圖表動畫與聲音整合。" },
      { id: 1, label: "廣告與提案樣片", note: "「廣告與提案樣片」是提案與比稿用的樣片，命理系列的品牌為示意、旁白為 AI 配音。概念片的商品與品牌是我虛構的。財經主播三支是樣片，內容僅供示範，不是投資建議。" },
      { id: 2, label: "Higgsfield 教學與示範", note: "「Higgsfield 教學與示範」是我自己出鏡、用 Higgsfield 做的換景換裝示範與教學影片。" },
      { id: 3, label: "真人出鏡", note: "" },
      { id: 4, label: "產品示範", note: "" },
      { id: 5, label: "自主創作", note: "「自主創作」是我自己發想的短片與 3D 作品。" },
      { id: 6, label: "AI 示範", note: "「AI 示範」是我用 AI 影像工具加上剪輯、字幕、節奏設計做的示範作品，品牌與場景為示意，不是客戶已上線的廣告。" }
    ],
    en: [
      { id: 0, label: "Client Work", note: "\"Client Work\" includes videos I produced for real clients. For the Dubai property projects (17 videos), I handled scripting, editing, and subtitles. For Xiaotaiyang Education, I handled editing, subtitles, animated charts, and audio mixing." },
      { id: 1, label: "Ads & Pitch Samples", note: "\"Ads & Pitch Samples\" are spec work and pitch reels; the fortune-telling series uses placeholder branding and AI voiceover. Concept films feature fictional products and brands. The three finance anchor videos are demos only and not investment advice." },
      { id: 2, label: "Higgsfield Tutorials", note: "\"Higgsfield Tutorials\" feature me on camera demonstrating scene and outfit swaps using Higgsfield." },
      { id: 3, label: "On-Camera", note: "" },
      { id: 4, label: "Product Demos", note: "" },
      { id: 5, label: "Original Work", note: "\"Original Work\" includes personal short films and 3D projects I created." },
      { id: 6, label: "AI Demos", note: "\"AI Demos\" showcase my editing, subtitles, and pacing design using AI video tools; brands and scenes are for demonstration only and are not live client ads." }
    ]
  };

  const TEXT = {
    zh: {
      skip: "跳到全部作品",
      brand: "賴和鉅",
      allWork: "全部作品",
      contact: "聯絡",
      name: "賴和鉅",
      subtitle: "Jerry Lai　影音作品集",
      intro: "客戶案、廣告樣片與自主創作，共 80 支影片。",
      playAll: "從第一支開始看",
      fullSite: "完整作品網站",
      clientCategory: "客戶案",
      clientTitle: "杜拜建案與教育品牌",
      clientDesc: "杜拜建案 17 支我負責腳本、剪輯與字幕。",
      clientDesc2: "小太陽暖陽心育我負責剪輯、字幕、圖表動畫與聲音整合。",
      watchClient: "看客戶案",
      pitchCategory: "廣告與提案樣片",
      pitchTitle: "概念片與提案作品",
      pitchDesc: "提案與比稿用的樣片，命理系列的品牌為示意、旁白為 AI 配音。",
      pitchDesc2: "概念片的商品與品牌是我虛構的。",
      watchPitch: "看提案樣片",
      originalCategory: "自主創作",
      originalTitle: "知地 Know the Ground",
      originalDesc: "孫子兵法三部曲之一。自己發想的短片與 3D 作品。",
      watchFilm: "看這支片",
      archiveIntro: "依類別瀏覽全部作品。",
      all: "全部",
      location: "高雄",
      contactLink: "完整作品網站與聯絡方式",
      footer: "© 2026 賴和鉅 Jerry Lai",
      backTop: "回到頂端",
      prev: "上一支",
      next: "下一支",
      backFirst: "回到第一支",
      project: "作品頁",
      close: "關閉",
      play: "播放",
      videoOf: "第 {0} 支，共 {1} 支"
    },
    en: {
      skip: "Skip to all work",
      brand: "Jerry Lai",
      allWork: "All videos",
      contact: "Contact",
      name: "Jerry Lai",
      subtitle: "Video editing portfolio",
      intro: "80 videos: client work, pitch samples, and original work.",
      playAll: "Start from the first video",
      fullSite: "Full portfolio site",
      clientCategory: "Client Work",
      clientTitle: "Dubai Properties & Education Brand",
      clientDesc: "For the Dubai property projects (17 videos), I handled scripting, editing, and subtitles.",
      clientDesc2: "For Xiaotaiyang Education, I handled editing, subtitles, animated charts, and audio mixing.",
      watchClient: "Watch client work",
      pitchCategory: "Ads & Pitch Samples",
      pitchTitle: "Concept Films & Pitch Reels",
      pitchDesc: "Spec work and pitch reels; the fortune-telling series uses placeholder branding and AI voiceover.",
      pitchDesc2: "Concept films feature fictional products and brands.",
      watchPitch: "Watch pitch samples",
      originalCategory: "Original Work",
      originalTitle: "Know the Ground",
      originalDesc: "Part of the Sun Tzu trilogy. Personal short films and 3D projects.",
      watchFilm: "Watch this film",
      archiveIntro: "Browse all work by category.",
      all: "All",
      location: "Kaohsiung",
      contactLink: "Full portfolio & contact",
      footer: "© 2026 Jerry Lai",
      backTop: "Back to top",
      prev: "Previous",
      next: "Next",
      backFirst: "Back to first",
      project: "Project page",
      close: "Close",
      play: "Play",
      videoOf: "Video {0} of {1}"
    }
  };

  const FEATURED = {
    hero: [0, 2, 9, 21],
    client: [18, 9, 22, 24],
    pitch: [37, 42, 38, 44],
    original: 52
  };

  let lang = document.documentElement.lang === 'en' ? 'en' : 'zh';
  let list = [...WORKS];
  let cur = 0;
  let activeGroup = null;

  const $ = id => document.getElementById(id);
  const t = key => TEXT[lang][key] || key;
  const getLang = w => w[lang];

  function init() {
    renderHeroStrip();
    renderScenes();
    renderArchive();
    bindEvents();
  }

  function renderHeroStrip() {
    const strip = $('heroStrip');
    if (!strip) return;
    
    strip.innerHTML = FEATURED.hero.map(idx => {
      const w = WORKS[idx];
      const data = getLang(w);
      const catParts = data.cat.split('・');
      return `
        <button class="film" type="button" data-idx="${idx}">
          <img src="${w.poster}" alt="" loading="lazy" width="${w.w}" height="${w.h}">
          <span class="film-title"><strong>${catParts[catParts.length - 1] || catParts[0]}</strong>${data.title}</span>
        </button>
      `;
    }).join('');
  }

  function renderScenes() {
    const scenes = {
      client: $('sceneClient'),
      pitch: $('scenePitch'),
      original: $('sceneOriginal')
    };

    if (scenes.client) {
      const films = $('clientFilms');
      if (films) {
        films.innerHTML = FEATURED.client.map(idx => {
          const w = WORKS[idx];
          return `<button class="film" type="button" data-idx="${idx}"><img src="${w.poster}" alt="" loading="lazy" width="${w.w}" height="${w.h}"></button>`;
        }).join('');
      }
    }

    if (scenes.pitch) {
      const films = $('pitchFilms');
      if (films) {
        films.innerHTML = FEATURED.pitch.map(idx => {
          const w = WORKS[idx];
          return `<button class="film" type="button" data-idx="${idx}"><img src="${w.poster}" alt="" loading="lazy" width="${w.w}" height="${w.h}"></button>`;
        }).join('');
      }
    }

    if (scenes.original) {
      const main = $('originalMain');
      if (main) {
        const w = WORKS[FEATURED.original];
        main.innerHTML = `<button class="film" type="button" data-idx="${FEATURED.original}"><img src="${w.poster}" alt="" loading="lazy" width="${w.w}" height="${w.h}"></button>`;
      }
    }
  }

  function renderArchive() {
    renderFilters();
    renderGroups();
  }

  function renderFilters() {
    const container = $('filters');
    if (!container) return;

    const groups = GROUPS[lang];
    const allBtn = `<button class="filter-btn" type="button" aria-pressed="true" data-group="all">${t('all')} ${WORKS.length}</button>`;
    const groupBtns = groups.map(g => {
      const count = WORKS.filter(w => w.group === g.id).length;
      return `<button class="filter-btn" type="button" aria-pressed="false" data-group="${g.id}">${g.label} ${count}</button>`;
    }).join('');

    container.innerHTML = allBtn + groupBtns;
  }

  function renderGroups() {
    const container = $('groups');
    if (!container) return;

    const groups = GROUPS[lang];
    container.innerHTML = groups.map(g => {
      const works = WORKS.filter(w => w.group === g.id);
      if (works.length === 0) return '';

      return `
        <section class="group" data-group="${g.id}">
          <div class="group-header">
            <h3 class="group-title">${g.label} <span class="count">${works.length}</span></h3>
            ${g.note ? `<p class="group-note">${g.note}</p>` : ''}
          </div>
          <div class="video-grid">
            ${works.map(w => renderCard(w)).join('')}
          </div>
        </section>
      `;
    }).join('');
  }

  function renderCard(w) {
    const data = getLang(w);
    const aspectStyle = w.h > w.w ? `aspect-ratio: ${w.w}/${w.h}` : `aspect-ratio: ${w.w}/${w.h}`;
    const poster = w.poster || `${w.src}#t=0.5`;
    const isVideo = !w.poster;
    
    const thumb = isVideo
      ? `<video muted playsinline preload="metadata" src="${poster}" style="${aspectStyle}"></video>`
      : `<img src="${poster}" alt="" loading="lazy" style="${aspectStyle}">`;

    return `
      <article class="video-card" tabindex="0" role="button" aria-label="${t('play')}: ${data.title}" data-idx="${w.i}">
        <div class="video-thumb">
          ${thumb}
          <span class="video-play"><svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z"/></svg>${t('play')}</span>
        </div>
        <div class="video-info">
          <p class="video-cat">${data.cat}</p>
          <h4 class="video-title">${data.title}</h4>
        </div>
      </article>
    `;
  }

  function bindEvents() {
    document.addEventListener('click', e => {
      const film = e.target.closest('[data-idx]');
      if (film) {
        const idx = parseInt(film.dataset.idx, 10);
        playVideo(idx);
        return;
      }

      const filterBtn = e.target.closest('.filter-btn');
      if (filterBtn) {
        filterByGroup(filterBtn.dataset.group);
        return;
      }

      const playAllBtn = e.target.closest('[data-play-all]');
      if (playAllBtn) {
        cur = 0;
        list = [...WORKS];
        openPlayer();
        return;
      }
    });

    document.addEventListener('keydown', e => {
      const card = e.target.closest('.video-card');
      if (card && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        const idx = parseInt(card.dataset.idx, 10);
        playVideo(idx);
      }
    });

    const dlg = $('dlg');
    const player = $('player');

    if (dlg) {
      $('close')?.addEventListener('click', () => dlg.close());
      $('next')?.addEventListener('click', () => step(1));
      $('prev')?.addEventListener('click', () => step(-1));

      dlg.addEventListener('close', () => {
        if (player) {
          player.pause();
          player.removeAttribute('src');
          player.load();
        }
      });

      dlg.addEventListener('click', e => {
        if (e.target === dlg) dlg.close();
      });

      dlg.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      });
    }

    if (player) {
      player.addEventListener('ended', () => {
        if (cur < list.length - 1) step(1);
      });
    }

    const menuBtn = $('menuBtn');
    const nav = $('nav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', () => {
        const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', !expanded);
        nav.classList.toggle('open', !expanded);
      });
    }
  }

  function filterByGroup(groupId) {
    const filters = document.querySelectorAll('.filter-btn');
    filters.forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.group === groupId));

    const groups = document.querySelectorAll('.group');
    if (groupId === 'all') {
      activeGroup = null;
      list = [...WORKS];
      groups.forEach(g => g.classList.remove('hidden'));
    } else {
      activeGroup = parseInt(groupId, 10);
      list = WORKS.filter(w => w.group === activeGroup);
      groups.forEach(g => {
        g.classList.toggle('hidden', parseInt(g.dataset.group, 10) !== activeGroup);
      });
    }
  }

  function playVideo(idx) {
    const w = WORKS[idx];
    if (activeGroup !== null && w.group !== activeGroup) {
      list = [...WORKS];
      activeGroup = null;
    }
    cur = list.findIndex(x => x.i === idx);
    if (cur === -1) {
      list = [...WORKS];
      cur = idx;
    }
    openPlayer();
  }

  function openPlayer() {
    const dlg = $('dlg');
    if (!dlg) return;
    if (!dlg.open) dlg.showModal();
    showCurrent();
  }

  function showCurrent() {
    const w = list[cur];
    const data = getLang(w);
    const player = $('player');
    const dTitle = $('dTitle');
    const dMeta = $('dMeta');
    const dNote = $('dNote');
    const openLink = $('open');
    const nextBtn = $('next');
    const nextLabel = $('nextLabel');

    if (player) {
      player.src = w.src;
      player.play().catch(() => {});
    }
    if (dTitle) dTitle.textContent = data.title;
    if (dMeta) dMeta.textContent = t('videoOf').replace('{0}', cur + 1).replace('{1}', list.length) + '  ·  ' + data.cat;
    if (dNote) dNote.textContent = '';
    if (openLink) openLink.href = w.page;
    if (nextLabel) {
      nextLabel.textContent = cur === list.length - 1 ? t('backFirst') : t('next');
    }
  }

  function step(d) {
    cur = (cur + d + list.length) % list.length;
    showCurrent();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
