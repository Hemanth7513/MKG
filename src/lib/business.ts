export type Language = "en";

export interface ContactPerson {
  name: string;
  roleKey: "role_proprietor" | "role_sales";
  phones: readonly string[];
  primaryPhone: string;
}

export const SITE_URL = "https://mkg-three.vercel.app";

export const BUSINESS = {
  brandName: "Mohan Krishna Garments & Cloth",
  shortName: "Mohan Krishna Garments",
  displayName: "Mohan Krishna",
  legalName: "Sri Lakshmi Ganapathi Enterprises",
  tagline: "Wholesale Dealers for Exclusive Ladies Wear",
  establishedYear: 1999,
  email: "bza.gupta@gmail.com",
  whatsappDigits: "919490335556",
  primaryPhoneDigits: "+919490335556",
  secondaryPhoneDigits: "+919440175226",
  address: {
    line1: "3rd Floor, A Block, Naaganna Trade One Mall",
    line2: "Convent Street, One Town",
    city: "Vijayawada",
    postalCode: "520001",
    country: "IN",
    formattedEn:
      "3rd Floor, A Block, Naaganna Trade One Mall, Convent Street, One Town, Vijayawada — 520001",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Naaganna+Trade+One+Mall+Convent+Street+One+Town+Vijayawada+520001",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Naaganna+Trade+One+Mall,+Convent+Street,+One+Town,+Vijayawada+520001&t=&z=16&ie=UTF8&iwloc=&output=embed",
  landmarks: {
    railwayKm: "~2.5 km (10 mins by auto)",
    busStandKm: "~2.0 km (8 mins by auto)",
  },
  hours: {
    openHour: 10,
    closeHour: 20,
    daysEn: "Mon – Sat: 10:00 AM – 8:00 PM IST",
    sundayEn: "Sunday: Closed",
  },
  contacts: [
    {
      name: "K. Krishna Kishore",
      roleKey: "role_sales",
      phones: ["+91 94903 35556"],
      primaryPhone: "+919490335556",
    },
    {
      name: "K.L.N. Gupta",
      roleKey: "role_proprietor",
      phones: ["+91 94401 75226", "+91 83282 32946"],
      primaryPhone: "+919440175226",
    },
  ] as readonly ContactPerson[],
} as const;

export function getFormattedAddress(): string {
  return BUSINESS.address.formattedEn;
}

export function getContactName(person: ContactPerson): string {
  return person.name;
}

export function isStoreOpenIST(now: Date = new Date()): boolean {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
    const hourRaw = parts.find((p) => p.type === "hour")?.value ?? "0";
    const hour = Number.parseInt(hourRaw, 10) % 24;
    if (weekday === "Sun") return false;
    return hour >= BUSINESS.hours.openHour && hour < BUSINESS.hours.closeHour;
  } catch {
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utc + 5.5 * 3600000);
    const day = ist.getDay();
    const hour = ist.getHours();
    return day !== 0 && hour >= BUSINESS.hours.openHour && hour < BUSINESS.hours.closeHour;
  }
}

export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function formatIndianPhoneDisplay(phone: string): string {
  return phone.replace(/\s+/g, " ").trim();
}
