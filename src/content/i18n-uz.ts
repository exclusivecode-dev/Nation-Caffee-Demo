import type { UiStrings } from "./i18n";

/**
 * Uzbek dictionary — mirrors the EN shape exactly (keys, nesting, array
 * lengths and function signatures), enforced at type level by `UiStrings`.
 *
 * Orthography: Latin script, oʻ / gʻ = U+02BB (modifier letter turned
 * comma), glottal ʼ = U+02BC (taʼm, eʼlon, maʼno). International coffee
 * vocabulary (espresso, cappuccino, raf, V60, filter, batch, pour over,
 * signature, cold brew) is kept as loanwords — as spoken in the Tashkent
 * specialty scene. Brand name, phone numbers and proper names untouched.
 */
export const uz: UiStrings = {
  docTitle: "Coffee Nation — Toshkentda qovuriladigan specialty kofe",

  langSwitch: {
    label: "Til",
    en: "EN",
    ru: "РУ",
    uz: "UZ",
  },

  nav: {
    labels: {
      coffee: "Kofe",
      "find-your-cup": "Oʻz chashkangiz",
      "bean-to-cup": "Hunar",
      roastery: "Don",
      space: "Makon",
      reviews: "Sharhlar",
      story: "Hikoya",
      learn: "Master-klasslar",
      wholesale: "Ulgurji",
      faq: "Savollar",
      visit: "Tashrif",
    },
    planVisit: "Tashrif buyuring",
    sheetTagline: "Toshkent · hunar asosida",
    menuOpenAria: "Menyuni ochish",
    callAria: (phone: string) => `Coffee Nation raqamiga qoʻngʻiroq qiling: ${phone}`,
    phoneNote: "Afrosiab 14/1",
  },

  hero: {
    kicker: "Toshkent · specialty kofe qovurxonasi va kofey",
    titlePre: "Kashf qilishga arziydigan ",
    titleEm: "kofe",
    sub: "Afrosiab koʻchasida kichik partiyalarda qovuriladi. Sekin tonglar, uzoq suhbatlar va yangi taʼmlarga och didlar uchun yaratilgan zalda quyiladi.",
    ctaPrimary: "Kofeni koʻring",
    ctaSecondary: "Coffee Nation bilan tanishing",
    scrollHint: "Toʻliq hikoyani koʻrish uchun pastga suring",
    daysMonSat: "Du–Sh",
    daysSun: "Yak",
    greeting: {
      morning: "Toshkentdan xayrli tong",
      afternoon: "Toshkentdan xayrli kun",
      evening: "Toshkentdan xayrli kech",
      night: "Uyqu kelmayaptimi? Espresso mashinasi ham",
    },
  },

  film: {
    kicker: "Harakatdagi zal",
    titlePre: "Uch qisqa kadr — ",
    titleEm: "zaldan",
    titlePost: ".",
    lede: "Coffee Nation ichida suratga olingan — quyish, javonlar, burchakdagi divan. Pastga suring — film siz bilan birga ijro boʻladi.",
    scrollHint: "Ijro uchun suring",
    chapters: [
      {
        label: "01 · Quyish",
        caption: "Brew-baradan filtr kofe uy chashkasiga quyiladi.",
      },
      {
        label: "02 · Javonlar",
        caption: "Kitoblar, sariq devorlar va uzun yogʻoch stol.",
      },
      {
        label: "03 · Burchak",
        caption: "Peshinliklar choʻzilib ketadigan divan burchagi.",
      },
    ],
    filmNote: "Kofeyda suratga olingan · ovozsiz",
    endNote: "Bu — zal. Qolgani — taʼm.",
  },

  reviews: {
    kicker: "Sharhlar",
    titlePre: "Mehmonlar nima ",
    titleEm: "yozadi",
    titlePost: ".",
    lede: "Kofeyning Google Maps sahifasidagi haqiqiy sharhlar — yozilganidek keltiriladi, faqat uzunligi boʻyicha biroz qisqartirilgan.",
    sourceLabel: "Google Maps sharhlari",
    viewOnGoogle: "Google Mapsda ochish",
  },

  coffee: {
    kicker: "Kofe",
    titlePre: "Chashkadan ",
    titleEm: "boshlang",
    titlePost: ".",
    lede: "Espresso klassikasi, sekin filtr usullari, sovuq aralashmalar va doimiylar yana-qayta qaytib keladigan bitta sitrusli signature. Bu — doska: bar orqasida osilib turganiga oʻxshab, koʻp-kam shunday.",
    filters: {
      all: "Hammasi",
      espresso: "Espresso",
      filter: "Filtr",
      cold: "Sovuq",
      signature: "Signature",
      "non-coffee": "Kofe emas",
      dessert: "Desert",
    },
    blurbs: {
      all: "Butun doska — kayfiyatingiz allaqachon maʼlum boʻlsa, chapdan tanlab oling.",
      espresso: "Uy qovurmasining yadrosi — qisqa va halol quyiladi.",
      filter: "Aytadigan gapi bor donlar uchun sekin usullar.",
      cold: "Toshkent peshinlari uchun sovuq aralashmalar.",
      signature: "Barning eksperimental tomoni.",
      "non-coffee": "Stol narigisida oʻtirib kakaoga buyurtma beradigan odam uchun.",
      dessert: "Chashkani yakunlash uchun mayda bir narsa.",
    },
    searchPlaceholder: "Menyudan qidiring — «latte», «tonik»…",
    searchLabel: "Menyudan qidirish",
    clearSearch: "Qidiruvni tozalash",
    save: "Podnosga saqlash",
    saved: "Podnosda",
    saveAria: (name: string) => `«${name}»ni podnosga saqlash`,
    savedAria: (name: string) => `«${name}» podnosda — olib tashlash`,
    savedNote: "Saqlandi. Hammasi haqida birdaniga soʻrash uchun podnosni oching (pastda, chapda).",
    resultsFound: (n: number) => `Topildi: ${n}`,
    emptyState: "Bunga mos hech narsa yoʻq — boshqa soʻz yoki toifa bilan urinib koʻring.",
    emptyFilter: "Bu javonda hozircha boʻsh — boshqa toifani sinab koʻring.",
    priceNote:
      "Narxlar ochiq roʻyxatlardan toʻplangan (2024–2025) — joriy narxni zalda tasdiqlab oling.",
    askInStore: "Zalda soʻrang",
    priceK: (k: number) => `${k} ming soʻm`,
    signatureChip: "Signature",
    verifiedBadge: "tasdiqlangan roʻyxat",
    verifiedTitle:
      "Nomi, hajmi va narxi ochiq roʻyxatlarda tasdiqlangan (2024–2025)",
    detailsAria: (name: string) => `Batafsil: ${name}`,
    dialog: {
      priceLabel: "Narx",
      volumeLabel: "Hajm",
      categoryLabel: "Toifa",
      findSimilar: "Oʻxshash chashka toping",
      askCta: "Bu ichimlik haqida soʻrang",
      askMessage: (name: string) =>
        `Assalomu alaykum! «${name}» haqida soʻrashim kerak — hozirgi narx va mavjudligini aytsangiz, iltimos.`,
    },
  },

  fyc: {
    kicker: "Oʻz chashkangizni toping",
    titlePre: "Aniq bilmayapsizmi? Bar sizni ",
    titleEm: "oʻqib koʻrsin",
    titlePost: ".",
    lede: "Uch kichkina savol. Dvigatelimiz javoblaringizni haqiqiy menyu bilan solishtiradi — barista yuzingizga bir qarab yoʻl koʻrsatganidek.",
    bullets: [
      "Haqiqiy menyu asosida qurilgan — marketing hiylasi emas",
      "Kuchi, sut va harorat haqida halol",
      "Har bir javob faqat brauzeringiz sessiyasida qoladi",
    ],
    stepOf: (step: string, total: string) => `${step}-qadam / ${total}`,
    tasteQuestion: "Chashka qaysi tomonga ogʻish qilsin?",
    tastes: {
      chocolate: { label: "Boy va shokoladli", hint: "Kakao, yongʻoq, yumaloq tana" },
      fruity: { label: "Mevali va yorqin", hint: "Rezavorlar, sitrus, uchqun" },
      floral: { label: "Gulli va nozik", hint: "Jasmin, asal, choyga oʻxshash" },
      sweet: { label: "Shirin va muvozanatli", hint: "Karamel, mayin, oson" },
      experimental: { label: "Odatdan tashqari bir narsa", hint: "Meni hayron qiling — qiziquvchanman" },
    },
    brewQuestion: "Qanday tayyorlanishini yoqtirasiz?",
    brews: {
      espresso: { label: "Espresso asosida", hint: "Bardagi kofe mashinasi" },
      filter: { label: "Filtr / batch", hint: "Kattaroq idishda damlanadi" },
      frenchpress: { label: "French press", hint: "Botirib damlanadi, toʻla tanali" },
      pourover: { label: "Pour over", hint: "Bitta sekin chashka" },
      any: { label: "Farqi yoʻq", hint: "Usul emas, taʼm hal qiladi" },
    },
    finalQuestion: "Oxirgi ikkita narsa.",
    milkQuestion: "Sutga qanday qarasiz?",
    milkYes: "Sut boʻlsin",
    milkNo: "Qora, iltimos",
    tempQuestion: "Harorat?",
    tempHot: "Issigʻi mayli",
    tempCold: "Sovuq bir narsa",
    back: "Orqaga",
    continue: "Davom etish",
    findCta: "Chashkamni toping",
    loadingTitle: "Qovurish jurnallari oʻqilmoqda…",
    loadingSub: "Javoblaringiz menyuga solishtirilmoqda.",
    error:
      "Taʼm tizimi javob bermadi. Ulanishni tekshirib, yana urinib koʻring — yoki shunchaki bardan soʻrang, bu oʻyinni yaxshi koʻramiz.",
    yourMatch: "Sizning mosligingiz",
    startOver: "Qaytadan boshlash",
    topMatch: (score: string) => `Eng yaxshi moslik · ${score} ball`,
    metaTemp: { cold: "Sovuq", hot: "Issiq", either: "Issiq yoki sovuq" },
    metaMilk: { with: "Sutli", either: "Sut ixtiyoriy", without: "Sutsiz" },
    intensity: ["Juda mayin", "Mayin", "Oʻrtacha", "Kuchli", "Juda kuchli"],
    comeTaste: "Kelib tatib koʻring",
    seeBoard: "Toʻliq doskani koʻring",
    copyMyMatch: "Mosligimni nusxalash",
    copied: "Nusxalandi — barda koʻrishamiz",
    copyLink: "Havolani nusxalash",
    linkCopied: "Havola nusxalandi — natijalar ham birga",
    saveMatch: "Mosligimni saqlash",
    savedMatch: "Podnosda",
    alsoWorth: "Yana tatib koʻrishga arziydi",
    profileTitle: "Uning haqiqiy taʼm profili",
    profileHint:
      "Dvigatel solishtirgan oʻsha raqamlar — toʻgʻridan-toʻgʻri doska maʼlumotlar toʻplamidan.",
    yourPick: "sizning tanlovingiz",
    copyText: (name: string, tagline: string, alternates: string) =>
      [
        `Coffee Nationdagi mosligim: ${name} — ${tagline}.`,
        alternates ? `Yana tatib koʻrishga arziydi: ${alternates}.` : "",
        `Oʻzingiznikini toping: Coffee Nation, Afrosiab 14/1, Toshkent ☕`,
      ]
        .filter(Boolean)
        .join(" "),
  },

  btc: {
    kicker: "Dondan chashkaga",
    titlePre: "Besh qadam. ",
    titleEm: "Nol qisqa yoʻl.",
    lede: "Yashil don bilan qoʻlingizdagi chashka orasidagi masofa — butun hunar shu masofada. Coffee Nation uni qanday bosib oʻtadi — har kuni, aynan shu tartibda.",
    stages: {
      "01": {
        title: "Tanlov",
        heading: "Did bilan tanlangan yashil kofe",
        body: "Lotlarni sekin tanlaymiz — tatib koʻramiz, solishtiramiz, bahslashamiz — hech qachon narx roʻyxatidan buyurtma qilmaymiz. Yangi hosil oldingisiga oʻxshab taʼm bermasa, buni ochiq aytamiz va tuzatamiz.",
      },
      "02": {
        title: "Qovurish",
        heading: "Kichik partiyalar, halol profillar",
        body: "Qovurishni oʻzimiz bajaramiz — jarayon oʻrtasida toʻgʻrilashga yetadigan darajada kichik partiyalarda. Har bir profil barabandagi lot atrofida chiziladi — belgilangan raqam atrofida emas.",
      },
      "03": {
        title: "Maydalash",
        heading: "Usulga mos maydalash",
        body: "Espresso, moka, press, pour over — maydalash darajasi hamma narsani hal qiladi. Uyga don olib ketsangiz, aynan qanday tayyorlayotganingizga moslab maydalab beramiz.",
      },
      "04": {
        title: "Damash",
        heading: "Har kuni sozlanadigan retseptlar",
        body: "Har tong bir xil boshlanadi: sozlash, tatib koʻrish, tuzatish. Bar grammlar va soniyalarda yozilgan retseptlar asosida ishlaydi — shuning uchun chashkangiz seshanbadagi taʼmini shanbadagidek saqlaydi.",
      },
      "05": {
        title: "Chashka",
        heading: "Va keyin — asl maqsad",
        body: "Butun bu hunar bitta jim lahza uchun mavjud: birinchi yutum. Iliq chashka, toʻgʻri zal, shoshilinchlik yoʻq. Bu qism esa boshidanoq rejaning oʻzi boʻlgan.",
      },
    },
  },

  roastery: {
    kicker: "Qovurxona va doʻkon",
    titlePre: "Qovurmani uyga ",
    titleEm: "olib boring",
    titlePost: ".",
    lede: "Barda quyadigan hamma narsamizni eshikdan olib chiqib ketishingiz mumkin — usulingizga mos maydalangan don, javondan damlash jihozlari va ikkalasiga ham bepul qoʻshiladigan maslahat.",
    bannerKicker: "Qovurxona · bar bilan bir zalda",
    principles: [
      {
        title: "Kichik partiyalar",
        body: "Oʻz qovurxonamizda, har bir qovurishni tatib toʻgʻrilashga yetadigan darajada kichik partiyalarda.",
      },
      {
        title: "Buyurtmaga maydalash",
        body: "Uy uchun don oling — aynan usulingizga moslab maydalab beramiz: espresso, moka, press, pour over.",
      },
      {
        title: "Yangilanib turuvchi qovurish",
        body: "Batch va filtr tanlovi yangi lotlar kelgani sari oʻzgaradi. Bu hafta barda nima borini soʻrang.",
      },
    ],
    filters: { all: "Hammasi", beans: "Don", equipment: "Jihozlar" },
    productTypeAria: "Mahsulot turi",
    grindLegend: "Maydalashni tanlang",
    grinds: {
      whole: "Butun don",
      espresso: "Espresso uchun",
      filter: "Filtr uchun",
      press: "French press uchun",
      moka: "Moka uchun",
    },
    askAboutThis: "Bu haqida soʻrang",
    shopNote:
      "Assortiment qovurish jadvali bilan yangilanadi. Joriy kelib chiqish joylari va narxlar doʻkonda yoki telefon orqali tasdiqlanadi.",
    askBeans: (name: string, grind: string) =>
      `Assalomu alaykum! «${name}» haqida soʻrashim kerak — ${grind.toLowerCase()}. Hozirgi narx va mavjudlik, iltimos.`,
    askOther: (name: string, availability: string) =>
      `Assalomu alaykum! «${name}» (${availability.toLowerCase()}) haqida soʻrashim kerak — hozirgi narx va mavjudlik, iltimos.`,
  },

  space: {
    kicker: "Makon",
    titlePre: "Sizni ",
    titleEm: "ushlab qoladigan",
    titlePost: " zal.",
    lede: "Katta yorugʻlik ostidagi yogʻoch stollar, chin oʻqiladigan kitob javonlari, egasi borligi ochiq koʻrinadigan oʻsimliklar. Odamlar yaxshi ichish uchun keladi — va oʻylash, suhbatlashish, dars qilish yoki mutlaqo hech narsa qilmaslik uchun qoladi.",
    quoteSource: "— jamoa bu joyni Instagramʼda shunday tasvirlaydi",
    moods: [
      {
        title: "Bir narsa oʻqing",
        body: "Devor oldidagi kitob javonlari — oʻqiganingizni qaytarib keling, birini almashtiring yoki boshqaning kitobida butun kunduzni yoʻqotib qoʻying.",
      },
      {
        title: "Tinch ishlang",
        body: "Noutbuklarni xursand qiladigan stollar, qoʻl yetadigan joydagi rozetkalar va muddatlarni tushunadigan kofe qoʻshimchalari.",
      },
      {
        title: "Oʻsimliklar yonida oʻtiring",
        body: "Yorugʻlik tushgan joyning hammasida yashillik. Halol gap — u zal akustikasini oʻzgartiradi.",
      },
      {
        title: "Tanish boʻlmaganlar bilan gaplashing",
        body: "Bar stollarga yaqin. Kofe savollari haqiqiy javob oladi, javoblar esa suhbatga aylanadi.",
      },
    ],
  },

  story: {
    kicker: "Bizning hikoyamiz",
    titlePre: "Hammasi bir ",
    titleEm: "savoldan",
    titlePost: " boshlandi.",
    lede: "Coffee Nation kengash xonasida loyihalanmagan. U yaxshi kofe oʻsgandek oʻsdi — sekin, eʼtibor bilan, bir vaqtda bitta halol qaror bilan.",
    figcaption:
      "Qovurxonada tatib koʻrishlar — har bir qovurish qarori shu yerda bahs bilan qabul qilinadi.",
    signalsNote:
      "Yuqoridagi raqamlar haqiqiy va sanalangan. Biz statistika yonida manba turishiga ishonamiz.",
  },

  learn: {
    kicker: "Master-klasslar",
    titlePre: "Kofe — bu mahorat. ",
    titleEm: "Biznikidan foydalaning.",
    intro:
      "Master-klasslar bizda haftaning odatiy qismi — shunchaki qiziquvchilar uchun ham, tirikchilik uchun shot tayyorlaydiganlar uchun ham. Quyidagi formatlar haqiqiy; sanalar Instagramʼda eʼlon qilinadi.",
    eventSlot: "Keyingi sanalar: Instagramʼda eʼlon qilinadi — har bir guruhdagi joylar cheklangan.",
    askDates: "Sanalar haqida soʻrang",
    cta: "Sanalar va joylar Instagramʼda eʼlon qilinadi — yoki shunchaki soʻrang, nimalar kutayotganini aytib beramiz.",
    lexiconKicker: "Kofe leksikoni",
    lexiconTitle: "Barda eshitadigan soʻzlar",
    lexiconHint: "Aylantirish uchun kartani bosing",
    brew: {
      kicker: "Damlash matematikasi",
      title: "Chashkangizni uyda sozlang",
      intro:
        "Sohada qabul qilingan boshlangʻich nisbatlar — bar har tong sozlanadigan oʻsha arifmetika. Torting, tatib koʻring, tuzatib koʻring, takrorlang.",
      methodLabel: "Usul",
      sliderWater: "Damlash uchun suv",
      sliderDose: "Savatchadagi kofe",
      coffeeOut: "Kofe",
      waterOut: "Suv",
      yieldOut: "Chiqim",
      grindOut: "Maydalash",
      timeOut: "Vaqt",
      tempOut: "Suv harorati",
      cupsOut: (n: number) => `≈ ${n} chashka (250 ml)`,
      doubleShot: "≈ 1 double shot",
      disclaimer:
        "Umumiy boshlangʻich nuqtalar, buyruqlar emas — har don oʻzicha olinadi. Bar oʻz retseptlarini har kuni qaytadan sozlaydi.",
      methods: {
        "pour-over": {
          label: "Pour over (V60)",
          grind: "Oʻrtacha-nozik",
          time: "3 – 3,5 daqiqa",
          temp: "92 – 96 °C",
          note: "Kofe vaznining ikki barobarida suv bilan bloom qiling, soʻngra sekin spirallar bilan quying.",
        },
        "french-press": {
          label: "French press",
          grind: "Yirik",
          time: "4 daqiqa",
          temp: "92 – 96 °C",
          note: "Toʻrtinchi daqiqada poʻstini buzib, koʻpikni olib tashlang, kutib turing va quying.",
        },
        espresso: {
          label: "Espresso",
          grind: "Nozik",
          time: "25 – 30 soniya",
          temp: "92 – 94 °C",
          note: "1:2 qoidasi: 18 g kiradi, 36 g chiqadi — yarim daqiqadan kamroq vaqtda.",
        },
        moka: {
          label: "Moka pot",
          grind: "Nozik-oʻrtacha",
          time: "4 – 5 daqiqa",
          temp: "Qaynashdan ozgina keyin",
          note: "Klapangacha toʻldiring, olovni oʻrtachada tuting va biroz ertaroq olib qoʻying.",
        },
        "cold-brew": {
          label: "Cold brew",
          grind: "Juda yirik",
          time: "12 – 16 soat",
          temp: "Sovuq, muzlatgichda",
          note: "Sovuqda damlab, seldan oʻtkazing, 1:1 nisbatda suyultiring va muz ustidan quying.",
        },
      },
    },
    audiences: {
      curious: "Qiziquvchilar uchun",
      "home barista": "Uy baristalari",
      professional: "Professionallar",
    },
    difficulties: {
      "First cup": "Birinchi chashka",
      "Getting serious": "Chuqurroq",
      Professional: "Professional",
    },
    askMessage: (title: string) =>
      `Assalomu alaykum! Keyingi «${title}» master-klassi haqida bilmoqchiman — sanalar, joylar va narx, iltimos.`,
  },

  wholesale: {
    kicker: "Ulgurji",
    titlePre: "Sizning baringiz, ",
    titleEm: "bizning qovurmamiz",
    titlePost: ".",
    intro:
      "Toshkent boʻylab kofeylar, restoranlar va ofislarga qovurilgan kofe, jihozlar boʻyicha bilim va barista tayyorgarligini yetkazib beramiz.",
    audiences: ["Kofeylar", "Restoranlar", "Ofislar", "Mehmonxonalar va mehmondoʻstlik"],
    howItWorks: "Qanday ishlaydi",
    quote: "«Ish vaqtida javob beramiz.»",
    quoteSub: "Shoshilinch ish bormi? Toʻgʻridan-toʻgʻri barga qoʻngʻiroq qiling — telefonni odam koʻtaradi, menyu emas.",
    formKicker: "Ulgurji soʻrov",
    formTitle: "Biznesingiz haqida ayting.",
    businessTypes: {
      cafe: "Kofey",
      restaurant: "Restoran",
      office: "Ofis",
      hotel: "Mehmonxona / mehmondoʻstlik",
      other: "Boshqa",
    },
    volumes: {
      "under-10kg": "Oyiga 10 kg dan kam",
      "10-50kg": "Oyiga 10 – 50 kg",
      "50-100kg": "Oyiga 50 – 100 kg",
      "over-100kg": "Oyiga 100 kg dan koʻp",
      "not-sure": "Hali bilmaymiz",
    },
    typePlaceholder: "Birini tanlang",
    volumePlaceholder: "Taxminan qancha kofe?",
    businessLabel: "Biznes turi",
    volumeLabel: "Kutilayotgan hajm",
    interestsQuestion: "Sizni nima qiziqtiradi?",
    interests: {
      beans: "Don",
      grinding: "Maydalash",
      equipment: "Jihozlar",
      training: "Oʻqitish",
      "barista-support": "Barista yordami",
    },
    aboutSetupLabel: "Jihozingiz haqida",
    aboutSetupPh:
      "Mashinalaringiz, kuniga necha chashka, hozir nima quyayotganingiz — istalgan tafsilot yordam beradi.",
    directNote: "Toʻgʻridan-toʻgʻri qovurxona pochtasiga tushadi — kol-markazlar aralashmaydi.",
    sendCta: "Soʻrovni yuborish",
    successTitle: "Soʻrov qabul qilindi.",
    successBody:
      "Rahmat — soʻrov bizning daftarda. Ish vaqtida, odatda kun ichida javob kutishingiz mumkin. Tezroq boʻlishini xohlaysizmi? Toʻgʻridan-toʻgʻri barga qoʻngʻiroq qiling.",
  },

  faq: {
    kicker: "Bilish foydali",
    titlePre: "Odamlar haqiqatan ",
    titleEm: "soʻraydigan",
    titlePost: " savollar.",
    lede: "Har kuni bar oldida beradigan javoblarimizning qisqa versiyasi. Yetishmayotgan narsa boʻlsa — qoʻngʻiroq qiling, direktga yozing yoki quyidagi formadan foydalaning.",
  },

  visit: {
    kicker: "Tashrif",
    titlePre: "Qanday boʻlsangiz, shunday keling. ",
    titleEm: "Kofe bilan keting.",
    lede: "Bitta manzil, bitta zal, bitta qovurxona. Sobiq «Rossiya» mehmonxonasi orqasida, Oybek metrosidan piyoda ozgina yurish — tongda qovurish hidini qidiring.",
    addressLabel: "Manzil",
    hoursLabel: "Ish vaqti",
    days: {
      "Monday — Saturday": "Dushanba — shanba",
      Sunday: "Yakshanba",
    },
    callUs: "Qoʻngʻiroq qiling",
    faster: "Har qanday formadan tezroq",
    dmsOpen: "Direkt ish vaqtida ochiq",
    localTimeLabel: "Toshkentdagi mahalliy vaqt",
    todayChip: "Bugun",
    transitNote: (transit: string) => transit,
  },

  contact: {
    kicker: "Aloqa",
    titlePre: "Bizga yozing. ",
    titleEm: "Biz haqiqatan oʻqiymiz.",
    lede: "Donlar haqidagi savol, tadbir gʻoyasi, hamkorlik yoki baristaga shunchaki minnatdorchilik xati — hammasi bir xil eʼtiborli pochta qutisiga tushadi.",
    whatsThis: "Bu nima haqida?",
    topics: {
      general: "Umumiy",
      wholesale: "Ulgurji",
      events: "Tadbirlar va master-klasslar",
      collaboration: "Hamkorlik",
      shop: "Kofe va doʻkon",
    },
    sendCta: "Xabarni yuborish",
    successTitle: "Xabar yuborildi.",
    successBody:
      "Rahmat — u bizning daftarda, ish vaqtida odatda kun ichida javob beramiz. Shoshilinch boʻlsa, telefon tezroq ishlaydi.",
  },

  forms: {
    nameLabel: "Ismingiz",
    namePh: "Sizga qanday murojaat qilaylik?",
    namePhShort: "Marat",
    emailLabel: "Email",
    businessEmailPh: "you@business.uz",
    phoneLabel: "Telefon",
    phonePh: "+998 … (agar qayta qoʻngʻiroq qilishimizni istasangiz)",
    phonePhShort: "+998 …",
    messageLabel: "Xabar",
    messagePh: "Erkin yozing — biz hamma narsani oʻqiymiz.",
    businessNameLabel: "Biznes nomi",
    businessNamePh: "Burchakdagi kofey",
    consent:
      "Jamoa menga javob bera olishi uchun bu murojaat va aloqa maʼlumotlarim saqlanishiga roziman. Uchinchi shaxslarga hech narsa uzatilmaydi.",
    optional: "ixtiyoriy",
    sending: "Yuborilmoqda…",
    sendAnother: "Yana bir xabar yuborish",
    topError: "Bir nechta maydonga eʼtibor kerak — pastdagi belgilarni koʻring.",
    networkError:
      "Tarmoq muammosi — xabaringiz binodan chiqib ketmadi. Yana urinib koʻring yoki bizga qoʻngʻiroq qiling.",
    genericError: "Xatolik yuz berdi. Iltimos, yana urinib koʻring.",
    responseNote: "Ish vaqtida javob beramiz — odatda kun ichida.",
  },

  status: {
    openShort: "Hozir ochiq",
    closedShort: "Yopiq",
    open: (time: string) => `Hozir ochiq — ${time} da yopiladi`,
    closingSoon: (time: string) => `Hozir ochiq — oxirgi quyish ${time} dan oldin`,
    opensToday: (time: string) => `Bugun ${time} da ochilamiz`,
    opensTomorrow: (time: string) => `Ertaga ${time} da ochilamiz`,
    title: "Eʼlon qilingan ish vaqtidan hisoblangan · Asia/Tashkent",
  },

  footer: {
    explore: "Koʻrib chiqish",
    hours: "Ish vaqti",
    findUs: "Bizni toping",
    yandexLink: "Yandex Mapsda ochish",
    builtLine: "Konsepsiya v1 · Toshkentda gʻamxoʻrlik bilan yaratilgan",
    colophon: "Fraunces, Inter va JetBrains Mono shriftlarida terilgan · foto va video —Coffee Nationʼning oʻzi",
    aboutLine:
      "Toshkentda qovurilgan specialty kofe. Kofe tajribalari va bahramandlik uchun sizning ideal joyingiz — Afrosiab koʻchasi, 14/1.",
    conceptShort: "Mustaqil dizayn konsepsiyasi — rasmiy sayt emas.",
  },

  tray: {
    label: "Podnosingiz",
    openAria: (n: number) =>
      n === 1 ? "Podnosingiz — 1 ta saqlangan narsa" : `Podnosingiz — saqlangan narsalar: ${n}`,
    emptyTitle: "Podnosda hozircha hech narsa yoʻq",
    emptyBody:
      "Doskadagi istalgan ichimlik, quiz mosligi yoki bir qop don ustidagi xatchoʻpni bosing — ular shu yerda toʻplanadi, shunda bitta xabar bilan hammasi haqida soʻrashingiz mumkin.",
    removeAria: (name: string) => `«${name}»ni podnosdan olib tashlash`,
    askAll: "Bularning hammasi haqida soʻrang",
    askMessage: (names: string) =>
      `Assalomu alaykum! Bular haqida soʻrashim kerak: ${names} — mavjudlik va hozirgi narxlar, iltimos.`,
    clear: "Podnosni boʻshatish",
    countLine: (n: number) =>
      n === 1 ? "1 ta narsa ajratib qoʻyilgan" : `Ajratib qoʻyilganlar: ${n}`,
  },

  concept: {
    trigger: "Bu konsepsiya haqida",
    title: "Bu konsepsiya haqida",
    intro:
      "Bu sayt — namoyish maqsadida yaratilgan mustaqil dizayn konsepsiyasi. Bu Coffee Nationning rasmiy sayti emas, hech qanday hamkorlik yoki maʼqullanish nazarda tutilmagan. Sayt taklif sifatida yaratilgan: «Coffee Nation uchun yanada chuqur his qilinadigan raqamli tajriba qanday koʻrinishi mumkin edi».",
    imagery: {
      kicker: "Tasvirlar",
      body: "Saytdagi foto va videolar Coffee Nation tomonidan taqdim etilgan — makon, ichimliklar va menuning haqiqiy kadrlari, asl formatlarida. Keyinchalik ular professional suratga almashtirilishi mumkin.",
    },
    facts: {
      kicker: "Faktlar va narxlar",
      body: "Manzil, telefon, ish vaqti, ijtimoiy tarmoq profillari va menyu pozitsiyalari ochiq roʻyxatlar hamda biznesning oʻz profillaridan (2024–2025) yigʻilgan. Narxlar taxminiy va shunday belgilangan. Hech qanday sharh, mukofot yoki statistika oʻylab topilmagan.",
    },
    custom: {
      kicker: "Moslashtirish",
      body: "Menyu, mahsulotlar, hikoya, aloqa maʼlumotlari, ranglar va tasvirlar yagona tuzilgan kontent qatlamida yashaydi — butun saytni qayta loyihalamasdan qayta boʻyash yoki yangilash mumkin.",
    },
  },

  mobileBar: {
    label: "Tezkor amallar",
    findCup: "Chashkani toping",
    call: "Qoʻngʻiroq",
    map: "Xarita",
  },

  a11y: {
    skipToContent: "Kontentga oʻtish",
    backToTop: "Yuqoriga qaytish",
    printMenu: "Menyuni chop etish",
  },
};
