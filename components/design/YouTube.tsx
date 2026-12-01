"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./you-tube.logic";
import "./you-tube.css";

/* eslint-disable @next/next/no-img-element */
export default function YouTubePage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-you-tube" style={{ background: "#ffffff", color: "#0f0f0f", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>08 · Event Experience · Brand Activation · 2026</p>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px 32px" }}><svg className="yt-play" aria-hidden="true" viewBox="0 0 68 48" style={{ width: "clamp(64px, 9vw, 120px)", height: "auto", flex: "none" }}><rect width="68" height="48" rx="12" fill="#ff0000" /><path d="M27 14l18 10-18 10z" fill="#ffffff" /></svg><h1 style={{ margin: "0", fontFamily: "var(--font-archivo), 'Arial Narrow', sans-serif", fontStretch: "75%", fontWeight: "800", letterSpacing: "-0.02em", textTransform: "uppercase", fontSize: "clamp(2.8rem, 9vw, 8rem)", lineHeight: "0.92" }}>YouTube Creator <span style={{ color: "#d60000" }}>Collective</span></h1></div>
<p style={{ margin: "0", maxWidth: "700px", fontSize: "1.25rem", lineHeight: "1.55" }}>A World Cup watch party for the YouTube Creator Collective. A hotel ballroom became a clubhouse for creators, where the play button is something you walk through, sit on and pot a ball into.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #dedede", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #dedede", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Human-centred</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #dedede", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Technical</span></div>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><img decoding="async" src="/media/0335f19364c6a79a5818a27b7bfa19a0.jpg" alt="A giant glowing red play button standing behind a pool table in a hotel ballroom" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /></section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #dedede", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>YouTube Creator Collective</dd></div>
<div style={{ borderTop: "1px solid #dedede", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>Agency</dt><dd style={{ margin: "6px 0 0" }}>Mangos24</dd></div>
<div style={{ borderTop: "1px solid #dedede", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>Production</dt><dd style={{ margin: "6px 0 0" }}>Elite by Gaber</dd></div>
<div style={{ borderTop: "1px solid #dedede", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>Venue</dt><dd style={{ margin: "6px 0 0" }}>Sofitel, Cairo</dd></div>
<div style={{ borderTop: "1px solid #dedede", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2026</dd></div>
<div style={{ borderTop: "1px solid #dedede", borderBottom: "1px solid #dedede", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Concept · Spatial design · 3D visualisation · Branded touchpoints</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>The event paired a live match screening with a creators&#39; meetup, signed in Arabic as &ldquo;Creators&#39; Meetup&rdquo;. The space had to work twice: as a place to watch together, and as a set that creators would want to film in.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>I treated the play button as architecture. It is the gate, the backdrop, the plinth and the seats, in YouTube red against a black and white kit of parts that sits lightly inside a patterned ballroom.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#f4f1ee", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>First marks</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-archivo), 'Arial Narrow', sans-serif", fontStretch: "75%", fontWeight: "800", letterSpacing: "-0.02em", textTransform: "uppercase", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>It started as a box of ideas</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Before any 3D, I drew the room as an open box and placed the moments in it: the gate, the merch wall, the giant play button, the screen.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/19b4631cfecd1c75c71eb01e09ed6459.jpg" alt="Red line axonometric sketch of the ballroom with handwritten notes" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", objectPosition: "center", background: "#ffffff", padding: "16px", boxSizing: "border-box" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5a5a5a" }}>Axonometric sketch</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/815b10401814fbfc4803e20731e837e1.jpg" alt="Hand-drawn plan of the room with the play button at the centre" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", objectPosition: "center", background: "#ffffff", padding: "16px", boxSizing: "border-box" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5a5a5a" }}>Plan sketch</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/dd71e0f5ff83f836268d5d40e37c990c.jpg" alt="Drawing of a black gate lined with graphic panels" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", objectPosition: "center", background: "#ffffff", padding: "16px", boxSizing: "border-box" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5a5a5a" }}>Gate study</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/7e40c53e9bdb5aa95833ba568d52e15e.jpg" alt="Drawing of a red grid wall hung with T-shirts beside a counter" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", objectPosition: "center", background: "#ffffff", padding: "16px", boxSizing: "border-box" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5a5a5a" }}>Merch wall study</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>The guest journey</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-archivo), 'Arial Narrow', sans-serif", fontStretch: "75%", fontWeight: "800", letterSpacing: "-0.02em", textTransform: "uppercase", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Seven stops, drawn then built</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Walk the route a creator took on the night. Each stop shows the render that was approved and the photo of what was built.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px 56px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 280px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "24px" }}>
<div role="group" aria-label="Choose a stop" style={{ display: "flex", flexDirection: "column" }}>
{(v.stops || []).map((sp: any, i_sp: number) => (<Fragment key={i_sp}>
<button className="btn-anim" type="button" onClick={sp.pick} aria-pressed={sp.pressed} style={{ display: "flex", alignItems: "center", gap: "18px", width: "100%", minHeight: "56px", padding: "10px 14px", border: "0", borderTop: "1px solid #dedede", background: sp.bg, color: sp.fg, font: "600 1.0625rem var(--font-inter), system-ui, sans-serif", textAlign: "left", cursor: "pointer" }}><span style={{ fontFamily: "var(--font-archivo), sans-serif", fontStretch: "75%", fontWeight: "800", minWidth: "28px" }}>{sp.num}</span><span>{sp.name}</span></button>
</Fragment>))}
</div>
<p aria-live="polite" style={{ margin: "0", fontSize: "1.125rem" }}>{v.stopNote}</p>
</div>
<div style={{ flex: "2 1 420px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={v.renderSrc} alt={v.renderAlt} style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#f4f1ee" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5a5a5a" }}>Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={v.builtSrc} alt={v.builtAlt} style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#f4f1ee" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#d60000" }}>Built</figcaption></figure>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#f4f1ee", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>Play</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-archivo), 'Arial Narrow', sans-serif", fontStretch: "75%", fontWeight: "800", letterSpacing: "-0.02em", textTransform: "uppercase", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Football, but make it a set</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The games were designed as content. A pool table of footballs under the play button and a penalty wall of screens gave every creator a shot worth posting.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/8deebd82a2e656e9468cdda32bdc4aa1.jpg" alt="A pool table covered in turf with red and black football-pattern balls" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5a5a5a" }}>Football pool</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/e1bd6bd90e96c8db453be2737159b90e.jpg" alt="A turf lane leading to screens showing a stadium and a play button target" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5a5a5a" }}>Penalty wall</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/156b2cf6d27527d8bf3cd71d04f04959.jpg" alt="The ballroom in use with the round plinth, the play button and guests" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5a5a5a" }}>The room in use</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>Film</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-archivo), 'Arial Narrow', sans-serif", fontStretch: "75%", fontWeight: "800", letterSpacing: "-0.02em", textTransform: "uppercase", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Full time</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The room when the match was on.</p>
</div>
<div style={{ maxWidth: "360px" }}><video src="/media/f2089109b3a0a6e78ce55cb20d4d1e3a.mp4" autoPlay={true} muted={true} loop={true} playsInline={true} poster="/media/posters/f2089109b3a0a6e78ce55cb20d4d1e3a.jpg" aria-label="Reel from the night: creators reacting to the match in the ballroom" controls={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video></div>
</section>

<Link href="/work/ritz-carlton-wedding" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #dedede" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5a5a5a" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Ritz-Carlton Wedding</p>
</Link>

</div>
  );
}
