"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./dhl.logic";
import "./dhl.css";

/* eslint-disable @next/next/no-img-element */
export default function DhlPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-dhl" style={{ background: "#f7f4ec", color: "#1b1a17", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>07 · Corporate event · Experience design · 2026</p>
<img decoding="async" data-logo="1" src="/media/54345f7ee3a34989e23848b29f9c5433.png" alt="DHL" style={{ alignSelf: "flex-start", height: "48px", width: "auto", maxWidth: "100%" }} />
<h1 style={{ margin: "0", fontFamily: "var(--font-archivo), 'Arial Narrow', sans-serif", fontWeight: "800", fontStyle: "italic", letterSpacing: "-0.02em", fontSize: "clamp(2.6rem, 8vw, 7.4rem)", lineHeight: "0.98" }}>DHL CEO Facility <span style={{ background: "linear-gradient(transparent 58%, #ffcc00 58%, #ffcc00 92%, transparent 92%)" }}>Visit</span></h1>
<p style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontStyle: "italic", fontWeight: "300", fontSize: "clamp(1.4rem, 2.6vw, 2.2rem)", lineHeight: "1.2" }}>A strategy you can walk through</p>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>A CEO visit to a working DHL facility in Egypt. A warehouse became a route: arrive, read the strategy on the walls, then step inside a drum and sit in the round to hear it.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #dcd6c8", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #dcd6c8", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Technical</span></div>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><div style={{ borderBottom: "10px solid #ffcc00" }}><video src="/media/f8b6a034617fab2c604d5497f8c04e04.mp4" poster="/media/posters/f8b6a034617fab2c604d5497f8c04e04.jpg" aria-label="Film of the visit: the branded entrance, the walk through the facility and the gathering in the round" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", background: "#000" }}></video></div></section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #dcd6c8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>DHL Egypt</dd></div>
<div style={{ borderTop: "1px solid #dcd6c8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>Occasion</dt><dd style={{ margin: "6px 0 0" }}>CEO facility visit and celebration</dd></div>
<div style={{ borderTop: "1px solid #dcd6c8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>Agency</dt><dd style={{ margin: "6px 0 0" }}>Mangos24</dd></div>
<div style={{ borderTop: "1px solid #dcd6c8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>Venue</dt><dd style={{ margin: "6px 0 0" }}>DHL airport facility, Egypt</dd></div>
<div style={{ borderTop: "1px solid #dcd6c8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2026</dd></div>
<div style={{ borderTop: "1px solid #dcd6c8", borderBottom: "1px solid #dcd6c8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Concept · Spatial design · 3D visualisation</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>A facility is not a venue. It has columns where it has columns, a low ceiling and forklifts next door. I did not try to hide any of that.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>Instead the visit is designed as circulation. It is always about the experience rather than the destination, so the walk in does the talking: the strategy is taken off the slide and stood up as walls you pass one letter at a time. By the time people sit down, they have already read it with their feet.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#efeadf", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>The visit</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-archivo), 'Arial Narrow', sans-serif", fontWeight: "800", fontStyle: "italic", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>The route</h2>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "28px 48px", alignItems: "stretch" }}>
<figure style={{ flex: "3 1 520px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={v.imgSrc} alt={v.imgAlt} style={{ width: "100%", aspectRatio: "16 / 9", objectFit: v.imgFit, background: "#1b1a17" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#66625a" }}>{v.imgCap}</figcaption></figure>
<div style={{ flex: "2 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>{v.count}</p>
<p style={{ margin: "0", fontFamily: "var(--font-archivo), 'Arial Narrow', sans-serif", fontWeight: "800", fontStyle: "italic", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4vw, 3.4rem)", lineHeight: "1", color: "#d40511" }}>{v.kicker}</p>
<p aria-live="polite" style={{ margin: "0", fontSize: "1.125rem" }}>{v.note}</p>
<div style={{ display: "flex", gap: "10px" }}><button className="btn-anim" type="button" onClick={v.prev} aria-label="Previous" style={{ minHeight: "48px", padding: "0 20px", border: "1px solid #1b1a17", background: "transparent", color: "#1b1a17", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>&larr; Back</button><button className="btn-anim" type="button" onClick={v.next} style={{ minHeight: "48px", padding: "0 20px", border: "1px solid #1b1a17", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", background: "#1b1a17", color: "#ffcc00" }}>Next &rarr;</button></div>
<div role="group" aria-label="Jump to a stop" style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "auto" }}>
{(v.tabs || []).map((tb: any, i_tb: number) => (<Fragment key={i_tb}>
<button className="btn-anim" type="button" onClick={tb.pick} aria-pressed={tb.pressed} style={{ minHeight: "44px", padding: "0 14px", border: "1px solid #dcd6c8", background: tb.bg, color: tb.fg, font: "600 0.72rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>{tb.label}</button>
</Fragment>))}
</div>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>The room</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-archivo), 'Arial Narrow', sans-serif", fontWeight: "800", fontStyle: "italic", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>In the round</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>A drum inside the warehouse. The speaker stands at the centre on a low disc and the team sits around on three steps, close enough to be spoken to and not presented at.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/3592cc7edd80b5921db8fb1f6df09703.jpg" alt="Render of a speaker on the round yellow disc with the screen reading Excellence. Simply delivered. and people seated on stepped benches" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#66625a" }}>The centre disc</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/b0e8c2ad255b894e0dbc5d326d974459.jpg" alt="Render from behind the speaker looking at colleagues seated on stepped sand-coloured benches with red cushions" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#66625a" }}>Three steps of seating</figcaption></figure>
</div>
</section>

<Link href="/work/barcelona-experiential-art-museum" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #dcd6c8" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#66625a" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Barcelona Experiential Art Museum</p>
</Link>

</div>
  );
}
