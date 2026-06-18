import Link from "next/link";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ProjectIndex from "@/components/ProjectIndex";
import ParallaxImage from "@/components/ParallaxImage";
import { Reveal, RevealLines } from "@/components/Reveal";
import { projects } from "@/lib/projects";

const stats = [
  { value: "2014", label: "Founded" },
  { value: "42", label: "Projects" },
  { value: "9", label: "Awards" },
  { value: "2", label: "Studios" },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Statement */}
      <section className="px-6 py-24 md:px-10 md:py-40">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <p className="label col-span-12 text-stone md:col-span-3">
            (01) — Practice
          </p>
          <div className="col-span-12 md:col-span-9">
            <h2 className="display text-4xl leading-[1.05] md:text-[3.6vw]">
              <RevealLines
                lines={[
                  "We design buildings that age with",
                  "grace — attentive to light, material",
                  "and the quiet rituals of daily life.",
                ]}
              />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-10 max-w-xl text-base leading-relaxed text-ink-soft">
                Mariam Ghaly is an architecture and spatial design studio working
                between Cairo and Lisbon. Each project begins with the landscape
                and the people who will inhabit it, resolving into a clear,
                durable architecture made to last generations.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Full-bleed image */}
      <ParallaxImage
        src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=2200&q=80"
        alt="Interior bathed in directional daylight"
        className="h-[70vh] md:h-[92vh]"
        sizes="100vw"
        amount={14}
      />

      {/* Selected work */}
      <section className="px-6 py-24 md:px-10 md:py-40">
        <div className="mb-12 flex items-end justify-between md:mb-16">
          <h2 className="display text-3xl md:text-5xl">
            <span className="label mb-4 block text-stone">(02) — Selected work</span>
            Recent projects
          </h2>
          <Link
            href="/work"
            data-cursor="All"
            className="label hidden border-b border-ink pb-1 md:inline-block"
          >
            View all
          </Link>
        </div>
        <ProjectIndex projects={projects.slice(0, 4)} />
        <div className="mt-12 md:hidden">
          <Link href="/work" className="label border-b border-ink pb-1">
            View all work
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line/60 px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <p className="display text-5xl md:text-7xl">{s.value}</p>
              <p className="label mt-3 text-stone">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
