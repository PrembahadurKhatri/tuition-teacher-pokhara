import type { AgencySettings } from "@/lib/constants";

/** Fallbacks for when the admin settings have not been filled in yet. */
const DEFAULT_PHONE = "9827169125";
const DEFAULT_EMAIL = "tutionteacherpokhara@gmail.com";

export type Contact = {
  phone: string;
  /** Digits only, for tel: links. */
  tel: string;
  /** International digits for wa.me links (Nepal +977). */
  whatsapp: string;
  email: string;
  address: string;
};

export function contactFrom(settings: AgencySettings): Contact {
  const phone = settings.contactNumber?.trim() || DEFAULT_PHONE;
  const digits = phone.replace(/\D/g, "");
  const local = digits.startsWith("977") ? digits.slice(3) : digits;
  return {
    phone,
    tel: digits.startsWith("977") ? `+${digits}` : local,
    whatsapp: `977${local}`,
    email: settings.contactEmail?.trim() || DEFAULT_EMAIL,
    address: settings.address?.trim() || "Pokhara, Nepal",
  };
}

/** Builds a wa.me link with a pre-filled message. */
export function whatsappLink(contact: Contact, text?: string) {
  return `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
