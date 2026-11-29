import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectPages, getProjectPage } from "@/lib/projects";

type Params = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectPages.map((p) => ({ slug: p.slug.split("/") }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = getProjectPage(slug.join("/"));
  if (!page) return {};
  return { title: page.title, description: page.description };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const page = getProjectPage(slug.join("/"));
  if (!page) notFound();
  const { default: Design } = await page.load();
  return <Design />;
}
