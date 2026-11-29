import {
  Anton,
  Archivo,
  Caveat,
  Cormorant_Garamond,
  DM_Serif_Display,
  Fraunces,
  Inter,
  Marcellus,
  Outfit,
  Shippori_Mincho,
  Space_Grotesk,
  Syne,
  Unbounded,
} from "next/font/google";

// Site-wide faces, preloaded on every page.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

// Display faces that each belong to one or two project pages. Not preloaded:
// the browser only downloads a face when a page actually uses it.
const caveat = Caveat({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-caveat" });
const anton = Anton({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-anton" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], display: "swap", preload: false, weight: "400", style: ["normal", "italic"], variable: "--font-dm-serif-display" });
const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, axes: ["wdth"], style: ["normal", "italic"], variable: "--font-archivo" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-space-grotesk" });
const marcellus = Marcellus({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-marcellus" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: "500", style: ["normal", "italic"], variable: "--font-cormorant-garamond" });
const shippori = Shippori_Mincho({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500"], variable: "--font-shippori-mincho" });
const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-unbounded" });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-syne" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-outfit" });

export const fontVariables = [
  fraunces,
  inter,
  caveat,
  anton,
  dmSerif,
  archivo,
  spaceGrotesk,
  marcellus,
  cormorant,
  shippori,
  unbounded,
  syne,
  outfit,
]
  .map((f) => f.variable)
  .join(" ");
