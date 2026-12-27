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
  title: {
    default: "Flat Rate Master | Track Your Flagged Hours & Audit Every Paycheck",
    template: "%s | Flat Rate Master",
  },
  description:
    "Built for flat-rate technicians. Snap or log ROs in seconds, track your pay period privately on your phone, and audit your shop pay sheet before payday. Free 14-day Pro trial.",
  applicationName: "Flat Rate Master",
  authors: [{ name: "Motophile LLC", url: "https://flatratemaster.com" }],
  creator: "Motophile LLC",
  publisher: "Motophile LLC",
  category: "BusinessApplication",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "https://flatratemaster.com/llms.txt",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  keywords: [
    "flat rate tracker",
    "RO scanner",
    "flagged hours",
    "auto technician pay",
    "flat rate pay audit",
    "repair order tracker",
  ],
  openGraph: {
    title: "Flat Rate Master | Track Your Flagged Hours & Audit Every Paycheck",
    description:
      "Snap or log ROs in seconds, track your pay period privately on your phone, and audit your shop pay sheet before payday. Free 14-day Pro trial.",
    url: "https://flatratemaster.com",
    siteName: "Flat Rate Master",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flat Rate Master | Track Your Flagged Hours & Audit Every Paycheck",
    description:
      "Snap or log ROs in seconds, track your pay period privately on your phone, and audit your shop pay sheet before payday. Free 14-day Pro trial.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
