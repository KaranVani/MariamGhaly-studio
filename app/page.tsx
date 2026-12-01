import type { Metadata } from "next";
import HomePage from "@/components/design/Home";
import { ogImagePath, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mariam Ghaly Studio · Multidisciplinary Design Studio",
  absoluteTitle: true,
  description:
    "Mariam Ghaly Studio is a multidisciplinary design studio based in Cairo, creating spaces, experiences, and visual worlds rooted in story.",
  path: "/",
  image: ogImagePath(),
  imageAlt: "The KIA EV launch sculpture, a car built from lit slices, with the words Mariam Ghaly Studio",
});

export default function Home() {
  return <HomePage />;
}
