"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./gem-crafts.logic";
import "./gem-crafts.css";

/* eslint-disable @next/next/no-img-element */
export default function GemCraftsPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-gem-crafts" style={{ background: "#f7f3ea", color: "#12393b", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>04.4 · GEM Family Weekend · Watercolour · Intangible heritage</p>
<h1 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2.8rem, 9vw, 8rem)", lineHeight: "0.98" }}>Culture <span style={{ color: "#b3262f" }}>and Craft</span></h1>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>A family weekend on the museum plaza about what Egyptian hands have made across the centuries. Sixteen crafts, each painted in watercolour and told in Arabic and English, with a zine for children to fill in and a story painted for the stage.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cfd8d2", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Illustration</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cfd8d2", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Human-centred</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cfd8d2", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span></div>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><img decoding="async" src="/media/027273dc5642e7adb3fb632d93328366.jpg" alt="Watercolour collage from the zine: a weaver at a loom, a hand stitching khayamiya, a potter at the wheel, two tahteeb players, a puppet and a falcon pectoral" style={{ width: "100%", aspectRatio: "2200 / 1566", objectFit: "cover" }} /></section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #cfd8d2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>Grand Egyptian Museum</dd></div>
<div style={{ borderTop: "1px solid #cfd8d2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>Event</dt><dd style={{ margin: "6px 0 0" }}>GEM Family Weekend</dd></div>
<div style={{ borderTop: "1px solid #cfd8d2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>Location</dt><dd style={{ margin: "6px 0 0" }}>The museum plaza, Giza</dd></div>
<div style={{ borderTop: "1px solid #cfd8d2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2026</dd></div>
<div style={{ borderTop: "1px solid #cfd8d2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>Illustration</dt><dd style={{ margin: "6px 0 0" }}>Mariam Ghaly, with Malak Karim</dd></div>
<div style={{ borderTop: "1px solid #cfd8d2", borderBottom: "1px solid #cfd8d2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Research · Watercolour illustration · Bilingual posters · Zine · Icons and stamp · Stage scenes</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>Heritage is not only what sits in a case. It is also the kite, the clay pot, the necklace and the street storyteller&#39;s box: skills passed from hand to hand.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>Where the Shemu boards were flat and graphic, these are painted by hand and signed. The softness is deliberate. A craft weekend should look made, not printed.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#eaf0ea", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>The posters</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Sixteen crafts, sixteen paintings</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Each poster pairs a short story in two languages with one watercolour, and stood next to a live workshop. Pick one to read it.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px 56px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 320px", minWidth: "0", maxWidth: "520px" }}><img decoding="async" src={v.posterSrc} alt={v.posterAlt} style={{ width: "100%", aspectRatio: "1414 / 2000", objectFit: "contain", background: "#ffffff" }} /><p aria-live="polite" style={{ margin: "12px 0 0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "1.5rem" }}>{v.posterName}</p></div>
<div role="group" aria-label="Choose a poster" style={{ flex: "1 1 320px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(92px, 1fr))", gap: "10px" }}>
{(v.posters || []).map((po: any, i_po: number) => (<Fragment key={i_po}>
<button className="btn-anim" type="button" onClick={po.pick} aria-pressed={po.pressed} aria-label={po.name} style={{ padding: "0", border: `3px solid ${po.ring}`, background: "#ffffff", cursor: "pointer", minHeight: "44px" }}><img decoding="async" src={po.src} alt="" style={{ width: "100%", aspectRatio: "1414 / 2000", objectFit: "cover" }} /></button>
</Fragment>))}
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>From the sketchbook</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Painted first, placed later</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Every element was painted on paper on its own, scanned, then composed into the posters and the zine. Here are a few before they had words around them.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
<img decoding="async" src="/media/13441098a77c464eb3c41362b9090aa4.jpg" alt="Scanned watercolour of a hand stitching a blue flower khayamiya cloth" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} />
<img decoding="async" src="/media/76eecf8e888b4d2db2b9da8ee9cbbe9f.jpg" alt="Scanned watercolour of hands shaping a pot on a wheel" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} />
<img decoding="async" src="/media/d90cd11ef1e91d1d9b62463a9679fa93.jpg" alt="Scanned watercolour of two men with sticks playing tahteeb" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} />
<img decoding="async" src="/media/79bb8949a4243eb6c4e076107589cb7b.jpg" alt="Scanned watercolour of a falcon pectoral necklace" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} />
<img decoding="async" src="/media/b4b209716931ea458a531628fc36a9f0.jpg" alt="Scanned watercolour of two hand puppets on a stage with red curtains" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} />
<img decoding="async" src="/media/832aa88b898b9686e9fbda66b0e155a4.jpg" alt="Scanned watercolour of a green and red street food cart" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} />
<img decoding="async" src="/media/f56f9617f8987cb69fee584f40d996a1.jpg" alt="Scanned watercolour of a hand weaving a basket" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} />
<img decoding="async" src="/media/fe9bb930225161ad7636a7c651142cc4.jpg" alt="Scanned watercolour of a tabla drum and two frame drums" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} />
</div>
<div style={{ maxWidth: "320px" }}><video src="/media/3670194ce3c81861d772c3f1d3d5972b.mp4" poster="/media/posters/3670194ce3c81861d772c3f1d3d5972b.jpg" aria-label="The painting desk: palettes, brushes and watercolour paper" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><p style={{ margin: "10px 0 0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4d6062" }}>The desk</p></div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#eaf0ea", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>The zine</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>My Journal at GEM Family Weekend</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>An A3 sheet that folds into a pocket journal. Turn the pages as a child would on the day: swipe, tap a page or use the buttons. On the tree, tap a circle to stamp it. At the back cover, flip it over and the sheet unfolds into the painted side.</p>
</div>
<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
<div onTouchStart={v.zTouchStart} onTouchEnd={v.zTouchEnd} style={{ position: "relative", width: "100%", maxWidth: "900px", aspectRatio: "1258 / 895", perspective: "1800px" }}>
<div style={{ display: v.bookDisplay }}>
<div onClick={v.zTapL} style={{ position: "absolute", left: "0", top: "0", width: "50%", height: "100%", cursor: "pointer" }}><img decoding="async" src={v.sL} alt={v.sLalt} style={{ width: "100%", height: "100%", objectFit: "cover", visibility: v.sLvis, boxShadow: "0 14px 34px rgba(18, 57, 59, 0.2)" }} /></div>
<div onClick={v.zTapR} style={{ position: "absolute", left: "50%", top: "0", width: "50%", height: "100%", cursor: "pointer" }}><img decoding="async" src={v.sR} alt={v.sRalt} style={{ width: "100%", height: "100%", objectFit: "cover", visibility: v.sRvis, boxShadow: "0 14px 34px rgba(18, 57, 59, 0.2)" }} /></div>
<img decoding="async" className="zanim zleaf" src={v.oldSrc} alt="" style={{ position: "absolute", left: v.oldLeft, top: "0", width: "50%", height: "100%", objectFit: "cover", pointerEvents: "none", display: v.leafDisplay, visibility: v.oldVis, animation: `${v.oldAnim} 1s linear both` }} />
<div className="zanim zleaf" style={{ position: "absolute", left: v.leafLeft, top: "0", width: "50%", height: "100%", pointerEvents: "none", display: v.leafDisplay, transformOrigin: v.leafOrigin, transformStyle: "preserve-3d", animation: `${v.leafAnim} 1s cubic-bezier(0.45, 0.05, 0.3, 1) both` }}>
<img decoding="async" src={v.lf} alt="" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", visibility: v.lfVis, boxShadow: "0 10px 30px rgba(18, 57, 59, 0.28)" }} />
<img decoding="async" src={v.lb} alt="" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)", visibility: v.lbVis, boxShadow: "0 10px 30px rgba(18, 57, 59, 0.28)" }} />
</div>
<div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "0", width: "14px", height: "100%", marginLeft: "-7px", background: "linear-gradient(90deg, rgba(18,57,59,0), rgba(18,57,59,0.16), rgba(18,57,59,0))", pointerEvents: "none", display: v.spineDisplay }}></div>
<div className="zfadein" role="group" data-autocycle="off" aria-label="Stamp circles on the tree" style={{ display: v.treeDisplay }}>
{(v.circles || []).map((ci: any, i_ci: number) => (<Fragment key={i_ci}>
<button type="button" onClick={ci.pick} aria-pressed={ci.pressed} aria-label={ci.label} style={{ position: "absolute", left: ci.left, top: ci.top, width: "12.6%", aspectRatio: "1 / 1", padding: "0", border: "0", borderRadius: "50%", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="zhint" aria-hidden="true" style={{ position: "absolute", left: "6%", top: "6%", width: "88%", height: "88%", boxSizing: "border-box", border: "2px dashed #b3262f", borderRadius: "50%", display: ci.hintDisplay, alignItems: "center", justifyContent: "center", color: "#b3262f", font: "700 clamp(0.5rem, 1.25vw, 0.78rem) var(--font-inter), system-ui, sans-serif", letterSpacing: "0.08em", textTransform: "uppercase" }}>Stamp</span><span className="zanim" style={{ display: ci.iconDisplay, width: "82%", height: "82%", animation: `${ci.anim} 0.35s ease-out both` }}><img decoding="async" src={ci.src} alt="" style={{ width: "100%", height: "100%", objectFit: "contain", transform: `rotate(${ci.rot})` }} /></span></button>
</Fragment>))}
</div>
</div>
<div role="img" aria-label="The unfolded A3 sheet, painted side: a watercolour collage of crafts" style={{ display: v.sheetDisplay, position: "absolute", left: "0", top: "0", width: "100%", height: "100%" }}>
<div style={{ position: "absolute", left: "0", top: "50%", width: "50%", height: "50%", overflow: "hidden" }}><img decoding="async" src="/media/027273dc5642e7adb3fb632d93328366.jpg" alt="" style={{ position: "absolute", left: "0", top: "-100%", width: "200%", height: "200%" }} /></div>
<div className="zanim" style={{ position: "absolute", left: "50%", top: "50%", width: "50%", height: "50%", transformOrigin: "left center", transformStyle: "preserve-3d", animation: "zufR 2.4s ease-in-out both" }}><div style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", overflow: "hidden", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}><img decoding="async" src="/media/027273dc5642e7adb3fb632d93328366.jpg" alt="" style={{ position: "absolute", left: "-100%", top: "-100%", width: "200%", height: "200%" }} /></div><div style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", background: "#f1e6cf", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}></div></div>
<div className="zanim" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "50%", transformOrigin: "center bottom", transformStyle: "preserve-3d", animation: "zufT 2.4s ease-in-out both" }}><div style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", overflow: "hidden", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}><img decoding="async" src="/media/027273dc5642e7adb3fb632d93328366.jpg" alt="" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "200%" }} /></div><div style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", background: "#f1e6cf", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateX(180deg)" }}></div></div>
</div>
</div>
<p aria-live="polite" style={{ margin: "0", textAlign: "center", fontSize: "1.0625rem" }}><strong>{v.zLabel}</strong> · {v.zHint}</p>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
<button className="btn-anim" type="button" onClick={v.zPrev} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #12393b", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", background: "transparent", color: "#12393b", opacity: v.zPrevOp }}>Back</button>
<button className="btn-anim" type="button" onClick={v.zNext} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #12393b", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", background: "#12393b", color: "#f7f3ea" }}>{v.zNextLabel}</button>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#eaf0ea", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>On stage</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>One scene, from pencil to screen</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>For the storyteller I painted seven backdrops that walk through the museum: the entrance, the sandals, the weaver&#39;s hands, the chariot, the colossus. Follow the colossus through its stages.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px 56px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 260px", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "20px" }}>
<div role="group" aria-label="Choose a stage" style={{ display: "flex", flexDirection: "column" }}>
{(v.steps || []).map((sx: any, i_sx: number) => (<Fragment key={i_sx}>
<button className="btn-anim" type="button" onClick={sx.pick} aria-pressed={sx.pressed} style={{ display: "flex", alignItems: "center", gap: "18px", width: "100%", minHeight: "52px", padding: "10px 14px", border: "0", borderTop: "1px solid #cfd8d2", background: sx.bg, color: sx.fg, font: "500 1.0625rem var(--font-inter), system-ui, sans-serif", textAlign: "left", cursor: "pointer" }}><span style={{ fontFamily: "var(--font-marcellus), Georgia, serif", minWidth: "24px" }}>{sx.num}</span><span>{sx.name}</span></button>
</Fragment>))}
</div>
<p aria-live="polite" style={{ margin: "0", fontSize: "1.125rem" }}>{v.stepNote}</p>
</div>
<div style={{ flex: "2 1 380px", minWidth: "0" }}><img decoding="async" src={v.stepSrc} alt={v.stepAlt} style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", background: "#ffffff" }} /></div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
{(v.scenes || []).map((sn: any, i_sn: number) => (<Fragment key={i_sn}>
<button className="btn-anim" type="button" onClick={sn.open} aria-label={sn.label} style={{ border: "0", background: "none", padding: "0", margin: "0", cursor: "zoom-in", textAlign: "left", font: "inherit", color: "inherit", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={sn.src} alt={sn.alt} style={{ width: "100%", aspectRatio: "5 / 2", objectFit: "cover" }} /><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4d6062" }}>{sn.cap} · tap to enlarge</span></button>
</Fragment>))}
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 300px))", gap: "16px" }}>
<div><video src="/media/16bf670e637fbe59156477b4e8402fba.mp4" autoPlay={true} muted={true} loop={true} playsInline={true} poster="/media/posters/16bf670e637fbe59156477b4e8402fba.jpg" aria-label="The storyteller on stage in front of a painted backdrop, filmed from the bean bags" controls={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video></div>
<div><video src="/media/c2b4f08f4b90af12b698f8a34db08a89.mp4" autoPlay={true} muted={true} loop={true} playsInline={true} poster="/media/posters/c2b4f08f4b90af12b698f8a34db08a89.jpg" aria-label="A second painted backdrop on the stage screen during the show" controls={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video></div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>On the plaza</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Read it, then make it</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Every poster ended with an invitation to the workshop next to it. Families moved from the painting to the real thing.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/29c63574d7fb0c45748ce6bab7c02d38.jpg" alt="The Sunduq el-Dunya poster on a stand with the painted storytelling box behind it" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4d6062" }}>Sunduq el-Dunya, with the box</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/0ff9956b4e013b5534fa377ab24d6c4a.jpg" alt="The Jewellery poster on its stand beside a jewellery table" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4d6062" }}>Jewellery</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/a0ab1781616adcbf89a1562068e26fe6.jpg" alt="A blue wooden box painted with folk figures on a red cloth" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4d6062" }}>The storyteller&#39;s box</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/4d1ddb70e3814749b3cb6dddddcf55f4.jpg" alt="The Pottery poster on its stand in blue evening light" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4d6062" }}>Pottery, after dark</figcaption></figure>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
<div><video src="/media/cecb4d38376b5711b9cd1bbf55aa107a.mp4" poster="/media/posters/cecb4d38376b5711b9cd1bbf55aa107a.jpg" aria-label="A table of handmade jewellery beside the jewellery poster" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><p style={{ margin: "10px 0 0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4d6062" }}>The jewellery table</p></div>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/c8b7bb93bdc23493dc1a84057289dc94.jpg" alt="A baker at a clay oven on woven rugs, with a hand holding a round of dough" style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4d6062" }}>Bread at the clay oven</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/411eab7c17a245dabf4112d1f6f49370.jpg" alt="The Kites Making poster on a lime green stand under pink evening light" style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4d6062" }}>Kites, after dark</figcaption></figure>
</div>
</section>

