export type FontCategory =
  | "arabic_classical"
  | "arabic_modern"
  | "arabic_handwriting"
  | "latin_script";

export interface FontOption {
  id: string;
  name: string;
  nameAr: string;
  category: FontCategory;
  cssFamily: string;
  sampleAr: string;
  sampleLat: string;
  recommendedLang: "ar" | "latin" | "both";
}

export const FONT_OPTIONS: FontOption[] = [
  // Arabic Classical
  {
    id: "amiri",
    name: "Amiri",
    nameAr: "أميري",
    category: "arabic_classical",
    cssFamily: "var(--font-amiri), serif",
    sampleAr: "في انتظار رسالتكِ، يتوق الورقُ لحبر القلب.",
    sampleLat: "Waiting for your letter.",
    recommendedLang: "ar",
  },
  {
    id: "aref_ruqaa",
    name: "Aref Ruqaa",
    nameAr: "عارف رقعة",
    category: "arabic_classical",
    cssFamily: "var(--font-aref-ruqaa), serif",
    sampleAr: "كلماتٌ مكتوبةٌ على مهلٍ، لتصلَ حين يأذنُ الشوق.",
    sampleLat: "Written slowly.",
    recommendedLang: "ar",
  },
  {
    id: "noto_naskh",
    name: "Noto Naskh Arabic",
    nameAr: "نوتو نسخ عربي",
    category: "arabic_classical",
    cssFamily: "var(--font-noto-naskh), serif",
    sampleAr: "بين سطرٍ وآخر، حكايةٌ لا يقرؤها سوانا.",
    sampleLat: "Between the lines.",
    recommendedLang: "ar",
  },
  {
    id: "lateef",
    name: "Lateef",
    nameAr: "لطيف",
    category: "arabic_classical",
    cssFamily: "var(--font-lateef), serif",
    sampleAr: "بعضُ الرسائلِ تُشبه الوردَ المجففَ في دفاتر الذكرى.",
    sampleLat: "Like pressed roses.",
    recommendedLang: "ar",
  },
  {
    id: "gulzar",
    name: "Gulzar",
    nameAr: "جلزار",
    category: "arabic_classical",
    cssFamily: "var(--font-gulzar), serif",
    sampleAr: "سلامٌ على قلبٍ يقرأ حروفي في سكون المساء.",
    sampleLat: "Peace to your heart.",
    recommendedLang: "ar",
  },

  // Arabic Modern
  {
    id: "cairo",
    name: "Cairo",
    nameAr: "القاهرة",
    category: "arabic_modern",
    cssFamily: "var(--font-cairo), sans-serif",
    sampleAr: "رسالةٌ هادئة من بعيد، تحملُ دفءَ الأيام الجميلة.",
    sampleLat: "A quiet letter.",
    recommendedLang: "ar",
  },
  {
    id: "tajawal",
    name: "Tajawal",
    nameAr: "تجوّل",
    category: "arabic_modern",
    cssFamily: "var(--font-tajawal), sans-serif",
    sampleAr: "أكتبُ إليك اليوم كي نحتفظ بهذا الشعور للأبد.",
    sampleLat: "To keep forever.",
    recommendedLang: "ar",
  },
  {
    id: "reem_kufi",
    name: "Reem Kufi",
    nameAr: "ريم كوفي",
    category: "arabic_modern",
    cssFamily: "var(--font-reem-kufi), sans-serif",
    sampleAr: "بريدُ القلبِ لا يعرفُ العجلة.",
    sampleLat: "The heart's post.",
    recommendedLang: "ar",
  },
  {
    id: "ibm_plex_arabic",
    name: "IBM Plex Sans Arabic",
    nameAr: "آي بي إم بليكس عربي",
    category: "arabic_modern",
    cssFamily: "var(--font-ibm-plex-arabic), sans-serif",
    sampleAr: "تفاصيلُ صغيرة تبقى حيةً بين السطور.",
    sampleLat: "Small details remain.",
    recommendedLang: "ar",
  },

  // Arabic Handwriting (Authentic open-source handwriting scripts)
  {
    id: "playpen_arabic",
    name: "Playpen Sans Arabic",
    nameAr: "خط اليد (بلاي بن)",
    category: "arabic_handwriting",
    cssFamily: "var(--font-playpen-arabic), cursive",
    sampleAr: "كتبتُها لكَ بيدي كما لو كنتَ تجلسُ أمامي الآن.",
    sampleLat: "Handwritten for you.",
    recommendedLang: "ar",
  },
  {
    id: "vibes",
    name: "Vibes",
    nameAr: "فايبز (رسم يدوي)",
    category: "arabic_handwriting",
    cssFamily: "var(--font-vibes), cursive",
    sampleAr: "خطٌّ حرٌّ يشبهُ نبضَ القلمِ على الورق.",
    sampleLat: "Flowing pen strokes.",
    recommendedLang: "ar",
  },
  {
    id: "harmattan",
    name: "Harmattan",
    nameAr: "هارماتان (حبر سائل)",
    category: "arabic_handwriting",
    cssFamily: "var(--font-harmattan), serif",
    sampleAr: "كأنّ الحبرَ لم يجفّ بعدُ من رسالتِكِ الأولى.",
    sampleLat: "Ink still fresh.",
    recommendedLang: "ar",
  },

  // English & French Script & Editorial Serif
  {
    id: "caveat",
    name: "Caveat",
    nameAr: "كافيات (يدوي)",
    category: "latin_script",
    cssFamily: "var(--font-caveat), cursive",
    sampleAr: "Across every mile, my pen finds you.",
    sampleLat: "Across every mile, my pen finds you. À bientôt, mon cœur.",
    recommendedLang: "latin",
  },
  {
    id: "dancing_script",
    name: "Dancing Script",
    nameAr: "دانسنغ سكريبت",
    category: "latin_script",
    cssFamily: "var(--font-dancing-script), cursive",
    sampleAr: "Let every word rest softly in your hands.",
    sampleLat: "Let every word rest softly in your hands. Avec tout mon amour.",
    recommendedLang: "latin",
  },
  {
    id: "great_vibes",
    name: "Great Vibes",
    nameAr: "غريت فايبز",
    category: "latin_script",
    cssFamily: "var(--font-great-vibes), cursive",
    sampleAr: "Dearest, some words deserve to be waited for.",
    sampleLat: "Dearest, some words deserve to be waited for.",
    recommendedLang: "latin",
  },
  {
    id: "parisienne",
    name: "Parisienne",
    nameAr: "باريزيان",
    category: "latin_script",
    cssFamily: "var(--font-parisienne), cursive",
    sampleAr: "Une lettre écrite sous la lumière du soir.",
    sampleLat: "Une lettre écrite sous la lumière du soir.",
    recommendedLang: "latin",
  },
  {
    id: "cormorant_garamond",
    name: "Cormorant Garamond",
    nameAr: "كورمورانت غاراموند",
    category: "latin_script",
    cssFamily: "var(--font-cormorant), serif",
    sampleAr: "The art of waiting turns distance into poetry.",
    sampleLat: "The art of waiting turns distance into poetry.",
    recommendedLang: "latin",
  },
  {
    id: "libre_baskerville",
    name: "Libre Baskerville",
    nameAr: "ليبري باسكرفيل",
    category: "latin_script",
    cssFamily: "var(--font-libre-baskerville), serif",
    sampleAr: "Kept safely in our archive of memories.",
    sampleLat: "Kept safely in our archive of memories.",
    recommendedLang: "latin",
  },
];

