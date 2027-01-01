import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./brand";
import { FacebookIcon, TikTokIcon } from "./social";
import { COMPANY, FACEBOOK_URL, TIKTOK_URL, type AgencySettings } from "@/lib/constants";
import { contactFrom } from "@/lib/contact";
import "./public-studio.css";
import "./public-hills.css";

const NAV = [
  { href: "/#parents", label: "For parents" },
  { href: "/#tutors", label: "For tutors" },
  { href: "/#steps", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

/**
 * Shared chrome for the public pages. `overlay` floats the header over a
 * full-bleed photo hero (home page); otherwise it sits on a solid blue bar.
 */
export function PublicShell({
  settings,
  children,
  overlay = false,
}: {
  settings: AgencySettings;
  children: React.ReactNode;
  overlay?: boolean;
}) {
  const year = new Date().getFullYear();
  const contact = contactFrom(settings);
  return (
    <div className="studio hills">
      <header className={`hl-header${overlay ? " hl-header--overlay" : ""}`}>
        <div className="hl-wrap hl-header__row">
          <Link href="/" className="hl-logo" aria-label={`${settings.agencyName} home`}>
            <BrandLogo name={settings.agencyName} logo={settings.logo} className="h-auto" />
          </Link>
          <nav className="hl-nav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hl-header__actions">
            <a className="hl-btn hl-btn--ghost hl-btn--sm" href={`tel:${contact.tel}`}>
              <Phone aria-hidden />
              <span className="hl-hide-sm">Call</span> {contact.phone}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="hl-footer">
        <div className="hl-dhaka" aria-hidden />
        <div className="hl-wrap hl-footer__grid">
          <div className="hl-footer__brand">
            <span className="hl-footer__logo">
              <BrandLogo name={settings.agencyName} logo={settings.logo} className="h-auto" />
            </span>
            <p>Trusted home tutors for students across Pokhara.</p>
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
            <li>
              <Link href="/#parents">Find a tutor</Link>
            </li>
            <li>
              <Link href="/apply">Register as a tutor</Link>
            </li>
            <li>
              <Link href="/#steps">How it works</Link>
            </li>
            <li>
              <Link href="/#faq">Questions</Link>
            </li>
            <li>
              <Link href="/#contact">Find us</Link>
            </li>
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
          <a href={COMPANY.website} target="_blank" rel="noopener" className="hl-footer__owner">
            <Image src={COMPANY.logo} alt="Asva" width={2170} height={725} sizes="96px" />
            <span>
              A service of <strong>{COMPANY.name}</strong>
            </span>
          </a>
        </div>
      </footer>
    </div>
  );
}
