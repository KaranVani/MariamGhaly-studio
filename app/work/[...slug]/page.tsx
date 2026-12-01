import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectPages, getProjectPage } from "@/lib/projects";
import { ogImagePath, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectPages.map((p) => ({ slug: p.slug.split("/") }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = getProjectPage(slug.join("/"));
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: `/work/${page.slug}`,
    image: ogImagePath(page.slug),
    imageAlt: `${page.title}, a project by Mariam Ghaly Studio`,
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const page = getProjectPage(slug.join("/"));
  if (!page) notFound();
  const { default: Design } = await page.load();
  return <Design />;
}
