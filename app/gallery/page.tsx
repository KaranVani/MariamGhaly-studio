import type { Metadata } from "next";
import { ogImagePath, pageMetadata } from "@/lib/seo";
import GalleryPage from "@/components/design/Gallery";

export const metadata: Metadata = pageMetadata({
  title: "The Gallery",
  description:
    "Ink drawings, digital illustration, paintings and calligraphy by Mariam Ghaly, made between projects.",
  path: "/gallery",
  image: ogImagePath(),
  imageAlt: "The KIA EV launch sculpture, a car built from lit slices, with the words Mariam Ghaly Studio",
});

export default function Gallery() {
  return <GalleryPage />;
}
