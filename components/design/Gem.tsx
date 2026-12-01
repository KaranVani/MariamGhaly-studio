"use client";

import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./gem.logic";
import "./gem.css";

/* eslint-disable @next/next/no-img-element */
export default function GemPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-gem" style={{ background: "#efe7d8", color: "#1d1a14", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>04 · Cultural Design · Visual Storytelling · 2024–2026</p>
<img decoding="async" data-logo="1" src="/media/3b7a2b50f101f3f5ff759fe7a4ef6968.png" alt="Grand Egyptian Museum" style={{ alignSelf: "flex-start", height: "140px", width: "auto", maxWidth: "100%" }} />
<h1 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2.8rem, 9vw, 8.5rem)", lineHeight: "0.98" }}>Grand Egyptian <span style={{ color: "#a83f1c" }}>Museum</span></h1>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>One museum, four commissions. From a hackathon win to a photo booth in the Children&#39;s Museum and two family days on the plaza, each brief asked the same thing: make ancient Egypt feel close.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cbbfa8", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Human-centred</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cbbfa8", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Illustration</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #cbbfa8", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span></div>
</section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #cbbfa8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>Grand Egyptian Museum</dd></div>
<div style={{ borderTop: "1px solid #cbbfa8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>Location</dt><dd style={{ margin: "6px 0 0" }}>Giza, Egypt</dd></div>
<div style={{ borderTop: "1px solid #cbbfa8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>Years</dt><dd style={{ margin: "6px 0 0" }}>2024 to 2026</dd></div>
<div style={{ borderTop: "1px solid #cbbfa8", borderBottom: "1px solid #cbbfa8", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Concept · Illustration · Infographic design · Experience design</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>I approached the museum as a living cultural environment and not as a series of separate graphic tasks: a place where heritage, education, technology and the public meet.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>The work runs from AI-driven storytelling to hand-drawn panels for families. Each commission is staged below as its own project. Open one to see how it was made.</p>
</div>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px) clamp(40px, 6vw, 72px)", display: "flex", flexDirection: "column" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a", paddingBottom: "20px" }}>The commissions</p>
<article style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", alignItems: "center", padding: "clamp(40px, 6vw, 72px) 0", borderTop: "1px solid #cbbfa8" }}>
<div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: "0.85", color: "#a83f1c" }}>04.1</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>Hackathon · AI experience · December 2024</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)", lineHeight: "1.05" }}>AI Time Machine</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>A first-place concept that lets visitors meet Egyptian history face to face through AI.</p>
<Link className="btn-anim" href="/work/grand-egyptian-museum/ai-time-machine" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 24px", borderRadius: "999px", background: "#1d1a14", color: "#efe7d8", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Open project <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
</div>
<div style={{ flex: "1 1 340px", minWidth: "0" }}><div style={{ maxWidth: "320px", margin: "0 auto" }}><video src="/media/e7d52c51dbf98b3bf4510b63b7e3c318.mp4" autoPlay={true} muted={true} loop={true} playsInline={true} poster="/media/posters/e7d52c51dbf98b3bf4510b63b7e3c318.jpg" aria-label="Screen recording of the AI Time Machine prototype" controls={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video></div></div>
</article>
<article style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", alignItems: "center", padding: "clamp(40px, 6vw, 72px) 0", borderTop: "1px solid #cbbfa8" }}>
<div style={{ flex: "1 1 340px", minWidth: "0" }}><img decoding="async" src="/media/c0bce457f1a102a9d9f5a17de3fb91c8.jpg" alt="Photo booth kiosk with an illustrated screen inviting visitors to capture the moment" style={{ width: "100%", maxWidth: "380px", margin: "0 auto", aspectRatio: "9 / 16", objectFit: "cover" }} /></div>
<div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: "0.85", color: "#a83f1c" }}>04.2</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>Illustration · Interactive · 2025</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)", lineHeight: "1.05" }}>The Children&#39;s Museum Photo Booth</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>Hand-drawn frames of gods, wings and solar boats that children step inside, then take home as a print.</p>
<Link className="btn-anim" href="/work/grand-egyptian-museum/photo-booth" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 24px", borderRadius: "999px", background: "#1d1a14", color: "#efe7d8", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Open project <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
</div>
</article>
<article style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", alignItems: "center", padding: "clamp(40px, 6vw, 72px) 0", borderTop: "1px solid #cbbfa8" }}>
<div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: "0.85", color: "#a83f1c" }}>04.3</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>Infographic design · Family Day</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)", lineHeight: "1.05" }}>Shemu: The Harvest Season</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>Five panels and a set of stage scenes that explain the Nile, the harvest and the ancient table to families.</p>
<Link className="btn-anim" href="/work/grand-egyptian-museum/shemu-family-day" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 24px", borderRadius: "999px", background: "#1d1a14", color: "#efe7d8", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Open project <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
</div>
<div style={{ flex: "1 1 340px", minWidth: "0" }}><img decoding="async" src="/media/015b058e6169a6bf91c03e5f270245c7.jpg" alt="A printed infographic panel about the Nile standing on the museum plaza" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /></div>
</article>
<article style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", alignItems: "center", padding: "clamp(40px, 6vw, 72px) 0", borderTop: "1px solid #cbbfa8" }}>
<div style={{ flex: "1 1 340px", minWidth: "0" }}><img decoding="async" src="/media/c964952f1c83a817815eac5b51450551.jpg" alt="The Khayamiya poster: Arabic and English text with a watercolour of appliqué patterns and a hand stitching" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /></div>
<div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: "0.85", color: "#a83f1c" }}>04.4</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>Watercolour · Family Day · 2026</p>
<h3 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)", lineHeight: "1.05" }}>Culture and Craft</h3>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>Sixteen hand-painted posters on Egypt&#39;s living crafts, a zine for children, and a story painted for the stage.</p>
<Link className="btn-anim" href="/work/grand-egyptian-museum/culture-and-craft" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 24px", borderRadius: "999px", background: "#1d1a14", color: "#efe7d8", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>Open project <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
</div>
</article>
</section>

<Link href="/work/madaar-signing-ceremony" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #cbbfa8" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5e574a" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Madaar Signing Ceremony</p>
</Link>

</div>
  );
}