export interface PaperOption {
  id: string;
  nameAr: string;
  nameEn: string;
  nameFr: string;
  bgHex: string;
  borderHex: string;
  accentHex: string;
  category?: "classic" | "romantic" | "botanical" | "victorian" | "minimal";
  pattern:
    | "ivory"
    | "aged"
    | "white"
    | "framed"
    | "floral"
    | "postal"
    | "plain"
    | "cream"
    | "botanical"
    | "victorian"
    | "rose"
    | "correspondence"
    | "blue"
    | "damask"
    | "linen";
}

export const PAPER_OPTIONS: PaperOption[] = [
  {
    id: "antique_ivory",
    nameAr: "ورق عاجي كلاسيكي",
    nameEn: "Classic Antique Ivory",
    nameFr: "Ivoire Antique Classique",
    bgHex: "#F7EFE0",
    borderHex: "#D8C6A8",
    accentHex: "#795C43",
    pattern: "ivory",
  },
  {
    id: "vintage_beige",
    nameAr: "ورق قديم بلون البيج",
    nameEn: "Aged Parchment Beige",
    nameFr: "Parchemin Beige Ancien",
    bgHex: "#EAD9BC",
    borderHex: "#C5AD89",
    accentHex: "#6D4F37",
    pattern: "aged",
  },
  {
    id: "elegant_white",
    nameAr: "ورق أبيض أنيق",
    nameEn: "Fine Cotton White",
    nameFr: "Coton Blanc Élégant",
    bgHex: "#FBF8F3",
    borderHex: "#DFD5C7",
    accentHex: "#5C4738",
    pattern: "white",
  },
  {
    id: "delicate_frame",
    nameAr: "ورق مزخرف بإطار رقيق",
    nameEn: "Gilded Border Stationery",
    nameFr: "Papier à Bordure Fine",
    bgHex: "#F5EBDA",
    borderHex: "#B89768",
    accentHex: "#783B43",
    pattern: "framed",
  },
  {
    id: "floral_whisper",
    nameAr: "ورق برسومات زهور خفيفة",
    nameEn: "Pressed Flora Whisper",
    nameFr: "Fleurs Séchées Délicates",
    bgHex: "#F8EFE8",
    borderHex: "#D6B5B5",
    accentHex: "#783B43",
    pattern: "floral",
  },
  {
    id: "postal_vintage",
    nameAr: "ورق Vintage بنقوش بريدية",
    nameEn: "19th-Century Postmark",
    nameFr: "Cachet Postal Vintage",
    bgHex: "#EFE2C8",
    borderHex: "#B59C78",
    accentHex: "#5B4331",
    pattern: "postal",
  },
  {
    id: "minimal_pure",
    nameAr: "ورق بسيط بدون زخارف",
    nameEn: "Pure Unadorned Sheet",
    nameFr: "Feuille Pure Sans Ornement",
    bgHex: "#F9F4EA",
    borderHex: "#E4DAC8",
    accentHex: "#35271F",
    pattern: "plain",
  },
  {
    id: "antique_deckle",
    nameAr: "رقّ مخطوطات عتيق",
    nameEn: "Antique Manuscript Parchment",
    nameFr: "Parchemin de Manuscrit Ancien",
    bgHex: "#E8D5B3",
    borderHex: "#B99A70",
    accentHex: "#68482F",
    category: "classic",
    pattern: "aged",
  },
  {
    id: "warm_cream_linen",
    nameAr: "كتان كريمي دافئ",
    nameEn: "Warm Cream Linen",
    nameFr: "Lin Crème Chaleureux",
    bgHex: "#FBF2DF",
    borderHex: "#D9C7A4",
    accentHex: "#80664A",
    category: "classic",
    pattern: "cream",
  },
  {
    id: "rose_garden_letter",
    nameAr: "حديقة ورد مرسومة",
    nameEn: "Rose Garden Correspondence",
    nameFr: "Correspondance du Jardin de Roses",
    bgHex: "#FBF0EB",
    borderHex: "#D9B6AF",
    accentHex: "#874D55",
    category: "romantic",
    pattern: "rose",
  },
  {
    id: "olive_herbarium",
    nameAr: "معشبة الزيتون",
    nameEn: "Olive Herbarium",
    nameFr: "Herbier d'Olivier",
    bgHex: "#F1F0E3",
    borderHex: "#BCC3A5",
    accentHex: "#58664A",
    category: "botanical",
    pattern: "botanical",
  },
  {
    id: "victorian_damask",
    nameAr: "داماسك فيكتوري",
    nameEn: "Victorian Damask",
    nameFr: "Damas Victorien",
    bgHex: "#F4EBDD",
    borderHex: "#B79A70",
    accentHex: "#783B43",
    category: "victorian",
    pattern: "victorian",
  },
  {
    id: "blush_rosewater",
    nameAr: "ماء ورد وردي هادئ",
    nameEn: "Soft Rosewater Blush",
    nameFr: "Rose Poudré Délicat",
    bgHex: "#F7E8E8",
    borderHex: "#D7B4B7",
    accentHex: "#8D5961",
    category: "romantic",
    pattern: "rose",
  },
  {
    id: "classic_correspondence",
    nameAr: "ورق مراسلات كلاسيكي",
    nameEn: "Classic Correspondence",
    nameFr: "Papier à Correspondance Classique",
    bgHex: "#F8F2E6",
    borderHex: "#CFC1A9",
    accentHex: "#705A43",
    category: "classic",
    pattern: "correspondence",
  },
  {
    id: "midnight_blue_letter",
    nameAr: "ليالي الحبر الأزرق",
    nameEn: "Midnight Blue Correspondence",
    nameFr: "Correspondance Bleu Nuit",
    bgHex: "#F0F2F5",
    borderHex: "#AAB8C9",
    accentHex: "#354A62",
    category: "classic",
    pattern: "blue",
  },
  {
    id: "gilded_florentine",
    nameAr: "زخارف فلورنسية مذهبة",
    nameEn: "Gilded Florentine Flourish",
    nameFr: "Ornements Florentins Dorés",
    bgHex: "#F8F0DE",
    borderHex: "#C6A86E",
    accentHex: "#75562D",
    category: "victorian",
    pattern: "damask",
  },
  {
    id: "ivory_cotton_deckle",
    nameAr: "قطن عاجي بحواف ناعمة",
    nameEn: "Ivory Cotton Deckle",
    nameFr: "Coton Ivoire à Bords Frangés",
    bgHex: "#FCF8EE",
    borderHex: "#E1D8C5",
    accentHex: "#806B4F",
    category: "minimal",
    pattern: "linen",
  },
];

