import Link from "next/link";
import { Reveal } from "./Reveal";

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "ArchDaily", href: "https://archdaily.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line/60 bg-bone px-6 pb-8 pt-16 md:px-10 md:pt-24">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal>
            <p className="label text-stone">Get in touch</p>
            <Link
              href="/contact"
              data-cursor="Email"
              className="display mt-4 block text-[12vw] leading-[0.9] md:text-[7vw]"
            >
              Let&rsquo;s build
              <br />
              something lasting.
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-8 md:col-span-5 md:pl-8">
          <div>
            <p className="label text-stone">Studio</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              14 Sharia Qasr el-Nil
              <br />
              Cairo, Egypt
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Rua das Flores 22
              <br />
              Lisbon, Portugal
            </p>
          </div>
          <div>
            <p className="label text-stone">Connect</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href="mailto:studio@mariamghaly.com"
                  className="text-sm text-ink-soft underline-offset-4 hover:underline"
                >
                  studio@mariamghaly.com
                </a>
              </li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-ink-soft underline-offset-4 hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="label mt-16 flex flex-col gap-2 border-t border-line/60 pt-6 text-stone md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} Mariam Ghaly Studio</span>
        <span>Architecture &amp; Spatial Design</span>
        <span>Designed in Cairo</span>
      </div>
    </footer>
  );
}
