"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./hassan-allam.logic";
import "./hassan-allam.css";

/* eslint-disable @next/next/no-img-element */
export default function HassanAllamPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-hassan-allam" style={{ background: "#efebe4", color: "#23211d", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>11 · Exhibition booth · Promotion · 2025</p>
<img decoding="async" data-logo="1" src="/media/976c0232a7cb6ed1166eb807d1f5998d.png" alt="Hassan Allam" style={{ alignSelf: "flex-start", height: "110px", width: "auto", maxWidth: "100%" }} />
<h1 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", letterSpacing: "0", fontSize: "clamp(2.8rem, 9vw, 8.5rem)", lineHeight: "0.98" }}>Hassan Allam Booth, <em style={{ color: "#8c6a3f" }}>Big 5</em></h1>
<p style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontStyle: "italic", fontWeight: "300", fontSize: "clamp(1.4rem, 2.6vw, 2.2rem)", lineHeight: "1.2" }}>Built as drawn</p>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>An exhibition stand for Hassan Allam Holding. The measure of this one is simple: put the render next to the photograph and look for the difference.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cfc8bb", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Technical</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cfc8bb", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span></div>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><img decoding="async" src="/media/2f36c4034dc69875dab0f81d6c54074f.jpg" alt="The built stand seen down a red carpet: a tall portal with the lit Hassan Allam emblem on the left, a large screen wall on the right, under the exhibition hall roof" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /></section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #cfc8bb", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>Hassan Allam Holding</dd></div>
<div style={{ borderTop: "1px solid #cfc8bb", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>Exhibition</dt><dd style={{ margin: "6px 0 0" }}>The Big 5 Construct Egypt, Cairo</dd></div>
<div style={{ borderTop: "1px solid #cfc8bb", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>Agency</dt><dd style={{ margin: "6px 0 0" }}>Revolve 360</dd></div>
<div style={{ borderTop: "1px solid #cfc8bb", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2025</dd></div>
<div style={{ borderTop: "1px solid #cfc8bb", borderBottom: "1px solid #cfc8bb", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Concept · Booth design · 3D visualisation · Site supervision</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>A builder&#39;s stand has one job before any other: it has to look built. Not dressed, not printed. Built.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>So the stand is treated as a small piece of architecture. A portal you walk under, a glass room with a garden inside it, a timber screen that filters the hall, and a plinth that floats on a line of light. Stone tones, warm wood, real planting, and the emblem used once, large, and lit.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e4dfd5", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>Sketch</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", letterSpacing: "0", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>First sketch and plan</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>One isometric, drawn by hand before any model existed. Registration desk, coffee corner, meeting room, cactus planter, screen, lounge. Each one is in the finished stand, in the same place.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/81894da1ace9533ee88385b3155994bb.jpg" alt="Hand-drawn isometric of the stand with handwritten labels: coffee corner, registration desk, meeting room, cactus planter, screen, lounge" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b665d" }}>The isometric sketch</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/60b53ca6839adc806863baf552fa07aa.jpg" alt="Dimensioned floor plan showing the reception, meeting room, cafe tables, timber screen lines and lounge seating" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b665d" }}>The plan it became</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>Compare</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", letterSpacing: "0", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Render and built</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Four viewpoints. Switch between what was promised and what was delivered.</p>
</div>
<div role="group" aria-label="Show renders or photographs" style={{ display: "inline-flex", border: "1px solid #23211d", borderRadius: "999px", padding: "4px", alignSelf: "flex-start" }}>
{(v.modes || []).map((md: any, i_md: number) => (<Fragment key={i_md}>
<button className="btn-anim" type="button" onClick={md.pick} aria-pressed={md.pressed} style={{ minHeight: "44px", padding: "0 26px", border: "0", borderRadius: "999px", background: md.bg, color: md.fg, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>{md.label}</button>
</Fragment>))}
</div>
<p aria-live="polite" style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>{v.modeNote}</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
{(v.views || []).map((vw: any, i_vw: number) => (<Fragment key={i_vw}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={vw.src} alt={vw.alt} style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", background: "#1c1b19" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b665d" }}>{vw.cap}</figcaption></figure>
</Fragment>))}
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e4dfd5", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>Details</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", letterSpacing: "0", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Plinth and glass room</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/904d52a19c4c5ee35e3ee2986e9c05d3.jpg" alt="Corner of the raised lounge platform with a continuous warm light line under its timber edge, armchairs above" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b665d" }}>The floating plinth. A line of light lifts the lounge off the hall carpet.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/ca6d16471aaeda56d4d4aee7f863e7ef.jpg" alt="The glass meeting room at the corner of the stand with cactus planting at its foot and the emblem lit on the stone wall beside it" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b665d" }}>The glass room. A meeting space that is also the shopfront.</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}><blockquote style={{ margin: "0", maxWidth: "980px" }}><p style={{ margin: "0", fontFamily: "var(--font-cormorant-garamond), Georgia, serif", fontWeight: "500", letterSpacing: "0", fontSize: "clamp(1.7rem, 3.8vw, 3.1rem)", lineHeight: "1.15" }}>&ldquo;Structure that enchants, and inspires you to ask how.&rdquo;</p><footer style={{ marginTop: "20px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>From my design notes · BEAM thesis, 2024</footer></blockquote></section>

<Link href="/work/arkas-booth" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #cfc8bb" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b665d" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Arkas Booth</p>
</Link>

</div>
  );
}
