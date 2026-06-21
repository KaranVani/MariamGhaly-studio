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
    default: "Mariam Ghaly Studio · Multidisciplinary Design Studio",
    template: "%s · Mariam Ghaly Studio",
  },
  description:
    "Mariam Ghaly Studio is a multidisciplinary design studio based in Cairo, creating spaces, experiences, and visual worlds rooted in story.",
  openGraph: {
    title: "Mariam Ghaly Studio · Multidisciplinary Design Studio",
    description:
      "A Cairo-based studio working across spatial design, exhibitions, events, brand environments, and creative direction.",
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
