"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./wedding.logic";
import "./wedding.css";

/* eslint-disable @next/next/no-img-element */
export default function WeddingPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-wedding" style={{ background: "#f1f3ea", color: "#22301f", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

<header className="site-header" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "28px clamp(20px, 4vw, 56px)" }}>
<HomeMark />
<nav aria-label="Main" style={{ display: "flex", gap: "28px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
<Link href="/#work" style={{ textDecoration: "none", padding: "12px 0" }}>Work</Link>
<Link href="/gallery" style={{ textDecoration: "none", padding: "12px 0" }}>Gallery</Link>
<Link href="/#studio" style={{ textDecoration: "none", padding: "12px 0" }}>Studio</Link>
<Link href="/contact" style={{ textDecoration: "none", padding: "12px 0" }}>Inquire</Link>
</nav>
</header>

<section id="top" style={{ padding: "clamp(48px, 8vw, 104px) clamp(20px, 4vw, 56px) 48px", display: "flex", flexDirection: "column", gap: "28px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>09 · Event Design · Wedding Experience · 2026</p>
<img decoding="async" data-logo="1" src="/media/82ad47ca95ee018bb677b8bb2dc380f0.png" alt="The Ritz-Carlton" style={{ alignSelf: "flex-start", height: "130px", width: "auto", maxWidth: "100%" }} />
<h1 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontSize: "clamp(2.8rem, 9vw, 8.5rem)", lineHeight: "0.98" }}>Ritz-Carlton <span style={{ fontStyle: "italic", color: "#8a4a5e" }}>Wedding</span></h1>
<p data-kick="1" style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontStyle: "italic", fontWeight: "300", fontSize: "clamp(1.4rem, 2.6vw, 2.2rem)", lineHeight: "1.2" }}>A garden on the Nile</p>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>A black-tie wedding on the terrace of the Nile Ritz-Carlton, built from one hand-drawn motif: a tiled garden of arches, painted totems and sage green, carried from the invitation to the dance floor.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #c9d1bd", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Artistic</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #c9d1bd", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #c9d1bd", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Human-centred</span></div>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><video src="/media/9fbc2ada10b191bd933ffa66e79ad24f.mp4" poster="/media/posters/9fbc2ada10b191bd933ffa66e79ad24f.jpg" aria-label="The terrace on the day, filmed from above: white arches, palms and the tiled floor in front of the hotel" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", background: "#000" }}></video><p style={{ margin: "10px 0 0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>The terrace on the day</p></section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #c9d1bd", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>Private</dd></div>
<div style={{ borderTop: "1px solid #c9d1bd", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>Venue</dt><dd style={{ margin: "6px 0 0" }}>The Nile Ritz-Carlton, Cairo</dd></div>
<div style={{ borderTop: "1px solid #c9d1bd", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>Date</dt><dd style={{ margin: "6px 0 0" }}>10 April 2026</dd></div>
<div style={{ borderTop: "1px solid #c9d1bd", borderBottom: "1px solid #c9d1bd", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Concept · Spatial design · Pattern and stationery · 3D visualisation</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>The brief was a garden that could only belong to this couple: soft, green and a little playful, on a hotel terrace facing the Nile.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>I drew one tile pattern first and let everything else grow from it. The same geometry became the dance floor, the base of the bar, the border of the aisle and the paper the guests held in their hands.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e5eadb", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>The motif</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>One drawing, every surface</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>A square of sage triangles, blush petals and a starburst of stacked forms. The stacked forms come back at full height as the painted totems inside the arches.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "center" }}>
<img decoding="async" src="/media/a6f9352cbede824d2dba425a77b1a276.jpg" alt="Hand-drawn square tile pattern in sage green and blush with a starburst at the centre" style={{ flex: "1 1 320px", minWidth: "0", maxWidth: "520px", aspectRatio: "1 / 1", objectFit: "cover" }} />
<ol style={{ flex: "1 1 320px", minWidth: "0", margin: "0", padding: "0", listStyle: "none" }}>
<li style={{ borderTop: "1px solid #c9d1bd", padding: "16px 0", display: "flex", gap: "18px" }}><span style={{ fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontStyle: "italic", fontSize: "1.5rem", color: "#8a4a5e", minWidth: "28px" }}>1</span><span><strong>Dance floor.</strong> The full pattern, printed at the scale of the room.</span></li>
<li style={{ borderTop: "1px solid #c9d1bd", padding: "16px 0", display: "flex", gap: "18px" }}><span style={{ fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontStyle: "italic", fontSize: "1.5rem", color: "#8a4a5e", minWidth: "28px" }}>2</span><span><strong>Bar.</strong> The starburst and the triangle border wrap the round base.</span></li>
<li style={{ borderTop: "1px solid #c9d1bd", padding: "16px 0", display: "flex", gap: "18px" }}><span style={{ fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontStyle: "italic", fontSize: "1.5rem", color: "#8a4a5e", minWidth: "28px" }}>3</span><span><strong>Aisle.</strong> The triangle edge alone, as a runner to the stage.</span></li>
<li style={{ borderTop: "1px solid #c9d1bd", padding: "16px 0", display: "flex", gap: "18px" }}><span style={{ fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontStyle: "italic", fontSize: "1.5rem", color: "#8a4a5e", minWidth: "28px" }}>4</span><span><strong>Totems.</strong> The stacked forms of the starburst, turned upright and painted.</span></li>
<li style={{ borderTop: "1px solid #c9d1bd", padding: "16px 0", display: "flex", gap: "18px" }}><span style={{ fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontStyle: "italic", fontSize: "1.5rem", color: "#8a4a5e", minWidth: "28px" }}>5</span><span><strong>Paper.</strong> Monogram, invitation, menus and the thank-you note.</span></li>
</ol>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>From drawing to terrace</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Follow one piece through</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Pick an element to see it drawn, rendered and built.</p>
</div>
<div role="group" aria-label="Choose an element" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
{(v.tabs || []).map((tb: any, i_tb: number) => (<Fragment key={i_tb}>
<button className="btn-anim" type="button" onClick={tb.pick} aria-pressed={tb.pressed} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #22301f", background: tb.bg, color: tb.fg, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>{tb.label}</button>
</Fragment>))}
</div>
<p aria-live="polite" style={{ margin: "0", maxWidth: "720px", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontStyle: "italic", fontSize: "clamp(1.4rem, 2.6vw, 2rem)", lineHeight: "1.25" }}>{v.note}</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
{(v.stages || []).map((sg: any, i_sg: number) => (<Fragment key={i_sg}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={sg.src} alt={sg.alt} style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#fafbf5" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>{sg.cap}</figcaption></figure>
</Fragment>))}
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e5eadb", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>The layout</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>A crescent of arches</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Curved white walls hold the terrace like a courtyard. Guests enter along the aisle, the stage sits on axis, and the round bar anchors one side so the dance floor stays open in the middle.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/34318bed4a6aa22b8d5b978f6fab89bf.jpg" alt="Render from above: curved arched walls around tables, a central aisle, the dance floor and the stage" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>The plan, from above</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/9106857d9dc7dd447c8673a1dea8c34c.jpg" alt="Render at eye level at sunset: three arched pavilions across the terrace with tables either side" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>At sunset</figcaption></figure>
</div>
<div><video src="/media/3677596cedb215c7927e97bc109df081.mp4" poster="/media/posters/3677596cedb215c7927e97bc109df081.jpg" aria-label="Animated render moving past the round bar and the arches with painted totems" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", background: "#000" }}></video><p style={{ margin: "10px 0 0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>Animated render · The bar</p></div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>Paper</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>The garden, before anyone arrived</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The invitation set the palette weeks ahead: a fountain under a flowered arch, protea, orchids and palm. I sketched it loosely, painted it, then drew the monogram that later sat on the bar and the napkins.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
{(v.papers || []).map((pp: any, i_pp: number) => (<Fragment key={i_pp}>
<button className="btn-anim" type="button" onClick={pp.open} aria-label={pp.label} style={{ border: "0", background: "none", padding: "0", margin: "0", cursor: "zoom-in", textAlign: "left", font: "inherit", color: "inherit", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={pp.src} alt={pp.alt} style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover", objectPosition: pp.pos }} /><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>{pp.cap}</span></button>
</Fragment>))}
</div>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>Tap any piece to see it whole</p>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e5eadb", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>As built</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Evening on the terrace</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/fef3b3dc653d102421084754d681cdcf.jpg" alt="The printed dance floor with tables and arches behind it at dusk" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>The dance floor at dusk</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/6390e53d60b1bac85da8009e69581592.jpg" alt="A table set with white flowers in front of an arch and a painted totem" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>Arch, totem, table</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/fd4e4f3d772b57ab3ff280efe3d8091c.jpg" alt="An arch lit warm at night with the hotel facade above" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#56624f" }}>After dark</figcaption></figure>
</div>
</section>

<Link href="/work/50-years-of-yousra" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #c9d1bd" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#56624f" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>50 Years of Yousra</p>
</Link>

{v.lbOpen ? (<>
<div role="dialog" aria-modal="true" aria-label="Image, enlarged" tabIndex={0} onKeyDown={v.lbKey} style={{ position: "fixed", left: "0", top: "0", width: "100vw", height: "100vh", zIndex: "1000", background: "rgba(20, 18, 16, 0.96)", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
<div style={{ flex: "none", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "14px 18px" }}><p aria-live="polite" style={{ margin: "0", color: "#ffffff", fontSize: "0.8rem", letterSpacing: "0.16em", textTransform: "uppercase" }}>{v.lbCap}</p><div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}><button className="btn-anim" type="button" onClick={v.lbPrev} aria-label="Previous" style={{ minWidth: "48px", minHeight: "48px", padding: "0 16px", borderRadius: "999px", border: "1px solid #ffffff", background: "rgba(0,0,0,.55)", color: "#ffffff", font: "600 0.9rem var(--font-inter), system-ui, sans-serif", cursor: "pointer" }}>&larr;</button><button className="btn-anim" type="button" onClick={v.lbNext} aria-label="Next" style={{ minWidth: "48px", minHeight: "48px", padding: "0 16px", borderRadius: "999px", border: "1px solid #ffffff", background: "rgba(0,0,0,.55)", color: "#ffffff", font: "600 0.9rem var(--font-inter), system-ui, sans-serif", cursor: "pointer" }}>&rarr;</button><button className="btn-anim" type="button" onClick={v.zOut} aria-label="Zoom out" style={{ minWidth: "48px", minHeight: "48px", padding: "0 16px", borderRadius: "999px", border: "1px solid #ffffff", background: "rgba(0,0,0,.55)", color: "#ffffff", font: "600 0.9rem var(--font-inter), system-ui, sans-serif", cursor: "pointer" }}>&minus;</button><button className="btn-anim" type="button" onClick={v.zIn} aria-label="Zoom in" style={{ minWidth: "48px", minHeight: "48px", padding: "0 16px", borderRadius: "999px", border: "1px solid #ffffff", background: "rgba(0,0,0,.55)", color: "#ffffff", font: "600 0.9rem var(--font-inter), system-ui, sans-serif", cursor: "pointer" }}>+</button><button className="btn-anim" type="button" onClick={v.lbClose} style={{ minWidth: "48px", minHeight: "48px", padding: "0 16px", borderRadius: "999px", border: "1px solid #ffffff", background: "rgba(0,0,0,.55)", color: "#ffffff", font: "600 0.9rem var(--font-inter), system-ui, sans-serif", cursor: "pointer" }}>Close · Esc</button></div></div>
<div onTouchStart={v.pinchStart} onTouchMove={v.pinchMove} onTouchEnd={v.pinchEnd} onWheel={v.lbWheel} style={{ flex: "1 1 auto", minHeight: "0", overflow: "auto", touchAction: "pan-x pan-y", display: "flex", background: "#14120f" }}><img decoding="async" src={v.lbSrc} alt={v.lbAlt} onDoubleClick={v.zIn} style={{ display: "block", margin: "auto", width: v.lbW, height: v.lbH, maxWidth: v.lbMaxW, maxHeight: v.lbMaxH, objectFit: "contain", flex: "none" }} /></div>
<p style={{ flex: "none", margin: "0", padding: "8px 18px 12px", color: "#b9b3a6", fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Pinch, double-tap or use + to zoom · drag to move</p>
</div>
</>) : null}
</div>
  );
}
