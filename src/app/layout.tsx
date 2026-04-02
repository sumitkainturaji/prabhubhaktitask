import type { Metadata } from "next";
import { Cinzel, Lato } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/sections/Navbar";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["400", "600", "700"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "PrabhuBhakti — ज्ञान और आध्यात्म का संगम",
  description:
    "Learn astrology, spirituality, and life wisdom from experts. Explore courses, ebooks, and live webinars.",
  keywords: ["astrology", "spirituality", "vedic", "courses", "ebooks"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cinzel.variable} ${lato.variable} bg-ink-900 text-parchment-50 font-body antialiased`}
      >
        <Navbar />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}
