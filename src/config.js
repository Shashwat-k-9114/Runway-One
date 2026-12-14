/* ==========================================================================
   Runway One · config.js
   Company facts, public claims (each with a `confirmed` flag), adapter modes,
   services, extras, landmarks and policies. Runway edits these in
   Ops → Settings; edits are stored and layered over this file.
   RULE: anything not confirmed by Runway stays `confirmed:false` and never renders.
   ========================================================================== */
window.RW_CONFIG = {
  company: {
    tradingName: "Runway Bus Rental",
    altNames: ["Runway Bus Rental Passenger Transport", "Runway PT"],
    legalName: "RUNWAY PASSENGERS TRANSPORT BY RENTED BUSES L.L.C",
    contactPerson: "Muhammad Furqan",
    contactTitle: "Operations Manager", // Clutch lists "General Manager": confirm
    phone: "+971 58 839 9887",
    whatsapp: "971588399887",
    email: "runwaybusrental@gmail.com",
    website: "www.runwaybusrental.com",
    facebook: "facebook.com/runwaypassenger",
    addressShort: "International City, Dubai",
    addressShort_ar: "المدينة العالمية، دبي",
    // Website: "Behind Al Awer, International City". Clutch: "Morocco Cluster G05, Shop #12". Confirm.
    addressFull: "Morocco Cluster G05, Shop #12, International City, Dubai",
    hours: "24/7",
    trn: "", // UAE VAT TRN: add before issuing real invoices
    areas: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "All emirates"],
    paymentMethods: ["cash", "bank", "card", "invoice"]
  },

  /* Public claims. Only `confirmed:true` items render anywhere. */
  claims: {
    service247:      { confirmed: true,  en: "Open 24/7", ar: "على مدار الساعة طوال أيام الأسبوع" },
    driversIncluded: { confirmed: true,  en: "Every vehicle comes with a professional driver", ar: "كل مركبة مع سائق محترف" },
    experience:      { confirmed: false, en: "13+ years on UAE roads", ar: "أكثر من 13 عامًا على طرق الإمارات", note: "Website says 13 years; Clutch says founded 1992. Confirm." },
    fleetSize:       { confirmed: false, en: "200+ vehicles", ar: "أكثر من 200 مركبة" },
    tours:           { confirmed: false, en: "30,000+ completed tours", ar: "أكثر من 30,000 رحلة منجزة" },
    approvals:       { confirmed: false, en: "RTA- and DOT-approved", ar: "معتمدة من هيئة الطرق والمواصلات ودائرة النقل" },
    dispatch:        { confirmed: false, en: "24/7 dispatch centre", ar: "مركز إرسال يعمل على مدار الساعة" },
    tracking:        { confirmed: false, en: "GPS and IVMS tracking on every vehicle", ar: "تتبع GPS وIVMS في كل مركبة" },
    replacement:     { confirmed: false, en: "Replacement vehicle within 25 minutes", ar: "مركبة بديلة خلال 25 دقيقة" },
    staffMovements:  { confirmed: false, en: "600+ daily staff movements", ar: "أكثر من 600 تنقل يومي للموظفين" },
    models:          { confirmed: false, en: "2022 and newer models", ar: "موديلات 2022 وأحدث" },
    seatRange:       { confirmed: false, en: "7 to 84 seats", ar: "من 7 إلى 84 مقعدًا" }
  },

  /* Four testimonials exist on runwaybusrental.com. Paste their exact text and
     set confirmed:true once Runway approves. Empty text never renders. */
  testimonials: {
    confirmed: false,
    items: [
      { name: "Jane Bill", text: "" },
      { name: "David Anderson", text: "" },
      { name: "Yaqoob Al-Habib", text: "" },
      { name: "John Borthwick", text: "" }
    ]
  },

  adapters: {
    store: "local",        // "local" | "supabase"
    payments: "simulated", // "simulated" | "live"  (provider: ngenius | telr | stripe)
    paymentsProvider: "ngenius",
    messaging: "simulated",// WhatsApp Cloud API
    maps: "simulated",     // Google Places + Distance Matrix / Mapbox / ORS
    email: "simulated",    // Resend / SMTP
    tracking: "simulated", // GPS/IVMS provider or driver web app
    assistant: "rules",    // "rules" | "llm" (Claude via functions/assistant.js)
    functionsBase: "/.netlify/functions",
    supabaseUrl: "",
    supabaseAnonKey: ""    // anon key only; never a service key in front-end code
  },

  booking: {
    minNoticeHours: 3,
    holdMinutes: 30,
    depositPct: 25,
    maxPax: 500,
    timezone: "Asia/Dubai"
  },

  /* Cancellation tiers (sample until Runway publishes its policy). */
  cancellation: {
    sample: true,
    tiers: [
      { hoursBefore: 48, feePct: 0 },
      { hoursBefore: 24, feePct: 25 },
      { hoursBefore: 6,  feePct: 50 },
      { hoursBefore: 0,  feePct: 100 }
    ]
  },

  services: [
    { id: "airport",  icon: "plane",  preset: { tripType: "airport" },
      en: { name: "Airport transfers", blurb: "DXB and DWC pickups and drop-offs, timed to your flight, with an optional name board in arrivals." },
      ar: { name: "التوصيل من وإلى المطار", blurb: "استقبال وتوصيل في مطار دبي الدولي ومطار آل مكتوم، حسب موعد رحلتك، مع لوحة باسمك عند الطلب." } },
    { id: "city-tour", icon: "skyline", preset: { tripType: "citytour", cityPreset: "dubai" },
      en: { name: "City tours", blurb: "Dubai in half a day or Abu Dhabi in a full day, with a driver who knows where to stop." },
      ar: { name: "جولات المدينة", blurb: "دبي في نصف يوم أو أبوظبي في يوم كامل، مع سائق يعرف أين يتوقف." } },
    { id: "abu-dhabi", icon: "dome", preset: { tripType: "citytour", cityPreset: "abudhabi" },
      en: { name: "Abu Dhabi tours", blurb: "A full day from Dubai: the Grand Mosque, the Corniche and Yas Island." },
      ar: { name: "جولات أبوظبي", blurb: "يوم كامل من دبي: جامع الشيخ زايد الكبير والكورنيش وجزيرة ياس." } },
    { id: "staff", icon: "badge", preset: { tripType: "contract", contractKind: "staff" },
      en: { name: "Staff transportation", blurb: "Daily shift runs on fixed routes, with monthly invoicing for companies." },
      ar: { name: "نقل الموظفين", blurb: "رحلات يومية حسب الورديات على مسارات ثابتة، مع فواتير شهرية للشركات." } },
    { id: "labour", icon: "helmet", preset: { tripType: "contract", contractKind: "labour" },
      en: { name: "Labour transportation", blurb: "Site and accommodation runs, early starts and late finishes, seven days a week." },
      ar: { name: "نقل العمال", blurb: "رحلات بين السكن ومواقع العمل، من الصباح الباكر حتى المساء، طوال الأسبوع." } },
    { id: "school", icon: "book", preset: { tripType: "contract", contractKind: "school" },
      en: { name: "School bus service", blurb: "Term-time routes for schools and parent groups, planned around the timetable." },
      ar: { name: "خدمة الحافلات المدرسية", blurb: "مسارات طوال الفصل الدراسي للمدارس ومجموعات أولياء الأمور، حسب الجدول." } },
    { id: "hotel", icon: "key", preset: { tripType: "p2p" },
      en: { name: "Hotel transfers", blurb: "Hotel to hotel, venue or terminal, for tour groups and conference guests." },
      ar: { name: "التوصيل من وإلى الفنادق", blurb: "من الفندق إلى فندق أو قاعة أو مطار، للمجموعات السياحية وضيوف المؤتمرات." } },
    { id: "events", icon: "spark", preset: { tripType: "event" },
      en: { name: "Events and weddings", blurb: "Guest shuttles for weddings, corporate events, picnics and excursions." },
      ar: { name: "المناسبات والأعراس", blurb: "نقل الضيوف للأعراس والفعاليات الرسمية والرحلات والنزهات." } },
    { id: "family", icon: "family", preset: { tripType: "fullday" },
      en: { name: "Family bus service", blurb: "One vehicle for the whole family, by the hour or for the day." },
      ar: { name: "حافلات للعائلات", blurb: "مركبة واحدة للعائلة كلها، بالساعة أو لليوم كاملًا." } }
  ],

  /* Extras are priced in pricing.config.json → extras. */
  extras: [
    { id: "childSeat", unit: "each",    max: 6, en: "Child seat", ar: "مقعد أطفال" },
    { id: "meetGreet", unit: "booking", max: 1, en: "Meet-and-greet name board", ar: "استقبال مع لوحة بالاسم", airportOnly: true },
    { id: "water",     unit: "vehicle", max: 1, en: "Chilled water on board", ar: "مياه باردة في المركبة" },
    { id: "waiting",   unit: "hour",    max: 6, en: "Extra waiting time (hours)", ar: "وقت انتظار إضافي (ساعات)" },
    { id: "decor",     unit: "vehicle", max: 1, en: "Decorated vehicle (weddings)", ar: "مركبة مزينة (للأعراس)", eventOnly: true },
    { id: "arabicDriver", unit: "booking", max: 1, en: "Arabic-speaking driver", ar: "سائق يتحدث العربية" }
  ],

  /* Simulated maps adapter: 60 UAE landmarks. code is used on the boarding pass. */
  landmarks: [
    ["dxb-t1","DXB","Dubai International Airport T1","مطار دبي الدولي - مبنى 1",25.2480,55.3480,"Dubai","airport"],
    ["dxb-t2","DXB","Dubai International Airport T2","مطار دبي الدولي - مبنى 2",25.2610,55.3620,"Dubai","airport"],
    ["dxb-t3","DXB","Dubai International Airport T3","مطار دبي الدولي - مبنى 3",25.2490,55.3530,"Dubai","airport"],
    ["dwc","DWC","Al Maktoum International (DWC)","مطار آل مكتوم الدولي",24.8960,55.1610,"Dubai","airport"],
    ["auh","AUH","Zayed International Airport (AUH)","مطار زايد الدولي",24.4330,54.6510,"Abu Dhabi","airport"],
    ["shj","SHJ","Sharjah International Airport","مطار الشارقة الدولي",25.3290,55.5170,"Sharjah","airport"],
    ["marina","MRN","Dubai Marina","دبي مارينا",25.0800,55.1400,"Dubai"],
    ["jbr","JBR","JBR, Jumeirah Beach Residence","جي بي آر",25.0780,55.1330,"Dubai"],
    ["downtown","DTN","Downtown Dubai","وسط مدينة دبي",25.1970,55.2740,"Dubai"],
    ["business-bay","BBY","Business Bay","الخليج التجاري",25.1850,55.2650,"Dubai"],
    ["deira","DRA","Deira","ديرة",25.2710,55.3080,"Dubai"],
    ["barsha","BRS","Al Barsha","البرشاء",25.1130,55.2000,"Dubai"],
    ["jebel-ali","JAL","Jebel Ali","جبل علي",25.0110,55.0610,"Dubai"],
    ["dso","DSO","Dubai Silicon Oasis","واحة دبي للسيليكون",25.1180,55.3820,"Dubai"],
    ["intl-city","INT","International City","المدينة العالمية",25.1640,55.4080,"Dubai"],
    ["ad-corniche","ADC","Abu Dhabi Corniche","كورنيش أبوظبي",24.4760,54.3330,"Abu Dhabi"],
    ["grand-mosque","SZM","Sheikh Zayed Grand Mosque","جامع الشيخ زايد الكبير",24.4120,54.4750,"Abu Dhabi"],
    ["yas","YAS","Yas Island","جزيرة ياس",24.4880,54.6080,"Abu Dhabi"],
    ["majaz","MJZ","Al Majaz, Sharjah","المجاز، الشارقة",25.3250,55.3870,"Sharjah"],
    ["ajman-corniche","AJM","Ajman Corniche","كورنيش عجمان",25.4180,55.4460,"Ajman"],
    ["palm","PLM","Palm Jumeirah","نخلة جميرا",25.1120,55.1390,"Dubai"],
    ["bur-dubai","BUR","Bur Dubai","بر دبي",25.2550,55.2970,"Dubai"],
    ["festival-city","DFC","Dubai Festival City","دبي فستيفال سيتي",25.2230,55.3520,"Dubai"],
    ["jlt","JLT","Jumeirah Lake Towers","أبراج بحيرات جميرا",25.0690,55.1430,"Dubai"],
    ["media-city","DMC","Dubai Media City","مدينة دبي للإعلام",25.0930,55.1560,"Dubai"],
    ["internet-city","DIC","Dubai Internet City","مدينة دبي للإنترنت",25.0950,55.1610,"Dubai"],
    ["al-quoz","QOZ","Al Quoz","القوز",25.1380,55.2310,"Dubai"],
    ["difc","DIF","DIFC","مركز دبي المالي العالمي",25.2120,55.2810,"Dubai"],
    ["creek-harbour","CRK","Dubai Creek Harbour","دبي كريك هاربر",25.2020,55.3480,"Dubai"],
    ["karama","KRM","Al Karama","الكرامة",25.2460,55.3030,"Dubai"],
    ["mirdif","MRD","Mirdif","مردف",25.2190,55.4200,"Dubai"],
    ["sports-city","DSC","Dubai Sports City","مدينة دبي الرياضية",25.0410,55.2190,"Dubai"],
    ["motor-city","MTC","Motor City","موتور سيتي",25.0450,55.2390,"Dubai"],
    ["ranches","ARN","Arabian Ranches","المرابع العربية",25.0560,55.2680,"Dubai"],
    ["dip","DIP","Dubai Investments Park","مجمع دبي للاستثمار",24.9860,55.1580,"Dubai"],
    ["jafza","JFZ","Jebel Ali Free Zone","المنطقة الحرة لجبل علي",25.0080,55.1100,"Dubai"],
    ["expo","EXP","Expo City Dubai","إكسبو سيتي دبي",24.9640,55.1490,"Dubai"],
    ["parks","DPR","Dubai Parks and Resorts","دبي باركس آند ريزورتس",24.9190,55.0060,"Dubai"],
    ["global-village","GLV","Global Village","القرية العالمية",25.0700,55.3050,"Dubai"],
    ["frame","FRM","Dubai Frame","برواز دبي",25.2350,55.3000,"Dubai"],
    ["al-fahidi","FHD","Al Fahidi Historical District","حي الفهيدي التاريخي",25.2630,55.2990,"Dubai"],
    ["gold-souk","GLD","Gold Souk, Deira","سوق الذهب، ديرة",25.2700,55.2970,"Dubai"],
    ["la-mer","LMR","La Mer","لا مير",25.2240,55.2520,"Dubai"],
    ["jumeirah-beach","JMB","Jumeirah Beach","شاطئ جميرا",25.1410,55.1850,"Dubai"],
    ["kite-beach","KTB","Kite Beach","شاطئ كايت",25.1600,55.2000,"Dubai"],
    ["qusais","QUS","Al Qusais","القصيص",25.2880,55.3870,"Dubai"],
    ["muhaisnah","MHS","Muhaisnah","محيصنة",25.2650,55.4150,"Dubai"],
    ["healthcare-city","DHC","Dubai Healthcare City","مدينة دبي الطبية",25.2300,55.3220,"Dubai"],
    ["nahda","NAH","Al Nahda","النهدة",25.2950,55.3700,"Dubai"],
    ["hatta","HTA","Hatta","حتا",24.8000,56.1170,"Dubai"],
    ["shj-corniche","SCN","Sharjah Corniche","كورنيش الشارقة",25.3570,55.3840,"Sharjah"],
    ["shj-industrial","SIA","Sharjah Industrial Area","المنطقة الصناعية بالشارقة",25.3100,55.4200,"Sharjah"],
    ["ajman-fz","AFZ","Ajman Free Zone","المنطقة الحرة بعجمان",25.3990,55.4590,"Ajman"],
    ["rak","RAK","Ras Al Khaimah","رأس الخيمة",25.7900,55.9430,"Ras Al Khaimah"],
    ["uaq","UAQ","Umm Al Quwain","أم القيوين",25.5650,55.5530,"Umm Al Quwain"],
    ["fujairah","FUJ","Fujairah","الفجيرة",25.1290,56.3260,"Fujairah"],
    ["al-ain","AAN","Al Ain","العين",24.2075,55.7447,"Abu Dhabi"],
    ["saadiyat","SDY","Saadiyat Island","جزيرة السعديات",24.5410,54.4340,"Abu Dhabi"],
    ["khalifa-city","KCA","Khalifa City, Abu Dhabi","مدينة خليفة",24.4200,54.5800,"Abu Dhabi"],
    ["musaffah","MUS","Musaffah","المصفح",24.3540,54.5050,"Abu Dhabi"]
  ],

  airports: { DXB: "dxb-t3", DWC: "dwc", AUH: "auh", SHJ: "shj" },

  faq: [
    { q: "faq.q1", a: "faq.a1" }, { q: "faq.q2", a: "faq.a2" }, { q: "faq.q3", a: "faq.a3" },
    { q: "faq.q4", a: "faq.a4" }, { q: "faq.q5", a: "faq.a5" }, { q: "faq.q6", a: "faq.a6" }
  ],

  credit: {
    by: "Convo & Connect",
    contact: "Shashwat Kashyap, Founder & Proprietor",
    email: "connect@convoandconnect.com",
    phone: "+91 98183 83499",
    site: "convoandconnect.com",
    tag: "Software, AI & automation · Faridabad, India"
  }
};
