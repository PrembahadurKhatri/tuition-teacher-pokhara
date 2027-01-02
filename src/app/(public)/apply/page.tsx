import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Laptop, Lock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { getSettings } from "@/lib/data/settings";
import { PublicShell } from "@/components/layout/public-shell";
import { ApplyForm } from "@/components/forms/apply-form";
import { SocialFollow } from "@/components/layout/social";
import { contactFrom } from "@/lib/contact";
import { getLang } from "@/lib/i18n";
import { applyCopy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Register as a Tutor",
  description: "Join Tuition Teacher Pokhara. Submit your details and CV to become part of our tutor network.",
  alternates: { canonical: "/apply" },
  openGraph: {
    url: "/apply",
    title: "Register as a Tutor · Tuition Teacher Pokhara",
    description: "Teach in Pokhara: submit your details and CV to join our tutor network.",
  },
};

// Heading/description come from admin settings, so render per request.
export const dynamic = "force-dynamic";

const PERK_ICONS = [Clock, MapPin, Laptop, Lock];

export default async function ApplyPage() {
  const [settings, lang] = await Promise.all([getSettings(), getLang()]);
  const contact = contactFrom(settings);
  const t = applyCopy(lang);

  return (
    <PublicShell settings={settings} lang={lang}>
      <section className="hl-page-hero" aria-labelledby="apply-title">
        <Image
          src="/photos/pokhara-valley.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hl-page-hero__img"
        />
        <div className="hl-wrap">
          <h1 id="apply-title" className="hl-display">
            {t.heading ?? settings.applicationHeading}
          </h1>
          <p>{t.description ?? settings.applicationDescription}</p>
          <ul className="hl-page-hero__perks">
            {t.perks.map((text, i) => {
              const Icon = PERK_ICONS[i];
              return (
                <li key={text}>
                  <Icon aria-hidden />
                  {text}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="hl-wrap hl-apply">
        <section className="hl-sheet" aria-label="Tutor registration form">
          <header className="hl-sheet__head">
            <div>
              <h2>{t.sheetTitle}</h2>
              <p>{t.sheetNote}</p>
            </div>
            <span className="hl-sheet__badge">
              <ShieldCheck aria-hidden />
              {t.secure}
            </span>
          </header>
          <div className="hl-sheet__body">
            <ApplyForm lang={lang} />
          </div>
        </section>

        <aside className="hl-aside">
          <div className="hl-aside__card">
            <h2>{t.nextTitle}</h2>
            <ol>
              {t.steps.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="hl-aside__call">
            <h2>{t.askTitle}</h2>
            <p>{t.askText}</p>
            {contact.phones.map((p, i) => (
              <a key={p.tel} className={`hl-btn ${i === 0 ? "hl-btn--sun" : "hl-btn--ghost"}`} href={`tel:${p.tel}`}>
                <Phone aria-hidden />
                {t.call} {p.display}
              </a>
            ))}
          </div>
          <SocialFollow lang={lang} />
        </aside>
      </div>
    </PublicShell>
  );
}
