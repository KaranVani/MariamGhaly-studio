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
    slug: "casa-meridian",
    index: "01",
    title: "Casa Meridian",
    category: "Residential",
    year: "2024",
    location: "Lisbon, Portugal",
    client: "Private",
    status: "Completed",
    excerpt:
      "A coastal house organised around a single, uninterrupted line of light.",
    description: [
      "Casa Meridian sits on a south-facing slope above the Atlantic, conceived as a sequence of thresholds between the domestic interior and the horizon beyond.",
      "The plan folds around a central courtyard, allowing every principal room to borrow daylight from two orientations. Board-marked concrete, lime plaster and untreated oak age slowly with the salt air, anchoring the house to its place.",
    ],
    cover: u("1487958449943-2429e8be8625"),
    gallery: [u("1512917774080-9991f1c4c750"), u("1416331108676-a22ccb276e35"), u("1600585154340-be6161a56a0c")],
  },
  {
    slug: "atelier-noir",
    index: "02",
    title: "Atelier Noir",
    category: "Cultural",
    year: "2023",
    location: "Antwerp, Belgium",
    client: "Stad Antwerpen",
    status: "Completed",
    excerpt:
      "An exhibition hall carved from shadow, where light is the only material on display.",
    description: [
      "Atelier Noir reimagines a former foundry as a gallery for contemporary sculpture. The intervention is deliberately quiet: a continuous dark floor, recessed lighting, and a clerestory that traces the sun across the day.",
      "Visitors move through a choreography of compression and release, the architecture receding so that the work, and the light upon it, can speak.",
    ],
    cover: u("1511818966892-d7d671e672a2"),
    gallery: [u("1497366216548-37526070297c"), u("1503387762-592deb58ef4e"), u("1486718448742-163732cd1544")],
  },
  {
    slug: "the-long-house",
    index: "03",
    title: "The Long House",
    category: "Residential",
    year: "2023",
    location: "Jura, France",
    client: "Private",
    status: "Completed",
    excerpt:
      "A single bar of timber stretched across a meadow, framing the seasons.",
    description: [
      "Conceived as one long room, this rural retreat compresses circulation, living and rest into a single linear gesture. Full-height glazing dissolves the boundary between the timber structure and the surrounding pasture.",
      "Cross-laminated spruce, locally milled, forms both the structure and the finish. The house is designed to be disassembled — an architecture that anticipates its own return to the land.",
    ],
    cover: u("1449157291145-7efd050a4d0e"),
    gallery: [u("1416339306562-f3d12fefd36f"), u("1493809842364-78817add7ffb"), u("1505691938895-1758d7feb511")],
  },
  {
    slug: "stone-pavilion",
    index: "04",
    title: "Stone Pavilion",
    category: "Public",
    year: "2022",
    location: "Cairo, Egypt",
    client: "Ministry of Culture",
    status: "Completed",
    excerpt:
      "A garden pavilion of load-bearing limestone, cooled by mass and shade.",
    description: [
      "Drawing on the thermal logic of vernacular desert architecture, the Stone Pavilion is built entirely from solid limestone blocks. Deep reveals and a perforated screen temper the harsh light, casting shifting patterns across the floor.",
      "There is no mechanical cooling. The building breathes through its geometry — a contemporary reading of an ancient intelligence.",
    ],
    cover: u("1496564203457-11bb12075d90"),
    gallery: [u("1518005020951-eccb494ad742"), u("1431576901776-e539bd916ba2"), u("1429497419816-9ca5cfb4571a")],
  },
  {
    slug: "harbour-rooms",
    index: "05",
    title: "Harbour Rooms",
    category: "Commercial",
    year: "2021",
    location: "Porto, Portugal",
    client: "Cais Collective",
    status: "Completed",
    excerpt:
      "A working harbour warehouse returned to the city as a place to gather.",
    description: [
      "The Harbour Rooms adapt a derelict riverside warehouse into a hospitality and workspace. The existing granite shell is left raw; new insertions in blackened steel and glass read clearly as a second chapter.",
      "A generous public stair stitches the levels together, turning circulation into the building's principal social space.",
    ],
    cover: u("1481253127861-534498168948"),
    gallery: [u("1497215728101-856f4ea42174"), u("1524758631624-e2822e304c36"), u("1462396240927-52058a6a84ec")],
  },
  {
    slug: "field-school",
    index: "06",
    title: "Field School",
    category: "Education",
    year: "2020",
    location: "Aswan, Egypt",
    client: "Nubia Foundation",
    status: "Completed",
    excerpt:
      "A rural school built with the community, from the earth beneath it.",
    description: [
      "Built using compressed earth blocks made on site, the Field School was constructed alongside the families it serves. Vaulted classrooms stay cool through the day; shaded courtyards extend the learning space outdoors.",
      "The project is as much a method as a building — a demonstration that dignified public architecture can be made from local hands and local ground.",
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
