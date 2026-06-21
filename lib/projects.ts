export type GalleryItem = {
  type: "image" | "video";
  src: string;
  alt: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  location: string;
  client: string;
  status: string;
  excerpt: string;
  description: string[];
  cover: string;
  coverVideo?: string;
  gallery: GalleryItem[];
};

const media = (slug: string, file: string) => `/projects/${slug}/${file}`;

const gallery = (slug: string, title: string, count: number): GalleryItem[] =>
  Array.from({ length: count }, (_, i) => ({
    type: "image" as const,
    src: media(slug, `gallery/${String(i + 1).padStart(2, "0")}.jpg`),
    alt: `${title}, gallery image ${i + 1}`,
  }));

export const projects: Project[] = [
  {
    slug: "50-years-of-yousra",
    index: "01",
    title: "50 Years of Yousra",
    category: "Museum Experience · Exhibition Design",
    year: "2024",
    location: "El Gouna Film Festival, Egypt",
    client: "El Gouna Film Festival",
    status: "Completed",
    excerpt:
      "An intimate museum experience celebrating fifty years of Yousra's cinematic presence, cultural influence, and personal archive.",
    description: [
      "An intimate museum experience celebrating fifty years of Yousra's cinematic presence, cultural influence, and personal archive.",
      "The exhibition was designed as a journey through memory, image, performance, and legacy. Through immersive rooms, archival moments, projected media, timeline storytelling, and carefully staged objects, the experience invited visitors to move through the emotional and visual world of one of Egypt's most iconic stars.",
    ],
    cover: media("50-years-of-yousra", "cover.jpg"),
    gallery: gallery("50-years-of-yousra", "50 Years of Yousra", 9),
  },
  {
    slug: "kia-ev-launch-reveal",
    index: "02",
    title: "KIA EV Launch Reveal",
    category: "Automotive Event · Creative Direction",
    year: "2025",
    location: "Cairo Cycling Stadium, Egypt",
    client: "KIA",
    status: "Completed",
    excerpt:
      "A cinematic automotive reveal designed to introduce KIA's electric vehicle line through movement, atmosphere, and a strong sense of anticipation.",
    description: [
      "A cinematic automotive reveal designed to introduce KIA's electric vehicle line through movement, atmosphere, and a strong sense of anticipation.",
      "The project transformed the venue into a layered launch environment, combining reveal staging, walkaround moments, branded guest flow, and immersive visual direction. The design language balanced technology and nature, creating a clean, high-impact setting for press, guests, and product storytelling.",
    ],
    cover: media("kia-ev-launch-reveal", "cover.jpg"),
    coverVideo: media("kia-ev-launch-reveal", "cover.mp4"),
    gallery: gallery("kia-ev-launch-reveal", "KIA EV Launch Reveal", 10),
  },
  {
    slug: "oppo-phone-reveal",
    index: "03",
    title: "OPPO Phone Reveal",
    category: "Product Launch · Spatial Design",
    year: "2023",
    location: "Cairo, Egypt",
    client: "OPPO",
    status: "Completed",
    excerpt:
      "A sleek product reveal environment designed around clarity, reflection, and the anticipation of a launch moment.",
    description: [
      "A sleek product reveal environment designed around clarity, reflection, and the anticipation of a launch moment.",
      "The spatial concept focused on framing the phone as the center of attention, using clean architectural lines, controlled lighting, and a refined guest journey. The result was a polished brand environment that supported the reveal, photography moments, and product engagement without overwhelming the object itself.",
    ],
    cover: media("oppo-phone-reveal", "cover.jpg"),
    coverVideo: media("oppo-phone-reveal", "cover.mp4"),
    gallery: gallery("oppo-phone-reveal", "OPPO Phone Reveal", 9),
  },
  {
    slug: "libyan-aviation-experience-museum",
    index: "04",
    title: "Libyan Aviation Experience Museum",
    category: "Museum Concept · Spatial Storytelling",
    year: "2023",
    location: "Libya",
    client: "Concept",
    status: "Concept",
    excerpt:
      "A museum concept tracing the story of Libyan aviation through ambition, movement, technological progress, and the dream of flight.",
    description: [
      "A museum concept tracing the story of Libyan aviation through ambition, movement, technological progress, and the dream of flight.",
      "The experience was structured as a progression from ground to sky, guiding visitors through early attempts, route networks, sonic transformation, setbacks, innovation, and future visions. Rather than presenting history as a static timeline, the design imagined aviation as a spatial journey: one of pressure, lift, acceleration, and takeoff.",
    ],
    cover: media("libyan-aviation-experience-museum", "cover.jpg"),
    gallery: gallery("libyan-aviation-experience-museum", "Libyan Aviation Experience Museum", 29),
  },
  {
    slug: "dhl-ceo-facility-visit",
    index: "05",
    title: "DHL CEO Facility Visit",
    category: "Corporate Experience · Branded Environment",
    year: "2022",
    location: "Egypt",
    client: "DHL",
    status: "Completed",
    excerpt:
      "A branded facility visit experience designed to support a high-level CEO visit through clear spatial flow, polished touchpoints, and a strong sense of corporate presence.",
    description: [
      "A branded facility visit experience designed to support a high-level CEO visit through clear spatial flow, polished touchpoints, and a strong sense of corporate presence.",
      "The project focused on transforming an operational setting into a welcoming, structured, and visually coherent experience. Through branded moments, guided circulation, presentation areas, and carefully placed visual elements, the visit was shaped to feel professional, warm, and aligned with DHL's identity of movement, efficiency, and connection.",
    ],
    cover: media("dhl-ceo-facility-visit", "cover.jpg"),
    coverVideo: media("dhl-ceo-facility-visit", "cover.mp4"),
    gallery: gallery("dhl-ceo-facility-visit", "DHL CEO Facility Visit", 8),
  },
  {
    slug: "youtube-creator-collective-world-cup-watch-party",
    index: "06",
    title: "YouTube Creator Collective World Cup Watch Party",
    category: "Event Experience · Brand Activation",
    year: "2022",
    location: "Egypt",
    client: "YouTube Creator Collective",
    status: "Completed",
    excerpt:
      "A lively brand experience designed for a YouTube Creator Collective World Cup watch party, bringing together creators, football culture, and social energy in one shared environment.",
    description: [
      "A lively brand experience designed for a YouTube Creator Collective World Cup watch party, bringing together creators, football culture, and social energy in one shared environment.",
      "The concept balanced the excitement of a live screening with the visual language of a creator-led event. Branded touchpoints, photo moments, seating zones, screen-focused layouts, and social interaction areas were designed to make the event feel energetic, communal, and highly shareable while still feeling warm and inviting.",
    ],
    cover: media("youtube-creator-collective-world-cup-watch-party", "cover.jpg"),
    gallery: gallery(
      "youtube-creator-collective-world-cup-watch-party",
      "YouTube Creator Collective World Cup Watch Party",
      10
    ),
  },
  {
    slug: "ritz-carlton-wedding",
    index: "07",
    title: "Ritz Carlton Wedding",
    category: "Event Design · Wedding Experience",
    year: "2026",
    location: "Ritz Carlton, Egypt",
    client: "Private",
    status: "Completed",
    excerpt:
      "A romantic wedding environment designed at the Ritz Carlton, shaping the ceremony, reception, and guest journey into one cohesive atmosphere.",
    description: [
      "A romantic wedding environment designed at the Ritz Carlton, shaping the ceremony, reception, and guest journey into one cohesive atmosphere.",
      "From floral direction and table styling to lighting and stage design, the concept was built around mood and detail, creating a celebration that felt personal, elegant, and true to the couple's story.",
    ],
    cover: media("ritz-carlton-wedding", "cover.jpg"),
    gallery: gallery("ritz-carlton-wedding", "Ritz Carlton Wedding", 11),
  },
  {
    slug: "madaar-signing-ceremony",
    index: "08",
    title: "Madaar Signing Ceremony",
    category: "Corporate Event · Spatial Design",
    year: "2026",
    location: "Egypt",
    client: "Madaar",
    status: "Completed",
    excerpt:
      "A signing ceremony and gala dinner experience designed for Madaar, balancing corporate formality with a warm, celebratory atmosphere.",
    description: [
      "A signing ceremony and gala dinner experience designed for Madaar, balancing corporate formality with a warm, celebratory atmosphere.",
      "The spatial concept guided guests from arrival through the signing moment and into a gala dinner setting, using staging, lighting, and table design to mark the occasion as both a corporate milestone and a shared celebration.",
    ],
    cover: media("madaar-signing-ceremony", "cover.jpg"),
    coverVideo: media("madaar-signing-ceremony", "cover.mp4"),
    gallery: gallery("madaar-signing-ceremony", "Madaar Signing Ceremony", 9),
  },
  {
    slug: "hassan-allam-booth",
    index: "09",
    title: "Hassan Allam Booth",
    category: "Exhibition Booth · Brand Environment",
    year: "2025",
    location: "Egypt",
    client: "Hassan Allam",
    status: "Completed",
    excerpt:
      "An exhibition booth designed for Hassan Allam, translating the brand's identity into a clear, navigable spatial presence on the show floor.",
    description: [
      "An exhibition booth designed for Hassan Allam, translating the brand's identity into a clear, navigable spatial presence on the show floor.",
      "The design balanced open circulation, branded display, and meeting areas, giving visitors an immediate read of the brand while supporting conversations and presentations throughout the event.",
    ],
    cover: media("hassan-allam-booth", "cover.jpg"),
    gallery: gallery("hassan-allam-booth", "Hassan Allam Booth", 9),
  },
  {
    slug: "arkas-booth",
    index: "10",
    title: "Arkas Booth",
    category: "Exhibition Booth · Brand Environment",
    year: "2026",
    location: "Egypt",
    client: "Arkas",
    status: "Completed",
    excerpt:
      "An exhibition booth designed for Arkas, built around clean lines and clear branding to stand out on a busy show floor.",
    description: [
      "An exhibition booth designed for Arkas, built around clean lines and clear branding to stand out on a busy show floor.",
      "The layout was designed for quick legibility and easy circulation, with branded surfaces and lighting carrying the identity across every angle of approach.",
    ],
    cover: media("arkas-booth", "cover.jpg"),
    gallery: gallery("arkas-booth", "Arkas Booth", 9),
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
