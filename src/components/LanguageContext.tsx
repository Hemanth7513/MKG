"use client";

import React, { createContext, useContext, useSyncExternalStore, ReactNode } from "react";

export type Language = "en" | "hi" | "te";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    hero_title: "Wholesale Excellence",
    hero_subtitle: "Exclusive Wholesale Dealers for Premium Ladies Wear",
    hero_cta: "Explore Catalogue",
    cat_title: "Our Collections",
    cat_3piece: "3 Piece Sets",
    cat_lehangas: "Lehangas",
    cat_nightwear: "Nightwear",
    cat_leggings: "Leggings",
    cat_chunni: "Chunni / Dupatta",
    cat_fancy: "Fancy Wear",
    cat_coord: "Co-ord Sets",
    about_title: "Our Legacy",
    about_intro_title: "Our Story",
    about_text: "Mohan Krishna Garments & Cloth has been a pillar of the wholesale garment industry in Vijayawada. We specialize in providing the highest quality women's wear to retailers across the region.",
    manufacturer_text: "From our humble beginnings, we have grown to source directly from manufacturers in Ahmedabad & Surat, serving hundreds of retailers.",
    contact_title: "Get In Touch",
    contact_address: "3rd Floor, A Block, Naaganna Trade One Mall, One Town, Vijayawada - 520001",
    ai_greeting: "Hello! I am your MK Garments assistant. How can I help you today?",
    wholesale_tag: "Wholesale Only",
    voice_start: "Talk to AI Assistant",
    voice_listening: "Listening...",
    voice_thinking: "Thinking...",
    weekly_update: "Fresh new catalogues arrive every 10 days for all collections!",
    nav_home: "HOME",
    nav_collections: "COLLECTIONS",
    nav_about: "OUR LEGACY",
    nav_contact: "CONTACT",
    nav_card: "CARD",
    nav_card_full: "VISITING CARD",
    nav_help: "AI HELP",
    hero_enquiry: "Wholesale Enquiry",
    cta_full_catalogue: "Full Catalogue",
    cta_partner_heading: "Ready to stock your showroom?",
    cta_build_quote: "Build Quote List",
    cta_visit_store: "Visit Vijayawada Store",
  },
  hi: {
    hero_title: "थोक उत्कृष्टता",
    hero_subtitle: "प्रीमियम लेडीज वियर के लिए विशेष थोक विक्रेता",
    hero_cta: "संग्रह देखें",
    cat_title: "हमारा संग्रह",
    cat_3piece: "3 पीस सेट्स",
    cat_lehangas: "लेहेंगा",
    cat_nightwear: "नाइटवियर",
    cat_leggings: "लेगिंग्स",
    cat_chunni: "चुन्नी / दुपट्टा",
    cat_fancy: "फैंसी वियर",
    cat_coord: "को-ऑर्ड सेट्स",
    about_title: "हमारी विरासत",
    about_intro_title: "हमारी कहानी",
    about_text: "मोहन कृष्णा गारमेंट्स एंड क्लॉथ विजयवाड़ा में थोक परिधान उद्योग का एक स्तंभ रहा है। हम क्षेत्र भर के खुदरा विक्रेताओं को उच्चतम गुणवत्ता वाले महिला परिधान प्रदान करने में विशेषज्ञ हैं।",
    manufacturer_text: "हमारी विनम्र शुरुआत से, हम अहमदाबाद और सूरत के निर्माताओं से सीधे सोर्स करने के लिए विकसित हुए हैं, और सैकड़ों खुदरा विक्रेताओं की सेवा कर रहे हैं।",
    contact_title: "संपर्क करें",
    contact_address: "तीसरी मंजिल, ए ब्लॉक, नागण्णा ट्रेड वन मॉल, वन टाउन, विजयवाड़ा - 520001",
    ai_greeting: "नमस्ते! मैं आपका एमके गारमेंट्स सहायक हूँ। मैं आज आपकी कैसे मदद कर सकता हूँ?",
    wholesale_tag: "केवल थोक",
    voice_start: "एआई सहायक से बात करें",
    voice_listening: "सुन रहे हैं...",
    voice_thinking: "सोच रहे हैं...",
    weekly_update: "सभी संग्रहों के लिए हर 10 दिन में नए कैटलॉग अपडेट किए जाते हैं!",
    nav_home: "होम",
    nav_collections: "कलेक्शंस",
    nav_about: "विरासत",
    nav_contact: "संपर्क",
    nav_card: "कार्ड",
    nav_card_full: "विजिटिंग कार्ड",
    nav_help: "सहायता",
    hero_enquiry: "थोक पूछताछ",
    cta_full_catalogue: "पूरा कैटलॉग",
    cta_partner_heading: "क्या आप अपने शोरूम के लिए स्टॉक तैयार कर रहे हैं?",
    cta_build_quote: "कोटेशन सूची बनाएं",
    cta_visit_store: "विजयवाड़ा स्टोर आएं",
  },
  te: {
    hero_title: "హోల్ సేల్ అత్యున్నత ప్రమాణాలు",
    hero_subtitle: "ప్రీమియం లేడీస్ వేర్ కోసం ప్రత్యేక హోల్ సేల్ డీలర్లు",
    hero_cta: "కలెక్షన్స్ చూడండి",
    cat_title: "మా కలెక్షన్స్",
    cat_3piece: "3 పీస్ సెట్స్",
    cat_lehangas: "లెహంగాలు",
    cat_nightwear: "నైట్ వేర్",
    cat_leggings: "లెగ్గింగ్స్",
    cat_chunni: "చున్నీ / దుపట్టా",
    cat_fancy: "ఫ్యాన్సీ వేర్",
    cat_coord: "కో-ఆర్డ్ సెట్స్",
    about_title: "మా వారసత్వం",
    about_intro_title: "మా కథ",
    about_text: "మోహన్ కృష్ణ గార్మెంట్స్ & క్లాత్ విజయవాడలోని హోల్ సేల్ గార్మెంట్ పరిశ్రమలో ఒక మూలస్తంభంగా ఉంది. మేము ఈ ప్రాంతంలోని రిటైలర్లకు అత్యంత నాణ్యమైన మహిళల దుస్తులను అందించడంలో నైపుణ్యం కలిగి ఉన్నాము.",
    manufacturer_text: "మా సాధారణ ప్రారంభం నుండి, మేము అహ్మదాబాద్ మరియు సూరత్ తయారీదారుల నుండి నేరుగా కొనుగోలు చేసే స్థాయికి ఎదిగాము, వందలాది రిటైలర్లకు సేవలు అందిస్తున్నాము.",
    contact_title: "సంప్రదించండి",
    contact_address: "3వ అంతస్తు, ఎ బ్లాక్, నాగన్న ట్రేడ్ వన్ మాల్, వన్ టౌన్, విజయవాడ - 520001",
    ai_greeting: "నమస్కారం! నేను మీ MK గార్మెంట్స్ అసిస్టెంట్‌ని. ఈ రోజు నేను మీకు ఎలా సహాయపడగలను?",
    wholesale_tag: "హోల్ సేల్ మాత్రమే",
    voice_start: "AI అసిస్టెంట్‌తో మాట్లాడండి",
    voice_listening: "వింటున్నాను...",
    voice_thinking: "ఆలోచిస్తున్నాను...",
    weekly_update: "ప్రతి 10 రోజులకు అన్ని కలెక్షన్స్ కోసం కొత్త క్యాటలాగ్‌లు అప్‌డేట్ చేయబడతాయి!",
    nav_home: "హోమ్",
    nav_collections: "కలెక్షన్స్",
    nav_about: "మా కథ",
    nav_contact: "సంప్రదించండి",
    nav_card: "కార్డ్",
    nav_card_full: "విజిటింగ్ కార్డ్",
    nav_help: "సహాయం",
    hero_enquiry: "హోల్ సేల్ విచారణ",
    cta_full_catalogue: "పూర్తి క్యాటలాగ్",
    cta_partner_heading: "మీ షోరూమ్ కోసం స్టాక్ తీసుకోవడానికి సిద్ధమా?",
    cta_build_quote: "కోట్ లిస్ట్ తయారు చేయండి",
    cta_visit_store: "విజయవాడ స్టోర్‌కు రండి",
  },
};

const STORAGE_KEY = "mkg_lang";
const LANG_EVENT = "mkg-lang-change";

function subscribeLanguage(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(LANG_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(LANG_EVENT, handler);
  };
}

function getClientLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "hi" || saved === "te") return saved;
  } catch {
    // Ignore storage errors
  }
  return "en";
}

function getServerLanguage(): Language {
  return "en";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getClientLanguage,
    getServerLanguage
  );

  const setLanguage = (lang: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang;
      window.dispatchEvent(new Event(LANG_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  React.useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
