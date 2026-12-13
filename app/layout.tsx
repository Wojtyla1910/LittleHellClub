import type { Metadata, Viewport } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

// latin-ext is required for Polish characters (ą, ę, ł, ś, ż...)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
});

const title = "Little Hell Club – projekt koncepcyjny strony klubu | Webbly";
const description =
  "Projekt koncepcyjny – autorska wizja strony internetowej klubu muzycznego Little Hell Club, przygotowana przez Webbly. To nie jest oficjalna strona lokalu.";

export const metadata: Metadata = {
  metadataBase: new URL("https://little-hell-club.netlify.app"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    siteName: "Little Hell Club – projekt koncepcyjny Webbly",
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
  // Concept project: it must not show up in search results as a real venue.
  robots: { index: false, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${playfairDisplay.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