export interface EnvelopeOption {
  id: string;
  nameAr: string;
  nameEn: string;
  nameFr: string;
  paperHex: string;
  flapHex: string;
  innerHex: string;
  trimHex: string;
  category?: "classic" | "romantic" | "botanical" | "victorian" | "modern";
  ornament?:
    | "cameo"
    | "laurel"
    | "gothic"
    | "damask"
    | "ribbon"
    | "fleuron"
    | "night-sky"
    | "herbarium";
  style:
    | "ivory"
    | "beige"
    | "rose"
    | "white"
    | "floral"
    | "airmail"
    | "parchment"
    | "burgundy"
    | "olive"
    | "midnight"
    | "cream"
    | "victorian"
    | "blush"
    | "botanical";
}

export const ENVELOPE_OPTIONS: EnvelopeOption[] = [
  {
    id: "classic_ivory",
    nameAr: "ظرف كلاسيكي عاجي",
    nameEn: "Classic Ivory Envelope",
    nameFr: "Enveloppe Ivoire Classique",
    paperHex: "#F4E9D4",
    flapHex: "#EBDCBE",
    innerHex: "#DEC9A4",
    trimHex: "#B89D78",
    style: "ivory",
  },
  {
    id: "antique_beige",
    nameAr: "ظرف بيج قديم",
    nameEn: "Aged Kraft & Beige",
    nameFr: "Beige Parchemin Ancien",
    paperHex: "#E5CFA9",
    flapHex: "#D9BE92",
    innerHex: "#C7A778",
    trimHex: "#8B6C4A",
    style: "beige",
  },
  {
    id: "romantic_rose",
    nameAr: "ظرف وردي رومانسي",
    nameEn: "Dusty Rose Keepsake",
    nameFr: "Rose Poudré Romantique",
    paperHex: "#EEDADA",
    flapHex: "#E3C5C5",
    innerHex: "#D2A8A8",
    trimHex: "#8D4C54",
    style: "rose",
  },
  {
    id: "elegant_white",
    nameAr: "ظرف أبيض أنيق",
    nameEn: "Pearl Linen White",
    nameFr: "Blanc Lin Élégant",
    paperHex: "#FAF6EE",
    flapHex: "#F1EAE0",
    innerHex: "#E2D7C7",
    trimHex: "#A89882",
    style: "white",
  },
  {
    id: "floral_sketch",
    nameAr: "ظرف برسومات زهور",
    nameEn: "Botanical Pressed Flora",
    nameFr: "Motifs Floraux",
    paperHex: "#F5ECE3",
    flapHex: "#EBDCD0",
    innerHex: "#DCC3B8",
    trimHex: "#783B43",
    style: "floral",
  },
  {
    id: "vintage_airmail",
    nameAr: "ظرف Vintage بريدي",
    nameEn: "Vintage Postal Dispatch",
    nameFr: "Courrier Postal Vintage",
    paperHex: "#ECDDC0",
    flapHex: "#E1CEAA",
    innerHex: "#CEB58B",
    trimHex: "#783B43",
    style: "airmail",
  },
  {
    id: "aged_parchment",
    nameAr: "رقّ عتيق مختوم بالشمع",
    nameEn: "Aged Parchment Folio",
    nameFr: "Parchemin Ancien",
    paperHex: "#E9D8B8",
    flapHex: "#DCC49A",
    innerHex: "#CBB187",
    trimHex: "#806243",
    style: "parchment",
    category: "classic",
    ornament: "fleuron",
  },
  {
    id: "burgundy_nocturne",
    nameAr: "ليلة عنابية رومانسية",
    nameEn: "Burgundy Nocturne",
    nameFr: "Nocturne Bordeaux",
    paperHex: "#E8D4D2",
    flapHex: "#D8B8B6",
    innerHex: "#C59A9E",
    trimHex: "#783B43",
    style: "burgundy",
    category: "romantic",
    ornament: "cameo",
  },
  {
    id: "olive_herbarium",
    nameAr: "معشبة الزيتون",
    nameEn: "Olive Herbarium",
    nameFr: "Herbier d'Olivier",
    paperHex: "#E6E8D9",
    flapHex: "#D3D8C2",
    innerHex: "#BCC5A8",
    trimHex: "#536448",
    style: "olive",
    category: "botanical",
    ornament: "herbarium",
  },
  {
    id: "midnight_blue_velvet",
    nameAr: "مخمل أزرق منتصف الليل",
    nameEn: "Midnight Blue Velvet",
    nameFr: "Velours Bleu Nuit",
    paperHex: "#DDE3EA",
    flapHex: "#C4CFDC",
    innerHex: "#AAB9CC",
    trimHex: "#344962",
    style: "midnight",
    category: "classic",
    ornament: "night-sky",
  },
  {
    id: "warm_cream_parlour",
    nameAr: "صالون كريمي دافئ",
    nameEn: "Warm Cream Parlour",
    nameFr: "Salon Crème Chaleureux",
    paperHex: "#F7EEDC",
    flapHex: "#E9DCC3",
    innerHex: "#D8C7A7",
    trimHex: "#A38A63",
    style: "cream",
    category: "classic",
    ornament: "laurel",
  },
  {
    id: "victorian_gothic",
    nameAr: "قوس فيكتوري مزخرف",
    nameEn: "Victorian Gothic Arch",
    nameFr: "Arche Gothique Victorienne",
    paperHex: "#E9D9C8",
    flapHex: "#D9C4AD",
    innerHex: "#C5AA91",
    trimHex: "#6C4B48",
    style: "victorian",
    category: "victorian",
    ornament: "gothic",
  },
  {
    id: "dusty_rose_ribbon",
    nameAr: "شريط وردي مغبر",
    nameEn: "Dusty Rose Ribbon",
    nameFr: "Ruban Rose Poudré",
    paperHex: "#F0DEDC",
    flapHex: "#E3C9C7",
    innerHex: "#D2B0AF",
    trimHex: "#93656B",
    style: "blush",
    category: "romantic",
    ornament: "ribbon",
  },
  {
    id: "floral_romance",
    nameAr: "رسائل من حديقة الورد",
    nameEn: "Letters from the Rose Garden",
    nameFr: "Lettres du Jardin de Roses",
    paperHex: "#F4E8DF",
    flapHex: "#E8D6CC",
    innerHex: "#D8BDB2",
    trimHex: "#8A5358",
    style: "botanical",
    category: "botanical",
    ornament: "damask",
  },
];

