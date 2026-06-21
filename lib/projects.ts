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
  gallery: string[];
};

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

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
    cover: u("1487958449943-2429e8be8625"),
    gallery: [u("1512917774080-9991f1c4c750"), u("1416331108676-a22ccb276e35"), u("1600585154340-be6161a56a0c")],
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
    cover: u("1511818966892-d7d671e672a2"),
    gallery: [u("1497366216548-37526070297c"), u("1503387762-592deb58ef4e"), u("1486718448742-163732cd1544")],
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
    cover: u("1449157291145-7efd050a4d0e"),
    gallery: [u("1416339306562-f3d12fefd36f"), u("1493809842364-78817add7ffb"), u("1505691938895-1758d7feb511")],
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
      "The experience was structured as a progression from ground to sky, guiding visitors through early attempts, route networks, sonic transformation, setbacks, innovation, and future visions. Rather than presenting history as a static timeline, the design imagined aviation as a spatial journey — one of pressure, lift, acceleration, and takeoff.",
    ],
    cover: u("1496564203457-11bb12075d90"),
    gallery: [u("1518005020951-eccb494ad742"), u("1431576901776-e539bd916ba2"), u("1429497419816-9ca5cfb4571a")],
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
    cover: u("1481253127861-534498168948"),
    gallery: [u("1497215728101-856f4ea42174"), u("1524758631624-e2822e304c36"), u("1462396240927-52058a6a84ec")],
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
    cover: u("1503387762-592deb58ef4e"),
    gallery: [u("1509062522246-3755977927d7"), u("1497366811353-6870744d04b2"), u("1486325212027-8081e485255e")],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
