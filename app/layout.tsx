import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import HeaderController from "@/components/HeaderController";
import AutoCycle from "@/components/AutoCycle";
import { fontVariables } from "@/lib/fonts";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mariam Ghaly Studio · Multidisciplinary Design Studio",
    template: "%s · Mariam Ghaly Studio",
  },
  description:
    "Mariam Ghaly Studio is a multidisciplinary design studio based in Cairo, creating spaces, experiences, and visual worlds rooted in story.",
  applicationName: SITE_NAME,
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#16150f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <Preloader />
        <Cursor />
        <HeaderController />
        <AutoCycle />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
