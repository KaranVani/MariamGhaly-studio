import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";
import ProjectCover from "@/components/ProjectCover";
import ProjectGallery from "@/components/ProjectGallery";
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
          {project.index} · {project.category}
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
      <ProjectCover
        cover={project.cover}
        coverVideo={project.coverVideo}
        title={project.title}
        className="h-[60vh] md:h-[100vh]"
        vertical={project.coverVertical}
        audio={project.coverAudio}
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
          {project.credits && (
            <Reveal delay={0.25}>
              <dl className="mt-8 space-y-3 border-t border-line/60 pt-8">
                {project.credits.map((c) =>
                  c.names ? (
                    <div key={c.role} className="flex flex-col gap-1 text-sm sm:flex-row sm:gap-4">
                      <dt className="label shrink-0 text-stone">{c.role}</dt>
                      <dd className="text-ink-soft">{c.names}</dd>
                    </div>
                  ) : (
                    <div key={c.role} className="pt-2 pb-1 first:pt-0">
                      <dt className="label text-ink">{c.role}</dt>
                    </div>
                  )
                )}
              </dl>
            </Reveal>
          )}
        </div>
      </section>

      {/* Included projects */}
      {project.includedProjects && (
        <section className="border-t border-line/60 px-6 py-20 md:px-10 md:py-32">
          <h2 className="display mb-10 text-3xl md:mb-16 md:text-5xl">Included projects</h2>
          <div className="divide-y divide-line/60 border-t border-line/60">
            {project.includedProjects.map((sub, i) => (
              <Reveal key={sub.index} delay={i * 0.08} as="div">
                <div className="grid grid-cols-1 gap-6 py-12 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-4">
                    <p className="label text-stone">{sub.index}</p>
                    <h3 className="display mt-3 text-2xl md:text-3xl">{sub.title}</h3>
                    <p className="label mt-3 text-ink-soft">{sub.category}</p>
                  </div>
                  <div className="md:col-span-7 md:col-start-6">
                    {sub.description.map((para, j) => (
                      <p key={j} className="mb-5 text-base leading-relaxed text-ink-soft">
                        {para}
                      </p>
                    ))}
                    {sub.note && (
                      <p className="mb-5 text-sm italic leading-relaxed text-stone">{sub.note}</p>
                    )}
                    {sub.credits && (
                      <dl className="mt-6 space-y-2 border-t border-line/60 pt-6">
                        {sub.credits.map((c) => (
                          <div key={c.role} className="flex flex-col gap-1 text-sm sm:flex-row sm:gap-3">
                            <dt className="label shrink-0 text-stone">{c.role}</dt>
                            <dd className="text-ink-soft">{c.names}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      <ProjectGallery items={project.gallery} title={project.title} nextSlug={next.slug} />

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
