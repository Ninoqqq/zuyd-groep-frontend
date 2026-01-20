import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  getNavigation,
  getSiteSettings,
  defaultNavigation,
  defaultSiteSettings,
} from "@/lib/strapi";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zuyd Groep - Overheidsincasso",
  description:
    "Een betaalverzoek ontvangen? Wij helpen u graag bij het oplossen van uw betalingsverplichtingen.",
};

// Revalidate every hour (3600 seconds) - pages are statically generated
// and automatically refreshed in the background when content changes
export const revalidate = 3600;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch navigation and site settings from Strapi, with fallbacks
  const [navigation, siteSettings] = await Promise.all([
    getNavigation(),
    getSiteSettings(),
  ]);

  return (
    <html lang="nl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header
          navigation={navigation || defaultNavigation}
          siteSettings={siteSettings || defaultSiteSettings}
        />
        <main className="flex-1">{children}</main>
        <Footer siteSettings={siteSettings || defaultSiteSettings} />
      </body>
    </html>
  );
}
