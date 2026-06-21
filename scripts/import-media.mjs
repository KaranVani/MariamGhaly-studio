import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, existsSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "visual content");
const OUT = path.join(ROOT, "public", "projects");

function resizeToJpeg(src, dest, maxDim) {
  mkdirSync(path.dirname(dest), { recursive: true });
  const tmp = dest; // sips can write directly to a .jpg path regardless of source format
  execFileSync("sips", [
    "-s",
    "format",
    "jpeg",
    "-s",
    "formatOptions",
    "78",
    "-Z",
    String(maxDim),
    src,
    "--out",
    tmp,
  ]);
}

function copyVideo(src, dest) {
  mkdirSync(path.dirname(dest), { recursive: true });
  copyFileSync(src, dest);
}

const projects = {
  "50-years-of-yousra": {
    folder: "01 - Yousra 50-Year Popup Museum",
    cover: { src: "main-shot/ RENDERS 2.png", maxDim: 2000 },
    gallery: [
      "real-life/IMG_1660.jpeg",
      "real-life/IMG_1678.jpeg",
      "real-life/IMG_1681.jpeg",
      "real-life/IMG_1700.jpeg",
      "renders/ RENDERS 1.png",
      "renders/ RENDERS 4.png",
      "renders/ RENDERS 6.png",
      "renders/ RENDERS 8.png",
      "sketches/insta plan.png",
    ],
  },
  "kia-ev-launch-reveal": {
    folder: "02 - KIA EV Launch",
    cover: { src: "renders/Car installation 1.jpg", maxDim: 2000 },
    coverVideo: "main-shot/VIDEO-2025-12-11-11-28-44.mp4",
    gallery: [
      "real-life/Gate.jpg",
      "real-life/hf_20260619_174325_6c6d8ace-46e5-4db4-b608-ca6f5c6db3b1.png",
      "real-life/hf_20260619_174914_b29acbaf-3654-45af-8576-17054c42b899.png",
      "renders/Car installation 2.jpg",
      "renders/Car installation 3.jpg",
      "renders/Registration.jpg",
      "renders/tunnel.jpg",
      "renders/seatings.jpg",
      "renders/gate 2.jpg",
      "sketches/Untitled_Artwork.png",
    ],
  },
  "oppo-phone-reveal": {
    folder: "03 - OPPO Phone Reveal",
    cover: { src: "renders/render 1.png", maxDim: 2000 },
    coverVideo: "main-shot/OPPO Reno Reel.mp4",
    gallery: [
      "real-life/B601A962-50AC-4098-AEAE-5EB6977831B5_1_102_o.jpeg",
      "real-life/IMG_3246.jpeg",
      "real-life/IMG_3258.jpeg",
      "renders/render 2.png",
      "renders/render 4.png",
      "renders/render 6.png",
      "renders/render 8.png",
      "renders/render 9.png",
      "sketches/plan.png",
    ],
  },
  "youtube-creator-collective-world-cup-watch-party": {
    folder: "04 - YouTube Creative Collective",
    cover: { src: "main-shot/IMG_6130.jpeg", maxDim: 2000 },
    gallery: [
      "real-life/IMG_6101.jpeg",
      "real-life/IMG_6104.jpeg",
      "real-life/IMG_6112.jpeg",
      "real-life/IMG_6126.jpeg",
      "real-life/IMG_6164.jpeg",
      "renders/Enscape_2026-06-10-10-52-20_Enscape named view 10.png",
      "renders/Enscape_2026-06-10-10-52-20_ballroom gate.png",
      "renders/Enscape_2026-06-10-10-52-20_stage.png",
      "renders/Enscape_2026-06-10-10-52-20_registration desks.png",
      "sketches/IMG_1705.PNG",
    ],
  },
  "dhl-ceo-facility-visit": {
    folder: "05 - DHL CEO Visit + Celebration",
    cover: { src: "renders/hf_20260115_191511_c04fb66e-51b7-45ef-bbf6-055652a1946f.png", maxDim: 2000 },
    coverVideo: "main-shot/b362aa04-8560-4857-bbb9-fc4efc875859.mp4",
    gallery: [
      "renders/Copy of d4002c7b-3a34-4922-ad4b-ff65202f8975.png",
      "renders/Copy of hf_20260115_192614_afc7f6e8-d6da-4e66-9d62-6def4dc72920.png",
      "renders/Copy of hf_20260115_193934_6a43fe66-a4c6-4cda-aef6-e3ac89ca2717.png",
      "renders/Copy of hf_20260118_142303_59101f49-d94d-4187-bcbf-57ee40b52c95.png",
      "renders/hf_20260115_200529_7e342cd6-6534-40a4-b7f7-9f1ee23fcc82.png",
      "renders/hf_20260118_150156_a2154d59-4661-45ad-a0c0-1dcc9e0cacbb.png",
      "renders/hf_20260118_150902_8cff2ed4-5776-45bf-b58e-c53a8ef9ee23.png",
      "renders/Copy of hf_20260118_150609_8058530d-55d7-4fbc-b5de-ca7c40deebf0.png",
    ],
  },
  "ritz-carlton-wedding": {
    folder: "06 - Ritz Carlton Wedding",
    cover: { src: "main-shot/hf_20260327_140106_3f652266-5141-42b7-8192-9de2649752c8.png", maxDim: 2000 },
    gallery: [
      "real-life/IMG_4188.jpeg",
      "real-life/IMG_4195.jpeg",
      "real-life/IMG_4206.jpeg",
      "real-life/IMG_4280.jpeg",
      "real-life/IMG_4337.jpeg",
      "renders/hf_20260327_134755_13c1c682-f375-4c66-a107-06bff256761f.png",
      "renders/hf_20260327_135357_24be04ce-a0e7-427c-922c-69c64a8e0599.png",
      "renders/hf_20260327_135803_df1adee9-5051-4d87-8b49-c384d55820dc.png",
      "renders/hf_20260327_184317_93b918f2-2609-420f-94e9-9c6fc5e3609d.png",
      "sketches/Copy of Untitled_Artwork.jpg",
      "sketches/Copy of wedding invite-02.png",
    ],
  },
  "madaar-signing-ceremony": {
    folder: "07 - Madaar Signing Ceremony",
    cover: { src: "renders/render 1.png", maxDim: 2000 },
    coverVideo:
      "main-shot/SnapInsta.to_AQPEIxWWUOfTZuf0DcE1AaxSR_bsBuMEJXVgokO2TkEfz9tn9d0A-E2fksb4seqgbsshnh6YWsH0YDDPKiAx9mFgFpDNutKsQHVTD5w.mp4",
    gallery: [
      "real-life/IMG_1435.jpeg",
      "real-life/IMG_1437.jpeg",
      "real-life/IMG_1443.jpeg",
      "real-life/WhatsApp Image 2026-06-19 at 20.59.33.jpeg",
      "renders/render 2.png",
      "renders/render 4.png",
      "renders/render 6.png",
      "sketches/Design renders 3 Proposal Presentation MADAAR GALA DINNER.png",
      "sketches/Design renders Proposal Presentation MADAAR GALA DINNER.png",
    ],
  },
  "hassan-allam-booth": {
    folder: "08 - Hassan Allam Booth",
    cover: { src: "main-shot/IMG_8964.jpeg", maxDim: 2000 },
    gallery: [
      "real-life/IMG_8921.jpeg",
      "real-life/IMG_8928.jpeg",
      "real-life/IMG_8939.jpeg",
      "real-life/IMG_8956.jpeg",
      "real-life/IMG_9022.jpeg",
      "renders/14.jpg",
      "renders/16.jpg",
      "renders/18.jpg",
      "renders/plan.png",
    ],
  },
  "arkas-booth": {
    folder: "09 - Arkas Booth",
    cover: { src: "main-shot/WhatsApp Image 2026-06-19 at 22.48.07.jpeg", maxDim: 2000 },
    gallery: [
      "real-life/SnapInsta.to_626449983_18020877962802724_4126305986973636998_n.jpg",
      "real-life/SnapInsta.to_626458941_18020877935802724_4215656984760531842_n.jpg",
      "real-life/SnapInsta.to_626722704_18020878001802724_3351760786913101257_n.jpg",
      "renders/WhatsApp Image 2026-06-19 at 22.48.07 (1).jpeg",
      "renders/WhatsApp Image 2026-06-19 at 22.48.07 (2).jpeg",
      "renders/WhatsApp Image 2026-06-19 at 22.48.08 (1).jpeg",
      "sketches/sketch 1.png",
      "sketches/sketch 2.png",
      "sketches/plan.png",
    ],
  },
};

