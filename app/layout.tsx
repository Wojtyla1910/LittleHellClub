import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Little Hell Club – Ekskluzywny Bar Koktajlowy",
  description: "Zanurz się w ekskluzywne doświadczenie nocne w Little Hell Club, najlepszym barze koktajlowym w Polsce. Odkryj sygnaturowe drinki, VIP rezerwacje i niezapomniane wieczory w luksusowej, zmysłowej atmosferze.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-deep-black text-white">{children}</body>
    </html>
  );
}
