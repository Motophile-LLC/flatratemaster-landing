import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flatratemaster.com"),
  title: "Flat Rate Master | Stop Letting The House Steal Your Flagged Hours",
  description:
    "100% Local-First RO Tracker & Vision AI for flat-rate techs. Scan ROs, audit your pay period, and keep your hours off the shop's servers.",
  keywords: [
    "flat rate tracker",
    "RO scanner",
    "flagged hours",
    "auto technician pay",
    "flat rate calculator",
  ],
  openGraph: {
    title: "Flat Rate Master | Stop Letting The House Steal Your Flagged Hours",
    description:
      "100% Local-First RO Tracker & Vision AI. Stored on your phone. Zero corporate spyware.",
    url: "https://flatratemaster.com",
    siteName: "Flat Rate Master",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flat Rate Master | Stop Letting The House Steal Your Flagged Hours",
    description:
      "100% Local-First RO Tracker & Vision AI. Stored on your phone. Zero corporate spyware.",
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
