import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, TikTokIcon } from "./social";
import { LangToggle } from "./lang-toggle";
import { WhatsAppIcon } from "@/components/home/whatsapp-icon";
import { COMPANY, FACEBOOK_URL, TIKTOK_URL, type AgencySettings } from "@/lib/constants";
import { contactFrom } from "@/lib/contact";
import { shellCopy } from "@/lib/copy";
import type { Lang } from "@/lib/lang";
import "./public-studio.css";
import "./public-hills.css";

const LOGO = { src: "/logo.png", width: 900, height: 622 };
const DESIGNER_URL = "https://prem-khatri.com.np/";
// Calls go to one line (header), WhatsApp to the other (floating button).
const HEADER_CALL = { display: "9856054453", tel: "+9779856054453" };
const WHATSAPP = { display: "9827169125", wa: "9779827169125" };

/**
 * Shared chrome for the public pages. `overlay` floats the header over a
 * full-bleed photo hero (home page); otherwise it sits on a solid blue bar.
 */
export function PublicShell({
  settings,
  children,
  lang = "en",
  overlay = false,
}: {
  settings: AgencySettings;
  children: React.ReactNode;
  lang?: Lang;
  overlay?: boolean;
}) {
  const year = new Date().getFullYear();
  const contact = contactFrom(settings);
  const t = shellCopy(lang);
  return (
    <div className="studio hills" data-lang={lang} lang={lang}>
      <header className={`hl-header${overlay ? " hl-header--overlay" : ""}`}>
        <div className="hl-wrap hl-header__row">
          <Link href="/" className="hl-logo" aria-label={`${settings.agencyName} home`}>
            <Image {...LOGO} alt={settings.agencyName} priority sizes="120px" />
          </Link>
          <nav className="hl-nav" aria-label="Main">
            {t.nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hl-header__actions">
            <LangToggle lang={lang} />
            <a
              className="hl-btn hl-btn--ghost hl-btn--sm"
              href={`tel:${HEADER_CALL.tel}`}
              aria-label={`${t.call} ${HEADER_CALL.display}`}
            >
              <Phone aria-hidden />
              <span className="hl-hide-sm">
                {t.call} {HEADER_CALL.display}
              </span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <a
        className="hl-wa-float"
        href={`https://wa.me/${WHATSAPP.wa}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${WHATSAPP.display}`}
        title={`WhatsApp ${WHATSAPP.display}`}
      >
        <span className="hl-wa-float__ring" aria-hidden />
        <span className="hl-wa-float__ring hl-wa-float__ring--2" aria-hidden />
        <span className="hl-wa-float__spark hl-wa-float__spark--1" aria-hidden />
        <span className="hl-wa-float__spark hl-wa-float__spark--2" aria-hidden />
        <span className="hl-wa-float__spark hl-wa-float__spark--3" aria-hidden />
        <WhatsAppIcon />
      </a>

      <footer className="hl-footer">
        <div className="hl-dhaka" aria-hidden />
        <div className="hl-wrap hl-footer__grid">
          <div className="hl-footer__brand">
            <span className="hl-footer__logo">
              <Image {...LOGO} alt={settings.agencyName} sizes="150px" />
            </span>
            <p>{t.tagline}</p>
            <div className="hl-footer__social">
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <TikTokIcon />
              </a>
            </div>
          </div>
          <ul className="hl-footer__links">
            {t.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="hl-footer__contact">
            <li>
              <MapPin aria-hidden />
              {contact.address}
            </li>
            <li>
              <Phone aria-hidden />
              <a href={`tel:${contact.tel}`} className="hl-footer__phone">
                {contact.phone}
              </a>
            </li>
            <li>
              <Mail aria-hidden />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          </ul>
        </div>
        <div className="hl-wrap hl-footer__base">
          <p>
            © {year} {settings.agencyName}
          </p>
          <p className="hl-footer__designer">
            {t.designedBy}{" "}
            <a href={DESIGNER_URL} target="_blank" rel="noopener">
              {t.designer}
            </a>
          </p>
          <a href={COMPANY.website} target="_blank" rel="noopener" className="hl-footer__owner">
            <Image src={COMPANY.logo} alt="Asva" width={2170} height={725} sizes="96px" />
            <span>
              {t.servicePre}
              <strong>{COMPANY.name}</strong>
              {t.servicePost}
            </span>
          </a>
        </div>
      </footer>
    </div>
  );
}
