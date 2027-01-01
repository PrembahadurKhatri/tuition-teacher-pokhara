import Link from "next/link";
import { ArrowRight, FileText, Globe, MapPin, Smartphone, Sparkles } from "lucide-react";
import { getSettings } from "@/lib/data/settings";
import { PublicShell } from "@/components/layout/public-shell";
import { SocialFollow } from "@/components/layout/social";

export const dynamic = "force-dynamic";

const points = [
  { icon: Smartphone, text: "Takes about a minute on your phone" },
  { icon: MapPin, text: "Get matched with students near you" },
  { icon: FileText, text: "Just your details, subjects and CV" },
];

const steps = [
  { title: "Submit once", text: "A few quick details, your expected salary and your CV." },
  { title: "We review", text: "Our team keeps your profile on file." },
  { title: "We call you", text: "When a matching tuition opens up." },
];

export default async function HomePage() {
  const settings = await getSettings();
  return (
    <PublicShell settings={settings}>
      <section className="hm pm-stage" aria-labelledby="home-title">
        <div className="pm-glow" aria-hidden />
        <div className="st-container">
          <div className="hm__inner">
            <p className="pm-eyebrow">
              <Sparkles aria-hidden />
              For tutors in Pokhara
            </p>
            <h1 id="home-title">
              Teach with <span className="pm-hl">{settings.agencyName}</span>
            </h1>
            <p className="hm__lead">
              We connect qualified tutors with students and families across Pokhara. Register once — we&apos;ll reach
              out when a tuition opportunity suits you.
            </p>
            <div className="hm__actions">
              <Link href="/apply" className="pm-btn pm-btn--primary">
                Register as a Tutor
                <ArrowRight aria-hidden />
              </Link>
              <a href="/website" className="pm-btn pm-btn--glass">
                <Globe aria-hidden />
                Visit our website
              </a>
            </div>
            <ul className="hm__points">
              {points.map((p) => (
                <li key={p.text}>
                  <span>
                    <p.icon aria-hidden />
                  </span>
                  {p.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="hm-steps" aria-labelledby="steps-title">
        <div className="st-container">
          <div className="hm-steps__head">
            <h2 id="steps-title">How it works</h2>
            <p>Three simple steps from registering to your first tuition.</p>
          </div>
          <ol>
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="hm-steps__cta">
            <Link href="/apply" className="pm-btn pm-btn--dark">
              Start your registration
              <ArrowRight aria-hidden />
            </Link>
          </div>
          <div className="hm-social">
            <SocialFollow />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
