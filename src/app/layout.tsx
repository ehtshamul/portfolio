import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/data/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-name",
});

export const metadata: Metadata = {
  title: `${site.name} - ${site.title}`,
  description: site.metaDescription,
  authors: [{ name: site.name }],
  keywords: [
    "Librarian",
    "Library Systems",
    "Library Automation",
    "Koha",
    "DSpace",
    "Information Management",
    "Digital Libraries",
    "Cataloguing",
    "MARC21",
    "Rawalpindi",
    "Pakistan",
  ],
  openGraph: {
    title: `${site.name} - ${site.title}`,
    description: site.metaDescription,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} - ${site.title}`,
    description: site.metaDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${dmSans.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-page text-white">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
