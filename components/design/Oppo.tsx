"use client";

import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./oppo.logic";
import "./oppo.css";

/* eslint-disable @next/next/no-img-element */
export default function OppoPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-oppo" style={{ background: "#070912", color: "#f2f3f7", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>03 · Product Launch · Spatial Design</p>
<img decoding="async" data-logo="1" src="/media/8a4c1ffb44050c996eb01f90b4b8d3f6.png" alt="OPPO" style={{ alignSelf: "flex-start", height: "52px", width: "auto", maxWidth: "100%", filter: "brightness(0) invert(1)" }} />
<h1 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(3rem, 10.5vw, 10rem)", lineHeight: "0.95" }}>OPPO Reno15 <span style={{ color: "#7ee8d2" }}>Launch</span></h1>
<p style={{ margin: "0", maxWidth: "660px", fontSize: "1.25rem", lineHeight: "1.55", color: "#dcdfea" }}>A phone launch you walk through. Each guest is handed the phone at the door, then moves through a chain of rooms, bright to dark, each built to test its camera in a different kind of light.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #353b5c", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential design</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #353b5c", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Artistic direction</span></div>
</section>

<div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/0714d0c698e84196cde17b4b53ceec58.jpg" alt="Render of the arrival hall washed in violet and teal light, with a glowing gate at its centre" style={{ width: "100%", aspectRatio: "2 / 1", objectFit: "cover" }} /></div>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #232842", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>OPPO</dd></div>
<div style={{ borderTop: "1px solid #232842", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Agency</dt><dd style={{ margin: "6px 0 0" }}>Mangos24</dd></div>
<div style={{ borderTop: "1px solid #232842", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Construction</dt><dd style={{ margin: "6px 0 0" }}>Elitebygaber</dd></div>
<div style={{ borderTop: "1px solid #232842", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Co-designer</dt><dd style={{ margin: "6px 0 0" }}>Ganna El Gammal</dd></div>
<div style={{ borderTop: "1px solid #232842", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Location</dt><dd style={{ margin: "6px 0 0" }}>Cairo, Egypt</dd></div>
<div style={{ borderTop: "1px solid #232842", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2026</dd></div>
<div style={{ borderTop: "1px solid #232842", borderBottom: "1px solid #232842", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Art direction · Spatial design · Guest journey</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>The launch theme was the aurora: light that moves, shifts colour and never repeats. I turned that into architecture. The phone's features became rooms, and the rooms became a route.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.65", color: "#dcdfea" }}>Guests arrive under a wave of light, collect a Reno15, and carry it through a series of worlds designed to be photographed, before the route delivers them to the stage for the reveal.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px solid #454c70" }}><img decoding="async" src="/media/logos/oppo.png" alt="OPPO" style={{ height: "21px", width: "auto", maxWidth: "120px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></span>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px solid #454c70" }}><img decoding="async" src="/media/logos/mangos24.png" alt="Mangos24" style={{ height: "27px", width: "auto", maxWidth: "120px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></span>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px solid #454c70" }}><img decoding="async" src="/media/logos/elite.png" alt="Elite Productions by Gaber" style={{ height: "35px", width: "auto", maxWidth: "120px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></span>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#0c0f1e", display: "flex", flexDirection: "column", gap: "48px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>The concept</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(2.2rem, 5vw, 4.2rem)", lineHeight: "1.02" }}>Bright rooms, then the dark</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
<div style={{ background: "#f3f1ee", color: "#15161d", padding: "36px", display: "flex", flexDirection: "column", gap: "14px" }}><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4b4d59" }}>Bright rooms</p><h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "2rem", lineHeight: "1.1" }}>Sky, crystal, landscape</h3><p style={{ margin: "0", color: "#33353f" }}>Three rooms of light. A sky of drifting spheres and fog, a chamber of iridescent crystal, then a sunlit desert landscape. Each one asks something different of the camera.</p></div>
<div style={{ background: "#03040b", border: "1px solid #232842", padding: "36px", display: "flex", flexDirection: "column", gap: "14px" }}><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Dark room</p><h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "2rem", lineHeight: "1.1" }}>Deep space</h3><p style={{ margin: "0", color: "#c9cddb" }}>One room with the lights out. Strings of light suspended between mirrors, so the space reads as endless. The same camera, tested where there is almost no light at all.</p></div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/cbf37cebf14290866478ea6927773200.jpg" alt="Plan drawing of the route, with the rooms sketched in colour beside the venue model" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "contain", background: "#fff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The route, drawn over the venue</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/f300ff7704f18153f7384faeff9818de.jpg" alt="Cutaway model of the rooms in sequence, with a desert set at one end" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The rooms as a cutaway model</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/3bec375c2ce80b71ee578e70f35bc2b1.jpg" alt="White model of the venue seen from above, with the route of rooms leading into the round hall" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The route inside the venue</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "36px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Walk the event</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(2.2rem, 5vw, 4.2rem)", lineHeight: "1.02" }}>Scroll to move through the rooms</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#dcdfea" }}>Eight stops, in the order a guest met them. The page changes light as you pass each threshold. Jump to any room:</p>
</div>
<nav aria-label="Rooms on the route" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0" }}>
<a href="#room-1" style={{ display: "flex", flexDirection: "column", gap: "4px", minHeight: "64px", padding: "14px 16px 14px 0", borderTop: "1px solid #454c70", textDecoration: "none" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7ee8d2" }}>01 · Arrival</span><span style={{ fontSize: "1.0625rem" }}>The aurora portal</span></a>
<a href="#room-2" style={{ display: "flex", flexDirection: "column", gap: "4px", minHeight: "64px", padding: "14px 16px 14px 0", borderTop: "1px solid #454c70", textDecoration: "none" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7ee8d2" }}>02 · Phone display</span><span style={{ fontSize: "1.0625rem" }}>Your Reno15</span></a>
<a href="#room-3" style={{ display: "flex", flexDirection: "column", gap: "4px", minHeight: "64px", padding: "14px 16px 14px 0", borderTop: "1px solid #454c70", textDecoration: "none" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7ee8d2" }}>03 · Bright room 1</span><span style={{ fontSize: "1.0625rem" }}>Sky</span></a>
<a href="#room-4" style={{ display: "flex", flexDirection: "column", gap: "4px", minHeight: "64px", padding: "14px 16px 14px 0", borderTop: "1px solid #454c70", textDecoration: "none" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7ee8d2" }}>04 · Bright room 2</span><span style={{ fontSize: "1.0625rem" }}>Crystalline</span></a>
<a href="#room-5" style={{ display: "flex", flexDirection: "column", gap: "4px", minHeight: "64px", padding: "14px 16px 14px 0", borderTop: "1px solid #454c70", textDecoration: "none" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7ee8d2" }}>05 · Bright room 3</span><span style={{ fontSize: "1.0625rem" }}>Landscape</span></a>
<a href="#room-6" style={{ display: "flex", flexDirection: "column", gap: "4px", minHeight: "64px", padding: "14px 16px 14px 0", borderTop: "1px solid #454c70", textDecoration: "none" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7ee8d2" }}>06 · Dark room</span><span style={{ fontSize: "1.0625rem" }}>Deep space</span></a>
<a href="#room-7" style={{ display: "flex", flexDirection: "column", gap: "4px", minHeight: "64px", padding: "14px 16px 14px 0", borderTop: "1px solid #454c70", textDecoration: "none" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7ee8d2" }}>07 · Pop-up photo</span><span style={{ fontSize: "1.0625rem" }}>Dreamscape</span></a>
<a href="#room-8" style={{ display: "flex", flexDirection: "column", gap: "4px", minHeight: "64px", padding: "14px 16px 14px 0", borderTop: "1px solid #454c70", textDecoration: "none" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7ee8d2" }}>08 · The reveal</span><span style={{ fontSize: "1.0625rem" }}>Main stage</span></a>
</nav>
</section>

<section id="room-1" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#0b0d1c", color: "#f2f3f7", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "center" }}>
<div className="rise" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(4rem, 9vw, 8rem)", lineHeight: "0.8", color: "#7ee8d2" }}>01</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Arrival</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "clamp(2rem, 4.4vw, 3.4rem)", lineHeight: "1.02" }}>The aurora portal</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>A white fabric installation hangs from the ceiling and ripples down the corridor. Light washes across it in violet and teal, so guests walk in under an aurora.</p>
<dl style={{ margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #2a3050", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The light</dt><dd style={{ margin: "0" }}>Blue hour. A white room coloured only by light cast on its walls and floor.</dd></div>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #2a3050", borderBottom: "1px solid #2a3050", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The test</dt><dd style={{ margin: "0" }}>First impressions: the phone has not been handed over yet.</dd></div>
</dl>
<a className="btn-anim" href="#room-2" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 22px", border: "1px solid #f2f3f7", borderRadius: "999px", color: "#f2f3f7", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Next room <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
</div>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-start" }}>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/1b0a3c6fd39d53eb4223e2b9bf800eb3.jpg" alt="Render of a corridor with a rippling white ceiling installation lit pink, violet and teal" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Render</figcaption></figure>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/d73492a9d020438716f277c2aced7119.jpg" alt="Illustration of an aurora in green, teal and violet above dark water" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Concept artwork</figcaption></figure>
</div>
</section>

<section id="room-2" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#eef3f8", color: "#15161d", display: "flex", flexWrap: "wrap-reverse", gap: "40px 64px", alignItems: "center" }}>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-start" }}>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/939faab42a05721e0f13db5e265e7d0c.jpg" alt="Render of a rounded metallic plinth displaying four phones beneath a large key visual" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>Render</figcaption></figure>
</div>
<div className="rise" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(4rem, 9vw, 8rem)", lineHeight: "0.8", color: "#5a3fd0" }}>02</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4b4d59" }}>Phone display</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "clamp(2rem, 4.4vw, 3.4rem)", lineHeight: "1.02" }}>Collect your Reno15</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>A soft-edged plinth in brushed metal presents the series. Guests pick up a device here, and from this point on they are the photographers.</p>
<dl style={{ margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #c9c5bd", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>The light</dt><dd style={{ margin: "0" }}>Studio white. Even, bright and shadowless.</dd></div>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #c9c5bd", borderBottom: "1px solid #c9c5bd", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>The test</dt><dd style={{ margin: "0" }}>Product in hand: every guest receives a phone to shoot with for the night.</dd></div>
</dl>
<a className="btn-anim" href="#room-3" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 22px", border: "1px solid #15161d", borderRadius: "999px", color: "#15161d", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Next room <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
</div>
</section>

<section id="room-3" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#f1eef9", color: "#15161d", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "center" }}>
<div className="rise" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(4rem, 9vw, 8rem)", lineHeight: "0.8", color: "#5a3fd0" }}>03</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4b4d59" }}>Bright room 1</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "clamp(2rem, 4.4vw, 3.4rem)", lineHeight: "1.02" }}>Sky</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>A ceiling of light-emitting kinetic spheres rises and falls over mirrored walls, with fog rolling across the floor. Guests film themselves walking through clouds.</p>
<dl style={{ margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #c9c5bd", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>The light</dt><dd style={{ margin: "0" }}>Soft light from above, moving. Glowing spheres drift over a floor of fog.</dd></div>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #c9c5bd", borderBottom: "1px solid #c9c5bd", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>The test</dt><dd style={{ margin: "0" }}>4K HDR ultra-steady video, in a room that never holds still.</dd></div>
</dl>
<a className="btn-anim" href="#room-4" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 22px", border: "1px solid #15161d", borderRadius: "999px", color: "#15161d", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Next room <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
</div>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-start" }}>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/a415c60430b40da0bfd5a17bd951f499.jpg" alt="Render of a mirrored room with a ceiling covered in glowing white discs" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px", flex: "1 1 220px", minWidth: "0" }}><video src="/media/9f6a87f8d4ecf2be962f7fbe90b26822.mp4" poster="/media/posters/9f6a87f8d4ecf2be962f7fbe90b26822.jpg" aria-label="Clip inside the built room: glowing white spheres overhead and fog across the floor" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>Built</figcaption></figure>
</div>
</section>

<section id="room-4" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#f6ece8", color: "#15161d", display: "flex", flexWrap: "wrap-reverse", gap: "40px 64px", alignItems: "center" }}>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-start" }}>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/b701d3e44cfba3cf71530bbd160bd23a.jpg" alt="Render of a warm-lit room with clusters of tall iridescent crystals on either side of a doorway" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>Render</figcaption></figure>
</div>
<div className="rise" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(4rem, 9vw, 8rem)", lineHeight: "0.8", color: "#5a3fd0" }}>04</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4b4d59" }}>Bright room 2</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "clamp(2rem, 4.4vw, 3.4rem)", lineHeight: "1.02" }}>Crystalline</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>Tall crystal formations in vinyl-coated acrylic, 4.5 by 6 metres, throw pink, amber and blue light across the room. Every angle gives a different photograph.</p>
<dl style={{ margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #c9c5bd", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>The light</dt><dd style={{ margin: "0" }}>Refracted light. Colour split and scattered by iridescent surfaces.</dd></div>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #c9c5bd", borderBottom: "1px solid #c9c5bd", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>The test</dt><dd style={{ margin: "0" }}>AI flash photography: skin and colour held true against shifting reflections.</dd></div>
</dl>
<a className="btn-anim" href="#room-5" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 22px", border: "1px solid #15161d", borderRadius: "999px", color: "#15161d", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Next room <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
</div>
</section>

<section id="room-5" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#f3e7d6", color: "#15161d", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "center" }}>
<div className="rise" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(4rem, 9vw, 8rem)", lineHeight: "0.8", color: "#5a3fd0" }}>05</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4b4d59" }}>Bright room 3</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "clamp(2rem, 4.4vw, 3.4rem)", lineHeight: "1.02" }}>Landscape</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>The last bright room is a landscape Egypt knows: sand, rock and cactus against a sunset wall, 5 by 5 metres. It is the one room guests leave with a print in hand.</p>
<dl style={{ margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #c9c5bd", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>The light</dt><dd style={{ margin: "0" }}>Golden daylight. Warm, directional, long shadows.</dd></div>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #c9c5bd", borderBottom: "1px solid #c9c5bd", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>The test</dt><dd style={{ margin: "0" }}>AI Motion Photo Popout. An usher takes the shot and an instant printer hands it over.</dd></div>
</dl>
<a className="btn-anim" href="#room-6" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 22px", border: "1px solid #15161d", borderRadius: "999px", color: "#15161d", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Next room <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
</div>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-start" }}>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/a3b5fe5853a0bfef4de1f79601b0ff7f.jpg" alt="Render of a desert set with sand, boulders and tall cactus in front of a sunset-coloured wall" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>Render</figcaption></figure>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/35331bb70cc73d41f75a377e1a3a8d9e.jpg" alt="The built desert room: two guests posing among cactus and rocks under orange light, with the words AI Motion Photo Popout on the wall" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4b4d59" }}>Built</figcaption></figure>
</div>
</section>

<section id="room-6" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#030308", color: "#f2f3f7", display: "flex", flexWrap: "wrap-reverse", gap: "40px 64px", alignItems: "center" }}>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-start" }}>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/84925fcb31aa84442ffc7f75a824d252.jpg" alt="Render of a figure standing in a dark mirrored room filled with rows of glowing points of light" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Render</figcaption></figure>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/dd43a87e6b79bd6354bc7a94d1459a95.jpg" alt="The built dark room, with lines of blue light across the floor and a figure in silhouette" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Built</figcaption></figure>
</div>
<div className="rise" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(4rem, 9vw, 8rem)", lineHeight: "0.8", color: "#7ee8d2" }}>06</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Dark room</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "clamp(2rem, 4.4vw, 3.4rem)", lineHeight: "1.02" }}>Deep space</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>Light-filled strings hang between mirrors until the room has no visible edge. Guests stand inside a star field and photograph each other as silhouettes.</p>
<dl style={{ margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #2a3050", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The light</dt><dd style={{ margin: "0" }}>Almost none. Lines and points of light hanging in darkness.</dd></div>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #2a3050", borderBottom: "1px solid #2a3050", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The test</dt><dd style={{ margin: "0" }}>Low light: sharp portraits when the only source is the installation itself.</dd></div>
</dl>
<a className="btn-anim" href="#room-7" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 22px", border: "1px solid #f2f3f7", borderRadius: "999px", color: "#f2f3f7", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Next room <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
</div>
</section>

<section id="room-7" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#120a24", color: "#f2f3f7", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "center" }}>
<div className="rise" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(4rem, 9vw, 8rem)", lineHeight: "0.8", color: "#7ee8d2" }}>07</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Pop-up photo</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "clamp(2rem, 4.4vw, 3.4rem)", lineHeight: "1.02" }}>A planetary dreamscape</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>A carnival in space, from the first concept round: a rotating Ferris wheel, a crescent moon and clouds underfoot, designed around one photo mode.</p>
<dl style={{ margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #2a3050", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The light</dt><dd style={{ margin: "0" }}>Low light with motion. A slowly turning wheel against a night sky.</dd></div>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #2a3050", borderBottom: "1px solid #2a3050", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The test</dt><dd style={{ margin: "0" }}>Ultra-wide selfie: mirrored sides pull more of the scene into frame.</dd></div>
</dl>
<a className="btn-anim" href="#room-8" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 22px", border: "1px solid #f2f3f7", borderRadius: "999px", color: "#f2f3f7", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Next room <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
</div>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-start" }}>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/c190596a708427758691fd9fc946c444.jpg" alt="Purple line sketch of a Ferris wheel, planets and a crescent moon" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Concept sketch</figcaption></figure>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/9a33ef10ad82a33560c0a215ba62c9e9.jpg" alt="Render of a white Ferris wheel, crescent moon and clouds on a starry set" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Concept render</figcaption></figure>
</div>
</section>

<section id="room-8" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#06101c", color: "#f2f3f7", display: "flex", flexWrap: "wrap-reverse", gap: "40px 64px", alignItems: "center" }}>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-start" }}>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/53cd700c662fe33c2a3d21e4f7b919ee.jpg" alt="Render of the main stage: a semicircle of tall screens around a round stage and curved seating" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Render</figcaption></figure>
<figure style={{ flex: "1 1 280px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ overflow: "hidden" }}><img decoding="async" className="zoom" src="/media/d9c5e672a78bd672b5e64820c388c460.jpg" alt="The launch in progress, with beams of light over a full audience facing the screens" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Built</figcaption></figure>
</div>
<div className="rise" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(4rem, 9vw, 8rem)", lineHeight: "0.8", color: "#7ee8d2" }}>08</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>The reveal</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", letterSpacing: "-0.01em", fontWeight: "300", fontSize: "clamp(2rem, 4.4vw, 3.4rem)", lineHeight: "1.02" }}>Main stage</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>The route ends where the launch begins. A curved stage wrapped in tall screens, flanked by two more, so the aurora surrounds the audience.</p>
<dl style={{ margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #2a3050", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The light</dt><dd style={{ margin: "0" }}>Stage light. Beams, immersive screens and a room of 400 seats.</dd></div>
<div style={{ display: "flex", gap: "16px", borderTop: "1px solid #2a3050", borderBottom: "1px solid #2a3050", padding: "12px 0" }}><dt style={{ minWidth: "110px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The test</dt><dd style={{ margin: "0" }}>The reveal itself, on a stage one metre high drawn as a single smooth curve.</dd></div>
</dl>

</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#0c0f1e", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Behind the scenes · The site</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(2.2rem, 5vw, 4.2rem)", lineHeight: "1.02" }}>The shell we started with</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Before the rooms there was an empty unit: bare floor, a low ceiling and someone else&#39;s leftover counter. Every wall of light was built inside it.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px", alignItems: "start" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/9ae502d7b3571ca87f985559a80ec6ca.jpg" alt="The empty venue before the build: a bare concrete floor, low ceiling and an old reception counter" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Before</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px", maxWidth: "360px" }}><video src="/media/8c5ad18a0d472b583385ad9869a0da20.mp4" poster="/media/posters/8c5ad18a0d472b583385ad9869a0da20.jpg" aria-label="A guest standing among vertical tubes of blue light in a mirrored room" autoPlay={true} muted={true} loop={true} playsInline={true} style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>After · A room of light</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#0c0f1e", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Behind the scenes · The stage in three stages</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-outfit), var(--font-inter), sans-serif", fontWeight: "200", letterSpacing: "-0.01em", fontSize: "clamp(2.2rem, 5vw, 4.2rem)", lineHeight: "1.02" }}>From clay model to opening night</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/0e6a071bc611d76ccacd5a2785732a37.jpg" alt="White massing model of the stage and seating" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>1 · Massing model</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/cec3918ac803514d29ba58475e138456.jpg" alt="Render looking down the hall toward the stage between two large screens" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>2 · Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/40bda55cfbb53f05a35abf042d0120fb.mp4" poster="/media/posters/40bda55cfbb53f05a35abf042d0120fb.jpg" aria-label="Clip of the launch with light beams sweeping over the audience" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>3 · Built</figcaption></figure>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<h3 style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Film</h3>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px", maxWidth: "820px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/89980d0b00a5eaecfe77dd2b21b9ba98.mp4" autoPlay={true} muted={true} loop={true} playsInline={true} poster="/media/posters/89980d0b00a5eaecfe77dd2b21b9ba98.jpg" aria-label="Event reel from the launch night" controls={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>The event reel</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/fedbe21bfb6b588e3178fd9149d78dd4.mp4" autoPlay={true} muted={true} loop={true} playsInline={true} poster="/media/posters/fedbe21bfb6b588e3178fd9149d78dd4.jpg" aria-label="Walkthrough clip moving from the desert room into the dark rooms" controls={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9aec0" }}>Walking the route</figcaption></figure>
</div>
</div>
</section>

<Link href="/work/youtube-creator-collective" style={{ display: "block", textDecoration: "none", padding: "clamp(56px, 8vw, 96px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #232842" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9aec0" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.6rem, 7vw, 6rem)", lineHeight: "1" }}>YouTube Creator Collective</p>
</Link>

</div>
  );
}