export interface StampOption {
  id: string;
  nameAr: string;
  nameEn: string;
  nameFr: string;
  category:
    | "romantic"
    | "occasion"
    | "botanical"
    | "postal"
    | "classical";
  bgHex: string;
  inkHex: string;
  postmarkText: string;
  motif:
    | "rose"
    | "heart"
    | "quill"
    | "paris"
    | "cairo"
    | "moon"
    | "anniversary"
    | "dove"
    | "rose-bouquet"
    | "forget-me-not"
    | "olive-branch"
    | "fern"
    | "ivy"
    | "post-horn"
    | "postbox"
    | "penny-black"
    | "victorian-cameo"
    | "fleur-de-lis"
    | "ornate-key"
    | "constellation"
    | "wedding-doves"
    | "birthday-cake"
    | "love-letter"
    | "lily"
    | "poppy"
    | "butterfly"
    | "monogram"
    | "pocket-watch";
}

export const STAMP_OPTIONS: StampOption[] = [
  {
    id: "pressed_rose",
    nameAr: "طابع الوردة المجففة",
    nameEn: "Pressed Damask Rose",
    nameFr: "Rose Séchée",
    category: "botanical",
    bgHex: "#F4E5DF",
    inkHex: "#783B43",
    postmarkText: "1894 • FLORA",
    motif: "rose",
  },
  {
    id: "crimson_heart",
    nameAr: "طابع نبض القلب",
    nameEn: "Crimson Heart Post",
    nameFr: "Cœur Pourpre",
    category: "romantic",
    bgHex: "#F5E4E4",
    inkHex: "#8C2D38",
    postmarkText: "POSTE D'AMOUR",
    motif: "heart",
  },
  {
    id: "antique_quill",
    nameAr: "طابع الريشة والحبر",
    nameEn: "Antique Quill 1889",
    nameFr: "Plume Ancienne",
    category: "classical",
    bgHex: "#EDE1CA",
    inkHex: "#5B4331",
    postmarkText: "VIA PAR AVION",
    motif: "quill",
  },
  {
    id: "paris_soir",
    nameAr: "طابع ليالي باريس",
    nameEn: "Paris Soir Stamp",
    nameFr: "Paris au Crépuscule",
    category: "postal",
    bgHex: "#EAE4DA",
    inkHex: "#3C4659",
    postmarkText: "PARIS • 1920",
    motif: "paris",
  },
  {
    id: "cairo_nile",
    nameAr: "طابع القاهرة القديم",
    nameEn: "Old Cairo Post",
    nameFr: "Le Caire d'Antan",
    category: "postal",
    bgHex: "#EFE2C4",
    inkHex: "#795C43",
    postmarkText: "CAIRO • 1912",
    motif: "cairo",
  },
  {
    id: "crescent_night",
    nameAr: "طابع قمر الرسائل",
    nameEn: "Midnight Crescent",
    nameFr: "Croissant de Nuit",
    category: "romantic",
    bgHex: "#E4E1EA",
    inkHex: "#352E47",
    postmarkText: "NOCTURNE",
    motif: "moon",
  },
  {
    id: "golden_anniversary",
    nameAr: "طابع الذكرى الخاصة",
    nameEn: "Special Occasion",
    nameFr: "Jour Mémorable",
    category: "occasion",
    bgHex: "#F2E7CA",
    inkHex: "#8A6228",
    postmarkText: "SOUVENIR",
    motif: "anniversary",
  },
  {
    id: "messenger_dove",
    nameAr: "طابع حمامة البريد",
    nameEn: "Messenger Dove",
    nameFr: "Colombe Voyageuse",
    category: "romantic",
    bgHex: "#EAEAE2",
    inkHex: "#445A52",
    postmarkText: "PAR VOL",
    motif: "dove",
  },
  {
    id: "damask_bouquet",
    nameAr: "باقة ورد دمشقية",
    nameEn: "Damask Rose Bouquet",
    nameFr: "Bouquet de Roses de Damas",
    category: "romantic",
    bgHex: "#F1DDD8",
    inkHex: "#783B43",
    postmarkText: "ROSE • 1896",
    motif: "rose-bouquet",
  },
  {
    id: "forget_me_not",
    nameAr: "زهور لا تنسى",
    nameEn: "Forget-Me-Not Posy",
    nameFr: "Bouquet de Myosotis",
    category: "botanical",
    bgHex: "#E3EAF0",
    inkHex: "#465A73",
    postmarkText: "FLORA • 1901",
    motif: "forget-me-not",
  },
  {
    id: "olive_laurel",
    nameAr: "غصن زيتون بريدي",
    nameEn: "Olive Laurel Branch",
    nameFr: "Branche d'Olivier",
    category: "botanical",
    bgHex: "#E7E9D9",
    inkHex: "#536448",
    postmarkText: "HERBARIUM",
    motif: "olive-branch",
  },
  {
    id: "fern_herbarium",
    nameAr: "ريشة سرخس",
    nameEn: "Fern Herbarium",
    nameFr: "Herbier de Fougère",
    category: "botanical",
    bgHex: "#E1E9DF",
    inkHex: "#405C4D",
    postmarkText: "BOTANICAL",
    motif: "fern",
  },
  {
    id: "ivy_parlour",
    nameAr: "لبلاب الصالون",
    nameEn: "Victorian Parlour Ivy",
    nameFr: "Lierre du Salon Victorien",
    category: "botanical",
    bgHex: "#EFEBDD",
    inkHex: "#536044",
    postmarkText: "GARDEN • 1888",
    motif: "ivy",
  },
  {
    id: "royal_post_horn",
    nameAr: "بوق البريد الملكي",
    nameEn: "Royal Post Horn",
    nameFr: "Cor Postal Royal",
    category: "postal",
    bgHex: "#E8D8B8",
    inkHex: "#72552F",
    postmarkText: "POST • 1872",
    motif: "post-horn",
  },
  {
    id: "old_postbox",
    nameAr: "صندوق البريد القديم",
    nameEn: "Old Town Postbox",
    nameFr: "Boîte aux Lettres d'Antan",
    category: "postal",
    bgHex: "#EADDD0",
    inkHex: "#783B43",
    postmarkText: "DELIVERED",
    motif: "postbox",
  },
  {
    id: "victorian_penny",
    nameAr: "بنس فيكتوري أسود",
    nameEn: "Victorian Penny Black",
    nameFr: "Penny Black Victorien",
    category: "classical",
    bgHex: "#E9E2D6",
    inkHex: "#33312F",
    postmarkText: "ONE PENNY",
    motif: "penny-black",
  },
  {
    id: "cameo_queen",
    nameAr: "صورة كاميو ملكية",
    nameEn: "Royal Cameo Portrait",
    nameFr: "Portrait Royal en Camée",
    category: "classical",
    bgHex: "#E8DFD0",
    inkHex: "#614D3F",
    postmarkText: "VICTORIA • 1890",
    motif: "victorian-cameo",
  },
  {
    id: "fleur_de_lis",
    nameAr: "زنبقة فلور دي لي",
    nameEn: "Fleur-de-Lis Seal",
    nameFr: "Fleur de Lys",
    category: "classical",
    bgHex: "#E9E5D9",
    inkHex: "#586248",
    postmarkText: "LYS • 1904",
    motif: "fleur-de-lis",
  },
  {
    id: "brass_key",
    nameAr: "مفتاح صندوق الرسائل",
    nameEn: "Keepsake Letter Key",
    nameFr: "Clé des Lettres Gardées",
    category: "romantic",
    bgHex: "#EEE4D1",
    inkHex: "#826333",
    postmarkText: "PRIVATE POST",
    motif: "ornate-key",
  },
  {
    id: "star_chart",
    nameAr: "خريطة نجوم المساء",
    nameEn: "Evening Star Chart",
    nameFr: "Carte des Étoiles du Soir",
    category: "romantic",
    bgHex: "#DFE4EA",
    inkHex: "#40536B",
    postmarkText: "NIGHT MAIL",
    motif: "constellation",
  },
  {
    id: "wedding_doves",
    nameAr: "حمام زفاف متعانق",
    nameEn: "Wedding Doves",
    nameFr: "Colombes de Mariage",
    category: "occasion",
    bgHex: "#F3E8DD",
    inkHex: "#8B6258",
    postmarkText: "HAPPILY • 1900",
    motif: "wedding-doves",
  },
  {
    id: "birthday_cake",
    nameAr: "كعكة عيد الميلاد",
    nameEn: "Birthday Cake & Candles",
    nameFr: "Gâteau d'Anniversaire",
    category: "occasion",
    bgHex: "#F2E1D9",
    inkHex: "#8B4F53",
    postmarkText: "A HAPPY DAY",
    motif: "birthday-cake",
  },
  {
    id: "sealed_love_letter",
    nameAr: "رسالة حب مختومة",
    nameEn: "Sealed Love Letter",
    nameFr: "Lettre d'Amour Scellée",
    category: "romantic",
    bgHex: "#F3E3E0",
    inkHex: "#813F49",
    postmarkText: "SEALED WITH LOVE",
    motif: "love-letter",
  },
  {
    id: "white_lily",
    nameAr: "زنبقة بيضاء",
    nameEn: "White Madonna Lily",
    nameFr: "Lys Blanc",
    category: "botanical",
    bgHex: "#EEEDE4",
    inkHex: "#59664D",
    postmarkText: "FLORES • 1898",
    motif: "lily",
  },
  {
    id: "scarlet_poppy",
    nameAr: "خشخاش قرمزي",
    nameEn: "Scarlet Poppy Study",
    nameFr: "Étude de Coquelicot",
    category: "botanical",
    bgHex: "#F1E0D4",
    inkHex: "#8D4A3D",
    postmarkText: "FIELD NOTES",
    motif: "poppy",
  },
  {
    id: "garden_butterfly",
    nameAr: "فراشة الحديقة",
    nameEn: "Garden Butterfly",
    nameFr: "Papillon du Jardin",
    category: "botanical",
    bgHex: "#E8E5ED",
    inkHex: "#655574",
    postmarkText: "WINGS • 1903",
    motif: "butterfly",
  },
  {
    id: "monogram_correspondence",
    nameAr: "حرف المراسلات الملكية",
    nameEn: "Royal Correspondence Monogram",
    nameFr: "Monogramme de Correspondance Royale",
    category: "classical",
    bgHex: "#EFE5CF",
    inkHex: "#765B37",
    postmarkText: "EST. 1885",
    motif: "monogram",
  },
  {
    id: "heirloom_pocketwatch",
    nameAr: "ساعة جيب الإرث",
    nameEn: "Heirloom Pocket Watch",
    nameFr: "Montre de Poche de Famille",
    category: "occasion",
    bgHex: "#E9E3D8",
    inkHex: "#615343",
    postmarkText: "TIME • 1891",
    motif: "pocket-watch",
  },
];

