import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Montserrat,
  Pinyon_Script,
  Noto_Serif_Gujarati,
  Rasa,
  Hind_Vadodara,
} from "next/font/google";
import "./globals.css";
import "./gujarati.css";
const gujarati = Noto_Serif_Gujarati({
  subsets: ["gujarati"],
  variable: "--gujarati",
  display: "swap",
});
// The original Gujarati face remains available to the language pill in English.
const guDisplay = Rasa({ subsets: ["gujarati"], weight: ["300", "400", "500"], variable: "--font-gu-display", display: "swap", preload: false });
const guBody = Noto_Serif_Gujarati({ subsets: ["gujarati", "latin"], weight: ["300", "400"], variable: "--font-gu-serif", display: "swap", preload: false });
const guLabels = Hind_Vadodara({ subsets: ["gujarati"], weight: ["300", "400"], variable: "--font-gu-sans", display: "swap", preload: false });
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--editorial",
});
const script = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--calligraphy",
});
const sans = Montserrat({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--labels",
});
export const metadata: Metadata = {
  metadataBase: new URL(
    "https://tejendra-jemini-wedding-2027.classicnacre16.chatgpt.site",
  ),
  title: "Jemini & Tejendra | 26 January 2027",
  description:
    "With love and blessings from the Supeda & Gor families. Join us for the wedding of Jemini and Tejendra at BAPS Swaminarayan Mandir, Nadiad.",
  openGraph: {
    title: "Jemini & Tejendra - Wedding Invitation",
    description: "26 January 2027 · BAPS Swaminarayan Mandir, Nadiad",
    type: "website",
    locale: "en_IN",
    alternateLocale: "gu_IN",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
};
export const viewport: Viewport = {
  themeColor: "#FAF6F0",
  width: "device-width",
  initialScale: 1,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[
        gujarati.variable,
        guDisplay.variable,
        guBody.variable,
        guLabels.variable,
        serif.variable,
        script.variable,
        sans.variable,
      ].join(" ")}
    >
      <body>
        {children}
        <noscript>
          <div className="noscript-note">
            Jemini & Tejendra · 26 January 2027 · Wedding Jaan Start: 9:00 AM
            IST · Wedding (Hast Medap): 11:00 AM IST · BAPS Swaminarayan Mandir,
            Nadiad. Please enable JavaScript to open the interactive invitation.
          </div>
        </noscript>
      </body>
    </html>
  );
}
