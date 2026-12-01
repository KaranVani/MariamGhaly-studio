"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./barcelona.logic";
import "./barcelona.css";

/* eslint-disable @next/next/no-img-element */
export default function BarcelonaPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-barcelona" style={{ background: "#f1eee8", color: "#2a2622", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>05 · Museum · Adaptive reuse · Graduation project · 2024</p>
<h1 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2.2rem, 6.6vw, 6.2rem)", lineHeight: "0.98" }}>Barcelona Experiential Art <em style={{ color: "#b4573a" }}>Museum</em></h1>
<p style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontStyle: "italic", fontWeight: "300", fontSize: "clamp(1.4rem, 2.6vw, 2.2rem)", lineHeight: "1.2" }}>Three chimneys, kept</p>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>BEAM, the Barcelona Experiential Art Museum. A decommissioned power plant on the coast at Sant Adri&agrave; de Bes&ograve;s, turned into a museum of art, technology and innovation, without taking down the thing the neighbourhood recognises itself by.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #d3cbbf", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Artistic</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #d3cbbf", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Technical</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #d3cbbf", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Human-centred</span></div>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px)", display: "flex", justifyContent: "center", background: "linear-gradient(#f1eee8 0, #f7f6f1 18%, #f7f6f1 82%, #f1eee8 100%)" }}><img decoding="async" src="/media/b5ebb9b983ccce892f38b8244e01b266.jpg" alt="Watercolour-style view of the museum at the foot of the three tall chimneys, with birds in a pale sky and planting in the foreground" style={{ width: "auto", maxWidth: "100%", maxHeight: "1100px", height: "auto" }} /></section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #d3cbbf", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>Project</dt><dd style={{ margin: "6px 0 0" }}>Graduation thesis, architecture</dd></div>
<div style={{ borderTop: "1px solid #d3cbbf", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>Universities</dt><dd style={{ margin: "14px 0 4px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px" }}><img decoding="async" src="/media/logos/nile-university.png" alt="Nile University" style={{ height: "64px", width: "auto" }} /><img decoding="async" src="/media/logos/etsab.png" alt="ETSAB, Escola Tècnica Superior d&#39;Arquitectura de Barcelona" style={{ height: "30px", width: "auto", maxWidth: "100%" }} /></dd></div>
<div style={{ borderTop: "1px solid #d3cbbf", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>Site</dt><dd style={{ margin: "6px 0 0" }}>Tres Xemeneies power plant, Sant Adri&agrave; de Bes&ograve;s, Barcelona</dd></div>
<div style={{ borderTop: "1px solid #d3cbbf", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>Programme</dt><dd style={{ margin: "6px 0 0" }}>Experiential art museum, workshops, public space</dd></div>
<div style={{ borderTop: "1px solid #d3cbbf", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2024</dd></div>
<div style={{ borderTop: "1px solid #d3cbbf", borderBottom: "1px solid #d3cbbf", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Research · Concept · Architecture · Visualisation</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>We, as people, have the power to transform things.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>The Three Chimneys are a local icon. The easy version of this project clears the site and starts again. Mine starts from the opposite position: the chimneys stay, the old structure stays, and the new building arrives as if it is taking a spot that has been saved for it.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>Keeping them is also the first sustainability decision. Reusing the chimneys and the existing frame avoids the carbon of demolishing them, and the chimneys become the anchor for a light umbrella that shades the plaza and generates power.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", gap: "32px 64px", alignItems: "center" }}>
<div style={{ flex: "1 1 420px", maxWidth: "640px", minWidth: "0", position: "relative", lineHeight: "0" }}><img decoding="async" src="/media/bf1b24960fde5c167141f8453a8776e8.jpg" alt="The museum and its three chimneys seen from the sea, the whole building reflected in still water under a misty sky" style={{ width: "100%", height: "auto" }} /><svg aria-hidden="true" viewBox="0 0 100 107" preserveAspectRatio="none" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", pointerEvents: "none" }}><polygon className="ray" points="46,13 50,13 40,107 18,107" fill="#fff6dc" /><polygon className="ray ray2" points="66,13 70,13 76,107 56,107" fill="#fff6dc" /><polygon className="ray ray3" points="85,13 89,13 100,90 100,107 86,107" fill="#fff6dc" /></svg></div>
<blockquote style={{ flex: "1 1 340px", minWidth: "0", margin: "0" }}><p style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(1.6rem, 3vw, 2.6rem)", lineHeight: "1.18" }}>&ldquo;I think any utopian approach or world needs a little bit of chaos. Change is creativity; it is going beyond something you&#39;ve always known.&rdquo;</p><footer style={{ marginTop: "18px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6d665d" }}>From the thesis · View from the Mediterranean</footer></blockquote>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e6e1d8", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>Form finding</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Three ideas, one chosen</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Each concept was made by hand before it was drawn. These are the actual models. Pick one to read it.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "stretch" }}>
<div style={{ flex: "3 1 420px", minWidth: "0", background: v.cStage, display: "flex", alignItems: "center", justifyContent: "center", padding: "clamp(20px, 4vw, 48px)", aspectRatio: "4 / 3", boxSizing: "border-box" }}><img decoding="async" src={v.cImg} alt={v.cAlt} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} /></div>
<div aria-live="polite" style={{ flex: "2 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<div role="group" aria-label="Choose a concept" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
{(v.tabs || []).map((tb: any, i_tb: number) => (<Fragment key={i_tb}>
<button className="btn-anim" type="button" onClick={tb.pick} aria-pressed={tb.pressed} style={{ minHeight: "48px", padding: "0 20px", borderRadius: "999px", border: "1px solid #2a2622", background: tb.bg, color: tb.fg, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>{tb.label}</button>
</Fragment>))}
</div>
<p style={{ margin: "8px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontStyle: "italic", fontSize: "clamp(1.7rem, 3.2vw, 2.6rem)", lineHeight: "1.1" }}>{v.cTitle}</p><p style={{ margin: "0", fontSize: "1.125rem" }}>{v.note}</p><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6d665d" }}>{v.cMade}</p><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: v.cColor }}>{v.cStatus}</p>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>Light</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Chasing and following light</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Light and colour are intangible, and they are the most persuasive material in the building. The roof is a field of recurring modules, staggered like Barcelona&#39;s paving tiles and folded, that open and close with the sun.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/e851f1431fc7c615771ccc2547a2cef5.jpg" alt="Interior render of the entrance hall under a folded timber-coloured ceiling, sunlight striping the angled concrete walls, visitors crossing the floor" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6d665d" }}>Entrance hall, under the kinetic skylight</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/58527ad4133c8b1a64413f4a521fa304.jpg" alt="Interior render of the main staircase climbing through a tall hall with light falling from above and a large mural on the far wall" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6d665d" }}>The main staircase</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e6e1d8", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>The roof, in paper</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Folded before it was modelled</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The kinetic skylight began as origami. A staggered tile pattern, folded until it held itself up, then rebuilt digitally as the module that opens and closes over the galleries.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "14px", alignItems: "center" }}><div style={{ height: "clamp(220px, 30vw, 420px)", display: "flex", alignItems: "center", justifyContent: "center" }}><img decoding="async" src="/media/08c08761514342e74982ae8c12ad19a9.png" alt="Two hand-folded paper tessellations, one in kraft brown and one in white, each a field of interlocking pinwheel folds" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", filter: "drop-shadow(0 18px 22px rgba(42,38,34,.28))" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6d665d" }}>Paper models, folded by hand</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "14px", alignItems: "center" }}><div style={{ height: "clamp(220px, 30vw, 420px)", display: "flex", alignItems: "center", justifyContent: "center" }}><img decoding="async" src="/media/fd2e28cfb4552dcbe73098902621ac21.png" alt="Digital model of the same tessellation: white star-shaped folds around square openings" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", filter: "drop-shadow(0 18px 22px rgba(42,38,34,.28))" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6d665d" }}>The same fold, as a digital model</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>The site, in card</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Built small first</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The massing was tested as a card model and lit from inside, to see how the building would glow against the chimneys at night.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "14px", alignItems: "center" }}><div style={{ height: "clamp(220px, 30vw, 460px)", display: "flex", alignItems: "center", justifyContent: "center" }}><img decoding="async" src="/media/c6b36ff2cafc25d4cfbb11d6f712e702.png" alt="White card model of the museum on its base: stepped volumes wrapped in a fine perforated screen" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", filter: "drop-shadow(0 18px 22px rgba(42,38,34,.28))" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6d665d" }}>Card model</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/7d178333470c7ab14d204c7be39a3185.jpg" alt="The card model from above, lit from inside so the courtyards glow warm yellow" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6d665d" }}>Lit from inside, from above</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e6e1d8", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>Drawings</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2.6rem, 6.4vw, 5.4rem)", lineHeight: "1" }}>Read the building</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Tap any drawing to open it large, then zoom in.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "28px 20px", alignItems: "end" }}>
{(v.draws || []).map((dw: any, i_dw: number) => (<Fragment key={i_dw}>
<button type="button" className="zb" onClick={dw.open} aria-label={dw.label}><img decoding="async" src={dw.src} alt={dw.alt} style={{ width: "100%", height: "auto", maxHeight: "520px", objectFit: "contain", background: "#ffffff" }} /><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#6d665d" }}>{dw.cap}</span></button>
</Fragment>))}
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}><blockquote style={{ margin: "0", maxWidth: "980px" }}><p style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(1.7rem, 3.8vw, 3.1rem)", lineHeight: "1.15" }}>&ldquo;People inspire people. So in a building where the main outcome is being inspired, a diverse group of people is key.&rdquo;</p><footer style={{ marginTop: "20px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>From the thesis</footer></blockquote></section>

<Link href="/work/libyan-aviation-experience-museum" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #d3cbbf" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6d665d" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Libyan Aviation Experience Museum</p>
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
