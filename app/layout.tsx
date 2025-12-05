import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ninja Labs | Private AI Solutions for South African Enterprises",
  description: "Deploy enterprise-grade AI infrastructure that stays in South Africa, under your control, and compliant with POPIA. Stop sending your data to foreign clouds.",
  keywords: "private AI, South Africa AI, POPIA compliant AI, on-premise AI, enterprise AI, AI sovereignty, legal AI, accounting AI, development AI, fine-tuning",
  authors: [{ name: "Ninja Labs" }],
  openGraph: {
    title: "Ninja Labs | Private AI Solutions for South African Enterprises",
    description: "Your AI. Your Rules. Your Sovereignty. Enterprise-grade AI infrastructure for SA businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <ScrollProgress />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
