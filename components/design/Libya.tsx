"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./libya.logic";
import "./libya.css";

/* eslint-disable @next/next/no-img-element */
export default function LibyaPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-libya" style={{ background: "#050505", color: "#f2f2f2", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>06 · Museum · Experience masterplan · Concept · 2026</p>
<h1 style={{ margin: "0", fontFamily: "var(--font-unbounded), 'Arial Black', sans-serif", fontWeight: "600", letterSpacing: "-0.03em", textTransform: "uppercase", fontSize: "clamp(2.2rem, 7.6vw, 7rem)", lineHeight: "0.98" }}>Libya <span style={{ color: "#050505", WebkitTextStroke: "1.5px #f2f2f2" }}>takes off</span></h1>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>The Libya Aviation Experience Museum, a landmark gateway tied to the reopening of Tripoli International Airport. The museum behaves like a runway: every step forward gets lighter and louder, until you leave the ground.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #2c2c2c", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #2c2c2c", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Artistic</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #2c2c2c", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Technical</span></div>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><img decoding="async" src="/media/9fd35e5d9197bc71836e72b242990acb.jpg" alt="White line concept sketch on black: a long building that rises from the ground on the left and lifts into a cantilever on the right, with handwritten zone notes above it" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", objectPosition: "center" }} /></section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #2c2c2c", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>Confidential</dd></div>
<div style={{ borderTop: "1px solid #2c2c2c", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>In collaboration with</dt><dd style={{ margin: "6px 0 0" }}>Mangos24</dd></div>
<div style={{ borderTop: "1px solid #2c2c2c", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>Site</dt><dd style={{ margin: "6px 0 0" }}>Tripoli International Airport, Libya</dd></div>
<div style={{ borderTop: "1px solid #2c2c2c", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>Stage</dt><dd style={{ margin: "6px 0 0" }}>Concept and experience masterplan</dd></div>
<div style={{ borderTop: "1px solid #2c2c2c", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2026</dd></div>
<div style={{ borderTop: "1px solid #2c2c2c", borderBottom: "1px solid #2c2c2c", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Concept · Narrative · Spatial framework · Sketches</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>Not a traditional museum. A journey with a direction.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>Three worlds, History, Sonic Boom and Future, laid out as one continuous path from the ground to the sky. Visitors travel through eras, not rooms. Space tightens, light builds and sound gathers until one moment in the middle breaks the barrier, and everything after it looks forward.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#0e0e0e", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>The flight path</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-unbounded), 'Arial Black', sans-serif", fontWeight: "600", letterSpacing: "-0.03em", textTransform: "uppercase", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Five phases, ground to sky</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Step through the journey with the arrows. The bar shows how much light the architecture lets in at each phase.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "28px 48px", alignItems: "stretch" }}>
<figure style={{ flex: "3 1 520px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={v.imgSrc} alt={v.imgAlt} style={{ width: "100%", aspectRatio: "16 / 9", objectFit: v.imgFit, background: "#000000" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a3a3a3" }}>{v.imgCap}</figcaption></figure>
<div style={{ flex: "2 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>{v.count}</p>
<p style={{ margin: "0", fontFamily: "var(--font-unbounded), 'Arial Black', sans-serif", fontWeight: "600", letterSpacing: "-0.03em", textTransform: "uppercase", fontSize: "clamp(1.8rem, 3.6vw, 3rem)", lineHeight: "1" }}>{v.kicker}</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>{v.world}</p>
<div role="img" aria-label={v.lightLabel} style={{ height: "10px", background: "#1c1c1c" }}><div style={{ height: "100%", width: v.light, background: "linear-gradient(90deg, #555555, #ffffff)", transition: "width .6s ease" }}></div></div>
<p aria-live="polite" style={{ margin: "0", fontSize: "1.125rem" }}>{v.note}</p>
<div style={{ display: "flex", gap: "10px" }}><button className="btn-anim" type="button" onClick={v.prev} aria-label="Previous" style={{ minHeight: "48px", padding: "0 20px", border: "1px solid #f2f2f2", background: "transparent", color: "#f2f2f2", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>&larr; Back</button><button className="btn-anim" type="button" onClick={v.next} style={{ minHeight: "48px", padding: "0 20px", border: "1px solid #f2f2f2", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", background: "#f2f2f2", color: "#050505" }}>Next &rarr;</button></div>
<div role="group" aria-label="Jump to a phase" style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "auto" }}>
{(v.tabs || []).map((tb: any, i_tb: number) => (<Fragment key={i_tb}>
<button className="btn-anim" type="button" onClick={tb.pick} aria-pressed={tb.pressed} style={{ minHeight: "44px", padding: "0 14px", border: "1px solid #2c2c2c", background: tb.bg, color: tb.fg, font: "600 0.72rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>{tb.label}</button>
</Fragment>))}
</div>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", gap: "40px 72px", alignItems: "center" }}>
<svg aria-hidden="true" viewBox="0 0 200 200" style={{ flex: "1 1 260px", minWidth: "0", maxWidth: "420px" }}><circle className="boom" cx="100" cy="100" r="96" fill="none" stroke="#f2f2f2" strokeWidth="1" /><circle className="boom boom2" cx="100" cy="100" r="96" fill="none" stroke="#f2f2f2" strokeWidth="1" /><circle className="boom boom3" cx="100" cy="100" r="96" fill="none" stroke="#f2f2f2" strokeWidth="1" /><circle cx="100" cy="100" r="3" fill="#f2f2f2" /></svg>
<div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>World 02 · The transformation core</p><h2 style={{ margin: "0", fontFamily: "var(--font-unbounded), 'Arial Black', sans-serif", fontWeight: "600", letterSpacing: "-0.03em", textTransform: "uppercase", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>You don&#39;t watch it. You feel it.</h2><p style={{ margin: "0", fontSize: "1.125rem" }}>The Sonic Boom is the tallest volume and the strongest memory. Sound builds under the floor, light ripples react to it, and beams cut the air like shockwaves. One shared crossing moment, designed as an event and not an exhibit. Visitors don&#39;t watch the sonic boom. They cross it.</p></div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#0e0e0e", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>Drawn first</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-unbounded), 'Arial Black', sans-serif", fontWeight: "600", letterSpacing: "-0.03em", textTransform: "uppercase", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>The museum, in white line</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Every space started as a chalk-white sketch on black, so the light could be drawn and not only the walls.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/736502c8ea7aa8ee3b95dd94ff00d4c5.jpg" alt="Deck page titled Approach with a white line sketch of a winding path through low planting toward the museum" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a3a3a3" }}>Approach. The building is glimpsed, never fully shown.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/86c5050093843775a9f7e8bb2d1201e3.jpg" alt="Deck page titled Entry experience, anticipation, with a sketch of low angular forms rising from the landscape" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a3a3a3" }}>Entry. Anticipation.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/6f778fa427c7d14d6446a9cca48f7dac.jpg" alt="Deck page titled Routes of trade with an interior sketch of a round map table and projected walls" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a3a3a3" }}>Routes of trade. Libya was always a connector.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/5c4cfca34c5344ec91c5c3bb9c378ce0.jpg" alt="Deck page titled Wind tunnel with a sketch of a large turbine and a suspended aircraft" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a3a3a3" }}>Wind tunnel. Feel what a wing feels.</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>The score</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-unbounded), 'Arial Black', sans-serif", fontWeight: "600", letterSpacing: "-0.03em", textTransform: "uppercase", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Space, light and feeling, on one sheet</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The whole museum fits on a single chart: how wide the space is, how bright, and what you should be feeling at each point of the path.</p>
</div>
<img decoding="async" src="/media/332578e348da7fcc378efa8efbccfe47.jpg" alt="Chart with columns for History, Sonic Boom and Future and rows for space, spatial index, light, feeling and zones, running from pre-flight and anticipation to take off and ascent" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "contain", background: "#000000" }} />
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}><blockquote style={{ margin: "0", maxWidth: "980px" }}><p style={{ margin: "0", fontFamily: "var(--font-unbounded), 'Arial Black', sans-serif", fontWeight: "600", letterSpacing: "-0.03em", textTransform: "uppercase", fontSize: "clamp(1.7rem, 3.8vw, 3.1rem)", lineHeight: "1.15" }}>&ldquo;This is not just a museum. It is Libya&#39;s re-entry into the sky.&rdquo;</p><footer style={{ marginTop: "20px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>Closing line of the proposal</footer></blockquote></section>

<Link href="/work/environmentally-active-facade" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #2c2c2c" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a3a3a3" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Environmentally Active Façade</p>
</Link>

</div>
  );
}
