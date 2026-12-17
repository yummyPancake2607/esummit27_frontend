import type { Metadata } from "next";
import { Anton, Archivo_Black } from "next/font/google";
import { site } from "@/config/site";
import { NavigationTransition } from "@/components/layout/NavigationTransition";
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
    <html lang="en" className={`${archivoBlack.variable} ${anton.variable}`}>
      <body>
        <NavigationTransition>{children}</NavigationTransition>
      </body>
    </html>
  );
}
