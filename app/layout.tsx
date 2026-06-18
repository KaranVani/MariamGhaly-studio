import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mariamghaly.com"),
  title: {
    default: "Mariam Ghaly — Architecture & Spatial Design",
    template: "%s — Mariam Ghaly",
  },
  description:
    "Mariam Ghaly is an architecture and spatial design studio working between Cairo and Lisbon, making quiet, enduring buildings rooted in place, light and material.",
  openGraph: {
    title: "Mariam Ghaly — Architecture & Spatial Design",
    description:
      "An architecture studio working between Cairo and Lisbon — quiet, enduring buildings rooted in place, light and material.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <Preloader />
        <Cursor />
        <Navigation />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
