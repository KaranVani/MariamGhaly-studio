"use client";

import { Fragment } from "react";
import Link from "next/link";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./japanese-garden.logic";
import "./japanese-garden.css";

/* eslint-disable @next/next/no-img-element */
export default function JapaneseGardenPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-japanese-garden" style={{ background: "#f3f1e8", color: "#1e2a22", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

<header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "28px clamp(20px, 4vw, 56px)" }}>
<Link href="/" style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "1.25rem", textDecoration: "none" }}>Mariam Ghaly Studio</Link>
<nav style={{ display: "flex", gap: "32px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
<Link href="/#work" style={{ textDecoration: "none", padding: "12px 0" }}>Work</Link>
<Link href="/#studio" style={{ textDecoration: "none", padding: "12px 0" }}>Studio</Link>
<Link href="/contact" style={{ textDecoration: "none", padding: "12px 0" }}>Contact</Link>
</nav>
</header>

<section id="top" style={{ padding: "clamp(48px, 8vw, 104px) clamp(20px, 4vw, 56px) 48px", display: "flex", flexDirection: "column", gap: "28px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>13 · Landscape Design · Private Residence · 2025</p>
<h1 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "clamp(2.6rem, 8vw, 7.5rem)", lineHeight: "0.98" }}>Japanese <span style={{ color: "#3c6a43" }}>Garden</span></h1>
<p data-kick="1" style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontStyle: "italic", fontWeight: "300", fontSize: "clamp(1.4rem, 2.6vw, 2.2rem)", lineHeight: "1.2" }}>A Japanese garden, translated</p>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>A villa garden designed on Japanese principles and planted for an Egyptian climate. An almond tree stands in for cherry blossom, an olive takes the centre, and water arrives as a single stone basin.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cfd2c0", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Human-centred</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cfd2c0", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Artistic direction</span></div>
</section>

