"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./madaar.logic";
import "./madaar.css";

/* eslint-disable @next/next/no-img-element */
export default function MadaarPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-madaar" style={{ background: "#0f0d0b", color: "#f1e6d2", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>10 · Corporate Event · Spatial Design · 2025</p>
<img decoding="async" data-logo="1" src="/media/74860a09d0a9a71d0bae71ca86033d2f.png" alt="Madaar Developments" style={{ alignSelf: "flex-start", height: "110px", width: "auto", maxWidth: "100%", filter: "brightness(0) invert(1)" }} />
<h1 style={{ margin: "0", fontFamily: "var(--font-syne), 'Arial Narrow', sans-serif", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "clamp(2.8rem, 9vw, 8rem)", lineHeight: "0.98" }}>Madaar Signing <span style={{ color: "#e0a93f" }}>Ceremony</span></h1>
<p data-kick="1" style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontStyle: "italic", fontWeight: "300", fontSize: "clamp(1.4rem, 2.6vw, 2.2rem)", lineHeight: "1.2" }}>One sheet, folded</p>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>A signing ceremony and gala dinner for Madaar Developments and Minor Hotels. Every object in the room, from the gate to the bar, is the same folded plane, creased differently and lit along its edges.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #3a332a", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Artistic</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #3a332a", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Technical</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #3a332a", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span></div>
</section>

<div aria-hidden="true" style={{ padding: "0 clamp(20px, 4vw, 56px) 28px" }}><svg viewBox="0 0 600 70" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "clamp(40px, 7vw, 90px)" }}><polyline className="seam" points="0,56 110,18 205,54 330,8 425,48 520,22 600,34" fill="none" stroke="#e0a93f" strokeWidth="2" strokeLinejoin="miter" vectorEffect="non-scaling-stroke" /></svg></div>
<section style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><video src="/media/4f3dd5543de837457007a7ee29d1ad3a.mp4" poster="/media/posters/4f3dd5543de837457007a7ee29d1ad3a.jpg" aria-label="Event film: arrivals, the folded photo moments, the signing speech and the dinner" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", background: "#000" }}></video><p style={{ margin: "10px 0 0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b3a78f" }}>Event film by Revolve 360</p></section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>Madaar Developments</dd></div>
<div style={{ borderTop: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>Occasion</dt><dd style={{ margin: "6px 0 0" }}>Signing ceremony with Minor Hotels, and gala dinner</dd></div>
<div style={{ borderTop: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>Agency</dt><dd style={{ margin: "6px 0 0" }}>Revolve 360</dd></div>
<div style={{ borderTop: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>Venue</dt><dd style={{ margin: "6px 0 0" }}>Grand Egyptian Museum, Giza</dd></div>
<div style={{ borderTop: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2025</dd></div>
<div style={{ borderTop: "1px solid #3a332a", borderBottom: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Concept · Spatial design · 3D visualisation</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>A signing is a single moment, but the evening around it has to carry it: arrival, the announcement, dinner.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>I gave the whole evening one material idea. Take a flat sheet, crease it, cut it, repeat it. The gate, the photo moments, the stage and the bar all come from that one move, so the room reads as a single piece of architecture and not a set of rented parts.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#191511", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>The rule</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-syne), 'Arial Narrow', sans-serif", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Crease, cut, duplicate</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The first page of the sketchbook is a set of instructions, not a drawing of an object.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "center" }}>
<img decoding="async" src="/media/f873813c506c27e993bdb909feee18ad.jpg" alt="Sketch of a flat sheet with notes reading creases and cuts, then a folded form marked duplicate, with arrows to signage, photo op and bar" style={{ flex: "1 1 320px", minWidth: "0", maxWidth: "560px", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} />
<ol style={{ flex: "1 1 300px", minWidth: "0", margin: "0", padding: "0", listStyle: "none" }}>
<li style={{ borderTop: "1px solid #3a332a", padding: "16px 0", display: "flex", gap: "18px" }}><span style={{ fontFamily: "var(--font-syne), 'Arial Narrow', sans-serif", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "1.4rem", color: "#e0a93f", minWidth: "32px" }}>1</span><span><strong>Crease.</strong> A flat sheet takes a fold and stands up on its own.</span></li>
<li style={{ borderTop: "1px solid #3a332a", padding: "16px 0", display: "flex", gap: "18px" }}><span style={{ fontFamily: "var(--font-syne), 'Arial Narrow', sans-serif", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "1.4rem", color: "#e0a93f", minWidth: "32px" }}>2</span><span><strong>Cut.</strong> A slot or an opening turns the fold into something to walk through or stand behind.</span></li>
<li style={{ borderTop: "1px solid #3a332a", padding: "16px 0", display: "flex", gap: "18px" }}><span style={{ fontFamily: "var(--font-syne), 'Arial Narrow', sans-serif", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "1.4rem", color: "#e0a93f", minWidth: "32px" }}>3</span><span><strong>Duplicate.</strong> The same piece, scaled and turned, becomes signage, a photo moment or a bar.</span></li>
</ol>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>One sheet, four objects</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-syne), 'Arial Narrow', sans-serif", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Follow the fold</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Pick an object to see it as a sketch, a render and, where I have the photo, as built.</p>
</div>
<div role="group" aria-label="Choose an object" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
{(v.tabs || []).map((tb: any, i_tb: number) => (<Fragment key={i_tb}>
<button className="btn-anim" type="button" onClick={tb.pick} aria-pressed={tb.pressed} style={{ minHeight: "48px", padding: "0 22px", border: "1px solid #e0a93f", background: tb.bg, color: tb.fg, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", clipPath: "polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)" }}>{tb.label}</button>
</Fragment>))}
</div>
<p aria-live="polite" style={{ margin: "0", maxWidth: "720px", fontSize: "1.25rem" }}>{v.note}</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
{(v.stages || []).map((sg: any, i_sg: number) => (<Fragment key={i_sg}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={sg.src} alt={sg.alt} style={{ width: "100%", aspectRatio: "4 / 3", objectFit: sg.fit, background: sg.bg }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b3a78f" }}>{sg.cap}</figcaption></figure>
</Fragment>))}
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#191511", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>Light</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-syne), 'Arial Narrow', sans-serif", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Lit from the creases</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The folds are where the light lives. A thin warm line runs along every edge, so at night the structures draw themselves and the faces between them stay calm.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/1c8154f69d9cab00e0be386f7e25de58.jpg" alt="Render of a faceted feature wall flanked by glowing angular shards on a reflective floor" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b3a78f" }}>Feature wall, with light shards</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/088332b9fc2ed4044a2da574ea67fdb8.jpg" alt="The gate at night on site: a zigzag line of warm light reflected on the polished floor" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b3a78f" }}>The gate, on the night</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>Two destinations</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-syne), 'Arial Narrow', sans-serif", fontWeight: "700", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Azha and Kinz, inside the fold</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Madaar&#39;s two projects each got their own folded niche: a screen of moving water for Azha, and the Kinz wordmark standing free in front of planting.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/76d201fa10af31b7a83184b61094ef18.jpg" alt="A tall folded niche with the Azha logo above a screen of rippling water, surrounded by planting" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b3a78f" }}>Azha</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/d0eebbcaa5b8ca52a8218c053f1623e3.jpg" alt="The Kinz wordmark in Arabic calligraphy as a freestanding sculpture in front of palms and a folded wall" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b3a78f" }}>Kinz</figcaption></figure>
</div>
</section>

<Link href="/work/japanese-garden" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #3a332a" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b3a78f" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Japanese Garden</p>
</Link>

</div>
  );
}
