import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Lock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { getSettings } from "@/lib/data/settings";
import { PublicShell } from "@/components/layout/public-shell";
import { ApplyForm } from "@/components/forms/apply-form";
import { SocialFollow } from "@/components/layout/social";
import { contactFrom } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Register as a Tutor",
  description: "Join Tuition Teacher Pokhara. Submit your details and CV to become part of our tutor network.",
};

// Heading/description come from admin settings, so render per request.
export const dynamic = "force-dynamic";

const perks = [
  { icon: Clock, text: "About a minute on your phone" },
  { icon: MapPin, text: "Tuition near where you live" },
  { icon: Lock, text: "Your details and CV stay private" },
];

const steps = [
  { title: "Submit once", text: "A few quick details and your CV." },
  { title: "We review", text: "Our team keeps your profile on file." },
  { title: "We call you", text: "When a matching tuition opens up." },
];

export default async function ApplyPage() {
  const settings = await getSettings();
  const contact = contactFrom(settings);

  return (
    <PublicShell settings={settings}>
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
            {settings.applicationHeading}
          </h1>
          <p>{settings.applicationDescription}</p>
          <ul className="hl-page-hero__perks">
            {perks.map((p) => (
              <li key={p.text}>
                <p.icon aria-hidden />
                {p.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="hl-wrap hl-apply">
        <section className="hl-sheet" aria-label="Tutor registration form">
          <header className="hl-sheet__head">
            <div>
              <h2>Your application</h2>
              <p>Fields marked * are required.</p>
            </div>
            <span className="hl-sheet__badge">
              <ShieldCheck aria-hidden />
              Secure
            </span>
          </header>
          <div className="hl-sheet__body">
            <ApplyForm />
          </div>
        </section>

        <aside className="hl-aside">
          <div className="hl-aside__card">
            <h2>What happens next</h2>
            <ol>
              {steps.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="hl-aside__call">
            <h2>Questions first?</h2>
            <p>Call us before you apply. We&apos;re happy to explain how it works.</p>
            <a className="hl-btn hl-btn--sun" href={`tel:${contact.tel}`}>
              <Phone aria-hidden />
              Call {contact.phone}
            </a>
          </div>
          <SocialFollow />
        </aside>
      </div>
    </PublicShell>
  );
}
