import { BUSINESS, getFormattedAddress } from "@/lib/business";
import {
  buildDirectionsEnquiryMessage,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export type ChatLang = "en" | "hi" | "te";

export interface ChatAction {
  label: string;
  href: string;
}

export type ChatIntentId =
  | "greeting"
  | "owners"
  | "phone"
  | "email"
  | "location"
  | "products"
  | "wholesale"
  | "price"
  | "timing"
  | "dispatch"
  | "catalogue_cycle"
  | "thanks"
  | "bye";

export interface ChatIntent {
  id: ChatIntentId;
  phrases: readonly string[];
  tokens: readonly string[];
  answers: Record<ChatLang, string>;
  actions?: Record<ChatLang, readonly ChatAction[]>;
}

export const CHAT_GREETINGS: Record<ChatLang, string> = {
  en: "Namaste. Welcome to Mohan Krishna Garments. How may I assist you with our wholesale collections today?",
  hi: "नमस्ते जी। मोहन कृष्णा गारमेंट्स में आपका हार्दिक स्वागत है। आज मैं आपकी किस प्रकार सहायता कर सकता हूँ?",
  te: "నమస్కారం గారు. మోహన్ కృష్ణ గార్మెంట్స్‌కు స్వాగతం. ఈరోజు మా హోల్‌సేల్ కలెక్షన్ల గురించి మీకు ఏ విధంగా సహాయపడగలను?",
};

export const CHAT_LABELS: Record<
  ChatLang,
  {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    close: string;
    micStart: string;
    micStop: string;
    micListening: string;
    micUnsupported: string;
    micPermissionDenied: string;
    micError: string;
    typing: string;
    openAria: string;
    closeAria: string;
    resetAria: string;
    reset: string;
    dialogAria: string;
  }
> = {
  en: {
    title: "MK Assistant",
    subtitle: "English · Telugu · Hindi",
    placeholder: "Ask in English, Telugu, or Hindi…",
    send: "Send message",
    close: "Close chat",
    micStart: "Start voice input",
    micStop: "Stop voice input",
    micListening: "Listening… tap the microphone to stop.",
    micUnsupported: "Voice input is not supported in this browser. Please type your message instead.",
    micPermissionDenied: "Microphone access was denied. Please allow permission in your browser settings.",
    micError: "Could not capture voice input clearly. Please try again or type your message.",
    typing: "Typing reply",
    openAria: "Open wholesale chat assistant",
    closeAria: "Close wholesale chat assistant",
    resetAria: "Start a new conversation",
    reset: "New",
    dialogAria: "Mohan Krishna Garments Wholesale Assistant",
  },
  hi: {
    title: "एमके सहायक",
    subtitle: "हिन्दी · अंग्रेजी · तेलुगु",
    placeholder: "हिंदी, अंग्रेजी या तेलुगु में पूछें…",
    send: "संदेश भेजें",
    close: "चैट बंद करें",
    micStart: "आवाज़ से लिखें",
    micStop: "रिकॉर्डिंग रोकें",
    micListening: "सुन रहे हैं… रोकने के लिए माइक दबाएं।",
    micUnsupported: "इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया टाइप करें।",
    micPermissionDenied: "माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग जांचें।",
    micError: "आवाज़ स्पष्ट नहीं मिली। कृपया दोबारा प्रयास करें या टाइप करें।",
    typing: "उत्तर लिख रहे हैं",
    openAria: "थोक सहायता चैट खोलें",
    closeAria: "थोक सहायता चैट बंद करें",
    resetAria: "नई बातचीत शुरू करें",
    reset: "नया",
    dialogAria: "मोहन कृष्णा गारमेंट्स थोक सहायक",
  },
  te: {
    title: "MK అసిస్టెంట్",
    subtitle: "తెలుగు · ఇంగ్లీష్ · హిందీ",
    placeholder: "తెలుగు, ఇంగ్లీష్ లేదా హిందీలో అడగండి…",
    send: "సందేశం పంపండి",
    close: "చాట్ మూసివేయండి",
    micStart: "వాయిస్ ఇన్‌పుట్ ప్రారంభించండి",
    micStop: "వాయిస్ ఇన్‌పుట్ ఆపండి",
    micListening: "వింటున్నాను… ఆపడానికి మైక్ నొక్కండి.",
    micUnsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సదుపాయం లేదు. దయచేసి టైప్ చేయగలరు.",
    micPermissionDenied: "మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్ సెట్టింగ్స్ చూడగలరు.",
    micError: "వాయిస్ స్పష్టంగా వినపడలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి లేదా టైప్ చేయగలరు.",
    typing: "సమాధానం రాస్తున్నాను",
    openAria: "హోల్‌సేల్ చాట్ అసిస్టెంట్ తెరవండి",
    closeAria: "హోల్‌సేల్ చాట్ అసిస్టెంట్ మూసివేయండి",
    resetAria: "కొత్త సంభాషణ ప్రారంభించండి",
    reset: "కొత్తది",
    dialogAria: "మోహన్ కృష్ణ గార్మెంట్స్ హోల్‌సేల్ అసిస్టెంట్",
  },
};

export const CHAT_QUICK_REPLIES: Record<ChatLang, readonly string[]> = {
  en: ["Wholesale collections", "Showroom address", "Store timings", "Wholesale policy", "Contact numbers"],
  hi: ["कलेक्शन", "शोरूम का पता", "खुलने का समय", "थोक नियम", "संपर्क नंबर"],
  te: ["కలెక్షన్లు", "షోరూమ్ చిరునామా", "పని వేళలు", "హోల్‌సేల్ విధానం", "ఫోన్ నంబర్లు"],
};

const showroomAddress = getFormattedAddress();

export const CHAT_INTENTS: readonly ChatIntent[] = [
  {
    id: "owners",
    phrases: [
      "who is the owner", "who owns", "owner name", "proprietor name", "contact person", "owner details",
      "owner evaru", "proprietor evaru", "owner peru", "gupta garu", "kishore garu", "yazamani evaru",
    ],
    tokens: [
      "owner", "owners", "proprietor", "proprietors", "gupta", "kishore", "kln", "founder", "management",
      "मालिक", "ओनर", "ఓనర్", "గుప్త", "కిషోర్", "yazamani", "garu",
    ],
    answers: {
      en: "Mohan Krishna Garments & Cloth (Sri Lakshmi Ganapathi Enterprises) is led by:\n\n• **K.L.N. Gupta** (Proprietor): +91 94401 75226 / +91 83282 32946\n• **K. Krishna Kishore** (Wholesale Sales): +91 94903 35556\n\nPlease feel free to call during business hours (Mon – Sat, 10:00 AM – 8:00 PM IST).",
      hi: "मोहन कृष्णा गारमेंट्स एंड क्लॉथ (श्री लक्ष्मी गणपति एंटरप्राइजेज) का संचालन इनके द्वारा किया जाता है:\n\n• **श्री के.एल.एन. गुप्ता जी** (प्रोप्राइटर): +91 94401 75226 / +91 83282 32946\n• **श्री के. कृष्णा किशोर जी** (थोक विक्रय): +91 94903 35556\n\nकृपया कार्य समय (सोमवार – शनिवार, सुबह 10:00 – रात 8:00 बजे) के दौरान संपर्क करें।",
      te: "మోహన్ కృష్ణ గార్మెంట్స్ & క్లాత్ (శ్రీ లక్ష్మి గణపతి ఎంటర్‌ప్రైజెస్) వారి వివరాలు:\n\n• **కె.ఎల్.ఎన్. గుప్త గారు** (ప్రొప్రైటర్): +91 94401 75226 / +91 83282 32946\n• **కె. కృష్ణ కిషోర్ గారు** (హోల్‌సేల్ సేల్స్): +91 94903 35556\n\nదయచేసి పని వేళల్లో (సోమవారం – శనివారం, ఉదయం 10:00 – రాత్రి 8:00) సంప్రదించగలరు.",
    },
    actions: {
      en: [
        { label: "Call K. Krishna Kishore", href: "tel:+919490335556" },
        { label: "Call K.L.N. Gupta", href: "tel:+919440175226" },
      ],
      hi: [
        { label: "किशोर जी को कॉल करें", href: "tel:+919490335556" },
        { label: "गुप्ता जी को कॉल करें", href: "tel:+919440175226" },
      ],
      te: [
        { label: "కిషోర్ గారికి కాల్ చేయండి", href: "tel:+919490335556" },
        { label: "గుప్త గారికి కాల్ చేయండి", href: "tel:+919440175226" },
      ],
    },
  },
  {
    id: "phone",
    phrases: [
      "phone number", "mobile number", "contact number", "whatsapp number", "how to call", "how to contact",
      "number ivvandi", "phone number enti", "number cheppandi",
    ],
    tokens: [
      "phone", "mobile", "number", "numbers", "call", "contact", "telephone", "cell", "whatsapp",
      "नंबर", "फोन", "कॉल", "संपर्क", "నెంబర్", "ఫోన్", "కాల్",
    ],
    answers: {
      en: "You can reach our wholesale desk on these verified numbers:\n\n• **K. Krishna Kishore**: +91 94903 35556\n• **K.L.N. Gupta**: +91 94401 75226 / +91 83282 32946\n\nHours: Monday to Saturday, 10:00 AM – 8:00 PM IST.",
      hi: "आप हमारी थोक डेस्क से इन सत्यापित नंबरों पर संपर्क कर सकते हैं:\n\n• **श्री के. कृष्णा किशोर जी**: +91 94903 35556\n• **श्री के.एल.एन. गुप्ता जी**: +91 94401 75226 / +91 83282 32946\n\nसमय: सोमवार से शनिवार, सुबह 10:00 – रात 8:00 बजे।",
      te: "మీరు మా హోల్‌సేల్ డెస్క్‌ను ఈ నంబర్లలో సంప్రదించగలరు:\n\n• **కె. కృష్ణ కిషోర్ గారు**: +91 94903 35556\n• **కె.ఎల్.ఎన్. గుప్త గారు**: +91 94401 75226 / +91 83282 32946\n\nవేళలు: సోమవారం నుండి శనివారం, ఉదయం 10:00 – రాత్రి 8:00.",
    },
    actions: {
      en: [
        { label: "Call +91 94903 35556", href: "tel:+919490335556" },
        { label: "WhatsApp Enquiry", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      ],
      hi: [
        { label: "कॉल +91 94903 35556", href: "tel:+919490335556" },
        { label: "व्हाट्सएप पूछताछ", href: buildWhatsAppUrl("नमस्ते जी, मुझे थोक ऑर्डर की जानकारी चाहिए।") },
      ],
      te: [
        { label: "కాల్ +91 94903 35556", href: "tel:+919490335556" },
        { label: "వాట్సాప్ విచారణ", href: buildWhatsAppUrl("నమస్కారం గారు, హోల్‌సేల్ వివరాల కోసం సంప్రదిస్తున్నాను.") },
      ],
    },
  },
  {
    id: "email",
    phrases: ["email address", "mail id", "email id", "gmail address"],
    tokens: ["email", "mail", "gmail", "ईमेल", "మెయిల్"],
    answers: {
      en: `For trade correspondence, please write to **${BUSINESS.email}**. For faster catalogue responses, WhatsApp is recommended.`,
      hi: `व्यापारिक पत्राचार के लिए कृपया **${BUSINESS.email}** पर लिखें। त्वरित कैटलॉग उत्तर के लिए व्हाट्सएप उपयुक्त है।`,
      te: `వ్యాపార ఉత్తరప్రత్యుత్తరాల కోసం దయచేసి **${BUSINESS.email}** కు మెయిల్ చేయగలరు. వేగవంతమైన క్యాటలాగ్ సమాధానం కోసం వాట్సాప్ చేయవచ్చు.`,
    },
    actions: {
      en: [{ label: "Send Email", href: `mailto:${BUSINESS.email}` }],
      hi: [{ label: "ईमेल भेजें", href: `mailto:${BUSINESS.email}` }],
      te: [{ label: "మెయిల్ పంపండి", href: `mailto:${BUSINESS.email}` }],
    },
  },
  {
    id: "location",
    phrases: [
      "where is your shop", "where are you located", "showroom address", "store address", "shop address",
      "how to reach", "google maps", "one town", "convent street", "naaganna trade", "store location",
      "get directions", "shop ekkada", "address enti", "address cheppandi", "location ekkada", "ekkada undi",
    ],
    tokens: [
      "location", "address", "where", "directions", "direction", "map", "maps", "mall", "floor",
      "convent", "vijayawada", "pin", "pincode", "landmark", "route",
      "पता", "कहाँ", "दुकान", "లొకేషన్", "అడ్రస్", "చిరునామా", "ఎక్కడ", "విజయవాడ", "ekkada",
    ],
    answers: {
      en: `**Showroom Address**\n${BUSINESS.brandName}\n${showroomAddress}\n\nNearby landmarks:\n• Vijayawada Railway Station (BZA): ${BUSINESS.landmarks.railwayKm}\n• PNBS Bus Stand: ${BUSINESS.landmarks.busStandKm}`,
      hi: `**शोरूम का पता**\n${BUSINESS.brandName}\n${showroomAddress}\n\nप्रमुख स्थल:\n• विजयवाड़ा रेलवे स्टेशन (BZA): ${BUSINESS.landmarks.railwayKm}\n• PNBS बस स्टैंड: ${BUSINESS.landmarks.busStandKm}\n\nआपका सादर स्वागत है।`,
      te: `**షోరూమ్ చిరునామా**\n${BUSINESS.brandName}\n${showroomAddress}\n\nసమీప గుర్తులు:\n• విజయవాడ రైల్వే స్టేషన్ (BZA): ${BUSINESS.landmarks.railwayKm}\n• PNBS బస్ స్టాండ్: ${BUSINESS.landmarks.busStandKm}\n\nదయచేసి మా షోరూమ్‌ను సందర్శించగలరు.`,
    },
    actions: {
      en: [
        { label: "Open Google Maps", href: BUSINESS.mapsUrl },
        { label: "Ask Directions on WhatsApp", href: buildWhatsAppUrl(buildDirectionsEnquiryMessage()) },
      ],
      hi: [
        { label: "गूगल मैप्स खोलें", href: BUSINESS.mapsUrl },
        { label: "व्हाट्सएप पर रास्ता पूछें", href: buildWhatsAppUrl("नमस्ते जी, कृपया दुकान का लोकेशन लिंक भेज दें।") },
      ],
      te: [
        { label: "గూగుల్ మ్యాప్స్ తెరవండి", href: BUSINESS.mapsUrl },
        { label: "వాట్సాప్‌లో లొకేషన్ అడగండి", href: buildWhatsAppUrl("నమస్కారం గారు, దయచేసి షోరూమ్ లొకేషన్ లింక్ పంపగలరు.") },
      ],
    },
  },
  {
    id: "products",
    phrases: [
      "what do you sell", "what products", "view collections", "wholesale collections", "3 piece",
      "three piece", "coord set", "co-ord", "fancy wear", "ladies wear", "catalogue photos",
      "em ammutaru", "em em battalu", "kurtilu unnaya",
    ],
    tokens: [
      "product", "products", "collection", "collections", "catalogue", "catalog", "items", "variety",
      "varieties", "fabric", "fabrics", "lehanga", "lehangas", "lehenga", "lehengas", "nightwear",
      "nighty", "legging", "leggings", "fancy", "coord", "kurti", "kurtis", "suit", "suits", "saree",
      "sarees", "garments", "कलेक्शन", "कपड़े", "उत्पाद", "लहंगा", "कुर्ती", "కలెక్షన్లు", "కలెక్షన్", "బట్టలు", "కుర్తీలు", "లెహంగా",
    ],
    answers: {
      en: "Our wholesale ladies wear collections include:\n\n• **3-Piece Sets** (Top, Bottom & Dupatta)\n• **Lehangas** (Bridal & Festive)\n• **Nightwear** (Pure Combed Cotton)\n• **Leggings** (50+ Shades, 4-Way Stretch)\n• **Fancy Wear** (Fusion Edit)\n• **Co-ord Sets** (Full Size-Set Bundles)\n\nFresh catalogues arrive every 10 days.",
      hi: "हमारे थोक महिला परिधान संग्रह में शामिल हैं:\n\n• **3-पीस सेट** (टॉप, बॉटम और दुपट्टा)\n• **लहंगे** (ब्राइडल एवं फेस्टिव)\n• **नाइटवियर** (शुद्ध कॉटन)\n• **लेगिंग्स** (50+ रंग, 4-वे स्ट्रेच)\n• **फैंसी वियर** (फ्यूजन एडिट)\n• **को-ऑर्ड सेट** (फुल साइज बंडल)\n\nहर 10 दिन में नए कैटलॉग आते हैं।",
      te: "మా హోల్‌సేల్ లేడీస్ వేర్ కలెక్షన్లలో లభించేవి:\n\n• **3-పీస్ సెట్స్** (టాప్, బాటమ్ & దుపట్టా)\n• **లెహంగాలు** (బ్రైడల్ & ఫెస్టివ్)\n• **నైట్‌వేర్** (స్వచ్ఛమైన కాటన్)\n• **లెగ్గింగ్స్** (50+ రంగులు, 4-వే స్ట్రెచ్)\n• **ఫ్యాన్సీ వేర్** (ఫ్యూజన్ ఎడిట్)\n• **కో-ఆర్డ్ సెట్స్** (పూర్తి సైజ్ బండిల్స్)\n\nప్రతి 10 రోజులకు కొత్త క్యాటలాగ్‌లు వస్తాయి.",
    },
    actions: {
      en: [
        { label: "Explore Collections", href: "/collections" },
        { label: "Request Catalogue", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      ],
      hi: [
        { label: "कलेक्शन देखें", href: "/collections" },
        { label: "कैटलॉग मंगाएं", href: buildWhatsAppUrl("नमस्ते जी, कृपया नवीनतम थोक कैटलॉग फोटो भेज दें।") },
      ],
      te: [
        { label: "కలెక్షన్లు చూడండి", href: "/collections" },
        { label: "క్యాటలాగ్ అడగండి", href: buildWhatsAppUrl("నమస్కారం గారు, దయచేసి కొత్త క్యాటలాగ్ ఫోటోలు పంపగలరు.") },
      ],
    },
  },
  {
    id: "wholesale",
    phrases: [
      "single piece", "minimum order", "wholesale only", "wholesale policy", "retail or wholesale",
      "personal use", "single piece isthara", "moq enti",
    ],
    tokens: [
      "wholesale", "bulk", "moq", "minimum", "single", "retail", "retailer", "retailers",
      "reseller", "resellers", "boutique", "boutiques", "dealer", "bundle", "bundles", "order",
      "थोक", "होलसेल", "बल्क", "హోల్సేల్", "బల్క్", "విధానం", "isthara", "istara",
    ],
    answers: {
      en: "Mohan Krishna Garments operates strictly as a **wholesale-only** house for retail shops, boutiques, and resellers.\n\n• Single pieces for personal use are not sold.\n• Pack / MOQ varies by category (full set bundles or colour packs).\n\nPlease contact our desk on WhatsApp for exact bundle details.",
      hi: "मोहन कृष्णा गारमेंट्स केवल खुदरा दुकानदारों, बुटीक और रीसेलर्स के लिए **थोक (Wholesale Only)** में व्यापार करता है।\n\n• व्यक्तिगत उपयोग हेतु सिंगल पीस उपलब्ध नहीं है।\n• न्यूनतम ऑर्डर (MOQ) श्रेणी के अनुसार पूरा सेट बंडल या कलर पैक होता है।\n\nअधिक जानकारी के लिए कृपया व्हाट्सएप पर संपर्क करें।",
      te: "మోహన్ కృష్ణ గార్మెంట్స్ కేవలం రిటైల్ షాపులు, బొటిక్‌లు మరియు రీసేలర్లకు మాత్రమే **హోల్‌సేల్‌గా** సరఫరా చేస్తుంది.\n\n• వ్యక్తిగత వాడకం కోసం సింగిల్ పీస్ ఇవ్వబడదు.\n• కనీస ఆర్డర్ (MOQ) కేటగిరీ ఆధారంగా పూర్తి సెట్ బండిల్ లేదా కలర్ ప్యాక్ ఉంటుంది.\n\nపూర్తి వివరాల కోసం దయచేసి వాట్సాప్ చేయగలరు.",
    },
    actions: {
      en: [
        { label: "Build Quote List", href: "/collections" },
        { label: "WhatsApp Desk", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      ],
      hi: [
        { label: "कोटेशन सूची बनाएं", href: "/collections" },
        { label: "व्हाट्सएप डेस्क", href: buildWhatsAppUrl("नमस्ते जी, मैं थोक नियमों की जानकारी चाहता हूँ।") },
      ],
      te: [
        { label: "కోట్ లిస్ట్ తయారు చేయండి", href: "/collections" },
        { label: "వాట్సాప్ డెస్క్", href: buildWhatsAppUrl("నమస్కారం గారు, హోల్‌సేల్ వివరాల కోసం సంప్రదిస్తున్నాను.") },
      ],
    },
  },
  {
    id: "price",
    phrases: [
      "price list", "how much", "wholesale rate", "wholesale price", "rate card",
      "rates entha", "cost entha", "dhara entha", "price entha",
    ],
    tokens: [
      "price", "prices", "pricing", "rate", "rates", "cost", "budget", "discount", "quote", "quotation",
      "रेट", "भाव", "कीमत", "ధర", "ధరలు", "రేటు", "entha", "dhara",
    ],
    answers: {
      en: "Wholesale pricing depends on the current catalogue, fabric, and bundle selection, so static prices are not listed online.\n\nPlease use our **Collections** page to build a quote list or message us on WhatsApp for verified current rates.",
      hi: "थोक कीमतें वर्तमान कैटलॉग, कपड़े और बंडल चयन पर निर्भर करती हैं, इसलिए ऑनलाइन स्थिर रेट नहीं दिए जाते।\n\nकृपया ताजा थोक दरों के लिए **Collections** पेज से कोटेशन बनाएं या सीधे व्हाट्सएप पर संपर्क करें।",
      te: "హోల్‌సేల్ ధరలు ప్రస్తుత క్యాటలాగ్, ఫ్యాబ్రిక్ మరియు బండిల్ ఆధారంగా మారుతాయి.\n\nదయచేసి **Collections** పేజీలో కోట్ లిస్ట్ తయారు చేయగలరు లేదా తాజా ధరల కోసం వాట్సాప్ చేయగలరు.",
    },
    actions: {
      en: [
        { label: "Ask Current Rates", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
        { label: "Open Quote Builder", href: "/collections" },
      ],
      hi: [
        { label: "ताजा रेट पूछें", href: buildWhatsAppUrl("नमस्ते जी, कृपया वर्तमान थोक दरें साझा करें।") },
        { label: "कोटेशन बिल्डर", href: "/collections" },
      ],
      te: [
        { label: "తాజా ధరలు అడగండి", href: buildWhatsAppUrl("నమస్కారం గారు, దయచేసి ప్రస్తుత హోల్‌సేల్ ధరలు పంపగలరు.") },
        { label: "కోట్ బిల్డర్", href: "/collections" },
      ],
    },
  },
  {
    id: "timing",
    phrases: [
      "store timings", "shop timings", "opening time", "closing time", "open today", "open on sunday",
      "sunday open", "timings enti", "eppudu terustaru", "sunday open aa",
    ],
    tokens: [
      "timing", "timings", "hours", "hour", "open", "opening", "close", "closed", "closing", "sunday",
      "holiday", "time", "when", "समय", "रविवार", "వేళలు", "సమయం", "ఆదివారం", "eppudu",
    ],
    answers: {
      en: `**Showroom Hours (IST)**\n• ${BUSINESS.hours.daysEn}\n• ${BUSINESS.hours.sundayEn}\n\nWe look forward to welcoming you to our Vijayawada showroom.`,
      hi: "**शोरूम का समय**\n• सोमवार से शनिवार: सुबह 10:00 – रात 8:00 बजे\n• रविवार: बंद\n\nविजयवाड़ा शोरूम में आपका स्वागत है।",
      te: "**షోరూమ్ పని వేళలు**\n• సోమవారం నుండి శనివారం: ఉదయం 10:00 – రాత్రి 8:00\n• ఆదివారం: సెలవు\n\nపని వేళల్లో దయచేసి మా విజయవాడ షోరూమ్‌ను సందర్శించగలరు.",
    },
  },
  {
    id: "dispatch",
    phrases: [
      "delivery time", "do you deliver", "shipping available", "transport facility", "parcel dispatch",
      "delivery chestara", "transport unda",
    ],
    tokens: [
      "delivery", "shipping", "dispatch", "transport", "courier", "parcel",
      "डिलिवरी", "ट्रांसपोर्ट", "कोरियर", "డెలివరీ", "ట్రాన్స్పోర్ట్", "కొరియర్", "pampistara",
    ],
    answers: {
      en: "Wholesale parcel dispatch and collection are coordinated directly by our showroom team based on your order volume and destination. Please confirm dispatch details with our desk on WhatsApp or by phone.",
      hi: "थोक पार्सल डिस्पैच की व्यवस्था आपके ऑर्डर और शहर के अनुसार हमारी टीम द्वारा सीधे की जाती है। कृपया विवरण हेतु व्हाट्सएप या फोन पर संपर्क करें।",
      te: "హోల్‌సేల్ పార్సెల్ రవాణా వివరాలు మీ ఆర్డర్ మరియు ఊరు ఆధారంగా మా బృందం నేరుగా తెలియజేస్తుంది. దయచేసి వాట్సాప్ లేదా ఫోన్ ద్వారా నిర్ధారించుకోగలరు.",
    },
    actions: {
      en: [{ label: "Confirm Dispatch on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) }],
      hi: [{ label: "डिस्पैच की जानकारी लें", href: buildWhatsAppUrl("नमस्ते जी, कृपया ट्रांसपोर्ट/डिस्पैच की जानकारी दें।") }],
      te: [{ label: "రవాణా వివరాలు అడగండి", href: buildWhatsAppUrl("నమస్కారం గారు, దయచేసి ట్రాన్స్‌పోర్ట్ వివరాలు తెలియజేయగలరు.") }],
    },
  },
  {
    id: "catalogue_cycle",
    phrases: ["new stock", "new arrival", "latest collection", "how often", "fresh stock", "stock update"],
    tokens: ["fresh", "latest", "new", "arrival", "arrivals", "update", "updated", "stock", "cycle"],
    answers: {
      en: "Fresh wholesale catalogues arrive every 10 days across our collections. Message us on WhatsApp to request the latest photos available right now.",
      hi: "हर 10 दिन में हमारे सभी संग्रहों के लिए नए थोक कैटलॉग आते हैं। नवीनतम फोटो के लिए कृपया व्हाट्सएप करें।",
      te: "మా కలెక్షన్లలో ప్రతి 10 రోజులకు కొత్త హోల్‌సేల్ క్యాటలాగ్‌లు వస్తాయి. తాజా ఫోటోల కోసం దయచేసి వాట్సాప్ చేయగలరు.",
    },
    actions: {
      en: [{ label: "Request Latest Photos", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) }],
      hi: [{ label: "नवीनतम फोटो मंगाएं", href: buildWhatsAppUrl("नमस्ते जी, कृपया नवीनतम फोटो भेज दें।") }],
      te: [{ label: "తాజా ఫోటోలు అడగండి", href: buildWhatsAppUrl("నమస్కారం గారు, దయచేసి తాజా క్యాటలాగ్ ఫోటోలు పంపగలరు.") }],
    },
  },
  {
    id: "greeting",
    phrases: ["good morning", "good afternoon", "good evening", "how are you", "hi there", "hello there", "namaste ji"],
    tokens: ["hello", "hi", "hey", "namaste", "namaskaram", "hlo", "नमस्ते", "హలో", "నమస్కారం"],
    answers: CHAT_GREETINGS,
  },
  {
    id: "thanks",
    phrases: ["thank you", "thanks a lot", "many thanks"],
    tokens: ["thank", "thanks", "thankyou", "thx", "dhanyavad", "shukriya", "dhanyavadalu", "धन्यवाद", "शुक्रिया", "ధన్యవాదాలు"],
    answers: {
      en: "You are very welcome. Please feel free to reach out anytime or visit our One Town, Vijayawada showroom.",
      hi: "आपका बहुत-बहुत धन्यवाद जी। किसी भी सहायता के लिए आप कभी भी संपर्क कर सकते हैं।",
      te: "మీకు చాలా ధన్యవాదాలు గారు. మరెప్పుడైనా ఏదైనా అవసరం ఉంటే దయచేసి సంప్రదించగలరు.",
    },
  },
  {
    id: "bye",
    phrases: ["good night", "see you", "talk later"],
    tokens: ["bye", "goodbye"],
    answers: {
      en: "Thank you for visiting Mohan Krishna Garments. Have a pleasant day ahead.",
      hi: "मोहन कृष्णा गारमेंट्स में आने के लिए धन्यवाद जी। आपका दिन शुभ हो।",
      te: "మోహన్ కృష్ణ గార్మెంట్స్‌ను సందర్శించినందుకు ధన్యవాదాలు గారు. శుభ దినం.",
    },
  },
];

export const CHAT_FALLBACK: Record<ChatLang, { text: string; actions: readonly ChatAction[] }> = {
  en: {
    text: "Thank you for asking. To share accurate details, could you please let me know if your question is about **collections**, **wholesale policy**, **showroom address**, **store timings**, or **contact numbers**? You may also reach us directly.",
    actions: [
      { label: "WhatsApp Enquiry", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      { label: "Call +91 94903 35556", href: "tel:+919490335556" },
    ],
  },
  hi: {
    text: "आपके प्रश्न के लिए धन्यवाद जी। कृपया बताएं कि आप **कलेक्शन**, **थोक नियम**, **शोरूम का पता**, **खुलने का समय** या **संपर्क नंबर** में से किसकी जानकारी चाहते हैं? आप सीधे हमसे संपर्क भी कर सकते हैं।",
    actions: [
      { label: "व्हाट्सएप पूछताछ", href: buildWhatsAppUrl("नमस्ते जी, मुझे जानकारी चाहिए।") },
      { label: "कॉल +91 94903 35556", href: "tel:+919490335556" },
    ],
  },
  te: {
    text: "మీ ప్రశ్నకు ధన్యవాదాలు గారు. మీరు **కలెక్షన్లు**, **హోల్‌సేల్ విధానం**, **షోరూమ్ చిరునామా**, **పని వేళలు**, లేదా **ఫోన్ నంబర్ల** గురించి అడుగుతున్నారా? మీరు నేరుగా కూడా మమ్మల్ని సంప్రదించవచ్చు.",
    actions: [
      { label: "వాట్సాప్ విచారణ", href: buildWhatsAppUrl("నమస్కారం గారు, వివరాల కోసం సంప్రదిస్తున్నాను.") },
      { label: "కాల్ +91 94903 35556", href: "tel:+919490335556" },
    ],
  },
};
