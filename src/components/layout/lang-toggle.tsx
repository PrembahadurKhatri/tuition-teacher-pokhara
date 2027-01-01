"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { LANG_COOKIE, type Lang } from "@/lib/lang";

/** EN / ने switch. Stores the choice in a cookie and re-renders the page on the server. */
export function LangToggle({ lang }: { lang: Lang }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const choose = (next: Lang) => {
    if (next === lang) return;
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  };

  return (
    <div className="hl-lang" role="group" aria-label="Language / भाषा" aria-busy={pending}>
      <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => choose("en")}>
        EN
      </button>
      <button type="button" lang="ne" aria-pressed={lang === "ne"} onClick={() => choose("ne")} title="नेपाली">
        ने
      </button>
    </div>
  );
}
