import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";
import ParallaxImage from "@/components/ParallaxImage";
import { Reveal, RevealLines } from "@/components/Reveal";
import { projects, getProject, getNextProject } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.excerpt,
  };
}

const meta = (label: string, value: string) => (
  <div className="border-t border-line/60 py-4">
    <dt className="label text-stone">{label}</dt>
    <dd className="mt-2 text-sm text-ink">{value}</dd>
  </div>
);

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  return (
    <main>
      {/* Title */}
      <section className="px-6 pb-12 pt-36 md:px-10 md:pb-16 md:pt-48">
        <p className="label text-stone">
          {project.index} — {project.category}
        </p>
        <h1 className="display mt-6 text-[13vw] leading-[0.9] md:text-[8vw]">
          <RevealLines lines={[project.title]} />
        </h1>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
            {project.excerpt}
          </p>
        </Reveal>
      </section>

      {/* Cover */}
      <ParallaxImage
        src={project.cover}
        alt={project.title}
        className="h-[60vh] md:h-[100vh]"
        sizes="100vw"
        priority
        amount={10}
      />

      {/* Description + meta */}
      <section className="grid grid-cols-1 gap-12 px-6 py-20 md:grid-cols-12 md:px-10 md:py-32">
        <div className="md:col-span-4 md:col-start-1">
          <dl>
            {meta("Year", project.year)}
            {meta("Location", project.location)}
            {meta("Client", project.client)}
            {meta("Category", project.category)}
            {meta("Status", project.status)}
          </dl>
        </div>
        <div className="md:col-span-6 md:col-start-6">
          {project.description.map((para, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="mb-6 text-lg leading-relaxed text-ink md:text-xl">
                {para}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="flex flex-col gap-4 px-6 pb-24 md:gap-6 md:px-10 md:pb-32">
        <ParallaxImage
          src={project.gallery[0]}
          alt={`${project.title} — detail`}
          className="h-[60vh] md:h-[88vh]"
          sizes="100vw"
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          <ParallaxImage
            src={project.gallery[1]}
            alt={`${project.title} — detail`}
            className="h-[50vh] md:h-[70vh]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <ParallaxImage
            src={project.gallery[2]}
            alt={`${project.title} — detail`}
            className="h-[50vh] md:mt-24 md:h-[70vh]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* Next project */}
      <Link
        href={`/work/${next.slug}`}
        data-cursor="Next"
        className="group block border-t border-line/60 px-6 py-16 md:px-10 md:py-24"
      >
        <p className="label text-stone">Next project</p>
        <div className="mt-4 flex items-baseline justify-between">
          <h2 className="display text-5xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 md:text-8xl">
            {next.title}
          </h2>
          <span className="label hidden text-stone md:block">{next.year}</span>
        </div>
      </Link>

      <Footer />
    </main>
  );
}
