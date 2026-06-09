import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Straighter - Consulting Firm Template",
  description:
    "A sleek, top-tier template crafted for Consulting Firms and Business Strategists",
  keywords: [
    "Straighter",
    "Consulting",
    "Webflow Template",
    "Business Strategy",
  ],
  authors: [{ name: "Straighter" }],
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* Preload the local custom font for better LCP */}
      <link
        rel="preload"
        href="/fonts/flighty/FlightyRegular-vm7zA.ttf"
        as="font"
        type="font/ttf"
        crossOrigin="anonymous"
      />
      <body className="antialiased bg-[#F9FAFA] text-[#1C1C1C]">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

