import type { Metadata } from "next";
import { ogImagePath, pageMetadata } from "@/lib/seo";
import InquiryPage from "@/components/design/Inquiry";

export const metadata: Metadata = pageMetadata({
  title: "Start a project",
  description:
    "Five short questions about your launch, premiere, museum, wedding or garden. At the end you get a clear brief to send to Mariam Ghaly Studio.",
  path: "/contact",
  image: ogImagePath(),
  imageAlt: "The KIA EV launch sculpture, a car built from lit slices, with the words Mariam Ghaly Studio",
});

export default function Contact() {
  return <InquiryPage />;
}