export interface WaxSealOption {
  id: string;
  nameAr: string;
  nameEn: string;
  nameFr: string;
  category?: "romantic" | "botanical" | "classical";
  colorHex: string;
  highlightHex: string;
  shadowHex: string;
  symbol:
    | "heart"
    | "flower"
    | "star"
    | "crown"
    | "infinity"
    | "crescent"
    | "rose"
    | "laurel"
    | "monogram"
    | "lily"
    | "fleur-de-lis"
    | "key"
    | "dove"
    | "rosette"
    | "fern";
}

export const WAX_SEAL_OPTIONS: WaxSealOption[] = [
  {
    id: "burgundy_heart",
    nameAr: "ختم عنابي — قلب",
    nameEn: "Burgundy Heart",
    nameFr: "Cire Bordeaux — Cœur",
    category: "romantic",
    colorHex: "#783B43",
    highlightHex: "#9F5862",
    shadowHex: "#4B1F25",
    symbol: "heart",
  },
  {
    id: "crimson_flower",
    nameAr: "ختم قرمزي — زهرة",
    nameEn: "Crimson Blossom",
    nameFr: "Cire Carmin — Fleur",
    category: "botanical",
    colorHex: "#8E343C",
    highlightHex: "#B8555E",
    shadowHex: "#581B21",
    symbol: "flower",
  },
  {
    id: "antique_gold_star",
    nameAr: "ختم ذهبي عتيق — نجمة",
    nameEn: "Antique Gold Star",
    nameFr: "Cire Or Vieilli — Étoile",
    category: "classical",
    colorHex: "#9D7840",
    highlightHex: "#C5A063",
    shadowHex: "#62471F",
    symbol: "star",
  },
  {
    id: "dusty_rose_heart",
    nameAr: "ختم وردي عتيق — قلب",
    nameEn: "Dusty Rose Heart",
    nameFr: "Cire Rose Poudré — Cœur",
    category: "romantic",
    colorHex: "#A86C70",
    highlightHex: "#C99396",
    shadowHex: "#6F3F42",
    symbol: "heart",
  },
  {
    id: "forest_olive_flower",
    nameAr: "ختم زيتوني — زهرة",
    nameEn: "Sage Olive Flora",
    nameFr: "Cire Sauge — Fleur",
    category: "botanical",
    colorHex: "#4B614D",
    highlightHex: "#718B73",
    shadowHex: "#2D3D2F",
    symbol: "flower",
  },
  {
    id: "midnight_plum_crescent",
    nameAr: "ختم برقوقي — هلال",
    nameEn: "Plum Crescent",
    nameFr: "Cire Prune — Croissant",
    category: "romantic",
    colorHex: "#573B4E",
    highlightHex: "#7B5B71",
    shadowHex: "#34202E",
    symbol: "crescent",
  },
  {
    id: "walnut_crown",
    nameAr: "ختم بني دافئ — تاج",
    nameEn: "Walnut Crest",
    nameFr: "Cire Noyer — Couronne",
    category: "classical",
    colorHex: "#6B4C35",
    highlightHex: "#8F6D52",
    shadowHex: "#422D1D",
    symbol: "crown",
  },
  {
    id: "wax_emerald_star",
    nameAr: "ختم زمردي — نجمة",
    nameEn: "Deep Forest Star",
    nameFr: "Cire Émeraude — Étoile",
    category: "botanical",
    colorHex: "#33544D",
    highlightHex: "#557C73",
    shadowHex: "#1D342F",
    symbol: "star",
  },
  {
    id: "deep_red_rose",
    nameAr: "ختم أحمر عميق — وردة",
    nameEn: "Deep Red Rose",
    nameFr: "Cire Rouge Profond — Rose",
    category: "botanical",
    colorHex: "#8B2731",
    highlightHex: "#C45B5D",
    shadowHex: "#4C171E",
    symbol: "rose",
  },
  {
    id: "ivory_laurel",
    nameAr: "ختم عاجي — غار",
    nameEn: "Ivory Laurel",
    nameFr: "Cire Ivoire — Laurier",
    category: "classical",
    colorHex: "#D9C9A6",
    highlightHex: "#F4E7C8",
    shadowHex: "#8B7757",
    symbol: "laurel",
  },
  {
    id: "midnight_blue_monogram",
    nameAr: "ختم أزرق ليلي — حرف ملكي",
    nameEn: "Midnight Blue Monogram",
    nameFr: "Cire Bleu Nuit — Monogramme",
    category: "classical",
    colorHex: "#344B68",
    highlightHex: "#627E9E",
    shadowHex: "#1C2C43",
    symbol: "monogram",
  },
  {
    id: "antique_gold_fleur",
    nameAr: "ختم ذهبي — زنبقة ملكية",
    nameEn: "Antique Gold Fleur-de-Lis",
    nameFr: "Cire Or Ancien — Fleur de Lys",
    category: "classical",
    colorHex: "#A17B3C",
    highlightHex: "#D5B46E",
    shadowHex: "#64471F",
    symbol: "fleur-de-lis",
  },
  {
    id: "dusty_pink_rosette",
    nameAr: "ختم وردي — زخرفة مزهرة",
    nameEn: "Dusty Pink Rosette",
    nameFr: "Cire Rose — Rosace",
    category: "botanical",
    colorHex: "#B97A82",
    highlightHex: "#DDA7AC",
    shadowHex: "#784A52",
    symbol: "rosette",
  },
  {
    id: "forest_green_fern",
    nameAr: "ختم أخضر غابي — سرخس",
    nameEn: "Forest Green Fern",
    nameFr: "Cire Vert Forêt — Fougère",
    category: "botanical",
    colorHex: "#3E5B49",
    highlightHex: "#6E8A6A",
    shadowHex: "#20382C",
    symbol: "fern",
  },
  {
    id: "antique_red_dove",
    nameAr: "ختم قرمزي — حمامة",
    nameEn: "Antique Red Dove",
    nameFr: "Cire Carmin — Colombe",
    category: "romantic",
    colorHex: "#783B43",
    highlightHex: "#AE6267",
    shadowHex: "#4B1F25",
    symbol: "dove",
  },
  {
    id: "rose_gold_lily",
    nameAr: "ختم ذهبي وردي — زنبقة",
    nameEn: "Rose Gold Lily",
    nameFr: "Cire Or Rose — Lys",
    category: "botanical",
    colorHex: "#A96C62",
    highlightHex: "#D99A83",
    shadowHex: "#69423E",
    symbol: "lily",
  },
  {
    id: "burgundy_rose_pair",
    nameAr: "ختم عنابي — وردتان",
    nameEn: "Burgundy Twin Roses",
    nameFr: "Cire Bordeaux — Deux Roses",
    category: "botanical",
    colorHex: "#71333D",
    highlightHex: "#A85B63",
    shadowHex: "#431E27",
    symbol: "rose",
  },
  {
    id: "ivory_heart_cameo",
    nameAr: "ختم عاجي — قلب محفور",
    nameEn: "Ivory Cameo Heart",
    nameFr: "Cire Ivoire — Cœur Gravé",
    category: "romantic",
    colorHex: "#D8C7A4",
    highlightHex: "#F1E4C8",
    shadowHex: "#887455",
    symbol: "heart",
  },
];

