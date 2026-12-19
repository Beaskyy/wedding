import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, DM_Sans } from "next/font/google";
import Script from "next/script";
import { wedding } from "@/lib/wedding";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm",
  display: "swap",
});

const arabic = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fisha.wedding";
const title = `${wedding.bride.first} & ${wedding.groom.first} · ${wedding.date.day} ${wedding.date.month} ${wedding.date.year}`;
const description = `The nikah of ${wedding.bride.full} and ${wedding.groom.full}. ${wedding.date.display}, at ${wedding.date.time}, ${wedding.venue.full}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: `${wedding.bride.first} & ${wedding.groom.first}`,
  authors: [{ name: `${wedding.bride.full} & ${wedding.groom.full}` }],
  keywords: [
    wedding.bride.full,
    wedding.groom.full,
    "nikah",
    "wedding",
    "Lagos",
    wedding.hashtag,
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_NG",
    siteName: `${wedding.bride.first} & ${wedding.groom.first}`,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#064E3B",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${arabic.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full bg-ivory text-charcoal">
        <Script id="invite-state" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem("fisha-invitation")==="open"||(location.hash&&location.hash!=="#home")){document.documentElement.dataset.invite="open"}}catch(e){}`}
        </Script>
        <noscript>
          <style>{`.invite-cover{display:none !important}header{visibility:visible !important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