<img src="/media/84c5a6df918cb01e863bcfff4aa49b39.jpg" alt="Render of the garden entrance: steps rising to an iron gate between planted beds, blue ceramic pots and a flowering tree" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} />

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #cfd2c0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Type</dt><dd style={{ margin: "6px 0 0" }}>Private villa garden</dd></div>
<div style={{ borderTop: "1px solid #cfd2c0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Location</dt><dd style={{ margin: "6px 0 0" }}>Sheikh Zayed, Egypt</dd></div>
<div style={{ borderTop: "1px solid #cfd2c0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2025</dd></div>
<div style={{ borderTop: "1px solid #cfd2c0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Status</dt><dd style={{ margin: "6px 0 0" }}>Designed and implemented</dd></div>
<div style={{ borderTop: "1px solid #cfd2c0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Design</dt><dd style={{ margin: "6px 0 0" }}>Mariam Ghaly, with co-designer Ganna El Gammal</dd></div>
<div style={{ borderTop: "1px solid #cfd2c0", borderBottom: "1px solid #cfd2c0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Concept · Zoning · Planting design · Renders · Site supervision</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>The brief was a Japanese garden. The climate was not Japanese. The design keeps the principles (asymmetry, borrowed views, stone, water and restraint) and changes the plants.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>Each classic element has a local stand-in that will thrive: almond for cherry, olive for pine, citrus for the hedge. The garden reads as Japanese and grows as Egyptian.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e8e8da", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>The idea</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Three focal points</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>A small garden needs few gestures, placed with care. Everything else is arranged around these three.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "32px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}><img src="/media/2a4b2b619b910b84679d8a635bc28909.jpg" alt="An almond tree in full pale pink blossom against a blue sky" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><p style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "2rem", lineHeight: "1", color: "#3c6a43" }}>一</p><h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>The almond tree</h3><p style={{ margin: "0" }}>Chosen because it flowers like Japanese cherry blossom. It marks the tea garden and changes with the season.</p></div>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}><img src="/media/79721d894d405e0261225323420f1f2b.jpg" alt="A mature olive tree with a twisted trunk in a gravel courtyard" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><p style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "2rem", lineHeight: "1", color: "#3c6a43" }}>二</p><h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>The olive tree</h3><p style={{ margin: "0" }}>The central element of the garden: old, sculptural and at home here. Gravel and rocks are set around it.</p></div>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}><img src="/media/d32c373fc4fc14fccf595775e06abbb7.jpg" alt="A stone water basin beside a lantern and rocks in a small Japanese garden" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><p style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "2rem", lineHeight: "1", color: "#3c6a43" }}>三</p><h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>Water and stone</h3><p style={{ margin: "0" }}>A Japanese stone basin, lanterns and a lotus pond bring sound and reflection without a large pool.</p></div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Zoning</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Five gardens in one plot</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The long, narrow site is divided into outdoor rooms, each with its own planting and purpose. Pick a garden to find it on the plan.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px 56px", alignItems: "flex-start" }}>
<div role="img" aria-label={v.planAlt} style={{ flex: "1 1 260px", maxWidth: "380px", minWidth: "0" }}><div style={{ position: "relative", background: "#ffffff" }}><img src="/media/2ddb751cd31402ae06b3319fefc20bc0.jpg" alt="" style={{ width: "100%", aspectRatio: "402 / 775", objectFit: "contain" }} /><div className="zone" style={{ position: "absolute", left: v.zl, top: v.zt, width: v.zw, height: v.zh, background: "rgba(60, 106, 67, 0.34)", border: "2px solid #3c6a43", borderRadius: "28px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", borderRadius: "50%", background: "#fbfaf4", color: "#1e2a22", fontWeight: "600" }}>{v.zn}</span></div></div><p style={{ margin: "10px 0 0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Site plan · Gate at the top</p></div>
<div style={{ flex: "2 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<div role="group" aria-label="Choose a garden" style={{ display: "flex", flexDirection: "column" }}>
{(v.zones || []).map((z: any, i_z: number) => (<Fragment key={i_z}>
<button type="button" onClick={z.pick} aria-pressed={z.pressed} style={{ display: "flex", alignItems: "center", gap: "18px", width: "100%", minHeight: "56px", padding: "10px 14px", border: "0", borderTop: "1px solid #cfd2c0", background: z.bg, color: z.fg, font: "500 1.0625rem var(--font-inter), system-ui, sans-serif", textAlign: "left", cursor: "pointer" }}><span style={{ fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontSize: "1.25rem", minWidth: "28px" }}>{z.num}</span><span>{z.name}</span></button>
</Fragment>))}
</div>
<p aria-live="polite" style={{ margin: "0", fontSize: "1.125rem" }}>{v.zoneNote}</p>
<img src={v.zoneSrc} alt={v.zoneAlt} style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }} />
</div>
</div>
<figure style={{ margin: "0", maxWidth: "720px", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/687d9356ae9f3359f82a11e625d12ad0.jpg" alt="Hand-drawn planting plan showing circular beds, stepping stones and trees either side of the steps" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Tea and olive gardens, drawn by hand</figcaption></figure>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e8e8da", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Planting</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>A palette that will live here</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Green structure, a single accent colour (yellow) and fine-grained foliage against gravel, stone and blue ceramic.</p>
</div>
<ul aria-label="Colour palette" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: "10px" }}><li style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "block", height: "72px", background: "#8a9a7b", border: "1px solid #cfd2c0" }}></span><span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Olive leaf</span></li><li style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "block", height: "72px", background: "#4f7a3a", border: "1px solid #cfd2c0" }}></span><span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Bamboo</span></li><li style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "block", height: "72px", background: "#efd3d8", border: "1px solid #cfd2c0" }}></span><span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Almond blossom</span></li><li style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "block", height: "72px", background: "#f0c419", border: "1px solid #cfd2c0" }}></span><span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Yellow accent</span></li><li style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "block", height: "72px", background: "#2c4f9e", border: "1px solid #cfd2c0" }}></span><span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Ceramic blue</span></li><li style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "block", height: "72px", background: "#cfc8b8", border: "1px solid #cfd2c0" }}></span><span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Gravel</span></li><li style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "block", height: "72px", background: "#7d7a72", border: "1px solid #cfd2c0" }}></span><span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Stone</span></li><li style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ display: "block", height: "72px", background: "#b98a5a", border: "1px solid #cfd2c0" }}></span><span style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Timber</span></li></ul>
<div className="mb">
<figure className="big"><img src="/media/79721d894d405e0261225323420f1f2b.jpg" alt="Mature olive tree" /><figcaption>Olive</figcaption></figure>
<figure className="tall"><img src="/media/0744087199bad131684fa774fc751f21.jpg" alt="Yellow hibiscus flowers" /><figcaption>Yellow hibiscus</figcaption></figure>
<figure><img src="/media/6f95a508e84c7231115c2ffa370562db.jpg" alt="Lemon grass blades" /><figcaption>Lemon grass</figcaption></figure>
<figure className="wide"><img src="/media/642ddfcbd47aefb0308f2788156d0c02.jpg" alt="White lotus flower on dark water" /><figcaption>Lotus</figcaption></figure>
<figure className="big"><img src="/media/2a4b2b619b910b84679d8a635bc28909.jpg" alt="Almond tree in blossom" /><figcaption>Almond</figcaption></figure>
<figure className="wide"><img src="/media/e139148ae93e57c01d2bc58ce06b1c38.jpg" alt="A dense bamboo screen" /><figcaption>Bamboo</figcaption></figure>
<figure className="tall"><img src="/media/c9a0a65514ae515e35bf254c27dbbeaf.jpg" alt="Pine bonsai in a ceramic tray" /><figcaption>Buddhist pine bonsai</figcaption></figure>
<figure><img src="/media/510003329ede16b05d546151a9f3f139.jpg" alt="Yellow calla lilies" /><figcaption>Golden calla lily</figcaption></figure>
<figure className="tall"><img src="/media/7540f0518f1308d0f83cedfe50350178.jpg" alt="Orange trees in blue and white ceramic pots" /><figcaption>Citrus in ceramic pots</figcaption></figure>
<figure className="tall"><img src="/media/e48392e8f0a377c42af0fdb800fb5235.jpg" alt="Bird of paradise in flower" /><figcaption>Bird of paradise</figcaption></figure>
<figure className="wide"><img src="/media/3c1317bdbefb4ac9a3c42e0a81fca4af.jpg" alt="A drift of yellow daisies" /><figcaption>Yellow daisies</figcaption></figure>
<figure><img src="/media/3b0f69689f28d884b4c419f5e8d90296.jpg" alt="Rhapis palm clump" /><figcaption>Rhapis palm</figcaption></figure>
<figure className="tall"><img src="/media/1db7c64456b1d486258cf9c06f7f6cc1.jpg" alt="Olive bonsai in a terracotta pot" /><figcaption>Olive bonsai</figcaption></figure>
<figure className="wide"><img src="/media/a347025b193df837e78f3a194b0dcead.jpg" alt="A round stone water basin among planting" /><figcaption>Stone basin</figcaption></figure>
<figure><img src="/media/bd29a9b9bced5cdc77bd5c9e599ff7d2.jpg" alt="Tall giant reed grass" /><figcaption>Giant reed</figcaption></figure>
<figure><img src="/media/8dc0bcde7b7e245cde0a4d684d2e1fad.jpg" alt="White bougainvillea bonsai" /><figcaption>White bougainvillea bonsai</figcaption></figure>
<figure><img src="/media/f631005a71a276b118d1cc9200f8c161.jpg" alt="A lit stone lantern among hostas" /><figcaption>Stone lantern</figcaption></figure>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px" }}>
<div style={{ borderTop: "1px solid #cfd2c0", paddingTop: "14px" }}><h3 style={{ margin: "0 0 6px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Trees</h3><p style={{ margin: "0" }}>Olive · Almond · Citrus in ceramic pots</p></div>
<div style={{ borderTop: "1px solid #cfd2c0", paddingTop: "14px" }}><h3 style={{ margin: "0 0 6px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Bonsai</h3><p style={{ margin: "0" }}>Buddhist pine · Olive · White bougainvillea</p></div>
<div style={{ borderTop: "1px solid #cfd2c0", paddingTop: "14px" }}><h3 style={{ margin: "0 0 6px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Shrubs and grasses</h3><p style={{ margin: "0" }}>Lemon grass · Bird of paradise · Giant reed</p></div>
<div style={{ borderTop: "1px solid #cfd2c0", paddingTop: "14px" }}><h3 style={{ margin: "0 0 6px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>The yellow accent</h3><p style={{ margin: "0" }}>Hibiscus · Golden calla lily · Daisies</p></div>
<div style={{ borderTop: "1px solid #cfd2c0", paddingTop: "14px" }}><h3 style={{ margin: "0 0 6px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Green screens</h3><p style={{ margin: "0" }}>Bamboo · Rhapis palm · Fairy bamboo</p></div>
<div style={{ borderTop: "1px solid #cfd2c0", paddingTop: "14px" }}><h3 style={{ margin: "0 0 6px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Water and stone</h3><p style={{ margin: "0" }}>Lotus · Stone basin · Lanterns</p></div>
</div>
<p style={{ margin: "0", fontSize: "0.8rem", color: "#55604f" }}>Mood board from the design proposal. Reference images, to be replaced with photographs of the planted garden.</p>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>The design</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Walking through it</h2>
</div>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/2686d8addc9af615d7bc633ccc1e07a4.jpg" alt="Render from directly above: the tea garden with the almond tree and lotus pond on the left, the steps in the middle, the olive garden on the right and the terrace below" style={{ width: "100%", aspectRatio: "810 / 688", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>The layout from above</figcaption></figure>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/cc224b86567f07b46ee32df5d021b55e.jpg" alt="Render of the entrance steps with a boulder, blue pot and flowering beds" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Entrance</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/e1bae73feee58ba22dc1d4429655ded9.jpg" alt="Render of the tea garden with a low water bowl, lantern and almond tree" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Tea garden</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/891dc6b2eb811277933a5d48c2edb5b8.jpg" alt="Render from the tea garden looking back to the gate, with a fire table in the foreground" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>From the tea garden</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/fcb34d0942ec35d3c3c0ca3fa56b4ab2.jpg" alt="Render of the olive garden with gravel, a timber bench and a stone lantern" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Olive garden</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/7388553aaf9f08b3354dcfaf01851f7b.jpg" alt="Render of the seating terrace with a parasol, sofas and a low table" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Terrace and shade</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/f4535013d96d6aeb4fd037f672067baf.jpg" alt="Render of a row of citrus trees along the boundary wall" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Citrus edge</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e8e8da", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Built</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>In the ground</h2>
</div>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "640px" }}>The garden a few weeks after planting. Each view is paired with the render it was built from.</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px 24px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}><h3 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "1.5rem" }}>Tea garden</h3><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}><figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/e1bae73feee58ba22dc1d4429655ded9.jpg" alt="Render of the tea garden" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/b6b91f717b06a0ddc5752e7f05bd4105.jpg" alt="The built tea garden: a large stone water bowl on white pebbles, with palms along the wall and the gate behind" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Built</figcaption></figure>
</div></div>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}><h3 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "1.5rem" }}>Olive garden</h3><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}><figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/fcb34d0942ec35d3c3c0ca3fa56b4ab2.jpg" alt="Render of the olive garden" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/bc8d5f7acf1e57cebf83c6296b19d887.jpg" alt="The built olive garden: the olive tree on a lawn with a pebble bed, the steps and gate beyond" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Built</figcaption></figure>
</div></div>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}><h3 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "1.5rem" }}>Entrance</h3><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}><figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/cc224b86567f07b46ee32df5d021b55e.jpg" alt="Render of the entrance steps" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/c7e7867b67ef5a0d553740415066411e.jpg" alt="The built entrance steps lined with blue and white ceramic pots and yellow flowers" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Built</figcaption></figure>
</div></div>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}><h3 style={{ margin: "0", fontFamily: "var(--font-shippori-mincho), Georgia, serif", fontWeight: "400", fontSize: "1.5rem" }}>Citrus edge</h3><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}><figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/f4535013d96d6aeb4fd037f672067baf.jpg" alt="Render of the citrus edge" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/b9be068039a7888846aad182ea05b777.jpg" alt="Young citrus trees planted along the boundary wall beside a stone path" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Built</figcaption></figure>
</div></div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/7095d47719b31482c052aa01d0577f08.jpg" alt="A large stone bowl planted with water lilies, set on white pebbles in front of the wall" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>The water bowl</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/52a9a33a07f0bae70d633e34b6fa64ed.jpg" alt="A dry river of white pebbles and dark stones winding under the olive tree" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>The dry river</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/880bd744a6339e393ae7a8270a27d874.jpg" alt="The tea garden lawn with bamboo palms along the wall and the iron gate at the far end" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Lawn and gate</figcaption></figure>
</div>
<h3 style={{ margin: "16px 0 0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Building it</h3>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/56f65ef1ffb792d68f33f9d26eeaea15.jpg" alt="A mature olive tree with a twisted trunk at the nursery" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Choosing the olive</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/92ec3b87d2ee640b5c834bbd8ef749ec.mp4" aria-label="The site before planting: bare soil either side of the stone steps" autoPlay={true} muted={true} loop={true} playsInline={true} style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Bare soil</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/e4bc0a97a518d47e63d0e6aa14d48fb9.mp4" aria-label="A crew member digging the planting pit in bare soil" autoPlay={true} muted={true} loop={true} playsInline={true} style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Digging in</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/c919e57269ac4a43351b387c58d96927.mp4" aria-label="The crew setting the mature olive tree into its pit and backfilling around the trunk" autoPlay={true} muted={true} loop={true} playsInline={true} style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>The olive goes in</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/efea35895a691ce6364d5bcd132a8a0c.jpg" alt="Plants delivered to site around the stone bowl before planting" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Plants arrive</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/3006c569ca767dbbd89987f8098cd14d.mp4" aria-label="The crew planting by floodlight at night beside the garden steps" autoPlay={true} muted={true} loop={true} playsInline={true} style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>Planting by floodlight</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/3e8aca823409bf6988b9c4b5eb7089f4.mp4" aria-label="The new lawn at night, lit from the ground, with the water bowl in place" autoPlay={true} muted={true} loop={true} playsInline={true} style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55604f" }}>First night</figcaption></figure>
</div>
</section>

<Link href="/work/50-years-of-yousra" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #cfd2c0" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55604f" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>50 Years of Yousra</p>
</Link>

</div>
  );
}