export const INK_COLORS = [
  { id: "dark_ink", nameAr: "حبر داكن كلاسيكي", nameEn: "Dark Sepia Ink", hex: "#35271F" },
  { id: "warm_walnut", nameAr: "حبر جوزي دافئ", nameEn: "Warm Walnut", hex: "#5C402E" },
  { id: "burgundy_wine", nameAr: "حبر عنابي عتيق", nameEn: "Aged Burgundy", hex: "#783B43" },
  { id: "midnight_blue", nameAr: "حبر أزرق ليلي", nameEn: "Midnight Indigo", hex: "#28374E" },
  { id: "forest_moss", nameAr: "حبر أخضر داكن", nameEn: "Forest Moss", hex: "#2E4739" },
  { id: "plum_velvet", nameAr: "حبر أرجواني مخملي", nameEn: "Velvet Plum", hex: "#543449" },
];

export function getFontById(id: string): FontOption {
  return FONT_OPTIONS.find((f) => f.id === id) ?? FONT_OPTIONS[0];
}

export function getPaperById(id: string): PaperOption {
  return PAPER_OPTIONS.find((p) => p.id === id) ?? PAPER_OPTIONS[0];
}

export function getEnvelopeById(id: string): EnvelopeOption {
  return ENVELOPE_OPTIONS.find((e) => e.id === id) ?? ENVELOPE_OPTIONS[0];
}

export function getStampById(id: string): StampOption {
  return STAMP_OPTIONS.find((s) => s.id === id) ?? STAMP_OPTIONS[0];
}

export function getWaxSealById(id: string): WaxSealOption {
  return WAX_SEAL_OPTIONS.find((w) => w.id === id) ?? WAX_SEAL_OPTIONS[0];
}
