import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ParallaxImage from "@/components/ParallaxImage";
import { Reveal, RevealLines } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "About Mariam Ghaly Studio — a multidisciplinary design studio in Cairo working across spatial design, exhibitions, events, brand environments, and creative direction.",
};

const services = [
  {
    n: "01",
    title: "Spatial Design",
    body: "Concepts for events, exhibitions, activations, installations, product launches, and temporary environments.",
  },
  {
    n: "02",
    title: "Exhibition & Museum Design",
    body: "Narrative-led spaces for cultural projects, archival stories, timelines, immersive rooms, and object-based experiences.",
  },
  {
    n: "03",
    title: "Creative Direction",
    body: "Story, mood, visual language, guest journey, and overall experience direction from concept to presentation.",
  },
  {
    n: "04",
    title: "Brand Environments",
    body: "Launch events, facility visits, media walls, stages, photo moments, entrance experiences, and branded spatial systems.",
  },
  {
    n: "05",
    title: "Visual Presentations",
    body: "Concept decks, pitch presentations, render direction, moodboards, project descriptions, and client-facing storytelling.",
  },
];

const team = [{ name: "Mariam Ghaly", role: "Founder, Creative Director" }];

export default function StudioPage() {
  return (
    <main>
      <section className="px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-48">
        <p className="label text-stone">The studio</p>
        <h1 className="display mt-6 text-[12vw] leading-[0.92] md:text-[6.5vw]">
          <RevealLines
            lines={["A warm, multidisciplinary", "design studio for spaces,", "stories, and experiences."]}
          />
        </h1>
      </section>

      <ParallaxImage
        src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2200&q=80"
        alt="The studio's material palette"
        className="h-[60vh] md:h-[90vh]"
        sizes="100vw"
        priority
      />

      <section className="grid grid-cols-1 gap-10 px-6 py-24 md:grid-cols-12 md:px-10 md:py-40">
        <p className="label col-span-12 text-stone md:col-span-3">Approach</p>
        <div className="col-span-12 md:col-span-9">
          <h2 className="display text-3xl leading-[1.1] md:text-[2.8vw]">
            <RevealLines
              lines={[
                "Mariam Ghaly Studio is led by",
                "Mariam Ghaly, an architect, spatial",
                "designer, and creative director.",
              ]}
            />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-ink-soft">
              With a background in Architecture and Urban Design from Nile
              University and an exchange at ETSAB UPC Barcelona, Mariam&rsquo;s
              work is grounded in spatial thinking, atmosphere, and human
              experience. The studio approaches every project as a world to be
              built — before thinking about form, we think about feeling: what
              the audience should sense, how they should move, where the story
              begins, and what moment they should remember. From there, the
              work develops into spatial concepts, guest journeys, scenographic
              structures, material palettes, lighting direction, visual
              systems, and presentation narratives. The result is work that
              feels intentional, immersive, and personal — designed not only to
              look good, but to hold meaning.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-line/60 px-6 py-20 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={(i % 2) * 0.1}>
              <div className="flex gap-6 border-t border-line/60 pt-6">
                <span className="label text-stone">{s.n}</span>
                <div>
                  <h3 className="display text-3xl md:text-4xl">{s.title}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
                    {s.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-line/60 px-6 py-20 md:px-10 md:py-32">
        <h2 className="display mb-10 text-3xl md:mb-16 md:text-5xl">
          <span className="label mb-4 block text-stone">People</span>
          The team
        </h2>
        <ul className="border-t border-line/60">
          {team.map((m) => (
            <li
              key={m.name}
              className="flex items-baseline justify-between border-b border-line/60 py-6"
            >
              <span className="display text-2xl md:text-4xl">{m.name}</span>
              <span className="label text-stone">{m.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
}
