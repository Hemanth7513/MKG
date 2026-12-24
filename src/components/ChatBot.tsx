"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { STORE_INFO, buildWhatsAppUrl } from "@/lib/data";
import { HERITAGE_EASE } from "@/lib/framer";

type ChatLang = "en" | "hi" | "te";

interface ActionButton {
  label: string;
  href: string;
}

interface Message {
  id: number;
  from: "bot" | "user";
  text: string;
  isWelcome?: boolean;
  actions?: ActionButton[];
}

interface IntentFAQ {
  id: string;
  keywords: string[];
  phrases?: string[];
  answers: Record<ChatLang, string>;
  actions?: Record<ChatLang, ActionButton[]>;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

// ── Respectful, Natural Knowledge Base (EN · HI · TE) ─────────────────────
const faqs: IntentFAQ[] = [
  {
    id: "owners",
    keywords: [
      "owner", "owners", "proprietor", "proprietors", "gupta", "kishore", "kln",
      "krishna", "management", "founder", "head", "contact person",
      "मालिक", "ओनर", "यजमानी", "ఓనర్", "గుప్త", "కిషోర్", "yazamani", "garu",
    ],
    phrases: [
      "who is the owner", "who owns the shop", "owner name", "proprietor name",
      "owner evaru", "proprietor evaru", "owner peru", "owners evaru", "gupta garu",
      "kishore garu", "yazamani evaru", "shop owner evaru", "owner details",
    ],
    answers: {
      en: "Mohan Krishna Garments & Sri Lakshmi Ganapathi Enterprises is led by:\n\n• **K.L.N. Gupta** — +91 94401 75226 / +91 83282 32946\n• **K. Krishna Kishore** — +91 94903 35556 / +91 93479 82187\n\nPlease feel free to call or message them directly for any business enquiry.",
      hi: "मोहन कृष्णा गारमेंट्स एवं श्री लक्ष्मी गणपति एंटरप्राइजेज का संचालन इनके द्वारा किया जाता है:\n\n• **श्री के.एल.एन. गुप्ता जी** — +91 94401 75226 / +91 83282 32946\n• **श्री के. कृष्णा किशोर जी** — +91 94903 35556 / +91 93479 82187\n\nकिसी भी व्यावसायिक जानकारी के लिए आप निस्संकोच सीधे कॉल या व्हाट्सएप कर सकते हैं।",
      te: "మోహన్ కృష్ణ గార్మెంట్స్ & శ్రీ లక్ష్మి గణపతి ఎంటర్‌ప్రైజెస్ వారి వివరాలు:\n\n• **కె.ఎల్.ఎన్. గుప్త గారు** — +91 94401 75226 / +91 83282 32946\n• **కె. కృష్ణ కిషోర్ గారు** — +91 94903 35556 / +91 93479 82187\n\nఏదైనా వ్యాపార విచారణ కోసం దయచేసి నేరుగా వారిని సంప్రదించగలరు.",
    },
    actions: {
      en: [
        { label: "Call K.L.N. Gupta", href: STORE_INFO.contacts.gupta.primaryHref },
        { label: "Call K. Krishna Kishore", href: STORE_INFO.contacts.kishore.primaryHref },
        { label: "WhatsApp", href: buildWhatsAppUrl("Namaste, I have a wholesale enquiry.") },
      ],
      hi: [
        { label: "गुप्ता जी को कॉल करें", href: STORE_INFO.contacts.gupta.primaryHref },
        { label: "किशोर जी को कॉल करें", href: STORE_INFO.contacts.kishore.primaryHref },
        { label: "व्हाट्सएप करें", href: buildWhatsAppUrl("नमस्ते जी, मुझे थोक ऑर्डर की जानकारी चाहिए।") },
      ],
      te: [
        { label: "గుప్త గారికి కాల్ చేయండి", href: STORE_INFO.contacts.gupta.primaryHref },
        { label: "కిషోర్ గారికి కాల్ చేయండి", href: STORE_INFO.contacts.kishore.primaryHref },
        { label: "వాట్సాప్ చేయండి", href: buildWhatsAppUrl("నమస్కారం గారు, హోల్‌సేల్ విచారణ కోసం సంప్రదిస్తున్నాను.") },
      ],
    },
  },
  {
    id: "phone",
    keywords: [
      "phone", "mobile", "number", "call", "contact number", "cell", "telephone",
      "ring", "नंबर", "फोन", "कॉल", "నెంబర్", "ఫోన్", "కాల్", "numbers",
    ],
    phrases: [
      "phone number", "mobile number", "contact number", "how to call", "call number",
      "number ivvandi", "phone number enti", "number enti", "call cheyala",
      "phone number cheppandi", "number cheppandi", "phone num",
    ],
    answers: {
      en: "You can reach our showroom directly on:\n\n• **K.L.N. Gupta** — +91 94401 75226 / +91 83282 32946\n• **K. Krishna Kishore** — +91 94903 35556 / +91 93479 82187\n\nHours: Monday to Saturday, 10:00 AM to 8:00 PM.",
      hi: "आप हमारी दुकान पर सीधे इन नंबरों से संपर्क कर सकते हैं:\n\n• **श्री के.एल.एन. गुप्ता जी** — +91 94401 75226 / +91 83282 32946\n• **श्री के. कृष्णा किशोर जी** — +91 94903 35556 / +91 93479 82187\n\nसमय: सोमवार से शनिवार, सुबह 10:00 से रात 8:00 बजे तक।",
      te: "మీరు మా షోరూమ్‌ను నేరుగా ఈ నంబర్లలో సంప్రదించవచ్చు:\n\n• **కె.ఎల్.ఎన్. గుప్త గారు** — +91 94401 75226 / +91 83282 32946\n• **కె. కృష్ణ కిషోర్ గారు** — +91 94903 35556 / +91 93479 82187\n\nవేళలు: సోమవారం నుండి శనివారం, ఉదయం 10:00 నుండి రాత్రి 8:00 వరకు.",
    },
    actions: {
      en: [
        { label: "Call +91 93479 82187", href: STORE_INFO.contacts.kishore.primaryHref },
        { label: "Call +91 94401 75226", href: STORE_INFO.contacts.gupta.primaryHref },
      ],
      hi: [
        { label: "कॉल +91 93479 82187", href: STORE_INFO.contacts.kishore.primaryHref },
        { label: "कॉल +91 94401 75226", href: STORE_INFO.contacts.gupta.primaryHref },
      ],
      te: [
        { label: "కాల్ +91 93479 82187", href: STORE_INFO.contacts.kishore.primaryHref },
        { label: "కాల్ +91 94401 75226", href: STORE_INFO.contacts.gupta.primaryHref },
      ],
    },
  },
  {
    id: "location",
    keywords: [
      "location", "address", "where", "find", "shop", "store", "mall", "floor",
      "convent", "street", "one town", "vijayawada", "andhra", "map", "directions",
      "पता", "कहाँ", "दुकान", "लॉकेशन", "లొకేషన్", "అడ్రస్", "ఎక్కడ", "విజయవాడ",
      "వన్ టౌన్", "ekkada", "ekada", "ekda",
    ],
    phrases: [
      "where is shop", "where are you located", "store address", "shop address",
      "how to reach", "google maps", "shop ekkada", "address enti", "address cheppandi",
      "location ekkada", "ekkada undi", "shop ekkada undi", "vijayawada ekkada",
      "one town ekkada", "address ivvandi",
    ],
    answers: {
      en: "**Showroom Address**\n\nMohan Krishna Garments & Sri Lakshmi Ganapathi Enterprises\n3rd Floor, A Block, Naaganna Trade One Mall,\nConvent Street, One Town,\nVijayawada — 520001, Andhra Pradesh\n\nWe warmly welcome your visit.",
      hi: "**हमारे शोरूम का पता**\n\nमोहन कृष्णा गारमेंट्स एवं श्री लक्ष्मी गणपति एंटरप्राइजेज\nतीसरी मंजिल, ए ब्लॉक, नागन्ना ट्रेड वन मॉल,\nकॉन्वेंट स्ट्रीट, वन टाउन,\nविजयवाड़ा — 520001, आंध्र प्रदेश\n\nआपका हमारे शोरूम में सादर स्वागत है।",
      te: "**మా షోరూమ్ చిరునామా**\n\nమోహన్ కృష్ణ గార్మెంట్స్ & శ్రీ లక్ష్మి గణపతి ఎంటర్‌ప్రైజెస్\n3వ అంతస్తు, A బ్లాక్, నాగన్న ట్రేడ్ వన్ మాల్,\nకాన్వెంట్ స్ట్రీట్, వన్ టౌన్,\nవిజయవాడ — 520001, ఆంధ్రప్రదేశ్\n\nదయచేసి మా షోరూమ్‌ను సందర్శించగలరు.",
    },
    actions: {
      en: [
        { label: "Open in Google Maps", href: STORE_INFO.mapsUrl },
        { label: "Directions on WhatsApp", href: buildWhatsAppUrl("Namaste, could you please share the showroom location link?") },
      ],
      hi: [
        { label: "गूगल मैप्स में देखें", href: STORE_INFO.mapsUrl },
        { label: "व्हाट्सएप पर लोकेशन लें", href: buildWhatsAppUrl("नमस्ते जी, कृपया दुकान की लोकेशन लिंक भेज दें।") },
      ],
      te: [
        { label: "గూగుల్ మ్యాప్స్‌లో చూడండి", href: STORE_INFO.mapsUrl },
        { label: "వాట్సాప్‌లో లొకేషన్ అడగండి", href: buildWhatsAppUrl("నమస్కారం గారు, దయచేసి షోరూమ్ లొకేషన్ లింక్ పంపగలరు.") },
      ],
    },
  },
  {
    id: "products",
    keywords: [
      "product", "products", "fabric", "fabrics", "varieties", "variety", "catalogue",
      "catalog", "collection", "collections", "items", "saree", "sarees",
      "kurti", "kurtis", "lehanga", "lehenga", "suit", "suits", "dress", "ladies wear",
      "nightwear", "leggings", "coord", "co-ord", "cloth", "garments",
      "कपड़ा", "कपड़े", "उत्पाद", "वैरायटी", "डिजाइन", "लहंगा", "कुर्ती", "सूट",
      "కలెక్షన్", "బట్టలు", "కుర్తీలు", "లెహంగా", "చీరలు", "సూట్లు", "సరుకు", "battalu", "ammutaru",
    ],
    phrases: [
      "what products do you sell", "what items do you have", "show collection",
      "catalogue photos", "do you sell sarees", "do you have kurtis",
      "em em battalu", "em ammutaru", "kurtilu unnaya", "battalu unnaya",
      "stock vachinda", "collection enti", "items enti",
    ],
    answers: {
      en: "**Wholesale Product Range**\n\n• 3-Piece Sets (Top, Bottom & Dupatta)\n• Lehangas & Bridal Festive Wear\n• Fancy & Contemporary Fusion Wear\n• Pure Cotton Nightwear\n• 4-Way Stretch Leggings (50+ Shades)\n• Co-ord Sets\n\n*Fresh stock arrives every 10 days directly from Ahmedabad & Surat.*",
      hi: "**हमारी थोक उत्पाद श्रृंखला**\n\n• 3-पीस सेट (टॉप, बॉटम व दुपट्टा)\n• लहंगे और फेस्टिव कलेक्शन\n• फैंसी एवं फ्यूजन वियर\n• शुद्ध कॉटन नाइटवियर\n• 4-वे स्ट्रेच लेगिंग्स (50+ रंग)\n• को-ऑर्ड सेट\n\n*हर 10 दिन में अहमदाबाद और सूरत से नया स्टॉक आता है।*",
      te: "**మా హోల్‌సేల్ కలెక్షన్లు**\n\n• 3-పీస్ సెట్స్ (టాప్, బాటమ్ & దుపట్టా)\n• లెహంగాలు & ఫెస్టివ్ వేర్\n• ఫ్యాన్సీ & ఫ్యూజన్ వేర్\n• స్వచ్ఛమైన కాటన్ నైట్‌వేర్\n• 4-వే స్ట్రెచ్ లెగ్గింగ్స్ (50+ రంగులు)\n• కో-ఆర్డ్ సెట్స్\n\n*ప్రతి 10 రోజులకు అహ్మదాబాద్ & సూరత్ నుండి కొత్త స్టాక్ వస్తుంది.*",
    },
    actions: {
      en: [
        { label: "View Collections", href: "/collections" },
        { label: "Request Catalogue", href: buildWhatsAppUrl("Namaste, please share your latest wholesale catalogue photos.") },
      ],
      hi: [
        { label: "कलेक्शन देखें", href: "/collections" },
        { label: "कैटलॉग मंगाएं", href: buildWhatsAppUrl("नमस्ते जी, कृपया नवीनतम थोक कैटलॉग फोटो भेज दें।") },
      ],
      te: [
        { label: "కలెక్షన్లు చూడండి", href: "/collections" },
        { label: "క్యాటలాగ్ అడగండి", href: buildWhatsAppUrl("నమస్కారం గారు, దయచేసి కొత్త హోల్‌సేల్ క్యాటలాగ్ ఫోటోలు పంపగలరు.") },
      ],
    },
  },
  {
    id: "wholesale",
    keywords: [
      "wholesale", "bulk", "order", "minimum", "moq", "retailer", "reseller", "dealer",
      "business", "single", "personal", "individual", "pieces", "thok",
      "थोक", "होलसेल", "बल्क", "होलसेलर", "హోల్సేల్", "బల్క్", "రిటైలర్", "వ్యాపారం", "isthara", "istara",
    ],
    phrases: [
      "do you sell single piece", "minimum order quantity", "moq for order",
      "retail or wholesale", "wholesale only", "wholesale aa", "retail aa",
      "single piece isthara", "single piece istara", "bulk order", "moq enti",
      "kaneesa order", "retailers", "resellers",
    ],
    answers: {
      en: "**Wholesale Policy**\n\nWe deal strictly in wholesale for retail shops, boutiques, and resellers.\n\n• Single pieces are not available for personal use.\n• Minimum order is typically one full set bundle, depending on the category.\n\nPlease contact our desk for current dealer terms.",
      hi: "**थोक विक्रय नीति**\n\nहम केवल खुदरा दुकानदारों, बुटीक संचालकों और रीसेलर्स के लिए थोक में ही माल देते हैं।\n\n• व्यक्तिगत उपयोग हेतु सिंगल पीस उपलब्ध नहीं है।\n• न्यूनतम ऑर्डर आमतौर पर श्रेणी के अनुसार पूरा सेट बंडल होता है।\n\nडीलर शर्तों के लिए कृपया हमसे संपर्क करें।",
      te: "**హోల్‌సేల్ అమ్మకాల విధానం**\n\nమేము కేవలం రిటైల్ షాపులు, బొటిక్‌లు మరియు రీసేలర్లకు మాత్రమే హోల్‌సేల్‌గా సరఫరా చేస్తాము.\n\n• వ్యక్తిగత వాడకం కోసం సింగిల్ పీస్ ఇవ్వబడదు.\n• కనీస ఆర్డర్ (MOQ) సాధారణంగా పూర్తి సెట్ బండిల్ ఆధారంగా ఉంటుంది.\n\nవివరాల కోసం దయచేసి మమ్మల్ని సంప్రదించగలరు.",
    },
    actions: {
      en: [
        { label: "Wholesale Enquiry", href: buildWhatsAppUrl("Namaste, I am a retailer enquiring about wholesale terms.") },
        { label: "Call Sales Desk", href: STORE_INFO.contacts.kishore.primaryHref },
      ],
      hi: [
        { label: "थोक पूछताछ करें", href: buildWhatsAppUrl("नमस्ते जी, मैं एक रिटेलर हूँ और थोक ऑर्डर की जानकारी चाहता हूँ।") },
        { label: "सेल्स डेस्क को कॉल करें", href: STORE_INFO.contacts.kishore.primaryHref },
      ],
      te: [
        { label: "హోల్‌సేల్ విచారణ", href: buildWhatsAppUrl("నమస్కారం గారు, నేను రిటైలర్‌ని. హోల్‌సేల్ వివరాల కోసం సంప్రదిస్తున్నాను.") },
        { label: "సేల్స్ డెస్క్‌కు కాల్ చేయండి", href: STORE_INFO.contacts.kishore.primaryHref },
      ],
    },
  },
  {
    id: "price",
    keywords: [
      "price", "prices", "cost", "rate", "rates", "pricing", "discount", "margin",
      "रेट", "भाव", "कीमत", "पैसा", "entha", "ధర", "ధరలు", "రేటు", "dhara", "costu",
    ],
    phrases: [
      "how much", "what is the price", "price list", "wholesale rate", "discount rate",
      "how much cost", "rates entha", "cost entha", "dhara entha", "rate entha",
      "discount isthara", "entha padutundi", "rates cheppandi", "price entha", "rates ivvandi",
    ],
    answers: {
      en: "Because we source directly from mills in Ahmedabad and Surat, we offer direct wholesale rates designed for healthy retail margins.\n\nPricing varies by catalogue and fabric — please message us on WhatsApp or call for current quotes.",
      hi: "अहमदाबाद और सूरत की मिलों से सीधा माल लाने के कारण हम प्रतिस्पर्धी थोक दरें देते हैं, जिससे रिटेलर्स को अच्छा लाभ मिल सके।\n\nदरें कैटलॉग और कपड़े के अनुसार बदलती हैं। कृपया ताजा रेट जानने के लिए कॉल या व्हाट्सएप करें।",
      te: "అహ్మదాబాద్ మరియు సూరత్ మిల్లుల నుండి నేరుగా సేకరించడం వలన మేము సరసమైన హోల్‌సేల్ ధరలను అందిస్తున్నాము.\n\nధరలు క్యాటలాగ్ మరియు ఫ్యాబ్రిక్ ఆధారంగా మారుతాయి. తాజా రేట్ల కోసం దయచేసి కాల్ లేదా వాట్సాప్ చేయగలరు.",
    },
    actions: {
      en: [{ label: "Request Price Range", href: buildWhatsAppUrl("Namaste, could you please share the current wholesale price range?") }],
      hi: [{ label: "रेट की जानकारी लें", href: buildWhatsAppUrl("नमस्ते जी, कृपया वर्तमान थोक दरें साझा करें।") }],
      te: [{ label: "ధరల వివరాలు అడగండి", href: buildWhatsAppUrl("నమస్కారం గారు, దయచేసి ప్రస్తుత హోల్‌సేల్ ధరల వివరాలు పంపగలరు.") }],
    },
  },
  {
    id: "timing",
    keywords: [
      "timing", "timings", "hours", "open", "close", "time", "sunday", "sundays", "holiday",
      "समय", "कब खुलता", "कब बंद", "रविवार", "సమయం", "ఎప్పుడు", "వేళలు", "ఆదివారం",
      "eppudu", "epudu", "terustaru", "moostaru",
    ],
    phrases: [
      "store timings", "shop timing", "opening time", "closing time", "is shop open on sunday",
      "timings enti", "shop eppudu terustaru", "eppudu moostaru", "sunday open aa",
      "sunday untunda", "samayam enti", "epudu ravachhu", "sunday shop untada", "timings cheppandi",
    ],
    answers: {
      en: "**Showroom Hours**\n\n• Monday to Saturday: 10:00 AM – 8:00 PM\n• Sunday: Closed\n\nWe look forward to hosting you in Vijayawada.",
      hi: "**शोरूम खुलने का समय**\n\n• सोमवार से शनिवार: सुबह 10:00 – रात 8:00 बजे\n• रविवार: बंद\n\nविजयवाड़ा में आपका स्वागत है।",
      te: "**షోరూమ్ పని వేళలు**\n\n• సోమవారం నుండి శనివారం: ఉదయం 10:00 – రాత్రి 8:00\n• ఆదివారం: సెలవు\n\nపని వేళల్లో దయచేసి మమ్మల్ని సందర్శించగలరు.",
    },
  },
  {
    id: "delivery",
    keywords: [
      "delivery", "shipping", "dispatch", "transport", "courier", "parcel",
      "telangana", "andhra", "hyderabad", "vizag",
      "डिलिवरी", "भेजना", "कोरियर", "ట్రాన్స్పోర్ట్", "డెలివరీ", "కొరియర్", "pampistara", "chestara",
    ],
    phrases: [
      "do you deliver", "shipping available", "transport facility", "delivery to other state",
      "transport unda", "delivery chestara", "pampistara", "courier unda",
      "other state pampistara", "districts pampistara", "parcel pampistara",
    ],
    answers: {
      en: "We arrange regular wholesale dispatch across Andhra Pradesh, Telangana, and other states through dependable transport and courier partners.\n\nPlease message our desk with your town and order preference for dispatch details.",
      hi: "हम विश्वसनीय ट्रांसपोर्ट और कूरियर सेवाओं के माध्यम से आंध्र प्रदेश, तेलंगाना और अन्य राज्यों में थोक माल भेजते हैं।\n\nडिस्पैच की जानकारी के लिए कृपया अपने शहर का नाम व्हाट्सएप करें।",
      te: "ఆంధ్రప్రదేశ్, తెలంగాణ మరియు ఇతర రాష్ట్రాలకు నమ్మకమైన ట్రాన్స్‌పోర్ట్ మరియు కొరియర్ ద్వారా మేము సరుకును పంపిస్తాము.\n\nరవాణా వివరాల కోసం దయచేసి మీ ఊరి పేరుతో వాట్సాప్ చేయగలరు.",
    },
    actions: {
      en: [{ label: "Transport Enquiry", href: buildWhatsAppUrl("Namaste, I would like to enquire about transport and dispatch.") }],
      hi: [{ label: "ट्रांसपोर्ट की जानकारी लें", href: buildWhatsAppUrl("नमस्ते जी, कृपया ट्रांसपोर्ट और डिलीवरी की जानकारी दें।") }],
      te: [{ label: "రవాణా వివరాలు అడగండి", href: buildWhatsAppUrl("నమస్కారం గారు, దయచేసి ట్రాన్స్‌పోర్ట్ వివరాలు తెలియజేయగలరు.") }],
    },
  },
  {
    id: "greetings",
    keywords: [
      "hello", "hi", "hey", "namaste", "namaskaram", "नमस्ते", "हैलो", "హలో", "నమస్కారం",
      "bagunnara", "andi",
    ],
    phrases: ["good morning", "good afternoon", "good evening", "hi there", "hi andi", "hello andi"],
    answers: {
      en: "Namaste. Welcome to Mohan Krishna Garments.\n\nHow may I assist you today? You can ask about our collections, wholesale terms, showroom address, hours, or contact numbers.",
      hi: "नमस्ते जी। मोहन कृष्णा गारमेंट्स में आपका हार्दिक स्वागत है।\n\nआज मैं आपकी किस प्रकार सहायता कर सकता हूँ? आप हमारे कलेक्शन, थोक नियम, पता, समय या संपर्क नंबर पूछ सकते हैं।",
      te: "నమస్కారం గారు. మోహన్ కృష్ణ గార్మెంట్స్‌కు స్వాగతం.\n\nఈరోజు మీకు ఏ విధంగా సహాయపడగలను? మా కలెక్షన్లు, హోల్‌సేల్ వివరాలు, షోరూమ్ చిరునామా, వేళలు లేదా ఫోన్ నంబర్లు అడగవచ్చు.",
    },
  },
  {
    id: "thanks",
    keywords: ["thank", "thanks", "dhanyavad", "shukriya", "धन्यवाद", "शुक्रिया", "ధన్యవాదాలు"],
    phrases: ["thank you", "thanks a lot", "dhanyavadalu"],
    answers: {
      en: "You are most welcome. Please feel free to reach out anytime — we are happy to help your business.",
      hi: "आपका बहुत-बहुत धन्यवाद जी। किसी भी सहायता के लिए आप कभी भी हमसे संपर्क कर सकते हैं।",
      te: "మీకు చాలా ధన్యవాదాలు గారు. మరెప్పుడైనా ఏదైనా అవసరం ఉంటే దయచేసి సంప్రదించగలరు.",
    },
  },
];

const WELCOMES: Record<ChatLang, string> = {
  en: "Namaste. Welcome to Mohan Krishna Garments.\n\nHow may I help you today? I can assist in English, Telugu, or Hindi.",
  hi: "नमस्ते जी। मोहन कृष्णा गारमेंट्स में आपका हार्दिक स्वागत है।\n\nमैं आपकी हिंदी, अंग्रेजी या तेलुगु में सहायता कर सकता हूँ। कृपया अपना प्रश्न लिखें।",
  te: "నమస్కారం గారు. మోహన్ కృష్ణ గార్మెంట్స్‌కు స్వాగతం.\n\nనేను తెలుగు, ఇంగ్లీష్ లేదా హిందీలో మీకు సహాయపడగలను. దయచేసి మీ ప్రశ్న అడగగలరు.",
};

const QUICK_REPLIES: Record<ChatLang, string[]> = {
  en: ["Collections", "Showroom address", "Store timings", "Contact numbers", "Wholesale policy"],
  hi: ["कलेक्शन", "शोरूम का पता", "खुलने का समय", "संपर्क नंबर", "थोक नियम"],
  te: ["కలెక్షన్లు", "షోరూమ్ చిరునామా", "పని వేళలు", "ఫోన్ నంబర్లు", "హోల్‌సేల్ విధానం"],
};

const LABELS: Record<ChatLang, { title: string; subtitle: string; placeholder: string }> = {
  en: { title: "MK Assistant", subtitle: "English · Telugu · Hindi", placeholder: "Ask in English, Telugu, or Hindi..." },
  hi: { title: "एमके सहायक", subtitle: "हिन्दी · अंग्रेजी · तेलुगु", placeholder: "हिंदी, अंग्रेजी या तेलुगु में पूछें..." },
  te: { title: "MK అసిస్టెంట్", subtitle: "తెలుగు · ఇంగ్లీష్ · హిందీ", placeholder: "తెలుగు, ఇంగ్లీష్ లేదా హిందీలో అడగండి..." },
};

// ── Language & Scoring Engine ─────────────────────────────────────────────
function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesTerm(lowerText: string, term: string): boolean {
  const lowerTerm = term.toLowerCase();
  if (/[\u0900-\u097F\u0C00-\u0C7F]/.test(lowerTerm) || lowerTerm.includes(" ")) {
    return lowerText.includes(lowerTerm);
  }
  return new RegExp(`\\b${escapeRegex(lowerTerm)}\\b`, "i").test(lowerText);
}

function detectLanguage(input: string, fallbackLang: ChatLang): ChatLang {
  if (/[\u0C00-\u0C7F]/.test(input)) return "te";
  if (/[\u0900-\u097F]/.test(input)) return "hi";

  const lower = input.toLowerCase();
  const teluguTranslit = [
    "ekkada", "ekada", "ekda", "enti", "entha", "enta", "eppudu", "epudu", "evaru",
    "cheppandi", "chepandi", "cheppu", "dharalu", "dhara", "kavali", "namaskaram",
    "unnara", "kurtilu", "ledu", "battalu", "dhanyavadalu", "andi", "vachindi",
    "kavalenu", "isthara", "istara", "unda", "unnaya", "moostaru", "terustaru",
    "pampistara", "vyaparam", "yazamani", "garu", "ravachhu", "ravacha", "undi",
  ];
  if (teluguTranslit.some((w) => matchesTerm(lower, w))) return "te";

  const hindiTranslit = [
    "kya", "hai", "kahan", "kaha", "kab", "kitna", "kitne", "baje", "batao",
    "shukriya", "dhanyavad", "bhaiya", "kapda", "kapde", "bataiye", "chahiye",
    "hoga", "milega", "kise", "kabse", "namaste ji", "kaise",
  ];
  if (hindiTranslit.some((w) => matchesTerm(lower, w))) return "hi";

  return fallbackLang;
}

function getBotReply(input: string, replyLang: ChatLang): { text: string; actions?: ActionButton[] } {
  const lower = input.toLowerCase().trim();
  let bestMatch: IntentFAQ | null = null;
  let maxScore = 0;

  for (const faq of faqs) {
    let score = 0;
    if (faq.phrases) {
      for (const phrase of faq.phrases) {
        if (matchesTerm(lower, phrase)) score += 15;
      }
    }
    for (const kw of faq.keywords) {
      const kwLower = kw.toLowerCase();
      if (lower === kwLower) score += 10;
      else if (matchesTerm(lower, kwLower)) score += kwLower.length > 3 ? 4 : 2;
    }
    if (score > maxScore) {
      maxScore = score;
      bestMatch = faq;
    }
  }

  if (bestMatch && maxScore > 0) {
    return {
      text: bestMatch.answers[replyLang],
      actions: bestMatch.actions ? bestMatch.actions[replyLang] : undefined,
    };
  }

  const fallbacks: Record<ChatLang, { text: string; actions: ActionButton[] }> = {
    en: {
      text: "Thank you for asking. For specific catalogues, pricing, or trade details, please speak directly with our team:\n\n• **K.L.N. Gupta** — +91 94401 75226\n• **K. Krishna Kishore** — +91 93479 82187",
      actions: [
        { label: "Call Desk", href: STORE_INFO.contacts.kishore.primaryHref },
        { label: "WhatsApp", href: buildWhatsAppUrl("Namaste, I have a wholesale enquiry.") },
      ],
    },
    hi: {
      text: "आपके प्रश्न के लिए धन्यवाद जी। विस्तृत कैटलॉग, दरों या व्यापारिक जानकारी के लिए कृपया हमारी टीम से सीधे संपर्क करें:\n\n• **श्री के.एल.एन. गुप्ता जी** — +91 94401 75226\n• **श्री के. कृष्णा किशोर जी** — +91 93479 82187",
      actions: [
        { label: "कॉल करें", href: STORE_INFO.contacts.kishore.primaryHref },
        { label: "व्हाट्सएप करें", href: buildWhatsAppUrl("नमस्ते जी, मुझे जानकारी चाहिए।") },
      ],
    },
    te: {
      text: "మీ ప్రశ్నకు ధన్యవాదాలు గారు. క్యాటలాగ్‌లు, ధరలు లేదా ఇతర వివరాల కోసం దయచేసి మా బృందాన్ని నేరుగా సంప్రదించగలరు:\n\n• **కె.ఎల్.ఎన్. గుప్త గారు** — +91 94401 75226\n• **కె. కృష్ణ కిషోర్ గారు** — +91 93479 82187",
      actions: [
        { label: "కాల్ చేయండి", href: STORE_INFO.contacts.kishore.primaryHref },
        { label: "వాట్సాప్ చేయండి", href: buildWhatsAppUrl("నమస్కారం గారు, వివరాల కోసం సంప్రదిస్తున్నాను.") },
      ],
    },
  };

  return fallbacks[replyLang];
}

function FormattedText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {lines.map((line, idx) => {
        if (!line.trim()) return <div key={idx} style={{ height: 5 }} />;
        const tokens = line.split(/(\*\*.*?\*\*|\*[^*]+\*)/g);
        return (
          <p key={idx} style={{ margin: 0, lineHeight: 1.56 }}>
            {tokens.map((tok, tIdx) => {
              if (tok.startsWith("**") && tok.endsWith("**")) {
                return (
                  <strong key={tIdx} style={{ fontWeight: 700, color: "inherit" }}>
                    {tok.slice(2, -2)}
                  </strong>
                );
              }
              if (tok.startsWith("*") && tok.endsWith("*") && tok.length > 2) {
                return (
                  <em key={tIdx} style={{ fontStyle: "italic", color: "inherit" }}>
                    {tok.slice(1, -1)}
                  </em>
                );
              }
              return tok;
            })}
          </p>
        );
      })}
    </div>
  );
}

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" style={{ width: 17, height: 17 }}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const MicIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

