import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Home } from "lucide-react";
import { getSettings } from "@/lib/data/settings";
import { PublicShell } from "@/components/layout/public-shell";
import { CopyText } from "@/components/forms/copy-text";
import { SocialFollow } from "@/components/layout/social";

export const metadata: Metadata = { title: "Application Submitted", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function SuccessPage({ searchParams }: PageProps<"/application-success">) {
  const { ref } = await searchParams;
  // Only display references that look like ours.
  const reference = typeof ref === "string" && /^TTP-\d{4}-\d{5,}$/.test(ref) ? ref : null;
  const settings = await getSettings();

  return (
    <PublicShell settings={settings}>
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
              <h1 className="hl-display">Application submitted!</h1>
              <p>
                Thank you for registering with {settings.agencyName}. Your details and CV have been received. We will
                contact you when a suitable tuition opportunity becomes available.
              </p>

              {reference && (
                <div className="hl-success__ref">
                  <small>Application reference number</small>
                  <div>
                    <span>{reference}</span>
                    <CopyText value={reference} label="Copy reference number" />
                  </div>
                  <p className="mt-1.5 text-xs">Please keep this number for future reference.</p>
                </div>
              )}

              <SocialFollow />

              <Link href="/" className="hl-btn hl-btn--blue">
                <Home aria-hidden />
                Return to main page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
