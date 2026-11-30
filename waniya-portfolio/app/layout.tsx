import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Inter, Handjet, Just_Me_Again_Down_Here, DM_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
const handjet = Handjet({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-handjet",
});
const hand = Just_Me_Again_Down_Here({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
});
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://waniya-portfolio.vercel.app"),
  title: "Waniya Mustafa – Data Analyst Portfolio",
  description: "Data analytics, business intelligence, and machine learning portfolio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${handjet.variable} ${hand.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        <div className="t-creative-artsy flex min-h-screen flex-col overflow-x-clip bg-[var(--ca-surface)] text-[var(--ca-ink)] antialiased">
          <div aria-hidden="true" className="ca-grain pointer-events-none fixed inset-0 z-[1] mix-blend-multiply" />
          <Header />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
