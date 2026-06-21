import type { Metadata } from "next";
import { Reveal, RevealLines } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mariam Ghaly Studio — collaborations, spatial concepts, event environments, exhibitions, activations, and creative direction inquiries.",
};

const enquiries = [
  { label: "General enquiries", email: "mariammghaly@gmail.com" },
];

const offices = [
  {
    city: "Cairo",
    lines: ["Egypt"],
  },
];

export default function ContactPage() {
  return (
    <main className="flex min-h-[100svh] flex-col">
      <section className="flex-1 px-6 pb-20 pt-36 md:px-10 md:pb-24 md:pt-48">
        <p className="label text-stone">Contact</p>
        <h1 className="display mt-6 text-[13vw] leading-[0.9] md:text-[8.5vw]">
          <RevealLines lines={["Let's create a", "space with a story."]} />
        </h1>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-lg text-base leading-relaxed text-ink-soft">
            For collaborations, spatial concepts, event environments,
            exhibitions, activations, and creative direction inquiries, reach
            out.
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-12 md:mt-32 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="label mb-6 text-stone">Enquiries</p>
            <ul className="border-t border-line/60">
              {enquiries.map((e) => (
                <li key={e.label} className="border-b border-line/60">
                  <a
                    href={`mailto:${e.email}`}
                    data-cursor="Email"
                    className="group flex items-center justify-between py-5"
                  >
                    <span className="display text-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 md:text-3xl">
                      {e.label}
                    </span>
                    <span className="label hidden text-ink-soft md:block">
                      {e.email}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-5 md:col-start-8">
            {offices.map((o) => (
              <Reveal key={o.city}>
                <p className="label mb-4 text-stone">{o.city}</p>
                <address className="text-sm not-italic leading-relaxed text-ink-soft">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-line/60 px-6 py-8 md:px-10">
        <div className="label flex flex-col gap-2 text-stone md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Mariam Ghaly Studio</span>
          <a
            href="mailto:mariammghaly@gmail.com"
            className="text-ink underline-offset-4 hover:underline"
          >
            mariammghaly@gmail.com
          </a>
          <span>@mariamghalys</span>
        </div>
      </footer>
    </main>
  );
}
