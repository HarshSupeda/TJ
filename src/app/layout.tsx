import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    "https://tejendra-jemini-wedding-2027.classicnacre16.chatgpt.site",
  ),
  title: "Tejendra & Jemini | 26 January 2027",
  description:
    "With love and blessings from the Gor & Supeda families. Join us for the wedding of Tejendra and Jemini at BAPS Swaminarayan Mandir, Nadiad.",
  openGraph: {
    title: "Tejendra & Jemini - Wedding Invitation",
    description: "26 January 2027 · BAPS Swaminarayan Mandir, Nadiad",
    type: "website",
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
    <html lang="en">
      <body>
        {children}
        <noscript>
          <div className="noscript-note">
            Tejendra & Jemini · 26 January 2027 · Baraat (વરઘોડો) : 9:00 AM IST · Wedding (હસ્તમેળાપ): 11:00 AM IST · BAPS
            Swaminarayan Mandir, Nadiad. Please enable JavaScript to open the
            interactive invitation.
          </div>
        </noscript>
      </body>
    </html>
  );
}
