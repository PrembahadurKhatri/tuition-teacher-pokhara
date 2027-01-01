import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone, Plus } from "lucide-react";
import { getSettings } from "@/lib/data/settings";
import { PublicShell } from "@/components/layout/public-shell";
import { FacebookIcon, TikTokIcon } from "@/components/layout/social";
import { MessageComposer } from "@/components/home/message-composer";
import { WhatsAppIcon } from "@/components/home/whatsapp-icon";
import { DEMO_FREE_DAYS, FACEBOOK_URL, TIKTOK_URL } from "@/lib/constants";
import { contactFrom, whatsappLink } from "@/lib/contact";

export const dynamic = "force-dynamic";

const toNepaliDigits = (s: string) => s.replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

const SUBJECTS = [
  { title: "Maths & Optional Maths", text: "From counting to SEE and +2 calculus." },
  { title: "Science", text: "Physics, Chemistry and Biology." },
  { title: "English & Nepali", text: "Reading, grammar and writing." },
  { title: "Computer & Accountancy", text: "And Economics, Social Studies." },
  { title: "All subjects (Primary)", text: "One tutor for the whole homework bag." },
];

const AREAS = [
  { name: "Lakeside", x: 92, y: 250 },
  { name: "Chipledhunga", x: 238, y: 150 },
  { name: "Bagar", x: 262, y: 48 },
  { name: "Prithvi Chowk", x: 196, y: 212 },
  { name: "Lamachaur", x: 170, y: 40 },
];

const GALLERY = [
  { src: "/photos/students-talking.webp", alt: "Two schoolgirls in uniform talking in class", caption: "After class, before tuition", w: 1200, h: 800 },
  { src: "/photos/students-smiling.webp", alt: "Two smiling schoolgirls making peace signs", caption: "Confidence grows with practice", w: 1000, h: 1500 },
  { src: "/photos/students-classroom.webp", alt: "Children in blue school uniforms in a classroom", caption: "Primary school to +2", w: 1000, h: 1500 },
  { src: "/photos/home-tuition.webp", alt: "A tutor reading with a student at home", caption: "Tuition at your home", w: 1200, h: 675 },
  { src: "/photos/pokhara-village.webp", alt: "Village near Pokhara with Machhapuchhre behind", caption: "All around the valley", w: 1400, h: 934 },
  { src: "/photos/phewa-boats.webp", alt: "Colourful boats on Phewa Lake", caption: "Phewa Lake, Pokhara", w: 1000, h: 750 },
];

const STEPS = [
  { title: "Call or message", text: "Tell us the class, the subjects and your area in Pokhara." },
  { title: "Meet the tutor", text: `We send a matching tutor for a demo class. The first ${DEMO_FREE_DAYS} days are free.` },
  { title: "Start tuition", text: "Happy with the tutor? Agree the time and fee, and classes carry on." },
];

const FAQ = [
  {
    q: "Which classes and subjects do your tutors teach?",
    a: "From primary school to +2: Maths, Optional Maths, Science, English, Nepali, Social Studies, Computer, Accountancy, Economics and all subjects for primary students.",
  },
  {
    q: "Do tutors come to our home?",
    a: "Yes. Most of our tutors teach at the student's home anywhere in Pokhara.",
  },
  {
    q: "Can we try a tutor before deciding?",
    a: `Yes. Every tuition starts with a demo class, and the first ${DEMO_FREE_DAYS} days are free. You only continue if you are happy with the tutor.`,
  },
  {
    q: "How much does a tutor cost?",
    a: "It depends on the class, the subjects and how many days a week. Call or message us with those details and we'll tell you the usual fee before the demo starts.",
  },
  {
    q: "I want to teach. How do I join?",
    a: "Fill in the tutor registration form with your details, subjects and CV. It takes about a minute on your phone. We call you when a tuition near you opens up.",
  },
];

