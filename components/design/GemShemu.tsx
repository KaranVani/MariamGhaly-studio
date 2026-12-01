"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./gem-shemu.logic";
import "./gem-shemu.css";

/* eslint-disable @next/next/no-img-element */
export default function GemShemuPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-gem-shemu" style={{ background: "#f3ead0", color: "#2a2a1c", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

<header className="site-header" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "28px clamp(20px, 4vw, 56px)" }}>
<HomeMark />
<nav aria-label="Main" style={{ display: "flex", gap: "28px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
<Link href="/#work" style={{ textDecoration: "none", padding: "12px 0" }}>Work</Link>
<Link href="/gallery" style={{ textDecoration: "none", padding: "12px 0" }}>Gallery</Link>
<Link href="/#studio" style={{ textDecoration: "none", padding: "12px 0" }}>Studio</Link>
<Link href="/contact" style={{ textDecoration: "none", padding: "12px 0" }}>Inquire</Link>
</nav>
</header>

<div style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><Link href="/work/grand-egyptian-museum" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>Grand Egyptian Museum · All commissions</Link></div>
<section id="top" style={{ padding: "clamp(48px, 8vw, 104px) clamp(20px, 4vw, 56px) 48px", display: "flex", flexDirection: "column", gap: "28px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>04.3 · Infographic design · Family programming · Museum education</p>
<h1 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2.6rem, 8vw, 7.5rem)", lineHeight: "0.98" }}>Shemu: The <span style={{ color: "#4d5e24" }}>Harvest</span> Season</h1>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>A family weekend on the museum plaza about the third season of the ancient Egyptian year. I drew the panels that explain it and the scenes that tell it on stage.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #d6c9a0", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Illustration</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #d6c9a0", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Human-centred</span></div>
</section>

<img decoding="async" src="/media/05f965b2cf39f15678ad6e72f2e45d6e.jpg" alt="Illustrated landscape of the Nile with fields, palms, mud-brick houses and a low sun" style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "cover" }} />

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #d6c9a0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>Grand Egyptian Museum</dd></div>
<div style={{ borderTop: "1px solid #d6c9a0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>Programme</dt><dd style={{ margin: "6px 0 0" }}>GEM Family Weekend</dd></div>
<div style={{ borderTop: "1px solid #d6c9a0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>Location</dt><dd style={{ margin: "6px 0 0" }}>Museum plaza, Giza</dd></div>
<div style={{ borderTop: "1px solid #d6c9a0", borderBottom: "1px solid #d6c9a0", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Research · Illustration · Infographic design · Stage visuals</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>The panels were made to bring historical and seasonal content within reach of families and younger visitors, with a clear hierarchy, warm storytelling and graphics a child can read.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>The tone had to hold two things at once: the credibility of a national museum and the lightness of a day out.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#eadfbd", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>From sketch to site</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>One board, three lives</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Every panel was drawn loosely first, resolved into a final board, then printed at full height for the plaza. Pick a board and a stage.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px 56px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "24px" }}>
<div role="group" aria-label="Choose a board" style={{ display: "flex", flexDirection: "column" }}>
{(v.boards || []).map((bd: any, i_bd: number) => (<Fragment key={i_bd}>
<button className="btn-anim" type="button" onClick={bd.pick} aria-pressed={bd.pressed} style={{ display: "flex", alignItems: "center", gap: "18px", width: "100%", minHeight: "56px", padding: "10px 14px", border: "0", borderTop: "1px solid #d6c9a0", background: bd.bg, color: bd.fg, font: "500 1.0625rem var(--font-inter), system-ui, sans-serif", textAlign: "left", cursor: "pointer" }}><span style={{ fontFamily: "var(--font-marcellus), Georgia, serif", minWidth: "28px" }}>{bd.num}</span><span>{bd.name}</span></button>
</Fragment>))}
</div>
<div role="group" aria-label="Choose a stage" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
<button className="btn-anim" type="button" onClick={v.setSketch} aria-pressed={v.p0} style={{ minHeight: "48px", padding: "0 20px", borderRadius: "999px", border: "1px solid #2a2a1c", background: v.b0, color: v.f0, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>1 · Sketch</button>
<button className="btn-anim" type="button" onClick={v.setFinal} aria-pressed={v.p1} style={{ minHeight: "48px", padding: "0 20px", borderRadius: "999px", border: "1px solid #2a2a1c", background: v.b1, color: v.f1, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>2 · Final</button>
<button className="btn-anim" type="button" onClick={v.setSite} aria-pressed={v.p2} style={{ minHeight: "48px", padding: "0 20px", borderRadius: "999px", border: "1px solid #2a2a1c", background: v.b2, color: v.f2, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>3 · On site</button>
</div>
<p aria-live="polite" style={{ margin: "0", fontSize: "1.125rem" }}>{v.boardNote}</p>
</div>
<div style={{ flex: "1 1 320px", minWidth: "0", maxWidth: "460px", aspectRatio: "3 / 5", background: "#fbf5e2" }}><img decoding="async" src={v.boardSrc} alt={v.boardAlt} style={{ width: "100%", height: "100%", objectFit: "contain" }} /></div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>The full set</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Five panels, one season</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Read left to right, the panels move from the river to the calendar to the field and finally to the table.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/2113a9bde0b4d58ac8c847ef0e73c039.jpg" alt="Panel titled The Nile, with a winding river and a Nilometer scale" style={{ width: "100%", aspectRatio: "1 / 2", objectFit: "contain" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>The Nile</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/e2aef414575abb1a4629d0019cccf9d2.jpg" alt="Panel titled The Seasons of Ancient Egypt, a river path through three seasons" style={{ width: "100%", aspectRatio: "1 / 2", objectFit: "contain" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>The seasons</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/0cacbf5ad8831dbaaac59985372ad434.jpg" alt="Panel titled Shemu, The Harvest Season, with hills, palms and wheat" style={{ width: "100%", aspectRatio: "1 / 2", objectFit: "contain" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>Shemu</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/12088883efdf95784245f986913a68f5.jpg" alt="Panel titled Farming in Ancient Egypt, with a plough, oxen and hand tools" style={{ width: "100%", aspectRatio: "1 / 2", objectFit: "contain" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>Farming</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/4feeb13d13e44e432544ddc736b2ac1f.jpg" alt="Panel titled Staple Foods in Ancient Egypt, with pomegranates, figs and grain" style={{ width: "100%", aspectRatio: "1 / 2", objectFit: "contain" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>Staple foods</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#eadfbd", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>Storytelling on stage</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>A day on the Nile, in six scenes</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>For the stage I drew a sequence that follows one day in a farming village, from first light to the shared meal. It started as two line drawings.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/329bf056268ffdd5b9d906d0f89cd1d6.jpg" alt="Line sketch of a river village with houses and palms" style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>Sketch · The village</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/9cd1a7957d9a1899a5e5e4934937b5d1.jpg" alt="Line sketch of fields, palms and animals along the river" style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>Sketch · The fields</figcaption></figure>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/35730b0972e0046fdddbdcf96bc870eb.jpg" alt="Scene at dawn: pink sky over the river and houses" style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>1 · Dawn</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/05f965b2cf39f15678ad6e72f2e45d6e.jpg" alt="Scene by day: sun high over the river and fields" style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>2 · Morning</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/b043c98f8c5342da662ede3da0454ba5.jpg" alt="Scene of a line of workers along the riverbank under a bright sun" style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>3 · To the fields</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/25c72cf176374506e51001910380c4ae.jpg" alt="Scene of four figures cutting wheat with sickles" style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>4 · The harvest</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/54623dd53ad83b7a5de9c4f56b044b40.jpg" alt="Scene from above of hands kneading dough" style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>5 · Bread</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/47702c1d4541b3b0e1872b2982c26e33.jpg" alt="Scene of a spread of fruit, bread and fish on a cloth, with a dog nearby" style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>6 · The table</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>On the plaza</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Printed, standing, read</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The boards stood at full height along the route, in English on one face and Arabic on the other.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/015b058e6169a6bf91c03e5f270245c7.jpg" alt="The Nile panel standing on the plaza with the museum facade behind" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>The Nile panel</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/e28f415e105ab6f279962b95239566a7.jpg" alt="The Shemu panel standing beside a tree on the plaza" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>The Shemu panel</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/21c49c97ae71f93169b2e3957e7e2731.jpg" alt="The Arabic face of the staple foods panel beside a parasol" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>The Arabic face</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/17fd8301b667b8d2686fad9cf6b8d684.mp4" poster="/media/posters/17fd8301b667b8d2686fad9cf6b8d684.jpg" aria-label="Short clip of the staple foods panel on the plaza" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "3 / 4", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#5b5a45" }}>In place</figcaption></figure>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px 56px", alignItems: "center" }}>
<img decoding="async" src="/media/892f02190083fad1db9942a3daa99391.jpg" alt="Illustrated map of the family weekend with numbered zones and a key" style={{ flex: "1 1 320px", minWidth: "0", maxWidth: "560px", aspectRatio: "1 / 1", objectFit: "cover" }} />
<div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>Wayfinding</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", lineHeight: "1.1" }}>The weekend, on one map</h3>
<p style={{ margin: "0", fontSize: "1.125rem" }}>I also drew the visitor map: fourteen zones, from the heritage station and artisanal market to pottery making and the plant market, in the same palette as the panels.</p>
</div>
</div>
</section>

<Link href="/work/grand-egyptian-museum/culture-and-craft" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #d6c9a0" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5b5a45" }}>Next commission</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Culture and Craft</p>
</Link>

</div>
  );
}
