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
  en: "Namaste! Welcome to Mohan Krishna Garments. How can I help you with our wholesale collections today?",
  hi: "नमस्ते! मोहन कृष्णा गारमेंट्स में आपका स्वागत है। आज मैं आपकी क्या मदद कर सकता हूँ?",
  te: "నమస్కారం! మోహన్ కృష్ణ గార్మెంట్స్‌కు స్వాగతం. మా హోల్‌సేల్ కలెక్షన్ల గురించి నేను మీకు ఎలా సహాయం చేయగలను?",
};

export const CHAT_LABELS: Record<
  ChatLang,
  {
    title: string;
    subtitle: string;
    statusReady: string;
    copyAddress: string;
    copyPhone: string;
    copied: string;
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
    statusReady: "Showroom Desk · Ready",
    copyAddress: "Copy Address",
    copyPhone: "Copy Number",
    copied: "Copied ✓",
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
    statusReady: "शोरूम डेस्क · ऑनलाइन",
    copyAddress: "पता कॉपी करें",
    copyPhone: "नंबर कॉपी करें",
    copied: "कॉपी हो गया ✓",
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
    statusReady: "షోరూమ్ డెస్క్ · సిద్ధంగా ఉంది",
    copyAddress: "చిరునామా కాపీ",
    copyPhone: "నంబర్ కాపీ",
    copied: "కాపీ అయింది ✓",
    placeholder: "తెలుగు, ఇంగ్లీష్ లేదా హిందీలో అడగండి…",
    send: "సందేశం పంపండి",
    close: "చాట్ మూసివేయండి",
    micStart: "వాయిస్ ఇన్‌పుట్ ప్రారంభించండి",
    micStop: "వాయిస్ ఇన్‌పుట్ ఆపండి",
    micListening: "వింటున్నాను… ఆపడానికి మైక్ నొక్కండి.",
    micUnsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సదుపాయం లేదు. దయచేసి టైప్ చేయండి.",
    micPermissionDenied: "మైక్రోఫోన్ అనుమతి లేదు. దయచేసి బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతి ఇవ్వండి.",
    micError: "వాయిస్ స్పష్టంగా వినబడలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి లేదా టైప్ చేయండి.",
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
      en: "Mohan Krishna Garments & Cloth (Sri Lakshmi Ganapathi Enterprises) is managed by:\n\n• **K.L.N. Gupta** (Proprietor): +91 94401 75226 / +91 83282 32946\n• **K. Krishna Kishore** (Wholesale Sales): +91 94903 35556\n\nFeel free to call during showroom hours (Mon – Sat, 10:00 AM – 8:00 PM IST).",
      hi: "मोहन कृष्णा गारमेंट्स एंड क्लॉथ (श्री लक्ष्मी गणपति एंटरप्राइजेज) का संचालन:\n\n• **श्री के.एल.एन. गुप्ता जी** (प्रोप्राइटर): +91 94401 75226 / +91 83282 32946\n• **श्री के. कृष्णा किशोर जी** (थोक विक्रय): +91 94903 35556\n\nआप कार्य समय (सोमवार – शनिवार, सुबह 10:00 – रात 8:00 बजे) के दौरान संपर्क कर सकते हैं।",
      te: "మోహన్ కృష్ణ గార్మెంట్స్ & క్లాత్ (శ్రీ లక్ష్మి గణపతి ఎంటర్‌ప్రైజెస్) నిర్వహణ:\n\n• **కె.ఎల్.ఎన్. గుప్త గారు** (ప్రొప్రైటర్): +91 94401 75226 / +91 83282 32946\n• **కె. కృష్ణ కిషోర్ గారు** (హోల్‌సేల్ సేల్స్): +91 94903 35556\n\nపని వేళల్లో (సోమవారం – శనివారం, ఉదయం 10:00 – రాత్రి 8:00) మీరు ఫోన్ చేసి మాట్లాడవచ్చు.",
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
      en: "You can reach our wholesale desk on:\n\n• **K. Krishna Kishore**: +91 94903 35556\n• **K.L.N. Gupta**: +91 94401 75226 / +91 83282 32946\n\nShowroom hours: Monday to Saturday, 10:00 AM – 8:00 PM IST.",
      hi: "आप इन नंबरों पर हमारी थोक डेस्क से बात कर सकते हैं:\n\n• **श्री के. कृष्णा किशोर जी**: +91 94903 35556\n• **श्री के.एल.एन. गुप्ता जी**: +91 94401 75226 / +91 83282 32946\n\nसमय: सोमवार से शनिवार, सुबह 10:00 – रात 8:00 बजे।",
      te: "మా హోల్‌సేల్ డెస్క్‌ను ఈ నంబర్లలో సంప్రదించవచ్చు:\n\n• **కె. కృష్ణ కిషోర్ గారు**: +91 94903 35556\n• **కె.ఎల్.ఎన్. గుప్త గారు**: +91 94401 75226 / +91 83282 32946\n\nపని వేళలు: సోమవారం నుండి శనివారం, ఉదయం 10:00 – రాత్రి 8:00.",
    },
    actions: {
      en: [
        { label: "Call +91 94903 35556", href: "tel:+919490335556" },
        { label: "Message on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      ],
      hi: [
        { label: "कॉल +91 94903 35556", href: "tel:+919490335556" },
        { label: "व्हाट्सएप पर संदेश भेजें", href: buildWhatsAppUrl("नमस्ते, मुझे थोक ऑर्डर के बारे में जानकारी चाहिए।") },
      ],
      te: [
        { label: "కాల్ +91 94903 35556", href: "tel:+919490335556" },
        { label: "వాట్సాప్‌లో మెసేజ్ చేయండి", href: buildWhatsAppUrl("నమస్కారం, హోల్‌సేల్ వివరాల కోసం సంప్రదిస్తున్నాను.") },
      ],
    },
  },
  {
    id: "email",
    phrases: ["email address", "mail id", "email id", "gmail address"],
    tokens: ["email", "mail", "gmail", "ईमेल", "మెయిల్"],
    answers: {
      en: `You can email us at **${BUSINESS.email}**. For quicker replies, feel free to message us on WhatsApp.`,
      hi: `आप हमें **${BUSINESS.email}** पर ईमेल भेज सकते हैं। जल्दी उत्तर के लिए आप व्हाट्सएप पर भी संदेश भेज सकते हैं।`,
      te: `మీరు మాకు **${BUSINESS.email}** కు మెయిల్ పంపవచ్చు. త్వరగా సమాధానం కావాలంటే వాట్సాప్‌లో మెసేజ్ చేయండి.`,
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
      hi: `**शोरूम का पता**\n${BUSINESS.brandName}\n${showroomAddress}\n\nनज़दीकी स्थान:\n• विजयवाड़ा रेलवे स्टेशन (BZA): ${BUSINESS.landmarks.railwayKm}\n• PNBS बस स्टैंड: ${BUSINESS.landmarks.busStandKm}`,
      te: `**షోరూమ్ చిరునామా**\n${BUSINESS.brandName}\n${showroomAddress}\n\nసమీప గుర్తులు:\n• విజయవాడ రైల్వే స్టేషన్ (BZA): ${BUSINESS.landmarks.railwayKm}\n• PNBS బస్ స్టాండ్: ${BUSINESS.landmarks.busStandKm}`,
    },
    actions: {
      en: [
        { label: "Open Google Maps", href: BUSINESS.mapsUrl },
        { label: "Ask Directions on WhatsApp", href: buildWhatsAppUrl(buildDirectionsEnquiryMessage()) },
      ],
      hi: [
        { label: "गूगल मैप्स खोलें", href: BUSINESS.mapsUrl },
        { label: "व्हाट्सएप पर लोकेशन मांगें", href: buildWhatsAppUrl("नमस्ते, कृपया दुकान का लोकेशन लिंक भेज दें।") },
      ],
      te: [
        { label: "గూగుల్ మ్యాప్స్ తెరవండి", href: BUSINESS.mapsUrl },
        { label: "వాట్సాప్‌లో లొకేషన్ అడగండి", href: buildWhatsAppUrl("నమస్కారం, దయచేసి షోరూమ్ లొకేషన్ లింక్ పంపండి.") },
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
      en: "Our wholesale ladies wear collections include:\n\n• **3-Piece Sets** (Top, Bottom & Dupatta)\n• **Lehangas** (Bridal & Festive)\n• **Nightwear** (Pure Combed Cotton)\n• **Leggings** (50+ Shades, 4-Way Stretch)\n• **Fancy Wear** (Fusion Edit)\n• **Co-ord Sets** (Full Size-Set Bundles)\n\nFresh stock arrives every 10 days.",
      hi: "हमारे थोक संग्रह में ये श्रेणियां उपलब्ध हैं:\n\n• **3-पीस सेट** (टॉप, बॉटम और दुपट्टा)\n• **लहंगे** (ब्राइडल एवं फेस्टिव)\n• **नाइटवियर** (शुद्ध कॉटन)\n• **लेगिंग्स** (50+ रंग, 4-वे स्ट्रेच)\n• **फैंसी वियर** (फ्यूजन एडिट)\n• **को-ऑर्ड सेट** (फुल साइज बंडल)\n\nहर 10 दिन में नया स्टॉक आता है।",
      te: "మా హోల్‌సేల్ కలెక్షన్లలో ఇవి అందుబాటులో ఉంటాయి:\n\n• **3-పీస్ సెట్స్** (టాప్, బాటమ్ & దుపట్టా)\n• **లెహంగాలు** (బ్రైడల్ & ఫెస్టివ్)\n• **నైట్‌వేర్** (స్వచ్ఛమైన కాటన్)\n• **లెగ్గింగ్స్** (50+ రంగులు, 4-వే స్ట్రెచ్)\n• **ఫ్యాన్సీ వేర్** (ఫ్యూజన్ ఎడిట్)\n• **కో-ఆర్డ్ సెట్స్** (పూర్తి సైజ్ బండిల్స్)\n\nప్రతి 10 రోజులకు కొత్త స్టాక్ వస్తుంది.",
    },
    actions: {
      en: [
        { label: "Explore Collections", href: "/collections" },
        { label: "Message on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      ],
      hi: [
        { label: "कलेक्शन देखें", href: "/collections" },
        { label: "व्हाट्सएप पर पूछें", href: buildWhatsAppUrl("नमस्ते, कृपया नए कलेक्शन की जानकारी भेज दें।") },
      ],
      te: [
        { label: "కలెక్షన్లు చూడండి", href: "/collections" },
        { label: "వాట్సాప్‌లో అడగండి", href: buildWhatsAppUrl("నమస్కారం, దయచేసి కొత్త క్యాటలాగ్ వివరాలు పంపండి.") },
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
      en: "We deal strictly in **wholesale** for retail shops, boutiques, and resellers.\n\n• Single pieces for personal use are not sold.\n• Bundle sizes vary by category (full size-set bundles or colour packs).\n\nMessage us on WhatsApp if you need details for any specific category.",
      hi: "हम केवल खुदरा दुकानदारों, बुटीक और रीसेलर्स के लिए **थोक (Wholesale Only)** में व्यापार करते हैं।\n\n• व्यक्तिगत उपयोग के लिए सिंगल पीस नहीं बेचा जाता।\n• बंडल का आकार श्रेणी के अनुसार अलग-अलग होता है।\n\nकिसी भी श्रेणी की जानकारी के लिए व्हाट्सएप पर संदेश भेजें।",
      te: "మేము కేవలం రిటైల్ షాపులు, బొటిక్‌లు మరియు రీసేలర్లకు మాత్రమే **హోల్‌సేల్‌లో** విక్రయిస్తాము.\n\n• వ్యక్తిగత వాడకం కోసం సింగిల్ పీస్ ఇవ్వము.\n• బండిల్ సైజ్ కేటగిరీ ఆధారంగా మారుతుంది.\n\nఏదైనా కేటగిరీ వివరాలు కావాలంటే వాట్సాప్‌లో మెసేజ్ చేయండి.",
    },
    actions: {
      en: [
        { label: "Browse Collections", href: "/collections" },
        { label: "Message on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      ],
      hi: [
        { label: "कलेक्शन देखें", href: "/collections" },
        { label: "व्हाट्सएप पर संदेश भेजें", href: buildWhatsAppUrl("नमस्ते, मुझे थोक ऑर्डर के नियमों की जानकारी चाहिए।") },
      ],
      te: [
        { label: "కలెక్షన్లు చూడండి", href: "/collections" },
        { label: "వాట్సాప్‌లో మెసేజ్ చేయండి", href: buildWhatsAppUrl("నమస్కారం, హోల్‌సేల్ వివరాల కోసం సంప్రదిస్తున్నాను.") },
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
      "price", "prices", "pricing", "rate", "rates", "cost", "budget", "discount",
      "रेट", "भाव", "कीमत", "ధర", "ధరలు", "రేటు", "entha", "dhara",
    ],
    answers: {
      en: "Wholesale pricing is not listed online.\n\nFor any pricing or stock queries, please message our showroom team directly on WhatsApp or visit us in One Town, Vijayawada.",
      hi: "वेबसाइट पर थोक कीमतें नहीं दी जाती हैं।\n\nरेट या स्टॉक से जुड़े किसी भी सवाल के लिए कृपया सीधे व्हाट्सएप पर संदेश भेजें या वन टाउन, विजयवाड़ा शोरूम आएं।",
      te: "వెబ్‌సైట్‌లో హోల్‌సేల్ ధరలు అందుబాటులో ఉండవు.\n\nధరలు లేదా స్టాక్ గురించి ఏవైనా ప్రశ్నలు ఉంటే దయచేసి నేరుగా వాట్సాప్‌లో మెసేజ్ చేయండి లేదా వన్ టౌన్, విజయవాడ షోరూమ్‌కు రండి.",
    },
    actions: {
      en: [
        { label: "Message on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
        { label: "Browse Collections", href: "/collections" },
      ],
      hi: [
        { label: "व्हाट्सएप पर संदेश भेजें", href: buildWhatsAppUrl("नमस्ते, मुझे थोक रेट की जानकारी चाहिए।") },
        { label: "कलेक्शन देखें", href: "/collections" },
      ],
      te: [
        { label: "వాట్సాప్‌లో మెసేజ్ చేయండి", href: buildWhatsAppUrl("నమస్కారం, హోల్‌సేల్ వివరాల కోసం సంప్రదిస్తున్నాను.") },
        { label: "కలెక్షన్లు చూడండి", href: "/collections" },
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
      en: `**Showroom Hours (IST)**\n• ${BUSINESS.hours.daysEn}\n• ${BUSINESS.hours.sundayEn}`,
      hi: "**शोरूम का समय**\n• सोमवार से शनिवार: सुबह 10:00 – रात 8:00 बजे\n• रविवार: बंद",
      te: "**షోరూమ్ పని వేళలు**\n• సోమవారం నుండి శనివారం: ఉదయం 10:00 – రాత్రి 8:00\n• ఆదివారం: సెలవు",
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
      en: "Parcel dispatch and transport are arranged directly by our showroom team depending on your order and location. Please message us on WhatsApp or call to confirm.",
      hi: "पार्सल डिस्पैच और ट्रांसपोर्ट की व्यवस्था आपके ऑर्डर और शहर के अनुसार हमारी टीम करती है। जानकारी के लिए कृपया व्हाट्सएप या कॉल करें।",
      te: "పార్సెల్ మరియు ట్రాన్స్‌పోర్ట్ ఏర్పాట్లు మీ ఆర్డర్, ఊరు ఆధారంగా మా షోరూమ్ బృందం చూసుకుంటుంది. వివరాల కోసం వాట్సాప్ లేదా ఫోన్ చేయండి.",
    },
    actions: {
      en: [{ label: "Confirm on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) }],
      hi: [{ label: "व्हाट्सएप पर पूछें", href: buildWhatsAppUrl("नमस्ते, कृपया ट्रांसपोर्ट/डिस्पैच की जानकारी दें।") }],
      te: [{ label: "వాట్సాప్‌లో అడగండి", href: buildWhatsAppUrl("నమస్కారం, దయచేసి ట్రాన్స్‌పోర్ట్ వివరాలు చెప్పండి.") }],
    },
  },
  {
    id: "catalogue_cycle",
    phrases: ["new stock", "new arrival", "latest collection", "how often", "fresh stock", "stock update"],
    tokens: ["fresh", "latest", "new", "arrival", "arrivals", "update", "updated", "stock", "cycle"],
    answers: {
      en: "Fresh stock arrives every 10 days across all our categories. Message us on WhatsApp to see what's currently in.",
      hi: "हर 10 दिन में सभी श्रेणियों में नया स्टॉक आता है। ताज़ा स्टॉक देखने के लिए व्हाट्सएप पर संदेश भेजें।",
      te: "అన్ని కేటగిరీలలో ప్రతి 10 రోజులకు కొత్త స్టాక్ వస్తుంది. ప్రస్తుతం ఉన్న స్టాక్ వివరాలు తెలుసుకోవడానికి వాట్సాప్ చేయండి.",
    },
    actions: {
      en: [{ label: "Message on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) }],
      hi: [{ label: "व्हाट्सएप पर पूछें", href: buildWhatsAppUrl("नमस्ते, कृपया नए स्टॉक की जानकारी भेज दें।") }],
      te: [{ label: "వాట్సాప్‌లో అడగండి", href: buildWhatsAppUrl("నమస్కారం, ప్రస్తుతం ఉన్న కొత్త స్టాక్ వివరాలు పంపండి.") }],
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
      en: "You're very welcome! Reach out anytime if you have more questions.",
      hi: "आपका बहुत-बहुत धन्यवाद! कोई भी अन्य सवाल हो तो बेझिझक पूछें।",
      te: "మీకు చాలా ధన్యవాదాలు! ఇంకేదైనా సందేహం ఉంటే ఎప్పుడైనా అడగవచ్చు.",
    },
  },
  {
    id: "bye",
    phrases: ["good night", "see you", "talk later"],
    tokens: ["bye", "goodbye"],
    answers: {
      en: "Thank you for visiting Mohan Krishna Garments. Have a great day!",
      hi: "मोहन कृष्णा गारमेंट्स से बात करने के लिए धन्यवाद। आपका दिन शुभ हो!",
      te: "మోహన్ కృష్ణ గార్మెంట్స్‌ను సంప్రదించినందుకు ధన్యవాదాలు. మీకు శుభ దినం!",
    },
  },
];

export const CHAT_FALLBACK: Record<ChatLang, { text: string; actions: readonly ChatAction[] }> = {
  en: {
    text: "I couldn't quite catch that. I can help with our **collections**, **wholesale policy**, **showroom address**, **store timings**, or **contact numbers** — or you can message our team directly.",
    actions: [
      { label: "Message on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      { label: "Call +91 94903 35556", href: "tel:+919490335556" },
    ],
  },
  hi: {
    text: "क्षमा करें, मैं आपका प्रश्न ठीक से समझ नहीं पाया। मैं **कलेक्शन**, **थोक नियम**, **शोरूम का पता**, **खुलने का समय**, या **संपर्क नंबर** से जुड़ी जानकारी दे सकता हूँ — या आप सीधे हमारी टीम को संदेश भेज सकते हैं।",
    actions: [
      { label: "व्हाट्सएप पर संदेश भेजें", href: buildWhatsAppUrl("नमस्ते, मुझे थोड़ी जानकारी चाहिए।") },
      { label: "कॉल +91 94903 35556", href: "tel:+919490335556" },
    ],
  },
  te: {
    text: "క్షమించండి, మీరు అడిగింది నాకు స్పష్టంగా అర్థం కాలేదు. నేను **కలెక్షన్లు**, **హోల్‌సేల్ విధానం**, **షోరూమ్ చిరునామా**, **పని వేళలు**, లేదా **ఫోన్ నంబర్ల** గురించి సహాయం చేయగలను — లేదా నేరుగా మా బృందానికి మెసేజ్ చేయండి.",
    actions: [
      { label: "వాట్సాప్‌లో మెసేజ్ చేయండి", href: buildWhatsAppUrl("నమస్కారం, నాకు కొన్ని వివరాలు కావాలి.") },
      { label: "కాల్ +91 94903 35556", href: "tel:+919490335556" },
    ],
  },
};
