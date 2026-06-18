import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ParallaxImage from "@/components/ParallaxImage";
import { Reveal, RevealLines } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "About the Mariam Ghaly studio — an architecture practice working between Cairo and Lisbon, its philosophy, services and team.",
};

const services = [
  {
    n: "01",
    title: "Architecture",
    body: "Full architectural services from concept through construction, for private, cultural and public clients.",
  },
  {
    n: "02",
    title: "Interiors",
    body: "Spatial and interior design conceived as one continuous gesture with the building that contains it.",
  },
  {
    n: "03",
    title: "Master planning",
    body: "Urban and landscape strategies that frame how a place grows, gathers and endures over time.",
  },
  {
    n: "04",
    title: "Research",
    body: "Material and climatic studies — vernacular intelligence translated into a contemporary practice.",
  },
];

const team = [
  { name: "Mariam Ghaly", role: "Founder, Principal" },
  { name: "Tomás Ferreira", role: "Associate Architect" },
  { name: "Leila Hassan", role: "Project Architect" },
  { name: "Joana Pires", role: "Designer" },
];

export default function StudioPage() {
  return (
    <main>
      <section className="px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-48">
        <p className="label text-stone">The studio</p>
        <h1 className="display mt-6 text-[12vw] leading-[0.92] md:text-[6.5vw]">
          <RevealLines
            lines={["An architecture", "of restraint,", "rooted in place."]}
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
                "Founded in 2014, the studio works",
                "slowly and deliberately, taking on a",
                "handful of projects at a time.",
              ]}
            />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-ink-soft">
              We believe architecture is an act of care — for the land it sits
              on, the materials it is made from, and the lives it shelters. Our
              buildings favour mass over surface, daylight over decoration, and
              detail that rewards a second look. Whether a desert school or a
              coastal house, the ambition is the same: to make something quiet,
              honest and built to last.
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