export default async function HomePage() {
  const settings = await getSettings();
  const contact = contactFrom(settings);
  const waParent = whatsappLink(contact, "Namaste, I'm looking for a home tutor in Pokhara.");

  return (
    <PublicShell settings={settings} overlay>
      {/* ── hero ─────────────────────────────── */}
      <section className="hl-hero" aria-labelledby="hero-title">
        <Image
          src="/photos/hero-machhapuchhre.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hl-hero__img"
        />
        <div className="hl-wrap hl-hero__inner">
          <h1 id="hero-title" className="hl-display">
            Good tutors, right here in Pokhara
          </h1>
          <p className="hl-hero__lead">
            {settings.agencyName} brings trusted home tutors to students across Pokhara, and helps teachers find
            tuition near where they live.
          </p>
          <div className="hl-hero__cta">
            <a className="hl-btn hl-btn--sun" href={waParent} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Find a tutor
            </a>
            <Link className="hl-btn hl-btn--ghost" href="/apply">
              Register as a tutor
              <ArrowRight aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ── for parents ──────────────────────── */}
      <section id="parents" className="hl-section" aria-labelledby="parents-title">
        <div className="hl-wrap">
          <div className="hl-split-head">
            <h2 id="parents-title" className="hl-display">
              A tutor who comes to your door
            </h2>
            <p>
              Tell us the class and the subjects. We match your child with a tutor who lives nearby, so classes start
              on time and never get skipped for the commute.
            </p>
          </div>
          <div className="hl-duo">
            <figure className="hl-photo">
              <Image
                src="/photos/home-tuition.webp"
                alt="A tutor reading with a student at home"
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
              />
              <figcaption>One-to-one, at your home</figcaption>
            </figure>
            <div className="hl-infocard">
              <svg className="hl-infocard__map" viewBox="0 0 320 300" role="img" aria-label="Areas of Pokhara we cover">
                <path d="M0 210 C60 190 90 260 150 240 S260 170 320 190" />
                <path d="M40 0 C70 80 120 120 150 180 S170 260 190 300" />
                <path d="M210 0 C220 70 250 110 240 160 S200 230 230 300" />
                <path d="M0 110 C80 120 140 90 200 120 S290 90 320 70" />
                <path className="hl-lake" d="M20 250 C40 222 96 226 110 250 S84 296 48 290 S4 272 20 250Z" />
                {AREAS.map((a) => (
                  <g key={a.name} transform={`translate(${a.x} ${a.y})`}>
                    <circle r="6" />
                    <text x="10" y="4">
                      {a.name}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="hl-infocard__list">
                <h3>What our tutors teach</h3>
                <ul>
                  {SUBJECTS.map((s, i) => (
                    <li key={s.title}>
                      <strong className={i === 0 ? "is-sun" : undefined}>{s.title}</strong>
                      <span>{s.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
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
            Teach students near where you live
          </h2>
          <p>
            Are you a student, a school teacher or a graduate who loves teaching? Register once with your subjects,
            expected salary and CV. When a family near you needs a tutor, we call you first.
          </p>
          <blockquote>“Register once. We call you when a tuition near you opens up.”</blockquote>
          <div className="hl-band__cta">
            <Link className="hl-btn hl-btn--blue" href="/apply">
              Register as a tutor
              <ArrowRight aria-hidden />
            </Link>
            <a className="hl-textlink" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
              New vacancies on Facebook
            </a>
          </div>
        </div>
      </section>

      {/* ── Nepali letter to parents ─────────── */}
      <section className="hl-nepali" lang="ne" aria-labelledby="ne-title">
        <div className="hl-dhaka" aria-hidden />
        <div className="hl-wrap hl-nepali__grid">
          <div>
            <h2 id="ne-title">आदरणीय अभिभावकज्यू,</h2>
            <p>
              छोराछोरीका लागि भरपर्दो शिक्षक खोज्नु सजिलो छैन। टिउसन टिचर पोखराले पोखराभरिका योग्य शिक्षकलाई तपाईंको घर
              नजिकै पठाउँछ: गणित, विज्ञान, अंग्रेजी, नेपाली, कम्प्युटर लगायत सबै विषयमा।
            </p>
            <p>
              पहिलो {toNepaliDigits(String(DEMO_FREE_DAYS))} दिनको डेमो कक्षा निःशुल्क हुन्छ। शिक्षक मन परेपछि मात्र
              अगाडि बढ्नुहोस्।
            </p>
            <p>कुन कक्षा, कुन विषय, कुन समय, जे सोध्नु छ सिधै फोन गरेर सोध्नुहोस्।</p>
            <a className="hl-btn hl-btn--sun" href={`tel:${contact.tel}`}>
              <Phone aria-hidden />
              फोन गर्नुहोस् {toNepaliDigits(contact.phone)}
            </a>
            <details className="hl-nepali__en" lang="en">
              <summary>Read this in English</summary>
              <p>
                Dear parents, finding a reliable tutor for your child isn&apos;t easy. {settings.agencyName} sends
                qualified tutors from across Pokhara to your home, for Maths, Science, English, Nepali, Computer and
                every other subject. The first {DEMO_FREE_DAYS} days of the demo class are free, so you only continue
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
            Pokhara learns here
          </h2>
          <p className="hl-section__lead">
            From Lakeside to Lamachaur, our tutors teach in homes all around the valley, under Machhapuchhre.
          </p>
          <div className="hl-gallery">
            {GALLERY.map((g, i) => (
              <figure key={g.src} className={`hl-photo hl-gallery__item hl-gallery__item--${i + 1}`}>
                <Image src={g.src} alt={g.alt} fill sizes={i === 0 ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"} />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── free demo band ───────────────────── */}
      <section className="hl-stat" aria-label="Free demo class">
        <Image src="/photos/annapurna-dawn.webp" alt="" fill sizes="100vw" className="hl-stat__img" />
        <div className="hl-wrap hl-stat__inner">
          <p className="hl-stat__num">{DEMO_FREE_DAYS} days</p>
          <p className="hl-stat__label">of demo classes, free. Meet the tutor before you decide.</p>
          <div className="hl-hero__cta">
            <a className="hl-btn hl-btn--sun" href={waParent} target="_blank" rel="noopener noreferrer">
              Book a demo class
            </a>
            <a className="hl-btn hl-btn--ghost" href={`tel:${contact.tel}`}>
              <Phone aria-hidden />
              Call {contact.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ── three steps + composer ───────────── */}
      <section id="steps" className="hl-steps" aria-labelledby="steps-title">
        <div className="hl-wrap hl-steps__grid">
          <div>
            <h2 id="steps-title" className="hl-display">
              Getting a tutor takes three steps
            </h2>
            <ol>
              {STEPS.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <MessageComposer whatsapp={contact.whatsapp} email={contact.email} />
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────── */}
      <section id="faq" className="hl-section" aria-labelledby="faq-title">
        <div className="hl-wrap hl-faq">
          <h2 id="faq-title" className="hl-display">
            Questions parents ask
          </h2>
          <div className="hl-faq__list">
            {FAQ.map((f) => (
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
            Find us in Pokhara
          </h2>
          <p className="hl-find__addr">
            <strong>{contact.address}</strong>
            <span lang="ne">पोखरा, कास्की</span>
          </p>
          <ul>
            <li>
              <Phone aria-hidden />
              <a href={`tel:${contact.tel}`}>{contact.phone}</a>
            </li>
            <li>
              <Mail aria-hidden />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <FacebookIcon />
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                {settings.agencyName} on Facebook
              </a>
            </li>
            <li>
              <TikTokIcon />
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                Follow us on TikTok
              </a>
            </li>
          </ul>
          <a
            className="hl-btn hl-btn--blue"
            href="https://www.google.com/maps/search/?api=1&query=Pokhara%2C%20Nepal"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin aria-hidden />
            Open in Maps
          </a>
        </div>
        <div className="hl-find__map">
          <iframe
            title="Map of Pokhara"
            src="https://www.openstreetmap.org/export/embed.html?bbox=83.925%2C28.180%2C84.045%2C28.250&layer=mapnik&marker=28.2096%2C83.9856"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </PublicShell>
  );
}
