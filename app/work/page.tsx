import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ProjectIndex from "@/components/ProjectIndex";
import { Reveal, RevealLines } from "@/components/Reveal";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work by Mariam Ghaly Studio — cultural experiences, product launches, brand activations, event environments, and spatial storytelling.",
};

export default function WorkPage() {
  return (
    <main>
      <section className="px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-48">
        <p className="label text-stone">Selected work</p>
        <h1 className="display mt-6 text-[14vw] leading-[0.9] md:text-[9vw]">
          <RevealLines lines={["Projects"]} />
        </h1>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-lg text-base leading-relaxed text-ink-soft">
            Selected work across cultural experiences, product launches, brand
            activations, event environments, and spatial storytelling. Each
            project is treated as its own world — with its own rhythm, visual
            language, guest journey, and emotional core.
          </p>
        </Reveal>
      </section>

      <section className="px-6 pb-24 md:px-10 md:pb-40">
        <ProjectIndex projects={projects} />
      </section>

      <Footer />
    </main>
  );
}