<Link href="/work/madaar-signing-ceremony" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #cfd8d2" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4d6062" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Madaar Signing Ceremony</p>
</Link>

{v.lbOpen ? (<>
<div role="dialog" aria-modal="true" aria-label="Stage scenes, enlarged" tabIndex={0} onKeyDown={v.lbKey} style={{ position: "fixed", left: "0", top: "0", width: "100vw", height: "100vh", zIndex: "1000", background: "rgba(12, 14, 14, 0.94)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "18px", padding: "24px", boxSizing: "border-box" }}>
<button className="btn-anim" type="button" onClick={v.lbClose} style={{ position: "absolute", top: "20px", right: "20px", minHeight: "48px", padding: "0 20px", borderRadius: "999px", border: "1px solid #ffffff", background: "transparent", color: "#ffffff", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Close · Esc</button>
<img decoding="async" src={v.lbSrc} alt={v.lbAlt} style={{ maxWidth: "min(92vw, 1700px)", maxHeight: "74vh", objectFit: "contain", boxShadow: "0 30px 60px rgba(0,0,0,.6)" }} />
<p aria-live="polite" style={{ margin: "0", color: "#ffffff", fontSize: "0.8rem", letterSpacing: "0.16em", textTransform: "uppercase" }}>{v.lbCap}</p>
<button className="btn-anim" type="button" onClick={v.lbPrev} aria-label="Previous scene" style={{ position: "absolute", top: "50%", transform: "translateY(-50%)", width: "56px", height: "56px", borderRadius: "50%", border: "1px solid #ffffff", background: "rgba(0,0,0,.55)", color: "#ffffff", fontSize: "1.5rem", cursor: "pointer", left: "20px" }}>&larr;</button>
<button className="btn-anim" type="button" onClick={v.lbNext} aria-label="Next scene" style={{ position: "absolute", top: "50%", transform: "translateY(-50%)", width: "56px", height: "56px", borderRadius: "50%", border: "1px solid #ffffff", background: "rgba(0,0,0,.55)", color: "#ffffff", fontSize: "1.5rem", cursor: "pointer", right: "20px" }}>&rarr;</button>
</div>
</>) : null}
</div>
  );
}
