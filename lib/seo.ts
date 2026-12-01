import type { Metadata } from "next";

export const SITE_URL = "https://www.mariamghaly.studio";
export const SITE_NAME = "Mariam Ghaly Studio";

/** Share images are 1200x630 JPEGs in public/og (generated from the project covers). */
export const ogImagePath = (slug?: string) => (slug ? `/og/${slug.replace(/\//g, "--")}.jpg` : "/og/home.jpg");

/**
 * Title, description, canonical URL, Open Graph and Twitter card for one page.
 * `title` is used as given for the homepage and with the site name after it elsewhere.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${SITE_NAME}`;
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_GB",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}
