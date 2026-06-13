import type { Metadata } from "next";
import { Mulish, Parisienne } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import ScrollFx from "./_components/ScrollFx";

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-mulish",
  display: "swap",
});

const parisienne = Parisienne({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const SITE = "https://voyara-travel.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Voyara — Luxury Travel Studio | Bespoke Journeys, Personally Curated",
    template: "%s | Voyara",
  },
  description:
    "Voyara is a modern luxury travel studio. Our expert advisors design bespoke journeys around the world — private villas, yacht charters and tailored safaris, curated entirely around you.",
  keywords: [
    "luxury travel",
    "travel advisors",
    "bespoke travel",
    "private villas",
    "yacht charter",
    "luxury safari",
    "concierge travel",
  ],
  authors: [{ name: "Paliy" }],
  creator: "Paliy",
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Voyara",
    title: "Voyara — Luxury Travel Studio",
    description:
      "Expert advisors behind every extraordinary journey. Bespoke luxury travel, personally curated.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Voyara — Luxury Travel Studio",
    description:
      "Expert advisors behind every extraordinary journey. Bespoke luxury travel, personally curated.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mulish.variable} ${parisienne.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');`,
          }}
        />
      </head>
      <body>
        <ScrollFx />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
