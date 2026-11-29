import type { ComponentType } from "react";

export type ProjectPage = {
  /** Path under /work, e.g. "kia-ev-launch-reveal" or "grand-egyptian-museum/photo-booth". */
  slug: string;
  title: string;
  description: string;
  load: () => Promise<{ default: ComponentType }>;
};

export const projectPages: ProjectPage[] = [
  {
    slug: "spider-man-brand-new-day-premiere",
    title: "Spider-Man: Brand New Day premiere",
    description:
      "A premiere designed as a city mid-transformation. From the gate on the plaza to the lanyard around a guest's neck, every touchpoint shifts between the familiar and the unstable.",
    load: () => import("@/components/design/SpiderMan"),
  },
  {
    slug: "50-years-of-yousra",
    title: "50 Years of Yousra",
    description:
      "More than a retrospective. A living biography you walk through, where the floor plan itself is drawn from the logo of the platform that commissioned it.",
    load: () => import("@/components/design/Yousra"),
  },
  {
    slug: "kia-ev-launch-reveal",
    title: "KIA EV Launch",
    description:
      "An electric launch told in lines of light. LEDs chase across every wall toward one object at the centre: a car built from slices, glowing from the inside.",
    load: () => import("@/components/design/Kia"),
  },
  {
    slug: "oppo-phone-reveal",
    title: "OPPO Reno15 Launch",
    description:
      "A phone launch you walk through: a chain of rooms, bright to dark, each built to test the camera in a different kind of light.",
    load: () => import("@/components/design/Oppo"),
  },
  {
    slug: "japanese-garden",
    title: "Japanese Garden",
    description:
      "A villa garden designed on Japanese principles and planted for an Egyptian climate. An almond tree stands in for cherry blossom, an olive takes the centre, and water arrives as a single stone basin.",
    load: () => import("@/components/design/JapaneseGarden"),
  },
  {
    slug: "grand-egyptian-museum",
    title: "Grand Egyptian Museum",
    description:
      "One museum, four commissions. From a hackathon win to a photo booth in the Children's Museum and two family days on the plaza, each brief asked the same thing: make ancient Egypt feel close.",
    load: () => import("@/components/design/Gem"),
  },
  {
    slug: "grand-egyptian-museum/ai-time-machine",
    title: "GEM AI Time Machine",
    description:
      "What if a visitor could stand in front of a pharaoh and have the encounter answer back? A time-travel experience for the museum, built in a hackathon and awarded first place.",
    load: () => import("@/components/design/GemTimeMachine"),
  },
  {
    slug: "grand-egyptian-museum/photo-booth",
    title: "GEM Photo Booth",
    description:
      "Children step up to the kiosk, choose a frame drawn from ancient Egypt, and walk away with a printed souvenir of themselves inside the story.",
    load: () => import("@/components/design/GemBooth"),
  },
  {
    slug: "grand-egyptian-museum/shemu-family-day",
    title: "Shemu: The Harvest Season",
    description:
      "A family weekend on the museum plaza about the third season of the ancient Egyptian year, with illustrated panels and scenes painted for the stage.",
    load: () => import("@/components/design/GemShemu"),
  },
  {
    slug: "grand-egyptian-museum/culture-and-craft",
    title: "Culture and Craft",
    description:
      "A family weekend on the museum plaza about what Egyptian hands have made across the centuries: sixteen crafts in watercolour, a zine for children and a story painted for the stage.",
    load: () => import("@/components/design/GemCrafts"),
  },
  {
    slug: "ritz-carlton-wedding",
    title: "Ritz-Carlton Wedding",
    description:
      "A black-tie wedding on the terrace of the Nile Ritz-Carlton, built from one hand-drawn motif carried from the invitation to the dance floor.",
    load: () => import("@/components/design/Wedding"),
  },
  {
    slug: "youtube-creator-collective",
    title: "YouTube Creator Collective",
    description:
      "A World Cup watch party for the YouTube Creator Collective. A hotel ballroom became a clubhouse for creators, where the play button is something you walk through, sit on and pot a ball into.",
    load: () => import("@/components/design/YouTube"),
  },
  {
    slug: "madaar-signing-ceremony",
    title: "Madaar Signing Ceremony",
    description:
      "A signing ceremony and gala dinner for Madaar Developments and Minor Hotels, where every object in the room is the same folded plane, creased differently and lit along its edges.",
    load: () => import("@/components/design/Madaar"),
  },
  {
    slug: "hassan-allam-booth",
    title: "Hassan Allam Booth",
    description:
      "An exhibition stand for Hassan Allam Holding at Big 5. Put the render next to the photograph and look for the difference.",
    load: () => import("@/components/design/HassanAllam"),
  },
  {
    slug: "arkas-booth",
    title: "Arkas Booth",
    description:
      "Arkas Line, Seaglory Shipping Agency Egypt and Finmar share a single footprint. The stand gives every one of them a face, and one curve to hold them together.",
    load: () => import("@/components/design/Arkas"),
  },
  {
    slug: "dhl-ceo-facility-visit",
    title: "DHL CEO Facility Visit",
    description:
      "A CEO visit to a working DHL facility in Egypt. A warehouse became a route: arrive, read the strategy on the walls, then step inside a drum and sit in the round to hear it.",
    load: () => import("@/components/design/Dhl"),
  },
  {
    slug: "barcelona-experiential-art-museum",
    title: "Barcelona Experiential Art Museum",
    description:
      "BEAM: a decommissioned power plant on the coast at Sant Adrià de Besòs, turned into a museum of art, technology and innovation.",
    load: () => import("@/components/design/Barcelona"),
  },
  {
    slug: "libyan-aviation-experience-museum",
    title: "Libyan Aviation Experience Museum",
    description:
      "A landmark gateway tied to the reopening of Tripoli International Airport. The museum behaves like a runway: every step forward gets lighter and louder, until you leave the ground.",
    load: () => import("@/components/design/Libya"),
  },
  {
    slug: "environmentally-active-facade",
    title: "Environmentally Active Façade",
    description:
      "A building skin that opens and closes by itself: an origami tessellation, a stepper motor and a light sensor that fold the façade shut as the sun gets stronger.",
    load: () => import("@/components/design/Facade"),
  },
];

export const getProjectPage = (slug: string) =>
  projectPages.find((p) => p.slug === slug);
