"use client";

import { useId, useState } from "react";
import { Mail } from "lucide-react";
import { WhatsAppIcon } from "./whatsapp-icon";
import { composerCopy } from "@/lib/copy";
import type { Lang } from "@/lib/lang";

/**
 * Parents write a short request; it opens in WhatsApp (or email) with the
 * message already typed. Nothing is stored on our side. Class and topics are
 * kept as indexes so a language switch keeps the visitor's choices.
 */
export function MessageComposer({
  whatsapp,
  email,
  agency,
  lang,
}: {
  whatsapp: string;
  email: string;
  agency: string;
  lang: Lang;
}) {
  const t = composerCopy(lang);
  const id = useId();
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [level, setLevel] = useState(0);
  const [area, setArea] = useState("");
  const [topics, setTopics] = useState<number[]>([0]);

  const message = t.message({
    agency,
    name: name.trim(),
    subject: subject.trim(),
    level: level === 0 ? null : t.levels[level],
    area: area.trim(),
    topics: topics.map((i) => t.topics[i]),
  });

  const toggle = (i: number) => setTopics((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  return (
    <form className="hl-composer" onSubmit={(e) => e.preventDefault()} aria-labelledby={`${id}-t`}>
      <h3 id={`${id}-t`}>{t.title}</h3>
      <div className="hl-field">
        <label htmlFor={`${id}-name`}>{t.name}</label>
        <input id={`${id}-name`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </div>
      <div className="hl-field-row">
        <div className="hl-field">
          <label htmlFor={`${id}-sub`}>{t.subject}</label>
          <input
            id={`${id}-sub`}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={t.subjectPh}
          />
        </div>
        <div className="hl-field">
          <label htmlFor={`${id}-lvl`}>{t.level}</label>
          <select id={`${id}-lvl`} value={level} onChange={(e) => setLevel(Number(e.target.value))}>
            {t.levels.map((l, i) => (
              <option key={l} value={i}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="hl-field">
        <label htmlFor={`${id}-area`}>{t.area}</label>
        <input id={`${id}-area`} value={area} onChange={(e) => setArea(e.target.value)} placeholder={t.areaPh} />
      </div>
      <fieldset className="hl-field">
        <legend>{t.ask}</legend>
        <div className="hl-chips">
          {t.topics.map((label, i) => (
            <button type="button" key={label} aria-pressed={topics.includes(i)} onClick={() => toggle(i)}>
              {label}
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
          {t.whatsapp}
        </a>
        <a
          className="hl-btn hl-btn--line"
          href={`mailto:${email}?subject=${encodeURIComponent(t.emailSubject)}&body=${encodeURIComponent(message)}`}
        >
          <Mail aria-hidden />
          {t.email}
        </a>
      </div>
    </form>
  );
}
