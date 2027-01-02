import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image, { getImageProps } from "next/image";
import {
  ArrowRight,
  Check,
  ClipboardList,
  Gift,
  GraduationCap,
  Home,
  Laptop,
  Mail,
  MapPin,
  Phone,
  Plus,
  RefreshCw,
  Target,
  UserCheck,
} from "lucide-react";
import { getSettings } from "@/lib/data/settings";
import { PublicShell } from "@/components/layout/public-shell";
import { FacebookIcon, TikTokIcon } from "@/components/layout/social";
import { MessageComposer } from "@/components/home/message-composer";
import { WhatsAppIcon } from "@/components/home/whatsapp-icon";
import { Ridge } from "@/components/layout/ridge";
import { PokharaMap } from "@/components/home/pokhara-map";
import { AreaFinder } from "@/components/home/area-finder";
import { COMPANY, DEMO_FREE_DAYS, FACEBOOK_URL, PUBLIC_SITE_URL, TIKTOK_URL } from "@/lib/constants";
import { AREAS } from "@/lib/areas";
import { contactFrom, whatsappLink } from "@/lib/contact";
import { getLang } from "@/lib/i18n";
import { homeCopy } from "@/lib/copy";
import { toNepaliDigits } from "@/lib/lang";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Structured data for search engines: the local business and its FAQ. */
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * Snowflakes for the hero (Machhapuchhre is behind it). Positions, sizes and
 * timings come from a fixed seed so server and client render the same thing.
 */
const SNOW: React.CSSProperties[] = Array.from({ length: 46 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  const size = 2 + r(1) * 5;
  return {
    "--x": `${(r(2) * 100).toFixed(2)}%`,
    "--s": `${size.toFixed(1)}px`,
    "--o": (0.45 + r(3) * 0.5).toFixed(2),
    "--dur": `${(8 + r(4) * 10).toFixed(1)}s`,
    "--delay": `${(-r(5) * 18).toFixed(1)}s`,
    "--sway": `${(10 + r(6) * 40).toFixed(0)}px`,
    "--blur": size > 5 ? "1px" : "0px",
  } as React.CSSProperties;
});

/** Icons for the "why choose us" cards, in the same order as the copy. */
const WHY_ICONS = [GraduationCap, UserCheck, Home, Gift, Target, ClipboardList, RefreshCw, Laptop];

const GALLERY = [
  { src: "/photos/students-talking.webp", alt: "Two schoolgirls in uniform talking in class" },
  { src: "/photos/students-smiling.webp", alt: "Two smiling schoolgirls making peace signs" },
  { src: "/photos/students-classroom.webp", alt: "Children in blue school uniforms in a classroom" },
  { src: "/photos/tutor-at-home.webp", alt: "A tutor helping a student with her notebook at home" },
];

/** Hero photo: a wide crop for desktop, a tall portrait crop for phones. */
function HeroPhoto() {
  const common = { alt: "", sizes: "100vw", quality: 72 };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/photos/hero-desktop.webp", width: 1920, height: 1080 });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: "/photos/hero-mobile.webp", width: 900, height: 1600 });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} />
      <source media="(max-width: 767px)" srcSet={mobile} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- decorative; alt="" comes from rest */}
      <img {...rest} className="hl-hero__img" loading="eager" fetchPriority="high" />
    </picture>
  );
}

