import type { Metadata } from "next";
import { CircleCheck, Clock, Lock, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { getSettings } from "@/lib/data/settings";
import { PublicShell } from "@/components/layout/public-shell";
import { ApplyForm } from "@/components/forms/apply-form";
import { SocialFollow } from "@/components/layout/social";

export const metadata: Metadata = {
  title: "Register as a Tutor",
  description: "Join Tuition Teacher Pokhara. Submit your details and CV to become part of our tutor network.",
};

// Heading/description come from admin settings, so render per request.
export const dynamic = "force-dynamic";

const perks = [
  { icon: Clock, text: "Takes about a minute on your phone" },
  { icon: MapPin, text: "Get matched with students near you" },
  { icon: Lock, text: "Your details and CV stay private" },
];

const steps = [
  { title: "Submit once", text: "A few quick details and your CV." },
  { title: "We review", text: "Our team keeps your profile on file." },
  { title: "We call you", text: "When a matching tuition opens up." },
];

export default async function ApplyPage() {
  const settings = await getSettings();

  return (
    <PublicShell settings={settings}>
      <div className="ap pm-stage">
        <div className="pm-glow" aria-hidden />
        <div className="st-container ap__grid">
          <section className="ap__brief" aria-labelledby="apply-title">
            <p className="pm-eyebrow">
              <Sparkles aria-hidden />
              Tutor registration
            </p>
            <h1 id="apply-title">{settings.applicationHeading}</h1>
            <p className="ap__lead">{settings.applicationDescription}</p>
            <p className="ap__status">
              <CircleCheck aria-hidden />
              Now accepting tutors across Pokhara
            </p>
            <ul className="pm-perks">
              {perks.map((p) => (
                <li key={p.text}>
                  <span>
                    <p.icon aria-hidden />
                  </span>
                  {p.text}
                </li>
              ))}
            </ul>
            <SocialFollow />
          </section>

          <section className="ap__sheet" aria-label="Tutor registration form">
            <header className="pm-sheet__head">
              <div>
                <h2>Your application</h2>
                <p>Fields marked * are required.</p>
              </div>
              <span className="pm-sheet__badge">
                <ShieldCheck aria-hidden />
                Secure
              </span>
            </header>
            <div className="pm-sheet__body">
              <ApplyForm />
            </div>
          </section>

          <ol className="ap__steps" aria-label="What happens next">
            {steps.map((s) => (
              <li key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </PublicShell>
  );
}
