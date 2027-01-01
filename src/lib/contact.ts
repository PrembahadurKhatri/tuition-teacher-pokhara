import type { AgencySettings } from "@/lib/constants";

/**
 * Contact numbers. Calls: the main line first, then the second line (the one
 * saved in admin Settings, if different). WhatsApp always goes to one number.
 */
const MAIN_PHONE = "9856054453";
const WHATSAPP_PHONE = "9827169125";
const DEFAULT_EMAIL = "tutionteacherpokhara@gmail.com";

export type Phone = { display: string; tel: string };

export type Contact = {
  /** Call numbers, main line first. */
  phones: Phone[];
  /** Main call number (header, single buttons). */
  phone: string;
  tel: string;
  /** Digits for wa.me links (Nepal +977). */
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  address: string;
};

const localDigits = (n: string) => {
  const d = n.replace(/\D/g, "");
  return d.startsWith("977") ? d.slice(3) : d;
};

const toPhone = (n: string): Phone => ({ display: localDigits(n), tel: `+977${localDigits(n)}` });

export function contactFrom(settings: AgencySettings): Contact {
  const numbers = [MAIN_PHONE, settings.contactNumber?.trim() || WHATSAPP_PHONE]
    .map(localDigits)
    .filter((n, i, all) => n && all.indexOf(n) === i);
  const phones = numbers.map(toPhone);
  return {
    phones,
    phone: phones[0].display,
    tel: phones[0].tel,
    whatsapp: `977${WHATSAPP_PHONE}`,
    whatsappDisplay: WHATSAPP_PHONE,
    email: settings.contactEmail?.trim() || DEFAULT_EMAIL,
    address: settings.address?.trim() || "Pokhara, Nepal",
  };
}

/** Builds a wa.me link with a pre-filled message. */
export function whatsappLink(contact: Contact, text?: string) {
  return `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
