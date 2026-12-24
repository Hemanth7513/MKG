import { BUSINESS } from "./business";

export interface QuoteEnquiryLine {
  title: string;
  sets: number;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralEnquiryMessage(): string {
  return "Hello Mohan Krishna Garments! Please share your latest wholesale collections and pricing details.";
}

export function buildCategoryEnquiryMessage(categoryTitle: string, refNum: string): string {
  return `Hello Mohan Krishna Garments! Please share wholesale catalogue details and pricing for "${categoryTitle}" (Ref ${refNum}).`;
}

export function buildQuoteMessage(
  items: readonly QuoteEnquiryLine[],
  shopName?: string,
  city?: string
): string {
  const cleanShop = shopName?.trim();
  const cleanCity = city?.trim();

  const lines = [
    "Hello Mohan Krishna Garments! I would like a wholesale rate and catalogue quote for:",
    "",
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.title} — approx. ${item.sets} ${item.sets === 1 ? "set" : "sets"}`
    ),
  ];
  if (cleanShop) lines.push("", `Shop / Boutique Name: ${cleanShop}`);
  if (cleanCity) lines.push(`City / Town: ${cleanCity}`);
  lines.push("", "Please share the latest wholesale catalogue photos and pricing.");
  return lines.join("\n");
}

export function buildContactEnquiryMessage(payload: {
  shopName: string;
  city: string;
  phone?: string;
  categories: readonly string[];
  notes?: string;
}): string {
  const shop = payload.shopName.trim();
  const city = payload.city.trim();
  const phone = payload.phone?.trim();
  const notes = payload.notes?.trim();

  return [
    "Hello Mohan Krishna Garments! New Wholesale Enquiry:",
    `• Shop / Boutique: ${shop}`,
    `• City / Town: ${city}`,
    phone ? `• Contact Phone: ${phone}` : "",
    payload.categories.length > 0 ? `• Interested In: ${payload.categories.join(", ")}` : "",
    notes ? `• Notes: ${notes}` : "",
    "",
    "Please share the latest wholesale catalogue and pricing details.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildDirectionsEnquiryMessage(): string {
  return "Hello Mohan Krishna Garments! Please share the location pin for your Vijayawada showroom.";
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
