import type { Metadata } from "next";
import GalleryPage from "@/components/design/Gallery";

export const metadata: Metadata = {
  title: "The Gallery",
  description:
    "Ink drawings, digital illustration, paintings and calligraphy by Mariam Ghaly, made between projects.",
};

export default function Gallery() {
  return <GalleryPage />;
}
