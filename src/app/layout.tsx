import type { Metadata, Viewport } from "next";
import { Amiri, Aref_Ruqaa, Cormorant_Garamond } from "next/font/google";
import { preload } from "react-dom";
import { wedding } from "@/config/wedding";
import "./globals.css";

const ruqaa = Aref_Ruqaa({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-ruqaa", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cormorant", display: "swap" });

const customOg: string = wedding.seo.ogImage;

export const metadata: Metadata = {
  metadataBase: new URL(wedding.siteUrl),
  title: wedding.seo.title,
  description: wedding.seo.description,
  applicationName: wedding.seo.title,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "/",
    siteName: wedding.seo.title,
    title: wedding.seo.title,
    description: wedding.seo.description,
    ...(customOg && { images: [{ url: customOg, width: 1200, height: 630, alt: wedding.seo.title }] }),
  },
  twitter: {
    card: "summary_large_image",
    title: wedding.seo.title,
    description: wedding.seo.description,
    ...(customOg && { images: [customOg] }),
  },
};

export const viewport: Viewport = { themeColor: "#FBF7F0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Start downloading the big artwork immediately (the hero is a CSS background,
  // which the browser would otherwise discover late).
  preload(wedding.heroImage, { as: "image", fetchPriority: "high" });
  preload(wedding.verseFrameImage, { as: "image" });
  return (
    <html lang="ar" dir="rtl" className={`${ruqaa.variable} ${amiri.variable} ${cormorant.variable}`}>
      <body className="font-naskh antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
