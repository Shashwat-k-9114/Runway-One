/* Runway One · built by Convo & Connect (convoandconnect.com) for Runway Bus Rental */
(function(){var p=location.pathname.replace(/\/+$/,'').slice(1);if(p&&p!=='index.html'&&!location.hash){history.replaceState(null,'','/#'+p);}})();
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

/* generated from src/pricing.config.json, src/fleet.json, src/i18n/*.json */
window.RW_PRICING={"_note": "SAMPLE RATES for preview, seeded from mid-points of published Dubai market ranges (AED, excl. VAT). These are NOT Runway's prices. Runway sets real rates in Ops → Settings → Rates; set sample:false on each vehicle once confirmed.", "currency": "AED", "vatPct": 5, "rates": {"kia-carnival": {"sample": true, "airport": 400, "transfer": 340, "hourly": 85, "half": 405, "full": 675, "extraHour": 95, "perKm": 2, "interEmirate": 150, "monthly": 9000}, "hyundai-h1": {"sample": true, "airport": 400, "transfer": 340, "hourly": 85, "half": 405, "full": 675, "extraHour": 95, "perKm": 2, "interEmirate": 150, "monthly": 9000}, "viano": {"sample": true, "airport": 520, "transfer": 440, "hourly": 110, "half": 525, "full": 880, "extraHour": 125, "perKm": 2.5, "interEmirate": 200, "monthly": 11500}, "hiace": {"sample": true, "airport": 475, "transfer": 405, "hourly": 100, "half": 480, "full": 800, "extraHour": 110, "perKm": 2.5, "interEmirate": 200, "monthly": 11000}, "sprinter": {"sample": true, "airport": 750, "transfer": 640, "hourly": 135, "half": 660, "full": 1100, "extraHour": 150, "perKm": 3.5, "interEmirate": 300, "monthly": 16000}, "coaster": {"sample": true, "airport": 750, "transfer": 640, "hourly": 135, "half": 660, "full": 1100, "extraHour": 150, "perKm": 3.5, "interEmirate": 300, "monthly": 16000}, "rosa": {"sample": true, "airport": 750, "transfer": 640, "hourly": 135, "half": 660, "full": 1100, "extraHour": 150, "perKm": 3.5, "interEmirate": 300, "monthly": 16000}, "bus35": {"sample": true, "airport": 825, "transfer": 700, "hourly": 160, "half": 780, "full": 1300, "extraHour": 175, "perKm": 4, "interEmirate": 350, "monthly": 20000}, "bus53": {"sample": true, "airport": 1050, "transfer": 890, "hourly": 190, "half": 960, "full": 1600, "extraHour": 210, "perKm": 5, "interEmirate": 450, "monthly": 24000}}, "includedKm": {"airport": 60, "transfer": 40, "perHour": 20, "half": 120, "full": 250, "interEmirate": 160, "cityDubai": 120, "cityAbuDhabi": 330}, "minHours": 4, "eventMinHours": 5, "halfDayHours": 5, "fullDayHours": 10, "night": {"start": "22:00", "end": "06:00", "pct": 15}, "peakDates": [{"date": "2026-12-24", "pct": 15, "label": "Christmas Eve"}, {"date": "2026-12-31", "pct": 25, "label": "New Year's Eve"}, {"date": "2027-01-01", "pct": 20, "label": "New Year's Day"}], "extras": {"childSeat": 50, "meetGreet": 75, "water": 30, "waiting": 100, "decor": 350, "arabicDriver": 75}, "estimates": {"salikPerGate": 4, "kmPerGate": 18, "airportParking": 30, "eventParking": 40}, "contract": {"daysPerMonth": 26, "tripsPerDayIncluded": 2, "extraTripPct": 35, "bands": [{"minMonths": 1, "discountPct": 0}, {"minMonths": 6, "discountPct": 5}, {"minMonths": 12, "discountPct": 10}]}};
window.RW_FLEET={"_note": "Cleaned-up fleet from runwaybusrental.com (the site's own numbers conflict). Editable. Feature flags render only when confirmed:true. Photo slots take Runway's real photos via data-src.", "vehicles": [{"id": "kia-carnival", "name": "Kia Carnival", "name_ar": "كيا كرنفال", "seats": 7, "bags": 2, "make": "Kia Carnival", "class": "van", "bestFor": ["Airport runs for families", "Executive pickups", "Small groups"], "bestFor_ar": ["رحلات المطار للعائلات", "استقبال كبار الضيوف", "المجموعات الصغيرة"], "features": {"ac": false, "usb": false, "wifi": false}, "photos": ["", "", ""]}, {"id": "hyundai-h1", "name": "7/8-seater Previa / H1", "name_ar": "بريفيا / H1 بسعة 7-8 مقاعد", "seats": 8, "bags": 2, "make": "Hyundai H1 / Toyota Previa", "class": "van", "bestFor": ["Hotel transfers", "Family day trips", "Small teams"], "bestFor_ar": ["التوصيل للفنادق", "رحلات العائلة اليومية", "الفرق الصغيرة"], "features": {"ac": false, "usb": false, "wifi": false}, "photos": ["", "", ""]}, {"id": "viano", "name": "Mercedes Viano (VIP)", "name_ar": "مرسيدس فيانو (VIP)", "seats": 8, "bags": 2, "make": "Mercedes-Benz Viano", "class": "van", "bestFor": ["VIP guests", "Executive roadshows", "Wedding parties"], "bestFor_ar": ["كبار الضيوف", "جولات رجال الأعمال", "حفلات الأعراس"], "features": {"ac": false, "usb": false, "wifi": false}, "photos": ["", "", ""]}, {"id": "hiace", "name": "14-seater Hiace High Roof", "name_ar": "هايس سقف عالٍ 14 مقعدًا", "seats": 14, "bags": 10, "make": "Toyota Hiace", "class": "minivan", "bestFor": ["Groups with luggage", "Staff shuttles", "City tours"], "bestFor_ar": ["المجموعات مع الأمتعة", "نقل الموظفين", "جولات المدينة"], "features": {"ac": false, "usb": false, "wifi": false}, "photos": ["", "", ""]}, {"id": "sprinter", "name": "Mercedes Sprinter 13/16/19", "name_ar": "مرسيدس سبرينتر 13/16/19", "seats": 19, "bags": 7, "make": "Mercedes-Benz Sprinter", "class": "minibus", "bestFor": ["Corporate groups", "Event shuttles", "Abu Dhabi tours"], "bestFor_ar": ["مجموعات الشركات", "نقل ضيوف الفعاليات", "جولات أبوظبي"], "features": {"ac": false, "usb": false, "wifi": false}, "photos": ["", "", ""]}, {"id": "coaster", "name": "30-seater Coaster", "name_ar": "كوستر 30 مقعدًا", "seats": 30, "bags": 4, "make": "Toyota Coaster", "class": "minibus", "bestFor": ["Staff and labour runs", "School routes", "Light-luggage groups"], "bestFor_ar": ["نقل الموظفين والعمال", "المسارات المدرسية", "المجموعات بأمتعة خفيفة"], "features": {"ac": false, "usb": false, "wifi": false}, "photos": ["", "", ""]}, {"id": "rosa", "name": "34-seater Rosa", "name_ar": "روزا 34 مقعدًا", "seats": 34, "bags": 15, "make": "Mitsubishi Rosa", "class": "minibus", "bestFor": ["Tour groups", "Airport groups with bags", "Excursions"], "bestFor_ar": ["المجموعات السياحية", "مجموعات المطار مع الأمتعة", "الرحلات"], "features": {"ac": false, "usb": false, "wifi": false}, "photos": ["", "", ""]}, {"id": "bus35", "name": "35-seater Luxury Bus (A/C and non-A/C)", "name_ar": "حافلة فاخرة 35 مقعدًا (مكيفة وغير مكيفة)", "seats": 35, "bags": 20, "make": "Higer", "class": "bus", "bestFor": ["Conference groups", "Inter-emirate trips", "Labour contracts"], "bestFor_ar": ["مجموعات المؤتمرات", "الرحلات بين الإمارات", "عقود نقل العمال"], "features": {"ac": false, "usb": false, "wifi": false}, "photos": ["", "", ""]}, {"id": "bus53", "name": "50-53-seater Luxury Coach", "name_ar": "حافلة فاخرة 50-53 مقعدًا", "seats": 53, "bags": 40, "make": "Higer", "class": "coach", "bestFor": ["Large airport groups", "Weddings and events", "Full-day excursions"], "bestFor_ar": ["مجموعات المطار الكبيرة", "الأعراس والفعاليات", "رحلات اليوم الكامل"], "features": {"ac": false, "usb": false, "wifi": false}, "photos": ["", "", ""]}], "_slot37": "37-seaters (King Long, Yutong, Sunwin, Mercedes) are mentioned on the site. Add here once confirmed: { \"id\": \"bus37\", \"name\": \"37-seater Bus\", \"seats\": 37, \"bags\": 20, \"class\": \"bus\", ... } and a matching rates entry in pricing.config.json."};
window.RW_I18N={"en": {"title.tag": "Chauffeured buses and vans in Dubai", "brand.sub": "Bus Rental · Dubai", "menu": "Menu", "nav.label": "Main", "nav.fleet": "Fleet", "nav.services": "Services", "nav.corporate": "Corporate", "nav.trips": "My trips", "nav.track": "Track a trip", "nav.ops": "Operations login", "nav.ba": "Before / After", "nav.book": "Book now", "ribbon.b": "Sample prices for preview.", "ribbon.t": "Runway confirms real rates before launch.", "hero.h": "Your group, <span>cleared for departure.</span>", "hero.lede": "Chauffeured buses, coaches and vans across Dubai and every emirate. See the price, book in minutes, and follow your driver to the door.", "qq.label": "Quick quote", "qq.go": "See price", "f.tripType": "Trip type", "f.date": "Date", "f.time": "Pickup time", "f.pax": "Passengers", "f.from": "From", "f.to": "To", "f.when": "When", "f.vehicle": "Vehicle", "f.distance": "Distance", "f.direction": "Direction", "f.airport": "Airport", "f.flight": "Flight number", "f.dropTo": "Drop-off area or hotel", "f.pickFrom": "Pickup area or hotel", "f.pickup": "Pickup", "f.dropoff": "Drop-off", "f.toOptional": "Destination (optional)", "f.venue": "Venue", "f.site": "Work site or school", "f.tour": "Tour", "f.contract": "Contract type", "f.startDate": "Start date", "f.landing": "Landing time", "f.firstPickup": "First pickup", "f.hours": "Hours", "f.days": "Days", "f.months": "Months", "f.tripsPerDay": "Trips per day", "f.pickupNote": "Building, gate or hotel name", "f.stops": "Extra stops", "f.stop": "Stop", "f.addStop": "Add a stop", "f.return": "Add a return trip", "f.retDate": "Return date", "f.retTime": "Return time", "f.big": "Large bags", "f.small": "Small bags", "f.name": "Full name", "f.phone": "Mobile number", "f.email": "Email", "f.company": "Company", "f.companyHint": "unlocks invoicing", "f.ref": "Booking reference", "ph.from": "Airport, area or hotel", "ph.to": "Where to?", "ph.search": "Type an area, landmark or airport", "ph.note": "e.g. Arrivals, Terminal 3 or Tower B lobby", "ac.none": "No match. Try an area name.", "svc.h": "Every kind of group trip", "svc.p": "Each service opens the booking flow already set up for it.", "svc.go": "Plan this trip", "svc.book": "Get a price", "svc.request": "Request a contract", "svc.how": "How it works", "svc.vehicles": "Vehicles that suit this", "svcx.airport.1": "Tell us the flight number. We watch the landing time, so late flights are covered.", "svcx.airport.2": "Choose a name board and your driver waits in arrivals.", "svcx.airport.3": "Large groups split across vehicles automatically.", "svcx.airport.4": "Tolls and airport parking are shown before you book.", "svcx.citytour.1": "Dubai takes half a day. Abu Dhabi takes a full day from Dubai.", "svcx.citytour.2": "Your driver waits at each stop.", "svcx.citytour.3": "Add water, child seats or an Arabic-speaking driver.", "svcx.contract.1": "Send your routes, shifts, headcount and days.", "svcx.contract.2": "Runway replies with a confirmed monthly proposal.", "svcx.contract.3": "Upload your staff manifest and see monthly invoices and trip logs in the corporate portal.", "svcx.p2p.1": "Hotel to hotel, venue or terminal.", "svcx.p2p.2": "Add stops on the way.", "svcx.p2p.3": "Book a return in the same request.", "svcx.event.1": "Guest shuttles by the hour, five hours minimum.", "svcx.event.2": "Decorated vehicles for weddings.", "svcx.event.3": "Several vehicles under one booking.", "svcx.fullday.1": "Ten hours with one vehicle and driver.", "svcx.fullday.2": "Go where the family wants, in any order.", "svcx.fullday.3": "Add child seats.", "fleet.h": "Departures board", "fleet.p": "Nine vehicle types, from a 7-seat Carnival to a 53-seat coach. Every one comes with a driver.", "fleet.others": "Other vehicles", "board.title": "RUNWAY · FLEET", "board.vehicle": "Vehicle", "board.seats": "seats", "board.bags": "bags", "board.best": "Best for", "board.status": "Tonight", "board.note": "Availability is a guide. Your booking is confirmed by Runway's team.", "av.tonight": "Available tonight", "av.limited": "Limited tonight · ask us", "av.ask": "Ask for availability", "how.h": "Three steps to the kerb", "how.t1": "Price in a minute", "how.p1": "Tell us the trip and the group. You see the full price, VAT included.", "how.t2": "Book and pay your way", "how.p2": "Card deposit, full payment, pay the driver, bank transfer or company invoice.", "how.t3": "Follow your driver", "how.p3": "A boarding pass with your reference, then driver details and a live map.", "corpT.h": "Contracts for staff, labour and schools", "corpT.p": "Daily routes on fixed shifts, monthly invoicing and one portal for your manifests and trip logs.", "corpT.cta": "Open the corporate portal", "corpT.cta2": "Staff transportation", "corpT.l1": "Request a contract with routes, shifts and headcount", "corpT.l2": "Upload a staff manifest from CSV or Excel", "corpT.l3": "Monthly VAT invoices and trip logs", "corpT.l4": "Ask for a replacement vehicle in one step", "ts.h": "What clients say", "faq.h": "Questions we hear most", "faq.q1": "Do your vehicles come with a driver?", "faq.a1": "Yes. Every rental includes a professional driver. We do not offer self-drive.", "faq.q2": "Are tolls and parking included?", "faq.a2": "Salik tolls, parking and extra mileage are shown before you book. The quote marks them as estimates, and we confirm them before the trip.", "faq.q3": "How do I pay?", "faq.a3": "By card online (deposit or full), cash or card to the driver, bank transfer, or invoice for companies on long-term contracts.", "faq.q4": "Can I cancel?", "faq.a4": "Yes, from My trips. Late cancellations may carry a charge. You see the exact amount before you confirm.", "faq.q5": "Where do you operate?", "faq.a5": "Dubai and all emirates, including Abu Dhabi, Sharjah and Ajman.", "faq.q6": "What if my group is too big for one bus?", "faq.a6": "The booking flow suggests a split, for example a 53-seat coach and a 19-seat Sprinter for 70 people, and prices it for you.", "ct.h": "Talk to the team", "ct.p": "Call, message on WhatsApp or email. Prefer to do it yourself? Book online any time.", "ct.call": "Tap to call", "ct.mail": "Quotes and invoices", "ct.map": "Open in Google Maps", "ct.mapLabel": "Map showing International City, Dubai", "foot.contact": "Contact", "foot.more": "Manage", "foot.prices": "Prices exclude VAT unless marked. Tolls and parking are estimates until confirmed.", "credit": "Prepared for Runway Bus Rental by {by}", "wa.hello": "Hello Runway, I would like a quote.", "wa.vehicle": "Hello Runway, I would like to book the {v}.", "gallery": "Photo gallery", "photoSlot": "Photo slot", "bagsLarge": "large bags", "features": "Features", "feat.ac": "Air conditioning", "feat.usb": "USB charging", "feat.wifi": "Wi-Fi", "featPending": "Feature list is confirmed with Runway before launch.", "from.airport": "Airport transfer from", "from.full": "Full day (10 h) from", "price.sampleNote": "Sample price for preview, excluding VAT.", "price.exVat": "Excluding VAT.", "bookThis": "Book this vehicle", "s.trip": "Trip", "s.when": "When and where", "s.group": "Group", "s.extras": "Extras", "s.quote": "Quote", "s.pay": "Details", "s.done": "Boarding pass", "bk.progress": "Booking progress", "bk.summary": "Your trip", "bk.saved": "Draft saved on this device", "bk.toDetails": "Continue to details", "bk.holdRefreshed": "Price hold refreshed.", "bk.lost": "This booking could not be found.", "bk.h1": "What kind of trip?", "bk.p1": "Pick one. You can change it later.", "bk.h2": "When and where", "bk.p2": "Times are Dubai time. Book at least {h} hours ahead online; for sooner, call or WhatsApp.", "bk.h3": "Your group", "bk.h4": "Extras", "bk.p4": "Optional. Prices come from Runway's rate card.", "bk.h5": "Your quote", "bk.h6": "Details and payment", "tt.airport": "Airport transfer", "tt.p2p": "Point to point", "tt.hourly": "Hourly charter", "tt.fullday": "Full day (10 h)", "tt.citytour": "City tour", "tt.interemirate": "Inter-emirate", "tt.event": "Event or wedding", "tt.multiday": "Multi-day", "tt.contract": "Recurring contract", "ttd.airport": "Arrivals or departures at DXB, DWC, AUH or SHJ", "ttd.p2p": "One way, with optional stops", "ttd.hourly": "Keep the vehicle by the hour", "ttd.fullday": "One vehicle and driver for 10 hours", "ttd.citytour": "Dubai or Abu Dhabi", "ttd.interemirate": "Between emirates", "ttd.event": "Guest shuttles and wedding cars", "ttd.multiday": "Two days or more", "ttd.contract": "Staff, labour or school runs", "dir.arrival": "Arrival", "dir.departure": "Departure", "city.dubai": "Dubai city tour (half day)", "city.abudhabi": "Abu Dhabi tour (full day)", "ck.staff": "Staff", "ck.labour": "Labour", "ck.school": "School", "dubaiTime": "Dubai time", "optional": "optional", "remove": "Remove", "less": "Fewer", "more": "More", "add": "Add", "days": "days", "pax": "pax", "month": "month", "v.rec": "Recommended for your group", "v.recNote": "The smallest vehicle that fits your seats and bags. Small bags count as half a large bag.", "v.best": "Best fit", "v.split": "Split", "v.roomy": "more room", "v.tooSmall": "too small", "v.bagsTight": "bags will be tight", "v.none": "No vehicle combination fits. Call us and we will plan it with you.", "v.other": "Choose a different vehicle", "v.bagWarn": "Your bags may not fit. Pick a larger vehicle or add one.", "u.each": "each", "u.hour": "per hour, per vehicle ({n})", "u.vehicle": "per vehicle ({n})", "u.booking": "per booking", "q.total": "Total", "q.perMonth": "Per month", "q.inclVat": "Includes 5% VAT", "q.sampleShort": "Sample prices", "q.sampleNote": "Sample prices for preview. Runway sets its real rates before launch.", "q.subtotal": "Subtotal", "q.vat": "VAT {p}%", "q.est": "estimate", "q.return": "return", "q.veh": "vehicles", "q.extraKm": "Extra distance · {km} km × {n}", "q.interEmirate": "Inter-emirate supplement", "q.night": "Night supplement {p}% ({s}–{e})", "q.peak": "Peak date {p}% · {l}", "q.salik": "Salik tolls (~{g} gates)", "q.parkAirport": "Airport parking", "q.parkEvent": "Venue parking", "q.monthly": "Monthly contract", "q.facts": "About {km} km and {min} minutes on the road, from the maps adapter.", "q.hold": "Price held for", "q.expired": "expired", "q.refresh": "Refresh price", "q.breakdown": "Price breakdown", "policy.tolls": "Salik tolls, parking and extra mileage are estimates. Runway confirms them before the trip.", "pay.h": "How would you like to pay?", "pay.deposit": "Pay deposit by card", "pay.full": "Pay in full by card", "pay.driver": "Pay the driver", "pay.bank": "Bank transfer", "pay.invoice": "Company invoice", "payd.deposit": "{p}% now, the rest before the trip", "payd.full": "Nothing more to pay except confirmed tolls and parking", "payd.driver": "Cash or card on the day", "payd.bank": "Runway sends bank details with your confirmation", "payd.invoice": "For companies with an account", "pay.invoiceLocked": "Add your company name to use invoicing", "pay.agree": "I understand tolls and parking are estimates, and that late cancellations may carry a charge.", "pay.payBtn": "Pay {a}", "pay.confirmBtn": "Confirm booking", "pay.notDone": "Payment was not completed. Your booking is not placed yet.", "e.date": "Choose a date.", "e.time": "Choose a time.", "e.past": "That time has passed.", "e.notice": "Please book at least {h} hours ahead, or call us.", "e.place": "Pick a place from the list.", "e.flight": "Enter a flight number like EK 501.", "e.ret": "Add the return date and time.", "e.retAfter": "The return must be after the outbound trip.", "e.hours": "Enter the hours.", "e.pax": "Enter at least 1 passenger.", "e.paxMax": "For very large groups, call us.", "e.seats": "The chosen vehicles seat {s}. You have {p} passengers.", "e.name": "Enter your name.", "e.phone": "Enter a UAE mobile like 050 123 4567 or an international number starting with +.", "e.email": "Enter a valid email.", "e.company": "Company name is needed for invoicing.", "e.agree": "Please tick to continue.", "co.title": "Secure checkout", "co.sim": "Simulated {p} hosted payment page. No real charge.", "co.name": "Name on card", "co.card": "Card number", "co.exp": "Expiry", "co.pay": "Pay {a}", "co.test": "Test card 4242 4242 4242 4242 succeeds. 4000 0000 0000 0002 is declined.", "co.processing": "Processing", "co.retry": "Try again", "co.declined": "The bank declined this card. Try another card.", "co.errName": "Enter the name on the card.", "co.errCard": "Check the card number.", "co.errExp": "Check the expiry date.", "co.errCvv": "Check the CVV.", "conf.h": "Cleared for departure", "conf.paid": "Paid {a}", "conf.requested": "Request received", "conf.pPaid": "Your deposit is in. Runway's team has your booking now and will assign a driver.", "conf.pReq": "Runway's team has your request now and will confirm it shortly.", "conf.ics": "Add to calendar", "conf.gcal": "Google Calendar", "conf.print": "Print or save as PDF", "conf.share": "Share on WhatsApp", "conf.sendRunway": "Send to Runway on WhatsApp", "conf.manage": "Manage booking", "conf.track": "Live trip view", "conf.new": "New booking", "conf.shareText": "My Runway booking {id}", "ics.hint": "If the download did not start, copy this into a file named booking.ics.", "pass.label": "Boarding pass", "pass.date": "DATE", "pass.time": "PICKUP", "pass.pax": "PAX", "pass.bags": "BAGS", "pass.flight": "FLIGHT", "pass.vehicle": "VEHICLE", "pass.status": "STATUS", "pass.total": "TOTAL", "pass.scan": "Show this at pickup", "pass.driver": "Your driver", "pass.driverSoon": "Driver details appear here once assigned.", "st.requested": "Requested", "st.confirmed": "Confirmed", "st.assigned": "Driver assigned", "st.enroute": "On the way", "st.completed": "Completed", "st.cancelled": "Cancelled", "st.scheduled": "Scheduled", "st.open": "Open", "st.dispatched": "Dispatched", "trips.h": "My trips", "trips.p": "Find your booking with its reference and the mobile number you used.", "trips.find": "Find my booking", "trips.magic": "When the email service is live you can also ask for a one-tap sign-in link.", "trips.notFound": "No booking matches that reference and number.", "trips.your": "Booking", "trips.other": "Find another booking", "trips.status": "Trip status", "trips.driver": "Driver", "trips.driverSoon": "A driver is assigned before pickup. You will get a WhatsApp message.", "trips.payment": "Payment", "trips.paid": "Paid", "trips.balance": "Balance", "trips.change": "Change time or passengers", "trips.changeP": "We re-price the trip as you edit. Changes inside the minimum notice need a call.", "trips.apply": "Apply change", "trips.oldTotal": "Current total", "trips.newTotal": "New total", "trips.diff": "Difference", "trips.changed": "Booking updated. Runway has been told.", "trips.cancel": "Cancel booking", "trips.cancelQ": "Cancel this booking?", "trips.cancelFee": "Pickup is in about {h} hours. Cancellation fee: {p}% ({f}).", "trips.refund": "We refund {r} to your card.", "trips.due": "{d} remains due.", "trips.policySample": "Sample cancellation policy until Runway publishes its own.", "trips.cancelYes": "Yes, cancel", "trips.cancelled": "Booking cancelled.", "trips.feeCharged": "fee {f}", "trips.invoice": "VAT invoice", "trips.history": "Booking history", "trips.ask": "Ask on WhatsApp", "trips.waAbout": "Hello Runway, a question about booking {id}.", "inv.title": "Tax invoice", "inv.trnPending": "to be added", "inv.date": "Date", "inv.booking": "Booking", "inv.billTo": "Bill to", "inv.desc": "Description", "inv.amount": "Amount (AED)", "inv.cancelFee": "Cancellation fee ({p}%)", "inv.sample": "Preview document. Amounts use sample rates.", "inv.paid": "Paid", "inv.due": "Due", "trk.h": "Live trip view", "trk.p": "Enter your reference and mobile number to follow your vehicle.", "trk.find": "Show my trip", "trk.trip": "Trip", "trk.live": "Live", "trk.eta": "Arriving in", "trk.left": "{km} km to go", "trk.arrived": "Arrived", "trk.noDriver": "The map goes live once a driver is assigned.", "trk.sim": "Simulated position along the planned route. In live mode this reads Runway's GPS/IVMS feed.", "trk.real": "Live GPS position.", "trk.replay": "Replay the trip", "trk.mapLabel": "Map of the trip route with the vehicle position", "trk.waDriver": "Hello, I am your passenger for {id}.", "corp.h": "Corporate portal", "corp.p": "For staff, labour and school transport contracts: request a contract, upload your manifest, see invoices and trip logs, and ask for a replacement vehicle.", "corp.login": "Preview sign-in as", "corp.loginNote": "Sample company accounts. Live mode uses email sign-in.", "corp.t.request": "Request a contract", "corp.t.manifest": "Staff manifest", "corp.t.invoices": "Invoices", "corp.t.replacement": "Replacement vehicle", "corp.t.log": "Trip log", "corp.reqP": "Tell us the route, shifts and headcount. You see an estimate now and receive a confirmed proposal from Runway.", "corp.headcount": "Headcount", "corp.routeFrom": "Pickup area", "corp.routeTo": "Site, office or school", "corp.shifts": "Shift times", "corp.days": "Operating days", "corp.est": "Estimate", "corp.tripsDay": "trips a day", "corp.send": "Send request", "corp.sent": "Request sent", "corp.sentP": "Reference {id}. It is in Runway's operations dashboard now.", "corp.manP": "Upload a CSV or Excel file with the columns name, phone, pickup_point and shift. We check every row before saving.", "corp.upload": "Upload CSV or Excel", "corp.template": "Get the template", "corp.tplCopied": "Template copied", "corp.reading": "Reading file", "corp.readFail": "We could not read that file.", "corp.empty": "The file has no rows.", "corp.missingCols": "Missing columns: {c}", "corp.checked": "{n} rows checked, {b} need attention.", "corp.pickup": "Pickup point", "corp.shift": "Shift", "corp.check": "Check", "corp.saveMan": "Save {n} valid rows", "corp.manSaved": "Manifest saved.", "corp.saved": "Current manifest: {n} people, saved {d}.", "corp.eName": "name missing", "corp.ePhone": "phone format", "corp.ePickup": "pickup missing", "corp.eUnknown": "pickup not recognised", "corp.eShift": "shift must be HH:MM", "corp.invNo": "Invoice", "corp.net": "Net", "corp.noInv": "No invoices yet.", "corp.invNote": "Sample invoices for preview.", "corp.repP": "Tell dispatch which vehicle needs replacing and where it is.", "corp.repVeh": "Vehicle plate or route", "corp.repVehPh": "e.g. Dubai K 31482 or Morning route", "corp.repWhere": "Where is it now?", "corp.repWhy": "Reason", "corp.repNote": "Notes", "corp.repSend": "Request replacement", "corp.repSent": "Dispatch has your request", "corp.repSentP": "Reference {id}. It shows as an alert in Runway's operations dashboard.", "rep.breakdown": "Breakdown", "rep.accident": "Accident", "rep.ac": "A/C not working", "rep.late": "Vehicle late", "rep.other": "Other", "corp.noContract": "No active contract on this account.", "corp.logP": "{n} of {m} runs completed this month.", "corp.route": "Route", "day.Sun": "Sun", "day.Mon": "Mon", "day.Tue": "Tue", "day.Wed": "Wed", "day.Thu": "Thu", "day.Fri": "Fri", "day.Sat": "Sat", "ba.h": "Booking a Runway bus: today and with Runway One", "ba.p": "A side-by-side look at the customer's path, based on runwaybusrental.com as read on 14 December 2026.", "ba.today": "Today", "ba.with": "With Runway One", "ba.b1": "Customer finds a vehicle on the website. No prices are shown.", "ba.b2": "Every Book Now button opens WhatsApp. Some of those links do not open correctly.", "ba.b3": "Customer waits for someone to reply with availability and a price.", "ba.wait": "At night and on busy days this depends on someone answering.", "ba.b4": "Details go back and forth in chat until the trip is agreed.", "ba.b5": "The booking lives in a chat thread, not in a system the team can see.", "ba.a1": "Customer picks a trip type and sees the right vehicle for the group.", "ba.a2": "A full price appears at once: fare, extras, VAT and toll estimates.", "ba.a3": "Customer pays a deposit, pays the driver, or asks for an invoice.", "ba.a4": "A boarding pass arrives with a QR code, calendar entry and WhatsApp copy for Runway.", "ba.a5": "The booking lands in the operations dashboard, ready to assign and track.", "ba.gaps": "What the current site leaves open", "ba.g1t": "Online booking", "ba.g1": "The site mentions online reservations and instant confirmation, but booking happens by phone and WhatsApp.", "ba.g2t": "Prices", "ba.g2": "No prices appear anywhere, so every enquiry starts with a question.", "ba.g3t": "Consistency", "ba.g3": "Seat, luggage and door counts differ between fleet cards and detail pages, and a few names are misspelt.", "ba.g4t": "Footer and About", "ba.g4": "The footer shows 2023 and some template text; the About section stops mid-sentence.", "ba.g5t": "Coverage at night", "ba.g5": "Enquiries at night or on busy days wait until someone can answer.", "ba.src": "Source: runwaybusrental.com, read 14 Dec 2026.", "ba.try": "Try the booking flow", "tour.btn": "Tour", "tour.start": "Watch the 90-second tour", "tour.pause": "Pause", "tour.resume": "Resume", "tour.exit": "Exit tour", "tour.s1.t": "A 30-person pickup at DXB, 23:40", "tour.s1.p": "Flight EK 512 lands late. The trip is set up in seconds: airport, flight number, landing time and drop-off at JBR.", "tour.s2.t": "The right vehicle, chosen for you", "tour.s2.p": "30 passengers with light luggage: the 30-seat Coaster is the best fit, with a roomier option beside it.", "tour.s3.t": "Extras priced from the rate card", "tour.s3.p": "A name board in arrivals and chilled water on board.", "tour.s4.t": "An instant, transparent quote", "tour.s4.p": "Fare, night supplement, extras, 5% VAT and toll estimates. The price is held for 30 minutes.", "tour.s5.t": "Pay the deposit, get the boarding pass", "tour.s5.p": "A simulated card checkout, then a boarding pass with a real QR code from the booking reference.", "tour.s6.t": "It lands in the operations dashboard", "tour.s6.p": "Runway's team sees the new booking on the live board straight away.", "tour.s7.t": "Assign a Coaster and a driver", "tour.s7.p": "The dashboard checks for double-bookings and seat count before it lets the assignment through.", "tour.s8.t": "On the live map", "tour.s8.p": "The customer follows the vehicle and the arrival time. In live mode this reads Runway's GPS feed.", "tour.s9.t": "That is Runway One", "tour.s9.p": "Booking, payment, dispatch and tracking in one product. See what changes compared with today.", "ch.title": "Runway assistant", "ch.sub": "Usually replies instantly", "ch.open": "Open the Runway assistant", "ch.ph": "Ask about vehicles, prices, payment…", "ch.send": "Send", "ch.hello": "Hello. I can suggest a vehicle, price an airport transfer, or start a booking. What do you need?", "ch.m.vehicle": "Which vehicle for my group?", "ch.m.airport": "Airport transfer price", "ch.m.book": "Book a trip", "ch.m.cancel": "Cancellation", "ch.m.pay": "Payment methods", "ch.m.areas": "Areas served", "ch.m.human": "Talk to a person", "ch.howMany": "How many passengers?", "ch.vehicle": "For {n} people with typical luggage, the {v} fits ({s} seats, {b} large bags).", "ch.tooMany": "That is a very large group. Talk to the team and they will plan it.", "ch.airport": "{ap} to {d} for {n} people in the {v}: from {p} including VAT.", "ch.airportNote": "Tolls and parking are estimates, confirmed before the trip. Tap below to set the date and time.", "ch.continue": "Continue in the booking flow", "ch.cancel": "You can cancel from My trips. The fee depends on how close to pickup you cancel:\n{tiers}", "ch.tier": "· {h}+ hours before: {p}%", "ch.pay": "You can pay a deposit or the full amount by card, pay the driver in cash or by card, pay by bank transfer, or use invoicing for company contracts.", "ch.areas": "Dubai and all emirates, including Abu Dhabi, Sharjah and Ajman.", "ch.driver": "Every rental includes a driver. There is no self-drive.", "ch.hours": "We are open 24/7.", "ch.hoursAsk": "Ask the team on WhatsApp for current hours.", "ch.human": "A person from Runway can help on WhatsApp.", "ch.fallback": "I can help with vehicles, prices, booking, payment and cancellation. Or talk to a person.", "ch.b.type": "What kind of trip?", "ch.b.date": "Which date? You can type a date like 20/12.", "ch.b.dateBad": "Please give a date from today onwards, like 20/12.", "ch.b.time": "What time, Dubai time? For example 23:40 or 9am.", "ch.b.where": "Where should we drop you from the airport?", "ch.b.from": "Where is the pickup?", "ch.b.unknown": "I could not find that place. Try an area like Marina or Deira.", "ch.b.done": "{tt} on {d} at {tm} for {n} people from {p}. Suggested vehicle: {v}.", "ch.tomorrow": "Tomorrow", "ch.in3": "In 3 days", "back": "Back", "next": "Next", "cancel": "Cancel", "confirm": "Confirm", "close": "Close", "copy": "Copy", "copied": "Copied", "copyManually": "Copy this text", "printHint": "If printing is blocked here, open the page in your browser to print.", "save": "Save", "saved": "Saved", "open": "Open", "view": "View", "exportCsv": "Export CSV", "csvCopied": "CSV copied to clipboard", "src.website": "Website", "src.whatsapp": "WhatsApp", "src.phone": "Phone", "src.corporate": "Corporate form", "enq.open": "Open", "enq.followed": "Followed up", "enq.won": "Won", "enq.lost": "Lost", "rng.upcoming": "Upcoming", "rng.today": "Today", "rng.past": "Past", "rng.all": "All", "ops.tab.today": "Today", "ops.tab.bookings": "Bookings", "ops.tab.fleet": "Fleet calendar", "ops.tab.drivers": "Drivers", "ops.tab.enquiries": "Enquiries", "ops.tab.revenue": "Revenue", "ops.tab.outbox": "Messages", "ops.tab.settings": "Settings", "ops.role": "Role", "ops.role.owner": "Owner", "ops.role.dispatcher": "Dispatcher", "ops.role.accounts": "Accounts", "ops.password": "Password", "ops.signin": "Sign in to operations", "ops.signinBtn": "Sign in", "ops.badPw": "That password is not right.", "ops.previewLogin": "Preview login for this demo. Password: {pw}. Live mode uses Supabase Auth with real accounts.", "ops.logout": "Sign out", "ops.site": "Public site", "ops.today": "Today", "ops.k.trips": "Trips today and next 24 h", "ops.k.unassigned": "Not yet assigned", "ops.k.onway": "On the way", "ops.k.booked": "Booked today", "ops.exVat": "excl. VAT", "ops.alerts": "Alerts", "ops.noAlerts": "No alerts. Everything is covered.", "ops.board": "Live board", "ops.search": "Search reference, name or phone", "ops.allStatus": "All statuses", "ops.allSources": "All sources", "ops.results": "bookings", "ops.customer": "Customer", "ops.source": "Source", "ops.trip": "Trip", "ops.quote": "Quote", "ops.confirm": "Confirm", "ops.reject": "Reject", "ops.rejectQ": "Reject this booking?", "ops.rejectP": "The customer gets a message and the booking is cancelled.", "ops.requote": "Re-quote", "ops.adjust": "Adjustment (AED, + or −)", "ops.sendQuote": "Save and send to customer", "ops.quoteSent": "New quote sent.", "ops.markEnroute": "Mark on the way", "ops.markDone": "Mark completed", "ops.remind": "Send 1-hour reminder", "ops.reminded": "Reminder sent.", "ops.done": "Done.", "ops.assign": "Assign vehicle and driver", "ops.vehicleN": "Vehicle {n}", "ops.assignBtn": "Assign", "ops.assigned": "Assigned. Driver details sent to the customer.", "ops.conflicts": "Conflicts found", "ops.noConflict": "No conflicts.", "ops.override": "Assign anyway (owner or dispatcher override)", "ops.cVehicle": "Vehicle {plate} is already on {id} at {when}.", "ops.cDriver": "{name} is already driving {id} at {when}.", "ops.cMaint": "Vehicle {plate} is in maintenance then.", "ops.cSameUnit": "The same vehicle is selected twice.", "ops.cSameDriver": "The same driver is selected twice.", "ops.cSeats": "Selected vehicles seat {s}; the booking has {p} passengers.", "ops.maint": "Maintenance", "ops.util": "use", "ops.addMaint": "Add maintenance block", "ops.ganttP": "Next 7 days. Drag a trip to another vehicle to reassign it; conflicts are checked first.", "ops.unitsNote": "One sample unit per vehicle type. Add Runway's full fleet with plates in Settings or the database.", "ops.reassign": "Reassign", "ops.reassignAnyway": "Reassign anyway?", "ops.reassigned": "Vehicle reassigned.", "ops.langs": "Languages", "ops.shift": "Shift", "ops.licence": "Licence expiry", "ops.hours7": "Hours, last 7 days", "ops.next": "Next trip", "ops.expired": "Expired", "ops.renew": "Renew by", "ops.enqP": "Quotes that did not become bookings, plus corporate deals. Follow up in one tap.", "ops.followUp": "WhatsApp follow-up", "ops.convert": "Convert to booking", "ops.converted": "Booking {id} created.", "ops.repReqs": "Replacement requests", "ops.dispatched": "Mark dispatched", "ops.dispatchedDone": "Dispatched", "ops.revP": "Revenue excludes VAT and toll estimates. Cancelled bookings are excluded. Sample data until real bookings arrive.", "ops.k.bookings": "Bookings", "ops.k.revenue": "Revenue", "ops.k.aov": "Average order", "ops.k.cancel": "Cancellation rate", "ops.byWeek": "Revenue by week", "ops.byService": "By service", "ops.bySource": "By source", "ops.byVehicle": "By vehicle", "ops.outP": "WhatsApp and email messages. In simulated mode they are logged here with a wa.me link; in live mode they go through the WhatsApp Cloud API and Resend.", "ops.openWa": "Open in WhatsApp", "ops.outEmpty": "No messages yet.", "al.unassigned": "{id} picks up {rel} and has no driver yet.", "al.late": "{id} was due {rel} and is not on the way.", "al.overlap": "{id}: {m}", "al.licExp": "{n}: licence expired {d}.", "al.licSoon": "{n}: licence expires {d}.", "al.replacement": "Replacement requested {id} · {c} at {w}.", "al.newWeb": "New website booking {id} ({rel}) waiting for confirmation.", "set.company": "Company details", "set.claims": "Public claims", "set.claimsP": "Only switched-on claims appear on the public site. Switch one on only after Runway confirms it.", "set.testimonials": "Testimonials", "set.testP": "Four testimonials exist on the current site. Paste their exact text and switch on once approved.", "set.testOn": "Show testimonials", "set.rates": "Rates (AED, excl. VAT)", "set.ratesP": "Untick Sample for each vehicle once the price is confirmed. The preview ribbon disappears when no rate is a sample.", "set.extras": "Extras", "set.rules": "Rules", "set.booking": "Booking and cancellation", "set.adapters": "Integrations", "set.adaptersP": "Modes are set in src/config.js. See README for what each live mode needs.", "set.data": "Data", "set.export": "Export settings (JSON)", "set.reset": "Reset demo data", "set.resetP": "This clears all bookings and settings on this device and re-creates the sample data.", "set.resetDone": "Demo data reset.", "set.audit": "Recent activity", "cc.built": "Designed & built by", "cc.panel": "Runway One is a working product prepared by Convo & Connect for Runway Bus Rental: booking, live tracking, corporate portal, operations and the assistant. Everything runs today in simulated mode, and each live connection (payments, WhatsApp, maps, email) is a configured switch.", "credits.h": "Credits", "credits.p": "Photos are representative stock from Unsplash, used under the Unsplash License, until Runway's own fleet photography replaces them. No photo shows another operator's branding.", "credits.code": "Code and fonts", "credits.link": "Photo & software credits", "photo.rep": "Representative photos. Runway's own fleet photos replace these before launch.", "photo.repShort": "Representative photo"}, "ar": {"_note": "Arabic for the public site, booking flow, My trips, tracking, corporate portal and assistant. The internal Ops dashboard is English and falls back to en.json. Have a native copywriter review before launch.", "title.tag": "حافلات وفانات مع سائق في دبي", "brand.sub": "تأجير الحافلات · دبي", "menu": "القائمة", "nav.label": "الرئيسية", "nav.fleet": "الأسطول", "nav.services": "الخدمات", "nav.corporate": "الشركات", "nav.trips": "رحلاتي", "nav.track": "تتبع رحلة", "nav.ops": "دخول فريق العمليات", "nav.ba": "قبل / بعد", "nav.book": "احجز الآن", "ribbon.b": "أسعار تجريبية للعرض.", "ribbon.t": "تؤكد رنواي الأسعار الفعلية قبل الإطلاق.", "hero.h": "مجموعتك <span>جاهزة للإقلاع.</span>", "hero.lede": "حافلات وفانات مع سائق في دبي وجميع الإمارات. اعرف السعر، واحجز في دقائق، وتابع سائقك حتى الباب.", "qq.label": "تسعير سريع", "qq.go": "اعرض السعر", "f.tripType": "نوع الرحلة", "f.date": "التاريخ", "f.time": "وقت الاستلام", "f.pax": "الركاب", "f.from": "من", "f.to": "إلى", "f.when": "الموعد", "f.vehicle": "المركبة", "f.distance": "المسافة", "f.direction": "الاتجاه", "f.airport": "المطار", "f.flight": "رقم الرحلة", "f.dropTo": "منطقة التوصيل أو الفندق", "f.pickFrom": "منطقة الاستلام أو الفندق", "f.pickup": "مكان الاستلام", "f.dropoff": "مكان التوصيل", "f.toOptional": "الوجهة (اختياري)", "f.venue": "مكان المناسبة", "f.site": "موقع العمل أو المدرسة", "f.tour": "الجولة", "f.contract": "نوع العقد", "f.startDate": "تاريخ البدء", "f.landing": "وقت الهبوط", "f.firstPickup": "أول استلام", "f.hours": "الساعات", "f.days": "الأيام", "f.months": "الأشهر", "f.tripsPerDay": "عدد الرحلات يوميًا", "f.pickupNote": "اسم المبنى أو البوابة أو الفندق", "f.stops": "محطات إضافية", "f.stop": "محطة", "f.addStop": "أضف محطة", "f.return": "أضف رحلة عودة", "f.retDate": "تاريخ العودة", "f.retTime": "وقت العودة", "f.big": "حقائب كبيرة", "f.small": "حقائب صغيرة", "f.name": "الاسم الكامل", "f.phone": "رقم الجوال", "f.email": "البريد الإلكتروني", "f.company": "الشركة", "f.companyHint": "يتيح الدفع بالفاتورة", "f.ref": "رقم الحجز", "ph.from": "مطار أو منطقة أو فندق", "ph.to": "إلى أين؟", "ph.search": "اكتب اسم منطقة أو معلم أو مطار", "ph.note": "مثال: صالة الوصول، المبنى 3", "ac.none": "لا توجد نتيجة. جرّب اسم منطقة.", "svc.h": "كل أنواع رحلات المجموعات", "svc.p": "كل خدمة تفتح نموذج الحجز معدًّا لها مسبقًا.", "svc.go": "خطط لهذه الرحلة", "svc.book": "اعرف السعر", "svc.request": "اطلب عقدًا", "svc.how": "كيف تعمل", "svc.vehicles": "المركبات المناسبة", "svcx.airport.1": "أخبرنا برقم رحلتك. نتابع وقت الهبوط حتى لو تأخرت الرحلة.", "svcx.airport.2": "اطلب لوحة بالاسم وسينتظرك السائق في صالة الوصول.", "svcx.airport.3": "المجموعات الكبيرة توزَّع على أكثر من مركبة تلقائيًا.", "svcx.airport.4": "رسوم سالك ومواقف المطار تظهر قبل الحجز.", "svcx.citytour.1": "دبي في نصف يوم، وأبوظبي في يوم كامل من دبي.", "svcx.citytour.2": "ينتظرك السائق عند كل محطة.", "svcx.citytour.3": "أضف الماء أو مقاعد الأطفال أو سائقًا يتحدث العربية.", "svcx.contract.1": "أرسل المسارات والورديات وعدد الأشخاص والأيام.", "svcx.contract.2": "ترد رنواي بعرض شهري مؤكد.", "svcx.contract.3": "ارفع قائمة الموظفين واطّلع على الفواتير وسجل الرحلات في بوابة الشركات.", "svcx.p2p.1": "من فندق إلى فندق أو قاعة أو مطار.", "svcx.p2p.2": "أضف محطات في الطريق.", "svcx.p2p.3": "احجز رحلة العودة في الطلب نفسه.", "svcx.event.1": "نقل الضيوف بالساعة، بحد أدنى خمس ساعات.", "svcx.event.2": "مركبات مزينة للأعراس.", "svcx.event.3": "عدة مركبات في حجز واحد.", "svcx.fullday.1": "عشر ساعات مع مركبة وسائق.", "svcx.fullday.2": "اذهبوا حيث تشاء العائلة وبالترتيب الذي تريده.", "svcx.fullday.3": "أضف مقاعد الأطفال.", "fleet.h": "لوحة المغادرة", "fleet.p": "تسعة أنواع من المركبات، من كرنفال بسبعة مقاعد إلى حافلة بثلاثة وخمسين مقعدًا. كلها مع سائق.", "fleet.others": "مركبات أخرى", "board.title": "RUNWAY · الأسطول", "board.vehicle": "المركبة", "board.seats": "مقاعد", "board.bags": "حقائب", "board.best": "الأنسب لـ", "board.status": "الليلة", "board.note": "التوفر إرشادي، ويؤكد فريق رنواي حجزك.", "av.tonight": "متاحة الليلة", "av.limited": "محدودة الليلة · اسألنا", "av.ask": "اسأل عن التوفر", "how.h": "ثلاث خطوات حتى باب المركبة", "how.t1": "السعر في دقيقة", "how.p1": "أخبرنا بالرحلة والمجموعة، وسترى السعر كاملًا شاملًا الضريبة.", "how.t2": "احجز وادفع بطريقتك", "how.p2": "عربون بالبطاقة، أو الدفع كاملًا، أو للسائق، أو تحويل بنكي، أو فاتورة للشركات.", "how.t3": "تابع سائقك", "how.p3": "بطاقة صعود برقم حجزك، ثم بيانات السائق وخريطة مباشرة.", "corpT.h": "عقود نقل الموظفين والعمال والمدارس", "corpT.p": "مسارات يومية بورديات ثابتة، وفواتير شهرية، وبوابة واحدة لقوائم الموظفين وسجل الرحلات.", "corpT.cta": "افتح بوابة الشركات", "corpT.cta2": "نقل الموظفين", "corpT.l1": "اطلب عقدًا بالمسارات والورديات وعدد الأشخاص", "corpT.l2": "ارفع قائمة الموظفين من ملف CSV أو Excel", "corpT.l3": "فواتير ضريبية شهرية وسجل للرحلات", "corpT.l4": "اطلب مركبة بديلة بخطوة واحدة", "ts.h": "ماذا يقول العملاء", "faq.h": "الأسئلة الأكثر تكرارًا", "faq.q1": "هل تأتي المركبات مع سائق؟", "faq.a1": "نعم. كل تأجير يشمل سائقًا محترفًا، ولا نقدم خدمة القيادة الذاتية.", "faq.q2": "هل تشمل الأسعار سالك والمواقف؟", "faq.a2": "رسوم سالك والمواقف والكيلومترات الإضافية تظهر قبل الحجز كتقديرات، ونؤكدها قبل الرحلة.", "faq.q3": "كيف أدفع؟", "faq.a3": "بالبطاقة عبر الإنترنت (عربون أو المبلغ كاملًا)، أو نقدًا أو بالبطاقة للسائق، أو بتحويل بنكي، أو بفاتورة للشركات ذات العقود الطويلة.", "faq.q4": "هل يمكنني الإلغاء؟", "faq.a4": "نعم، من صفحة رحلاتي. قد يترتب على الإلغاء المتأخر رسم، وسترى المبلغ قبل التأكيد.", "faq.q5": "أين تعملون؟", "faq.a5": "في دبي وجميع الإمارات، ومنها أبوظبي والشارقة وعجمان.", "faq.q6": "ماذا لو كانت مجموعتي أكبر من حافلة واحدة؟", "faq.a6": "يقترح نموذج الحجز التوزيع، مثل حافلة بثلاثة وخمسين مقعدًا وسبرينتر بتسعة عشر مقعدًا لسبعين شخصًا، ويسعّره لك.", "ct.h": "تحدث إلى الفريق", "ct.p": "اتصل أو راسلنا عبر واتساب أو البريد. أو احجز بنفسك عبر الإنترنت في أي وقت.", "ct.call": "اضغط للاتصال", "ct.mail": "عروض الأسعار والفواتير", "ct.map": "افتح في خرائط Google", "ct.mapLabel": "خريطة تُظهر المدينة العالمية في دبي", "foot.contact": "التواصل", "foot.more": "الإدارة", "foot.prices": "الأسعار لا تشمل ضريبة القيمة المضافة ما لم يُذكر. رسوم سالك والمواقف تقديرية حتى تأكيدها.", "credit": "أُعدّ لرنواي لتأجير الحافلات بواسطة {by}", "wa.hello": "مرحبًا رنواي، أود الحصول على عرض سعر.", "wa.vehicle": "مرحبًا رنواي، أود حجز {v}.", "gallery": "معرض الصور", "photoSlot": "مكان صورة", "bagsLarge": "حقائب كبيرة", "features": "المزايا", "feat.ac": "تكييف", "feat.usb": "شحن USB", "feat.wifi": "واي فاي", "featPending": "تؤكد رنواي قائمة المزايا قبل الإطلاق.", "from.airport": "توصيل المطار ابتداءً من", "from.full": "يوم كامل (10 ساعات) ابتداءً من", "price.sampleNote": "سعر تجريبي للعرض، لا يشمل الضريبة.", "price.exVat": "لا يشمل الضريبة.", "bookThis": "احجز هذه المركبة", "s.trip": "الرحلة", "s.when": "الموعد والمكان", "s.group": "المجموعة", "s.extras": "الإضافات", "s.quote": "السعر", "s.pay": "البيانات", "s.done": "بطاقة الصعود", "bk.progress": "مراحل الحجز", "bk.summary": "رحلتك", "bk.saved": "حُفظت المسودة على هذا الجهاز", "bk.toDetails": "تابع إلى البيانات", "bk.holdRefreshed": "تم تجديد تثبيت السعر.", "bk.lost": "تعذّر العثور على هذا الحجز.", "bk.h1": "ما نوع الرحلة؟", "bk.p1": "اختر نوعًا، ويمكنك تغييره لاحقًا.", "bk.h2": "الموعد والمكان", "bk.p2": "الأوقات بتوقيت دبي. احجز عبر الإنترنت قبل {h} ساعات على الأقل، وللمواعيد الأقرب اتصل أو راسلنا عبر واتساب.", "bk.h3": "مجموعتك", "bk.h4": "الإضافات", "bk.p4": "اختيارية. الأسعار من جدول أسعار رنواي.", "bk.h5": "عرض السعر", "bk.h6": "البيانات والدفع", "tt.airport": "توصيل المطار", "tt.p2p": "من نقطة إلى نقطة", "tt.hourly": "تأجير بالساعة", "tt.fullday": "يوم كامل (10 ساعات)", "tt.citytour": "جولة في المدينة", "tt.interemirate": "بين الإمارات", "tt.event": "مناسبة أو عرس", "tt.multiday": "عدة أيام", "tt.contract": "عقد متكرر", "ttd.airport": "وصول أو مغادرة في DXB أو DWC أو AUH أو SHJ", "ttd.p2p": "اتجاه واحد مع محطات اختيارية", "ttd.hourly": "احتفظ بالمركبة بالساعة", "ttd.fullday": "مركبة وسائق لعشر ساعات", "ttd.citytour": "دبي أو أبوظبي", "ttd.interemirate": "بين الإمارات", "ttd.event": "نقل الضيوف وسيارات الأعراس", "ttd.multiday": "يومان أو أكثر", "ttd.contract": "نقل الموظفين أو العمال أو الطلاب", "dir.arrival": "وصول", "dir.departure": "مغادرة", "city.dubai": "جولة في دبي (نصف يوم)", "city.abudhabi": "جولة في أبوظبي (يوم كامل)", "ck.staff": "موظفون", "ck.labour": "عمال", "ck.school": "مدرسة", "dubaiTime": "بتوقيت دبي", "optional": "اختياري", "remove": "إزالة", "less": "أقل", "more": "أكثر", "add": "أضف", "days": "أيام", "pax": "راكب", "month": "شهر", "v.rec": "المقترح لمجموعتك", "v.recNote": "أصغر مركبة تتسع للمقاعد والحقائب. الحقيبة الصغيرة تُحسب نصف حقيبة كبيرة.", "v.best": "الأنسب", "v.split": "توزيع", "v.roomy": "مساحة أكبر", "v.tooSmall": "صغيرة جدًا", "v.bagsTight": "الحقائب قد لا تتسع بسهولة", "v.none": "لا يوجد توزيع مناسب. اتصل بنا وسنخطط معك.", "v.other": "اختر مركبة أخرى", "v.bagWarn": "قد لا تتسع حقائبك. اختر مركبة أكبر أو أضف مركبة.", "u.each": "للواحد", "u.hour": "للساعة لكل مركبة ({n})", "u.vehicle": "لكل مركبة ({n})", "u.booking": "للحجز", "q.total": "الإجمالي", "q.perMonth": "شهريًا", "q.inclVat": "يشمل ضريبة القيمة المضافة 5%", "q.sampleShort": "أسعار تجريبية", "q.sampleNote": "أسعار تجريبية للعرض. تحدد رنواي أسعارها الفعلية قبل الإطلاق.", "q.subtotal": "المجموع الفرعي", "q.vat": "ضريبة القيمة المضافة {p}%", "q.est": "تقديري", "q.return": "ذهاب وعودة", "q.veh": "مركبات", "q.extraKm": "مسافة إضافية · {km} كم × {n}", "q.interEmirate": "رسوم التنقل بين الإمارات", "q.night": "رسوم ليلية {p}% ({s}–{e})", "q.peak": "موسم ذروة {p}% · {l}", "q.salik": "رسوم سالك (~{g} بوابات)", "q.parkAirport": "مواقف المطار", "q.parkEvent": "مواقف مكان المناسبة", "q.monthly": "عقد شهري", "q.facts": "حوالي {km} كم و{min} دقيقة على الطريق.", "q.hold": "السعر مثبّت لمدة", "q.expired": "انتهت المدة", "q.refresh": "حدّث السعر", "q.breakdown": "تفاصيل السعر", "policy.tolls": "رسوم سالك والمواقف والكيلومترات الإضافية تقديرية، وتؤكدها رنواي قبل الرحلة.", "pay.h": "كيف تفضّل الدفع؟", "pay.deposit": "ادفع عربونًا بالبطاقة", "pay.full": "ادفع المبلغ كاملًا بالبطاقة", "pay.driver": "الدفع للسائق", "pay.bank": "تحويل بنكي", "pay.invoice": "فاتورة للشركة", "payd.deposit": "{p}% الآن والباقي قبل الرحلة", "payd.full": "لا شيء إضافي سوى سالك والمواقف بعد تأكيدها", "payd.driver": "نقدًا أو بالبطاقة يوم الرحلة", "payd.bank": "ترسل رنواي بيانات الحساب مع التأكيد", "payd.invoice": "للشركات التي لديها حساب", "pay.invoiceLocked": "أضف اسم شركتك لاستخدام الفاتورة", "pay.agree": "أفهم أن رسوم سالك والمواقف تقديرية، وأن الإلغاء المتأخر قد يترتب عليه رسم.", "pay.payBtn": "ادفع {a}", "pay.confirmBtn": "أكّد الحجز", "pay.notDone": "لم يكتمل الدفع، ولم يُسجَّل الحجز بعد.", "e.date": "اختر تاريخًا.", "e.time": "اختر وقتًا.", "e.past": "هذا الوقت قد مضى.", "e.notice": "يرجى الحجز قبل {h} ساعات على الأقل، أو الاتصال بنا.", "e.place": "اختر مكانًا من القائمة.", "e.flight": "أدخل رقم رحلة مثل EK 501.", "e.ret": "أضف تاريخ ووقت العودة.", "e.retAfter": "يجب أن تكون العودة بعد رحلة الذهاب.", "e.hours": "أدخل عدد الساعات.", "e.pax": "أدخل راكبًا واحدًا على الأقل.", "e.paxMax": "للمجموعات الكبيرة جدًا اتصل بنا.", "e.seats": "المركبات المختارة تتسع لـ {s} مقعدًا، ولديك {p} راكبًا.", "e.name": "أدخل اسمك.", "e.phone": "أدخل رقم جوال إماراتي مثل 050 123 4567 أو رقمًا دوليًا يبدأ بـ +.", "e.email": "أدخل بريدًا إلكترونيًا صحيحًا.", "e.company": "اسم الشركة مطلوب للفاتورة.", "e.agree": "يرجى وضع علامة للمتابعة.", "co.title": "دفع آمن", "co.sim": "صفحة دفع تجريبية ({p}). لن يُخصم أي مبلغ.", "co.name": "الاسم على البطاقة", "co.card": "رقم البطاقة", "co.exp": "تاريخ الانتهاء", "co.pay": "ادفع {a}", "co.test": "بطاقة الاختبار 4242 4242 4242 4242 تنجح، و4000 0000 0000 0002 تُرفض.", "co.processing": "جارٍ المعالجة", "co.retry": "حاول مجددًا", "co.declined": "رفض البنك هذه البطاقة. جرّب بطاقة أخرى.", "co.errName": "أدخل الاسم على البطاقة.", "co.errCard": "تحقق من رقم البطاقة.", "co.errExp": "تحقق من تاريخ الانتهاء.", "co.errCvv": "تحقق من رمز CVV.", "conf.h": "جاهزون للإقلاع", "conf.paid": "تم دفع {a}", "conf.requested": "تم استلام الطلب", "conf.pPaid": "وصل العربون. حجزك الآن لدى فريق رنواي وسيعيّن سائقًا.", "conf.pReq": "طلبك الآن لدى فريق رنواي وسيؤكده قريبًا.", "conf.ics": "أضف إلى التقويم", "conf.gcal": "تقويم Google", "conf.print": "اطبع أو احفظ PDF", "conf.share": "شارك عبر واتساب", "conf.sendRunway": "أرسل إلى رنواي عبر واتساب", "conf.manage": "إدارة الحجز", "conf.track": "تتبع الرحلة مباشرة", "conf.new": "حجز جديد", "conf.shareText": "حجزي مع رنواي {id}", "ics.hint": "إذا لم يبدأ التنزيل، انسخ هذا النص إلى ملف باسم booking.ics.", "pass.label": "بطاقة الصعود", "pass.date": "التاريخ", "pass.time": "الاستلام", "pass.pax": "الركاب", "pass.bags": "الحقائب", "pass.flight": "الرحلة", "pass.vehicle": "المركبة", "pass.status": "الحالة", "pass.total": "الإجمالي", "pass.scan": "اعرض هذه عند الاستلام", "pass.driver": "سائقك", "pass.driverSoon": "تظهر بيانات السائق هنا بعد تعيينه.", "st.requested": "مطلوب", "st.confirmed": "مؤكد", "st.assigned": "تم تعيين السائق", "st.enroute": "في الطريق", "st.completed": "مكتمل", "st.cancelled": "ملغى", "st.scheduled": "مجدول", "st.open": "مفتوح", "st.dispatched": "أُرسلت", "trips.h": "رحلاتي", "trips.p": "ابحث عن حجزك برقم الحجز ورقم الجوال الذي استخدمته.", "trips.find": "ابحث عن حجزي", "trips.magic": "عند تفعيل خدمة البريد يمكنك أيضًا طلب رابط دخول بضغطة واحدة.", "trips.notFound": "لا يوجد حجز يطابق هذا الرقم والجوال.", "trips.your": "الحجز", "trips.other": "ابحث عن حجز آخر", "trips.status": "حالة الرحلة", "trips.driver": "السائق", "trips.driverSoon": "يُعيَّن السائق قبل الاستلام وتصلك رسالة واتساب.", "trips.payment": "الدفع", "trips.paid": "المدفوع", "trips.balance": "المتبقي", "trips.change": "تغيير الوقت أو عدد الركاب", "trips.changeP": "نعيد تسعير الرحلة أثناء التعديل. التغييرات ضمن مهلة الحجز الدنيا تحتاج اتصالًا.", "trips.apply": "طبّق التغيير", "trips.oldTotal": "الإجمالي الحالي", "trips.newTotal": "الإجمالي الجديد", "trips.diff": "الفرق", "trips.changed": "تم تحديث الحجز وإبلاغ رنواي.", "trips.cancel": "إلغاء الحجز", "trips.cancelQ": "هل تريد إلغاء هذا الحجز؟", "trips.cancelFee": "موعد الاستلام بعد حوالي {h} ساعة. رسم الإلغاء: {p}% ({f}).", "trips.refund": "سنعيد {r} إلى بطاقتك.", "trips.due": "يبقى {d} مستحقًا.", "trips.policySample": "سياسة إلغاء تجريبية حتى تنشر رنواي سياستها.", "trips.cancelYes": "نعم، ألغِ الحجز", "trips.cancelled": "تم إلغاء الحجز.", "trips.feeCharged": "رسم {f}", "trips.invoice": "فاتورة ضريبية", "trips.history": "سجل الحجز", "trips.ask": "اسأل عبر واتساب", "trips.waAbout": "مرحبًا رنواي، لدي سؤال عن الحجز {id}.", "inv.title": "فاتورة ضريبية", "inv.trnPending": "سيُضاف لاحقًا", "inv.date": "التاريخ", "inv.booking": "الحجز", "inv.billTo": "إلى", "inv.desc": "الوصف", "inv.amount": "المبلغ (درهم)", "inv.cancelFee": "رسم إلغاء ({p}%)", "inv.sample": "مستند للعرض. المبالغ بأسعار تجريبية.", "inv.paid": "مدفوعة", "inv.due": "مستحقة", "trk.h": "تتبع الرحلة مباشرة", "trk.p": "أدخل رقم الحجز ورقم الجوال لمتابعة مركبتك.", "trk.find": "اعرض رحلتي", "trk.trip": "الرحلة", "trk.live": "مباشر", "trk.eta": "الوصول خلال", "trk.left": "متبقٍ {km} كم", "trk.arrived": "وصلت", "trk.noDriver": "تعمل الخريطة بعد تعيين السائق.", "trk.sim": "موقع تجريبي على المسار المخطط. في الوضع الفعلي يُقرأ من نظام GPS/IVMS لدى رنواي.", "trk.real": "موقع GPS مباشر.", "trk.replay": "أعد عرض الرحلة", "trk.mapLabel": "خريطة مسار الرحلة وموقع المركبة", "trk.waDriver": "مرحبًا، أنا راكب الحجز {id}.", "corp.h": "بوابة الشركات", "corp.p": "لعقود نقل الموظفين والعمال والطلاب: اطلب عقدًا، وارفع قائمة الموظفين، واطّلع على الفواتير وسجل الرحلات، واطلب مركبة بديلة.", "corp.login": "دخول تجريبي باسم", "corp.loginNote": "حسابات شركات تجريبية. يعتمد الوضع الفعلي على الدخول بالبريد.", "corp.t.request": "اطلب عقدًا", "corp.t.manifest": "قائمة الموظفين", "corp.t.invoices": "الفواتير", "corp.t.replacement": "مركبة بديلة", "corp.t.log": "سجل الرحلات", "corp.reqP": "أخبرنا بالمسار والورديات وعدد الأشخاص. سترى تقديرًا الآن ويصلك عرض مؤكد من رنواي.", "corp.headcount": "عدد الأشخاص", "corp.routeFrom": "منطقة الاستلام", "corp.routeTo": "الموقع أو المكتب أو المدرسة", "corp.shifts": "أوقات الورديات", "corp.days": "أيام التشغيل", "corp.est": "التقدير", "corp.tripsDay": "رحلات يوميًا", "corp.send": "أرسل الطلب", "corp.sent": "تم إرسال الطلب", "corp.sentP": "المرجع {id}. وصل الآن إلى لوحة عمليات رنواي.", "corp.manP": "ارفع ملف CSV أو Excel بالأعمدة name وphone وpickup_point وshift. نتحقق من كل صف قبل الحفظ.", "corp.upload": "ارفع CSV أو Excel", "corp.template": "احصل على النموذج", "corp.tplCopied": "تم نسخ النموذج", "corp.reading": "جارٍ قراءة الملف", "corp.readFail": "تعذّرت قراءة الملف.", "corp.empty": "الملف لا يحتوي على صفوف.", "corp.missingCols": "أعمدة ناقصة: {c}", "corp.checked": "تم فحص {n} صفًا، {b} بحاجة إلى مراجعة.", "corp.pickup": "نقطة الاستلام", "corp.shift": "الوردية", "corp.check": "الفحص", "corp.saveMan": "احفظ {n} صفًا صحيحًا", "corp.manSaved": "تم حفظ القائمة.", "corp.saved": "القائمة الحالية: {n} شخصًا، حُفظت {d}.", "corp.eName": "الاسم ناقص", "corp.ePhone": "صيغة الهاتف", "corp.ePickup": "نقطة الاستلام ناقصة", "corp.eUnknown": "نقطة استلام غير معروفة", "corp.eShift": "الوردية بصيغة HH:MM", "corp.invNo": "الفاتورة", "corp.net": "الصافي", "corp.noInv": "لا توجد فواتير بعد.", "corp.invNote": "فواتير تجريبية للعرض.", "corp.repP": "أخبر فريق الإرسال بالمركبة التي تحتاج إلى بديل ومكانها.", "corp.repVeh": "لوحة المركبة أو المسار", "corp.repVehPh": "مثال: Dubai K 31482 أو المسار الصباحي", "corp.repWhere": "أين هي الآن؟", "corp.repWhy": "السبب", "corp.repNote": "ملاحظات", "corp.repSend": "اطلب مركبة بديلة", "corp.repSent": "وصل طلبك إلى فريق الإرسال", "corp.repSentP": "المرجع {id}. يظهر كتنبيه في لوحة عمليات رنواي.", "rep.breakdown": "عطل", "rep.accident": "حادث", "rep.ac": "التكييف لا يعمل", "rep.late": "تأخر المركبة", "rep.other": "أخرى", "corp.noContract": "لا يوجد عقد نشط لهذا الحساب.", "corp.logP": "اكتملت {n} من {m} رحلة هذا الشهر.", "corp.route": "المسار", "day.Sun": "الأحد", "day.Mon": "الإثنين", "day.Tue": "الثلاثاء", "day.Wed": "الأربعاء", "day.Thu": "الخميس", "day.Fri": "الجمعة", "day.Sat": "السبت", "ba.h": "حجز حافلة رنواي: اليوم ومع Runway One", "ba.p": "مقارنة لمسار العميل، استنادًا إلى runwaybusrental.com كما قُرئ في 14 ديسمبر 2026.", "ba.today": "اليوم", "ba.with": "مع Runway One", "ba.b1": "يجد العميل مركبة على الموقع، دون أي أسعار.", "ba.b2": "كل زر «احجز الآن» يفتح واتساب، وبعض الروابط لا تعمل كما يجب.", "ba.b3": "ينتظر العميل ردًا بالتوفر والسعر.", "ba.wait": "في الليل وأيام الضغط يعتمد ذلك على وجود من يرد.", "ba.b4": "تتبادل الرسائل حتى يُتفق على الرحلة.", "ba.b5": "يبقى الحجز في محادثة، لا في نظام يراه الفريق.", "ba.a1": "يختار العميل نوع الرحلة ويرى المركبة المناسبة لمجموعته.", "ba.a2": "يظهر السعر كاملًا فورًا: الأجرة والإضافات والضريبة وتقديرات سالك.", "ba.a3": "يدفع العميل عربونًا، أو للسائق، أو يطلب فاتورة.", "ba.a4": "تصله بطاقة صعود برمز QR وإدخال للتقويم ونسخة واتساب لرنواي.", "ba.a5": "يصل الحجز إلى لوحة العمليات جاهزًا للتعيين والتتبع.", "ba.gaps": "ما يتركه الموقع الحالي مفتوحًا", "ba.g1t": "الحجز عبر الإنترنت", "ba.g1": "يذكر الموقع الحجز الإلكتروني والتأكيد الفوري، لكن الحجز يتم بالهاتف وواتساب.", "ba.g2t": "الأسعار", "ba.g2": "لا تظهر أسعار في أي مكان، فيبدأ كل استفسار بسؤال.", "ba.g3t": "الاتساق", "ba.g3": "أعداد المقاعد والحقائب والأبواب تختلف بين بطاقات الأسطول وصفحات التفاصيل، وبعض الأسماء فيها أخطاء.", "ba.g4t": "التذييل وصفحة من نحن", "ba.g4": "يعرض التذييل سنة 2023 ونصًا من قالب جاهز، وقسم «من نحن» ينقطع في منتصف الجملة.", "ba.g5t": "التغطية ليلًا", "ba.g5": "الاستفسارات ليلًا أو في أيام الضغط تنتظر حتى يتمكن أحد من الرد.", "ba.src": "المصدر: runwaybusrental.com، قُرئ في 14 ديسمبر 2026.", "ba.try": "جرّب نموذج الحجز", "tour.btn": "جولة", "tour.start": "شاهد الجولة في 90 ثانية", "tour.pause": "إيقاف مؤقت", "tour.resume": "متابعة", "tour.exit": "إنهاء الجولة", "tour.s1.t": "استقبال 30 شخصًا في مطار دبي، 23:40", "tour.s1.p": "تهبط رحلة EK 512 متأخرة. تُجهَّز الرحلة في ثوانٍ: المطار ورقم الرحلة ووقت الهبوط والتوصيل إلى JBR.", "tour.s2.t": "المركبة المناسبة تُختار لك", "tour.s2.p": "30 راكبًا بأمتعة خفيفة: كوستر بثلاثين مقعدًا هي الأنسب، وبجانبها خيار أوسع.", "tour.s3.t": "إضافات من جدول الأسعار", "tour.s3.p": "لوحة بالاسم في صالة الوصول ومياه باردة في المركبة.", "tour.s4.t": "سعر فوري وواضح", "tour.s4.p": "الأجرة والرسوم الليلية والإضافات والضريبة وتقديرات سالك. السعر مثبّت لثلاثين دقيقة.", "tour.s5.t": "ادفع العربون واحصل على بطاقة الصعود", "tour.s5.p": "دفع تجريبي بالبطاقة، ثم بطاقة صعود برمز QR حقيقي من رقم الحجز.", "tour.s6.t": "يصل الحجز إلى لوحة العمليات", "tour.s6.p": "يرى فريق رنواي الحجز الجديد على اللوحة المباشرة فورًا.", "tour.s7.t": "تعيين كوستر وسائق", "tour.s7.p": "تتحقق اللوحة من الحجز المزدوج وعدد المقاعد قبل اعتماد التعيين.", "tour.s8.t": "على الخريطة المباشرة", "tour.s8.p": "يتابع العميل المركبة ووقت الوصول. في الوضع الفعلي تُقرأ البيانات من GPS لدى رنواي.", "tour.s9.t": "هذا هو Runway One", "tour.s9.p": "الحجز والدفع والإرسال والتتبع في منتج واحد. شاهد ما يتغير مقارنة باليوم.", "ch.title": "مساعد رنواي", "ch.sub": "يرد فورًا في العادة", "ch.open": "افتح مساعد رنواي", "ch.ph": "اسأل عن المركبات والأسعار والدفع…", "ch.send": "إرسال", "ch.hello": "مرحبًا. يمكنني اقتراح مركبة، أو تسعير توصيل المطار، أو بدء حجز. بماذا أساعدك؟", "ch.m.vehicle": "أي مركبة تناسب مجموعتي؟", "ch.m.airport": "سعر توصيل المطار", "ch.m.book": "احجز رحلة", "ch.m.cancel": "الإلغاء", "ch.m.pay": "طرق الدفع", "ch.m.areas": "مناطق الخدمة", "ch.m.human": "تحدث إلى شخص", "ch.howMany": "كم عدد الركاب؟", "ch.vehicle": "لـ {n} أشخاص بأمتعة عادية، تناسبكم {v} ({s} مقعدًا، {b} حقيبة كبيرة).", "ch.tooMany": "هذه مجموعة كبيرة جدًا. تحدث إلى الفريق وسيخطط لها.", "ch.airport": "من {ap} إلى {d} لـ {n} أشخاص في {v}: ابتداءً من {p} شاملًا الضريبة.", "ch.airportNote": "رسوم سالك والمواقف تقديرية وتُؤكد قبل الرحلة. اضغط أدناه لتحديد التاريخ والوقت.", "ch.continue": "تابع في نموذج الحجز", "ch.cancel": "يمكنك الإلغاء من صفحة رحلاتي. يعتمد الرسم على قرب الإلغاء من موعد الاستلام:\n{tiers}", "ch.tier": "· قبل {h} ساعة أو أكثر: {p}%", "ch.pay": "يمكنك دفع عربون أو المبلغ كاملًا بالبطاقة، أو الدفع للسائق نقدًا أو بالبطاقة، أو بتحويل بنكي، أو بفاتورة لعقود الشركات.", "ch.areas": "دبي وجميع الإمارات، ومنها أبوظبي والشارقة وعجمان.", "ch.driver": "كل تأجير يشمل سائقًا، ولا توجد قيادة ذاتية.", "ch.hours": "نعمل على مدار الساعة طوال الأسبوع.", "ch.hoursAsk": "اسأل الفريق عبر واتساب عن ساعات العمل الحالية.", "ch.human": "يمكن لأحد أفراد فريق رنواي مساعدتك عبر واتساب.", "ch.fallback": "يمكنني المساعدة في المركبات والأسعار والحجز والدفع والإلغاء، أو تحدث إلى شخص.", "ch.b.type": "ما نوع الرحلة؟", "ch.b.date": "أي تاريخ؟ اكتب تاريخًا مثل 20/12.", "ch.b.dateBad": "يرجى كتابة تاريخ من اليوم فصاعدًا، مثل 20/12.", "ch.b.time": "في أي وقت بتوقيت دبي؟ مثلًا 23:40 أو 9 ص.", "ch.b.where": "إلى أين نوصلكم من المطار؟", "ch.b.from": "أين مكان الاستلام؟", "ch.b.unknown": "لم أجد هذا المكان. جرّب منطقة مثل مارينا أو ديرة.", "ch.b.done": "{tt} يوم {d} الساعة {tm} لـ {n} أشخاص من {p}. المركبة المقترحة: {v}.", "ch.tomorrow": "غدًا", "ch.in3": "بعد 3 أيام", "back": "رجوع", "next": "التالي", "cancel": "إلغاء", "confirm": "تأكيد", "close": "إغلاق", "copy": "نسخ", "copied": "تم النسخ", "copyManually": "انسخ هذا النص", "printHint": "إذا كانت الطباعة غير متاحة هنا، افتح الصفحة في المتصفح للطباعة.", "save": "حفظ", "saved": "تم الحفظ", "open": "فتح", "view": "عرض", "exportCsv": "تصدير CSV", "csvCopied": "تم نسخ CSV", "src.website": "الموقع", "src.whatsapp": "واتساب", "src.phone": "الهاتف", "src.corporate": "نموذج الشركات", "cc.built": "تصميم وتطوير", "cc.panel": "Runway One is a working product prepared by Convo & Connect for Runway Bus Rental: booking, live tracking, corporate portal, operations and the assistant. Everything runs today in simulated mode, and each live connection (payments, WhatsApp, maps, email) is a configured switch.", "credits.h": "الاعتمادات", "credits.p": "الصور تمثيلية من Unsplash وفق ترخيص Unsplash، إلى أن تحل محلها صور أسطول رنواي. لا تُظهر أي صورة علامة مشغّل آخر.", "credits.code": "البرمجيات والخطوط", "credits.link": "اعتمادات الصور والبرمجيات", "photo.rep": "صور تمثيلية. تحل محلها صور أسطول رنواي قبل الإطلاق.", "photo.repShort": "صورة تمثيلية"}};
window.RW_CC_LOGO='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCADwAPADASIAAhEBAxEB/8QAHQABAAIDAAMBAAAAAAAAAAAAAAcIBQYJAQIEA//EAEQQAAEDAwEGAgUJBgQGAwAAAAEAAgMEBREGBwgSITFBUWETIjJxgRQVI0JSYnKRoTOCkqKxsiTBw9EWFyVDY7M0U6P/xAAcAQEAAgMBAQEAAAAAAAAAAAAABQYDBAcBAgj/xAA3EQACAgECBAIJAwMDBQAAAAAAAQIDBAUREiExQQZREyJhcYGRocHRMrHwFELhByNSM2KissL/2gAMAwEAAhEDEQA/AOVSIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiALyxjpHtYxpc5xwGgZJPgvtsVir9TXiktdspn1lfVSCOGGMc3E/0A6knkACSr5bEN3Ky7LKOCvro4rrqZwDn1kjcspz9mEHpjpxdT5A4GtdkRpXPqS2n6bdqEnwcorq/51ZWXQm6drrWUMVVU00WnqGQcQkuRLZXDyiALh+9wqXrTuL2aKNvznqevqZMet8kp2QjPlxcayO2be5o9G3CosulaaG73OAlk9bOSaaFw6tABBeR35gDz5gV6u281tJu9R6V2ppqVo9mKkhjia38m5PxJXxB3Wes+SN26OnYj9Gt5td/5sv3LDT7jujnMAgvd8jd3MkkLx+QjC1LU24xVxROk0/qeKofjlT3GAx//AKMLv7VG+nt7HaPY6qOSe7xXenb7VPXUzC137zA136q22xTbraNsltl9BGbfeaVodU2+R/EQ3pxsdy4mZ5dAQeo5gndgt+TI6bx7P0LYonrvZZqjZtVCHUFpmo2PPDHUjD4ZPwyNyCfLr4haouq16slBqO1VFtulJFXUFQ3glgnbxNcP9+4PUHmFRPeI3e59k9cLpavS1el6p/Cx7/WfSPPSN57g/Vd8Dz5nPOlxXEuhGNpS4SFURFrnoREQBERAEREAREQBERAEREAREQBERAEREARFIewHQrNoO1Wy22oj9JQRPNXVtIyDFH63CfJx4W/vL4smq4OcuiM+PTPJthTDrJpL4lo91TYvHofTEepLpTj5/ukQfGHt9alpzza0eDncifgOxzkt6fatNs50G2it0vorzeS6nhkacOhiA+kkHnza0eBdnspoAwFRrfQvElftZhoifoqG3xMa0facXPJ9/rNHwCrWI3lZHHP3nU9WjHSNN9DRy7b+19X73zIEREVoOShbBoLWtfs91bbr9bXkVFJIHOZnDZWHk5jvJwyP16ha+iA6p6evtJqexW+70EnpaOtgZURO78LhkZ8D2I8V66m07Q6tsFfZrlF6ahrYXQys74PceBBwQexAKhzc21E+87IRRSv4n2uulpmA9QxwbIP1kcPgp2U5R60eZp5L7nLPWOmKrReqrrY6z/5FBUPgc7GA8A8nDyIwR5FYdT9vp2Bls2rU1wjbgXK3xySHHWRhdGf5WsUAqIth6Obj5GxXLjgpBERYjIEREAREQBERAEREAREQBERAEREAREQBWj3FrK2W9aruzm+vBTwUrHeUjnOd/wCpqq4rgbipb8w6sA9sVMBPu4X4/wA1Gak2sWW3s/ctHhqCnqlW/bd/+LLQqhu+LQvpNs88rmkCqoYJmk9wAWf1YVfJVQ35tKuLdNakjb6oL7fM7HTP0kf+qofTJcNq9pePFFTswpNf2tP7fcqaiIrWcfCIiAuBuJzOdY9WxYPC2pp3D3lrwf7QrSKtO4zbnxaI1FXEYZPcGwtPjwRgn/2KyymsX9CNLJ6FO9+p8Z1FpRg/ailnLvcXtx/Qqr6nXfJ1I287XjQRkFlqooqZ2PtuzKf0e0fBQUo7JfFdJoy462qiERFrGwEREAREQBERAEREAREQBERAEREAREQBWp3FLmGV2r7eSMyR01Q0fhMjXf3tVVlM26RqYae2y0EEkgjhukEtC4npkgPZ8S6No+K0c6HpMaaXv+XMntBuWPqVM357fNbfcv2tK2yaEbtH2cXqyNY11XJF6WkJ5YnZ6zOfbJHCT4OK3VFVsduLTR1/OrjbCVcuj5HKCaJ9PK+KVjo5GOLXMcMFpHUEL1U973Wyt2jtbf8AEdFFi03x5kfwjlFU9XtP4vbHiS/wUCK6QmpxUkcLyaJY1sqpdUERbvsZ2cz7UNoFtszI3Oog8T10jeXo6dpHGc9ieTR5uCyLma6W/Iu1uy6WOlNjNgjkaW1Fcx1fJn/yniZ/JwLfNW6notGaZuV8uDxHR0MLpn88F2OjR5uOAPMhZOGGOnhjiiY2OJjQ1jGjAaAMAAKl+93tpj1VdW6Ps0/HbLdKXVszD6s9QOXAPFrOfvd+EFSsbFTXua9sOOXCQBqS/wBXqm/3G8Vz+Osrp31Ep7cTjnA8h0A8AsciKKb35szJbcgiIvD0IiIAiIgCIiAIiIAiIgCIiAIiIAiIgC+yyXaosF5oLnSO4KqinjqIneD2ODh+oXxovGt1sz1NxakuqOpul9Q0urdOW280Ts0tdTsqI+eS0OAOD5jofMLKKsW5ZtJFwsldoysl+noM1VFk+1C530jR+F5z++fBWdVQlS6LXW+x27HzFn4sMhdWufv7/U1jaToKh2l6NuFgrxwsqGZimxkwyjmx49x/MZHdc19S6drtJX+vs1zhMFdRSmGVh6ZHceIIwQe4IK6nqCt5Ld7ftTjo7vYWwQ6igLYJfSu4GVEJOPWPizOc9SMjn6oU3i2cPqvoUrWsP069LBesvqij1otFbfrnTW63U0lZXVLxHDBC3ic9x7ALoRsB2M0+yDSnopiye/VwbJX1DeYBHSJp+y3J59ySfAD8di2wKx7G6B1W57bhfpI8VFylGAxvUsjB9lviepxz7ARXvBb1sdPHUad0NViSZwMdVeYT6rOxbCe5++OQ+rk8xLQkupVnT/Tx4p9TL7zO8izS0NVpPS9QH3p7THW10TuVGCObGn/7PE/V/F7NLycleXvdI9znOLnOOS4nJJXhfUpuT5ke+b3CIi+DwIiIAikjY5sLvu2K4vFHigtEDg2puczSWNP2WD678ds8u5GRm6ez3d40Ts7p4zTWmK5XBoHFcLi0TSk+LQRws/dA8yVPafo2Rn+svVj5v7LuVfVfEOLpfqS9afku3vfb9/Yc8KSy3CviMtNQVNRGOr4oXOH5gL5ZYnwSOjkY6N7TgtcMEfBdY2tDGhrQGgDAA7LWta7NNM7Q6J1Nf7PTV2RhsxbwzR/hkGHD4FWh+D5ShvVdvL2rZfu/uUhf6gwhZtdjtR81Ld/Jpb/NHL9FLO33YLWbG7tFNBLJX6drHFtLVvGHMfzPopMcuLAyDyDgD0wQImVDysW3DtlRfHaSOo4Wbj6jjxycaXFCXR/zo13QREWqbwREQBERAEREAREQBERAZzRGsK7QWq7bfrc7FVRSiQNJwJG9HMPk5pIPvXS3R+qqDW+mrffLZKJaKtiEjD3aejmnzaQQfMFcvrfbqq7VsNHRU0tZVzODIoIGF73u8ABzJV6d1rZlq7Ztpyui1FURQ0lY9s8FrB45Kd+MOc5wOBxADLRnoOYOQorOhBpS39b9y5eHb7ozlSotwfV9k/8AP4JwXleF5WCksGUVt3y4NZs03T1NsrHjSWPR3Cmpmlrw8n1XSOHN0ZyBjkAcZzkYpeurlbRU9yo56SqhZUU07DHLDK3ia9pGC0g9QQqA7w+wyo2Sah+VULHzaZrnk0sx5mF3UwvPiOxPUDxBUzDoULPqanxoiFERfZFBERAFuOybZtW7Vda0VipCYonfS1VSBkQQgjif7+YAHckLTgCSABknsF0E3Z9kY2W6EbUXCIR366BtRWFwwYWY9SL90Ek/ecfAKV03D/rL1F/pXN/j4kLq2f8A0GO5R/U+S/PwN4mm01sa0GXERWiwWqHAa3r7h3c9xPvJPmqx2fe71Jqja9Y4KdkNu0vU18VIaAxNfI+N7wzje8jIcOLiw0gcgOfMnR95nbZJtP1U6222oJ0zbJCynDT6tTIOTpj4jqG+XPlxFRTpm4ttGpLVXvJDKWrincR4NeHH+imszWZq+NWNLhhFrp32+3s7lcwPD9bx53ZkeKyafXntuv8A29vY6qLyvWN7ZWNexwcxwyHNOQR4r2XYqT875RpW2bSUGttmGorXPGHvdSPmgJGS2Zg42EfEAe4kd1zNXSvbjrWm0Hsvv1xnkayaSmfS0rSeb55GlrAB3xniPk0rmouaeNXV/U0qP6uHn7t+X3Ox/wCmquWHkOX6OJbe/b1vsERFzk7EEREAREQBERAEREAUlbItguotrlUJKSP5vsrH8M10qGn0Y8WsH13eQ5DuQt53d92ebXpg1FqaKSm04DxQU2S2St8/Fsfn1PbxV1rfb6a1UUFHRU8VJSQNDIoIWBrGNHQADkAoDN1SNUnVTzl3fZf5Og6J4WnlwWVmerW+i7y9vsX1fs6ml7L9iumNk9FwWik9LXvbia5VOHTyeIz9Vv3W4HIZyeai3eL3mo9HCp0zpWdk195sqq5mHMo/Frexk/Rvv5D4N5jeUdp91TpLSdUW3MZjr7jEedN4xRn7fi76vQet7NPHOL3FziXOJySTzJXuHizs/wB6/nufWtatVip4OAktuTa7exe3zf3L37s23Zu0uyCy3icDU1BGOJzjg1kQ5CQfeHIOHuPfAnJcrtO6gr9KXuiu9rqHUlwo5BLDKzsR2PiCMgg8iCQuimxna1b9rukYrlT8MFwhxFXUYPOGXHb7rsEtPvHUFb86eCXFHoRuFnvJr9Fa/WX1X5N+WI1ZpW2a209W2W704qaCrZwPYeo8HNPZwOCD2IWXRb9Jo5Xc5p7XtlVz2SasltVaDNSSZkoq0Nw2oiz18nDo4dj5EE6QumO1bZha9rGk57PcWiOUfSUlW1uX08uOTh4jsR3HngjnTrPR100FqSssl4pzT1tM7Bxza9v1XtPdpHMH/NZrK3Dn2K49k9jCIiyWm9PV2rL9QWe2wmeurZmwxM7ZJ6nwA6k9gCViSbeyPG0luyat0jZINb6wdqK4w8dmsr2uY1w9Wap6sb5hvJx8+HsVMu93teOjtLM0vbJ+C73iM+ncw+tDS9He4vOWjyD/ACUk2K1WPYLsqEckgjttopjNUT4w6eTq53m57jgDzaFz119rWu2h6uuV/uJ/xFZKXCMHLYmDkxg8mtAHwyrRbNadiKmH659f59EVCmt6rnO+f/Th0+35fwRr6IiqxcC0GxTe/h0tYKSw6uo6mqgo2CGmuNIA+T0Y5NbIwkZwOXEDnAHLPNSRed9TQtDRPkoKe53KpA9SEQCJpPm5x5D3A+5UXRWjH8SahjVKqMk9uja3f895SMvwdpOZe75xabe7Seyf4+DRv213bNfNsN5jqrmW0tDT5FLb4CfRwg9Tz9pxwMuPwAHJaCiKvX325NjtulxSfVstuLi04VMcfHiowj0SCIiwG0EREAREQBERAFNG7PsSG1LUj7jdYnHTdtcDMOgqZerYgfDHN2O2By4gRENptdTe7pR26iiM1ZVzMghjHVz3EBo/MhdMNm2haPZvou2WCjDS2mjHpZQMGaU83vPvOfcMDsq/rGe8SpQg/Wl9F3f4OgeD9Djq2W771vVXs37X2Xu7v5dzZIYY6eFkUTGxxMaGsYwYa0AYAA7BRxvBbTXbLdnNZcKV7W3aqcKShB54kcDl+PutDneGQAeqklUw33tSPrdcWWyNcfQUFEZyO3pJXEH+WNv5lVnS6VffGMunVnT/ABPmvA0+yyvlJ8l73+FuyuE00lRK+WV7pJXuLnPeclxPMknuV6oi6MfnALcNlW0257KdXU96t59JH+zqqQuw2oiJ5tPge4PYge46ei8a35M+oycGpRfNHUnR2rrZrrTlDe7ROJ6GrZxNP1mHuxw7OByCPJZpc/N3TbjNsm1H8kr5HyaZr3gVUYyfQP6CZo8R0cB1HiQFf6lqoa6mhqaeVk9PMwSRyxuDmvaRkOBHUEc8r7rWz2JeV6vhv37n6qKN4HYfS7XtN8dM2On1HRMJoqk8hIOphefsnsfqnn0JBldeVNVxU48MiuZEnF7o5R3K3VVnuFRQ1tPJS1lPI6KaCVvC5jgcEEeOVbvc02R/Ntul1xc4MVNW0wW1rxzZFnD5fe4jhHkD2ct52z7tdq2q6htV5ilbbaxkzGXFzBj5VTjr0/7gAwHHsefQLY9sG0Kh2K7NJaqljiinZG2itdI0er6ThwwY+ywDJ8m47hZMXFVFjut6R6ETmZLurVNX6pdSve+Vta+d7vFom2zZo6BwmuDmHlJPj1Y/cwHJ+8fFqrIv1rKye4Vc9VUyvnqZ3ulllkOXPc45Lie5JOV+SiMi+WRY7JEtjY8capVR7fuERFrG0EREAREQBERAEREAREQBERATfuf6WZqDa7FWTMD4bTSyVY4unGcRs+I4y4fhV8VUfcTpWPr9ZVBA444qSMHvhxlJ/tCtwuZa5Y558ov+1JfTf7n6X8EY8adChYus5Sb+D4f/AJCoTvf8f/Oyv4/Z+SU/B7uD/fKvsqab8GmX0msbFfms+graM0riOgkicTz97ZB/CVIaJJRyEn3TIXxtXKzTXJf2yTf1X3K1IiK+nAgiIgCs9unbe/mapg0TqCp/wEz+G2VUh/YyE/sXH7Lj7PgTjoRisKA4ORyK9T2e59Rk4vdHWNeVXzdd2+t11a49M36qA1FRsxBNK7BrYgOue8jR17kc+frYsGpvHkpLdGjlcx2Vdt7nZBe9d2uiv9mmmrXWmJ7ZLS0Z4mE5dJGBzL+QBHcNGOYwbE9kUx6GN9brl0ZWJ3SosVkeqOTfRFcHeW3Zvnb5Vq3SFJ/juctfbIW/t+5ljA+v3LR7XUc/ap8QWkgjBHUFVbJxp40+GfwfmWfFyq8uHHD4ryCIi1DcCIiAIiIAiIgCIiAIiIAiIgLK7jt7jpdY6itT3Br6yiZOwH6xifggfCQn4FXLXMPZxrap2d62tWoKUF7qOXikiBx6WMjhez4tJHkcFdK9OahoNV2Oiu9rqG1VBWRiWKVvcHsfAg5BHYghc717GlXlK/tL91/g/QvgPUq79MeC369bb2/7ZPff57p/DzMitB247M2bVdn1daGcDbjGRU0Mj+QbM0HAJ7BwLmnw4s9lvy8rRxpyrkpx6oseo0wyap02LeMlszlLX0FTaq6oo6yB9NVU8jopYZW4cxwOCCOxBX4K9u3/AHaqXaiXXuyvit+pWMAfxjEVYAOQeR0cByDvDkexFLdWaJvuhri6hv1rqbZUAkATM9V/mxw9Vw8wSF0XGyoZEU118j85anpN+m2uMlvDtLt/hmERE6rdIQL96CgqbrWwUdHBJVVc7xHFDC0ue9x5AADqVJmzjdt1rtFkjlZb3We1uIzX3JpjaR4sZ7T/AIDHmFcPZHsC01sgpzUUrTcLw5uJbpVNAeBjmGDoxvu5nuSvqK4nsZ40za3a2Rqu7ru4QbNKeO+36OOq1RK31GcnMoWkc2tPQvI5F3wHLJMiWrbBpO866rNI0l1jlvVK3Lo/qPcM8TGO6Oe3HMDp8HYgTeG3qWMZVaZ0TU8TzmKrvMTuTexZCfHsX/w9iKoUlbUUFZDV008lPVQvEkc0bi17HA5DgRzBB7rdjeqdlFGnbWp7o6vdkVe93veepteMp9P6nliotRABkNScNirf8myeXQ9vAWEVnxbI2xUosp2bXKttSQVdN4Hdah1vLUai0o2KjvrgX1FCcMirD9oHoyQ/k49cHJNi15UvLGryoejtW6Kwsu3Ds9LS9n+/vOUdztlXZbhPQ19NLR1kDyyWCdhY9jh2IPRfMuku1LYfpfa1S/8AVqUwXJjeGG5UuGzsHYE9HN8nZ74x1VSteboeuNK1Ej7VBHqW3jJbLRkNmA+9E45z+EuVTy9Eycd8Va44+zr8UXPB8RYeUlG2ShPyfT4Pp8+ZB6LcI9jevZZhE3Rd/DicZdbZmt/iLcfqpm2V7mN4vM0dbrSY2ahGHCgp3tfUy+TnDLWD8z1GB1Wni6XmZk1XVW/e1sl72zeztc07T6nbfctvJPdv3JcyNth+w26bYr7gekorBTOHyy4cPTv6OPPIvI+AHM9gcftk2Q3LY9qj5trJWVdHO0y0dWzA9NHnHNvVrh0I/IkK8mtNa6T3eNBwNbTxUlPEwxUFrpuT53+A79Tlzznrk5JAPP7XmubrtG1PWX28Telqqg+qxvsRMHsxsHZo/wByckkqw6xp2BpWJDG34shvdtPkl5NeXl379ORT/D2r6rr2oWZijwYaWyTXNvzT8/Pt25vma+iIqSdMCIiAIiIAiIgCmDYDvAVuyO4mhrhJXaZqX8U1O05fA7vJHnv4t747FQ+iwX0V5FbrsW6ZvYWbfp98cnGlwyX82fmmdSNKavs2t7RHc7HcIbjRScvSRO5tP2XNPNp8iAVmVy40prW+6HuPy6w3SptdScBzoH4DwOgc3o4eRBCn7Se+/fKCGOHUFipbtw8jUUkpp5D5luHNJ93CFU7NGtqlvS+JfX8HW8Xxpi5UOHMjwS81zj+V/OZclfNcLZR3elfTV1JBW0z/AGoaiMSMPvaRhV/p99/RbowZ7Nfo5O4jihePzMo/ovWbfg0a3PorLfX+HHHC3/VKy04l8Xziz5ydY0+xcrUyTptguzyonMrtIWsOJzhkHA3+EYH6LM2PZppLTUrZbXpq1UM7TkTQ0cYkB/FjP6qt1836pnBzLNpRjD9Wauqy782NaP7lFOrt5/aHq6KSB95FqpZORhtcYg+HHzf/ADKcqqt/uKXk6hgxe9S3fsW34Lp7Q9tWkdmMDzebpGa0DLbfTYkqH+HqA+r73EDzVPNsu85f9p7ZbbQh1i087k6likzJUD/yvGMj7o5eOeRUNySPmkc97i97iXOc45JJ6kleqkYrhWxWL8qVz8kERF6aYBIIIOCO4VltiW91VaahgsutPTXK3MwyK5s9eohHhIP+43z9ofe5YrSiz03zolxQZr3UV5EeCxHVDTep7Tq+1RXKy3CC5UUnszU7+IA+B7g+IOCFlVyx01q+96OrfldjutXapzjidSylnHjs4Dk4eRypq0tvp60s7Y4rtSW+/RN9qR8Zgmd+8z1f5FbsXWqeSuTT+a/JSM7QL3u6GpL28n+C8gXkKqUO/jTkfS6LlYfuXIO/0gvguu/dWSQltt0hBTy9pKqudK3+FrG/1VihrmnwW7s+j/BTbvDeqWPZVfWP5LeKHNsG83prZjFNRUcjL7qDBDaOmeDHC7xleOn4Rl3uzlVJ11vH6818yWCrvBt9BJydRWxvoIyO4JBL3Dyc4hRko3M8WPhcMKOz/wCT+y/PyJPT/AcXNW6lPdf8Y/d8vkvmZ/W+ur1tEv8ANeL7WOq6uTk0dGRM7MY3o1o8PickkrAIi59ZZO2TnN7t9WzrNVVdEFVVFRiuSS5JIIiLGZQiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgP//Z';

//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));

/* ui/util.js · shared helpers, Dubai time, i18n, modal, toast */
window.RW = window.RW || {};
(function (RW) {
  const C = window.RW_CONFIG;
  RW.cfg = C;
  RW.fleet = window.RW_FLEET.vehicles;
  RW.fleetById = id => RW.fleet.find(v => v.id === id);
  RW.$ = (s, r = document) => r.querySelector(s);
  RW.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* escape every value that joins an HTML string */
  RW.esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Dubai time (UTC+4, no DST) ---------- */
  const OFF = 4 * 3600e3;
  const pad = n => String(n).padStart(2, "0");
  RW.time = {
    toMs(date, time) { if (!date) return NaN; const [y, m, d] = date.split("-").map(Number); const [h, mi] = (time || "00:00").split(":").map(Number); return Date.UTC(y, m - 1, d, h, mi) - OFF; },
    parts(ms) { const d = new Date(ms + OFF); return { date: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`, time: `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`, dow: d.getUTCDay(), h: d.getUTCHours(), mi: d.getUTCMinutes() }; },
    now() { return Date.now(); },
    today() { return RW.time.parts(Date.now()).date; },
    addDays(date, n) { return RW.time.parts(RW.time.toMs(date, "12:00") + n * 864e5).date; },
    fmtDate(date) { if (!date) return ""; const ms = RW.time.toMs(date, "12:00"); return new Date(ms).toLocaleDateString(RW.lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB", { timeZone: "Asia/Dubai", weekday: "short", day: "numeric", month: "short", year: "numeric" }); },
    fmtShort(ms) { return new Date(ms).toLocaleString(RW.lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB", { timeZone: "Asia/Dubai", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false }); },
    hm(ms) { return RW.time.parts(ms).time; },
    rel(ms) { const m = Math.round((ms - Date.now()) / 6e4); if (Math.abs(m) < 60) return (m >= 0 ? "in " : "") + Math.abs(m) + " min" + (m < 0 ? " ago" : ""); const h = Math.round(m / 60); if (Math.abs(h) < 48) return (h >= 0 ? "in " : "") + Math.abs(h) + " h" + (h < 0 ? " ago" : ""); const d = Math.round(h / 24); return (d >= 0 ? "in " : "") + Math.abs(d) + " days" + (d < 0 ? " ago" : ""); }
  };

  RW.money = (n, opts = {}) => {
    const v = Math.round((n || 0) * 100) / 100;
    const s = v.toLocaleString("en-US", { minimumFractionDigits: opts.dec ? 2 : 0, maximumFractionDigits: opts.dec ? 2 : 0 });
    return (RW.lang === "ar" ? "د.إ " : "AED ") + s;
  };

  RW.ref = () => { const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let s = ""; const r = crypto.getRandomValues(new Uint8Array(6)); r.forEach(x => s += a[x % a.length]); return "RW-" + s; };
  RW.uid = p => (p || "id") + "-" + Math.random().toString(36).slice(2, 9);

  /* ---------- i18n ---------- */
  RW.lang = (() => { try { return localStorage.getItem("rw1.lang") || "en"; } catch (e) { return "en"; } })();
  RW.t = (k, vars) => {
    const d = window.RW_I18N[RW.lang] || {}, e = window.RW_I18N.en;
    let s = d[k] != null ? d[k] : (e[k] != null ? e[k] : k);
    if (vars) s = s.replace(/\{(\w+)\}/g, (_, n) => vars[n] != null ? vars[n] : "");
    return s;
  };
  RW.L = obj => obj ? (RW.lang === "ar" && obj.ar != null ? obj.ar : obj.en) : ""; // {en,ar}
  RW.setLang = lang => {
    RW.lang = lang; try { localStorage.setItem("rw1.lang", lang); } catch (e) {}
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    RW.router && RW.router.render();
  };
  RW.vName = v => RW.lang === "ar" ? v.name_ar : v.name;
  RW.lmName = l => l ? (RW.lang === "ar" ? l.name_ar : l.name) : "";

  /* ---------- landmarks ---------- */
  RW.landmarks = C.landmarks.map(a => ({ id: a[0], code: a[1], name: a[2], name_ar: a[3], lat: a[4], lng: a[5], emirate: a[6], kind: a[7] || "place" }));
  RW.lm = id => RW.landmarks.find(l => l.id === id);

  /* ---------- validation ---------- */
  RW.valid = {
    phone(p) { const s = String(p || "").replace(/[\s\-()]/g, ""); if (/^(?:\+971|00971|0)5[024568]\d{7}$/.test(s)) return true; return /^\+\d{8,15}$/.test(s); },
    normPhone(p) { let s = String(p || "").replace(/[\s\-()]/g, ""); if (/^05\d{8}$/.test(s)) s = "+971" + s.slice(1); if (/^00/.test(s)) s = "+" + s.slice(2); return s; },
    email(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e || "").trim()); },
    flight(f) { return /^[A-Z0-9]{2,3}\s?\d{1,4}[A-Z]?$/i.test(String(f || "").trim()); }
  };

  /* ---------- toast ---------- */
  RW.toast = (msg, kind) => {
    let host = RW.$("#toasts"); if (!host) return;
    const el = document.createElement("div"); el.className = "toast " + (kind || ""); el.setAttribute("role", "status"); el.textContent = msg;
    host.appendChild(el); setTimeout(() => el.classList.add("out"), 3600); setTimeout(() => el.remove(), 4000);
  };

  /* ---------- modal (built in page; alert/confirm are blocked in the viewer) ---------- */
  RW.modal = {
    open(html, opts = {}) {
      const root = RW.$("#modal-root");
      root.innerHTML = `<div class="modal-back" data-close></div><div class="modal ${opts.cls || ""}" role="dialog" aria-modal="true" aria-label="${RW.esc(opts.label || "Dialog")}"><button class="modal-x" data-close aria-label="${RW.esc(RW.t("close"))}">×</button>${html}</div>`;
      root.hidden = false; document.body.classList.add("modal-open");
      root.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => RW.modal.close(opts.onClose)));
      RW.modal._prev = document.activeElement;
      const f = root.querySelector("input,button:not(.modal-x),select,textarea,[tabindex]"); (f || root.querySelector(".modal")).focus && setTimeout(() => (f || root.querySelector(".modal-x")).focus(), 30);
      return root.querySelector(".modal");
    },
    close(cb) { const root = RW.$("#modal-root"); root.hidden = true; root.innerHTML = ""; document.body.classList.remove("modal-open"); RW.modal._prev && RW.modal._prev.focus && RW.modal._prev.focus(); cb && cb(); },
    confirm(title, body, okLabel) {
      return new Promise(res => {
        const m = RW.modal.open(`<h2>${RW.esc(title)}</h2><p>${body}</p><div class="row end"><button class="btn ghost" data-no>${RW.esc(RW.t("cancel"))}</button><button class="btn" data-yes>${RW.esc(okLabel || RW.t("confirm"))}</button></div>`, { onClose: () => res(false) });
        m.querySelector("[data-no]").onclick = () => { RW.modal.close(); res(false); };
        m.querySelector("[data-yes]").onclick = () => { RW.modal.close(); res(true); };
      });
    }
  };
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !RW.$("#modal-root").hidden) RW.modal.close(); });

  /* ---------- downloads & clipboard (both may be refused inside a sandboxed viewer) ---------- */
  RW.download = (name, text, type) => {
    try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type || "text/plain" })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); } catch (e) {}
  };
  RW.copy = async (text, okMsg) => {
    try { await navigator.clipboard.writeText(text); RW.toast(okMsg || RW.t("copied"), "ok"); }
    catch (e) { RW.modal.open(`<h2>${RW.esc(RW.t("copyManually"))}</h2><textarea class="copybox" readonly rows="10">${RW.esc(text)}</textarea>`); }
  };
  RW.print = () => { try { window.print(); } catch (e) {} setTimeout(() => RW.toast(RW.t("printHint")), 400); };

  /* ---------- QR (qrcode-generator, MIT, bundled) ---------- */
  RW.qrSvg = (text, size = 132) => {
    try { const q = qrcode(0, "M"); q.addData(text); q.make(); const n = q.getModuleCount(); const c = size / (n + 8); let p = "";
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) p += `M${((k + 4) * c).toFixed(2)},${((r + 4) * c).toFixed(2)}h${c.toFixed(2)}v${c.toFixed(2)}h-${c.toFixed(2)}z`;
      return `<svg class="qr" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="QR code for ${RW.esc(text)}"><rect width="100%" height="100%" fill="#fff"/><path d="${p}" fill="#0B1426"/></svg>`;
    } catch (e) { return `<div class="qr-fallback">${RW.esc(text)}</div>`; }
  };

  /* ---------- icons (inline SVG) ---------- */
  const I = {
    plane: '<path d="M2 16l20-6-20-6 3 6-3 6zm3-6h8"/>',
    skyline: '<path d="M2 21h20M4 21V11h3v10M9 21V4l1-2 1 2v17M13 21V9h3v12M18 21v-7h3v7"/>',
    dome: '<path d="M3 21h18M5 21v-6a7 7 0 0114 0v6M12 8V4M9 21v-4h6v4"/>',
    badge: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17h8"/>',
    helmet: '<path d="M3 17h18M5 17a7 7 0 0114 0M12 6v4M9 7.5l1 3M15 7.5l-1 3"/>',
    book: '<path d="M4 4h7a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-5a2 2 0 00-2 2v14a2 2 0 012-2h5z"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
    spark: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/>',
    family: '<circle cx="7" cy="6" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="12" cy="11" r="2"/><path d="M3 21v-6a4 4 0 018 0M13 21v-6a4 4 0 018 0M10 21v-3a2 2 0 014 0v3"/>',
    phone: '<path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/>',
    chat: '<path d="M4 20l1.5-4A8 8 0 1112 20H4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 22s7-7 7-12a7 7 0 00-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    seat: '<path d="M7 3v10h10M7 13l-2 8M17 13v8M7 17h10"/>',
    bag: '<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V4h6v3M9 11v5M15 11v5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8 17c6 0 2-10 8-10"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>'
  };
  RW.icon = (n, cls) => `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${I[n] || I.bus}</svg>`;

  /* vehicle silhouettes used as photo-slot placeholders until Runway's photos are added */
  RW.vehicleArt = (cls, label) => {
    const shapes = {
      van: '<path d="M30 118h220v-38l-34-38H62L30 86z"/><path d="M70 50h52v34H62zM132 50h50v34h-50zM192 50h18l22 34h-40z" class="glass"/>',
      minivan: '<path d="M24 118h236V52a14 14 0 00-14-14H60L24 76z"/><path d="M62 48h44v30H50zM116 48h40v30h-40zM166 48h40v30h-40zM216 48h30v30h-30z" class="glass"/>',
      minibus: '<path d="M18 118h248V46a12 12 0 00-12-12H52L18 70z"/><path d="M54 44h36v30H42zM98 44h34v30H98zM140 44h34v30h-34zM182 44h34v30h-34zM224 44h30v30h-30z" class="glass"/>',
      bus: '<path d="M12 118h258V36a10 10 0 00-10-10H30a18 18 0 00-18 18z"/><path d="M24 36h28v38H24zM60 36h34v30H60zM102 36h34v30h-34zM144 36h34v30h-34zM186 36h34v30h-34zM228 36h32v30h-32z" class="glass"/>',
      coach: '<path d="M8 118h266V30a12 12 0 00-12-12H34A26 26 0 008 44z"/><path d="M20 30h30v46H20zM58 28h34v32H58zM100 28h34v32h-34zM142 28h34v32h-34zM184 28h34v32h-34zM226 28h36v32h-36z" class="glass"/>'
    };
    return `<svg class="vart" viewBox="0 0 284 150" role="img" aria-label="${RW.esc(label || "Vehicle illustration")}"><g class="body">${shapes[cls] || shapes.bus}</g><circle cx="70" cy="120" r="15" class="wheel"/><circle cx="214" cy="120" r="15" class="wheel"/><path d="M0 138h284" class="road"/></svg>`;
  };

  RW.bus = { _h: {}, on(e, f) { (this._h[e] = this._h[e] || []).push(f); }, emit(e, d) { (this._h[e] || []).forEach(f => { try { f(d); } catch (x) { console.error(x); } }); } };
})(window.RW);

/* ui/map.js · dark vector map of the UAE coast drawn in SVG (no tile server needed).
   Live mode can swap this for MapLibre GL with a dark basemap; the tracking adapter feeds both. */
(function (RW) {
  const LAND = [[54.0,24.15],[54.25,24.32],[54.35,24.47],[54.42,24.52],[54.55,24.56],[54.62,24.62],[54.75,24.75],[54.95,24.93],[55.03,25.01],[55.10,25.07],[55.13,25.10],[55.18,25.14],[55.24,25.19],[55.28,25.24],[55.31,25.27],[55.36,25.33],[55.40,25.37],[55.45,25.42],[55.52,25.50],[55.60,25.57],[55.75,25.65],[55.88,25.74],[55.96,25.82],[56.05,25.95],[56.10,26.05],[56.45,26.05],[56.45,23.9],[54.0,23.9]];
  const PALM = [[55.115,25.098],[55.12,25.125],[55.14,25.135],[55.155,25.12],[55.14,25.1]];
  const K = Math.cos(24.9 * Math.PI / 180);
  RW.mapSvg = function (o) {
    const W = o.w || 800, Hh = o.h || 520;
    const pts = (o.points || []).concat((o.markers || []).map(m => [m.lat, m.lng]));
    let la0 = Math.min(...pts.map(p => p[0])), la1 = Math.max(...pts.map(p => p[0])), lo0 = Math.min(...pts.map(p => p[1])), lo1 = Math.max(...pts.map(p => p[1]));
    if (!pts.length) { la0 = 24.9; la1 = 25.4; lo0 = 55.0; lo1 = 55.6; }
    const minSpan = o.minSpan || 0.14;
    let cla = (la0 + la1) / 2, clo = (lo0 + lo1) / 2, sla = Math.max(la1 - la0, minSpan) * 1.35, slo = Math.max(lo1 - lo0, minSpan) * 1.35;
    if (slo * K / sla > W / Hh) sla = slo * K * Hh / W; else slo = sla * W / Hh / K;
    const x = lng => (lng - (clo - slo / 2)) / slo * W, y = lat => ((cla + sla / 2) - lat) / sla * Hh;
    const poly = a => a.map(p => `${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(" ");
    const path = a => a.map((p, i) => (i ? "L" : "M") + x(p[1]).toFixed(1) + "," + y(p[0]).toFixed(1)).join("");
    let g = "";
    for (let i = 1; i < 8; i++) g += `<path class="map-grid" d="M${W * i / 8},0V${Hh}M0,${Hh * i / 8}H${W}"/>`;
    const inView = RW.landmarks.filter(l => l.lat > cla - sla / 2 && l.lat < cla + sla / 2 && l.lng > clo - slo / 2 && l.lng < clo + slo / 2);
    const lmk = inView.map(l => `<circle class="map-lm" cx="${x(l.lng).toFixed(1)}" cy="${y(l.lat).toFixed(1)}" r="2.6"/>${inView.length < 26 ? `<text class="map-lm-t" x="${(x(l.lng) + 6).toFixed(1)}" y="${(y(l.lat) + 3).toFixed(1)}">${RW.esc(RW.lmName(l))}</text>` : ""}`).join("");
    let route = "", done = "", veh = "";
    if (o.points && o.points.length > 1) {
      route = `<path class="map-route" d="${path(o.points)}"/>`;
      if (o.progressIdx != null) {
        done = `<path class="map-done" d="${path(o.points.slice(0, o.progressIdx + 1))}"/>`;
        const p = o.points[o.progressIdx]; veh = `<g transform="translate(${x(p[1]).toFixed(1)},${y(p[0]).toFixed(1)})"><circle class="map-pulse" r="14" stroke-width="2"/><circle class="map-veh" r="7"/></g>`;
      }
    }
    const mk = (o.markers || []).map(m => `<circle class="map-end" cx="${x(m.lng).toFixed(1)}" cy="${y(m.lat).toFixed(1)}" r="8"/><text class="map-lbl" x="${(x(m.lng) + 12).toFixed(1)}" y="${(y(m.lat) - 10).toFixed(1)}">${RW.esc(m.label)}</text>`).join("");
    return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${RW.esc(o.label || "Map")}"><rect class="map-sea" width="${W}" height="${Hh}"/>${g}<polygon class="map-land" points="${poly(LAND)}"/><polygon class="map-land" points="${poly(PALM)}"/>${lmk}${route}${done}${mk}${veh}</svg>`;
  };
})(window.RW);

/* images.js · photography served from the Unsplash CDN (hotlinked, as Unsplash recommends), resized per device.
   Every photo is representative until Runway's own photos are added: replace `src` with /assets/photos/... files.
   Photos chosen to show no other transport company's branding. Credits render on /#credits. */
window.RW_IMAGES = {
  hero:        { src: "flagged/photo-1559717201-fbb671ff56b7", alt: "Downtown Dubai at night with the Burj Khalifa and lit highways", by: "ZQ Lee", u: "zqlee", id: "DcyL0IoCY0A" },
  night:       { src: "photo-1693946954012-4bbc26cfb6a4", alt: "A Dubai highway at night", id: "T1ugdMvuVqM" },
  city:        { src: "photo-1665150923099-614270a2dc9c", alt: "Dubai interchanges at night, seen from above", id: "DZri7hfGwho" },
  marina:      { src: "photo-1590264539175-39df72442833", alt: "Dubai Marina at night", id: "O1ulT7On0WQ" },
  dhow:        { src: "photo-1778008452928-8da3c5b9b9cd", alt: "A dhow on the water past lit towers at night", id: "MhnUXgtsiD0" },
  mosque:      { src: "photo-1512632578888-169bbbc64f33", alt: "Sheikh Zayed Grand Mosque reflected at dusk", by: "David Rodrigo", u: "david__r", id: "kZ1zThg6G40" },
  airport:     { src: "photo-1663271784319-ecc97ce8d4aa", alt: "Travellers silhouetted at a terminal window", id: "jhX-rAPVmn0" },
  vanAirport:  { src: "photo-1787028331201-75a0abb8ab0e", alt: "A white high-roof van at an airport drop-off", by: "Yazid N", u: "mzynasx", id: "XDw-MK_Kp6Q" },
  carnival:    { src: "photo-1672216197924-89b8d14a47b1", alt: "A white Kia Carnival", by: "NAM CZ", u: "czon00", id: "Vol9i-VaUV0" },
  carnival2:   { src: "photo-1653022779664-3a9d0616548c", alt: "A Kia Carnival parked by the sea", by: "Hyundai Motor Group", u: "hyundaimotorgroup", id: "owV1KjM6e7s" },
  h1:          { src: "photo-1746985094087-e703bf52c71b", alt: "A grey people carrier on the move", id: "CuTNGnapPEk" },
  seats:       { src: "photo-1570125909994-e06d01047c28", alt: "Rows of leather coach seats", by: "Jonathan Borba", u: "jonathanborba", id: "LnggkK8864c" },
  cabin:       { src: "photo-1656501029164-d1fefd9689f9", alt: "Inside a coach cabin", id: "75yQg9Bi5pQ" },
  sprinter:    { src: "photo-1688619102725-f2fd886313e6", alt: "A white high-roof van", by: "Negley Stockman", u: "negley", id: "XEbePyOAEb0" },
  coaster:     { src: "photo-1534011056808-50c1c6082fe7", alt: "A white Toyota Coaster minibus", id: "T-WRLSsiZYE" },
  minibus:     { src: "photo-1794878528602-2f39bff91ead", alt: "A white minibus by the roadside", id: "--MfJmHC1zI" },
  minibus2:    { src: "photo-1669886845445-c2350d2431f5", alt: "A minibus on an open waterfront road", id: "cyLCf_8mnKE" },
  bus:         { src: "photo-1544620347-c4fd4a3d5957", alt: "A coach with its lights on at dusk", by: "Juan Encalada", u: "juanencalada", id: "6mcVaoGNz1w" },
  coachNight:  { src: "photo-1730127143554-4342739f2732", alt: "A white coach at night", id: "xRzi3T__vck" },
  coachRoad:   { src: "photo-1786545638379-2c556a8ab23b", alt: "A white coach on a curving road", id: "lLZG4pU86xw" },
  coachAerial: { src: "photo-1786545638116-1e78f52d1783", alt: "A coach on an open road", id: "dMT_UBYVe2k" },
  labour:      { src: "photo-1694521787162-5373b598945c", alt: "A construction crew on site, seen from above", id: "DWp5nUqTn6E" },
  office:      { src: "photo-1629904869392-ae2a682d4d01", alt: "A team at work in a sunlit office", id: "AQTA5E6mCNU" },
  hotel:       { src: "photo-1567214871203-640282b6bdd3", alt: "A hotel entrance at night", id: "klJRk6S4_oQ" },
  wedding:     { src: "photo-1758810409971-a5e93f7a4f98", alt: "Wedding guests celebrating outdoors", id: "bxxAiW6xuss" },
  family:      { src: "photo-1792257830916-4650ac029055", alt: "Travellers walking with luggage and a stroller", id: "IFqvtCO49u0" }
};
/* which photos stand in for each vehicle and service until Runway's own photos replace them */
window.RW_IMAGE_MAP = {
  vehicles: {
    "kia-carnival": ["carnival", "carnival2", "seats"], "hyundai-h1": ["h1", "vanAirport", "seats"], "viano": ["h1", "carnival2", "seats"],
    "hiace": ["vanAirport", "sprinter", "cabin"], "sprinter": ["sprinter", "vanAirport", "cabin"], "coaster": ["coaster", "minibus", "seats"],
    "rosa": ["minibus", "minibus2", "seats"], "bus35": ["coachRoad", "bus", "cabin"], "bus53": ["coachNight", "coachAerial", "seats"]
  },
  services: { airport: "vanAirport", "city-tour": "city", "abu-dhabi": "mosque", staff: "office", labour: "labour", school: "cabin", hotel: "hotel", events: "wedding", family: "family" }
};
(function (RW) {
  const I = window.RW_IMAGES, M = window.RW_IMAGE_MAP;
  const url = (k, w, h) => { const p = I[k]; return p ? `https://images.unsplash.com/${p.src}?auto=format&fit=crop&crop=entropy&q=66&w=${w}${h ? "&h=" + h : ""}` : ""; };
  RW.imgUrl = url;
  /* <img> with a responsive srcset; ratio is height/width of the crop */
  RW.photo = (k, o = {}) => {
    const p = I[k]; if (!p) return "";
    const r = o.ratio || 0.625, ws = o.widths || [480, 800, 1200, 1600], w0 = ws[1] || ws[0];
    const set = ws.map(w => `${url(k, w, Math.round(w * r))} ${w}w`).join(", ");
    return `<img src="${url(k, w0, Math.round(w0 * r))}" srcset="${set}" sizes="${o.sizes || "(max-width:700px) 100vw, 50vw"}" alt="${RW.esc(o.alt || p.alt)}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="${w0}" height="${Math.round(w0 * r)}"${o.cls ? ` class="${o.cls}"` : ""}>`;
  };
  RW.vPhotoKeys = v => (M.vehicles[v.id] || []);
  /* card image for a vehicle: Runway's own photo when set, otherwise a representative photo, otherwise the silhouette */
  RW.vPhoto = (v, o = {}) => {
    const own = (v.photos || []).find(Boolean); const k = RW.vPhotoKeys(v)[0];
    if (own) return `<img src="${RW.esc(own)}" alt="${RW.esc(RW.vName(v))}" loading="lazy" decoding="async"${o.cls ? ` class="${o.cls}"` : ""}>`;
    if (k) return RW.photo(k, Object.assign({ ratio: 0.62, widths: [320, 560, 900], sizes: o.sizes || "(max-width:700px) 90vw, 300px", alt: RW.vName(v) }, o));
    return RW.vehicleArt(v.class === "minivan" ? "minivan" : v.class, RW.vName(v));
  };
  RW.svcPhotoKey = id => M.services[id];
  RW.credit = k => { const p = I[k]; if (!p) return ""; const link = `https://unsplash.com/photos/${p.id}?utm_source=runway_one&utm_medium=referral`;
    return p.by ? `<a href="https://unsplash.com/@${p.u}?utm_source=runway_one&utm_medium=referral" rel="noopener">${RW.esc(p.by)}</a> on <a href="${link}" rel="noopener">Unsplash</a>` : `<a href="${link}" rel="noopener">Photo on Unsplash</a>`; };
  /* if a photo cannot load (offline, blocked), fall back quietly to the illustrated placeholder */
  document.addEventListener("error", e => { const im = e.target; if (im && im.tagName === "IMG" && im.src.includes("images.unsplash.com") && !im.dataset.failed) { im.dataset.failed = "1"; const f = im.closest(".ph"); f ? f.classList.add("ph-off") : (im.style.display = "none"); } }, true);
})(window.RW);

/* adapters/ · each adapter has `simulated` and `live` modes, chosen in config.adapters.
   Live modes call small serverless functions (see /functions) so no secret key ever ships to the browser. */
(function (RW) {
  const A = RW.cfg.adapters;
  const fn = (name, body) => fetch(`${A.functionsBase}/${name}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(r => { if (!r.ok) throw new Error(name + " " + r.status); return r.json(); });
  RW.adapters = {};

  /* ===================== maps ===================== */
  const hav = (a, b) => { const R = 6371, r = x => x * Math.PI / 180; const dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng); const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
  RW.adapters.maps = {
    mode: A.maps,
    search(q) {
      q = String(q || "").trim().toLowerCase(); if (!q) return RW.landmarks.slice(0, 8);
      return RW.landmarks.filter(l => (l.name + " " + l.name_ar + " " + l.code + " " + l.emirate).toLowerCase().includes(q)).slice(0, 8);
    },
    haversine: hav,
    /* simulated: straight-line distance × 1.3 road factor between known landmarks */
    route(fromId, toId, stops) {
      const ids = [fromId, ...(stops || []), toId].filter(Boolean);
      const seq = ids.map(RW.lm).filter(Boolean);
      if (seq.length < 2) return { km: 0, mins: 0, points: seq.map(p => [p.lat, p.lng]), seq };
      let km = 0, pts = [];
      for (let i = 0; i < seq.length - 1; i++) {
        const a = seq[i], b = seq[i + 1], d = hav(a, b) * 1.3; km += d;
        const n = 28, dx = b.lng - a.lng, dy = b.lat - a.lat;
        for (let j = 0; j <= n; j++) { const f = j / n, bend = Math.sin(f * Math.PI) * 0.12; pts.push([a.lat + dy * f + dx * bend * 0.35, a.lng + dx * f - dy * bend * 0.35]); }
      }
      const mins = Math.round(km / (km > 60 ? 88 : 40) * 60 + 6 * (seq.length - 1));
      return { km: Math.round(km), mins, points: pts, seq };
    },
    async routeLive(fromId, toId, stops) { return fn("maps", { fromId, toId, stops }); }
  };

  /* ===================== payments ===================== */
  const luhn = n => { const s = n.replace(/\D/g, ""); if (s.length < 13) return false; let sum = 0, alt = false; for (let i = s.length - 1; i >= 0; i--) { let d = +s[i]; if (alt) { d *= 2; if (d > 9) d -= 9; } sum += d; alt = !alt; } return sum % 10 === 0; };
  RW.adapters.payments = {
    mode: A.payments, provider: A.paymentsProvider,
    /* Returns a promise of { ok, txn, last4, reason } */
    checkout(o) {
      if (this.mode === "live") return fn("payment", { action: "create-order", amount: o.amount, ref: o.ref, email: o.email }).then(r => { location.href = r.redirectUrl; return new Promise(() => {}); });
      const t = RW.t, esc = RW.esc;
      return new Promise(resolve => {
        const m = RW.modal.open(`
          <div class="checkout">
            <div class="co-head"><span class="co-lock">${RW.icon("check")}</span><div><b>${esc(t("co.title"))}</b><small>${esc(t("co.sim", { p: "N-Genius" }))}</small></div></div>
            <div class="co-amt"><span>${esc(o.description)}</span><b class="mono">${RW.money(o.amount, { dec: true })}</b></div>
            <form class="co-form" novalidate>
              <label>${esc(t("co.name"))}<input name="nm" autocomplete="cc-name" required value="${esc(o.name || "")}"></label>
              <label>${esc(t("co.card"))}<input name="cn" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" required></label>
              <div class="row2"><label>${esc(t("co.exp"))}<input name="ex" placeholder="MM/YY" autocomplete="cc-exp" required></label><label>CVV<input name="cv" inputmode="numeric" maxlength="4" autocomplete="cc-csc" required></label></div>
              <p class="err" aria-live="polite"></p>
              <button class="btn wide" type="submit">${esc(t("co.pay", { a: RW.money(o.amount, { dec: true }) }))}</button>
              <p class="hint">${esc(t("co.test"))}</p>
            </form>
          </div>`, { cls: "co-modal", label: t("co.title"), onClose: () => resolve({ ok: false, reason: "closed" }) });
        const f = m.querySelector("form"), err = m.querySelector(".err");
        f.cn.addEventListener("input", () => { f.cn.value = f.cn.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(); });
        f.ex.addEventListener("input", () => { let v = f.ex.value.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); f.ex.value = v; });
        f.addEventListener("submit", e => {
          e.preventDefault();
          const cn = f.cn.value.replace(/\s/g, ""), [mm, yy] = f.ex.value.split("/").map(Number);
          if (f.nm.value.trim().length < 2) return err.textContent = t("co.errName");
          if (!luhn(cn)) return err.textContent = t("co.errCard");
          if (!mm || mm > 12 || !yy || (2000 + yy) < new Date().getFullYear()) return err.textContent = t("co.errExp");
          if (!/^\d{3,4}$/.test(f.cv.value)) return err.textContent = t("co.errCvv");
          err.textContent = ""; const b = f.querySelector("button"); b.disabled = true; b.innerHTML = `<span class="spin"></span> ${esc(t("co.processing"))}`;
          setTimeout(() => {
            if (cn === "4000000000000002") { b.disabled = false; b.textContent = t("co.retry"); err.textContent = t("co.declined"); return; }
            RW.modal.close(); resolve({ ok: true, txn: "SIM-" + Date.now().toString(36).toUpperCase(), last4: cn.slice(-4) });
          }, 1300);
        });
        if (o.auto) setTimeout(() => { f.cn.value = "4242 4242 4242 4242"; f.ex.value = "12/29"; f.cv.value = "123"; if (!f.nm.value) f.nm.value = "Tour Guest"; setTimeout(() => f.requestSubmit(), 900); }, 700);
      });
    },
    refund(o) { return this.mode === "live" ? fn("payment", { action: "refund", ...o }) : Promise.resolve({ ok: true, txn: "SIMR-" + Date.now().toString(36).toUpperCase() }); }
  };

  /* ===================== messaging (WhatsApp Cloud API templates) ===================== */
  const waLink = (num, text) => `https://wa.me/${String(num || "").replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  RW.waLink = waLink;
  RW.adapters.messaging = {
    mode: A.messaging,
    templates: {
      booking_confirmation: b => `Runway Bus Rental: booking ${b.id} received. ${RW.summary(b)}. Total ${RW.money(b.quote.total)}. Manage it any time with your reference and phone number.`,
      driver_assigned: b => { const a = (b.assignments || [])[0] || {}; const d = RW.store.get("drivers", a.driverId) || {}; const u = RW.store.get("units", a.unitId) || {}; return `Runway Bus Rental: your driver for ${b.id} is ${d.name || "assigned"} (${d.phone || ""}), vehicle ${u.plate || ""}. Pickup ${RW.time.fmtShort(b.trip.startMs)}.`; },
      reminder_1h: b => `Runway Bus Rental: reminder, your pickup for ${b.id} is in 1 hour at ${RW.lmName(RW.lm(b.trip.from))}.`,
      trip_completed: b => `Runway Bus Rental: thank you for travelling with us (${b.id}). Tell us how it went in one tap.`,
      runway_new_booking: b => RW.bookingText(b)
    },
    async send(to, template, booking, extra) {
      const text = extra && extra.text ? extra.text : this.templates[template](booking);
      const msg = { id: RW.uid("msg"), at: Date.now(), channel: "whatsapp", to, template, bookingId: booking && booking.id, text, status: this.mode === "live" ? "queued" : "simulated", link: waLink(to, text) };
      if (this.mode === "live") { try { await fn("whatsapp", { to, template, bookingId: booking.id }); msg.status = "sent"; } catch (e) { msg.status = "failed"; } }
      await RW.store.put("outbox", msg); return msg;
    }
  };

  /* ===================== email (Resend / SMTP) ===================== */
  RW.adapters.email = {
    mode: A.email,
    async send(to, subject, body, bookingId) {
      const msg = { id: RW.uid("eml"), at: Date.now(), channel: "email", to, template: subject, bookingId, text: body, status: this.mode === "live" ? "queued" : "simulated" };
      if (this.mode === "live") { try { await fn("email", { to, subject, body }); msg.status = "sent"; } catch (e) { msg.status = "failed"; } }
      await RW.store.put("outbox", msg); return msg;
    }
  };

  /* ===================== tracking (GPS/IVMS provider or driver web app) ===================== */
  RW.adapters.tracking = {
    mode: A.tracking,
    /* simulated: a position along the planned route for progress 0..1 */
    position(booking, progress) {
      const r = RW.adapters.maps.route(booking.trip.from, booking.trip.to || booking.trip.from, booking.trip.stops);
      const pts = r.points; if (!pts.length) return null;
      const i = Math.max(0, Math.min(pts.length - 1, Math.floor(Math.max(0, progress) * (pts.length - 1))));
      return { lat: pts[i][0], lng: pts[i][1], route: r, idx: i };
    },
    async live(bookingId) { return fn("tracking", { bookingId }); }
  };

  /* ===================== assistant LLM slot =====================
     In "llm" mode the widget posts to functions/assistant.js, which calls Claude via the
     Anthropic API with a system prompt that holds ONLY config + FAQ + a quote tool backed by
     this same pricing engine. It must never invent prices. */
  RW.adapters.assistant = {
    mode: A.assistant,
    async ask(history) { return fn("assistant", { history, lang: RW.lang }); }
  };
})(window.RW);

/* pricing/engine.js · every number comes from pricing.config.json (or the Ops Settings override). Nothing is hard-coded in the UI. */
(function (RW) {
  const TRANSFER = ["airport", "p2p", "interemirate"];
  RW.pricing = {
    TRIP_TYPES: ["airport", "p2p", "hourly", "fullday", "citytour", "interemirate", "event", "multiday", "contract"],
    TRANSFER,
    cfg() { const s = RW.store && RW.store.ready && RW.store.settings(); return (s && s.pricing) || window.RW_PRICING; },
    cancelCfg() { const s = RW.store && RW.store.settings(); return (s && s.cancellation) || RW.cfg.cancellation; },
    bookingCfg() { const s = RW.store && RW.store.settings(); return Object.assign({}, RW.cfg.booking, (s && s.booking) || {}); },
    isSample() { const P = this.cfg(); return Object.values(P.rates).some(r => r.sample); },
    fleetSorted() { return RW.fleet.slice().sort((a, b) => a.seats - b.seats || a.bags - b.bags); },

    /* Recommend the smallest vehicle that fits seats and bags (small bags count as half a large bag).
       Large groups get a split: fill the largest coaches, then the smallest vehicle that fits the rest (70 → 53 + 19). */
    recommend(pax, big, small) {
      pax = Math.max(1, +pax || 1); const load = (+big || 0) + Math.ceil((+small || 0) / 2);
      const F = this.fleetSorted(), fits = v => pax <= v.seats && load <= v.bags;
      const singles = F.filter(fits), options = [];
      if (singles[0]) options.push({ ids: [singles[0].id], kind: "best" });
      const roomy = singles.find(v => v.seats >= Math.ceil(pax * 1.15) && v.id !== (singles[0] || {}).id && v.class !== "van");
      if (roomy) options.push({ ids: [roomy.id], kind: "roomy" });
      if (!singles.length || pax > 30) {
        const split = this.split(pax, load); if (split) options.push({ ids: split, kind: "split" });
        if (pax > 35 && pax <= 70) { const b35 = F.find(v => v.id === "bus35"); if (b35 && pax <= 70 && load <= 2 * b35.bags) options.push({ ids: ["bus35", "bus35"], kind: "split" }); }
      }
      const seen = new Set(); const uniq = options.filter(o => { const k = o.ids.slice().sort().join("+"); if (seen.has(k)) return false; seen.add(k); return true; });
      uniq.forEach(o => { o.seats = o.ids.reduce((s, id) => s + RW.fleetById(id).seats, 0); o.bags = o.ids.reduce((s, id) => s + RW.fleetById(id).bags, 0); });
      return { best: uniq[0] ? uniq[0].ids : [], options: uniq, load };
    },
    split(pax, load) {
      const F = this.fleetSorted(), big = F[F.length - 1], out = []; let p = pax, l = load;
      while (p > big.seats || l > big.bags) { out.push(big.id); p -= big.seats; l = Math.max(0, l - big.bags); if (out.length > 12) return null; }
      if (p > 0 || l > 0) { const v = F.find(v => v.seats >= p && v.bags >= l); out.push((v || big).id); }
      return out.length > 1 ? out : null;
    },
    fitsAllocation(ids, pax, big, small) {
      const seats = ids.reduce((s, id) => s + (RW.fleetById(id) || {}).seats, 0), bags = ids.reduce((s, id) => s + (RW.fleetById(id) || {}).bags, 0);
      const load = (+big || 0) + Math.ceil((+small || 0) / 2);
      return { seats, bags, seatsOk: seats >= pax, bagsOk: bags >= load };
    },

    quote(r) {
      const P = this.cfg(), t = RW.t, lines = [];
      const ids = (r.vehicles && r.vehicles.length ? r.vehicles : this.recommend(r.pax, r.big, r.small).best);
      const nV = ids.length;
      const route = RW.adapters.maps.route(r.from, r.to || r.from, r.stops || []);
      const legs = r.returnTrip && TRANSFER.includes(r.tripType) ? 2 : 1;
      const km = route.km * legs;
      const fromL = RW.lm(r.from), toL = RW.lm(r.to);
      const crossEmirate = fromL && toL && fromL.emirate !== toL.emirate;
      const counts = {}; ids.forEach(id => counts[id] = (counts[id] || 0) + 1);
      let baseTotal = 0, sample = false;
      const hours = Math.max(+r.hours || 0, r.tripType === "event" ? P.eventMinHours : P.minHours);
      const days = Math.max(+r.days || 2, 2), months = Math.max(+r.months || 1, 1);
      Object.entries(counts).forEach(([id, n]) => {
        const R = P.rates[id], v = RW.fleetById(id); if (!R || !v) return; sample = sample || R.sample;
        let b = 0, inc = 0, what = t("tt." + r.tripType);
        switch (r.tripType) {
          case "airport": b = R.airport; inc = P.includedKm.airport; break;
          case "p2p": b = R.transfer; inc = P.includedKm.transfer; break;
          case "interemirate": b = R.transfer + R.interEmirate; inc = P.includedKm.interEmirate; break;
          case "hourly": b = hours * R.hourly; inc = hours * P.includedKm.perHour; what += ` · ${hours} h`; break;
          case "event": b = hours * R.hourly; inc = hours * P.includedKm.perHour; what += ` · ${hours} h`; break;
          case "fullday": b = R.full; inc = P.includedKm.full; what += ` · ${P.fullDayHours} h`; break;
          case "citytour": if (r.cityPreset === "abudhabi") { b = R.full + R.interEmirate; inc = P.includedKm.cityAbuDhabi; what = t("city.abudhabi"); } else { b = R.half; inc = P.includedKm.cityDubai; what = t("city.dubai"); } break;
          case "multiday": b = days * R.full; inc = days * P.includedKm.full; what += ` · ${days} ${t("days")}`; break;
          case "contract": {
            const tpd = Math.max(+r.tripsPerDay || P.contract.tripsPerDayIncluded, 1);
            const extraTrips = Math.max(0, tpd - P.contract.tripsPerDayIncluded);
            const band = P.contract.bands.filter(x => months >= x.minMonths).pop() || { discountPct: 0 };
            b = R.monthly * (1 + extraTrips * P.contract.extraTripPct / 100) * (1 - band.discountPct / 100); inc = Infinity;
            what = t("q.monthly") + (band.discountPct ? ` (−${band.discountPct}%)` : ""); break;
          }
        }
        const amt = Math.round(b) * n * legs; baseTotal += amt;
        lines.push({ kind: "base", label: `${n} × ${RW.vName(v)} · ${what}${legs > 1 ? " · " + t("q.return") : ""}`, amount: amt });
        if (r.tripType !== "contract" && km > inc && route.km > 0) { const xk = Math.round(km - inc); lines.push({ kind: "base", label: t("q.extraKm", { km: xk, n }), amount: Math.round(xk * R.perKm * n) }); baseTotal += Math.round(xk * R.perKm * n); }
        if (crossEmirate && (r.tripType === "airport" || r.tripType === "p2p")) { const s = R.interEmirate * n * legs; lines.push({ kind: "base", label: t("q.interEmirate"), amount: s }); baseTotal += s; }
      });
      /* surcharges */
      if (r.tripType !== "contract" && r.time) {
        const [ns, ne] = [P.night.start, P.night.end]; const tm = r.time;
        const night = ns > ne ? (tm >= ns || tm < ne) : (tm >= ns && tm < ne);
        if (night) { const s = Math.round(baseTotal * P.night.pct / 100); lines.push({ kind: "surcharge", label: t("q.night", { p: P.night.pct, s: ns, e: ne }), amount: s }); }
        const pk = (P.peakDates || []).find(p => p.date === r.date);
        if (pk) { const s = Math.round(baseTotal * pk.pct / 100); lines.push({ kind: "surcharge", label: t("q.peak", { p: pk.pct, l: pk.label || pk.date }), amount: s }); }
      }
      /* extras */
      const X = r.extras || {}, EP = P.extras;
      RW.cfg.extras.forEach(e => {
        const q = +X[e.id] || 0; if (!q) return;
        let mult = e.unit === "each" ? q : e.unit === "hour" ? q * nV : e.unit === "vehicle" ? nV : 1;
        lines.push({ kind: "extra", label: RW.L(e) + (e.unit === "each" || e.unit === "hour" ? ` × ${q}` : "") + (e.unit === "vehicle" || e.unit === "hour" ? ` (${nV} ${t("q.veh")})` : ""), amount: Math.round(EP[e.id] * mult) });
      });
      const taxable = lines.reduce((s, l) => s + l.amount, 0);
      const vat = Math.round(taxable * P.vatPct) / 100;
      /* estimates: confirmed before the trip, per Runway's stated policy */
      const est = [];
      if (r.tripType !== "contract") {
        const gates = Math.round(km / P.estimates.kmPerGate);
        if (gates > 0) est.push({ kind: "estimate", label: t("q.salik", { g: gates }), amount: gates * P.estimates.salikPerGate * nV });
        if (r.tripType === "airport" && r.direction === "arrival") est.push({ kind: "estimate", label: t("q.parkAirport"), amount: P.estimates.airportParking * nV });
        if (r.tripType === "event") est.push({ kind: "estimate", label: t("q.parkEvent"), amount: P.estimates.eventParking * nV });
      }
      const estimates = est.reduce((s, l) => s + l.amount, 0);
      const total = Math.round((taxable + vat + estimates) * 100) / 100;
      const depPct = this.bookingCfg().depositPct;
      return { lines, estimatesLines: est, taxable, vat, vatPct: P.vatPct, estimates, total, deposit: Math.round(total * depPct / 100), depositPct: depPct, km: route.km, mins: route.mins, vehicles: ids, sample, perMonth: r.tripType === "contract" };
    },

    /* time windows a booking occupies a vehicle and driver (start/end ms), used for conflict detection */
    windows(b) {
      const P = this.cfg(), t = b.trip, s = t.startMs; if (!s) return [];
      const r = RW.adapters.maps.route(t.from, t.to || t.from, t.stops || []); const buf = 30 * 6e4;
      const dur = { airport: r.mins, p2p: r.mins, interemirate: r.mins, hourly: Math.max(+t.hours || 0, P.minHours) * 60, event: Math.max(+t.hours || 0, P.eventMinHours) * 60, fullday: P.fullDayHours * 60, citytour: t.cityPreset === "abudhabi" ? P.fullDayHours * 60 : P.halfDayHours * 60, multiday: Math.max(+t.days || 2, 2) * 1440, contract: 0 }[t.type] || 120;
      const w = [[s - buf, s + Math.max(dur, 45) * 6e4 + buf]];
      if (t.returnTrip && t.returnStartMs && TRANSFER.includes(t.type)) w.push([t.returnStartMs - buf, t.returnStartMs + Math.max(r.mins, 45) * 6e4 + buf]);
      return w;
    },
    cancelFee(b, atMs) {
      const C = this.cancelCfg(); const hrs = (b.trip.startMs - (atMs || Date.now())) / 3.6e6;
      const tier = C.tiers.slice().sort((a, c) => c.hoursBefore - a.hoursBefore).find(x => hrs >= x.hoursBefore) || { feePct: 100 };
      const base = b.quote.taxable + b.quote.vat; const fee = Math.round(base * tier.feePct) / 100;
      const paid = (b.payment && b.payment.paid) || 0;
      return { pct: tier.feePct, fee, hoursBefore: Math.max(0, Math.round(hrs)), refund: Math.max(0, paid - fee), due: Math.max(0, fee - paid), sample: C.sample };
    }
  };
})(window.RW);

/* store/local.js · default backend. One interface for every backend:
     ready() → Promise            list(table) → array (from cache)       get(table,id)
     put(table,obj) → Promise      remove(table,id) → Promise             settings() / saveSettings(patch)
     on(fn) change listener        reset() → Promise (re-seed)
   Reads come from an in-memory cache; writes persist. Data is kept in this browser (localStorage),
   so the public site and the Ops dashboard see the same bookings with zero setup.
   For a shared, multi-device back office switch config.adapters.store to "supabase". */
(function (RW) {
  const KEY = "rw1.db.v1";
  const TABLES = ["bookings", "units", "drivers", "corporate", "enquiries", "invoices", "outbox", "audit", "maintenance", "manifests", "requests"];
  let db = null; const subs = [];
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage unavailable: keep working in memory */ } subs.forEach(f => { try { f(); } catch (e) { console.error(e); } }); };
  const load = () => { try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } };

  RW.localStore = {
    kind: "local",
    ready() {
      db = load();
      if (!db || db.v !== 1) { db = { v: 1, settings: {} }; TABLES.forEach(t => db[t] = []); RW.seed(db); persist(); }
      TABLES.forEach(t => db[t] = db[t] || []);
      window.addEventListener("storage", e => { if (e.key === KEY) { db = load() || db; subs.forEach(f => f()); } });
      return Promise.resolve();
    },
    list(t) { return db[t] || []; },
    get(t, id) { return (db[t] || []).find(x => x.id === id) || null; },
    put(t, obj) { const a = db[t]; const i = a.findIndex(x => x.id === obj.id); if (i >= 0) a[i] = obj; else a.push(obj); persist(); return Promise.resolve(obj); },
    remove(t, id) { db[t] = db[t].filter(x => x.id !== id); persist(); return Promise.resolve(); },
    settings() { return db ? db.settings : {}; },
    saveSettings(patch) { db.settings = Object.assign({}, db.settings, patch); persist(); return Promise.resolve(db.settings); },
    on(f) { subs.push(f); },
    reset() { try { localStorage.removeItem(KEY); } catch (e) {} db = null; return this.ready().then(() => subs.forEach(f => f())); }
  };
})(window.RW);

/* store/supabase.js · optional backend with the same interface as store/local.js.
   Enable: set config.adapters.store = "supabase", supabaseUrl and supabaseAnonKey (anon key only),
   run supabase/schema.sql, and add this script before the app:
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>
   Rows are stored as { id, data jsonb, updated_at } per table so the front end keeps one shape.
   Row-level security in schema.sql decides who reads and writes what. */
(function (RW) {
  const TABLES = ["bookings", "units", "drivers", "corporate", "enquiries", "invoices", "outbox", "audit", "maintenance", "manifests", "requests"];
  const map = { units: "vehicles", corporate: "corporate_accounts", requests: "contracts", outbox: "audit_log" };
  let sb = null, cache = {}, settings = {}; const subs = [];
  const tbl = t => map[t] === "audit_log" ? "outbox" : (map[t] || t);
  RW.supabaseStore = {
    kind: "supabase",
    async ready() {
      const A = RW.cfg.adapters; if (!window.supabase) throw new Error("supabase-js not loaded");
      sb = window.supabase.createClient(A.supabaseUrl, A.supabaseAnonKey);
      await Promise.all(TABLES.map(async t => { const { data, error } = await sb.from(tbl(t)).select("id,data"); if (error) throw error; cache[t] = (data || []).map(r => r.data); }));
      const { data: s } = await sb.from("settings").select("data").eq("id", "global").maybeSingle(); settings = (s && s.data) || {};
      sb.channel("rw").on("postgres_changes", { event: "*", schema: "public" }, async () => { await this.ready(); subs.forEach(f => f()); }).subscribe();
    },
    list(t) { return cache[t] || []; },
    get(t, id) { return (cache[t] || []).find(x => x.id === id) || null; },
    async put(t, obj) { const { error } = await sb.from(tbl(t)).upsert({ id: obj.id, data: obj, updated_at: new Date().toISOString() }); if (error) throw error; const a = cache[t] = cache[t] || []; const i = a.findIndex(x => x.id === obj.id); i >= 0 ? a[i] = obj : a.push(obj); subs.forEach(f => f()); return obj; },
    async remove(t, id) { await sb.from(tbl(t)).delete().eq("id", id); cache[t] = (cache[t] || []).filter(x => x.id !== id); subs.forEach(f => f()); },
    settings() { return settings; },
    async saveSettings(patch) { settings = Object.assign({}, settings, patch); await sb.from("settings").upsert({ id: "global", data: settings }); subs.forEach(f => f()); return settings; },
    on(f) { subs.push(f); },
    async reset() { throw new Error("Reset is disabled for the live database."); }
  };
})(window.RW);

/* store/domain.js · picks the backend, seeds sample data, and holds booking rules shared by the site and Ops. */
(function (RW) {
  RW.store = RW.cfg.adapters.store === "supabase" ? RW.supabaseStore : RW.localStore;

  /* effective config = config.js + Ops Settings overrides */
  RW.company = () => Object.assign({}, RW.cfg.company, (RW.store.settings().company) || {});
  RW.claims = () => { const o = RW.store.settings().claims || {}; const c = {}; Object.entries(RW.cfg.claims).forEach(([k, v]) => c[k] = Object.assign({}, v, { confirmed: o[k] != null ? o[k] : v.confirmed })); return c; };
  RW.claim = k => { const c = RW.claims()[k]; return c && c.confirmed ? RW.L(c) : ""; };
  RW.testimonials = () => { const s = RW.store.settings().testimonials; return s || RW.cfg.testimonials; };

  const STATUS = ["requested", "confirmed", "assigned", "enroute", "completed", "cancelled"];
  RW.STATUS = STATUS;

  RW.summary = b => {
    const t = b.trip, f = RW.lm(t.from), to = RW.lm(t.to);
    return `${RW.t("tt." + t.type)} · ${f ? f.code : "?"}${to ? " → " + to.code : ""} · ${RW.time.fmtShort(t.startMs)} · ${b.pax} ${RW.t("pax")}`;
  };
  RW.bookingText = b => {
    const t = b.trip, f = RW.lm(t.from), to = RW.lm(t.to), q = b.quote;
    const veh = b.quote.vehicles.map(id => RW.fleetById(id).name).join(" + ");
    return [`NEW BOOKING ${b.id} (via Runway One)`,
      `Trip: ${RW.t("tt." + t.type)}${t.direction ? " (" + t.direction + ")" : ""}`,
      `When: ${t.date} ${t.time} Dubai time`,
      `From: ${f ? f.name : "-"}${t.pickupNote ? " (" + t.pickupNote + ")" : ""}`,
      to ? `To: ${to.name}` : "", t.flight ? `Flight: ${t.flight}` : "",
      t.returnTrip ? `Return: ${t.returnDate} ${t.returnTime}` : "",
      `Passengers: ${b.pax} · Large bags: ${b.big} · Small bags: ${b.small}`,
      `Vehicle: ${veh}`,
      `Customer: ${b.customer.name} · ${b.customer.phone} · ${b.customer.email}${b.customer.company ? " · " + b.customer.company : ""}`,
      `Payment: ${b.payment.method}${b.payment.paid ? " · paid " + RW.money(b.payment.paid) : ""}`,
      `Total: ${RW.money(q.total)} incl. VAT (tolls/parking estimated ${RW.money(q.estimates)})`].filter(Boolean).join("\n");
  };

  RW.bookings = {
    async create(o) {
      const b = Object.assign({ id: RW.ref(), createdAt: Date.now(), status: "requested", source: "website", assignments: [], history: [] }, o);
      while (RW.store.get("bookings", b.id)) b.id = RW.ref();
      b.history.push({ at: Date.now(), status: b.status, note: "Created via " + b.source });
      await RW.store.put("bookings", b); await RW.audit("booking.create", b.id); RW.bus.emit("booking:new", b); return b;
    },
    async setStatus(b, status, note) { b.status = status; b.history = b.history || []; b.history.push({ at: Date.now(), status, note: note || "" }); await RW.store.put("bookings", b); await RW.audit("booking.status", b.id + " → " + status); return b; },
    async assign(b, assignments, override) {
      b.assignments = assignments; b.status = "assigned"; b.history.push({ at: Date.now(), status: "assigned", note: override ? "Assigned with override" : "Driver assigned" });
      await RW.store.put("bookings", b); await RW.audit("booking.assign", b.id + (override ? " (override)" : ""));
      await RW.adapters.messaging.send(b.customer.phone, "driver_assigned", b); return b;
    },
    /* Conflict detection: vehicle or driver double-booked, or seats too small */
    conflicts(b, assignments) {
      const out = [], mine = RW.pricing.windows(b);
      const overlap = (w1, w2) => w1.some(a => w2.some(c => a[0] < c[1] && c[0] < a[1]));
      const others = RW.store.list("bookings").filter(x => x.id !== b.id && x.status !== "cancelled" && x.assignments && x.assignments.length);
      assignments.forEach(a => {
        others.forEach(o => {
          if (!overlap(mine, RW.pricing.windows(o))) return;
          o.assignments.forEach(oa => {
            if (a.unitId && oa.unitId === a.unitId) out.push({ type: "vehicle", other: o.id, msg: RW.t("ops.cVehicle", { plate: (RW.store.get("units", a.unitId) || {}).plate, id: o.id, when: RW.time.fmtShort(o.trip.startMs) }) });
            if (a.driverId && oa.driverId === a.driverId) out.push({ type: "driver", other: o.id, msg: RW.t("ops.cDriver", { name: (RW.store.get("drivers", a.driverId) || {}).name, id: o.id, when: RW.time.fmtShort(o.trip.startMs) }) });
          });
        });
        RW.store.list("maintenance").forEach(m => { if (a.unitId === m.unitId && overlap(mine, [[m.start, m.end]])) out.push({ type: "maintenance", msg: RW.t("ops.cMaint", { plate: (RW.store.get("units", a.unitId) || {}).plate }) }); });
      });
      const ids = assignments.map(a => a.unitId).filter(Boolean);
      if (new Set(ids).size < ids.length) out.push({ type: "vehicle", msg: RW.t("ops.cSameUnit") });
      const dids = assignments.map(a => a.driverId).filter(Boolean);
      if (new Set(dids).size < dids.length) out.push({ type: "driver", msg: RW.t("ops.cSameDriver") });
      const seats = ids.reduce((s, id) => s + ((RW.store.get("units", id) || {}).seats || 0), 0);
      if (ids.length && seats < b.pax) out.push({ type: "seats", msg: RW.t("ops.cSeats", { s: seats, p: b.pax }) });
      return out;
    }
  };
  RW.audit = (action, detail) => RW.store.put("audit", { id: RW.uid("aud"), at: Date.now(), action, detail, role: (RW.session && RW.session.role) || "public" });

  /* ======================= seed data (all fictional, labelled sample) ======================= */
  RW.seed = function (db) {
    let s = 20261214; const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const pick = a => a[Math.floor(rnd() * a.length)];
    const wpick = obj => { const tot = Object.values(obj).reduce((a, b) => a + b, 0); let r = rnd() * tot; for (const [k, w] of Object.entries(obj)) { if ((r -= w) <= 0) return k; } return Object.keys(obj)[0]; };
    const plates = ["K 31482", "M 70215", "Q 55803", "H 26419", "R 91374", "N 48120", "T 63057", "P 17796", "S 82641"];
    db.units = RW.fleet.map((v, i) => ({ id: "unit-" + v.id, vehicleId: v.id, plate: "Dubai " + plates[i], seats: v.seats, sample: true }));
    const dn = ["Imran Khalid", "Rashid Mahmood", "Suresh Pillai", "Bilal Ahmed", "Joseph D'Souza", "Kamal Hassan", "Arif Siddiqui", "Naveed Rana", "Prakash Varma", "Tariq Farooq", "Sameer Joshi", "Daniel Otieno"];
    const today = RW.time.today();
    db.drivers = dn.map((n, i) => ({ id: "drv-" + (i + 1), name: n + " (sample)", phone: "+971 50 " + String(1000000 + Math.floor(rnd() * 8999999)).replace(/(\d{3})(\d{4})/, "$1 $2"), languages: i % 3 === 0 ? ["English", "Arabic", "Urdu"] : i % 3 === 1 ? ["English", "Hindi", "Malayalam"] : ["English", "Urdu"], licenceExpiry: RW.time.addDays(today, i === 2 ? -4 : i === 5 ? 12 : i === 8 ? 26 : 60 + Math.floor(rnd() * 600)), licenceClass: i < 7 ? "Heavy bus" : "Light bus", shift: i % 2 ? "Night (18:00–06:00)" : "Day (06:00–18:00)", sample: true }));
    const names = ["Aisha Rahman", "Oliver Grant", "Priya Nair", "Khalid Al Mansoori", "Sofia Petrova", "Rahul Mehta", "Fatima Zahra", "Liam O'Connor", "Mei Lin", "Omar Haddad", "Grace Mwangi", "Hassan Qureshi", "Elena Rossi", "Yusuf Demir", "Ananya Iyer", "Noah Fischer"];
    const dubaiPlaces = ["marina", "jbr", "downtown", "business-bay", "deira", "barsha", "palm", "bur-dubai", "jlt", "media-city", "difc", "creek-harbour", "festival-city", "al-quoz", "intl-city", "dso", "expo", "global-village"];
    const now = Date.now(), H = 3.6e6;
    const mk = (startMs, forced) => {
      const type = forced && forced.type || wpick({ airport: 36, p2p: 14, hourly: 9, fullday: 9, citytour: 11, interemirate: 8, event: 9, multiday: 4 });
      let vid = forced && forced.vid || wpick({ "kia-carnival": 10, "hyundai-h1": 10, viano: 6, hiace: 16, sprinter: 16, coaster: 10, rosa: 12, bus35: 10, bus53: 10 });
      if (vid === "coaster" && Math.abs(startMs - now) < 36 * H) vid = "rosa";
      const v = RW.fleetById(vid); const pax = Math.max(1, Math.round(v.seats * (0.5 + rnd() * 0.5)));
      const big = Math.min(v.bags, Math.round(pax * 0.4 * rnd())), small = Math.round(pax * 0.3 * rnd());
      const p = RW.time.parts(startMs);
      const trip = { type, date: p.date, time: p.time, startMs, from: pick(dubaiPlaces), to: pick(dubaiPlaces), stops: [], returnTrip: false, hours: 0, days: 0 };
      if (type === "airport") { trip.direction = rnd() < 0.6 ? "arrival" : "departure"; trip.airport = rnd() < 0.8 ? "DXB" : "DWC"; const ap = RW.cfg.airports[trip.airport]; if (trip.direction === "arrival") trip.from = ap; else trip.to = ap; trip.flight = pick(["EK", "FZ", "QR", "AI", "6E", "BA", "LH"]) + " " + (100 + Math.floor(rnd() * 899)); trip.meet = rnd() < 0.5; }
      if (type === "interemirate") trip.to = pick(["ad-corniche", "majaz", "ajman-corniche", "yas", "shj-corniche", "rak"]);
      if (type === "hourly" || type === "event") trip.hours = 4 + Math.floor(rnd() * 5);
      if (type === "citytour") { trip.cityPreset = rnd() < 0.6 ? "dubai" : "abudhabi"; trip.to = trip.cityPreset === "abudhabi" ? "grand-mosque" : "frame"; }
      if (type === "multiday") trip.days = 2 + Math.floor(rnd() * 3);
      const extras = {}; if (trip.meet) extras.meetGreet = 1; if (rnd() < 0.2) extras.water = 1; if (type === "event" && rnd() < 0.4) extras.decor = 1;
      const quote = RW.pricing.quote({ tripType: type, direction: trip.direction, from: trip.from, to: trip.to, stops: [], date: trip.date, time: trip.time, hours: trip.hours, days: trip.days, cityPreset: trip.cityPreset, pax, big, small, vehicles: [vid], extras });
      const source = forced && forced.source || wpick({ website: 40, whatsapp: 30, phone: 20, corporate: 10 });
      const nm = pick(names);
      const method = wpick({ deposit: 30, full: 20, driver: 25, bank: 15, invoice: 10 });
      return { id: "RW-" + Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(rnd() * 32)]).join(""), createdAt: startMs - (2 + rnd() * 10) * 24 * H, source, status: "requested", trip, pax, big, small, extras,
        quote, customer: { name: nm + " (sample)", phone: "+971 5" + pick(["0", "2", "5", "6"]) + " " + String(1000000 + Math.floor(rnd() * 8999999)).replace(/(\d{3})(\d{4})/, "$1 $2"), email: nm.toLowerCase().replace(/[^a-z]+/g, ".") + "@example.com", company: source === "corporate" ? pick(["Sandline Hospitality", "Gulfwise Logistics", "Palmgate Events"]) + " (sample)" : "" },
        payment: { method, paid: 0 }, assignments: [], history: [{ at: startMs - 3 * 24 * H, status: "requested", note: "Created via " + source }], sample: true };
    };
    const list = [];
    for (let i = 0; i < 34; i++) { const day = Math.round(rnd() * 74) - 60; const hh = pick([5, 6, 7, 8, 9, 10, 13, 15, 17, 19, 21, 23]); list.push(mk(RW.time.toMs(RW.time.addDays(today, day), String(hh).padStart(2, "0") + ":" + pick(["00", "15", "30", "45"])))); }
    list.push(mk(now + 2 * H, { type: "airport", source: "website" }));          // unassigned within 3h → alert
    list.push(mk(now - 0.5 * H, { type: "p2p", source: "phone" }));               // late pickup → alert
    list.push(mk(now - 0.3 * H, { type: "hourly", source: "whatsapp" }));         // on the way
    list.push(mk(now + 5 * H, { type: "airport", vid: "bus53", source: "corporate" }));
    list.push(mk(now + 26 * H, { type: "event", vid: "sprinter", source: "website" }));
    list.push(mk(now + 50 * H, { type: "citytour", vid: "hiace", source: "website" }));
    list.forEach(b => b.trip.startMs = RW.time.toMs(b.trip.date, b.trip.time));
    list.sort((a, b) => a.trip.startMs - b.trip.startMs);
    db.bookings = [];
    const tryAssign = b => { const u = db.units.find(x => x.vehicleId === b.quote.vehicles[0]); const ds = db.drivers.slice().sort(() => rnd() - 0.5);
      for (const d of ds) { const a = [{ unitId: u.id, driverId: d.id }]; db.bookings.push(b); const c = RW.bookings.conflicts(b, a).filter(x => x.type !== "seats"); db.bookings.pop(); if (!c.length) { b.assignments = a; return true; } } return false; };
    RW.store._tmp = db; const orig = RW.store.list; RW.store.list = t => db[t] || []; const og = RW.store.get; RW.store.get = (t, id) => (db[t] || []).find(x => x.id === id) || null;
    list.forEach((b, i) => {
      const st = b.trip.startMs, ins = (status, note, at) => b.history.push({ at: at || st - 24 * H, status, note: note || "" });
      if (i === list.length - 1 - 0 && false) return;
      if (st < now - 3 * H) { if (rnd() < 0.12) { b.status = "cancelled"; ins("cancelled", "Customer cancelled"); b.cancel = { at: st - 30 * H, pct: 0, fee: 0 }; } else { ins("confirmed"); if (tryAssign(b)) ins("assigned"); b.status = "completed"; ins("completed", "", st + 2 * H); b.payment.paid = b.quote.total; } }
      else if (Math.abs(st - (now - 0.3 * H)) < 6e4 && b.trip.type === "hourly") { ins("confirmed"); tryAssign(b); ins("assigned"); b.status = "enroute"; ins("enroute", "Driver on the way", st - 0.5 * H); }
      else if (Math.abs(st - (now - 0.5 * H)) < 6e4) { ins("confirmed"); if (tryAssign(b)) { b.status = "assigned"; ins("assigned"); } else b.status = "confirmed"; }
      else if (Math.abs(st - (now + 2 * H)) < 6e4) { b.status = "requested"; }
      else { const r = rnd(); if (r < 0.3) b.status = "requested"; else { b.status = "confirmed"; ins("confirmed"); if (r > 0.62 && tryAssign(b)) { b.status = "assigned"; ins("assigned"); } } if (b.payment.method === "deposit" && b.status !== "requested") b.payment.paid = b.quote.deposit; if (b.payment.method === "full" && b.status !== "requested") b.payment.paid = b.quote.total; }
      db.bookings.push(b);
    });
    RW.store.list = orig; RW.store.get = og; delete RW.store._tmp;

    /* maintenance blocks */
    db.maintenance = [{ id: "mnt-1", unitId: "unit-hiace", start: RW.time.toMs(RW.time.addDays(today, 2), "08:00"), end: RW.time.toMs(RW.time.addDays(today, 2), "16:00"), note: "Scheduled service (sample)" },
      { id: "mnt-2", unitId: "unit-bus35", start: RW.time.toMs(RW.time.addDays(today, 4), "06:00"), end: RW.time.toMs(RW.time.addDays(today, 5), "12:00"), note: "Tyres and A/C check (sample)" }];

    /* corporate accounts, contracts and invoices */
    const corp = [["Sandline Hospitality", "staff", "coaster", 2, "intl-city", "downtown", "06:30 / 18:30", 52], ["Gulfwise Logistics", "staff", "sprinter", 1, "dso", "jafza", "07:00 / 19:00", 18], ["Al Noor Facilities", "labour", "bus53", 2, "muhaisnah", "expo", "05:30 / 17:30", 98],
      ["Crescent School Group", "school", "rosa", 3, "mirdif", "festival-city", "06:45 / 14:30", 90], ["Harbor Point Construction", "labour", "bus35", 1, "shj-industrial", "creek-harbour", "05:00 / 17:00", 33], ["Palmgate Events", "events", "sprinter", 0, "", "", "", 0]];
    db.corporate = corp.map((c, i) => ({ id: "corp-" + (i + 1), name: c[0] + " (sample)", contact: pick(names) + " (sample)", phone: "+971 4 " + (3000000 + Math.floor(rnd() * 999999)), email: "transport@" + c[0].toLowerCase().replace(/[^a-z]+/g, "") + ".example", trn: "1000" + String(Math.floor(rnd() * 1e11)).padStart(11, "0"),
      contract: c[3] ? { kind: c[1], vehicleId: c[2], vehicles: c[3], route: { from: c[4], to: c[5] }, shifts: c[6], headcount: c[7], days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].slice(0, c[1] === "school" ? 5 : 6), monthly: Math.round(RW.pricing.cfg().rates[c[2]].monthly * c[3]), startDate: RW.time.addDays(today, -200 + i * 20) } : null, sample: true }));
    db.invoices = [];
    db.corporate.filter(c => c.contract).forEach(c => { for (let m = 1; m <= 3; m++) { const d = new Date(); d.setUTCMonth(d.getUTCMonth() - m); const month = d.toISOString().slice(0, 7); const net = c.contract.monthly; db.invoices.push({ id: `INV-${month.replace("-", "")}-${c.id.slice(-1)}${m}`, accountId: c.id, month, net, vat: Math.round(net * 5) / 100, total: Math.round(net * 105) / 100, status: m === 1 && rnd() < 0.6 ? "due" : "paid", issued: RW.time.toMs(month + "-28", "10:00"), sample: true }); } });

    /* enquiries: quotes that did not convert */
    db.enquiries = Array.from({ length: 12 }, (_, i) => { const b = mk(now + (rnd() * 20 - 4) * 24 * H); return { id: "ENQ-" + (1001 + i), at: now - rnd() * 20 * 24 * H, source: wpick({ website: 45, whatsapp: 25, phone: 20, corporate: 10 }), name: b.customer.name, phone: b.customer.phone, email: b.customer.email, summary: `${RW.fleetById(b.quote.vehicles[0]).name} · ${b.trip.type} · ${b.pax} pax · ${b.trip.date}`, total: b.quote.total, status: pick(["open", "open", "open", "followed", "lost"]), draft: { trip: b.trip, pax: b.pax, big: b.big, small: b.small, extras: b.extras, quote: b.quote, customer: b.customer }, sample: true }; });
    db.outbox = []; db.audit = [{ id: "aud-0", at: now, action: "seed", detail: "Sample data created (fictional people and companies)", role: "system" }];
  };
})(window.RW);

/* pages/site.js · shell, router, home, fleet pages, service pages, before/after, shared widgets */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;

  /* ---------- brand mark: a runway in perspective ---------- */
  RW.mark = () => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#F5B43C"/><path d="M15 6h10l7 28H8z" fill="#0B1426"/><path d="M20 9v4M20 17v4M20 25v5" stroke="#F5B43C" stroke-width="2"/><circle cx="12" cy="31" r="1.4" fill="#fff"/><circle cx="28" cy="31" r="1.4" fill="#fff"/><circle cx="14.2" cy="21" r="1.1" fill="#fff"/><circle cx="25.8" cy="21" r="1.1" fill="#fff"/></svg>`;

  /* ---------- autocomplete (combobox) over the maps adapter ---------- */
  RW.ac = function (input, onPick) {
    const wrap = input.closest(".ac"), list = document.createElement("ul"), id = input.id + "-lb";
    list.className = "ac-list"; list.id = id; list.setAttribute("role", "listbox"); list.hidden = true; wrap.appendChild(list);
    input.setAttribute("role", "combobox"); input.setAttribute("aria-autocomplete", "list"); input.setAttribute("aria-controls", id); input.setAttribute("aria-expanded", "false"); input.autocomplete = "off";
    let items = [], act = -1;
    const show = () => {
      items = RW.adapters.maps.search(input.value); act = -1;
      list.innerHTML = items.map((l, i) => `<li role="option" id="${id}-${i}" data-i="${i}"><span>${esc(RW.lmName(l))}</span><small>${esc(l.code)}</small></li>`).join("") || `<li aria-disabled="true">${esc(t("ac.none"))}</li>`;
      list.hidden = false; input.setAttribute("aria-expanded", "true");
    };
    const hide = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); };
    const choose = i => { const l = items[i]; if (!l) return; input.value = RW.lmName(l); input.dataset.id = l.id; input.removeAttribute("aria-invalid"); hide(); onPick && onPick(l); };
    input.addEventListener("focus", show); input.addEventListener("input", () => { input.dataset.id = ""; onPick && onPick(null); show(); });
    input.addEventListener("keydown", e => {
      if (list.hidden && (e.key === "ArrowDown")) show();
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); act = (act + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; $$("li", list).forEach((li, i) => li.setAttribute("aria-selected", i === act)); input.setAttribute("aria-activedescendant", `${id}-${act}`); }
      else if (e.key === "Enter" && !list.hidden && items.length) { e.preventDefault(); choose(act < 0 ? 0 : act); }
      else if (e.key === "Escape") hide();
    });
    list.addEventListener("mousedown", e => { const li = e.target.closest("li[data-i]"); if (li) { e.preventDefault(); choose(+li.dataset.i); } });
    input.addEventListener("blur", () => setTimeout(hide, 120));
  };

  /* ---------- Convo & Connect build credit ---------- */
  RW.ccMark = (sz = 34) => `<img class="ccmark" src="${window.RW_CC_LOGO || "/assets/cc-logo.jpg"}" width="${sz}" height="${sz}" alt="" decoding="async">`;
  RW.builtBy = (kind = "foot") => {
    const c = RW.cfg.credit;
    if (kind === "chip") return `<a class="cc-chip" href="https://${c.site}" rel="noopener" aria-label="${esc(t("credit", { by: c.by }))}">${RW.ccMark(20)}<span>${esc(t("cc.built"))} <b>${esc(c.by)}</b></span></a>`;
    return `<div class="cc-band" lang="en" dir="ltr">
      <a class="cc-id" href="https://${c.site}" rel="noopener">${RW.ccMark(kind === "panel" ? 48 : 38)}<span><small>${esc(t("cc.built"))}</small><b>${esc(c.by)}</b><em>${esc(c.tag)}</em></span></a>
      <p class="cc-who"><span>${esc(t("credit", { by: c.by }))}</span><span>${esc(c.contact)}</span><span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a> · <a href="tel:${c.phone.replace(/\s/g, "")}">${esc(c.phone)}</a> · <a href="https://${c.site}" rel="noopener">${esc(c.site)}</a></span></p>
    </div>`;
  };

  /* ---------- shell ---------- */
  const NAV = [["fleet", "nav.fleet"], ["services", "nav.services"], ["corporate", "nav.corporate"], ["my-trips", "nav.trips"], ["before-after", "nav.ba"]];
  RW.shell = (route, body) => {
    const co = RW.company();
    return `${RW.pricing.isSample() ? `<div class="ribbon" role="note"><b>${esc(t("ribbon.b"))}</b> ${esc(t("ribbon.t"))}</div>` : ""}
    <header class="top"><div class="wrap">
      <a class="brand" href="#home" aria-label="Runway Bus Rental home">${RW.mark()}<span>RUNWAY<small>${esc(t("brand.sub"))}</small></span></a>
      <button class="menubtn" aria-label="${esc(t("menu"))}" aria-expanded="false" aria-controls="mainnav"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <nav class="main" id="mainnav" aria-label="${esc(t("nav.label"))}">
        ${NAV.map(([h, k]) => `<a href="#${h}" ${route === h ? 'aria-current="page"' : ""}>${esc(t(k))}</a>`).join("")}
        <button class="langbtn" data-lang lang="${RW.lang === "ar" ? "en" : "ar"}">${RW.lang === "ar" ? "English" : "عربي"}</button>
        <a class="btn sm" href="#book">${esc(t("nav.book"))}</a>
      </nav></div></header>
    <main id="main" tabindex="-1">${body}</main>
    <footer class="foot"><div class="wrap"><div class="cols">
      <div><a class="brand" href="#home">${RW.mark()}<span>${esc(co.tradingName)}</span></a><p class="small" style="margin-top:12px">${esc(co.legalName)}<br>${esc(RW.lang === "ar" ? co.addressShort_ar : co.addressShort)}</p>
        <p class="small">${[RW.claim("service247"), RW.claim("driversIncluded")].filter(Boolean).map(esc).join(" · ")}</p></div>
      <div><b>${esc(t("foot.contact"))}</b><p class="small"><a href="tel:${co.phone.replace(/\s/g, "")}">${esc(co.phone)}</a><br><a href="${RW.waLink(co.whatsapp, t("wa.hello"))}" rel="noopener">WhatsApp</a><br><a href="mailto:${esc(co.email)}">${esc(co.email)}</a><br><a href="https://${esc(co.facebook)}" rel="noopener">Facebook</a></p></div>
      <div><b>${esc(t("foot.more"))}</b><p class="small"><a href="#my-trips">${esc(t("nav.trips"))}</a><br><a href="#track">${esc(t("nav.track"))}</a><br><a href="#corporate">${esc(t("nav.corporate"))}</a><br><a href="#ops">${esc(t("nav.ops"))}</a><br><a href="#before-after">${esc(t("nav.ba"))}</a></p></div>
    </div>
    <p class="small" style="margin-top:20px">© ${new Date().getFullYear()} ${esc(co.tradingName)}. ${esc(t("foot.prices"))}</p>
    ${RW.builtBy()}
    <p class="tiny dim" style="margin-top:14px"><a href="#credits">${esc(t("credits.link"))}</a></p>
    </div></footer>`;
  };
  const bindShell = () => {
    const mb = $(".menubtn"), nav = $("#mainnav");
    mb && mb.addEventListener("click", () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
    nav && nav.addEventListener("click", e => { if (e.target.closest("a")) nav.classList.remove("open"); });
    const lb = $("[data-lang]"); lb && lb.addEventListener("click", () => RW.setLang(RW.lang === "ar" ? "en" : "ar"));
  };

  /* ---------- router (plain #name hashes) ---------- */
  const ANCHORS = { services: "s-services", fleet: "s-fleet", contact: "s-contact", faq: "s-faq", how: "s-how" };
  let first = true;
  RW.router = {
    current: "home",
    render() {
      const h = (location.hash || "#home").slice(1) || "home"; this.current = h;
      if (h === "ops") { if (!RW._opsLang) RW._opsLang = RW.lang; RW.lang = "en"; } else if (RW._opsLang) { RW.lang = RW._opsLang; RW._opsLang = null; }
      if (h !== "track" && RW.track) cancelAnimationFrame(RW.track.raf);
      document.documentElement.lang = RW.lang; document.documentElement.dir = RW.lang === "ar" ? "rtl" : "ltr";
      RW.bus.emit("route", h);
      const app = $("#app"); let route = h, html;
      if (h === "ops") { app.innerHTML = ""; RW.ops.mount(app); finish(); return; }
      if (h.startsWith("fleet-")) html = fleetPage(h.slice(6));
      else if (h.startsWith("service-")) html = servicePage(h.slice(8));
      else if (h === "book") { app.innerHTML = RW.shell("book", `<div id="booking"></div>`); bindShell(); RW.booking.mount($("#booking")); finish(); return; }
      else if (h === "my-trips") { app.innerHTML = RW.shell(h, `<div id="trips"></div>`); bindShell(); RW.trips.mount($("#trips")); finish(); return; }
      else if (h === "track") { app.innerHTML = RW.shell(h, `<div id="trackp"></div>`); bindShell(); RW.track.mount($("#trackp")); finish(); return; }
      else if (h === "corporate") { app.innerHTML = RW.shell(h, `<div id="corp"></div>`); bindShell(); RW.corporate.mount($("#corp")); finish(); return; }
      else if (h === "before-after") html = beforeAfter();
      else if (h === "credits") html = creditsPage();
      else { route = ANCHORS[h] ? h : "home"; html = home(); }
      app.innerHTML = RW.shell(route, html); bindShell(); bindHome();
      if (ANCHORS[h]) setTimeout(() => { const el = document.getElementById(ANCHORS[h]); el && el.scrollIntoView(); }, 30);
      finish();
      function finish() { RW.floating && RW.floating(); if (!first && !ANCHORS[h]) { window.scrollTo(0, 0); const m = $("#main"); m && m.focus({ preventScroll: true }); } first = false; document.title = (h === "ops" ? "Runway One · Operations" : "Runway Bus Rental · " + t("title.tag")); }
    }
  };

  /* ---------- home ---------- */
  const skyline = () => {
    let d = "M0,220", xx = 0, s = 7;
    const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    while (xx < 1440) {
      const w = 18 + r() * 40, h = 40 + r() * 110;
      if (xx > 880 && xx < 930) { d += `L${xx},${220 - 120}L${xx + 10},${220 - 150}L${xx + 14},${220 - 205}L${xx + 16},${220 - 218}L${xx + 18},${220 - 205}L${xx + 22},${220 - 150}L${xx + 32},${220 - 120}L${xx + 32},220`; xx += 44; continue; }
      d += `L${xx},${220 - h}L${xx + w},${220 - h}L${xx + w},${220 - (r() < .3 ? h * .6 : 0)}`; xx += w + 2;
    }
    return `<svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L1440,220Z" fill="currentColor"/></svg>`;
  };
  const tripOpts = sel => RW.pricing.TRIP_TYPES.map(k => `<option value="${k}" ${k === sel ? "selected" : ""}>${esc(t("tt." + k))}</option>`).join("");

  function home() {
    const co = RW.company(), cl = RW.claims(), ts = RW.testimonials();
    const trust = Object.values(cl).filter(c => c.confirmed).map(c => `<span class="chip amber">${RW.icon("check")}${esc(RW.L(c))}</span>`).join("");
    const testis = ts.confirmed ? ts.items.filter(i => i.text) : [];
    return `
    <section class="hero" aria-labelledby="hero-h">
      <div class="hero-photo ph">${RW.photo("hero", { eager: true, ratio: 0.62, widths: [800, 1280, 1920, 2560], sizes: "100vw", alt: "" })}</div>
      <div class="stars"></div><div class="skyline">${skyline()}</div><div class="haze"></div>
      <div class="runway" aria-hidden="true"><div class="strip"></div></div>
      <div class="wrap">
        <h1 id="hero-h">${t("hero.h")}</h1>
        <p class="lede">${esc(t("hero.lede"))}</p>
        <div class="trust">${trust}</div>
        <form class="qq" id="qq" novalidate aria-label="${esc(t("qq.label"))}">
          <label>${esc(t("f.tripType"))}<select name="tt">${tripOpts("airport")}</select></label>
          <label>${esc(t("f.date"))}<input type="date" name="date" min="${RW.time.today()}" value="${RW.time.addDays(RW.time.today(), 1)}"></label>
          <label>${esc(t("f.pax"))}<input type="number" name="pax" min="1" max="500" value="12" inputmode="numeric"></label>
          <label class="ac">${esc(t("f.from"))}<input id="qq-from" name="from" placeholder="${esc(t("ph.from"))}"></label>
          <label class="ac">${esc(t("f.to"))}<input id="qq-to" name="to" placeholder="${esc(t("ph.to"))}"></label>
          <button class="btn" type="submit">${esc(t("qq.go"))}</button>
        </form>
      </div>
    </section>
    <hr class="centerline">
    <section class="band" id="s-services" aria-labelledby="svc-h"><div class="wrap">
      <div class="sect-head"><h2 id="svc-h">${esc(t("svc.h"))}</h2><p>${esc(t("svc.p"))}</p></div>
      <div class="services">${RW.cfg.services.map(s => `<a class="svc" href="#service-${s.id}"><span class="svc-img ph">${RW.photo(RW.svcPhotoKey(s.id), { ratio: 0.56, widths: [400, 640, 900], sizes: "(max-width:700px) 92vw, 360px", alt: "" })}<span class="svc-ic">${RW.icon(s.icon)}</span></span><h3>${esc(RW.L(s).name)}</h3><p>${esc(RW.L(s).blurb)}</p><span class="go">${esc(t("svc.go"))} →</span></a>`).join("")}</div>
    </div></section>
    <section class="band alt" id="s-fleet" aria-labelledby="fleet-h"><div class="wrap">
      <div class="sect-head"><h2 id="fleet-h">${esc(t("fleet.h"))}</h2><p>${esc(t("fleet.p"))}</p></div>
      <div class="board" id="board">
        <div class="board-head"><span>${esc(t("board.title"))}</span><span class="clock mono" id="dxbclock"></span></div>
        <div class="brow headrow" aria-hidden="true"><span>${esc(t("board.vehicle"))}</span><span>${esc(t("board.seats"))}</span><span>${esc(t("board.bags"))}</span><span>${esc(t("board.best"))}</span><span>${esc(t("board.status"))}</span><span></span></div>
        ${RW.fleet.map(v => { const av = availability(v.id); return `<a class="brow" href="#fleet-${v.id}" aria-label="${esc(RW.vName(v))}, ${v.seats} ${esc(t("board.seats"))}, ${v.bags} ${esc(t("board.bags"))}, ${esc(av.label)}">
          ${RW.lang === "ar" ? `<span class="flap txt">${esc(v.name_ar)}</span>` : `<span class="flap" data-flap="${esc(v.name.toUpperCase())}"></span>`}
          <span class="flap c-seats" data-l="${esc(t("board.seats"))}" data-flap="${v.seats}"></span><span class="flap c-bags" data-flap="${v.bags}"></span>
          <span class="c-best muted small">${esc((RW.lang === "ar" ? v.bestFor_ar : v.bestFor)[0])}</span>
          <span class="bstat c-status ${av.low ? "low" : ""}">${esc(av.label)}</span><span class="c-go">${RW.icon("route")}</span></a>`; }).join("")}
      </div>
      <p class="tiny dim" style="margin-top:10px">${esc(t("board.note"))}</p>
      <div class="fleet-cards">${RW.fleet.map(v => `<a class="fcard" href="#fleet-${v.id}"><span class="ph">${RW.vPhoto(v)}</span><span class="fc-body"><b>${esc(RW.vName(v))}</b><span class="mono small">${v.seats} ${esc(t("board.seats"))} · ${v.bags} ${esc(t("board.bags"))}</span><span class="tiny muted">${esc((RW.lang === "ar" ? v.bestFor_ar : v.bestFor)[0])}</span></span></a>`).join("")}</div>
      <p class="tiny dim" style="margin-top:10px">${esc(t("photo.rep"))}</p>
    </div></section>
    <hr class="centerline">
    <section class="band" id="s-how" aria-labelledby="how-h"><div class="wrap">
      <div class="sect-head"><h2 id="how-h">${esc(t("how.h"))}</h2></div>
      <div class="steps3">${[1, 2, 3].map(i => `<div class="step3"><b>${esc(t("how.t" + i))}</b><p class="muted">${esc(t("how.p" + i))}</p></div>`).join("")}</div>
    </div></section>
    <section class="band alt" aria-labelledby="corp-h"><div class="wrap corp-teaser">
      <div><h2 id="corp-h">${esc(t("corpT.h"))}</h2><p class="muted">${esc(t("corpT.p"))}</p><div class="row"><a class="btn" href="#corporate">${esc(t("corpT.cta"))}</a><a class="btn ghost" href="#service-staff">${esc(t("corpT.cta2"))}</a></div></div>
      <div class="corp-side"><div class="corp-img ph">${RW.photo("labour", { ratio: 0.5, widths: [480, 800, 1200], sizes: "(max-width:820px) 92vw, 520px", alt: "" })}</div><ul class="card" style="list-style:none;margin:0;display:grid;gap:12px">${["corpT.l1", "corpT.l2", "corpT.l3", "corpT.l4"].map(k => `<li class="row">${RW.icon("check")}<span>${esc(t(k))}</span></li>`).join("")}</ul></div>
    </div></section>
    ${testis.length ? `<section class="band" aria-labelledby="ts-h"><div class="wrap"><h2 id="ts-h">${esc(t("ts.h"))}</h2><div class="grid2">${testis.map(x => `<figure class="card" style="margin:0"><blockquote style="margin:0 0 12px">${esc(x.text)}</blockquote><figcaption class="muted">${esc(x.name)}</figcaption></figure>`).join("")}</div></div></section>` : ""}
    <section class="band" id="s-faq" aria-labelledby="faq-h"><div class="wrap" style="max-width:860px">
      <h2 id="faq-h">${esc(t("faq.h"))}</h2>
      <div class="faq">${RW.cfg.faq.map(f => `<details><summary>${esc(t(f.q))}</summary><p>${esc(t(f.a))}</p></details>`).join("")}</div>
    </div></section>
    <hr class="centerline">
    <section class="band" id="s-contact" aria-labelledby="ct-h"><div class="wrap contact-grid">
      <div><h2 id="ct-h">${esc(t("ct.h"))}</h2><p class="muted">${esc(t("ct.p"))}</p>
        <div class="contact-list">
          <a href="tel:${co.phone.replace(/\s/g, "")}">${RW.icon("phone")}<span><b>${esc(co.phone)}</b><small>${esc(t("ct.call"))}</small></span></a>
          <a href="${RW.waLink(co.whatsapp, t("wa.hello"))}" rel="noopener">${RW.icon("chat")}<span><b>WhatsApp</b><small>${esc(co.phone)}</small></span></a>
          <a href="mailto:${esc(co.email)}">${RW.icon("mail")}<span><b>${esc(co.email)}</b><small>${esc(t("ct.mail"))}</small></span></a>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("International City Dubai")}" rel="noopener">${RW.icon("pin")}<span><b>${esc(RW.lang === "ar" ? co.addressShort_ar : co.addressShort)}</b><small>${esc(t("ct.map"))}</small></span></a>
        </div></div>
      <div class="mapbox">${RW.mapSvg({ markers: [{ lat: 25.164, lng: 55.408, label: "RUNWAY" }], minSpan: 0.32, label: t("ct.mapLabel") })}</div>
    </div></section>`;
  }
  function availability(vid) {
    const unit = RW.store.list("units").filter(u => u.vehicleId === vid); if (!unit.length) return { label: t("av.ask"), low: true };
    const s = RW.time.toMs(RW.time.today(), "18:00"), e = s + 12 * 3.6e6;
    const busy = unit.filter(u => RW.store.list("bookings").some(b => b.status !== "cancelled" && (b.assignments || []).some(a => a.unitId === u.id) && RW.pricing.windows(b).some(w => w[0] < e && s < w[1])));
    return busy.length >= unit.length ? { label: t("av.limited"), low: true } : { label: t("av.tonight"), low: false };
  }
  function bindHome() {
    const f = $("#qq");
    if (f) {
      RW.ac($("#qq-from")); RW.ac($("#qq-to"));
      f.addEventListener("submit", e => {
        e.preventDefault(); const tt = f.tt.value, pre = { tripType: tt, date: f.date.value, pax: Math.max(1, +f.pax.value || 1) };
        const fromId = $("#qq-from").dataset.id, toId = $("#qq-to").dataset.id;
        if (tt === "airport") { const ap = RW.lm(fromId) && RW.lm(fromId).kind === "airport" ? fromId : (RW.lm(toId) && RW.lm(toId).kind === "airport" ? toId : null); pre.direction = ap === toId && ap ? "departure" : "arrival"; if (ap) pre.airport = Object.keys(RW.cfg.airports).find(k => RW.cfg.airports[k] === ap) || (RW.lm(ap).code); pre.from = fromId || ""; pre.to = toId || ""; }
        else { pre.from = fromId || ""; pre.to = toId || ""; }
        pre.big = Math.round(pre.pax * 0.5); pre.small = Math.round(pre.pax * 0.5);
        RW.booking.prefill(pre, 2); location.hash = "book";
      });
    }
    /* split-flap board */
    const board = $("#board");
    if (board) {
      const flip = () => $$(".flap[data-flap]", board).forEach((el, n) => {
        const txt = el.dataset.flap || ""; el.setAttribute("aria-hidden", "true");
        el.innerHTML = [...txt].map(c => `<i class="${c === " " ? "sp" : ""}">${esc(c === " " ? " " : c)}</i>`).join("");
        if (matchMedia("(prefers-reduced-motion: reduce)").matches || RW.lang === "ar") return;
        const cells = $$("i", el), A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/";
        cells.forEach((c, i) => { if (c.classList.contains("sp")) return; const fin = c.textContent; let k = 0, max = 6 + ((i + n) % 7);
          const iv = setInterval(() => { c.textContent = ++k >= max ? fin : A[Math.floor(Math.random() * A.length)]; if (k >= max) clearInterval(iv); }, 45 + (n % 4) * 8); });
      });
      if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { flip(); io.disconnect(); } }, { threshold: .2 }); io.observe(board); } else flip();
      $$(".flap[data-flap]", board).forEach(el => el.innerHTML = [...(el.dataset.flap || "")].map(c => `<i class="${c === " " ? "sp" : ""}">${esc(c === " " ? " " : c)}</i>`).join(""));
      const clk = $("#dxbclock"); const tick = () => { if (!document.body.contains(clk)) return clearInterval(ci); clk.textContent = "DXB " + RW.time.hm(Date.now()); }; const ci = setInterval(tick, 15000); tick();
    }
    /* runway lights speed up with scroll */
    const strip = $(".strip");
    if (strip && !matchMedia("(prefers-reduced-motion: reduce)").matches) { let to; const on = () => { strip.style.setProperty("--spd", "1.1s"); clearTimeout(to); to = setTimeout(() => strip.style.setProperty("--spd", "3.2s"), 260); }; window.addEventListener("scroll", on, { passive: true }); }
  }

  /* ---------- fleet page ---------- */
  function fleetPage(id) {
    const v = RW.fleetById(id); if (!v) return home();
    const P = RW.pricing.cfg().rates[id], feats = Object.entries(v.features || {}).filter(([, on]) => on);
    const cls = v.class === "minivan" ? "minivan" : v.class;
    return `<section class="page-hero"><div class="wrap">
      <div class="crumbs"><a href="#fleet">${esc(t("nav.fleet"))}</a> / ${esc(RW.vName(v))}</div>
      <h1>${esc(RW.vName(v))}</h1><p class="muted">${esc(v.make)}</p></div></section>
    <section class="band" style="padding-top:28px"><div class="wrap two">
      <div><div class="gallery" tabindex="0" aria-label="${esc(t("gallery"))}">${v.photos.map((src, i) => { const k = RW.vPhotoKeys(v)[i]; return `<figure class="ph" data-src="${esc(src)}">${src ? `<img src="${esc(src)}" alt="${esc(RW.vName(v))} photo ${i + 1}">` : k ? RW.photo(k, { eager: i === 0, ratio: 0.625, widths: [560, 900, 1300], sizes: "(max-width:820px) 86vw, 520px" }) : RW.vehicleArt(cls, RW.vName(v))}<span class="ph-art">${RW.vehicleArt(cls, RW.vName(v))}</span><figcaption>${esc(src ? t("photoSlot") + " " + (i + 1) : t("photo.repShort"))}</figcaption></figure>`; }).join("")}</div><p class="tiny dim" style="margin-top:8px">${esc(t("photo.rep"))}</p></div>
      <div>
        <div class="specs"><div><b>${v.seats}</b><span>${esc(t("board.seats"))}</span></div><div><b>${v.bags}</b><span>${esc(t("bagsLarge"))}</span></div></div>
        <h3>${esc(t("board.best"))}</h3><div class="row" style="margin-bottom:18px">${(RW.lang === "ar" ? v.bestFor_ar : v.bestFor).map(b => `<span class="chip amber">${esc(b)}</span>`).join("")}</div>
        ${feats.length ? `<h3>${esc(t("features"))}</h3><div class="row">${feats.map(([k]) => `<span class="chip">${esc(t("feat." + k))}</span>`).join("")}</div>` : `<p class="tiny dim">${esc(t("featPending"))}</p>`}
        ${RW.claim("driversIncluded") ? `<p class="okbox" style="margin-top:16px">${esc(RW.claim("driversIncluded"))}</p>` : ""}
        ${P ? `<div class="card" style="margin-top:18px"><div class="row between"><span class="muted">${esc(t("from.airport"))}</span><b class="mono">${RW.money(P.airport)}</b></div><div class="row between" style="margin-top:8px"><span class="muted">${esc(t("from.full"))}</span><b class="mono">${RW.money(P.full)}</b></div><p class="tiny dim" style="margin:10px 0 0">${esc(t(P.sample ? "price.sampleNote" : "price.exVat"))}</p></div>` : ""}
        <div class="row" style="margin-top:18px"><button class="btn" data-bookv="${v.id}">${esc(t("bookThis"))}</button><a class="btn ghost" href="${RW.waLink(RW.company().whatsapp, t("wa.vehicle", { v: v.name }))}" rel="noopener">WhatsApp</a></div>
      </div></div></section>
    <section class="band alt"><div class="wrap"><h2>${esc(t("fleet.others"))}</h2><div class="vgrid">${RW.fleet.filter(x => x.id !== id).map(x => `<a class="vcard" href="#fleet-${x.id}"><span class="ph">${RW.vPhoto(x)}</span><b>${esc(RW.vName(x))}</b><span class="tiny muted">${x.seats} ${esc(t("board.seats"))} · ${x.bags} ${esc(t("board.bags"))}</span></a>`).join("")}</div></div></section>`;
  }
  /* ---------- service page ---------- */
  function servicePage(id) {
    const s = RW.cfg.services.find(x => x.id === id); if (!s) return home();
    const L = RW.L(s), tt = s.preset.tripType;
    const recs = { airport: ["kia-carnival", "hiace", "rosa", "bus53"], "city-tour": ["hiace", "sprinter", "rosa"], "abu-dhabi": ["viano", "sprinter", "bus35"], staff: ["sprinter", "coaster", "bus35"], labour: ["coaster", "bus35", "bus53"], school: ["coaster", "rosa", "bus35"], hotel: ["hyundai-h1", "hiace", "rosa"], events: ["viano", "sprinter", "bus53"], family: ["kia-carnival", "hyundai-h1", "hiace"] }[id] || [];
    return `<section class="page-hero"><div class="wrap">
      <div class="crumbs"><a href="#services">${esc(t("nav.services"))}</a> / ${esc(L.name)}</div>
      <div class="row" style="gap:16px;align-items:center">${RW.icon(s.icon)}<h1 style="margin:0">${esc(L.name)}</h1></div>
      <p class="lede muted" style="max-width:640px;margin-top:12px">${esc(L.blurb)}</p>
      <div class="row"><button class="btn" data-svc="${s.id}">${esc(tt === "contract" ? t("svc.request") : t("svc.book"))}</button>${tt === "contract" ? `<a class="btn ghost" href="#corporate">${esc(t("nav.corporate"))}</a>` : ""}</div>
    </div></section>
    <div class="wrap"><div class="svc-banner ph">${RW.photo(RW.svcPhotoKey(s.id), { eager: true, ratio: 0.36, widths: [800, 1280, 1800], sizes: "100vw", alt: "" })}</div></div>
    <section class="band"><div class="wrap two">
      <div><h2>${esc(t("svc.how"))}</h2><ul class="muted" style="display:grid;gap:10px;padding-inline-start:20px">${[1, 2, 3, 4].map(i => `<li>${esc(t("svcx." + tt + "." + i, {}))}</li>`).filter(x => !x.includes("svcx.")).join("")}</ul>
        <p class="warnbox">${esc(t("policy.tolls"))}</p></div>
      <div><h3>${esc(t("svc.vehicles"))}</h3><div class="vgrid">${recs.map(RW.fleetById).map(x => `<a class="vcard" href="#fleet-${x.id}"><span class="ph">${RW.vPhoto(x)}</span><b>${esc(RW.vName(x))}</b><span class="tiny muted">${x.seats} ${esc(t("board.seats"))}</span></a>`).join("")}</div></div>
    </div></section>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-bookv]"); if (b) { const v = RW.fleetById(b.dataset.bookv); RW.booking.prefill({ vehicles: [v.id], vehicleMode: "manual", pax: Math.max(1, v.seats - 1), big: Math.min(v.bags, 2), small: 2 }, 1); location.hash = "book"; }
    const s = e.target.closest("[data-svc]"); if (s) { const sv = RW.cfg.services.find(x => x.id === s.dataset.svc); RW.booking.prefill(Object.assign({}, sv.preset, sv.id === "airport" ? { airport: "DXB", direction: "arrival" } : {}), 2); location.hash = "book"; }
  });

  /* ---------- before / after (respectful: describes gaps, does not mock) ---------- */
  function beforeAfter() {
    return `<section class="page-hero"><div class="wrap"><h1>${esc(t("ba.h"))}</h1><p class="muted" style="max-width:700px">${esc(t("ba.p"))}</p></div></section>
    <section class="band"><div class="wrap ba">
      <div class="card"><h2>${esc(t("ba.today"))}</h2><ol>${[1, 2, 3, 4, 5].map(i => `<li><span>${esc(t("ba.b" + i))}${i === 3 ? `<br><span class="wait">${esc(t("ba.wait"))}</span>` : ""}</span></li>`).join("")}</ol></div>
      <div class="card after"><h2>${esc(t("ba.with"))}</h2><ol>${[1, 2, 3, 4, 5].map(i => `<li><span>${esc(t("ba.a" + i))}</span></li>`).join("")}</ol><div class="row" style="margin-top:18px"><a class="btn" href="#book">${esc(t("ba.try"))}</a><button class="btn ghost" data-tour>${esc(t("tour.start"))}</button></div></div>
    </div>
    <div class="wrap" style="margin-top:28px"><h2>${esc(t("ba.gaps"))}</h2>
      <div class="grid2">${[1, 2, 3, 4, 5].map(i => `<div class="card"><b>${esc(t("ba.g" + i + "t"))}</b><p class="muted small" style="margin:8px 0 0">${esc(t("ba.g" + i))}</p></div>`).join("")}</div>
      <p class="tiny dim" style="margin-top:14px">${esc(t("ba.src"))}</p></div>
    <div class="wrap" style="margin-top:34px"><div class="cc-panel">${RW.builtBy("panel")}<p class="muted small" lang="en" dir="ltr">${esc(t("cc.panel"))}</p></div></div></section>`;
  }
  function creditsPage() {
    const used = [...new Set(["hero", ...Object.values(window.RW_IMAGE_MAP.services), ...Object.values(window.RW_IMAGE_MAP.vehicles).flat()])];
    return `<section class="page-hero"><div class="wrap"><h1>${esc(t("credits.h"))}</h1><p class="muted" style="max-width:700px">${esc(t("credits.p"))}</p></div></section>
    <section class="band"><div class="wrap"><div class="credit-grid">${used.map(k => `<figure class="ph">${RW.photo(k, { ratio: 0.62, widths: [320, 560], sizes: "280px" })}<figcaption class="small">${RW.credit(k)}</figcaption></figure>`).join("")}</div>
    <h2 style="margin-top:40px">${esc(t("credits.code"))}</h2><p class="muted small">qrcode-generator (MIT) · SheetJS Community Edition (Apache-2.0, loaded on demand) · Space Grotesk, Inter, JetBrains Mono, IBM Plex Sans Arabic (SIL OFL, Google Fonts)</p>
    <div style="margin-top:34px">${RW.builtBy("panel")}</div></div></section>`;
  }
})(window.RW);

/* pages/booking.js · the seven-step booking flow, boarding pass, calendar export */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const DKEY = "rw1.draft";
  const STEPS = ["s.trip", "s.when", "s.group", "s.extras", "s.quote", "s.pay", "s.done"];
  const TT_ICON = { airport: "plane", p2p: "route", hourly: "clock", fullday: "clock", citytour: "skyline", interemirate: "globe", event: "spark", multiday: "book", contract: "badge" };
  const isAirport = id => { const l = RW.lm(id); return l && l.kind === "airport"; };

  const blank = () => ({ step: 1, maxStep: 1, tripType: "airport", direction: "arrival", airport: "DXB", flight: "", meet: false, from: RW.cfg.airports.DXB, to: "", pickupNote: "", stops: [], date: "", time: "", returnTrip: false, returnDate: "", returnTime: "", hours: 4, days: 2, cityPreset: "dubai", contractKind: "staff", months: 6, tripsPerDay: 2, pax: 2, big: 1, small: 1, vehicleMode: "auto", vehicles: [], extras: {}, customer: { name: "", phone: "", email: "", company: "" }, payMethod: "deposit", agree: false, holdUntil: 0, savedAt: 0 });

  const B = RW.booking = {
    s: null, errs: {},
    load() { try { const d = JSON.parse(localStorage.getItem(DKEY) || "null"); if (d && d.v === 1) return Object.assign(blank(), d.s); } catch (e) {} return blank(); },
    save() { B.s.savedAt = Date.now(); try { localStorage.setItem(DKEY, JSON.stringify({ v: 1, s: B.s })); } catch (e) {} const el = $("#saved"); if (el) el.textContent = t("bk.saved"); },
    clear() { try { localStorage.removeItem(DKEY); } catch (e) {} },
    prefill(o, step) { B.s = Object.assign(blank(), o); if (B.s.tripType === "airport") syncAirport(); if (step) { B.s.step = step; B.s.maxStep = Math.max(step, 1); } B.errs = {}; B.save(); },
    mount(el) { B.el = el; if (!B.s) B.s = B.load(); B.render(); },
    req() { const s = B.s; return { tripType: s.tripType, direction: s.direction, from: s.from, to: s.to, stops: s.stops.filter(Boolean), date: s.date, time: s.time, returnTrip: s.returnTrip, hours: s.hours, days: s.days, cityPreset: s.cityPreset, months: s.months, tripsPerDay: s.tripsPerDay, pax: s.pax, big: s.big, small: s.small, vehicles: B.vehicles(), extras: s.extras }; },
    vehicles() { const s = B.s; return s.vehicleMode === "manual" && s.vehicles.length ? s.vehicles : RW.pricing.recommend(s.pax, s.big, s.small).best; },
    quote() { return RW.pricing.quote(B.req()); },
    go(n) { if (n > B.s.step) { for (let i = B.s.step; i < n; i++) { if (!B.validate(i)) { B.s.step = i; B.render(); B.focusErr(); return false; } } } B.s.step = n; B.s.maxStep = Math.max(B.s.maxStep, n); if (n === 5 && B.s.holdUntil < Date.now()) B.s.holdUntil = Date.now() + RW.pricing.bookingCfg().holdMinutes * 6e4; B.save(); B.render(); window.scrollTo({ top: 0 }); const h = $("#bk-h"); h && h.focus({ preventScroll: true }); return true; },
    focusErr() { const f = $("[aria-invalid=true]", B.el); f && f.focus(); },

    validate(step) {
      const s = B.s, e = {};
      if (step === 2) {
        const BC = RW.pricing.bookingCfg();
        if (!s.date) e.date = t("e.date"); if (!s.time) e.time = t("e.time");
        if (s.date && s.time) { const ms = RW.time.toMs(s.date, s.time); if (ms < Date.now()) e.time = t("e.past"); else if (ms < Date.now() + BC.minNoticeHours * 3.6e6) e.time = t("e.notice", { h: BC.minNoticeHours }); }
        if (!s.from) e.from = t("e.place"); if (["p2p", "interemirate", "event", "contract"].includes(s.tripType) && !s.to) e.to = t("e.place");
        if (s.tripType === "airport") { if (!(s.direction === "arrival" ? s.to : s.from)) e.place = t("e.place"); if (s.direction === "arrival" && !RW.valid.flight(s.flight)) e.flight = t("e.flight"); if (s.direction === "departure" && s.flight && !RW.valid.flight(s.flight)) e.flight = t("e.flight"); }
        if (s.returnTrip) { if (!s.returnDate || !s.returnTime) e.ret = t("e.ret"); else if (RW.time.toMs(s.returnDate, s.returnTime) <= RW.time.toMs(s.date, s.time)) e.ret = t("e.retAfter"); }
        if (["hourly", "event"].includes(s.tripType) && !(s.hours >= 1)) e.hours = t("e.hours");
      }
      if (step === 3) {
        if (!(s.pax >= 1)) e.pax = t("e.pax"); if (s.pax > RW.pricing.bookingCfg().maxPax) e.pax = t("e.paxMax");
        const f = RW.pricing.fitsAllocation(B.vehicles(), s.pax, s.big, s.small); if (!f.seatsOk) e.veh = t("e.seats", { s: f.seats, p: s.pax });
      }
      if (step === 6) {
        const c = s.customer;
        if (c.name.trim().length < 2) e.name = t("e.name"); if (!RW.valid.phone(c.phone)) e.phone = t("e.phone"); if (!RW.valid.email(c.email)) e.email = t("e.email");
        if (s.payMethod === "invoice" && !c.company.trim()) e.company = t("e.company");
        if (!s.agree) e.agree = t("e.agree");
      }
      B.errs = e; return !Object.keys(e).length;
    },

    render() {
      const s = B.s, el = B.el; if (!el || B._rendering) return; B._rendering = true; try { B._render(s, el); } finally { B._rendering = false; }
    },
    _render(s, el) {
      const q = s.step >= 2 && s.step <= 6 ? B.quote() : null;
      el.innerHTML = `<div class="book wrap">
        ${s.step < 7 ? rail(s) : ""}
        <div class="${s.step < 7 ? "bk-grid" : ""}">
          <div class="bk-panel" id="bkpanel">${[null, step1, step2, step3, step4, step5, step6, step7][s.step](s, q)}
            ${s.step < 7 ? `<div class="bk-nav">${s.step > 1 ? `<button class="btn ghost" data-back>${esc(t("back"))}</button>` : "<span></span>"}${s.step < 6 ? `<button class="btn" data-next>${esc(s.step === 5 ? t("bk.toDetails") : t("next"))}</button>` : ""}</div><p class="saved" id="saved" aria-live="polite">${s.savedAt ? esc(t("bk.saved")) : ""}</p>` : ""}
          </div>
          ${s.step > 1 && s.step < 7 ? summary(s, q) : ""}
        </div></div>`;
      bind(s);
    },

    async submit(opts = {}) {
      const s = B.s; if (!B.validate(6)) { B.render(); B.focusErr(); return; }
      if (s.holdUntil < Date.now()) { s.holdUntil = Date.now() + RW.pricing.bookingCfg().holdMinutes * 6e4; RW.toast(t("bk.holdRefreshed")); }
      const q = B.quote(), id = RW.ref(), c = s.customer;
      let payment = { method: s.payMethod, paid: 0 };
      if (s.payMethod === "deposit" || s.payMethod === "full") {
        const amt = s.payMethod === "deposit" ? q.deposit : q.total;
        const r = await RW.adapters.payments.checkout({ amount: amt, ref: id, description: `${id} · ${t(s.payMethod === "deposit" ? "pay.deposit" : "pay.full")}`, name: c.name, email: c.email, auto: opts.auto });
        if (!r.ok) { RW.toast(t("pay.notDone"), "bad"); return; }
        payment = { method: s.payMethod, paid: amt, txn: r.txn, last4: r.last4, at: Date.now() };
      }
      const trip = { type: s.tripType, direction: s.tripType === "airport" ? s.direction : undefined, airport: s.tripType === "airport" ? s.airport : undefined, flight: s.flight || undefined, meet: !!s.extras.meetGreet, from: s.from, to: s.to, pickupNote: s.pickupNote, stops: s.stops.filter(Boolean), date: s.date, time: s.time, startMs: RW.time.toMs(s.date, s.time), returnTrip: s.returnTrip && RW.pricing.TRANSFER.includes(s.tripType), returnDate: s.returnDate, returnTime: s.returnTime, returnStartMs: s.returnTrip ? RW.time.toMs(s.returnDate, s.returnTime) : undefined, hours: s.hours, days: s.days, cityPreset: s.cityPreset, contractKind: s.contractKind, months: s.months, tripsPerDay: s.tripsPerDay };
      const b = await RW.bookings.create({ id, status: payment.paid ? "confirmed" : "requested", source: opts.source || "website", trip, pax: s.pax, big: s.big, small: s.small, extras: s.extras, quote: q, customer: { name: c.name.trim(), phone: RW.valid.normPhone(c.phone), email: c.email.trim(), company: c.company.trim() }, payment, lang: RW.lang });
      await RW.adapters.messaging.send(b.customer.phone, "booking_confirmation", b);
      await RW.adapters.messaging.send(RW.company().whatsapp, "runway_new_booking", b);
      await RW.adapters.email.send(b.customer.email, `Booking ${b.id} · Runway Bus Rental`, RW.bookingText(b), b.id);
      if (s.tripType === "contract") await RW.store.put("enquiries", { id: "ENQ-" + b.id.slice(3), at: Date.now(), source: "website", name: b.customer.name, phone: b.customer.phone, email: b.customer.email, summary: "Contract request · " + RW.summary(b), total: q.total, status: "open", kind: "deal", bookingId: b.id });
      B.clear(); B.s = blank(); B.s.step = 7; B.s.confirmedId = b.id; B.render(); window.scrollTo({ top: 0 });
      return b;
    }
  };

  function syncAirport() { const s = B.s, ap = RW.cfg.airports[s.airport] || RW.cfg.airports.DXB; const other = [s.from, s.to].find(x => x && !isAirport(x)) || ""; if (s.direction === "arrival") { s.from = ap; s.to = other; } else { s.from = other; s.to = ap; } }
  RW.booking.syncAirport = () => syncAirport();

  /* ---------- progress rail styled as a flight path ---------- */
  function rail(s) {
    const n = STEPS.length, xs = STEPS.map((_, i) => 30 + i * (940 / (n - 1)));
    const yy = i => 46 - Math.sin(i / (n - 1) * Math.PI) * 30;
    const d = xs.map((x, i) => (i ? "L" : "M") + x + "," + yy(i).toFixed(1)).join("");
    const cur = s.step - 1, px = xs[cur], py = yy(cur);
    return `<nav class="flightpath" aria-label="${esc(t("bk.progress"))}">
      <svg viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#34446A" stroke-width="2" stroke-dasharray="6 7"/><path d="${xs.slice(0, cur + 1).map((x, i) => (i ? "L" : "M") + x + "," + yy(i).toFixed(1)).join("")}" fill="none" stroke="#F5B43C" stroke-width="3"/>
      ${xs.map((x, i) => `<circle cx="${x}" cy="${yy(i).toFixed(1)}" r="${i === cur ? 0 : 6}" fill="${i < cur ? "#F5B43C" : "#0B1426"}" stroke="${i <= cur ? "#F5B43C" : "#34446A"}" stroke-width="2"/>`).join("")}
      <g transform="translate(${px},${py.toFixed(1)}) rotate(${cur < 3 ? -18 : cur > 3 ? 18 : 0})"><circle r="15" fill="#F5B43C"/><path d="M-8 0h16M2-6l6 6-6 6M-6-4v8" stroke="#1B1204" stroke-width="2.4" fill="none" stroke-linecap="round"/></g></svg>
      <div class="fp-labels">${STEPS.map((k, i) => `<button ${i + 1 === s.step ? 'aria-current="step"' : ""} class="${i + 1 < s.step ? "done" : ""}" data-goto="${i + 1}" ${i + 1 > s.maxStep || i === 6 ? "disabled" : ""}><span class="mono">${i + 1}</span> <span class="lbl">${esc(t(k))}</span></button>`).join("")}</div></nav>`;
  }

  /* ---------- live summary ---------- */
  function summary(s, q) {
    const f = RW.lm(s.from), to = RW.lm(s.to), veh = B.vehicles().map(id => RW.vName(RW.fleetById(id)));
    return `<aside class="summary" aria-label="${esc(t("bk.summary"))}"><h3>${esc(t("bk.summary"))}</h3><dl>
      <dt>${esc(t("f.tripType"))}</dt><dd>${esc(t("tt." + s.tripType))}</dd>
      ${s.date ? `<dt>${esc(t("f.when"))}</dt><dd>${esc(RW.time.fmtDate(s.date))} ${esc(s.time)}</dd>` : ""}
      ${f ? `<dt>${esc(t("f.from"))}</dt><dd>${esc(RW.lmName(f))}</dd>` : ""}${to ? `<dt>${esc(t("f.to"))}</dt><dd>${esc(RW.lmName(to))}</dd>` : ""}
      <dt>${esc(t("f.pax"))}</dt><dd>${s.pax}</dd><dt>${esc(t("f.vehicle"))}</dt><dd>${esc(veh.join(" + "))}</dd>
      ${q && q.km ? `<dt>${esc(t("f.distance"))}</dt><dd>~${q.km} km</dd>` : ""}</dl>
      ${q ? `<div class="tot"><span>${esc(q.perMonth ? t("q.perMonth") : t("q.total"))}</span><span>${RW.money(q.total)}</span></div><p class="tiny dim" style="margin:6px 0 0">${esc(t("q.inclVat"))}${q.sample ? " · " + esc(t("q.sampleShort")) : ""}</p>` : ""}
    </aside>`;
  }

  const ferr = k => B.errs[k] ? `<span class="ferr" id="e-${k}">${esc(B.errs[k])}</span>` : "";
  const inv = k => B.errs[k] ? `aria-invalid="true" aria-describedby="e-${k}"` : "";
  const stepper = (name, val, min, max, label) => `<label>${esc(label)}<div class="stepper"><button type="button" data-dec="${name}" aria-label="${esc(t("less"))} ${esc(label)}">−</button><input type="number" inputmode="numeric" name="${name}" value="${val}" min="${min}" max="${max}" ${inv(name)}><button type="button" data-inc="${name}" aria-label="${esc(t("more"))} ${esc(label)}">+</button></div>${ferr(name)}</label>`;
  const place = (name, label, val, ph) => `<label class="ac">${esc(label)}<input id="pl-${name}" data-place="${name}" value="${esc(RW.lmName(RW.lm(val)))}" data-id="${esc(val || "")}" placeholder="${esc(ph || t("ph.search"))}" ${inv(name)}>${ferr(name)}</label>`;

  function step1(s) {
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h1"))}</h2><p class="muted">${esc(t("bk.p1"))}</p>
      <div class="tt-grid" role="group" aria-label="${esc(t("f.tripType"))}">${RW.pricing.TRIP_TYPES.map(k => `<button type="button" class="opt" data-tt="${k}" aria-pressed="${s.tripType === k}">${RW.icon(TT_ICON[k])}<span><b>${esc(t("tt." + k))}</b><small>${esc(t("ttd." + k))}</small></span></button>`).join("")}</div>`;
  }
  function step2(s) {
    const tt = s.tripType, today = RW.time.today(), P = RW.pricing.cfg();
    let f = "";
    if (tt === "airport") {
      f += `<div class="full row"><div class="seg" role="group" aria-label="${esc(t("f.direction"))}">${["arrival", "departure"].map(d => `<button type="button" data-dir="${d}" aria-pressed="${s.direction === d}">${esc(t("dir." + d))}</button>`).join("")}</div>
        <div class="seg" role="group" aria-label="${esc(t("f.airport"))}">${Object.keys(RW.cfg.airports).map(a => `<button type="button" data-ap="${a}" aria-pressed="${s.airport === a}">${a}</button>`).join("")}</div></div>`;
      f += `<label>${esc(t("f.flight"))}${s.direction === "departure" ? ` <span class="dim">(${esc(t("optional"))})</span>` : ""}<input name="flight" value="${esc(s.flight)}" placeholder="EK 501" autocapitalize="characters" ${inv("flight")}>${ferr("flight")}</label>`;
      f += place(s.direction === "arrival" ? "to" : "from", s.direction === "arrival" ? t("f.dropTo") : t("f.pickFrom"), s.direction === "arrival" ? s.to : s.from);
      f += B.errs.place ? `<span class="ferr full">${esc(B.errs.place)}</span>` : "";
    } else {
      f += place("from", t("f.pickup"), s.from);
      if (tt !== "citytour") f += place("to", ["hourly", "fullday", "multiday"].includes(tt) ? t("f.toOptional") : tt === "event" ? t("f.venue") : tt === "contract" ? t("f.site") : t("f.dropoff"), s.to);
    }
    if (tt === "citytour") f += `<div class="full"><div class="seg" role="group" aria-label="${esc(t("f.tour"))}">${["dubai", "abudhabi"].map(c => `<button type="button" data-city="${c}" aria-pressed="${s.cityPreset === c}">${esc(t("city." + c))}</button>`).join("")}</div></div>`;
    if (tt === "contract") f += `<div class="full"><div class="seg" role="group" aria-label="${esc(t("f.contract"))}">${["staff", "labour", "school"].map(c => `<button type="button" data-ck="${c}" aria-pressed="${s.contractKind === c}">${esc(t("ck." + c))}</button>`).join("")}</div></div>`;
    f += `<label>${esc(tt === "contract" ? t("f.startDate") : t("f.date"))}<input type="date" name="date" min="${today}" value="${esc(s.date)}" ${inv("date")}>${ferr("date")}</label>`;
    f += `<label>${esc(tt === "airport" && s.direction === "arrival" ? t("f.landing") : tt === "contract" ? t("f.firstPickup") : t("f.time"))} <span class="dim">(${esc(t("dubaiTime"))})</span><input type="time" name="time" value="${esc(s.time)}" step="300" ${inv("time")}>${ferr("time")}</label>`;
    if (["hourly", "event"].includes(tt)) f += stepper("hours", s.hours, tt === "event" ? P.eventMinHours : P.minHours, 24, t("f.hours"));
    if (tt === "multiday") f += stepper("days", s.days, 2, 30, t("f.days"));
    if (tt === "contract") f += stepper("months", s.months, 1, 36, t("f.months")) + stepper("tripsPerDay", s.tripsPerDay, 1, 6, t("f.tripsPerDay"));
    if (tt !== "airport" || true) f += `<label class="full">${esc(t("f.pickupNote"))} <span class="dim">(${esc(t("optional"))})</span><input name="pickupNote" value="${esc(s.pickupNote)}" placeholder="${esc(t("ph.note"))}"></label>`;
    if (["p2p", "interemirate", "event"].includes(tt)) f += `<div class="full"><b class="small">${esc(t("f.stops"))}</b>${s.stops.map((st, i) => `<div class="row" style="margin-top:8px"><div class="ac" style="flex:1"><input id="pl-stop${i}" data-stop="${i}" value="${esc(RW.lmName(RW.lm(st)))}" data-id="${esc(st || "")}" placeholder="${esc(t("ph.search"))}" aria-label="${esc(t("f.stop"))} ${i + 1}"></div><button type="button" class="btn ghost sm" data-rmstop="${i}">${esc(t("remove"))}</button></div>`).join("")}
      ${s.stops.length < 3 ? `<button type="button" class="linkbtn" data-addstop>+ ${esc(t("f.addStop"))}</button>` : ""}</div>`;
    if (RW.pricing.TRANSFER.includes(tt)) f += `<label class="full row" style="flex-direction:row;align-items:center;gap:10px;color:var(--ink)"><input type="checkbox" name="returnTrip" ${s.returnTrip ? "checked" : ""}> ${esc(t("f.return"))}</label>
      ${s.returnTrip ? `<label>${esc(t("f.retDate"))}<input type="date" name="returnDate" min="${esc(s.date || today)}" value="${esc(s.returnDate)}" ${inv("ret")}></label><label>${esc(t("f.retTime"))}<input type="time" name="returnTime" value="${esc(s.returnTime)}" ${inv("ret")}>${ferr("ret")}</label>` : ""}`;
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h2"))}</h2><p class="muted">${esc(t("bk.p2", { h: RW.pricing.bookingCfg().minNoticeHours }))}</p><div class="fields">${f}</div>`;
  }
  function step3(s) {
    const rec = RW.pricing.recommend(s.pax, s.big, s.small), cur = B.vehicles().join("+");
    const priceFor = ids => RW.pricing.quote(Object.assign(B.req(), { vehicles: ids })).total;
    const optHtml = rec.options.map(o => { const k = o.ids.join("+"), names = o.ids.map(id => RW.vName(RW.fleetById(id))); return `<button type="button" class="opt vopt" role="radio" aria-checked="${cur === k}" data-alloc="${k}"><span class="ph vth">${RW.vPhoto(RW.fleetById(o.ids[0]), { sizes: "120px", widths: [160, 320] })}</span><span><b>${esc(names.join(" + "))}${o.kind === "best" ? `<span class="tag">${esc(t("v.best"))}</span>` : o.kind === "split" ? `<span class="tag cyan">${esc(t("v.split"))}</span>` : ""}</b><small>${o.seats} ${esc(t("board.seats"))} · ${o.bags} ${esc(t("bagsLarge"))}${o.kind === "roomy" ? " · " + esc(t("v.roomy")) : ""}</small></span><span class="vprice">${RW.money(priceFor(o.ids))}</span></button>`; }).join("");
    const all = RW.pricing.fleetSorted().map(v => { const fit = RW.pricing.fitsAllocation([v.id], s.pax, s.big, s.small); return `<button type="button" class="opt vopt" role="radio" aria-checked="${cur === v.id}" data-alloc="${v.id}"><span class="ph vth">${RW.vPhoto(v, { sizes: "120px", widths: [160, 320] })}</span><span><b>${esc(RW.vName(v))}</b><small>${v.seats} ${esc(t("board.seats"))} · ${v.bags} ${esc(t("bagsLarge"))}${!fit.seatsOk ? " · " + esc(t("v.tooSmall")) : !fit.bagsOk ? " · " + esc(t("v.bagsTight")) : ""}</small></span><span class="vprice">${RW.money(priceFor([v.id]))}</span></button>`; }).join("");
    const fit = RW.pricing.fitsAllocation(B.vehicles(), s.pax, s.big, s.small);
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h3"))}</h2>
      <div class="fields" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${stepper("pax", s.pax, 1, 500, t("f.pax"))}${stepper("big", s.big, 0, 200, t("f.big"))}${stepper("small", s.small, 0, 300, t("f.small"))}</div>
      <h3 style="margin-top:24px">${esc(t("v.rec"))}</h3><p class="tiny muted">${esc(t("v.recNote"))}</p>
      <div class="vopts" role="radiogroup" aria-label="${esc(t("v.rec"))}">${optHtml || `<p class="badbox">${esc(t("v.none"))}</p>`}</div>
      ${ferr("veh")}${!fit.bagsOk && fit.seatsOk ? `<p class="warnbox" style="margin-top:10px">${esc(t("v.bagWarn"))}</p>` : ""}
      <details style="margin-top:18px"><summary class="linkbtn">${esc(t("v.other"))}</summary><div class="vopts" role="radiogroup" style="margin-top:10px">${all}</div></details>`;
  }
  function step4(s) {
    const P = RW.pricing.cfg(), nV = B.vehicles().length;
    const list = RW.cfg.extras.filter(e => (!e.airportOnly || s.tripType === "airport") && (!e.eventOnly || s.tripType === "event"));
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h4"))}</h2><p class="muted">${esc(t("bk.p4"))}</p><div class="extras">${list.map(e => { const q = +s.extras[e.id] || 0; const unit = e.unit === "each" ? t("u.each") : e.unit === "hour" ? t("u.hour", { n: nV }) : e.unit === "vehicle" ? t("u.vehicle", { n: nV }) : t("u.booking");
      return `<div class="extra"><span><b>${esc(RW.L(e))}</b><br><small class="muted">${RW.money(P.extras[e.id])} ${esc(unit)}</small></span>${e.max > 1 ? `<div class="stepper"><button type="button" data-xdec="${e.id}" aria-label="${esc(t("less"))} ${esc(RW.L(e))}">−</button><input type="number" data-x="${e.id}" value="${q}" min="0" max="${e.max}" aria-label="${esc(RW.L(e))}"><button type="button" data-xinc="${e.id}" aria-label="${esc(t("more"))} ${esc(RW.L(e))}">+</button></div>` : `<label class="row" style="flex-direction:row;color:var(--ink)"><input type="checkbox" data-xc="${e.id}" ${q ? "checked" : ""}> ${esc(t("add"))}</label>`}</div>`; }).join("")}</div>`;
  }
  function step5(s, q) {
    const left = Math.max(0, s.holdUntil - Date.now()), mins = RW.pricing.bookingCfg().holdMinutes;
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h5"))}</h2>
      ${q.sample ? `<p class="warnbox">${esc(t("q.sampleNote"))}</p>` : ""}
      <ul class="qlines">${q.lines.map(l => `<li><span>${esc(l.label)}</span><span>${RW.money(l.amount)}</span></li>`).join("")}
        <li class="sub"><span>${esc(t("q.subtotal"))}</span><span>${RW.money(q.taxable)}</span></li>
        <li class="sub"><span>${esc(t("q.vat", { p: q.vatPct }))}</span><span>${RW.money(q.vat, { dec: true })}</span></li>
        ${q.estimatesLines.map(l => `<li class="est"><span>${esc(l.label)} · ${esc(t("q.est"))}</span><span>${RW.money(l.amount)}</span></li>`).join("")}
        <li class="total"><span>${esc(q.perMonth ? t("q.perMonth") : t("q.total"))}</span><span>${RW.money(q.total, { dec: true })}</span></li></ul>
      <p class="tiny muted">${esc(t("q.facts", { km: q.km, min: q.mins }))}</p>
      <p class="warnbox">${esc(t("policy.tolls"))}</p>
      <div class="hold" id="hold" aria-live="off"><span>${esc(t("q.hold"))}</span><span class="bar"><i style="width:${(left / (mins * 6e4) * 100).toFixed(1)}%"></i></span><span id="holdt">${fmtLeft(left)}</span></div>`;
  }
  const fmtLeft = ms => { const m = Math.floor(ms / 6e4), sec = Math.floor(ms % 6e4 / 1e3); return ms <= 0 ? t("q.expired") : `${m}:${String(sec).padStart(2, "0")}`; };
  function step6(s, q) {
    const c = s.customer, contract = s.tripType === "contract";
    const methods = (contract ? ["invoice", "bank"] : ["deposit", "full", "driver", "bank", "invoice"]);
    if (!methods.includes(s.payMethod)) s.payMethod = methods[0];
    const amt = m => m === "deposit" ? q.deposit : m === "full" ? q.total : null;
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h6"))}</h2>
      <form id="det" novalidate><div class="fields">
        <label>${esc(t("f.name"))}<input name="name" autocomplete="name" value="${esc(c.name)}" ${inv("name")}>${ferr("name")}</label>
        <label>${esc(t("f.phone"))}<input name="phone" type="tel" autocomplete="tel" placeholder="050 123 4567 / +44 7700 900123" value="${esc(c.phone)}" ${inv("phone")}>${ferr("phone")}</label>
        <label>${esc(t("f.email"))}<input name="email" type="email" autocomplete="email" value="${esc(c.email)}" ${inv("email")}>${ferr("email")}</label>
        <label>${esc(t("f.company"))} <span class="dim">(${esc(t("optional"))}, ${esc(t("f.companyHint"))})</span><input name="company" autocomplete="organization" value="${esc(c.company)}" ${inv("company")}>${ferr("company")}</label>
      </div>
      <h3 style="margin-top:24px">${esc(t("pay.h"))}</h3>
      <div class="paygrid" role="radiogroup" aria-label="${esc(t("pay.h"))}">${methods.map(m => { const dis = m === "invoice" && !c.company.trim(); return `<button type="button" class="opt" role="radio" aria-checked="${s.payMethod === m}" data-pm="${m}" ${dis ? 'aria-disabled="true"' : ""}><span><b>${esc(t("pay." + m))}${amt(m) != null ? ` · <span class="mono">${RW.money(amt(m), { dec: true })}</span>` : ""}</b><small>${esc(dis ? t("pay.invoiceLocked") : t("payd." + m, { p: q.depositPct }))}</small></span></button>`; }).join("")}</div>
      <label class="row" style="flex-direction:row;align-items:flex-start;gap:10px;color:var(--ink);margin-top:16px"><input type="checkbox" name="agree" ${s.agree ? "checked" : ""} ${inv("agree")}> <span>${esc(t("pay.agree"))}</span></label>${ferr("agree")}
      <div class="bk-nav"><button type="button" class="btn ghost" data-back>${esc(t("back"))}</button><button class="btn" type="submit" id="submitbk">${esc(s.payMethod === "deposit" || s.payMethod === "full" ? t("pay.payBtn", { a: RW.money(amt(s.payMethod), { dec: true }) }) : t("pay.confirmBtn"))}</button></div></form>`;
  }
  function step7(s) {
    const b = RW.store.get("bookings", s.confirmedId); if (!b) return `<p>${esc(t("bk.lost"))}</p>`;
    const paid = b.payment.paid;
    return `<div class="row between"><div><p class="chip ok">${RW.icon("check")} ${esc(paid ? t("conf.paid", { a: RW.money(paid, { dec: true }) }) : t("conf.requested"))}</p><h2 id="bk-h" tabindex="-1" style="margin-top:10px">${esc(t("conf.h"))}</h2><p class="muted">${esc(t(paid ? "conf.pPaid" : "conf.pReq"))}</p></div></div>
      ${RW.passHtml(b)}
      <div class="conf-actions">${RW.passActions(b)}<button class="btn ghost" data-newbk>${esc(t("conf.new"))}</button></div>`;
  }

  /* ---------- shared: boarding pass ---------- */
  RW.passHtml = b => {
    const tr = b.trip, f = RW.lm(tr.from), to = RW.lm(tr.to);
    const toCode = to ? to.code : tr.type === "citytour" ? "TOUR" : tr.type === "contract" ? "SHIFT" : "HRS";
    const a = (b.assignments || [])[0], d = a && RW.store.get("drivers", a.driverId), u = a && RW.store.get("units", a.unitId);
    const veh = b.quote.vehicles.map(id => RW.vName(RW.fleetById(id))).join(" + ");
    return `<article class="pass print-area" aria-label="${esc(t("pass.label"))} ${esc(b.id)}">
      <div class="pass-main"><div class="pass-top"><span class="brand">${RW.mark()}<span>RUNWAY</span></span><span class="mono">${esc(b.id)}</span></div>
        <div class="route"><div><div class="code">${esc(f ? f.code : "—")}</div><div class="nm">${esc(RW.lmName(f))}</div></div>
          <div class="plane"><i></i>${RW.icon("plane")}<i></i></div>
          <div style="text-align:end"><div class="code">${esc(toCode)}</div><div class="nm">${esc(to ? RW.lmName(to) : t("tt." + tr.type))}</div></div></div>
        <div class="pfields">
          <div><span>${esc(t("pass.date"))}</span><b>${esc(tr.date)}</b></div><div><span>${esc(t("pass.time"))}</span><b>${esc(tr.time)}</b></div>
          <div><span>${esc(t("pass.pax"))}</span><b>${b.pax}</b></div><div><span>${esc(t("pass.bags"))}</span><b>${b.big}+${b.small}</b></div>
          ${tr.flight ? `<div><span>${esc(t("pass.flight"))}</span><b>${esc(tr.flight)}</b></div>` : ""}
          <div style="grid-column:span 2"><span>${esc(t("pass.vehicle"))}</span><b style="font-family:var(--fb);font-size:15px">${esc(veh)}</b></div>
          <div><span>${esc(t("pass.status"))}</span><b>${esc(t("st." + b.status))}</b></div>
          <div><span>${esc(t("pass.total"))}</span><b>${RW.money(b.quote.total)}</b></div>
        </div></div>
      <div class="pass-stub">${RW.qrSvg(b.id, 170)}<div><small>${esc(t("pass.scan"))}</small>
        <div class="tear">${d ? `<span>${esc(t("pass.driver"))}</span><br><b>${esc(d.name)}</b><br><a href="tel:${esc(d.phone.replace(/\s/g, ""))}" style="color:#0B1426">${esc(d.phone)}</a><br><b>${esc(u ? u.plate : "")}</b>` : `<span>${esc(t("pass.driverSoon"))}</span>`}</div></div></div>
    </article>`;
  };
  RW.passActions = b => {
    const co = RW.company(), gcal = gcalLink(b);
    return `<button class="btn" data-ics="${esc(b.id)}">${RW.icon("clock")} ${esc(t("conf.ics"))}</button>
      <a class="btn ghost" href="${esc(gcal)}" rel="noopener">${esc(t("conf.gcal"))}</a>
      <button class="btn ghost" data-print>${esc(t("conf.print"))}</button>
      <a class="btn wa" href="${RW.waLink("", RW.t("conf.shareText", { id: b.id }) + "\n" + RW.summary(b))}" rel="noopener">${esc(t("conf.share"))}</a>
      <a class="btn wa" href="${RW.waLink(co.whatsapp, RW.bookingText(b))}" rel="noopener">${esc(t("conf.sendRunway"))}</a>
      <a class="btn ghost" href="#my-trips" data-trip="${esc(b.id)}">${esc(t("conf.manage"))}</a>
      <a class="btn ghost" href="#track" data-trk="${esc(b.id)}">${esc(t("conf.track"))}</a>`;
  };
  const z = ms => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const endMs = b => (RW.pricing.windows(b)[0] || [0, b.trip.startMs + 2 * 3.6e6])[1] - 30 * 6e4;
  function gcalLink(b) { const f = RW.lm(b.trip.from); return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Runway · " + b.id)}&dates=${z(b.trip.startMs)}/${z(endMs(b))}&details=${encodeURIComponent(RW.bookingText(b))}&location=${encodeURIComponent(f ? f.name : "")}`; }
  RW.ics = b => {
    const f = RW.lm(b.trip.from), esc2 = s => String(s).replace(/[,;\\]/g, m => "\\" + m).replace(/\n/g, "\\n");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Runway Bus Rental//Runway One//EN", "BEGIN:VEVENT", `UID:${b.id}@runwaybusrental.com`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(b.trip.startMs)}`, `DTEND:${z(endMs(b))}`, `SUMMARY:${esc2("Runway Bus Rental · " + b.id)}`, `LOCATION:${esc2(f ? f.name : "")}`, `DESCRIPTION:${esc2(RW.bookingText(b))}`, "BEGIN:VALARM", "TRIGGER:-PT1H", "ACTION:DISPLAY", "DESCRIPTION:Pickup in 1 hour", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  };
  document.addEventListener("click", e => {
    const ic = e.target.closest("[data-ics]"); if (ic) { const b = RW.store.get("bookings", ic.dataset.ics); const txt = RW.ics(b); RW.download(b.id + ".ics", txt, "text/calendar"); setTimeout(() => RW.modal.open(`<h2>${esc(t("conf.ics"))}</h2><p class="muted small">${esc(t("ics.hint"))}</p><textarea class="copybox" rows="8" readonly>${esc(txt)}</textarea><div class="row end" style="margin-top:12px"><button class="btn" data-copyics>${esc(t("copy"))}</button></div>`).querySelector("[data-copyics]").onclick = () => RW.copy(txt), 150); }
    if (e.target.closest("[data-print]")) RW.print();
    const tr = e.target.closest("[data-trip]"); if (tr) RW.trips.pending = tr.dataset.trip;
    const tk = e.target.closest("[data-trk]"); if (tk) RW.track.setId(tk.dataset.trk);
  });

  /* ---------- events ---------- */
  function bind(s) {
    const el = B.el, upd = (k, v, rerender) => { s[k] = v; if (B.errs[k]) delete B.errs[k]; B.save(); if (rerender) B.render(); else refreshSummary(); };
    const refreshSummary = () => { const sm = $(".summary", el); if (sm && s.step > 1 && s.step < 7) sm.outerHTML = summary(s, B.quote()); };
    el.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => B.go(+b.dataset.goto));
    const nx = $("[data-next]", el); nx && (nx.onclick = () => B.go(s.step + 1));
    $$("[data-back]", el).forEach(b => b.onclick = () => B.go(s.step - 1));
    $$("[data-tt]", el).forEach(b => b.onclick = () => { const tt = b.dataset.tt; s.tripType = tt; if (tt === "airport") syncAirport(); else { if (isAirport(s.from) && !["p2p", "interemirate"].includes(tt)) s.from = ""; } if (tt === "contract") s.payMethod = "invoice"; B.save(); B.go(2); });
    $$("[data-dir]", el).forEach(b => b.onclick = () => { s.direction = b.dataset.dir; syncAirport(); upd("direction", s.direction, true); });
    $$("[data-ap]", el).forEach(b => b.onclick = () => { s.airport = b.dataset.ap; syncAirport(); upd("airport", s.airport, true); });
    $$("[data-city]", el).forEach(b => b.onclick = () => upd("cityPreset", b.dataset.city, true));
    $$("[data-ck]", el).forEach(b => b.onclick = () => upd("contractKind", b.dataset.ck, true));
    $$("[data-place]", el).forEach(inp => RW.ac(inp, l => { const k = inp.dataset.place; s[k] = l ? l.id : ""; delete B.errs[k]; delete B.errs.place; B.save(); refreshSummary(); }));
    $$("[data-stop]", el).forEach(inp => RW.ac(inp, l => { s.stops[+inp.dataset.stop] = l ? l.id : ""; B.save(); }));
    const as = $("[data-addstop]", el); as && (as.onclick = () => { s.stops.push(""); B.save(); B.render(); const n = $("#pl-stop" + (s.stops.length - 1)); n && n.focus(); });
    $$("[data-rmstop]", el).forEach(b => b.onclick = () => { s.stops.splice(+b.dataset.rmstop, 1); B.save(); B.render(); });
    $$(".fields input[name], .fields select[name]", el).forEach(inp => {
      if (inp.closest("#det")) return;
      const ev = inp.type === "checkbox" ? "change" : "input";
      inp.addEventListener(ev, () => { const k = inp.name; let v = inp.type === "checkbox" ? inp.checked : inp.type === "number" ? Math.max(+inp.min || 0, Math.min(+inp.max || 999, Math.round(+inp.value || 0))) : inp.value; if (k === "flight") v = v.toUpperCase(); if (["pax", "big", "small"].includes(k)) { s.vehicleMode = "auto"; s.vehicles = []; delete B.errs.veh; } upd(k, v, inp.type === "checkbox"); });
      if (inp.type === "number" && s.step === 3) inp.addEventListener("change", () => setTimeout(() => B.render(), 0));
    });
    $$("[data-inc],[data-dec]", el).forEach(b => b.onclick = () => { const k = b.dataset.inc || b.dataset.dec, inp = el.querySelector(`input[name="${k}"]`); const v = Math.max(+inp.min, Math.min(+inp.max, (+inp.value || 0) + (b.dataset.inc ? 1 : -1))); s[k] = v; if (k === "pax" || k === "big" || k === "small") { s.vehicleMode = "auto"; s.vehicles = []; } delete B.errs[k]; delete B.errs.veh; B.save(); B.render(); const nb = el.querySelector(`[data-${b.dataset.inc ? "inc" : "dec"}="${k}"]`); nb && nb.focus(); });
    $$("[data-alloc]", el).forEach(b => b.onclick = () => { s.vehicles = b.dataset.alloc.split("+"); s.vehicleMode = "manual"; delete B.errs.veh; B.save(); B.render(); });
    $$("[data-x]", el).forEach(inp => inp.addEventListener("input", () => { s.extras[inp.dataset.x] = Math.max(0, Math.min(+inp.max, +inp.value || 0)); B.save(); refreshSummary(); }));
    $$("[data-xinc],[data-xdec]", el).forEach(b => b.onclick = () => { const id = b.dataset.xinc || b.dataset.xdec, e = RW.cfg.extras.find(x => x.id === id); s.extras[id] = Math.max(0, Math.min(e.max, (+s.extras[id] || 0) + (b.dataset.xinc ? 1 : -1))); B.save(); B.render(); const nb = el.querySelector(`[data-${b.dataset.xinc ? "xinc" : "xdec"}="${id}"]`); nb && nb.focus(); });
    $$("[data-xc]", el).forEach(c => c.onchange = () => { s.extras[c.dataset.xc] = c.checked ? 1 : 0; B.save(); refreshSummary(); });
    const det = $("#det", el);
    if (det) {
      ["name", "phone", "email", "company"].forEach(k => det[k].addEventListener("input", () => { s.customer[k] = det[k].value; delete B.errs[k]; B.save(); if (k === "company") { const inv = $('[data-pm="invoice"]', el); if (inv) { const dis = !det.company.value.trim(); inv.toggleAttribute("aria-disabled", dis); inv.querySelector("small").textContent = dis ? t("pay.invoiceLocked") : t("payd.invoice"); if (dis && s.payMethod === "invoice") { s.payMethod = "bank"; B.render(); } } } }));
      det.agree.onchange = () => { s.agree = det.agree.checked; delete B.errs.agree; B.save(); };
      $$("[data-pm]", el).forEach(b => b.onclick = () => { if (b.getAttribute("aria-disabled") === "true") { RW.toast(t("pay.invoiceLocked")); det.company.focus(); return; } s.payMethod = b.dataset.pm; B.save(); B.render(); const nb = el.querySelector(`[data-pm="${s.payMethod}"]`); nb && nb.focus(); });
      det.addEventListener("submit", e => { e.preventDefault(); B.submit(); });
    }
    const nb = $("[data-newbk]", el); nb && (nb.onclick = () => { B.s = blank(); B.save(); B.render(); });
    if (s.step === 5) { clearInterval(B.holdTimer); B.holdTimer = setInterval(() => { const h = $("#holdt"); if (!h) return clearInterval(B.holdTimer); const left = s.holdUntil - Date.now(); h.textContent = fmtLeft(left); const bar = $("#hold .bar i"); bar && (bar.style.width = Math.max(0, left / (RW.pricing.bookingCfg().holdMinutes * 6e4) * 100).toFixed(1) + "%"); if (left <= 0) { clearInterval(B.holdTimer); const hd = $("#hold"); hd.insertAdjacentHTML("beforeend", `<button class="btn sm" data-refresh>${esc(t("q.refresh"))}</button>`); $("[data-refresh]").onclick = () => { s.holdUntil = Date.now() + RW.pricing.bookingCfg().holdMinutes * 6e4; B.save(); B.render(); }; } }, 1000); }
  }
})(window.RW);

/* pages/customer.js · My trips (look up, change with re-quote, cancel with fee, VAT invoice) and the live trip view */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const digits = p => String(p || "").replace(/\D/g, "").slice(-7);
  const find = (ref, phone) => { const b = RW.store.get("bookings", String(ref || "").trim().toUpperCase()); return b && digits(b.customer.phone) === digits(phone) ? b : null; };
  const FLOW = ["requested", "confirmed", "assigned", "enroute", "completed"];
  const timeline = b => b.status === "cancelled" ? `<p class="badbox">${esc(t("st.cancelled"))}${b.cancel ? " · " + esc(t("trips.feeCharged", { f: RW.money(b.cancel.fee, { dec: true }) })) : ""}</p>`
    : `<ol class="timeline" aria-label="${esc(t("trips.status"))}">${FLOW.map((s, i) => { const ci = FLOW.indexOf(b.status); return `<li class="${i <= ci ? "done" : ""} ${i === ci ? "now" : ""}" ${i === ci ? 'aria-current="step"' : ""}>${esc(t("st." + s))}</li>`; }).join("")}</ol>`;

  /* ======================= My trips ======================= */
  RW.trips = {
    pending: null, el: null, cur: null,
    mount(el) {
      this.el = el; const pre = this.pending ? RW.store.get("bookings", this.pending) : null; this.pending = null;
      if (pre) return this.show(pre);
      el.innerHTML = `<section class="page-hero"><div class="wrap"><h1>${esc(t("trips.h"))}</h1><p class="muted">${esc(t("trips.p"))}</p></div></section>
        <section class="band" style="padding-top:28px"><div class="wrap" style="max-width:640px"><form class="card" id="lookup" novalidate>
          <div class="fields" style="margin:0"><label>${esc(t("f.ref"))}<input name="ref" placeholder="RW-7K2QXM" autocapitalize="characters" required></label><label>${esc(t("f.phone"))}<input name="phone" type="tel" required></label></div>
          <p class="ferr" id="lkerr" aria-live="polite"></p><button class="btn wide" style="margin-top:10px">${esc(t("trips.find"))}</button>
          <p class="tiny dim" style="margin:12px 0 0">${esc(t("trips.magic"))}</p></form></div></section>`;
      $("#lookup").addEventListener("submit", e => { e.preventDefault(); const f = e.target, b = find(f.ref.value, f.phone.value); if (!b) { $("#lkerr").textContent = t("trips.notFound"); f.ref.setAttribute("aria-invalid", "true"); f.ref.focus(); return; } this.show(b); });
    },
    show(b) {
      this.cur = b; const el = this.el, a = (b.assignments || [])[0], d = a && RW.store.get("drivers", a.driverId), u = a && RW.store.get("units", a.unitId);
      const canChange = ["requested", "confirmed", "assigned"].includes(b.status) && b.trip.startMs > Date.now();
      const bal = Math.max(0, b.quote.total - (b.payment.paid || 0));
      el.innerHTML = `<section class="band" style="padding-top:28px"><div class="wrap">
        <div class="row between"><h1 style="font-size:clamp(28px,4vw,40px)">${esc(t("trips.your"))} <span class="mono" style="color:var(--amber)">${esc(b.id)}</span></h1><button class="btn ghost sm" data-other>${esc(t("trips.other"))}</button></div>
        ${timeline(b)}
        ${RW.passHtml(b)}
        <div class="grid2" style="margin-top:20px">
          <div class="card"><h3>${esc(t("trips.driver"))}</h3>${d ? `<p><b>${esc(d.name)}</b><br><a href="tel:${esc(d.phone.replace(/\s/g, ""))}">${esc(d.phone)}</a><br><span class="mono">${esc(u ? u.plate : "")}</span></p>` : `<p class="muted">${esc(t("trips.driverSoon"))}</p>`}</div>
          <div class="card"><h3>${esc(t("trips.payment"))}</h3><p class="small">${esc(t("pay." + b.payment.method))}<br>${esc(t("trips.paid"))}: <b class="mono">${RW.money(b.payment.paid || 0, { dec: true })}</b><br>${esc(t("trips.balance"))}: <b class="mono">${RW.money(bal, { dec: true })}</b></p></div>
        </div>
        <div class="conf-actions">
          ${canChange ? `<button class="btn" data-change>${esc(t("trips.change"))}</button><button class="btn danger" data-cancel>${esc(t("trips.cancel"))}</button>` : ""}
          <button class="btn ghost" data-invoice>${esc(t("trips.invoice"))}</button>
          ${["assigned", "enroute", "completed"].includes(b.status) ? `<a class="btn ghost" href="#track" data-trk="${esc(b.id)}">${esc(t("conf.track"))}</a>` : ""}
          <a class="btn wa" href="${RW.waLink(RW.company().whatsapp, t("trips.waAbout", { id: b.id }))}" rel="noopener">${esc(t("trips.ask"))}</a>
        </div>
        ${b.history && b.history.length ? `<details style="margin-top:20px"><summary class="linkbtn">${esc(t("trips.history"))}</summary><ul class="small muted">${b.history.map(h => `<li>${esc(RW.time.fmtShort(h.at))} · ${esc(t("st." + h.status))}${h.note ? " · " + esc(h.note) : ""}</li>`).join("")}</ul></details>` : ""}
      </div></section>`;
      $("[data-other]", el).onclick = () => this.mount(el);
      const ch = $("[data-change]", el); ch && (ch.onclick = () => this.change(b));
      const cn = $("[data-cancel]", el); cn && (cn.onclick = () => this.cancel(b));
      $("[data-invoice]", el).onclick = () => RW.invoiceModal(b);
    },
    change(b) {
      const m = RW.modal.open(`<h2>${esc(t("trips.change"))}</h2><p class="muted small">${esc(t("trips.changeP"))}</p>
        <form id="chg" novalidate><div class="fields"><label>${esc(t("f.date"))}<input type="date" name="date" min="${RW.time.today()}" value="${esc(b.trip.date)}"></label><label>${esc(t("f.time"))}<input type="time" name="time" value="${esc(b.trip.time)}" step="300"></label>
          <label>${esc(t("f.pax"))}<input type="number" name="pax" min="1" max="500" value="${b.pax}"></label><label>${esc(t("f.big"))}<input type="number" name="big" min="0" max="200" value="${b.big}"></label></div>
          <div id="rq" style="margin-top:16px"></div><p class="ferr" id="chgerr" aria-live="polite"></p>
          <div class="row end"><button type="button" class="btn ghost" data-close2>${esc(t("cancel"))}</button><button class="btn" id="chgok">${esc(t("trips.apply"))}</button></div></form>`, { label: t("trips.change") });
      const f = $("#chg", m);
      const calc = () => {
        const pax = Math.max(1, +f.pax.value || 1), big = Math.max(0, +f.big.value || 0);
        const fits = RW.pricing.fitsAllocation(b.quote.vehicles, pax, big, b.small);
        const veh = fits.seatsOk && fits.bagsOk ? b.quote.vehicles : RW.pricing.recommend(pax, big, b.small).best;
        const q = RW.pricing.quote({ tripType: b.trip.type, direction: b.trip.direction, from: b.trip.from, to: b.trip.to, stops: b.trip.stops, date: f.date.value, time: f.time.value, returnTrip: b.trip.returnTrip, hours: b.trip.hours, days: b.trip.days, cityPreset: b.trip.cityPreset, months: b.trip.months, tripsPerDay: b.trip.tripsPerDay, pax, big, small: b.small, vehicles: veh, extras: b.extras });
        const diff = q.total - b.quote.total;
        $("#rq", m).innerHTML = `<ul class="qlines"><li class="sub"><span>${esc(t("trips.oldTotal"))}</span><span>${RW.money(b.quote.total, { dec: true })}</span></li><li class="sub"><span>${esc(t("trips.newTotal"))}${veh.join() !== b.quote.vehicles.join() ? " · " + esc(veh.map(id => RW.vName(RW.fleetById(id))).join(" + ")) : ""}</span><span>${RW.money(q.total, { dec: true })}</span></li><li class="total"><span>${esc(t("trips.diff"))}</span><span>${diff >= 0 ? "+" : "−"}${RW.money(Math.abs(diff), { dec: true })}</span></li></ul>`;
        return { q, pax, big, veh };
      };
      f.addEventListener("input", calc); calc();
      $("[data-close2]", m).onclick = () => RW.modal.close();
      f.addEventListener("submit", async e => {
        e.preventDefault(); const ms = RW.time.toMs(f.date.value, f.time.value), BC = RW.pricing.bookingCfg();
        if (!(ms > Date.now() + BC.minNoticeHours * 3.6e6)) { $("#chgerr", m).textContent = t("e.notice", { h: BC.minNoticeHours }); return; }
        const { q, pax, big } = calc(), old = `${b.trip.date} ${b.trip.time}, ${b.pax} pax`;
        b.trip.date = f.date.value; b.trip.time = f.time.value; b.trip.startMs = ms; b.pax = pax; b.big = big; b.quote = q;
        let note = `Changed by customer (was ${old})`;
        if (b.assignments.length && RW.bookings.conflicts(b, b.assignments).length) { b.assignments = []; b.status = "confirmed"; note += " · re-assignment needed"; }
        b.history.push({ at: Date.now(), status: b.status, note }); await RW.store.put("bookings", b); await RW.audit("booking.change", b.id);
        await RW.adapters.messaging.send(RW.company().whatsapp, "runway_new_booking", b, { text: `CHANGE ${b.id}: ${note}\n` + RW.bookingText(b) });
        RW.modal.close(); RW.toast(t("trips.changed"), "ok"); this.show(b);
      });
    },
    async cancel(b) {
      const c = RW.pricing.cancelFee(b);
      const ok = await RW.modal.confirm(t("trips.cancelQ"), `${esc(t("trips.cancelFee", { h: c.hoursBefore, p: c.pct, f: RW.money(c.fee, { dec: true }) }))}<br>${esc(c.refund ? t("trips.refund", { r: RW.money(c.refund, { dec: true }) }) : c.due ? t("trips.due", { d: RW.money(c.due, { dec: true }) }) : "")}${c.sample ? `<br><span class="tiny dim">${esc(t("trips.policySample"))}</span>` : ""}`, t("trips.cancelYes"));
      if (!ok) return;
      if (c.refund) await RW.adapters.payments.refund({ ref: b.id, amount: c.refund });
      b.cancel = { at: Date.now(), pct: c.pct, fee: c.fee, refund: c.refund };
      await RW.bookings.setStatus(b, "cancelled", `Cancelled by customer · fee ${RW.money(c.fee)}`);
      await RW.adapters.messaging.send(RW.company().whatsapp, "runway_new_booking", b, { text: `CANCELLED ${b.id} by customer. Fee ${RW.money(c.fee)} (${c.pct}%). Refund ${RW.money(c.refund)}.` });
      RW.toast(t("trips.cancelled"), "ok"); this.show(b);
    }
  };

  /* VAT invoice (layout follows UAE tax invoice fields; TRN from Settings) */
  RW.invoiceModal = (b, acct) => {
    const co = RW.company(), q = b.quote, paid = b.payment ? b.payment.paid || 0 : 0;
    const fee = b.cancel ? b.cancel.fee : null;
    const m = RW.modal.open(`<div class="invoice print-area"><div class="inv-head"><div><b style="font-size:18px">${esc(t("inv.title"))}</b><br>${esc(co.legalName)}<br>${esc(co.addressFull)}<br>TRN: ${esc(co.trn || t("inv.trnPending"))}</div>
      <div style="text-align:end"><b class="mono">INV-${esc(b.id.slice(3))}</b><br>${esc(t("inv.date"))}: ${esc(RW.time.parts(b.createdAt).date)}<br>${esc(t("inv.booking"))}: ${esc(b.id)}</div></div>
      <p><b>${esc(t("inv.billTo"))}</b><br>${esc(b.customer.company || b.customer.name)}<br>${esc(b.customer.email)} · ${esc(b.customer.phone)}</p>
      <table><thead><tr><th>${esc(t("inv.desc"))}</th><th style="text-align:end">${esc(t("inv.amount"))}</th></tr></thead><tbody>
      ${fee != null ? `<tr><td>${esc(t("inv.cancelFee", { p: b.cancel.pct }))}</td><td style="text-align:end">${RW.money(fee, { dec: true })}</td></tr>` : q.lines.map(l => `<tr><td>${esc(l.label)}</td><td style="text-align:end">${RW.money(l.amount, { dec: true })}</td></tr>`).join("") + `<tr><td>${esc(t("q.subtotal"))}</td><td style="text-align:end">${RW.money(q.taxable, { dec: true })}</td></tr><tr><td>${esc(t("q.vat", { p: q.vatPct }))}</td><td style="text-align:end">${RW.money(q.vat, { dec: true })}</td></tr>${q.estimatesLines.map(l => `<tr><td>${esc(l.label)} (${esc(t("q.est"))})</td><td style="text-align:end">${RW.money(l.amount, { dec: true })}</td></tr>`).join("")}`}
      <tr><td><b>${esc(t("q.total"))}</b></td><td style="text-align:end"><b>${RW.money(fee != null ? fee : q.total, { dec: true })}</b></td></tr>
      <tr><td>${esc(t("trips.paid"))}</td><td style="text-align:end">${RW.money(paid, { dec: true })}</td></tr></tbody></table>
      ${q.sample ? `<p style="margin-top:12px;font-size:12px">${esc(t("inv.sample"))}</p>` : ""}</div>
      <div class="row end noprint" style="margin-top:14px"><button class="btn ghost" data-copyinv>${esc(t("copy"))}</button><button class="btn" data-print>${esc(t("conf.print"))}</button></div>`, { cls: "wide", label: t("inv.title") });
    $("[data-copyinv]", m).onclick = () => RW.copy($(".invoice", m).innerText);
  };

  /* ======================= Live trip view ======================= */
  RW.track = {
    id: null, raf: null,
    setId(id) { this.id = id; try { sessionStorage.setItem("rw1.track", id); } catch (e) {} },
    mount(el) {
      this.el = el; if (!this.id) { try { this.id = sessionStorage.getItem("rw1.track"); } catch (e) {} }
      const b = this.id && RW.store.get("bookings", this.id);
      if (!b) {
        el.innerHTML = `<section class="page-hero"><div class="wrap"><h1>${esc(t("trk.h"))}</h1><p class="muted">${esc(t("trk.p"))}</p></div></section><section class="band" style="padding-top:28px"><div class="wrap" style="max-width:640px"><form class="card" id="tlk" novalidate><div class="fields" style="margin:0"><label>${esc(t("f.ref"))}<input name="ref" autocapitalize="characters"></label><label>${esc(t("f.phone"))}<input name="phone" type="tel"></label></div><p class="ferr" id="tlkerr" aria-live="polite"></p><button class="btn wide" style="margin-top:10px">${esc(t("trk.find"))}</button></form></div></section>`;
        $("#tlk").addEventListener("submit", e => { e.preventDefault(); const bb = find(e.target.ref.value, e.target.phone.value); if (!bb) { $("#tlkerr").textContent = t("trips.notFound"); return; } this.setId(bb.id); this.mount(el); });
        return;
      }
      const a = (b.assignments || [])[0], d = a && RW.store.get("drivers", a.driverId), u = a && RW.store.get("units", a.unitId);
      const f = RW.lm(b.trip.from), to = RW.lm(b.trip.to) || f;
      const live = ["assigned", "enroute"].includes(b.status);
      el.innerHTML = `<section class="band" style="padding-top:24px"><div class="wrap">
        <div class="row between"><h1 style="font-size:clamp(26px,4vw,40px);margin:0">${esc(t("trk.trip"))} <span class="mono" style="color:var(--amber)">${esc(b.id)}</span></h1><span class="${live ? "live" : "chip"}">${esc(live ? t("trk.live") : t("st." + b.status))}</span></div>
        <div class="track-grid" style="margin-top:18px">
          <div class="mapbox" id="tmap"></div>
          <div class="card" style="display:grid;gap:14px;align-content:start">
            <div><span class="dim small">${esc(t("trk.eta"))}</span><div class="eta" id="eta">—</div><span class="small muted" id="etap"></span></div>
            <div class="small"><b>${esc(RW.lmName(f))}</b> → <b>${esc(RW.lmName(to))}</b><br><span class="muted">${esc(RW.time.fmtShort(b.trip.startMs))} · ${b.pax} ${esc(t("pax"))}</span></div>
            ${d ? `<div><span class="dim small">${esc(t("trips.driver"))}</span><p style="margin:4px 0"><b>${esc(d.name)}</b> · <span class="mono">${esc(u ? u.plate : "")}</span></p><div class="row"><a class="btn sm" href="tel:${esc(d.phone.replace(/\s/g, ""))}">${RW.icon("phone")} ${esc(d.phone)}</a><a class="btn wa sm" href="${RW.waLink(d.phone, t("trk.waDriver", { id: b.id }))}" rel="noopener">WhatsApp</a></div></div>` : `<p class="warnbox">${esc(t("trk.noDriver"))}</p>`}
            <p class="tiny dim" style="margin:0">${esc(RW.adapters.tracking.mode === "simulated" ? t("trk.sim") : t("trk.real"))}</p>
            ${live ? `<button class="btn ghost sm" id="replay">${esc(t("trk.replay"))}</button>` : ""}
          </div></div></div></section>`;
      const route = RW.adapters.maps.route(b.trip.from, b.trip.to || b.trip.from, b.trip.stops);
      const markers = [f && { lat: f.lat, lng: f.lng, label: f.code }, b.trip.to && to && { lat: to.lat, lng: to.lng, label: to.code }].filter(Boolean);
      const draw = p => { const map = $("#tmap"); if (!map) return false; const pos = live || b.status === "completed" ? RW.adapters.tracking.position(b, p) : null;
        map.innerHTML = RW.mapSvg({ points: route.points, markers, progressIdx: pos ? pos.idx : null, label: t("trk.mapLabel") });
        const left = Math.max(0, Math.round(route.mins * (1 - p))); $("#eta").textContent = live ? (left ? left + " min" : t("trk.arrived")) : b.status === "completed" ? t("trk.arrived") : "—";
        $("#etap").textContent = live ? t("trk.left", { km: Math.round(route.km * (1 - p)) }) : ""; return true; };
      cancelAnimationFrame(this.raf); const DUR = 75000; let st = performance.now(), last = 0;
      const loop = now => { const p = Math.min(1, (now - st) / DUR); if (now - last > 220 || p >= 1) { last = now; if (!draw(p)) return; } if (p < 1) this.raf = requestAnimationFrame(loop); };
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (live && !reduced) this.raf = requestAnimationFrame(loop);
      else draw(b.status === "completed" ? 1 : live ? 0.35 : 0);
      const rp = $("#replay"); rp && (rp.onclick = () => { st = performance.now(); last = 0; if (reduced) draw(0.6); else { cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(loop); } });
    }
  };
})(window.RW);

/* pages/corporate.js · corporate portal for staff, labour and school contracts */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const TABS = ["request", "manifest", "invoices", "replacement", "log"];
  const C = RW.corporate = {
    tab: "request", acct: null,
    mount(el) {
      this.el = el; const accts = RW.store.list("corporate");
      if (!this.acct) this.acct = accts[0] && accts[0].id;
      const a = RW.store.get("corporate", this.acct);
      el.innerHTML = `<section class="page-hero"><div class="wrap"><h1>${esc(t("corp.h"))}</h1><p class="muted" style="max-width:680px">${esc(t("corp.p"))}</p>
        <div class="row" style="margin-top:14px"><label style="min-width:260px">${esc(t("corp.login"))}<select id="acct">${accts.map(x => `<option value="${x.id}" ${x.id === this.acct ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label><span class="tiny dim" style="align-self:end;padding-bottom:12px">${esc(t("corp.loginNote"))}</span></div></div></section>
        <section class="band" style="padding-top:24px"><div class="wrap">
          <div class="seg" role="tablist" aria-label="${esc(t("corp.h"))}">${TABS.map(k => `<button role="tab" data-ctab="${k}" aria-selected="${this.tab === k}" aria-pressed="${this.tab === k}">${esc(t("corp.t." + k))}</button>`).join("")}</div>
          <div id="ctab" class="card" style="margin-top:16px" role="tabpanel"></div></div></section>`;
      $("#acct").onchange = e => { this.acct = e.target.value; this.mount(el); };
      $$("[data-ctab]", el).forEach(b => b.onclick = () => { this.tab = b.dataset.ctab; this.mount(el); });
      this[this.tab](a, $("#ctab"));
    },

    request(a, el) {
      const c = a && a.contract;
      el.innerHTML = `<h2>${esc(t("corp.t.request"))}</h2><p class="muted small">${esc(t("corp.reqP"))}</p>
        <form id="cr" novalidate><div class="fields">
          <label>${esc(t("f.company"))}<input name="company" value="${esc(a ? a.name : "")}" required></label>
          <label>${esc(t("f.name"))}<input name="contact" value="${esc(a ? a.contact : "")}" required></label>
          <label>${esc(t("f.phone"))}<input name="phone" type="tel" value="${esc(a ? a.phone : "")}"></label>
          <label>${esc(t("f.email"))}<input name="email" type="email" value="${esc(a ? a.email : "")}"></label>
          <label>${esc(t("f.contract"))}<select name="kind">${["staff", "labour", "school"].map(k => `<option value="${k}" ${c && c.kind === k ? "selected" : ""}>${esc(t("ck." + k))}</option>`).join("")}</select></label>
          <label>${esc(t("corp.headcount"))}<input name="headcount" type="number" min="1" value="${c ? c.headcount : 40}"></label>
          <label class="ac">${esc(t("corp.routeFrom"))}<input id="cr-from" data-id="${esc(c ? c.route.from : "")}" value="${esc(c ? RW.lmName(RW.lm(c.route.from)) : "")}"></label>
          <label class="ac">${esc(t("corp.routeTo"))}<input id="cr-to" data-id="${esc(c ? c.route.to : "")}" value="${esc(c ? RW.lmName(RW.lm(c.route.to)) : "")}"></label>
          <label>${esc(t("corp.shifts"))}<input name="shifts" value="${esc(c ? c.shifts : "07:00 / 19:00")}" placeholder="07:00 / 19:00"></label>
          <label>${esc(t("f.months"))}<input name="months" type="number" min="1" max="36" value="12"></label>
          <label>${esc(t("f.startDate"))}<input name="start" type="date" min="${RW.time.today()}" value="${RW.time.addDays(RW.time.today(), 14)}"></label>
          <fieldset class="full" style="border:0;padding:0;margin:0"><legend class="small muted">${esc(t("corp.days"))}</legend><div class="row">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => `<label class="chip" style="flex-direction:row;cursor:pointer"><input type="checkbox" name="d" value="${d}" ${i < 6 ? "checked" : ""}> ${esc(t("day." + d))}</label>`).join("")}</div></fieldset>
        </div><div id="crq" style="margin-top:16px"></div><p class="ferr" id="crerr" aria-live="polite"></p>
        <button class="btn">${esc(t("corp.send"))}</button></form>`;
      const f = $("#cr", el); RW.ac($("#cr-from", el), () => calc()); RW.ac($("#cr-to", el), () => calc());
      const calc = () => {
        const hc = Math.max(1, +f.headcount.value || 1), rec = RW.pricing.recommend(hc, 0, 0);
        const shifts = (f.shifts.value.match(/\d{1,2}:\d{2}/g) || []).length || 2;
        const q = RW.pricing.quote({ tripType: "contract", pax: hc, big: 0, small: 0, vehicles: rec.best, months: +f.months.value || 1, tripsPerDay: shifts, from: $("#cr-from", el).dataset.id, to: $("#cr-to", el).dataset.id });
        $("#crq", el).innerHTML = `<div class="okbox"><b>${esc(t("corp.est"))}: ${RW.money(q.total)} / ${esc(t("month"))}</b><br>${esc(rec.best.map(id => RW.vName(RW.fleetById(id))).join(" + "))} · ${shifts} ${esc(t("corp.tripsDay"))}${q.sample ? " · " + esc(t("q.sampleShort")) : ""}</div>`;
        return { q, hc, rec, shifts };
      };
      f.addEventListener("input", calc); calc();
      f.addEventListener("submit", async e => {
        e.preventDefault(); const err = $("#crerr", el);
        if (f.company.value.trim().length < 2 || f.contact.value.trim().length < 2) return err.textContent = t("e.name");
        if (!RW.valid.phone(f.phone.value) && !/^\+?\d[\d\s]{6,}$/.test(f.phone.value)) return err.textContent = t("e.phone");
        if (!RW.valid.email(f.email.value)) return err.textContent = t("e.email");
        if (!$("#cr-from", el).dataset.id || !$("#cr-to", el).dataset.id) return err.textContent = t("e.place");
        err.textContent = ""; const { q, hc, rec, shifts } = calc();
        const id = "DEAL-" + Math.random().toString(36).slice(2, 7).toUpperCase();
        const days = $$('input[name="d"]:checked', f).map(x => x.value);
        await RW.store.put("requests", { id, at: Date.now(), type: "contract", status: "open", accountId: a && a.id, company: f.company.value.trim(), kind: f.kind.value, headcount: hc, route: { from: $("#cr-from", el).dataset.id, to: $("#cr-to", el).dataset.id }, shifts: f.shifts.value, days, months: +f.months.value, start: f.start.value, vehicles: rec.best, monthly: q.total });
        await RW.store.put("enquiries", { id, at: Date.now(), source: "corporate", kind: "deal", name: f.contact.value.trim() + " · " + f.company.value.trim(), phone: f.phone.value, email: f.email.value, summary: `${t("ck." + f.kind.value)} contract · ${hc} people · ${shifts} trips/day · ${days.join(" ")} · ${f.months.value} months`, total: q.total, status: "open" });
        await RW.adapters.email.send(f.email.value, "Contract request " + id, "We received your request. Runway's team will reply with a confirmed proposal.");
        el.innerHTML = `<div class="okbox"><h2 style="color:inherit">${esc(t("corp.sent"))}</h2><p style="margin:0">${esc(t("corp.sentP", { id }))}</p></div>`;
      });
    },

    manifest(a, el) {
      const saved = RW.store.list("manifests").filter(m => m.accountId === (a && a.id)).sort((x, y) => y.at - x.at)[0];
      el.innerHTML = `<h2>${esc(t("corp.t.manifest"))}</h2><p class="muted small">${esc(t("corp.manP"))}</p>
        <div class="row"><label class="btn ghost" style="display:inline-flex;cursor:pointer">${esc(t("corp.upload"))}<input type="file" id="mf" accept=".csv,.xlsx,.xls,text/csv" class="sr"></label><button class="btn ghost" id="mtpl">${esc(t("corp.template"))}</button></div>
        <div id="mprev" style="margin-top:16px">${saved ? `<p class="okbox">${esc(t("corp.saved", { n: saved.rows.length, d: RW.time.fmtShort(saved.at) }))}</p>` : ""}</div>`;
      const TPL = "name,phone,pickup_point,shift\nSample Person One,050 123 4567,International City,07:00\nSample Person Two,+971 52 765 4321,Dubai Silicon Oasis,19:00\n";
      $("#mtpl", el).onclick = () => { RW.download("staff-manifest-template.csv", TPL, "text/csv"); RW.copy(TPL, t("corp.tplCopied")); };
      $("#mf", el).onchange = async e => {
        const file = e.target.files[0]; if (!file) return; const box = $("#mprev", el); box.innerHTML = `<p class="muted"><span class="spin"></span> ${esc(t("corp.reading"))}</p>`;
        try {
          let rows;
          if (/\.xlsx?$/i.test(file.name)) { await loadXLSX(); const wb = XLSX.read(await file.arrayBuffer(), { type: "array" }); rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false }); }
          else rows = parseCSV(await file.text());
          this.preview(a, box, rows);
        } catch (err) { box.innerHTML = `<p class="badbox">${esc(t("corp.readFail"))} (${esc(err.message)})</p>`; }
      };
    },
    preview(a, box, rows) {
      rows = rows.filter(r => r && r.some(c => String(c || "").trim()));
      if (rows.length < 2) { box.innerHTML = `<p class="badbox">${esc(t("corp.empty"))}</p>`; return; }
      const head = rows[0].map(h => String(h).trim().toLowerCase().replace(/[\s-]+/g, "_"));
      const col = n => head.findIndex(h => h === n || h.startsWith(n.split("_")[0]));
      const ix = { name: col("name"), phone: col("phone"), pickup: col("pickup_point"), shift: col("shift") };
      const missing = Object.entries(ix).filter(([, i]) => i < 0).map(([k]) => k);
      if (missing.length) { box.innerHTML = `<p class="badbox">${esc(t("corp.missingCols", { c: missing.join(", ") }))}</p>`; return; }
      const data = rows.slice(1, 1001).map(r => { const o = { name: String(r[ix.name] || "").trim(), phone: String(r[ix.phone] || "").trim(), pickup: String(r[ix.pickup] || "").trim(), shift: String(r[ix.shift] || "").trim() }; const e = [];
        if (o.name.length < 2) e.push(t("corp.eName")); if (!RW.valid.phone(o.phone)) e.push(t("corp.ePhone")); if (!o.pickup) e.push(t("corp.ePickup")); else if (!RW.adapters.maps.search(o.pickup).length) e.push(t("corp.eUnknown")); if (!/^\d{1,2}:\d{2}$/.test(o.shift)) e.push(t("corp.eShift")); o.errors = e; return o; });
      const bad = data.filter(d => d.errors.length).length;
      box.innerHTML = `<p class="${bad ? "warnbox" : "okbox"}">${esc(t("corp.checked", { n: data.length, b: bad }))}</p>
        <div class="scroll" style="max-height:380px;overflow:auto;margin-top:10px"><table class="stack"><thead><tr><th>#</th><th>${esc(t("f.name"))}</th><th>${esc(t("f.phone"))}</th><th>${esc(t("corp.pickup"))}</th><th>${esc(t("corp.shift"))}</th><th>${esc(t("corp.check"))}</th></tr></thead><tbody>
        ${data.map((d, i) => `<tr><td>${i + 1}</td><td>${esc(d.name)}</td><td class="mono">${esc(d.phone)}</td><td>${esc(d.pickup)}</td><td class="mono">${esc(d.shift)}</td><td>${d.errors.length ? `<span class="chip bad">${esc(d.errors.join("; "))}</span>` : `<span class="chip ok">OK</span>`}</td></tr>`).join("")}</tbody></table></div>
        <div class="row" style="margin-top:12px"><button class="btn" id="msave" ${bad === data.length ? "disabled" : ""}>${esc(t("corp.saveMan", { n: data.length - bad }))}</button></div>`;
      $("#msave", box).onclick = async () => { await RW.store.put("manifests", { id: RW.uid("man"), accountId: a && a.id, at: Date.now(), rows: data.filter(d => !d.errors.length) }); RW.toast(t("corp.manSaved"), "ok"); this.mount(this.el); };
    },

    invoices(a, el) {
      const inv = RW.store.list("invoices").filter(i => i.accountId === (a && a.id)).sort((x, y) => y.month.localeCompare(x.month));
      el.innerHTML = `<h2>${esc(t("corp.t.invoices"))}</h2>${!inv.length ? `<p class="muted">${esc(t("corp.noInv"))}</p>` : `<table class="stack"><thead><tr><th>${esc(t("corp.invNo"))}</th><th>${esc(t("month"))}</th><th>${esc(t("corp.net"))}</th><th>VAT</th><th>${esc(t("q.total"))}</th><th>${esc(t("pass.status"))}</th><th></th></tr></thead><tbody>
        ${inv.map(i => `<tr><td class="mono">${esc(i.id)}</td><td>${esc(i.month)}</td><td class="mono">${RW.money(i.net)}</td><td class="mono">${RW.money(i.vat, { dec: true })}</td><td class="mono">${RW.money(i.total, { dec: true })}</td><td><span class="chip ${i.status === "paid" ? "ok" : "amber"}">${esc(t("inv." + i.status))}</span></td><td><button class="btn ghost sm" data-inv="${esc(i.id)}">${esc(t("view"))}</button></td></tr>`).join("")}</tbody></table>`}<p class="tiny dim" style="margin-top:12px">${esc(t("corp.invNote"))}</p>`;
      $$("[data-inv]", el).forEach(b => b.onclick = () => { const i = inv.find(x => x.id === b.dataset.inv), co = RW.company(), c = a.contract;
        const m = RW.modal.open(`<div class="invoice print-area"><div class="inv-head"><div><b style="font-size:18px">${esc(t("inv.title"))}</b><br>${esc(co.legalName)}<br>${esc(co.addressFull)}<br>TRN: ${esc(co.trn || t("inv.trnPending"))}</div><div style="text-align:end"><b class="mono">${esc(i.id)}</b><br>${esc(t("inv.date"))}: ${esc(RW.time.parts(i.issued).date)}</div></div>
          <p><b>${esc(t("inv.billTo"))}</b><br>${esc(a.name)}<br>TRN: ${esc(a.trn)}</p>
          <table><thead><tr><th>${esc(t("inv.desc"))}</th><th style="text-align:end">${esc(t("inv.amount"))}</th></tr></thead><tbody><tr><td>${esc(t("ck." + c.kind))} · ${c.vehicles} × ${esc(RW.vName(RW.fleetById(c.vehicleId)))} · ${esc(i.month)}</td><td style="text-align:end">${RW.money(i.net, { dec: true })}</td></tr><tr><td>VAT 5%</td><td style="text-align:end">${RW.money(i.vat, { dec: true })}</td></tr><tr><td><b>${esc(t("q.total"))}</b></td><td style="text-align:end"><b>${RW.money(i.total, { dec: true })}</b></td></tr></tbody></table><p style="font-size:12px;margin-top:12px">${esc(t("inv.sample"))}</p></div>
          <div class="row end" style="margin-top:14px"><button class="btn" data-print>${esc(t("conf.print"))}</button></div>`, { cls: "wide" }); });
    },

    replacement(a, el) {
      el.innerHTML = `<h2>${esc(t("corp.t.replacement"))}</h2><p class="muted small">${esc(t("corp.repP"))}</p>
        <form id="rp" novalidate><div class="fields"><label>${esc(t("corp.repVeh"))}<input name="veh" placeholder="${esc(t("corp.repVehPh"))}"></label>
          <label class="ac">${esc(t("corp.repWhere"))}<input id="rp-where"></label>
          <label class="full">${esc(t("corp.repWhy"))}<select name="why">${["breakdown", "accident", "ac", "late", "other"].map(k => `<option value="${k}">${esc(t("rep." + k))}</option>`).join("")}</select></label>
          <label class="full">${esc(t("corp.repNote"))}<textarea name="note" rows="3"></textarea></label></div>
          <p class="ferr" id="rperr" aria-live="polite"></p><button class="btn">${esc(t("corp.repSend"))}</button></form>`;
      RW.ac($("#rp-where", el));
      $("#rp", el).addEventListener("submit", async e => {
        e.preventDefault(); const f = e.target, w = $("#rp-where", el).dataset.id; if (!w) return $("#rperr", el).textContent = t("e.place");
        const id = "REP-" + Math.random().toString(36).slice(2, 7).toUpperCase();
        await RW.store.put("requests", { id, at: Date.now(), type: "replacement", status: "open", accountId: a && a.id, company: a && a.name, vehicle: f.veh.value, where: w, why: f.why.value, note: f.note.value });
        await RW.adapters.messaging.send(RW.company().whatsapp, "runway_new_booking", null, { text: `REPLACEMENT REQUEST ${id}\n${a ? a.name : ""}\nVehicle: ${f.veh.value}\nAt: ${RW.lm(w).name}\nReason: ${f.why.value}\n${f.note.value}` });
        el.innerHTML = `<div class="okbox"><h2 style="color:inherit">${esc(t("corp.repSent"))}</h2><p style="margin:0">${esc(t("corp.repSentP", { id }))}</p></div>`;
      });
    },

    log(a, el) {
      const c = a && a.contract; if (!c) { el.innerHTML = `<p class="muted">${esc(t("corp.noContract"))}</p>`; return; }
      const today = RW.time.today(), month = today.slice(0, 7), rows = [];
      const shifts = c.shifts.match(/\d{1,2}:\d{2}/g) || ["07:00"];
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      for (let d = 1; d <= 31; d++) { const date = `${month}-${String(d).padStart(2, "0")}`; const ms = RW.time.toMs(date, "12:00"); if (RW.time.parts(ms).date !== date) break; if (!c.days.includes(days[RW.time.parts(ms).dow])) continue;
        shifts.forEach((sh, k) => { const st = RW.time.toMs(date, sh); rows.push({ date, sh, dir: k % 2 ? `${RW.lm(c.route.to).code} → ${RW.lm(c.route.from).code}` : `${RW.lm(c.route.from).code} → ${RW.lm(c.route.to).code}`, veh: `${c.vehicles} × ${RW.vName(RW.fleetById(c.vehicleId))}`, pax: c.headcount, status: st < Date.now() ? "completed" : "scheduled" }); }); }
      const csv = "date,time,route,vehicles,headcount,status\n" + rows.map(r => [r.date, r.sh, r.dir, r.veh, r.pax, r.status].join(",")).join("\n");
      el.innerHTML = `<div class="row between"><h2>${esc(t("corp.t.log"))} · ${esc(month)}</h2><button class="btn ghost sm" id="logcsv">${esc(t("exportCsv"))}</button></div>
        <p class="muted small">${esc(t("corp.logP", { n: rows.filter(r => r.status === "completed").length, m: rows.length }))}</p>
        <div class="scroll" style="max-height:420px;overflow:auto"><table class="stack"><thead><tr><th>${esc(t("f.date"))}</th><th>${esc(t("f.time"))}</th><th>${esc(t("corp.route"))}</th><th>${esc(t("f.vehicle"))}</th><th>${esc(t("f.pax"))}</th><th>${esc(t("pass.status"))}</th></tr></thead><tbody>
        ${rows.map(r => `<tr><td>${esc(r.date)}</td><td class="mono">${esc(r.sh)}</td><td class="mono">${esc(r.dir)}</td><td>${esc(r.veh)}</td><td>${r.pax}</td><td><span class="chip ${r.status === "completed" ? "ok" : ""}">${esc(t("st." + r.status))}</span></td></tr>`).join("")}</tbody></table></div>`;
      $("#logcsv", el).onclick = () => { RW.download(`trip-log-${month}.csv`, csv, "text/csv"); RW.copy(csv, t("csvCopied")); };
    }
  };

  function parseCSV(text) {
    const rows = [], s = text.replace(/^﻿/, ""); let row = [], cur = "", q = false;
    for (let i = 0; i < s.length; i++) { const ch = s[i];
      if (q) { if (ch === '"' && s[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"') q = true; else if (ch === "," || ch === ";" || ch === "\t") { row.push(cur); cur = ""; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && s[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; } else cur += ch; }
    if (cur || row.length) { row.push(cur); rows.push(row); } return rows;
  }
  RW.parseCSV = parseCSV;
  function loadXLSX() { if (window.XLSX) return Promise.resolve(); return new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"; s.onload = res; s.onerror = () => rej(new Error("SheetJS could not load; save the sheet as CSV")); document.head.appendChild(s); }); }
})(window.RW);

/* pages/ops.js · Operations dashboard for Runway's team (owner, dispatcher, accounts).
   Local mode uses a clearly labelled preview login. Live mode: Supabase Auth with roles in a profiles table. */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const ROLES = { owner: ["today", "bookings", "fleet", "drivers", "enquiries", "revenue", "outbox", "settings"], dispatcher: ["today", "bookings", "fleet", "drivers", "enquiries", "outbox"], accounts: ["bookings", "enquiries", "revenue", "outbox"] };
  const ICON = { today: "clock", bookings: "book", fleet: "bus", drivers: "badge", enquiries: "chat", revenue: "route", outbox: "mail", settings: "key" };
  const PREVIEW_PW = "runway-preview";
  const st = b => `<span class="st st-${esc(b.status)}">${esc(t("st." + b.status))}</span>`;
  const vnames = b => b.quote.vehicles.map(id => RW.fleetById(id).name).join(" + ");
  const H = 3.6e6;

  const O = RW.ops = {
    tab: null, drawerId: null, mountedAt: 0,
    mount(el) {
      this.el = el; document.documentElement.lang = "en"; document.documentElement.dir = "ltr";
      try { RW.session = JSON.parse(sessionStorage.getItem("rw1.ops") || "null"); } catch (e) {}
      if (!RW.session) return this.login(el);
      const tabs = ROLES[RW.session.role]; if (!tabs.includes(this.tab)) this.tab = tabs[0];
      el.innerHTML = `<div class="ops"><aside class="ops-side" aria-label="Operations sections">
          <a class="brand" href="#home" style="padding:4px 8px 14px">${RW.mark()}<span>RUNWAY ONE<small>Operations</small></span></a>
          ${tabs.map(k => `<button class="tab" data-otab="${k}" ${this.tab === k ? 'aria-current="page"' : ""}>${RW.icon(ICON[k])}${esc(t("ops.tab." + k))}<span class="n" data-badge="${k}" hidden></span></button>`).join("")}
          <div class="who" style="margin-top:auto;padding:12px;font-size:13px;color:var(--dim)">${esc(RW.session.name)} · ${esc(t("ops.role." + RW.session.role))}<br><button class="linkbtn" data-logout>${esc(t("ops.logout"))}</button> · <a href="#home">${esc(t("ops.site"))}</a></div>
          <div class="ops-cc">${RW.builtBy("chip")}</div>
        </aside><div class="ops-main" id="omain" tabindex="-1"></div></div>
        <aside class="drawer" id="drawer" hidden aria-label="Booking detail"></aside>`;
      $$("[data-otab]", el).forEach(b => b.onclick = () => { this.tab = b.dataset.otab; this.mount(el); });
      $("[data-logout]", el).onclick = () => { try { sessionStorage.removeItem("rw1.ops"); } catch (e) {} RW.session = null; this.mount(el); };
      this.renderTab(); this.badges(); this.mountedAt = Date.now();
      if (!this._sub) { this._sub = true; RW.store.on(() => { if (RW.router.current === "ops" && RW.session && !O._dragging) { O.renderTab(true); O.badges(); if (O.drawerId) O.openDrawer(O.drawerId, true); } }); }
    },
    login(el) {
      el.innerHTML = `<div class="login"><form class="card" id="olog" novalidate><a class="brand" href="#home">${RW.mark()}<span>RUNWAY ONE<small>Operations</small></span></a>
        <h1 style="font-size:28px;margin-top:18px">${esc(t("ops.signin"))}</h1>
        <p class="warnbox small">${esc(t("ops.previewLogin", { pw: PREVIEW_PW }))}</p>
        <div class="fields"><label class="full">${esc(t("ops.role"))}<select name="role">${Object.keys(ROLES).map(r => `<option value="${r}">${esc(t("ops.role." + r))}</option>`).join("")}</select></label>
        <label class="full">${esc(t("ops.password"))}<input name="pw" type="password" autocomplete="current-password" value=""></label></div>
        <p class="ferr" id="oerr" aria-live="polite"></p><button class="btn wide" style="margin-top:8px">${esc(t("ops.signinBtn"))}</button></form></div>`;
      $("#olog").addEventListener("submit", e => { e.preventDefault(); if (e.target.pw.value !== PREVIEW_PW) { $("#oerr").textContent = t("ops.badPw"); return; } this.loginAs(e.target.role.value); });
    },
    loginAs(role) { RW.session = { role, name: { owner: "Muhammad Furqan", dispatcher: "Dispatcher (preview)", accounts: "Accounts (preview)" }[role] }; try { sessionStorage.setItem("rw1.ops", JSON.stringify(RW.session)); } catch (e) {} RW.audit("ops.login", role); this.mount(this.el); },
    can(action) { const r = RW.session && RW.session.role; return r === "owner" || (r === "dispatcher" && ["assign", "status", "requote", "maint"].includes(action)) || (r === "accounts" && ["invoice"].includes(action)); },
    badges() {
      const set = (k, n) => { const b = $(`[data-badge="${k}"]`); if (b) { b.textContent = n; b.hidden = !n; } };
      set("today", alerts().length); set("enquiries", RW.store.list("enquiries").filter(e => e.status === "open").length); set("bookings", RW.store.list("bookings").filter(b => b.status === "requested").length);
    },
    renderTab(soft) { const m = $("#omain"); if (!m) return; const y = window.scrollY; m.innerHTML = this[this.tab](); this["bind_" + this.tab] && this["bind_" + this.tab](m); if (soft) window.scrollTo(0, y); },

    /* ---------------- Today ---------------- */
    today() {
      const now = Date.now(), d0 = RW.time.toMs(RW.time.today(), "00:00");
      const list = RW.store.list("bookings").filter(b => b.trip.startMs >= d0 && b.trip.startMs < now + 24 * H || (b.trip.startMs > now && (b.status === "requested" && b.trip.startMs < now + 72 * H || now - b.createdAt < 6 * H)));
      const lanes = ["requested", "confirmed", "assigned", "enroute", "completed"];
      const al = alerts();
      const rev = RW.store.list("bookings").filter(b => b.createdAt >= d0 && b.status !== "cancelled").reduce((s, b) => s + b.quote.taxable, 0);
      return `<div class="row between"><h1>${esc(t("ops.today"))}</h1><span class="live">${esc(RW.time.fmtShort(now))} Dubai</span></div>
        <div class="kpis"><div class="kpi"><span>${esc(t("ops.k.trips"))}</span><b>${list.filter(b => b.status !== "cancelled").length}</b></div><div class="kpi"><span>${esc(t("ops.k.unassigned"))}</span><b>${list.filter(b => ["requested", "confirmed"].includes(b.status) && b.trip.startMs > now).length}</b></div><div class="kpi"><span>${esc(t("ops.k.onway"))}</span><b>${list.filter(b => b.status === "enroute").length}</b></div><div class="kpi"><span>${esc(t("ops.k.booked"))}</span><b class="mono" style="font-size:24px">${RW.money(rev)}</b><small>${esc(t("ops.exVat"))}</small></div></div>
        <h2 style="font-size:20px">${esc(t("ops.alerts"))} (${al.length})</h2>
        <div class="alerts">${al.map(a => `<div class="alert ${a.level}"><span>${esc(a.msg)}</span>${a.id ? `<button class="btn sm ghost" data-open="${esc(a.id)}">${esc(t("open"))}</button>` : ""}</div>`).join("") || `<p class="okbox">${esc(t("ops.noAlerts"))}</p>`}</div>
        <h2 style="font-size:20px">${esc(t("ops.board"))}</h2>
        <div class="lanes">${lanes.map(s => { const items = list.filter(b => b.status === s).sort((a, b) => a.trip.startMs - b.trip.startMs); return `<div class="lane"><h3><span>${esc(t("st." + s))}</span><span class="mono">${items.length}</span></h3>${items.map(b => `<button class="tcard ${now - b.createdAt < 120000 ? "new" : ""}" data-open="${esc(b.id)}"><b>${esc(b.id)}</b> <span class="tiny dim">${esc(RW.time.fmtShort(b.trip.startMs))}</span><small>${esc(t("tt." + b.trip.type))} · ${b.pax} pax · ${esc(vnames(b))}</small><small>${esc(b.customer.name)}</small></button>`).join("")}</div>`; }).join("")}</div>`;
    },
    bind_today(m) { $$("[data-open]", m).forEach(b => b.onclick = () => O.openDrawer(b.dataset.open)); },

    /* ---------------- Bookings ---------------- */
    f: { q: "", status: "", source: "", range: "upcoming" },
    bookings() {
      const f = this.f, now = Date.now(), d0 = RW.time.toMs(RW.time.today(), "00:00");
      let list = RW.store.list("bookings").slice();
      if (f.range === "upcoming") list = list.filter(b => b.trip.startMs >= now - 2 * H); else if (f.range === "today") list = list.filter(b => b.trip.startMs >= d0 && b.trip.startMs < d0 + 24 * H); else if (f.range === "past") list = list.filter(b => b.trip.startMs < now);
      if (f.status) list = list.filter(b => b.status === f.status); if (f.source) list = list.filter(b => b.source === f.source);
      if (f.q) { const q = f.q.toLowerCase(); list = list.filter(b => (b.id + " " + b.customer.name + " " + b.customer.phone + " " + b.customer.company).toLowerCase().includes(q)); }
      list.sort((a, b) => f.range === "past" ? b.trip.startMs - a.trip.startMs : a.trip.startMs - b.trip.startMs);
      return `<div class="row between"><h1>${esc(t("ops.tab.bookings"))}</h1><button class="btn ghost sm" data-csv>${esc(t("exportCsv"))}</button></div>
        <div class="filters"><input type="search" placeholder="${esc(t("ops.search"))}" value="${esc(f.q)}" data-f="q" aria-label="${esc(t("ops.search"))}">
          <select data-f="status" aria-label="Status"><option value="">${esc(t("ops.allStatus"))}</option>${RW.STATUS.map(s => `<option value="${s}" ${f.status === s ? "selected" : ""}>${esc(t("st." + s))}</option>`).join("")}</select>
          <select data-f="source" aria-label="Source"><option value="">${esc(t("ops.allSources"))}</option>${["website", "whatsapp", "phone", "corporate"].map(s => `<option value="${s}" ${f.source === s ? "selected" : ""}>${esc(t("src." + s))}</option>`).join("")}</select>
          <select data-f="range" aria-label="Range">${["upcoming", "today", "past", "all"].map(s => `<option value="${s}" ${f.range === s ? "selected" : ""}>${esc(t("rng." + s))}</option>`).join("")}</select></div>
        <p class="tiny dim">${list.length} ${esc(t("ops.results"))}</p>
        <div class="scroll"><table class="stack"><thead><tr><th>${esc(t("f.ref"))}</th><th>${esc(t("f.when"))}</th><th>${esc(t("f.tripType"))}</th><th>${esc(t("f.pax"))}</th><th>${esc(t("f.vehicle"))}</th><th>${esc(t("ops.customer"))}</th><th>${esc(t("ops.source"))}</th><th>${esc(t("pass.status"))}</th><th style="text-align:end">${esc(t("q.total"))}</th></tr></thead><tbody>
        ${list.map(b => `<tr class="click" data-open="${esc(b.id)}" tabindex="0"><td class="mono">${esc(b.id)}</td><td>${esc(RW.time.fmtShort(b.trip.startMs))}</td><td>${esc(t("tt." + b.trip.type))}</td><td>${b.pax}</td><td class="small">${esc(vnames(b))}</td><td>${esc(b.customer.name)}</td><td><span class="chip">${esc(t("src." + b.source))}</span></td><td>${st(b)}</td><td class="mono" style="text-align:end">${RW.money(b.quote.total)}</td></tr>`).join("")}</tbody></table></div>`;
    },
    bind_bookings(m) {
      $$("[data-f]", m).forEach(i => i.addEventListener(i.tagName === "INPUT" ? "input" : "change", () => { O.f[i.dataset.f] = i.value; const pos = i.selectionStart; O.renderTab(true); const ni = $(`[data-f="${i.dataset.f}"]`); if (ni) { ni.focus(); if (ni.setSelectionRange && pos != null) ni.setSelectionRange(pos, pos); } }));
      $$("[data-open]", m).forEach(r => { r.onclick = () => O.openDrawer(r.dataset.open); r.onkeydown = e => { if (e.key === "Enter") O.openDrawer(r.dataset.open); }; });
      $("[data-csv]", m).onclick = () => { const rows = RW.store.list("bookings").map(b => [b.id, b.trip.date, b.trip.time, b.trip.type, b.pax, vnames(b), JSON.stringify(b.customer.name), b.source, b.status, b.quote.taxable, b.quote.vat, b.quote.total, b.payment.paid || 0].join(",")); const csv = "ref,date,time,type,pax,vehicles,customer,source,status,net,vat,total,paid\n" + rows.join("\n"); RW.download("runway-bookings.csv", csv, "text/csv"); RW.copy(csv, t("csvCopied")); };
    },

    /* ---------------- Drawer: detail, confirm/reject/re-quote, assign with conflict detection ---------------- */
    openDrawer(id, soft) {
      const b = RW.store.get("bookings", id), d = $("#drawer"); if (!b || !d) return; this.drawerId = id;
      const tr = b.trip, f = RW.lm(tr.from), to = RW.lm(tr.to), done = ["completed", "cancelled"].includes(b.status);
      const units = RW.store.list("units"), drivers = RW.store.list("drivers");
      const cur = this._draft && this._draft.id === id ? this._draft.a : (b.assignments.length ? b.assignments.map(x => Object.assign({}, x)) : b.quote.vehicles.map(vid => ({ unitId: (units.find(u => u.vehicleId === vid) || {}).id || "", driverId: "" })));
      this._draft = { id, a: cur };
      const conf = RW.bookings.conflicts(b, cur.filter(x => x.unitId || x.driverId));
      d.innerHTML = `<div class="row between"><h2 class="mono" style="margin:0">${esc(b.id)}</h2><button class="modal-x" style="position:static" data-closedr aria-label="Close">×</button></div>
        <p>${st(b)} <span class="chip">${esc(t("src." + b.source))}</span> ${b.sample ? '<span class="chip">sample</span>' : ""}</p>
        <dl class="dl"><dt>${esc(t("f.tripType"))}</dt><dd>${esc(t("tt." + tr.type))}${tr.direction ? " · " + esc(tr.direction) : ""}${tr.cityPreset && tr.type === "citytour" ? " · " + esc(tr.cityPreset) : ""}</dd>
          <dt>${esc(t("f.when"))}</dt><dd>${esc(tr.date)} ${esc(tr.time)} <span class="dim">(${esc(RW.time.rel(tr.startMs))})</span></dd>
          <dt>${esc(t("f.from"))}</dt><dd>${esc(f ? f.name : "—")}${tr.pickupNote ? " · " + esc(tr.pickupNote) : ""}</dd><dt>${esc(t("f.to"))}</dt><dd>${esc(to ? to.name : "—")}</dd>
          ${tr.flight ? `<dt>${esc(t("f.flight"))}</dt><dd class="mono">${esc(tr.flight)}</dd>` : ""}${tr.returnTrip ? `<dt>${esc(t("f.return"))}</dt><dd>${esc(tr.returnDate)} ${esc(tr.returnTime)}</dd>` : ""}
          <dt>${esc(t("f.pax"))}</dt><dd>${b.pax} · ${b.big} large · ${b.small} small</dd><dt>${esc(t("f.vehicle"))}</dt><dd>${esc(vnames(b))}</dd>
          <dt>${esc(t("ops.customer"))}</dt><dd>${esc(b.customer.name)}<br><a href="tel:${esc(b.customer.phone.replace(/\s/g, ""))}">${esc(b.customer.phone)}</a> · ${esc(b.customer.email)}${b.customer.company ? "<br>" + esc(b.customer.company) : ""}</dd>
          <dt>${esc(t("trips.payment"))}</dt><dd>${esc(t("pay." + b.payment.method))} · ${esc(t("trips.paid"))} ${RW.money(b.payment.paid || 0, { dec: true })}${b.payment.txn ? ` <span class="mono tiny">${esc(b.payment.txn)}</span>` : ""}</dd>
          <dt>${esc(t("q.total"))}</dt><dd class="mono">${RW.money(b.quote.total, { dec: true })} <span class="dim">(${esc(t("ops.exVat"))} ${RW.money(b.quote.taxable)})</span></dd></dl>
        ${!done && this.can("status") ? `<div class="row" style="margin:16px 0">${b.status === "requested" ? `<button class="btn sm" data-act="confirm">${esc(t("ops.confirm"))}</button>` : ""}${["assigned"].includes(b.status) ? `<button class="btn sm" data-act="enroute">${esc(t("ops.markEnroute"))}</button>` : ""}${["enroute", "assigned"].includes(b.status) ? `<button class="btn sm ghost" data-act="complete">${esc(t("ops.markDone"))}</button>` : ""}<button class="btn sm ghost" data-act="requote">${esc(t("ops.requote"))}</button><button class="btn sm danger" data-act="reject">${esc(t("ops.reject"))}</button></div>` : ""}
        ${!done && this.can("assign") ? `<h3 style="margin-top:20px">${esc(t("ops.assign"))}</h3>
          ${cur.map((a, i) => `<div class="assignrow"><label>${esc(t("ops.vehicleN", { n: i + 1 }))} <span class="dim">(${esc(RW.fleetById(b.quote.vehicles[i] || b.quote.vehicles[0]).name)})</span><select data-au="${i}"><option value="">—</option>${units.slice().sort((x, y) => (y.vehicleId === b.quote.vehicles[i]) - (x.vehicleId === b.quote.vehicles[i]) || x.seats - y.seats).map(u => `<option value="${u.id}" ${a.unitId === u.id ? "selected" : ""}>${esc(u.plate)} · ${esc(RW.fleetById(u.vehicleId).name)} · ${u.seats}</option>`).join("")}</select></label>
            <label>${esc(t("trips.driver"))}<select data-ad="${i}"><option value="">—</option>${drivers.map(dr => `<option value="${dr.id}" ${a.driverId === dr.id ? "selected" : ""}>${esc(dr.name)}${dr.licenceExpiry < RW.time.today() ? " · licence expired" : ""}</option>`).join("")}</select></label></div>`).join("")}
          <div id="conf">${conf.length ? `<div class="badbox"><b>${esc(t("ops.conflicts"))}</b><ul style="margin:6px 0 0;padding-inline-start:18px">${conf.map(c => `<li>${esc(c.msg)}</li>`).join("")}</ul></div><label class="row" style="flex-direction:row;color:var(--ink);margin-top:10px"><input type="checkbox" id="override"> ${esc(t("ops.override"))}</label>` : cur.every(a => a.unitId && a.driverId) ? `<p class="okbox">${esc(t("ops.noConflict"))}</p>` : ""}</div>
          <button class="btn" data-act="assign" style="margin-top:12px" ${conf.length || !cur.every(a => a.unitId && a.driverId) ? "disabled" : ""}>${esc(t("ops.assignBtn"))}</button>` : ""}
        ${b.assignments.length ? `<p class="small" style="margin-top:14px">${b.assignments.map(a => `${esc((RW.store.get("units", a.unitId) || {}).plate || "")} · ${esc((RW.store.get("drivers", a.driverId) || {}).name || "")}`).join("<br>")}</p>` : ""}
        <div class="row" style="margin-top:16px"><a class="btn wa sm" href="${RW.waLink(b.customer.phone, `Hello ${b.customer.name.split(" ")[0]}, this is Runway Bus Rental about booking ${b.id}.`)}" rel="noopener">WhatsApp customer</a>${!done ? `<button class="btn ghost sm" data-act="remind">${esc(t("ops.remind"))}</button>` : ""}<a class="btn ghost sm" href="#track" data-trk="${esc(b.id)}">${esc(t("conf.track"))}</a><button class="btn ghost sm" data-act="invoice">${esc(t("trips.invoice"))}</button></div>
        <h3 style="margin-top:22px">${esc(t("q.breakdown"))}</h3><ul class="qlines small">${b.quote.lines.concat(b.quote.estimatesLines).map(l => `<li><span>${esc(l.label)}</span><span>${RW.money(l.amount)}</span></li>`).join("")}<li><span>VAT</span><span>${RW.money(b.quote.vat, { dec: true })}</span></li></ul>
        <h3 style="margin-top:22px">${esc(t("trips.history"))}</h3><ul class="small muted">${(b.history || []).slice().reverse().map(h => `<li>${esc(RW.time.fmtShort(h.at))} · ${esc(t("st." + h.status))}${h.note ? " · " + esc(h.note) : ""}</li>`).join("")}</ul>`;
      d.hidden = false; if (!soft) $("[data-closedr]", d).focus();
      $("[data-closedr]", d).onclick = () => O.closeDrawer();
      $$("[data-au]", d).forEach(s => s.onchange = () => { cur[+s.dataset.au].unitId = s.value; O.openDrawer(id, true); const n = $(`[data-au="${s.dataset.au}"]`); n && n.focus(); });
      $$("[data-ad]", d).forEach(s => s.onchange = () => { cur[+s.dataset.ad].driverId = s.value; O.openDrawer(id, true); const n = $(`[data-ad="${s.dataset.ad}"]`); n && n.focus(); });
      const ov = $("#override", d); ov && (ov.onchange = () => { $('[data-act="assign"]', d).disabled = !ov.checked || !cur.every(a => a.unitId && a.driverId); });
      $$("[data-act]", d).forEach(btn => btn.onclick = () => O.act(btn.dataset.act, b, cur));
    },
    closeDrawer() { const d = $("#drawer"); if (d) d.hidden = true; this.drawerId = null; this._draft = null; },
    async act(a, b, cur) {
      if (a === "confirm") { await RW.bookings.setStatus(b, "confirmed", "Confirmed by " + RW.session.name); await RW.adapters.messaging.send(b.customer.phone, "booking_confirmation", b); RW.toast(t("ops.done"), "ok"); }
      if (a === "reject") { if (!await RW.modal.confirm(t("ops.rejectQ"), esc(t("ops.rejectP")), t("ops.reject"))) return; await RW.bookings.setStatus(b, "cancelled", "Rejected by Runway"); await RW.adapters.messaging.send(b.customer.phone, "booking_confirmation", b, { text: `Runway Bus Rental: we are sorry, we cannot operate booking ${b.id} as requested. Our team will call you with options.` }); }
      if (a === "enroute") await RW.bookings.setStatus(b, "enroute", "Driver on the way");
      if (a === "complete") { await RW.bookings.setStatus(b, "completed", "Trip completed"); if (!b.payment.paid || b.payment.method === "driver") { b.payment.paid = b.quote.total; await RW.store.put("bookings", b); } await RW.adapters.messaging.send(b.customer.phone, "trip_completed", b); }
      if (a === "remind") { await RW.adapters.messaging.send(b.customer.phone, "reminder_1h", b); RW.toast(t("ops.reminded"), "ok"); }
      if (a === "invoice") RW.invoiceModal(b);
      if (a === "assign") { const ov = $("#override"); const c = RW.bookings.conflicts(b, cur); if (c.length && !(ov && ov.checked)) return; await RW.bookings.assign(b, cur.map(x => Object.assign({}, x)), c.length > 0); this._draft = null; RW.toast(t("ops.assigned"), "ok"); RW.bus.emit("ops:assigned", b); }
      if (a === "requote") return this.requote(b);
      this.openDrawer(b.id, true);
    },
    requote(b) {
      const m = RW.modal.open(`<h2>${esc(t("ops.requote"))} ${esc(b.id)}</h2><form id="rqf" novalidate><div class="fields"><label>${esc(t("f.date"))}<input type="date" name="date" value="${esc(b.trip.date)}"></label><label>${esc(t("f.time"))}<input type="time" name="time" value="${esc(b.trip.time)}"></label><label>${esc(t("f.pax"))}<input type="number" name="pax" min="1" value="${b.pax}"></label>
        <label class="full">${esc(t("f.vehicle"))}<select name="veh">${[b.quote.vehicles.join("+")].concat(RW.pricing.recommend(b.pax, b.big, b.small).options.map(o => o.ids.join("+"))).concat(RW.fleet.map(v => v.id)).filter((v, i, a) => a.indexOf(v) === i).map(v => `<option value="${v}">${esc(v.split("+").map(id => RW.fleetById(id).name).join(" + "))}</option>`).join("")}</select></label>
        <label class="full">${esc(t("ops.adjust"))}<input type="number" name="adj" value="0" step="10"></label></div><div id="rqo" style="margin-top:14px"></div><div class="row end"><button class="btn">${esc(t("ops.sendQuote"))}</button></div></form>`, { label: "Re-quote" });
      const f = $("#rqf", m);
      const calc = () => { const q = RW.pricing.quote({ tripType: b.trip.type, direction: b.trip.direction, from: b.trip.from, to: b.trip.to, stops: b.trip.stops, date: f.date.value, time: f.time.value, returnTrip: b.trip.returnTrip, hours: b.trip.hours, days: b.trip.days, cityPreset: b.trip.cityPreset, months: b.trip.months, tripsPerDay: b.trip.tripsPerDay, pax: +f.pax.value || b.pax, big: b.big, small: b.small, vehicles: f.veh.value.split("+"), extras: b.extras });
        const adj = +f.adj.value || 0; if (adj) { q.lines.push({ kind: "base", label: "Adjustment by Runway", amount: adj }); q.taxable += adj; q.vat = Math.round(q.taxable * q.vatPct) / 100; q.total = Math.round((q.taxable + q.vat + q.estimates) * 100) / 100; q.deposit = Math.round(q.total * q.depositPct / 100); }
        $("#rqo", m).innerHTML = `<p class="okbox">${esc(t("trips.oldTotal"))} ${RW.money(b.quote.total, { dec: true })} → <b>${RW.money(q.total, { dec: true })}</b></p>`; return q; };
      f.addEventListener("input", calc); calc();
      f.addEventListener("submit", async e => { e.preventDefault(); const q = calc(); b.quote = q; b.pax = +f.pax.value || b.pax; b.trip.date = f.date.value; b.trip.time = f.time.value; b.trip.startMs = RW.time.toMs(b.trip.date, b.trip.time); b.history.push({ at: Date.now(), status: b.status, note: "Re-quoted by Runway: " + RW.money(q.total) }); await RW.store.put("bookings", b);
        await RW.adapters.messaging.send(b.customer.phone, "booking_confirmation", b, { text: `Runway Bus Rental: updated quote for ${b.id}: ${RW.money(q.total)} incl. VAT. Reply to confirm.` }); RW.modal.close(); RW.toast(t("ops.quoteSent"), "ok"); O.openDrawer(b.id, true); });
    },

    /* ---------------- Fleet calendar (Gantt, drag to reassign) ---------------- */
    fleet() {
      const d0 = RW.time.toMs(RW.time.today(), "00:00"), span = 7 * 24 * H, units = RW.store.list("units");
      const books = RW.store.list("bookings").filter(b => b.status !== "cancelled" && b.assignments.length);
      const pct = ms => Math.max(0, Math.min(100, (ms - d0) / span * 100));
      const rows = units.map(u => {
        let busy = 0; const bars = [];
        books.forEach(b => b.assignments.forEach((a, ai) => { if (a.unitId !== u.id) return; RW.pricing.windows(b).forEach(w => { if (w[1] < d0 || w[0] > d0 + span) return; busy += Math.min(w[1], d0 + span) - Math.max(w[0], d0); bars.push(`<button class="g-bar ${b.status === "requested" ? "req" : ""}" data-b="${esc(b.id)}" data-ai="${ai}" style="inset-inline-start:${pct(w[0])}%;width:${Math.max(3.2, pct(w[1]) - pct(w[0]))}%" title="${esc(b.id)} · ${esc(RW.time.fmtShort(b.trip.startMs))} · ${esc(b.customer.name)}" aria-label="${esc(b.id)} ${esc(RW.time.fmtShort(b.trip.startMs))}. Drag to another vehicle to reassign.">${esc(b.id)}</button>`); }); }));
        RW.store.list("maintenance").filter(m => m.unitId === u.id && m.end > d0 && m.start < d0 + span).forEach(m => bars.push(`<span class="g-bar mnt" style="inset-inline-start:${pct(m.start)}%;width:${pct(m.end) - pct(m.start)}%" title="${esc(m.note)}">${esc(t("ops.maint"))}</span>`));
        return `<div class="g-row"><div class="g-lbl"><b>${esc(RW.fleetById(u.vehicleId).name)}</b><small class="mono">${esc(u.plate)} · ${u.seats} seats · ${Math.round(busy / span * 100)}% ${esc(t("ops.util"))}</small></div><div class="g-track" data-unit="${u.id}">${bars.join("")}</div></div>`;
      });
      const days = Array.from({ length: 7 }, (_, i) => RW.time.fmtDate(RW.time.addDays(RW.time.today(), i)).replace(/\s\d{4}$/, ""));
      return `<div class="row between"><h1>${esc(t("ops.tab.fleet"))}</h1><button class="btn ghost sm" data-addm>${esc(t("ops.addMaint"))}</button></div><p class="muted small">${esc(t("ops.ganttP"))}</p>
        <div class="gantt"><div class="g-inner"><div class="g-head"><div></div><div>${days.map(d => `<span>${esc(d)}</span>`).join("")}</div></div>${rows.join("")}<div class="g-now" style="inset-inline-start:calc(170px + (100% - 170px) * ${(pct(Date.now()) / 100).toFixed(4)})"></div></div></div>
        <p class="tiny dim" style="margin-top:10px">${esc(t("ops.unitsNote"))}</p>`;
    },
    bind_fleet(m) {
      $$(".g-bar[data-b]", m).forEach(bar => {
        bar.addEventListener("click", () => { if (!bar._moved) O.openDrawer(bar.dataset.b); });
        bar.addEventListener("pointerdown", e => {
          if (!O.can("assign")) return; const sy = e.clientY, sx = e.clientX; bar._moved = false; O._dragging = true; bar.setPointerCapture(e.pointerId); let over = null;
          const mv = ev => { const dy = ev.clientY - sy; if (Math.abs(dy) > 6 || Math.abs(ev.clientX - sx) > 6) bar._moved = true; if (!bar._moved) return; bar.classList.add("drag"); bar.style.transform = `translateY(${dy}px)`; const el = document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.classList && x.classList.contains("g-track")); $$(".g-track.drop", m).forEach(x => x.classList.remove("drop")); over = el; el && el.classList.add("drop"); };
          const up = async () => { bar.removeEventListener("pointermove", mv); bar.removeEventListener("pointerup", up); bar.removeEventListener("pointercancel", up); O._dragging = false; bar.classList.remove("drag"); bar.style.transform = ""; $$(".g-track.drop", m).forEach(x => x.classList.remove("drop"));
            if (!bar._moved || !over) return; const b = RW.store.get("bookings", bar.dataset.b), ai = +bar.dataset.ai, unitId = over.dataset.unit; if (b.assignments[ai].unitId === unitId) return;
            const next = b.assignments.map(x => Object.assign({}, x)); next[ai].unitId = unitId; const c = RW.bookings.conflicts(b, next);
            if (c.length && !await RW.modal.confirm(t("ops.conflicts"), c.map(x => esc(x.msg)).join("<br>") + "<br><br>" + esc(t("ops.reassignAnyway")), t("ops.reassign"))) { O.renderTab(true); return; }
            b.assignments = next; b.history.push({ at: Date.now(), status: b.status, note: `Vehicle changed to ${RW.store.get("units", unitId).plate}${c.length ? " (override)" : ""}` }); await RW.store.put("bookings", b); RW.toast(t("ops.reassigned"), "ok"); };
          bar.addEventListener("pointermove", mv); bar.addEventListener("pointerup", up); bar.addEventListener("pointercancel", up);
        });
      });
      const am = $("[data-addm]", m); am && (am.onclick = () => { const md = RW.modal.open(`<h2>${esc(t("ops.addMaint"))}</h2><form id="mf" novalidate><div class="fields"><label class="full">${esc(t("f.vehicle"))}<select name="u">${RW.store.list("units").map(u => `<option value="${u.id}">${esc(u.plate)} · ${esc(RW.fleetById(u.vehicleId).name)}</option>`).join("")}</select></label><label>${esc(t("f.date"))}<input type="date" name="d" value="${RW.time.addDays(RW.time.today(), 1)}"></label><label>${esc(t("f.time"))}<input type="time" name="tm" value="08:00"></label><label>${esc(t("f.hours"))}<input type="number" name="h" value="6" min="1"></label><label class="full">${esc(t("corp.repNote"))}<input name="n" value="Service"></label></div><div class="row end" style="margin-top:12px"><button class="btn">${esc(t("save"))}</button></div></form>`);
        $("#mf", md).addEventListener("submit", async e => { e.preventDefault(); const f = e.target, s = RW.time.toMs(f.d.value, f.tm.value); await RW.store.put("maintenance", { id: RW.uid("mnt"), unitId: f.u.value, start: s, end: s + (+f.h.value || 1) * H, note: f.n.value }); RW.modal.close(); RW.toast(t("saved"), "ok"); }); });
    },

    /* ---------------- Drivers ---------------- */
    drivers() {
      const today = RW.time.today(), now = Date.now(), soon = RW.time.addDays(today, 30);
      const books = RW.store.list("bookings").filter(b => b.status !== "cancelled");
      return `<h1>${esc(t("ops.tab.drivers"))}</h1><div class="scroll"><table class="stack"><thead><tr><th>${esc(t("f.name"))}</th><th>${esc(t("f.phone"))}</th><th>${esc(t("ops.langs"))}</th><th>${esc(t("ops.shift"))}</th><th>${esc(t("ops.licence"))}</th><th>${esc(t("ops.hours7"))}</th><th>${esc(t("ops.next"))}</th></tr></thead><tbody>
        ${RW.store.list("drivers").map(d => { const mine = books.filter(b => b.assignments.some(a => a.driverId === d.id));
          const hrs = mine.reduce((s, b) => s + RW.pricing.windows(b).reduce((x, w) => { const a = Math.max(w[0] + 30 * 6e4, now - 7 * 24 * H), e = Math.min(w[1] - 30 * 6e4, now); return x + Math.max(0, e - a); }, 0), 0) / H;
          const next = mine.filter(b => b.trip.startMs > now).sort((a, b) => a.trip.startMs - b.trip.startMs)[0];
          const lic = d.licenceExpiry < today ? `<span class="chip bad">${esc(t("ops.expired"))} ${esc(d.licenceExpiry)}</span>` : d.licenceExpiry <= soon ? `<span class="chip amber">${esc(t("ops.renew"))} ${esc(d.licenceExpiry)}</span>` : `<span class="mono small">${esc(d.licenceExpiry)}</span>`;
          return `<tr><td><b>${esc(d.name)}</b><br><span class="tiny dim">${esc(d.licenceClass)}</span></td><td class="mono small">${esc(d.phone)}</td><td class="small">${esc(d.languages.join(", "))}</td><td class="small">${esc(d.shift)}</td><td>${lic}</td><td class="mono">${hrs.toFixed(1)} h</td><td class="small">${next ? `<button class="linkbtn" data-open="${esc(next.id)}">${esc(next.id)}</button> ${esc(RW.time.rel(next.trip.startMs))}` : "—"}</td></tr>`; }).join("")}</tbody></table></div>`;
    },
    bind_drivers(m) { $$("[data-open]", m).forEach(b => b.onclick = () => O.openDrawer(b.dataset.open)); },

    /* ---------------- Enquiries (quotes that did not convert, deals, requests) ---------------- */
    enquiries() {
      const list = RW.store.list("enquiries").slice().sort((a, b) => b.at - a.at), reqs = RW.store.list("requests").filter(r => r.type === "replacement").sort((a, b) => b.at - a.at);
      return `<h1>${esc(t("ops.tab.enquiries"))}</h1><p class="muted small">${esc(t("ops.enqP"))}</p>
        ${reqs.length ? `<h2 style="font-size:20px">${esc(t("ops.repReqs"))}</h2><div class="alerts">${reqs.map(r => `<div class="alert ${r.status === "open" ? "" : "warn"}"><span><b class="mono">${esc(r.id)}</b> · ${esc(r.company || "")} · ${esc(r.vehicle || "")} · ${esc(RW.lmName(RW.lm(r.where)))} · ${esc(t("rep." + r.why))} · ${esc(RW.time.rel(r.at))}</span>${r.status === "open" ? `<button class="btn sm" data-rq="${esc(r.id)}">${esc(t("ops.dispatched"))}</button>` : `<span class="chip ok">${esc(t("ops.dispatchedDone"))}</span>`}</div>`).join("")}</div>` : ""}
        <div class="scroll"><table class="stack"><thead><tr><th>ID</th><th>${esc(t("f.date"))}</th><th>${esc(t("ops.source"))}</th><th>${esc(t("ops.customer"))}</th><th>${esc(t("ops.trip"))}</th><th>${esc(t("ops.quote"))}</th><th>${esc(t("pass.status"))}</th><th></th></tr></thead><tbody>
        ${list.map(e => `<tr><td class="mono small">${esc(e.id)}${e.kind === "deal" ? ' <span class="chip amber">deal</span>' : ""}</td><td class="small">${esc(RW.time.fmtShort(e.at))}</td><td><span class="chip">${esc(t("src." + e.source))}</span></td><td>${esc(e.name)}<br><span class="tiny dim mono">${esc(e.phone)}</span></td><td class="small">${esc(e.summary)}</td><td class="mono">${RW.money(e.total)}</td>
          <td><select data-es="${esc(e.id)}" aria-label="Status">${["open", "followed", "won", "lost"].map(s => `<option value="${s}" ${e.status === s ? "selected" : ""}>${esc(t("enq." + s))}</option>`).join("")}</select></td>
          <td><div class="row" style="flex-wrap:nowrap"><a class="btn wa sm" data-fu="${esc(e.id)}" href="${RW.waLink(e.phone, `Hello ${String(e.name).split(" ")[0]}, this is Runway Bus Rental following up on your quote (${RW.money(e.total)}). Shall we hold the vehicle for you?`)}" rel="noopener">${esc(t("ops.followUp"))}</a>${e.draft && e.status !== "won" ? `<button class="btn ghost sm" data-conv="${esc(e.id)}">${esc(t("ops.convert"))}</button>` : ""}</div></td></tr>`).join("")}</tbody></table></div>`;
    },
    bind_enquiries(m) {
      $$("[data-es]", m).forEach(s => s.onchange = async () => { const e = RW.store.get("enquiries", s.dataset.es); e.status = s.value; await RW.store.put("enquiries", e); });
      $$("[data-fu]", m).forEach(a => a.addEventListener("click", async () => { const e = RW.store.get("enquiries", a.dataset.fu); if (e.status === "open") { e.status = "followed"; e.followedAt = Date.now(); await RW.store.put("enquiries", e); } }));
      $$("[data-rq]", m).forEach(b => b.onclick = async () => { const r = RW.store.get("requests", b.dataset.rq); r.status = "dispatched"; await RW.store.put("requests", r); });
      $$("[data-conv]", m).forEach(b => b.onclick = async () => { const e = RW.store.get("enquiries", b.dataset.conv), d = e.draft; const tr = Object.assign({}, d.trip); if (tr.startMs < Date.now()) { tr.date = RW.time.addDays(RW.time.today(), 2); tr.startMs = RW.time.toMs(tr.date, tr.time); }
        const nb = await RW.bookings.create({ status: "requested", source: e.source, trip: tr, pax: d.pax, big: d.big, small: d.small, extras: d.extras, quote: d.quote, customer: d.customer, payment: { method: "driver", paid: 0 } }); e.status = "won"; e.bookingId = nb.id; await RW.store.put("enquiries", e); RW.toast(t("ops.converted", { id: nb.id }), "ok"); O.openDrawer(nb.id); });
    },

    /* ---------------- Revenue ---------------- */
    rng: 60,
    revenue() {
      const now = Date.now(), from = this.rng ? now - this.rng * 24 * H : 0;
      const all = RW.store.list("bookings").filter(b => b.trip.startMs >= from && b.trip.startMs <= now + 14 * 24 * H);
      const live = all.filter(b => b.status !== "cancelled"), rev = live.reduce((s, b) => s + b.quote.taxable, 0);
      const group = key => { const m = {}; live.forEach(b => { const k = key(b); m[k] = (m[k] || 0) + b.quote.taxable; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
      const hb = (rows) => { const mx = Math.max(1, ...rows.map(r => r[1])); return `<div class="hbars">${rows.map(([k, v]) => `<div class="hbar"><span>${esc(k)}</span><span class="b"><i style="width:${(v / mx * 100).toFixed(1)}%"></i></span><span class="v">${RW.money(v)}</span></div>`).join("")}</div>`; };
      this._weeks = (() => { const w = {}; live.forEach(b => { const d = RW.time.parts(b.trip.startMs); const ms = RW.time.toMs(d.date, "12:00") - d.dow * 864e5; const k = RW.time.parts(ms).date; w[k] = (w[k] || { r: 0, n: 0 }); w[k].r += b.quote.taxable; w[k].n++; }); return Object.entries(w).sort((a, b) => a[0].localeCompare(b[0])); })();
      return `<div class="row between"><h1>${esc(t("ops.tab.revenue"))}</h1><div class="row"><select data-rng aria-label="Range">${[[30, "30 days"], [60, "60 days"], [90, "90 days"], [0, "All"]].map(([v, l]) => `<option value="${v}" ${this.rng === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</select><button class="btn ghost sm" data-rcsv>${esc(t("exportCsv"))}</button></div></div>
        <p class="tiny dim">${esc(t("ops.revP"))}</p>
        <div class="kpis"><div class="kpi"><span>${esc(t("ops.k.bookings"))}</span><b>${live.length}</b></div><div class="kpi"><span>${esc(t("ops.k.revenue"))}</span><b class="mono" style="font-size:24px">${RW.money(rev)}</b><small>${esc(t("ops.exVat"))}</small></div><div class="kpi"><span>${esc(t("ops.k.aov"))}</span><b class="mono" style="font-size:24px">${RW.money(live.length ? rev / live.length : 0)}</b></div><div class="kpi"><span>${esc(t("ops.k.cancel"))}</span><b>${all.length ? Math.round((all.length - live.length) / all.length * 100) : 0}%</b></div></div>
        <div class="card"><h3>${esc(t("ops.byWeek"))}</h3><svg class="chart" id="wchart" height="240" role="img" aria-label="Weekly revenue"></svg></div>
        <div class="grid2" style="margin-top:16px"><div class="card"><h3>${esc(t("ops.byService"))}</h3>${hb(group(b => t("tt." + b.trip.type)))}</div><div class="card"><h3>${esc(t("ops.bySource"))}</h3>${hb(group(b => t("src." + b.source)))}</div></div>
        <div class="card" style="margin-top:16px"><h3>${esc(t("ops.byVehicle"))}</h3>${hb(group(b => b.quote.vehicles.map(id => RW.fleetById(id).name).join(" + ")))}</div>`;
    },
    bind_revenue(m) {
      $("[data-rng]", m).onchange = e => { O.rng = +e.target.value; O.renderTab(true); };
      $("[data-rcsv]", m).onclick = () => { const csv = "week_start,bookings,revenue_ex_vat\n" + O._weeks.map(([k, v]) => `${k},${v.n},${Math.round(v.r)}`).join("\n"); RW.download("runway-revenue.csv", csv, "text/csv"); RW.copy(csv, t("csvCopied")); };
      const svg = $("#wchart", m), data = O._weeks;
      const draw = () => { const W = svg.clientWidth || 600, Hh = 240, pad = 34, mx = Math.max(1, ...data.map(d => d[1].r)), bw = (W - pad * 2) / Math.max(1, data.length), now = RW.time.today();
        svg.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
        svg.innerHTML = [0, .5, 1].map(f => `<line x1="${pad}" x2="${W - 8}" y1="${Hh - 28 - f * (Hh - 50)}" y2="${Hh - 28 - f * (Hh - 50)}" stroke="#27344F"/><text x="${pad - 6}" y="${Hh - 24 - f * (Hh - 50)}" text-anchor="end">${f ? Math.round(mx * f / 1000) + "k" : "0"}</text>`).join("") +
          data.map(([k, v], i) => { const h = v.r / mx * (Hh - 50), x = pad + i * bw + bw * .15; return `<rect x="${x}" y="${Hh - 28 - h}" width="${bw * .7}" height="${h}" rx="3" fill="${k > now ? "#5a4a2a" : "#F5B43C"}"><title>${k}: ${RW.money(v.r)} (${v.n})</title></rect>${data.length < 16 || i % 2 === 0 ? `<text x="${x + bw * .35}" y="${Hh - 10}" text-anchor="middle">${k.slice(5)}</text>` : ""}`; }).join(""); };
      if (O._ro) O._ro.disconnect(); O._ro = new ResizeObserver(draw); O._ro.observe(svg); draw();
    },

    /* ---------------- Outbox (simulated WhatsApp + email) ---------------- */
    outbox() {
      const list = RW.store.list("outbox").slice().sort((a, b) => b.at - a.at).slice(0, 80);
      return `<h1>${esc(t("ops.tab.outbox"))}</h1><p class="muted small">${esc(t("ops.outP"))}</p>
        ${list.map(m => `<div class="card" style="margin-bottom:10px;padding:14px"><div class="row between"><span><span class="chip ${m.channel === "whatsapp" ? "ok" : ""}">${esc(m.channel)}</span> <span class="mono small">${esc(m.template)}</span> → <span class="mono small">${esc(m.to)}</span></span><span class="tiny dim">${esc(RW.time.fmtShort(m.at))} · ${esc(m.status)}</span></div><p class="small" style="white-space:pre-line;margin:8px 0">${esc(m.text)}</p>${m.link ? `<a class="btn wa sm" href="${esc(m.link)}" rel="noopener">${esc(t("ops.openWa"))}</a>` : ""}</div>`).join("") || `<p class="muted">${esc(t("ops.outEmpty"))}</p>`}`;
    },

    /* ---------------- Settings (owner) ---------------- */
    settings() {
      const co = RW.company(), cl = RW.claims(), P = RW.pricing.cfg(), BC = RW.pricing.bookingCfg(), CC = RW.pricing.cancelCfg(), ts = RW.testimonials();
      const F = ["airport", "transfer", "hourly", "half", "full", "extraHour", "perKm", "interEmirate", "monthly"];
      return `<h1>${esc(t("ops.tab.settings"))}</h1><div class="setgrid">
        <form class="card" id="s-co"><h2 style="font-size:22px">${esc(t("set.company"))}</h2><div class="fields">${[["tradingName", "Trading name"], ["legalName", "Legal name"], ["phone", "Phone"], ["whatsapp", "WhatsApp number (digits)"], ["email", "Email"], ["addressShort", "Address shown"], ["addressFull", "Full address (invoices)"], ["trn", "TRN (VAT)"]].map(([k, l]) => `<label>${esc(l)}<input name="${k}" value="${esc(co[k] || "")}"></label>`).join("")}</div><button class="btn" style="margin-top:14px">${esc(t("save"))}</button></form>
        <form class="card" id="s-cl"><h2 style="font-size:22px">${esc(t("set.claims"))}</h2><p class="muted small">${esc(t("set.claimsP"))}</p>${Object.entries(cl).map(([k, c]) => `<label class="toggle"><span>${esc(c.en)}${c.note ? `<br><span class="tiny dim">${esc(c.note)}</span>` : ""}</span><input type="checkbox" name="${k}" ${c.confirmed ? "checked" : ""}></label>`).join("")}
          <h3 style="margin-top:18px">${esc(t("set.testimonials"))}</h3><p class="muted small">${esc(t("set.testP"))}</p><label class="toggle"><span>${esc(t("set.testOn"))}</span><input type="checkbox" name="_ts" ${ts.confirmed ? "checked" : ""}></label>${ts.items.map((it, i) => `<label style="margin-top:10px">${esc(it.name)}<textarea name="_tt${i}" rows="2">${esc(it.text)}</textarea></label>`).join("")}
          <button class="btn" style="margin-top:14px">${esc(t("save"))}</button></form>
        <form class="card" id="s-rates"><h2 style="font-size:22px">${esc(t("set.rates"))}</h2><p class="muted small">${esc(t("set.ratesP"))}</p>
          <div class="scroll"><table class="rates"><thead><tr><th>Vehicle</th>${F.map(k => `<th>${esc(k)}</th>`).join("")}<th>Sample</th></tr></thead><tbody>${RW.fleet.map(v => `<tr><td class="small">${esc(v.name)}</td>${F.map(k => `<td><input type="number" step="any" min="0" name="${v.id}.${k}" value="${P.rates[v.id][k]}" aria-label="${esc(v.name)} ${k}"></td>`).join("")}<td><input type="checkbox" name="${v.id}.sample" ${P.rates[v.id].sample ? "checked" : ""} aria-label="${esc(v.name)} sample"></td></tr>`).join("")}</tbody></table></div>
          <h3 style="margin-top:18px">${esc(t("set.extras"))}</h3><div class="fields">${Object.keys(P.extras).map(k => `<label>${esc(RW.L(RW.cfg.extras.find(e => e.id === k)))}<input type="number" name="x.${k}" value="${P.extras[k]}"></label>`).join("")}</div>
          <h3 style="margin-top:18px">${esc(t("set.rules"))}</h3><div class="fields">
            <label>VAT %<input type="number" name="vatPct" value="${P.vatPct}"></label><label>Night starts<input type="time" name="nstart" value="${esc(P.night.start)}"></label><label>Night ends<input type="time" name="nend" value="${esc(P.night.end)}"></label><label>Night supplement %<input type="number" name="npct" value="${P.night.pct}"></label>
            <label>Minimum hours (hourly)<input type="number" name="minHours" value="${P.minHours}"></label><label>Salik per gate (est.)<input type="number" name="salik" value="${P.estimates.salikPerGate}"></label>
            <label class="full">Peak dates (one per line: YYYY-MM-DD, %, label)<textarea name="peaks" rows="4">${esc((P.peakDates || []).map(p => `${p.date}, ${p.pct}, ${p.label || ""}`).join("\n"))}</textarea></label></div>
          <button class="btn" style="margin-top:14px">${esc(t("save"))}</button></form>
        <form class="card" id="s-bk"><h2 style="font-size:22px">${esc(t("set.booking"))}</h2><div class="fields"><label>Minimum notice (hours)<input type="number" name="minNoticeHours" value="${BC.minNoticeHours}" min="0"></label><label>Price hold (minutes)<input type="number" name="holdMinutes" value="${BC.holdMinutes}"></label><label>Deposit %<input type="number" name="depositPct" value="${BC.depositPct}"></label>
          <label class="full">Cancellation tiers (one per line: hours before pickup, fee %)<textarea name="tiers" rows="4">${esc(CC.tiers.map(x => `${x.hoursBefore}, ${x.feePct}`).join("\n"))}</textarea></label><label class="toggle full"><span>Cancellation policy is a sample (not yet published by Runway)</span><input type="checkbox" name="csample" ${CC.sample ? "checked" : ""}></label></div>
          <p class="muted small">Languages: English and Arabic (full RTL) are live on the public site.</p><button class="btn" style="margin-top:6px">${esc(t("save"))}</button></form>
        <div class="card"><h2 style="font-size:22px">${esc(t("set.adapters"))}</h2><table class="stack"><tbody>${Object.entries(RW.cfg.adapters).filter(([k]) => !/Key|Url|Base/.test(k)).map(([k, v]) => `<tr><td>${esc(k)}</td><td class="mono">${esc(v)}</td></tr>`).join("")}</tbody></table><p class="tiny dim">${esc(t("set.adaptersP"))}</p></div>
        <div class="card"><h2 style="font-size:22px">${esc(t("set.data"))}</h2><div class="row"><button class="btn ghost" data-export>${esc(t("set.export"))}</button><button class="btn danger" data-reset>${esc(t("set.reset"))}</button></div>
          <h3 style="margin-top:18px">${esc(t("set.audit"))}</h3><ul class="small muted">${RW.store.list("audit").slice(-15).reverse().map(a => `<li>${esc(RW.time.fmtShort(a.at))} · ${esc(a.role)} · ${esc(a.action)} · ${esc(a.detail)}</li>`).join("")}</ul></div></div>`;
    },
    bind_settings(m) {
      const ok = () => RW.toast(t("saved"), "ok");
      $("#s-co", m).addEventListener("submit", async e => { e.preventDefault(); const f = e.target, o = {}; ["tradingName", "legalName", "phone", "whatsapp", "email", "addressShort", "addressFull", "trn"].forEach(k => o[k] = f[k].value.trim()); o.whatsapp = o.whatsapp.replace(/\D/g, ""); await RW.store.saveSettings({ company: Object.assign({}, RW.store.settings().company, o) }); RW.audit("settings.company", "updated"); ok(); });
      $("#s-cl", m).addEventListener("submit", async e => { e.preventDefault(); const f = e.target, cl = {}; Object.keys(RW.cfg.claims).forEach(k => cl[k] = f[k].checked); const ts = { confirmed: f._ts.checked, items: RW.testimonials().items.map((it, i) => ({ name: it.name, text: f["_tt" + i].value.trim() })) }; await RW.store.saveSettings({ claims: cl, testimonials: ts }); RW.audit("settings.claims", "updated"); ok(); });
      $("#s-rates", m).addEventListener("submit", async e => { e.preventDefault(); const f = e.target, P = JSON.parse(JSON.stringify(RW.pricing.cfg()));
        RW.fleet.forEach(v => { ["airport", "transfer", "hourly", "half", "full", "extraHour", "perKm", "interEmirate", "monthly"].forEach(k => { const n = +f[`${v.id}.${k}`].value; if (n >= 0) P.rates[v.id][k] = n; }); P.rates[v.id].sample = f[`${v.id}.sample`].checked; });
        Object.keys(P.extras).forEach(k => P.extras[k] = Math.max(0, +f["x." + k].value || 0)); P.vatPct = +f.vatPct.value; P.night = { start: f.nstart.value, end: f.nend.value, pct: +f.npct.value }; P.minHours = +f.minHours.value || 1; P.estimates.salikPerGate = +f.salik.value || 0;
        P.peakDates = f.peaks.value.split("\n").map(l => l.split(",").map(x => x.trim())).filter(a => /^\d{4}-\d{2}-\d{2}$/.test(a[0])).map(a => ({ date: a[0], pct: +a[1] || 0, label: a[2] || "" }));
        await RW.store.saveSettings({ pricing: P }); RW.audit("settings.rates", "updated"); ok(); });
      $("#s-bk", m).addEventListener("submit", async e => { e.preventDefault(); const f = e.target; const tiers = f.tiers.value.split("\n").map(l => l.split(",").map(x => +x.trim())).filter(a => a.length >= 2 && !isNaN(a[0]) && !isNaN(a[1])).map(a => ({ hoursBefore: a[0], feePct: a[1] }));
        await RW.store.saveSettings({ booking: { minNoticeHours: +f.minNoticeHours.value, holdMinutes: +f.holdMinutes.value || 30, depositPct: +f.depositPct.value }, cancellation: { sample: f.csample.checked, tiers: tiers.length ? tiers : RW.cfg.cancellation.tiers } }); RW.audit("settings.booking", "updated"); ok(); });
      $("[data-export]", m).onclick = () => { const s = JSON.stringify(RW.store.settings(), null, 2); RW.download("runway-settings.json", s, "application/json"); RW.copy(s); };
      $("[data-reset]", m).onclick = async () => { if (!await RW.modal.confirm(t("set.reset"), esc(t("set.resetP")), t("set.reset"))) return; await RW.store.reset(); RW.toast(t("set.resetDone"), "ok"); };
    }
  };

  /* ---------- alerts: unassigned within 3h, late pickups, overlapping assignments, licences, replacement requests ---------- */
  function alerts() {
    const now = Date.now(), out = [], B = RW.store.list("bookings"), today = RW.time.today(), soon = RW.time.addDays(today, 30);
    B.filter(b => ["requested", "confirmed"].includes(b.status) && b.trip.startMs > now && b.trip.startMs < now + 3 * H).forEach(b => out.push({ level: "", id: b.id, msg: t("al.unassigned", { id: b.id, rel: RW.time.rel(b.trip.startMs) }) }));
    B.filter(b => ["requested", "confirmed", "assigned"].includes(b.status) && b.trip.startMs < now && b.trip.startMs > now - 12 * H).forEach(b => out.push({ level: "", id: b.id, msg: t("al.late", { id: b.id, rel: RW.time.rel(b.trip.startMs) }) }));
    const seen = new Set();
    B.filter(b => !["cancelled", "completed"].includes(b.status) && b.assignments.length && RW.pricing.windows(b).some(w => w[1] > now)).forEach(b => RW.bookings.conflicts(b, b.assignments).filter(c => c.type !== "seats" || true).forEach(c => { const k = [b.id, c.other].sort().join() + c.type; if (seen.has(k)) return; seen.add(k); out.push({ level: "", id: b.id, msg: t("al.overlap", { id: b.id, m: c.msg }) }); }));
    RW.store.list("drivers").forEach(d => { if (d.licenceExpiry < today) out.push({ level: "", msg: t("al.licExp", { n: d.name, d: d.licenceExpiry }) }); else if (d.licenceExpiry <= soon) out.push({ level: "warn", msg: t("al.licSoon", { n: d.name, d: d.licenceExpiry }) }); });
    RW.store.list("requests").filter(r => r.type === "replacement" && r.status === "open").forEach(r => out.push({ level: "", msg: t("al.replacement", { id: r.id, c: r.company || "", w: RW.lmName(RW.lm(r.where)) }) }));
    B.filter(b => b.status === "requested" && b.source === "website" && now - b.createdAt < 24 * H).forEach(b => out.push({ level: "warn", id: b.id, msg: t("al.newWeb", { id: b.id, rel: RW.time.rel(b.createdAt) }) }));
    return out;
  }
  RW.ops.alerts = alerts;
})(window.RW);

/* pages/assist.js · WhatsApp-style assistant (rule-based, same pricing engine; LLM slot via adapters.assistant) and the 90-second guided tour */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const norm = s => String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).toLowerCase();
  const num = s => { const m = norm(s).match(/(\d{1,3})\s*(people|persons|pax|passengers|guests|of us|staff|شخص|أشخاص|راكب|ركاب)?/); return m ? +m[1] : null; };

  /* ======================= Assistant ======================= */
  const A = RW.chat = {
    log: [], slots: null, open: false,
    toggle(force) { this.open = force != null ? force : !this.open; const p = $("#chat"); p.hidden = !this.open; $("#chatfab").setAttribute("aria-expanded", this.open); if (this.open) { if (!this.log.length) this.bot(t("ch.hello"), this.menu()); this.draw(); setTimeout(() => $("#chatin").focus(), 50); } },
    menu() { return [["ch.m.vehicle", "vehicle"], ["ch.m.airport", "airport price"], ["ch.m.book", "book"], ["ch.m.cancel", "cancellation"], ["ch.m.pay", "payment"], ["ch.m.areas", "areas"], ["ch.m.human", "human"]].map(([k, v]) => ({ label: t(k), value: v })); },
    bot(text, chips, html) { this.log.push({ who: "bot", text, chips, html }); },
    me(text) { this.log.push({ who: "me", text }); },
    draw() {
      const L = $("#chatlog"); if (!L) return;
      L.innerHTML = this.log.map((m, i) => `<div class="msg ${m.who}">${esc(m.text)}${m.html || ""}</div>${m.chips && i === this.log.length - 1 ? `<div class="chips">${m.chips.map(c => `<button data-chip="${esc(c.value)}">${esc(c.label)}</button>`).join("")}</div>` : ""}`).join("");
      L.scrollTop = L.scrollHeight;
      $$("[data-chip]", L).forEach(b => b.onclick = () => this.send(b.dataset.chip, b.textContent));
      $$("[data-chatbook]", L).forEach(b => b.onclick = () => { RW.booking.prefill(JSON.parse(b.dataset.chatbook), 3); this.toggle(false); location.hash = "book"; if (RW.router.current === "book") RW.router.render(); });
    },
    async send(value, shown) {
      this.me(shown || value);
      if (RW.adapters.assistant.mode === "llm") { try { const r = await RW.adapters.assistant.ask(this.log); this.bot(r.text, r.chips); } catch (e) { this.reply(value); } }
      else this.reply(value);
      this.draw();
    },
    reply(raw) {
      const s = norm(raw), co = RW.company();
      if (this.slots) return this.fill(raw);
      if (this.pending && num(s)) { const p = this.pending; this.pending = null; return p === "airport" ? this.airport(s, num(s)) : this.vehicle(num(s)); }
      if (/human|person|agent|whatsapp|call|staff member|إنسان|موظف|شخص حقيقي|واتساب/.test(s)) return this.bot(t("ch.human"), null, `<br><a class="btn wa sm" style="margin-top:8px" href="${RW.waLink(co.whatsapp, t("wa.hello"))}" rel="noopener">WhatsApp ${esc(co.phone)}</a>`);
      if (/^book|book a|reserve|احجز|حجز/.test(s)) { this.slots = { step: "type" }; return this.bot(t("ch.b.type"), ["airport", "p2p", "hourly", "citytour", "event"].map(k => ({ label: t("tt." + k), value: k }))); }
      if (/cancel|refund|إلغاء|الغاء|استرداد/.test(s)) { const C = RW.pricing.cancelCfg(); return this.bot(t("ch.cancel", { tiers: C.tiers.map(x => t("ch.tier", { h: x.hoursBefore, p: x.feePct })).join("\n") }) + (C.sample ? "\n" + t("trips.policySample") : ""), this.menu()); }
      if (/pay|card|cash|invoice|bank|دفع|بطاقة|نقد|فاتورة|تحويل/.test(s)) return this.bot(t("ch.pay"), this.menu());
      if (/area|emirate|abu dhabi|sharjah|ajman|where do you|المناطق|الإمارات|أبوظبي|الشارقة|عجمان/.test(s) && !/airport|مطار/.test(s)) return this.bot(t("ch.areas"), this.menu());
      if (/toll|salik|parking|سالك|مواقف/.test(s)) return this.bot(t("policy.tolls"), this.menu());
      if (/driver|self.?drive|سائق/.test(s)) return this.bot(t("ch.driver"), this.menu());
      if (/hour|open|24|time|ساعات|مفتوح/.test(s) && !/\d+\s*(people|pax)/.test(s)) return this.bot(RW.claim("service247") ? t("ch.hours") : t("ch.hoursAsk"), this.menu());
      if (/airport|dxb|dwc|auh|shj|terminal|flight|مطار/.test(s)) {
        const n = num(s); if (!n) { this.pending = "airport"; return this.bot(t("ch.howMany")); }
        return this.airport(s, n);
      }
      if (/vehicle|bus|van|coach|seat|fit|group|people|pax|which|مركبة|حافلة|باص|مقعد|مجموعة|أشخاص/.test(s) || num(s)) {
        const n = num(s); if (!n) { this.pending = "vehicle"; return this.bot(t("ch.howMany")); }
        if (this.pending === "airport") { this.pending = null; return this.airport(s, n); }
        this.pending = null; return this.vehicle(n);
      }
      return this.bot(t("ch.fallback"), this.menu());
    },
    vehicle(n) {
      const r = RW.pricing.recommend(n, Math.round(n * 0.5), Math.round(n * 0.5)), o = r.options[0];
      if (!o) return this.bot(t("ch.tooMany"), this.menu());
      return this.bot(t("ch.vehicle", { n, v: o.ids.map(id => RW.vName(RW.fleetById(id))).join(" + "), s: o.seats, b: o.bags }), [{ label: t("ch.m.airport"), value: "airport " + n }, { label: t("ch.m.book"), value: "book" }]);
    },
    airport(s, n) {
      const ap = (s.match(/dxb|dwc|auh|shj/) || ["dxb"])[0].toUpperCase();
      const STOP = new Set(["dubai", "city", "international", "airport", "abu", "dhabi", "sharjah", "ajman", "zone", "free", "park", "area", "island"]);
      const score = l => { if (s.includes(l.name_ar)) return 9; if (new RegExp("\\b" + l.code.toLowerCase() + "\\b").test(s)) return 8; return l.name.toLowerCase().split(/[\s,()]+/).filter(w => w.length > 3 && !STOP.has(w) && s.includes(w)).length; };
      const dest = RW.landmarks.filter(l => l.kind !== "airport").map(l => [l, score(l)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).map(x => x[0])[0] || RW.lm("downtown");
      const r = RW.pricing.recommend(n, Math.round(n * 0.5), Math.round(n * 0.3));
      const q = RW.pricing.quote({ tripType: "airport", direction: "arrival", from: RW.cfg.airports[ap], to: dest.id, date: RW.time.addDays(RW.time.today(), 3), time: "12:00", pax: n, big: Math.round(n * 0.5), small: Math.round(n * 0.3), vehicles: r.best, extras: {} });
      const pre = { tripType: "airport", direction: "arrival", airport: ap, to: dest.id, pax: n, big: Math.round(n * 0.5), small: Math.round(n * 0.3) };
      return this.bot(t("ch.airport", { ap, d: RW.lmName(dest), n, v: r.best.map(id => RW.vName(RW.fleetById(id))).join(" + "), p: RW.money(q.total) }) + (q.sample ? "\n" + t("q.sampleShort") : "") + "\n" + t("ch.airportNote"), null, `<br><button class="btn sm" style="margin-top:8px" data-chatbook='${esc(JSON.stringify(pre))}'>${esc(t("ch.continue"))}</button>`);
    },
    fill(raw) {
      const S = this.slots, s = norm(raw);
      if (S.step === "type") { const k = RW.pricing.TRIP_TYPES.find(x => s.includes(x) || s === norm(t("tt." + x))) || (/airport|مطار/.test(s) ? "airport" : null); if (!k) return this.bot(t("ch.b.type")); S.tripType = k; S.step = "date"; return this.bot(t("ch.b.date"), [{ label: t("ch.tomorrow"), value: "tomorrow" }, { label: t("ch.in3"), value: RW.time.addDays(RW.time.today(), 3) }]); }
      if (S.step === "date") { let d = null; if (/tomorrow|غدا|غداً|بكرة/.test(s)) d = RW.time.addDays(RW.time.today(), 1); else if (/today|اليوم/.test(s)) d = RW.time.today(); else { const m = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/) || null, m2 = s.match(/(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{2,4}))?/); if (m) d = `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`; else if (m2) { const y = m2[3] ? (m2[3].length === 2 ? "20" + m2[3] : m2[3]) : RW.time.today().slice(0, 4); d = `${y}-${m2[2].padStart(2, "0")}-${m2[1].padStart(2, "0")}`; } }
        if (!d || d < RW.time.today()) return this.bot(t("ch.b.dateBad")); S.date = d; S.step = "time"; return this.bot(t("ch.b.time")); }
      if (S.step === "time") { const m = s.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|ص|م)?/); if (!m) return this.bot(t("ch.b.time")); let h = +m[1]; const mi = m[2] || "00"; if (/pm|م/.test(m[3] || "") && h < 12) h += 12; if (/am|ص/.test(m[3] || "") && h === 12) h = 0; if (h > 23) return this.bot(t("ch.b.time")); S.time = `${String(h).padStart(2, "0")}:${mi}`; S.step = "pax"; return this.bot(t("ch.howMany")); }
      if (S.step === "pax") { const n = num(s); if (!n) return this.bot(t("ch.howMany")); S.pax = n; S.step = "from"; return this.bot(S.tripType === "airport" ? t("ch.b.where") : t("ch.b.from")); }
      if (S.step === "from") { const l = RW.adapters.maps.search(raw)[0]; if (!l) return this.bot(t("ch.b.unknown")); S.place = l.id; S.step = "done";
        const pre = { tripType: S.tripType, date: S.date, time: S.time, pax: S.pax, big: Math.round(S.pax * 0.5), small: Math.round(S.pax * 0.5) };
        if (S.tripType === "airport") Object.assign(pre, { direction: "arrival", airport: "DXB", to: l.id }); else pre.from = l.id;
        const ids = RW.pricing.recommend(pre.pax, pre.big, pre.small).best; this.slots = null;
        return this.bot(t("ch.b.done", { tt: t("tt." + S.tripType), d: S.date, tm: S.time, n: S.pax, p: RW.lmName(l), v: ids.map(id => RW.vName(RW.fleetById(id))).join(" + ") }), null, `<br><button class="btn sm" style="margin-top:8px" data-chatbook='${esc(JSON.stringify(pre))}'>${esc(t("ch.continue"))}</button>`); }
    }
  };

  /* ======================= Guided tour (~90 s) ======================= */
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const T = RW.tour = {
    i: 0, on: false, paused: false, timer: null, bookingId: null,
    steps: [
      { k: 1, ms: 9000, run: () => { const now = RW.time.parts(Date.now()); const tonight = RW.time.toMs(now.date, "23:40") - Date.now() > 3.5 * 3.6e6; const date = tonight ? now.date : RW.time.addDays(now.date, 1);
          RW.booking.prefill({ tripType: "airport", direction: "arrival", airport: "DXB", flight: "EK 512", date, time: "23:40", to: "jbr", pickupNote: "Arrivals, Terminal 3", pax: 30, big: 4, small: 0 }, 2); go("book"); } },
      { k: 2, ms: 8000, run: () => RW.booking.go(3) },
      { k: 3, ms: 7000, run: () => { RW.booking.s.extras = { meetGreet: 1, water: 1 }; RW.booking.save(); RW.booking.go(4); } },
      { k: 4, ms: 10000, run: () => RW.booking.go(5) },
      { k: 5, ms: 12000, run: async () => { const s = RW.booking.s; s.customer = { name: "Tour Guest (sample)", phone: "050 123 4567", email: "tour.guest@example.com", company: "" }; s.payMethod = "deposit"; s.agree = true; RW.booking.go(6); await wait(2200); const b = await RW.booking.submit({ auto: true }); T.bookingId = b && b.id; } },
      { k: 6, ms: 8000, run: () => { RW.session = { role: "owner", name: "Muhammad Furqan" }; try { sessionStorage.setItem("rw1.ops", JSON.stringify(RW.session)); } catch (e) {} RW.ops.tab = "today"; go("ops"); } },
      { k: 7, ms: 10000, run: async () => { const b = RW.store.get("bookings", T.bookingId); if (!b) return; RW.ops.openDrawer(b.id); await wait(1500);
          const unit = RW.store.list("units").find(u => u.vehicleId === "coaster"); const drv = RW.store.list("drivers").find(d => d.licenceExpiry >= RW.time.today() && !RW.bookings.conflicts(b, [{ unitId: unit.id, driverId: d.id }]).length);
          RW.ops._draft = { id: b.id, a: [{ unitId: unit.id, driverId: drv ? drv.id : "" }] }; RW.ops.openDrawer(b.id, true); await wait(2000);
          if (!RW.bookings.conflicts(b, RW.ops._draft.a).length && drv) { await RW.bookings.assign(b, RW.ops._draft.a, false); RW.ops._draft = null; RW.ops.openDrawer(b.id, true); RW.toast(t("ops.assigned"), "ok"); } } },
      { k: 8, ms: 11000, run: async () => { RW.ops.closeDrawer(); const b = RW.store.get("bookings", T.bookingId); if (b) { await RW.bookings.setStatus(b, "enroute", "Tour: driver on the way"); RW.track.setId(b.id); } go("track"); } },
      { k: 9, ms: 0, run: () => {} }
    ],
    start() { if (this.on) return; this.on = true; this.i = 0; this.paused = false; RW.chat.toggle(false); this.step(); },
    async step() {
      clearTimeout(this.timer); const s = this.steps[this.i]; if (!s) return this.stop();
      this.cap(s); try { await s.run(); } catch (e) { console.error(e); }
      if (s.ms && !this.paused) this.timer = setTimeout(() => this.next(), s.ms);
    },
    next() { if (!this.on) return; this.i++; if (this.i >= this.steps.length) return this.stop(); this.step(); },
    stop() { this.on = false; clearTimeout(this.timer); const c = $("#tourcap"); c && c.remove(); },
    cap(s) {
      let c = $("#tourcap"); if (!c) { c = document.createElement("div"); c.id = "tourcap"; c.className = "tourcap"; c.setAttribute("role", "status"); c.setAttribute("aria-live", "polite"); document.body.appendChild(c); }
      const last = this.i === this.steps.length - 1;
      c.innerHTML = `<div class="prog"><i style="width:${((this.i + 1) / this.steps.length * 100).toFixed(0)}%"></i></div><b>${esc(t("tour.s" + s.k + ".t"))}</b><p>${esc(t("tour.s" + s.k + ".p"))}</p>${last ? `<div style="margin:4px 0 12px">${RW.builtBy("chip")}</div>` : ""}
        <div class="row">${last ? `<a class="btn sm" href="#before-after">${esc(t("nav.ba"))}</a><button class="btn ghost sm" data-tx>${esc(t("close"))}</button>` : `<button class="btn sm" data-tn>${esc(t("next"))}</button><button class="btn ghost sm" data-tp>${esc(this.paused ? t("tour.resume") : t("tour.pause"))}</button><button class="linkbtn" data-tx>${esc(t("tour.exit"))}</button>`}</div>`;
      const n = $("[data-tn]", c); n && (n.onclick = () => this.next());
      const p = $("[data-tp]", c); p && (p.onclick = () => { this.paused = !this.paused; if (this.paused) clearTimeout(this.timer); else this.timer = setTimeout(() => this.next(), 3000); this.cap(s); });
      $$("[data-tx]", c).forEach(x => x.onclick = () => this.stop());
    }
  };
  function go(h) { if (location.hash === "#" + h) RW.router.render(); else location.hash = h; }

  /* floating controls */
  RW.floating = () => {
    const ops = RW.router.current === "ops";
    $("#tourfab").innerHTML = `${RW.icon("plane")}<span>${esc(t("tour.btn"))}</span>`;
    $("#chatfab").hidden = ops; $("#tourfab").classList.toggle("right", ops); $("#chatfab").setAttribute("aria-label", t("ch.open"));
    if (ops && A.open) A.toggle(false);
    $("#chathead").innerHTML = `${RW.mark()}<div><b>${esc(t("ch.title"))}</b><small>${esc(t("ch.sub"))}</small></div><button class="modal-x" style="position:static;margin-inline-start:auto" data-chatx aria-label="${esc(t("close"))}">×</button>`;
    $("#chatin").placeholder = t("ch.ph"); $("#chatsend").textContent = t("ch.send");
    $("[data-chatx]").onclick = () => A.toggle(false);
  };
  document.addEventListener("click", e => { if (e.target.closest("[data-tour]")) T.start(); });
  RW.initFloating = () => {
    $("#tourfab").onclick = () => T.on ? T.stop() : T.start();
    $("#chatfab").onclick = () => A.toggle();
    $("#chatform").addEventListener("submit", e => { e.preventDefault(); const i = $("#chatin"), v = i.value.trim(); if (!v) return; i.value = ""; A.send(v); });
  };
})(window.RW);

/* main.js · boot: open the store (seeds sample data on first run), then route */
(function (RW) {
  const boot = async () => {
    try { await RW.store.ready(); }
    catch (e) { console.error(e); RW.store = RW.localStore; await RW.store.ready(); RW.toast("Live database unavailable; running in local preview mode.", "bad"); }
    RW.initFloating();
    window.addEventListener("hashchange", () => RW.router.render());
    RW.router.render();
    const l = document.getElementById("boot"); l && l.remove();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", boot) : boot();
})(window.RW);

document.addEventListener('click',function(e){if(e.target&&e.target.id==='skip'){var m=document.getElementById('main')||document.getElementById('omain');m&&m.focus();}});
