import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import HomeMark from "@/components/HomeMark";
import AutoCycle from "@/components/AutoCycle";
import { fontVariables } from "@/lib/fonts";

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
    <html lang="en" className={fontVariables}>
      <body>
        <Preloader />
        <Cursor />
        <HomeMark />
        <AutoCycle />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