export default function ChatBot() {
  const [chatLang, setChatLang] = useState<ChatLang>("en");
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, from: "bot", text: WELCOMES.en, isWelcome: true },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const nextIdRef = useRef(2);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const SpeechRecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) return;

    const recognition = new SpeechRecognitionCtor();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => {
      setIsListening(false);
      setMessages((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          from: "bot",
          text: "Microphone access was unavailable. Please feel free to type your message below.",
        },
      ]);
    };
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) setInput(transcript);
    };
    recognitionRef.current = recognition;
  }, []);

  useEffect(() => {
    const handleOpenEvent = () => setOpen(true);
    window.addEventListener("mkg-open-chat", handleOpenEvent);
    return () => window.removeEventListener("mkg-open-chat", handleOpenEvent);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 220);
    return () => clearTimeout(timer);
  }, [open]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setMessages((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          from: "bot",
          text: "Voice input isn't supported in this browser. Please type your message below.",
        },
      ]);
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      const localeMap: Record<ChatLang, string> = { en: "en-IN", hi: "hi-IN", te: "te-IN" };
      recognitionRef.current.lang = localeMap[chatLang];
      recognitionRef.current.start();
    }
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: nextIdRef.current++, from: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    const detected = detectLanguage(trimmed, chatLang);
    if (detected !== chatLang) {
      setChatLang(detected);
    }

    window.setTimeout(() => {
      setTyping(false);
      const reply = getBotReply(trimmed, detected);
      setMessages((prev) => [
        ...prev,
        { id: nextIdRef.current++, from: "bot", text: reply.text, actions: reply.actions },
      ]);
    }, 480);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="MK Garments Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: HERITAGE_EASE }}
            style={{
              position: "fixed",
              bottom: 84,
              right: 24,
              width: "min(392px, calc(100vw - 32px))",
              height: "min(540px, calc(100vh - 116px))",
              background: "#faf3e4",
              borderRadius: 10,
              boxShadow: "0 22px 64px rgba(42, 24, 16, 0.26), 0 0 0 1px rgba(185, 138, 63, 0.36)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              zIndex: 9999,
            }}
          >
            {/* Header */}
            <div
              style={{
                background: "linear-gradient(135deg, #4c110b 0%, #741c13 100%)",
                padding: "13px 15px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                flexShrink: 0,
                borderBottom: "1px solid rgba(228, 193, 112, 0.32)",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "1.5px solid #e4c170",
                  flexShrink: 0,
                }}
              >
                <Image src="/mk-avatar.png" alt="MK Assistant" width={38} height={38} style={{ width: 38, height: 38, objectFit: "cover" }} />
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: "var(--display-font)", color: "#f9f1e2", fontWeight: 600, fontSize: "1.14rem", lineHeight: 1.1 }}>
                  {LABELS[chatLang].title}
                </div>
                <div style={{ color: "rgba(249, 241, 226, 0.72)", fontSize: "0.66rem", letterSpacing: "0.04em", marginTop: 2 }}>
                  {LABELS[chatLang].subtitle}
                </div>
              </div>

              {/* Independent chat-only language toggle */}
              <div
                role="group"
                aria-label="Chat reply language"
                style={{
                  display: "flex",
                  gap: 2,
                  background: "rgba(255,255,255,0.1)",
                  padding: 2,
                  borderRadius: 4,
                }}
              >
                {(["en", "te", "hi"] as ChatLang[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setChatLang(lang)}
                    aria-pressed={chatLang === lang}
                    aria-label={`Reply in ${lang === "en" ? "English" : lang === "te" ? "Telugu" : "Hindi"}`}
                    style={{
                      border: "none",
                      borderRadius: 3,
                      padding: "3px 7px",
                      fontSize: "0.62rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      background: chatLang === lang ? "#e4c170" : "transparent",
                      color: chatLang === lang ? "#2e1d16" : "rgba(249, 241, 226, 0.82)",
                      transition: "background-color 0.2s ease, color 0.2s ease",
                    }}
                  >
                    {lang === "en" ? "EN" : lang === "te" ? "తె" : "हि"}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat assistant"
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "rgba(249, 241, 226, 0.82)",
                  width: 30,
                  height: 30,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <CloseIcon />
              </button>
            </div>

            {/* Messages */}
            <div
              onWheel={(e) => e.stopPropagation()}
              style={{
                flex: 1,
                overflowY: "auto",
                overscrollBehavior: "contain",
                padding: "16px 14px 10px",
                display: "flex",
                flexDirection: "column",
                gap: 11,
                background: "#f2e7cf",
              }}
            >
              {messages.map((msg) => {
                const displayText = msg.isWelcome ? WELCOMES[chatLang] : msg.text;
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.26, ease: HERITAGE_EASE }}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: msg.from === "user" ? "flex-end" : "flex-start",
                      gap: 6,
                    }}
                  >
                    <div
                      style={{
                        maxWidth: "86%",
                        padding: "10px 14px",
                        borderRadius: msg.from === "user" ? "10px 10px 2px 10px" : "10px 10px 10px 2px",
                        background: msg.from === "user" ? "#741c13" : "#faf3e4",
                        color: msg.from === "user" ? "#f9f1e2" : "#2e1d16",
                        fontSize: "0.84rem",
                        border: msg.from === "user" ? "none" : "1px solid rgba(116, 28, 19, 0.12)",
                        boxShadow: "0 2px 8px rgba(46, 29, 22, 0.05)",
                      }}
                    >
                      <FormattedText text={displayText} />
                    </div>

                    {msg.actions && msg.actions.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxWidth: "90%" }}>
                        {msg.actions.map((act) => {
                          const isInternal = act.href.startsWith("/");
                          const sharedStyle: React.CSSProperties = {
                            display: "inline-flex",
                            alignItems: "center",
                            padding: "5px 11px",
                            borderRadius: 3,
                            background: "#741c13",
                            color: "#f9f1e2",
                            textDecoration: "none",
                            fontSize: "0.72rem",
                            fontWeight: 600,
                            letterSpacing: "0.02em",
                          };

                          if (isInternal) {
                            return (
                              <Link key={act.label} href={act.href} onClick={() => setOpen(false)} style={sharedStyle}>
                                {act.label}
                              </Link>
                            );
                          }

                          return (
                            <a
                              key={act.label}
                              href={act.href}
                              target={act.href.startsWith("http") ? "_blank" : undefined}
                              rel={act.href.startsWith("http") ? "noopener noreferrer" : undefined}
                              style={sharedStyle}
                            >
                              {act.label}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {typing && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "10px 14px",
                    background: "#faf3e4",
                    borderRadius: "10px 10px 10px 2px",
                    width: "fit-content",
                    border: "1px solid rgba(116, 28, 19, 0.1)",
                  }}
                >
                  {[0, 1, 2].map((n) => (
                    <motion.span
                      key={n}
                      animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: n * 0.14 }}
                      style={{ width: 5, height: 5, borderRadius: "50%", background: "#b98a3f", display: "block" }}
                    />
                  ))}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Prompts */}
            <div
              className="no-scrollbar"
              style={{
                padding: "8px 12px",
                display: "flex",
                gap: 6,
                overflowX: "auto",
                background: "#e9dac0",
                borderTop: "1px solid rgba(116, 28, 19, 0.1)",
              }}
            >
              {QUICK_REPLIES[chatLang].map((qr) => (
                <button
                  key={qr}
                  type="button"
                  onClick={() => sendMessage(qr)}
                  style={{
                    padding: "5px 11px",
                    borderRadius: 3,
                    border: "1px solid rgba(116, 28, 19, 0.22)",
                    background: "#faf3e4",
                    color: "#741c13",
                    fontSize: "0.71rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    fontFamily: "inherit",
                  }}
                >
                  {qr}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                gap: 7,
                padding: "10px 12px",
                borderTop: "1px solid rgba(116, 28, 19, 0.12)",
                background: "#faf3e4",
                flexShrink: 0,
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={LABELS[chatLang].placeholder}
                aria-label="Ask MK Assistant"
                style={{
                  flex: 1,
                  border: "1px solid rgba(116, 28, 19, 0.22)",
                  borderRadius: 4,
                  padding: "9px 12px",
                  fontSize: "0.84rem",
                  outline: "none",
                  fontFamily: "inherit",
                  background: "#fffaf0",
                  color: "#2e1d16",
                }}
              />
              <button
                type="button"
                onClick={toggleListening}
                aria-label={isListening ? "Stop voice input" : "Start voice input"}
                title="Voice input"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 4,
                  border: "1px solid rgba(116, 28, 19, 0.18)",
                  background: isListening ? "#9c2b20" : "transparent",
                  color: isListening ? "#f9f1e2" : "#741c13",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <MicIcon />
              </button>
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 4,
                  border: "none",
                  background: input.trim() ? "#741c13" : "rgba(46, 29, 22, 0.1)",
                  color: input.trim() ? "#f9f1e2" : "rgba(46, 29, 22, 0.35)",
                  cursor: input.trim() ? "pointer" : "default",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "background-color 0.2s ease, color 0.2s ease",
                }}
              >
                <SendIcon />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.05, y: -1 }}
        whileTap={{ scale: 0.95 }}
        className="mk-chat-fab"
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 48,
          height: 48,
          borderRadius: "50%",
          background: "rgba(76, 17, 11, 0.94)",
          border: "1px solid rgba(228, 193, 112, 0.55)",
          color: "#f9f1e2",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(42, 24, 16, 0.22)",
          zIndex: 9999,
        }}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        id="mk-chatbot-bubble"
      >
        {open ? <CloseIcon /> : <ChatIcon />}
      </motion.button>
    </>
  );
}
