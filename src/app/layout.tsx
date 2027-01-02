import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Toaster } from "sonner";
import "./globals.css";
import { PUBLIC_SITE_URL } from "@/lib/constants";

// One typeface across the whole product: Geist. Self-hosted rather than fetched
// through next/font/google, which downloads from Google at build time: that
// step failed on the cPanel host, and a build should not depend on outbound
// network access anyway. The file is the latin variable subset (100-900).
const geist = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

// Public pages: a wide geometric display face for headlines (Unbounded) and
// Mukta for Nepali text. Both self-hosted for the same reason as Geist.
const unbounded = localFont({
  src: "./fonts/Unbounded-Variable.woff2",
  variable: "--font-display",
  weight: "200 900",
  display: "swap",
});
const mukta = localFont({
  src: [
    { path: "./fonts/Mukta-400.woff2", weight: "400" },
    { path: "./fonts/Mukta-800.woff2", weight: "800" },
  ],
  variable: "--font-nepali",
  display: "swap",
  preload: false,
});

const SITE_DESCRIPTION =
  "Tuition Teacher Pokhara finds experienced home tutors across Pokhara, from Nursery to Bachelor: Maths, Science, English, Accountancy and more. Home or online classes, with a free demo class.";

export const metadata: Metadata = {
  // Canonical site address: the same on every host, so search engines index one copy.
  metadataBase: new URL(PUBLIC_SITE_URL),
  title: {
    default: "Home Tuition Teachers in Pokhara | Tuition Teacher Pokhara",
    template: "%s · Tuition Teacher Pokhara",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Tuition Teacher Pokhara",
  keywords: [
    "tuition teacher Pokhara",
    "home tuition Pokhara",
    "home tutor Pokhara",
    "private tutor Pokhara",
    "online tuition Nepal",
    "SEE tuition Pokhara",
    "+2 tuition Pokhara",
    "math tutor Pokhara",
    "science tutor Pokhara",
    "tuition in Pokhara",
    "पोखरा ट्युसन शिक्षक",
  ],
  openGraph: {
    type: "website",
    siteName: "Tuition Teacher Pokhara",
    locale: "en_US",
    alternateLocale: ["ne_NP"],
    url: "/",
    title: "Home Tuition Teachers in Pokhara | Tuition Teacher Pokhara",
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1b27b4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${unbounded.variable} ${mukta.variable} h-full antialiased`}>
      <body className="min-h-full">
        {children}
        <Toaster position="top-center" richColors closeButton toastOptions={{ className: "font-sans" }} />
      </body>
    </html>
  );
}
