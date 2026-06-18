import type { Metadata } from "next";
import { Reveal, RevealLines } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Mariam Ghaly studio — new projects, press and general enquiries, in Cairo and Lisbon.",
};

const enquiries = [
  { label: "New projects", email: "studio@mariamghaly.com" },
  { label: "Press", email: "press@mariamghaly.com" },
  { label: "Careers", email: "careers@mariamghaly.com" },
];

const offices = [
  {
    city: "Cairo",
    lines: ["14 Sharia Qasr el-Nil", "Downtown, Cairo 11511", "Egypt"],
  },
  {
    city: "Lisbon",
    lines: ["Rua das Flores 22", "1200-195 Lisboa", "Portugal"],
  },
];

export default function ContactPage() {
  return (
    <main className="flex min-h-[100svh] flex-col">
      <section className="flex-1 px-6 pb-20 pt-36 md:px-10 md:pb-24 md:pt-48">
        <p className="label text-stone">Contact</p>
        <h1 className="display mt-6 text-[13vw] leading-[0.9] md:text-[8.5vw]">
          <RevealLines lines={["Say hello."]} />
        </h1>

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
            href="mailto:studio@mariamghaly.com"
            className="text-ink underline-offset-4 hover:underline"
          >
            studio@mariamghaly.com
          </a>
          <span>+20 2 1234 5678</span>
        </div>
      </footer>
    </main>
  );
}
