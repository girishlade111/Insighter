import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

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
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-[#F9FAFA] text-[#1C1C1C]`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
