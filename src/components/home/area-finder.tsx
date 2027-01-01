"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, MapPin, Search, Sparkles, X } from "lucide-react";
import { AREAS, ZONES, type Area, type Zone } from "@/lib/areas";
import { toNepaliDigits, type Lang } from "@/lib/lang";
import { WhatsAppIcon } from "./whatsapp-icon";

export type AreaFinderCopy = {
  placeholder: string;
  all: string;
  zones: Record<Zone, string>;
  yes: string; // "{area}" is replaced
  yesText: string;
  book: string; // "{area}" is replaced
  none: string;
  noneText: string;
  ask: string;
  wa: string; // "{area}" is replaced
  waAny: string;
  count: string; // "{n}" is replaced
};

/**
 * Interactive area finder next to the Pokhara map: search your area, or pick a
 * zone, and the matching dots light up on the map. Picking an area offers a
 * WhatsApp message that already names it.
 */
export function AreaFinder({
  lang,
  copy,
  whatsapp,
  children,
}: {
  lang: Lang;
  copy: AreaFinderCopy;
  whatsapp: string;
  children: React.ReactNode;
}) {
  const [zone, setZone] = useState<Zone | "all">("all");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<Area | null>(null);
  const [open, setOpen] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const name = (a: Area) => (lang === "ne" ? a.ne : a.en);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const starts = (a: Area) => a.en.toLowerCase().startsWith(q) || a.ne.startsWith(q);
    return AREAS.filter((a) => a.en.toLowerCase().includes(q) || a.ne.includes(q))
      .sort((x, y) => Number(starts(y)) - Number(starts(x)))
      .slice(0, 6);
  }, [query]);

  const shown = zone === "all" ? AREAS : AREAS.filter((a) => a.zone === zone);

  // light up the picked area's dot on the map
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.querySelectorAll(".is-picked").forEach((el) => el.classList.remove("is-picked"));
    const dot = picked ? map.querySelector<SVGGElement>(`[data-place="${picked.near}"]`) : null;
    if (!dot) return;
    dot.classList.add("is-picked");
    // on phones the map scrolls sideways: bring the picked dot into view
    const scroller = map.querySelector<HTMLElement>("[data-map-scroll]");
    if (scroller && scroller.scrollWidth > scroller.clientWidth) {
      const d = dot.getBoundingClientRect();
      const s = scroller.getBoundingClientRect();
      scroller.scrollBy({ left: d.left + d.width / 2 - (s.left + s.width / 2), behavior: "smooth" });
    }
  }, [picked]);

  const pick = (a: Area) => {
    setPicked(a);
    setZone(a.zone);
    setQuery(name(a));
    setOpen(false);
  };

  const wa = (text: string) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
  const searchedNothing = query.trim().length > 1 && !picked && matches.length === 0;

  return (
    <div className="hl-finder">
      <div className="hl-finder__panel">
        {/* search */}
        <div className="hl-finder__search">
          <Search aria-hidden />
          <input
            type="text"
            value={query}
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
            aria-controls={listId}
            aria-expanded={open && matches.length > 0}
            role="combobox"
            autoComplete="off"
            onChange={(e) => {
              setQuery(e.target.value);
              setPicked(null);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matches[0]) pick(matches[0]);
            }}
          />
          {query && (
            <button
              type="button"
              className="hl-finder__clear"
              aria-label="Clear"
              onClick={() => {
                setQuery("");
                setPicked(null);
              }}
            >
              <X aria-hidden />
            </button>
          )}
          {open && matches.length > 0 && (
            <ul id={listId} role="listbox" className="hl-finder__suggest">
              {matches.map((a) => (
                <li key={a.slug} role="option" aria-selected={false}>
                  <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(a)}>
                    <MapPin aria-hidden />
                    {name(a)}
                    <small>{copy.zones[a.zone]}</small>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* result */}
        {picked && (
          <div className="hl-finder__result" key={picked.slug}>
            <span className="hl-finder__tick">
              <Check aria-hidden />
            </span>
            <div>
              <strong>{copy.yes.replace("{area}", name(picked))}</strong>
              <p>{copy.yesText}</p>
              <a
                className="hl-btn hl-btn--sun hl-btn--sm"
                href={wa(copy.wa.replace("{area}", name(picked)))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon aria-hidden />
                {copy.book.replace("{area}", name(picked))}
              </a>
            </div>
          </div>
        )}
        {searchedNothing && (
          <div className="hl-finder__result hl-finder__result--ask">
            <span className="hl-finder__tick">
              <Sparkles aria-hidden />
            </span>
            <div>
              <strong>{copy.none}</strong>
              <p>{copy.noneText}</p>
              <a className="hl-btn hl-btn--sun hl-btn--sm" href={wa(copy.waAny)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon aria-hidden />
                {copy.ask}
              </a>
            </div>
          </div>
        )}

        {/* zones */}
        <div className="hl-finder__zones" role="tablist">
          {(["all", ...ZONES] as const).map((z) => (
            <button
              key={z}
              type="button"
              role="tab"
              aria-selected={zone === z}
              className={`hl-finder__zone${zone === z ? " is-on" : ""}`}
              onClick={() => {
                setZone(z);
                setPicked(null);
              }}
            >
              {z === "all" ? copy.all : copy.zones[z]}
            </button>
          ))}
        </div>

        <ul className="hl-finder__areas" key={zone}>
          {shown.map((a, i) => (
            <li key={a.slug} style={{ "--i": i } as React.CSSProperties}>
              <button
                type="button"
                className={picked?.slug === a.slug ? "is-on" : undefined}
                onClick={() => pick(a)}
              >
                {name(a)}
              </button>
            </li>
          ))}
        </ul>
        <p className="hl-finder__count">{copy.count.replace("{n}", lang === "ne" ? toNepaliDigits(String(shown.length)) : String(shown.length))}</p>
      </div>

      <div className="hl-areas__map" ref={mapRef} data-zone={zone} data-picked={picked ? "true" : undefined}>
        {children}
      </div>
    </div>
  );
}
