"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./facade.logic";
import "./facade.css";

/* eslint-disable @next/next/no-img-element */
export default function FacadePage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-facade" style={{ background: "#12100d", color: "#f3ead9", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Research · Kinetic architecture · Building Physics II · 2020</p>
<h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", fontSize: "clamp(2.4rem, 7.4vw, 6.6rem)", lineHeight: "0.98" }}>Environmentally Active <span style={{ color: "#f2a93b" }}>Fa&ccedil;ade</span></h1>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>A building skin that opens and closes by itself. An origami tessellation, a stepper motor and a light sensor: when the sun gets stronger the fa&ccedil;ade folds shut, and when it fades the fa&ccedil;ade opens again.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid currentColor", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 21l5-3 5 3-1.5-7" /></svg>1st place · UGRF</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #3a332a", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Technical</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #3a332a", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Artistic</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #3a332a", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Environmental</span></div>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "stretch" }}>
<div style={{ flex: "1 1 280px", maxWidth: "420px", minWidth: "0" }}><video src="/media/bdb2ab770993d06c10f25f01ade08ce8.mp4" poster="/media/posters/bdb2ab770993d06c10f25f01ade08ce8.jpg" aria-label="The finished prototype running: a framed panel of folded modules opening and closing in front of a lamp while the electronics sit on the floor" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video></div>
<div style={{ flex: "2 1 420px", minWidth: "0" }}><img decoding="async" src="/media/812744a919bde7055ae8b5fdd7bdf0e5.jpg" alt="The finished prototype: a timber frame holding a panel of folded triangular modules, half open, lit from behind" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
</section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Course</dt><dd style={{ margin: "6px 0 0" }}>Building Physics II (ARUD 242), Architecture and Urban Design, Nile University</dd></div>
<div style={{ borderTop: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Supervisor</dt><dd style={{ margin: "6px 0 0" }}>Dr. Mohamed Mahmoud</dd></div>
<div style={{ borderTop: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Team</dt><dd style={{ margin: "6px 0 0" }}>Ganna Mohamady · Karim Saber · Mariam Ghaly · Ahmed Ashraf · Habiba Mohamed</dd></div>
<div style={{ borderTop: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Award</dt><dd style={{ margin: "6px 0 0" }}>First place, 13th Undergraduate Research Forum (UGRF)</dd></div>
<div style={{ borderTop: "1px solid #3a332a", borderBottom: "1px solid #3a332a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>Fall 2020</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>Buildings can be energy-saving devices, not only energy users.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>Our aim was an environmentally conscious fa&ccedil;ade that adjusts itself automatically to what the people inside need, and achieves enough indoor light by manipulating the sun instead of blocking it.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>We worked on two things at once: the fa&ccedil;ade as an aesthetic element, and the mechanism that lets it come to life.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#1a1713", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Phase 1 · Paper</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Finding the fold</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>We tested the tessellation in paper first. Six creases on one square unit give it a collapsible property that relies on the crease memory of the material. A row of units collapses as a rectangle, and rows joined with half a unit of offset collapse as a whole plane that can shrink and expand on demand.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "stretch" }}>
<figure style={{ flex: "2 1 360px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/49d638e0370167c22ad4202ff6acb972.jpg" alt="Diagram of the tessellation logic: one creased square, a row of squares, an offset field of rows, and the folded surface acting as a light shelf" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>From one unit to a plane</figcaption></figure>
<figure style={{ flex: "1 1 180px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/b7255b984752870fc935b82cfa9f4b4a.jpg" alt="Orange paper folded into a field of raised pyramids, fully open" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>Open</figcaption></figure>
<figure style={{ flex: "1 1 180px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/a496a290ec46d9021ceefaefe925af2e.jpg" alt="The same orange paper partly collapsed into pointed pleats" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>Collapsing</figcaption></figure>
<figure style={{ flex: "1 1 180px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/70539ac6a9b906c86e3d2720d5e513b6.jpg" alt="The orange paper collapsed into a narrow pleated band" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>Closed</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Phase 2 · Card</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Scaling it up</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The pattern was traced onto a 100 by 70 cm sheet of card. Some lines were cut through and others only half-cut, so the pieces fold without coming apart, then taped front and back so the model survives being moved again and again.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/79bdc5ab50915fe0e4837a72848a09ba.mp4" poster="/media/posters/79bdc5ab50915fe0e4837a72848a09ba.jpg" aria-label="Hands pulling the white card model open and pushing it closed" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>The card model, moving</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/7be1cd861bc5617384fdfb1106c98c43.jpg" alt="Two pairs of hands holding the white card model half collapsed into horizontal pleats" style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>Half collapsed</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/ceeacfa1192ab392085b54c6b6e929eb.mp4" poster="/media/posters/ceeacfa1192ab392085b54c6b6e929eb.jpg" aria-label="In a dark room, light leaking through the seams of the folded model as it moves" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>Light leaking through the seams</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/3dec9dc0a2d1635dcc97c42b0f4df6d4.jpg" alt="Close view of the folded surface with light glowing along every crease" style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>Along the creases</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#1a1713", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Try it</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>More sun, less opening</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>A light-dependent resistor reads how bright it is and the motor moves the fa&ccedil;ade to match. Set the sun and watch the prototype answer.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center" }}>
<div style={{ flex: "2 1 420px", minWidth: "0", maxWidth: "720px", position: "relative", aspectRatio: "1 / 1", background: "#000", overflow: "hidden" }}>
{(v.states || []).map((st: any, i_st: number) => (<Fragment key={i_st}>
<img decoding="async" className="sun" src={st.src} alt={st.alt} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: st.op }} />
</Fragment>))}
</div>
<div style={{ flex: "1 1 280px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Sunlight on the sensor</p>
<div role="group" aria-label="Set the sunlight" style={{ display: "flex", gap: "8px" }}>
{(v.suns || []).map((sn: any, i_sn: number) => (<Fragment key={i_sn}>
<button className="btn-anim" type="button" onClick={sn.pick} aria-pressed={sn.pressed} style={{ flex: "1", minHeight: "56px", border: "1px solid #f2a93b", background: sn.bg, color: sn.fg, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>{sn.label}</button>
</Fragment>))}
</div>
<div role="img" aria-label={v.sunAria} style={{ height: "10px", background: "#2a251e" }}><div style={{ height: "100%", width: v.sunW, background: "linear-gradient(90deg, #7a5a22, #f2a93b)", transition: "width .5s ease" }}></div></div>
<p aria-live="polite" style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", fontSize: "clamp(1.8rem, 3.4vw, 2.8rem)", lineHeight: "1.05" }}>{v.sunHead}</p>
<p style={{ margin: "0", fontSize: "1.125rem" }}>{v.sunText}</p>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Phase 3 · Mechanism</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>What makes it move</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The fold is pulled along two tracks by a belt on a stepper motor. An Arduino reads the light sensor and decides how far.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "flex-start" }}>
<figure style={{ flex: "2 1 380px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/6a808f9d11e35bd26ab34a3cec8500d7.jpg" alt="The electronics on the floor in front of the frame: an Arduino, a breadboard, a motor driver and jumper wires" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>Arduino, driver and sensor</figcaption></figure>
<figure style={{ flex: "2 1 380px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/dbc4c8912374ef1eedeb37d5ea0d88c1.jpg" alt="Screen capture of the tessellation modelled in Rhino with its Grasshopper definition alongside" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", background: "#d9d9d9" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b0a48f" }}>The fold, in Rhino and Grasshopper</figcaption></figure>
<ul style={{ flex: "1 1 240px", minWidth: "0", margin: "0", padding: "0", listStyle: "none" }}><li style={{ borderTop: "1px solid #3a332a", padding: "10px 0" }}>Arduino Uno</li><li style={{ borderTop: "1px solid #3a332a", padding: "10px 0" }}>Stepper motor (NEMA 17) and driver</li><li style={{ borderTop: "1px solid #3a332a", padding: "10px 0" }}>Light-dependent resistor</li><li style={{ borderTop: "1px solid #3a332a", padding: "10px 0" }}>High-intensity LED</li><li style={{ borderTop: "1px solid #3a332a", padding: "10px 0" }}>Toothed pulley and belt</li><li style={{ borderTop: "1px solid #3a332a", padding: "10px 0" }}>2 steel rods, 2 tracks, 8 gliders</li><li style={{ borderTop: "1px solid #3a332a", padding: "10px 0" }}>2 wooden frames, 4 brackets</li><li style={{ borderTop: "1px solid #3a332a", padding: "10px 0" }}>Foam board</li></ul>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#1a1713", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Where it goes</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>A second skin</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The fa&ccedil;ade can be added to an existing exterior at low cost. It suits atriums, receptions and other public spaces that take too much sun, where glare and overheating are the problem. On a museum the solid faces of the pattern could carry a logo or an inscription.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>A related experiment</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "600", letterSpacing: "-0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Aggregation wings</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>A study of a bat&#39;s wing: one paper unit, repeated and hinged, until the surface flexes as a whole.</p>
</div>
<div style={{ maxWidth: "520px" }}><video src="/media/6db2915a52909c4d6b8724b3a06b9933.mp4" poster="/media/posters/6db2915a52909c4d6b8724b3a06b9933.jpg" aria-label="A white paper surface built from repeated units, flexing as it is moved" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "1 / 1", objectFit: "cover", background: "#000" }}></video></div>
</section>

<Link href="/work/spider-man-brand-new-day-premiere" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #3a332a" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Spider-Man: Brand New Day</p>
</Link>

<Link href="/gallery" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #3a332a" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0a48f" }}>More personal work</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>The Gallery</p>
</Link>

</div>
  );
}
