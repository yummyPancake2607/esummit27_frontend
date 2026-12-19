import type { Metadata } from "next";
import { Anton, Anybody, Archivo_Black, Cuprum, Playfair_Display } from "next/font/google";
import { RouteShutter } from "@/components/layout/RouteShutter";
import { site } from "@/config/site";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-welcome",
  display: "swap",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cta",
  display: "swap",
});

const anybody = Anybody({
  weight: ["600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-anybody",
  display: "swap",
});

const cuprum = Cuprum({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-cuprum",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: site.name,
  description: site.description,
  icons: { icon: "/favicon.ico" },
  openGraph: { siteName: site.name, type: "website", images: [site.shareImage] },
  twitter: { card: "summary_large_image", images: [site.shareImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${anton.variable} ${anybody.variable} ${cuprum.variable} ${playfairDisplay.variable}`}
    >
      <body>
        <RouteShutter />
        {children}
      </body>
    </html>
  );
}
