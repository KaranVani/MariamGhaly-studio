"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./kia.logic";
import "./kia.css";

/* eslint-disable @next/next/no-img-element */
export default function KiaPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-kia" style={{ background: "#06080c", color: "#eef2f6", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

<header className="site-header" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "28px clamp(20px, 4vw, 56px)" }}>
<HomeMark />
<nav aria-label="Main" style={{ display: "flex", gap: "28px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
<Link href="/#work" style={{ textDecoration: "none", padding: "12px 0" }}>Work</Link>
<Link href="/gallery" style={{ textDecoration: "none", padding: "12px 0" }}>Gallery</Link>
<Link href="/#studio" style={{ textDecoration: "none", padding: "12px 0" }}>Studio</Link>
<Link href="/contact" style={{ textDecoration: "none", padding: "12px 0" }}>Inquire</Link>
</nav>
</header>
<section id="top" style={{ padding: "clamp(48px, 9vw, 120px) clamp(20px, 4vw, 56px) 48px", display: "flex", flexDirection: "column", gap: "28px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>02 · Automotive Event · Creative Direction</p>
<img decoding="async" data-logo="1" src="/media/636f4e19e324f31812b9f601f86279de.png" alt="Kia" style={{ alignSelf: "flex-start", height: "56px", width: "auto", maxWidth: "100%", filter: "brightness(0) invert(1)" }} />
<h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.02em", fontSize: "clamp(3rem, 10vw, 9.5rem)", lineHeight: "0.92" }}>KIA <span style={{ color: "#7cc4ff" }}>EV</span> Launch</h1>
<p style={{ margin: "0", maxWidth: "640px", fontSize: "1.25rem", lineHeight: "1.55", color: "#d5dde6" }}>An electric launch told in lines of light. LEDs chase across every wall toward one object at the centre: a car built from slices, glowing from the inside.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #33404f", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential design</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #33404f", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Fabrication and 3D</span></div>
</section>

<img decoding="async" src="/media/2ed248a752b858e0ca530e16963e1a0a.jpg" alt="A car form built from white vertical slices, lit electric blue from within on a dark reflective floor" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} />
<div style={{ padding: "28px 0" }}>
<div aria-hidden="true" style={{ display: "flex", gap: "6px", padding: "0 clamp(20px, 4vw, 56px)", overflow: "hidden" }}>
{(v.bars || []).map((bar: any, i_bar: number) => (<Fragment key={i_bar}>
<span className="chase" style={{ flex: "1 1 0", height: "3px", minWidth: "6px", background: "#7cc4ff", borderRadius: "2px", animationDelay: bar.delay }}></span>
</Fragment>))}
</div>
</div>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #1f2733", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>KIA</dd></div>
<div style={{ borderTop: "1px solid #1f2733", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Agency</dt><dd style={{ margin: "6px 0 0" }}>Mangos24</dd></div>
<div style={{ borderTop: "1px solid #1f2733", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Construction</dt><dd style={{ margin: "6px 0 0" }}>Elitebygaber</dd></div>
<div style={{ borderTop: "1px solid #1f2733", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Lighting</dt><dd style={{ margin: "6px 0 0" }}>Lumino</dd></div>
<div style={{ borderTop: "1px solid #1f2733", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Design team</dt><dd style={{ margin: "6px 0 0" }}>Ganna El Gammal</dd></div>
<div style={{ borderTop: "1px solid #1f2733", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Location</dt><dd style={{ margin: "6px 0 0" }}>Cairo Cycling Stadium, Egypt</dd></div>
<div style={{ borderTop: "1px solid #1f2733", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2025</dd></div>
<div style={{ borderTop: "1px solid #1f2733", borderBottom: "1px solid #1f2733", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Creative direction · Spatial design · The layered car</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>A cinematic reveal introducing KIA's electric line through movement, atmosphere and anticipation. The venue became a sequence: a gate cut by light, a tunnel of moving screens, and a plaza where guests met the idea of the car before the car itself.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.65", color: "#d5dde6" }}>One graphic rule ties it together. Thin horizontal lines, like current through a circuit, run across the gate, the walls and the stage, and the LEDs chase along them.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px solid #3a4756" }}><img decoding="async" src="/media/logos/kia.png" alt="KIA" style={{ height: "21px", width: "auto", maxWidth: "120px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></span>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px solid #3a4756" }}><img decoding="async" src="/media/logos/mangos24.png" alt="Mangos24" style={{ height: "27px", width: "auto", maxWidth: "120px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></span>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px solid #3a4756" }}><img decoding="async" src="/media/logos/elite.png" alt="Elite Productions by Gaber" style={{ height: "35px", width: "auto", maxWidth: "120px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></span>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Design philosophy · Electric Velocity</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1" }}>Built on KIA's own three ideas</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#d5dde6" }}>I started from the brand's design philosophy and gave each principle a job in the space. The chosen direction, Electric Velocity, uses light and direction to create a sense of motion.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "32px" }}>
<div style={{ borderTop: "1px solid #33404f", paddingTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7cc4ff" }}>Opposites United</p><h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>Contrast as material</h3><p style={{ margin: "0", color: "#c3ccd6" }}>Matte black against satin white. Soft organic curves meeting crisp edges. Still surfaces beside moving light.</p></div>
<div style={{ borderTop: "1px solid #33404f", paddingTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7cc4ff" }}>Movement inspires ideas</p><h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>Light that leads</h3><p style={{ margin: "0", color: "#c3ccd6" }}>Pixel-mapped LED strips chase along the walls and guide guests from the gate to the reveal.</p></div>
<div style={{ borderTop: "1px solid #33404f", paddingTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7cc4ff" }}>Bold for nature</p><h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>Organic form, cut with precision</h3><p style={{ margin: "0", color: "#c3ccd6" }}>The car is drawn from flowing natural contours, then sliced into exact technical sections.</p></div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#0b0f15", display: "flex", flexDirection: "column", gap: "32px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Signature idea · The layered car</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1" }}>From car to current</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#d5dde6" }}>I rebuilt the car as a stack of vertical slices with light running between them, so it reads as energy holding a shape. Drag the slider, or press play, to watch it change. On the live site this plays as you scroll.</p>
</div>
<div role="img" aria-label="Sequence showing a blue electric SUV dissolving, slice by slice, into a glowing layered sculpture of the same car" className="carsprite" style={{ width: "100%", aspectRatio: "16 / 9", backgroundColor: "#000", backgroundPosition: v.pos }}></div>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
<button className="btn-anim" type="button" onClick={v.togglePlay} aria-pressed={v.playPressed} style={{ minHeight: "48px", minWidth: "110px", padding: "0 22px", borderRadius: "999px", border: "1px solid #7cc4ff", background: "transparent", color: "#7cc4ff", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>{v.playLabel}</button>
<label htmlFor="scrub" style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Car</label>
<input id="scrub" type="range" min="0" max="63" step="1" value={v.frame} onChange={v.scrub} onInput={v.scrub} aria-label="Transformation from car to layered sculpture" style={{ flex: "1 1 240px", height: "44px", accentColor: "#7cc4ff" }} />
<span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Sculpture</span>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "32px", paddingTop: "16px" }}>
<div style={{ borderTop: "2px solid #7cc4ff", paddingTop: "18px", display: "flex", flexDirection: "column", gap: "8px" }}><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>1 · Slice</h3><p style={{ margin: "0", color: "#c3ccd6" }}>The car's volume is cut into vertical sections, like a scan read front to back.</p></div>
<div style={{ borderTop: "2px solid #7cc4ff", paddingTop: "18px", display: "flex", flexDirection: "column", gap: "8px" }}><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>2 · Space</h3><p style={{ margin: "0", color: "#c3ccd6" }}>Gaps between the slices let light travel through the body instead of landing on it.</p></div>
<div style={{ borderTop: "2px solid #7cc4ff", paddingTop: "18px", display: "flex", flexDirection: "column", gap: "8px" }}><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>3 · Charge</h3><p style={{ margin: "0", color: "#c3ccd6" }}>Chasing LEDs run rib to rib, so the sculpture looks like it is carrying current.</p></div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Render to reality</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1" }}>Built at full scale</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/446da9c2c93d543bce4c13289b7dee2a.jpg" alt="Render of the white sliced car on a black plinth beside a dark branded wall" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Render · Three-quarter view</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/62602fd5e6ebccb0290b21b8f604ef0c.jpg" alt="Render of the sliced car in side profile against a wall of thin light lines" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Render · Profile</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/97be8d3d42c8fc88130aa1ac1abc09ac.jpg" alt="Render of the sliced car from the front corner with light under the ribs" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Render · Front</figcaption></figure>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/c009925aef372aa15a3545cf4f0ac8a6.jpg" alt="The finished sculpture at the venue at night, each rib edged in blue light" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Built · On site at night</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/840cc7abaea3d94acc09bcfea6c6cd1a.mp4" autoPlay={true} muted={true} loop={true} playsInline={true} poster="/media/posters/840cc7abaea3d94acc09bcfea6c6cd1a.jpg" aria-label="Clip walking toward the lit sculpture at the venue at night" controls={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Built · Walking up to it</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/d4aed2c18ea908fdfb04c61634949186.mp4" poster="/media/posters/d4aed2c18ea908fdfb04c61634949186.jpg" aria-label="Short clip of blue light chasing across the ribs of the sculpture" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Built · The chasing lights</figcaption></figure>
</div>
<p style={{ margin: "0", fontSize: "0.875rem", color: "#9aa7b6" }}>Designed as lit acrylic panels, each one a cross-section of the car.</p>
</section>

<div style={{ padding: "0 0 8px" }}>
<div aria-hidden="true" style={{ display: "flex", gap: "6px", padding: "0 clamp(20px, 4vw, 56px)", overflow: "hidden" }}>
{(v.bars || []).map((bar: any, i_bar: number) => (<Fragment key={i_bar}>
<span className="chase" style={{ flex: "1 1 0", height: "3px", minWidth: "6px", background: "#7cc4ff", borderRadius: "2px", animationDelay: bar.delay }}></span>
</Fragment>))}
</div>
</div>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#0b0f15", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>The graphic rule</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1" }}>Lines of light</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#d5dde6" }}>The same moving line appears at every scale, from the first sketch of the gate to the screens inside the tunnel.</p>
</div>
<h3 style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>The gate</h3>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/921233d83f65598a1b1c798fa823b3bd.jpg" alt="Hand sketch of the gate drawn over a white massing model, with notes on colour and light" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>1 · Sketch</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/a478968048ede091fc2597ce8c072fa8.jpg" alt="Night render of the angular gate, its dark wings crossed by rows of short warm light lines" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>2 · Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/1591f6faa1da971fadf669824c26b889.mp4" poster="/media/posters/1591f6faa1da971fadf669824c26b889.jpg" aria-label="Clip of the built gate at night: seen across the forecourt, then close up, its dark wings crossed by strips of white light" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>3 · Built, lit at night</figcaption></figure>
</div>
<h3 style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6", paddingTop: "16px" }}>The tunnel</h3>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/25b132751e5ac429606dcf5adddd9298.jpg" alt="Render of a tunnel with walls of streaking light dashes" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>1 · Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/aa0c28d71378375d537c7205d3ed3f9d.mp4" poster="/media/posters/aa0c28d71378375d537c7205d3ed3f9d.jpg" aria-label="Clip walking through the tunnel as streaks of blue light run along the screens" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>2 · Built · Inside, in motion</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/4236bd11a1436952be5f443eed91924f.jpg" alt="The tunnel entrance at night with the brand mark on a dark wall" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>3 · Built · Entrance</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Behind the build</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1" }}>Made by hand, line by line</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#d5dde6" }}>Every line of light on the walls was a routed slot, a strip fitted by hand and a test at dusk. I supervised the build on site with the production team.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/2797354bbccc19b8b60349476391e221.jpg" alt="Carpenters routing rows of long slots into a timber wall panel laid flat on site" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Routing the light slots</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/9124059916e78843c6b13747b35d276e.mp4" poster="/media/posters/9124059916e78843c6b13747b35d276e.jpg" aria-label="Clip of a fitter on a ladder fixing a light strip into the gate wall" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Fitting the strips</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/b3d3d5195f47848e6351a49a5bd26a7f.mp4" poster="/media/posters/b3d3d5195f47848e6351a49a5bd26a7f.jpg" aria-label="Clip of two fitters mounting the brand mark on a dark wall" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Mounting the mark</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>The guest journey</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1" }}>Arrive, charge, reveal</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "36px 20px" }}>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/19cde473a09260f150ada9d92fcdb454.jpg" alt="Render of the registration desk in front of a ribbed dark wall with a lit brand mark" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7cc4ff" }}>01</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>Registration</h3><p style={{ margin: "0", color: "#c3ccd6" }}>A ribbed wall and a single lit mark. Quiet, so the light later has somewhere to go.</p></article>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/21de4247ff2be76e632c083e3b1c6168.jpg" alt="Render of the tunnel entrance set into a dark wall crossed by fine lines" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7cc4ff" }}>02</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>Into the tunnel</h3><p style={{ margin: "0", color: "#c3ccd6" }}>A dark threshold where the first line of light bends and leads guests in.</p></article>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/2287592c05412befde0132f4ed5a62a6.jpg" alt="Render of a large sculpture of the brand mark built from stacked slices" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7cc4ff" }}>03</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>The sliced mark</h3><p style={{ margin: "0", color: "#c3ccd6" }}>The same layering applied to the brand mark, as a second photo moment.</p></article>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/eeddba93189d2f7cdb55269bfce08692.jpg" alt="Render of an angular white bar in front of a wall of vertical fins" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7cc4ff" }}>04</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>The bar</h3><p style={{ margin: "0", color: "#c3ccd6" }}>Vertical fins repeat the rhythm of the car's ribs at the scale of a room.</p></article>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/c4cbe6de24d828f38d33964f3272ae01.jpg" alt="Render of tiered seating and the stage with lines running across the risers" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7cc4ff" }}>05</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>Seating and stage</h3><p style={{ margin: "0", color: "#c3ccd6" }}>The line graphic continues across the risers and resolves on stage for the reveal.</p></article>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#05080c", display: "flex", flexDirection: "column", gap: "32px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>The reveal</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1" }}>A screen the width of the stadium</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The venue was a cycling stadium, and the stage is one continuous screen across its width. Light races across it, the smoke rolls in, and the cars drive out of the picture and onto the floor.</p>
</div>
<video src="/media/fcf7483a125f4a42985c7d4a8d808aff.mp4" poster="/media/posters/fcf7483a125f4a42985c7d4a8d808aff.jpg" aria-label="Clip of the reveal: laser lines crossing the giant stage screen, smoke, and the cars driving out in front of it" autoPlay={true} muted={true} loop={true} playsInline={true} controls={true} style={{ display: "block", width: "100%", aspectRatio: "852 / 412", objectFit: "cover", background: "#000" }}></video>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#0b0f15", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>The venue</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.02em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1" }}>A cycling stadium, rezoned</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#d5dde6" }}>The track became the stage. Guests entered through the gate and tunnel, crossed a bridge to tiered seating, and watched the cars drive in beneath a screen that filled the court.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/401288c34b8dd0df558354dadf592d04.jpg" alt="Colour-coded 3D model of the stadium showing audience, VIP, bridge, ramp and screen zones" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Zoning model</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/18d7f40efdc12b7827a3216213dc4aa5.mp4" poster="/media/posters/18d7f40efdc12b7827a3216213dc4aa5.jpg" aria-label="Clip looking over the stadium during daytime set-up, with screens and cars on the court" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Set-up day</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/84c7bf7021a97f69c27438bd8ffe656f.jpg" alt="The stadium at night washed in blue light, with the main screen reading EV for all" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#9aa7b6" }}>Reveal night</figcaption></figure>
</div>
</section>

<Link href="/work/oppo-phone-reveal" style={{ display: "block", textDecoration: "none", padding: "clamp(56px, 8vw, 96px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #1f2733" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#9aa7b6" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.6rem, 7vw, 6rem)", lineHeight: "1" }}>OPPO Reno15 Launch</p>
</Link>

</div>
  );
}
