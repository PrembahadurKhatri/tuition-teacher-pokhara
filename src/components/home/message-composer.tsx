"use client";

import { useId, useMemo, useState } from "react";
import { Mail } from "lucide-react";
import { WhatsAppIcon } from "./whatsapp-icon";

const LEVELS = ["Not sure yet", "Grade 1–5", "Grade 6–8", "Grade 9–10 (SEE)", "+2 / A-Level", "Bachelor"];
const TOPICS = ["Home tuition", "Online tuition", "Exam preparation", "Demo class"];

/**
 * Parents write a short request; it opens in WhatsApp (or email) with the
 * message already typed. Nothing is stored on our side.
 */
export function MessageComposer({ whatsapp, email }: { whatsapp: string; email: string }) {
  const id = useId();
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [level, setLevel] = useState(LEVELS[0]);
  const [area, setArea] = useState("");
  const [topics, setTopics] = useState<string[]>([TOPICS[0]]);

  const message = useMemo(() => {
    const who = name.trim() ? `I'm ${name.trim()}.` : "I'm [your name].";
    const what = subject.trim() || "[subject]";
    const lvl = level === LEVELS[0] ? "" : ` for ${level}`;
    const where = area.trim() ? ` We live in ${area.trim()}.` : "";
    const ask = topics.length ? ` I'd like to ask about: ${topics.join(", ").toLowerCase()}.` : "";
    return `Namaste Tuition Teacher Pokhara, ${who} I'm looking for a ${what} tutor${lvl}.${where}${ask}`;
  }, [name, subject, level, area, topics]);

  const toggle = (t: string) => setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  return (
    <form className="hl-composer" onSubmit={(e) => e.preventDefault()} aria-labelledby={`${id}-t`}>
      <h3 id={`${id}-t`}>Write your message</h3>
      <div className="hl-field">
        <label htmlFor={`${id}-name`}>Your name</label>
        <input id={`${id}-name`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </div>
      <div className="hl-field-row">
        <div className="hl-field">
          <label htmlFor={`${id}-sub`}>Subject</label>
          <input
            id={`${id}-sub`}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Maths, Science…"
          />
        </div>
        <div className="hl-field">
          <label htmlFor={`${id}-lvl`}>Class</label>
          <select id={`${id}-lvl`} value={level} onChange={(e) => setLevel(e.target.value)}>
            {LEVELS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="hl-field">
        <label htmlFor={`${id}-area`}>Your area in Pokhara</label>
        <input
          id={`${id}-area`}
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="Lakeside, Chipledhunga, Bagar…"
        />
      </div>
      <fieldset className="hl-field">
        <legend>What you want to ask about</legend>
        <div className="hl-chips">
          {TOPICS.map((t) => (
            <button type="button" key={t} aria-pressed={topics.includes(t)} onClick={() => toggle(t)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <p className="hl-composer__preview" aria-live="polite">
        {message}
      </p>
      <div className="hl-composer__actions">
        <a
          className="hl-btn hl-btn--sun"
          href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Send on WhatsApp
        </a>
        <a
          className="hl-btn hl-btn--line"
          href={`mailto:${email}?subject=${encodeURIComponent("Looking for a tutor")}&body=${encodeURIComponent(message)}`}
        >
          <Mail aria-hidden />
          Send by email
        </a>
      </div>
    </form>
  );
}
