import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Toaster } from "sonner";
import "./globals.css";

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

export const metadata: Metadata = {
  title: { default: "Tuition Teacher Pokhara", template: "%s · Tuition Teacher Pokhara" },
  description: "Register as a tutor with Tuition Teacher Pokhara — a trusted tuition agency in Pokhara, Nepal.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
};

export const viewport: Viewport = {
  themeColor: "#20467a",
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
