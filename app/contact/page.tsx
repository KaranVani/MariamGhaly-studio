import type { Metadata } from "next";
import InquiryPage from "@/components/design/Inquiry";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Five short questions about your launch, premiere, museum, wedding or garden. At the end you get a clear brief to send to Mariam Ghaly Studio.",
};

export default function Contact() {
  return <InquiryPage />;
}
