import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Home } from "lucide-react";
import { getSettings } from "@/lib/data/settings";
import { PublicShell } from "@/components/layout/public-shell";
import { CopyText } from "@/components/forms/copy-text";
import { SocialFollow } from "@/components/layout/social";
import { getLang } from "@/lib/i18n";
import { successCopy } from "@/lib/copy";

export const metadata: Metadata = { title: "Application Submitted", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function SuccessPage({ searchParams }: PageProps<"/application-success">) {
  const { ref } = await searchParams;
  // Only display references that look like ours.
  const reference = typeof ref === "string" && /^TTP-\d{4}-\d{5,}$/.test(ref) ? ref : null;
  const [settings, lang] = await Promise.all([getSettings(), getLang()]);
  const t = successCopy(lang, settings.agencyName);

  return (
    <PublicShell settings={settings} lang={lang}>
      <section className="hl-page-hero" aria-hidden>
        <Image src="/photos/phewa-paragliding.webp" alt="" fill priority sizes="100vw" className="hl-page-hero__img" />
      </section>
      <div className="hl-wrap">
        <div className="hl-success">
          <div className="hl-sheet">
            <div className="hl-sheet__body">
              <span className="hl-success__tick">
                <CheckCircle2 aria-hidden />
              </span>
              <h1 className="hl-display">{t.title}</h1>
              <p>{t.text}</p>

              {reference && (
                <div className="hl-success__ref">
                  <small>{t.ref}</small>
                  <div>
                    <span>{reference}</span>
                    <CopyText value={reference} label={t.copy} />
                  </div>
                  <p className="mt-1.5 text-xs">{t.keep}</p>
                </div>
              )}

              <SocialFollow lang={lang} />

              <Link href="/" className="hl-btn hl-btn--blue">
                <Home aria-hidden />
                {t.home}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