export default async function HomePage() {
  const [settings, lang] = await Promise.all([getSettings(), getLang()]);
  const contact = contactFrom(settings);
  const t = homeCopy(lang, settings.agencyName, DEMO_FREE_DAYS);
  const waParent = whatsappLink(contact, t.hero.waText);
  // Search engines read the English copy (crawlers carry no language cookie).
  const en = lang === "en" ? t : homeCopy("en", settings.agencyName, DEMO_FREE_DAYS);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": `${PUBLIC_SITE_URL}/#business`,
        name: settings.agencyName,
        description:
          "Home and online tuition in Pokhara, Nepal, from Nursery to Bachelor. Experienced tutors for Maths, Science, English, Accountancy and all subjects, with a free demo class.",
        url: `${PUBLIC_SITE_URL}/`,
        logo: `${PUBLIC_SITE_URL}/logo.png`,
        image: `${PUBLIC_SITE_URL}/opengraph-image.jpg`,
        telephone: contact.phones.map((p) => p.tel),
        email: contact.email,
        priceRange: "Rs",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pokhara",
          addressRegion: "Gandaki Province",
          addressCountry: "NP",
        },
        geo: { "@type": "GeoCoordinates", latitude: 28.2224, longitude: 83.9844 },
        hasMap: COMPANY.mapUrl,
        areaServed: [
          { "@type": "City", name: "Pokhara" },
          ...AREAS.map((a) => ({ "@type": "Place", name: `${a.en}, Pokhara` })),
        ],
        knowsLanguage: ["en", "ne"],
        sameAs: [FACEBOOK_URL, TIKTOK_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${PUBLIC_SITE_URL}/#website`,
        url: `${PUBLIC_SITE_URL}/`,
        name: settings.agencyName,
        inLanguage: ["en", "ne"],
        publisher: { "@id": `${PUBLIC_SITE_URL}/#business` },
      },
      {
        "@type": "FAQPage",
        mainEntity: en.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <PublicShell settings={settings} lang={lang} overlay>
      <JsonLd data={structuredData} />
      {/* ── hero ─────────────────────────────── */}
      <section className="hl-hero" aria-labelledby="hero-title">
        <HeroPhoto />
        <div className="hl-hero__snow" aria-hidden>
          {SNOW.map((f, i) => (
            <span key={i} style={f} />
          ))}
        </div>
        <div className="hl-wrap hl-hero__inner">
          <h1 id="hero-title" className="hl-display hl-hero__title" aria-label={t.hero.title}>
            {t.hero.title.split(" ").map((word, i) => (
              <Fragment key={i}>
                <span className="hl-word" style={{ "--i": i } as React.CSSProperties} aria-hidden>
                  <span>{word}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <p className="hl-hero__lead">{t.hero.lead}</p>
          <div className="hl-hero__cta">
            <a className="hl-btn hl-btn--sun" href={waParent} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {t.hero.find}
            </a>
            <Link className="hl-btn hl-btn--ghost" href="/apply">
              {t.hero.register}
              <ArrowRight aria-hidden />
            </Link>
          </div>
          <ul className="hl-hero__chips">
            {t.hero.chips.map((c, i) => (
              <li key={c} style={{ "--i": i } as React.CSSProperties}>
                <Check aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── subjects ticker ───────────────────── */}
      <div className="hl-ticker" aria-hidden>
        <div className="hl-ticker__track">
          {[0, 1].map((copy) => (
            <div key={copy} className="hl-ticker__set">
              {[...t.subjects.map((s) => s.title), ...t.hero.chips].map((word, i) => (
                <span key={i}>
                  {word}
                  <b>✦</b>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── why choose us ────────────────────── */}
      <section id="why" className="hl-section hl-why" aria-labelledby="why-title">
        <div className="hl-why__glow" aria-hidden />
        <div className="hl-wrap">
          <div className="hl-split-head">
            <div>
              <p className="hl-kicker">{t.why.kicker}</p>
              <h2 id="why-title" className="hl-display">
                {t.why.title}
              </h2>
            </div>
            <p>{t.why.lead}</p>
          </div>
          <ul className="hl-why__grid">
            {t.why.items.map((item, i) => {
              const Icon = WHY_ICONS[i];
              return (
                <li key={item.title} className={`hl-why__card hl-why__card--${i + 1}`}>
                  {i === 3 && (
                    <span className="hl-why__big" aria-hidden>
                      {lang === "ne" ? toNepaliDigits(String(DEMO_FREE_DAYS)) : DEMO_FREE_DAYS}
                    </span>
                  )}
                  <span className="hl-why__icon">
                    <Icon aria-hidden />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              );
            })}
          </ul>
          <div className="hl-why__cta">
            <a className="hl-btn hl-btn--blue" href={waParent} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon aria-hidden />
              {t.why.cta}
            </a>
            {contact.phones.map((p) => (
              <a key={p.tel} className="hl-btn hl-btn--line" href={`tel:${p.tel}`}>
                <Phone aria-hidden />
                {t.stat.call} {lang === "ne" ? toNepaliDigits(p.display) : p.display}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── for parents ──────────────────────── */}
      <section id="parents" className="hl-section" aria-labelledby="parents-title">
        <div className="hl-wrap">
          <div className="hl-split-head">
            <h2 id="parents-title" className="hl-display">
              {t.parents.title}
            </h2>
            <p>{t.parents.text}</p>
          </div>
          <div className="hl-duo">
            <figure className="hl-photo">
              <Image
                src="/photos/tutor-at-home.webp"
                alt="A tutor helping a student with her notebook at home"
                className="hl-photo__tutor"
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
              />
              <figcaption>{t.parents.caption}</figcaption>
            </figure>
            <div className="hl-infocard">
              <div className="hl-infocard__list">
                <h3>{t.parents.cardTitle}</h3>
                <ul>
                  {t.subjects.map((s) => (
                    <li key={s.title}>
                      <strong className={"sun" in s && s.sun ? "is-sun" : undefined}>{s.title}</strong>
                      <span>{s.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── areas we cover ───────────────────── */}
      <section id="areas" className="hl-section hl-areas" aria-labelledby="areas-title">
        <div className="hl-areas__bg" aria-hidden />
        <div className="hl-wrap">
          <div className="hl-areas__head">
            <div>
              <p className="hl-kicker">{t.areas.kicker}</p>
              <h2 id="areas-title" className="hl-display">
                {t.areas.title}
              </h2>
            </div>
            <p className="hl-section__lead">{t.areas.lead}</p>
          </div>
          <AreaFinder lang={lang} copy={t.areas.finder} whatsapp={contact.whatsapp}>
            <div className="hl-areas__scroll" data-map-scroll>
              <PokharaMap lang={lang} label={t.parents.mapLabel} />
            </div>
            <p className="hl-areas__swipe" aria-hidden>
              {t.areas.swipe}
            </p>
          </AreaFinder>
          <p className="hl-areas__note">{t.areas.note}</p>
        </div>
      </section>

      {/* ── for tutors ───────────────────────── */}
      <section id="tutors" className="hl-band" aria-labelledby="tutors-title">
        <div className="hl-band__photo">
          <Image
            src="/photos/students-classroom.webp"
            alt="Children in blue school uniforms in a classroom"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="hl-band__text">
          <h2 id="tutors-title" className="hl-display">
            {t.tutors.title}
          </h2>
          <p>{t.tutors.text}</p>
          <blockquote>{t.tutors.quote}</blockquote>
          <div className="hl-band__cta">
            <Link className="hl-btn hl-btn--blue" href="/apply">
              {t.tutors.register}
              <ArrowRight aria-hidden />
            </Link>
            <a className="hl-textlink" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
              {t.tutors.facebook}
            </a>
          </div>
        </div>
      </section>

      {/* ── Nepali letter to parents (always in Nepali, English on request) ── */}
      <section className="hl-nepali" lang="ne" aria-labelledby="ne-title">
        <Ridge />
        <div className="hl-wrap hl-nepali__grid">
          <div>
            <h2 id="ne-title">आदरणीय अभिभावकज्यू,</h2>
            <p>
              छोराछोरीका लागि भरपर्दो शिक्षक खोज्नु सजिलो छैन। {settings.agencyName} ले पोखराभरिका योग्य शिक्षकलाई
              तपाईंको घर नजिकै पठाउँछ: नर्सरीदेखि स्नातकसम्म, गणित, विज्ञान, अंग्रेजी, नेपाली, कम्प्युटर लगायत सबै
              विषयमा। घरमै आउन नमिल्ने भए अनलाइन कक्षा पनि उपलब्ध छ।
            </p>
            <p>
              पहिलो {toNepaliDigits(String(DEMO_FREE_DAYS))} दिनको डेमो कक्षा निःशुल्क हुन्छ। शिक्षक मन परेपछि मात्र
              अगाडि बढ्नुहोस्।
            </p>
            <p>कुन कक्षा, कुन विषय, कुन समय, जे सोध्नु छ सिधै फोन गरेर सोध्नुहोस्।</p>
            <div className="hl-nepali__calls">
              {contact.phones.map((p, i) => (
                <a key={p.tel} className={`hl-btn ${i === 0 ? "hl-btn--blue" : "hl-btn--line"}`} href={`tel:${p.tel}`}>
                  <Phone aria-hidden />
                  फोन गर्नुहोस् {toNepaliDigits(p.display)}
                </a>
              ))}
            </div>
            <details className="hl-nepali__en" lang="en">
              <summary>{t.letterSummary}</summary>
              <p>
                Dear parents, finding a reliable tutor for your child isn&apos;t easy. {settings.agencyName} sends
                qualified tutors from across Pokhara to your home, from Nursery to Bachelor, for Maths, Science,
                English, Nepali, Computer and every other subject. If home visits don&apos;t suit you, online classes
                are available too. The first {DEMO_FREE_DAYS} days of the demo class are free, so you only continue
                once you like the tutor. Whatever you want to ask, just call us.
              </p>
            </details>
          </div>
          <figure className="hl-nepali__photo">
            <Image
              src="/photos/students-smiling.webp"
              alt="Two smiling schoolgirls making peace signs"
              fill
              sizes="(max-width: 900px) 100vw, 30vw"
            />
          </figure>
        </div>
      </section>

      {/* ── gallery ──────────────────────────── */}
      <section className="hl-section" aria-labelledby="gallery-title">
        <div className="hl-wrap">
          <h2 id="gallery-title" className="hl-display">
            {t.gallery.title}
          </h2>
          <p className="hl-section__lead">{t.gallery.lead}</p>
          <div className="hl-gallery">
            {GALLERY.map((g, i) => (
              <figure key={g.src} className={`hl-photo hl-gallery__item hl-gallery__item--${i + 1}`}>
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes={i === 3 ? "100vw" : i === 0 ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"}
                />
                <figcaption>
                  {t.gallery.captions[i]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── free demo band ───────────────────── */}
      <section className="hl-stat" aria-label={t.stat.book}>
        <Image src="/photos/annapurna-dawn.webp" alt="" fill sizes="100vw" className="hl-stat__img" />
        <div className="hl-wrap hl-stat__inner">
          <p className="hl-stat__num">{t.stat.num}</p>
          <p className="hl-stat__label">{t.stat.label}</p>
          <div className="hl-hero__cta">
            <a className="hl-btn hl-btn--sun" href={waParent} target="_blank" rel="noopener noreferrer">
              {t.stat.book}
            </a>
            {contact.phones.map((p) => (
              <a key={p.tel} className="hl-btn hl-btn--ghost" href={`tel:${p.tel}`}>
                <Phone aria-hidden />
                {t.stat.call} {p.display}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── three steps + composer ───────────── */}
      <section id="steps" className="hl-steps" aria-labelledby="steps-title">
        <div className="hl-wrap hl-steps__grid">
          <div>
            <h2 id="steps-title" className="hl-display">
              {t.steps.title}
            </h2>
            <ol>
              {t.steps.items.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <MessageComposer
            whatsapp={contact.whatsapp}
            email={contact.email}
            agency={settings.agencyName}
            lang={lang}
          />
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────── */}
      <section id="faq" className="hl-section" aria-labelledby="faq-title">
        <div className="hl-wrap hl-faq">
          <h2 id="faq-title" className="hl-display">
            {t.faq.title}
          </h2>
          <div className="hl-faq__list">
            {t.faq.items.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <Plus aria-hidden />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── find us ──────────────────────────── */}
      <section id="contact" className="hl-find" aria-labelledby="find-title">
        <div className="hl-find__text">
          <h2 id="find-title" className="hl-display">
            {t.find.title}
          </h2>
          <p className="hl-find__addr">
            <strong>{contact.address}</strong>
            <span>{t.find.alt}</span>
          </p>
          <ul>
            {contact.phones.map((p) => (
              <li key={p.tel}>
                <Phone aria-hidden />
                <a href={`tel:${p.tel}`}>{p.display}</a>
              </li>
            ))}
            <li>
              <Mail aria-hidden />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <FacebookIcon />
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                {t.find.facebook}
              </a>
            </li>
            <li>
              <TikTokIcon />
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                {t.find.tiktok}
              </a>
            </li>
          </ul>
          <a
            className="hl-btn hl-btn--blue"
            href="https://maps.google.com/?cid=7915495835634315922"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin aria-hidden />
            {t.find.maps}
          </a>
        </div>
        <div className="hl-find__map">
          <iframe
            title="Map: Asva Lab Pvt. Ltd., Pokhara"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4266.207000245579!2d83.98442891175787!3d28.222468075789855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595148b24d84b%3A0x6dd97d8640113292!2sAsva%20Lab%20Pvt.%20Ltd.!5e1!3m2!1sen!2snp!4v1798797771841!5m2!1sen!2snp"
            width="100%"
            height="100%"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </PublicShell>
  );
}
