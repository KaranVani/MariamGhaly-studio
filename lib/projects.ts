export type GalleryItem =
  | { type: "image" | "video"; src: string; alt: string }
  | { type: "separator"; label: string };

export type IncludedProject = {
  index: string;
  title: string;
  category: string;
  description: string[];
  note?: string;
  credits?: { role: string; names: string }[];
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
  coverVertical?: boolean;
  coverAudio?: boolean;
  credits?: { role: string; names: string }[];
  includedProjects?: IncludedProject[];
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
    year: "2025",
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
    credits: [
      { role: "Curatorial Direction and Exhibition Design", names: "" },
      { role: "Curator", names: "Dr. Sara Eltonsi" },
      { role: "Curatorial Team", names: "Mariam Ghaly · Rania Fahmy · Reham Osama · Boulos Isaac · Mohamed Abdel-Azim" },
      { role: "Exhibition Design", names: "Mariam Ghaly" },
      { role: "Executing Architects", names: "Mariam Ghaly · Malak El Mokadem" },
    ],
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
    credits: [
      { role: "Creative Direction & Design", names: "Mariam Ghaly" },
      { role: "Agency", names: "Mangos24" },
      { role: "Construction", names: "Elitebygaber" },
      { role: "Lighting", names: "Lumino" },
      { role: "Design Team", names: "Ganna El Gammal" },
    ],
    gallery: gallery("kia-ev-launch-reveal", "KIA EV Launch Reveal", 10),
  },
  {
    slug: "oppo-phone-reveal",
    index: "03",
    title: "OPPO Phone Reveal",
    category: "Product Launch · Spatial Design",
    year: "2026",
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
    credits: [
      { role: "Creative Direction & Design", names: "Mariam Ghaly" },
      { role: "Agency", names: "Mangos24" },
      { role: "Construction", names: "Elitebygaber" },
      { role: "Design Team", names: "Ganna El Gammal" },
    ],
    gallery: gallery("oppo-phone-reveal", "OPPO Phone Reveal", 9),
  },
  {
    slug: "grand-egyptian-museum-design-commissions",
    index: "04",
    title: "Grand Egyptian Museum Design Commissions",
    category: "Cultural Design · Visual Storytelling · Educational Experiences",
    year: "2024–2026",
    location: "Grand Egyptian Museum, Giza",
    client: "Grand Egyptian Museum",
    status: "Completed",
    excerpt:
      "A series of design commissions for the Grand Egyptian Museum, developed across cultural programming, educational experiences, visual systems, and public-facing museum content.",
    description: [
      "A series of design commissions for the Grand Egyptian Museum, developed across cultural programming, educational experiences, visual systems, and public-facing museum content.",
      "The work spans from interactive technology and AI-driven storytelling to family programming, children's educational material, talk visuals, and infographic panels. Across the commissions, the design approach focuses on making museum content feel accessible, engaging, and visually memorable, translating historical, seasonal, and cultural themes into clear experiences for different audiences.",
      "Rather than treating each commission as a separate graphic task, the work approached GEM as a living cultural environment: a place where heritage, education, technology, and public engagement can meet through thoughtful design.",
    ],
    cover: media("gem-hackathon", "cover.jpg"),
    coverVideo: media("gem-hackathon", "cover.mp4"),
    coverVertical: true,
    coverAudio: true,
    includedProjects: [
      {
        index: "02.1",
        title: "GEM AI Time Machine Hackathon",
        category: "Hackathon · Interactive Concept · AI Experience",
        description: [
          "An award-winning interactive concept developed during the GEM AI Time Machine Hackathon, exploring how artificial intelligence can be used to reimagine museum engagement and bring historical storytelling closer to contemporary audiences.",
          "The project proposed a time-travel-inspired digital experience where visitors could interact with Egyptian history through a more personal, immersive, and accessible format. The concept combined museum learning, AI tools, and experience design to create a bridge between heritage and future-facing technology.",
        ],
        note: "Further integrations were animated photo added for the Children's Museum.",
        credits: [
          { role: "Design", names: "Mariam Ghaly" },
          {
            role: "Coding and Deployment",
            names: "Rodyna Amr · Momen El Hoshary · Kareem Sinbel · Ezzat Mohammed · Anas Ahmed · Alaa Khalaf · Yousef Nasr",
          },
        ],
      },
      {
        index: "02.2",
        title: "GEM Family Day Infographic Panels (Shemu)",
        category: "Infographic Design · Family Programming · Museum Education",
        description: [
          "A set of infographic panels designed for GEM's Family Day programming around Shemu, the ancient Egyptian harvest season.",
          "The panels were created to make historical and seasonal content approachable for families and younger audiences, using clear visual hierarchy, warm storytelling, and accessible educational graphics. The design balanced museum credibility with a lighter, more engaging tone suited for public programming.",
        ],
      },
    ],
    gallery: [
      { type: "separator", label: "GEM AI Time Machine Hackathon" },
      ...gallery("gem-hackathon", "GEM AI Time Machine Hackathon", 13),
      { type: "separator", label: "GEM Family Day Infographic Panels" },
      ...gallery("gem-family-day", "GEM Family Day Infographic Panels", 21),
      {
        type: "video",
        src: media("gem-family-day", "gallery/video-01.mp4"),
        alt: "GEM Family Day Infographic Panels, gallery video",
      },
    ],
  },
  {
    slug: "barcelona-experiential-art-museum",
    index: "05",
    title: "Barcelona Experiential Art Museum",
    category: "Museum Concept · Spatial Design",
    year: "2024",
    location: "Barcelona, Spain",
    client: "Concept",
    status: "Concept",
    excerpt:
      "A concept for an experiential art museum in Barcelona, exploring immersive rooms and sensory installations as a new way to encounter art.",
    description: [
      "A concept for an experiential art museum in Barcelona, exploring immersive rooms and sensory installations as a new way to encounter art.",
      "Developed during an exchange in Barcelona, the concept reimagines the museum as a sequence of atmospheric, sensory environments rather than static galleries, inviting visitors to feel each piece as much as view it.",
    ],
    cover: media("barcelona-experiential-art-museum", "cover.jpg"),
    gallery: gallery("barcelona-experiential-art-museum", "Barcelona Experiential Art Museum", 7),
  },
  {
    slug: "libyan-aviation-experience-museum",
    index: "06",
    title: "Libyan Aviation Experience Museum",
    category: "Museum Concept · Spatial Storytelling",
    year: "2026",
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
    index: "07",
    title: "DHL CEO Facility Visit",
    category: "Corporate Experience · Branded Environment",
    year: "2026",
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
    index: "08",
    title: "YouTube Creator Collective World Cup Watch Party",
    category: "Event Experience · Brand Activation",
    year: "2026",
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
    index: "09",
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
    coverVideo: media("ritz-carlton-wedding", "cover.mp4"),
    gallery: gallery("ritz-carlton-wedding", "Ritz Carlton Wedding", 11),
  },
  {
    slug: "madaar-signing-ceremony",
    index: "10",
    title: "Madaar Signing Ceremony",
    category: "Corporate Event · Spatial Design",
    year: "2025",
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
    index: "11",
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
    index: "12",
    title: "Arkas Booth",
    category: "Exhibition Booth · Brand Environment",
    year: "2025",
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