for (const [slug, def] of Object.entries(projects)) {
  const base = path.join(SRC, def.folder);
  const outBase = path.join(OUT, slug);

  const coverSrc = path.join(base, def.cover.src);
  const coverOut = path.join(outBase, "cover.jpg");
  if (existsSync(coverSrc)) {
    resizeToJpeg(coverSrc, coverOut, def.cover.maxDim ?? 2000);
    console.log("cover ✓", slug);
  } else {
    console.warn("MISSING cover", coverSrc);
  }

  if (def.coverVideo) {
    const vSrc = path.join(base, def.coverVideo);
    const vOut = path.join(outBase, "cover.mp4");
    if (existsSync(vSrc)) {
      copyVideo(vSrc, vOut);
      console.log("cover video ✓", slug);
    } else {
      console.warn("MISSING cover video", vSrc);
    }
  }

  def.gallery.forEach((rel, i) => {
    const gSrc = path.join(base, rel);
    const n = String(i + 1).padStart(2, "0");
    const gOut = path.join(outBase, "gallery", `${n}.jpg`);
    if (existsSync(gSrc)) {
      resizeToJpeg(gSrc, gOut, 1600);
    } else {
      console.warn("MISSING gallery item", gSrc);
    }
  });
  console.log("gallery ✓", slug, def.gallery.length, "items");
}

console.log("Done.");
