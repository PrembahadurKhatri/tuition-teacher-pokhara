"use client";

import { useEffect, useRef } from "react";

/**
 * Page-wide motion for the public site:
 *  - scroll reveals (rise, zoom, flip, slide) with a stagger between siblings
 *  - 3D tilt that follows the pointer on cards and photos
 *  - parallax on the hero photo
 *  - a yellow scroll-progress bar at the top
 * Everything is skipped when the visitor prefers reduced motion, and content
 * stays visible if JavaScript never runs (the hidden state is added by JS).
 */
const REVEALS: [selector: string, variant: string][] = [
  [".hl-section h2, .hl-steps h2, .hl-faq h2, .hl-find h2, .hl-band h2, .hl-nepali h2", "rise"],
  [".hl-kicker, .hl-split-head > p, .hl-section__lead, .hl-band__text > p, .hl-band blockquote, .hl-band__cta", "rise"],
  [".hl-nepali__grid > div > p, .hl-nepali__calls, .hl-nepali__en", "rise"],
  [".hl-why__card", "flip"],
  [".hl-why__cta, .hl-hero__cta", "rise"],
  [".hl-duo > .hl-photo, .hl-gallery__item, .hl-nepali__photo, .hl-band__photo", "zoom"],
  [".hl-infocard", "right"],
  [".hl-areas__chips li", "pop"],
  [".hl-areas__map", "rise"],
  [".hl-stat__inner > *", "pop"],
  [".hl-steps li, .hl-faq__list details, .hl-find li", "left"],
  [".hl-composer", "right"],
  [".hl-footer__grid > *, .hl-sheet, .hl-aside > *", "rise"],
];

const TILT = ".hl-why__card, .hl-gallery__item, .hl-duo > .hl-photo, .hl-nepali__photo";

export function ScrollFx() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // start the swipeable phone map centred on our office (New Road, x 282 of 760)
    document.querySelectorAll<HTMLElement>("[data-map-scroll]").forEach((el) => {
      if (el.scrollWidth > el.clientWidth) el.scrollLeft = el.scrollWidth * (282 / 760) - el.clientWidth / 2;
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("fx-on");

    // ── reveals ──
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const seen = new Set<Element>();
    for (const [sel, variant] of REVEALS) {
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        if (seen.has(el) || el.closest(".hl-hero")) return;
        seen.add(el);
        // stagger among siblings that also animate
        const sibs = el.parentElement ? Array.from(el.parentElement.children) : [el];
        const i = sibs.filter((s) => s.matches(sel)).indexOf(el);
        const step = variant === "pop" && el.tagName === "LI" ? 25 : 90;
        el.style.setProperty("--fx-d", `${Math.min(Math.max(i, 0), 30) * step > 900 ? 900 : Math.max(i, 0) * step}ms`);
        el.dataset.fx = variant;
        io.observe(el);
      });
    }

    // ── tilt (pointer devices only) ──
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tilted = fine ? Array.from(document.querySelectorAll<HTMLElement>(TILT)) : [];
    const onMove = (ev: PointerEvent) => {
      const el = ev.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--tx", `${(-y * 10).toFixed(2)}deg`);
      el.style.setProperty("--ty", `${(x * 12).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
      el.classList.add("is-tilt");
    };
    const onLeave = (ev: PointerEvent) => {
      const el = ev.currentTarget as HTMLElement;
      el.classList.remove("is-tilt");
      el.style.setProperty("--tx", "0deg");
      el.style.setProperty("--ty", "0deg");
    };
    for (const el of tilted) {
      el.classList.add("fx-tilt");
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    }

    // ── parallax + progress ──
    const hero = document.querySelector<HTMLElement>(".hl-hero__img");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const vh = window.innerHeight;
        if (hero && y < vh * 1.2) hero.style.setProperty("--py", `${(y * 0.35).toFixed(1)}px`);
        const max = root.scrollHeight - vh;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      for (const el of tilted) {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      }
      root.classList.remove("fx-on");
    };
  }, []);

  return <div ref={bar} className="hl-progress" aria-hidden />;
}
