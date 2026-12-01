"use client";

import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./gem-time-machine.logic";
import "./gem-time-machine.css";

/* eslint-disable @next/next/no-img-element */
export default function GemTimeMachinePage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-gem-time-machine" style={{ background: "#0d1b26", color: "#f1ede4", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9b4bd" }}>04.1 · Hackathon · Interactive concept · AI experience</p>
<h1 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2.8rem, 9vw, 8.5rem)", lineHeight: "0.98" }}>AI Time <span style={{ color: "#ff9a52" }}>Machine</span></h1>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>What if a visitor could stand in front of a pharaoh and have the encounter answer back? A time-travel experience for the museum, built in a hackathon and awarded first place.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #263a49", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Technology</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #263a49", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #263a49", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Human-centred</span></div>
</section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", alignItems: "flex-start", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#12232f" }}>
<div style={{ flex: "0 1 340px", minWidth: "260px", margin: "0 auto" }}><video src="/media/4fd2409442cee727be555eff1754a7e7.mp4" poster="/media/posters/4fd2409442cee727be555eff1754a7e7.jpg" aria-label="Short run-through of the prototype: the time vortex, the visitor's face placed onto a colossal statue, and the result with a code to scan" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><p style={{ margin: "10px 0 0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9b4bd" }}>The working prototype</p></div>
<div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<div style={{ alignSelf: "flex-start", display: "flex", flexDirection: "column", gap: "4px", padding: "20px 24px", border: "1px solid #ff9a52" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#ff9a52" }}>First place</span><span style={{ fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "1.5rem" }}>GEM Hackathon 2024, 2nd edition</span><span style={{ fontSize: "0.875rem", color: "#a9b4bd" }}>Awarded 11 December 2024</span></div>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>The concept uses artificial intelligence to reimagine how people engage with a museum, bringing historical storytelling closer to a contemporary audience.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.65", color: "#d7dde2" }}>Visitors interact with Egyptian history in a personal, immersive and accessible format. The experience joins museum learning, AI tools and experience design into a bridge between heritage and future-facing technology.</p>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #263a49", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9b4bd" }}>Design</dt><dd style={{ margin: "6px 0 0" }}>Mariam Ghaly</dd></div>
<div style={{ borderTop: "1px solid #263a49", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9b4bd" }}>Coding and deployment</dt><dd style={{ margin: "6px 0 0" }}>Rodyna Amr · Momen El Hoshary · Kareem Sinbel · Ezzat Mohammed · Anas Ahmed · Alaa Khalaf · Yousef Nasr</dd></div>
<div style={{ borderTop: "1px solid #263a49", borderBottom: "1px solid #263a49", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9b4bd" }}>Team</dt><dd style={{ margin: "6px 0 0" }}>Hack 036, Nile University</dd></div>
</dl>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9b4bd" }}>The proposal</p><h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>The kiosk, and the first sketch of its screens</h2><p style={{ margin: "0", fontSize: "1.125rem" }}>What we pitched was a freestanding photo booth. Before any screen was designed I drew the whole flow on one page: screen saver, press, animation, timer, capture, code, and back to the start.</p></div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", alignItems: "center" }}>
<figure style={{ flex: "2 1 420px", minWidth: "0", maxWidth: "760px", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/d767e9f30779308dc86b55ff71df1835.png" alt="Hand-drawn flow of the kiosk screens, in white line: screen saver, pressed button, animation overlay, timer, picture captured, a code that pops up to be scanned, a reset button with thirty seconds to go back, and the website where the picture is downloaded and shared" style={{ width: "100%", height: "auto" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9b4bd" }}>The flow, drawn by hand</figcaption></figure>
<figure style={{ flex: "1 1 240px", minWidth: "200px", maxWidth: "320px", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/778fa5218cafd3504917ac801c86ec89.png" alt="The proposed photo booth kiosk: a tall black cabinet with a portrait screen reading Capture this moment now, and a camera" style={{ width: "100%", height: "auto" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9b4bd" }}>The booth, as proposed</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9b4bd" }}>What happened next</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>From a weekend prototype to the museum floor</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>The idea did not stop at the prize. Its illustrated, animated photo layer was developed further and installed in the Children&#39;s Museum as a photo booth.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "stretch" }}>
<div style={{ flex: "2 1 360px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "20px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", lineHeight: "1.15" }}>The same question, answered for children: how do you put yourself inside the story?</p>
<Link className="btn-anim" href="/work/grand-egyptian-museum/photo-booth" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "999px", background: "#ff9a52", color: "#0d1b26", textDecoration: "none", fontSize: "0.8rem", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase" }}>See the photo booth</Link>
</div>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<h3 style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9b4bd" }}>The team</h3>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/91db0f97766f2c3725f11ea0833520d8.jpg" alt="The team holding the first place cheque in the museum's great hall, in front of the colossus" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9b4bd" }}>First place, in the great hall</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/bea82caf634d54f1e4fdf0d080d1348a.jpg" alt="The team presenting the business model slide to the judges" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9b4bd" }}>The pitch to the judges</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/3d72100539418621b4ba91dc94e6509d.jpg" alt="A presenter on stage in front of a large screen showing the talking Ramses concept and polaroid prints" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9b4bd" }}>Telling the story on stage</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/dfce5704aaa9c0923960960211a85836.mp4" poster="/media/posters/dfce5704aaa9c0923960960211a85836.jpg" aria-label="Two team members testing the prototype on a laptop camera" autoPlay={true} muted={true} loop={true} playsInline={true} style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9b4bd" }}>Testing the prototype</figcaption></figure>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "center" }}>
<div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9b4bd" }}>What happened next</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>From a hackathon table to the tech stage</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>After the win, the team was invited to speak on the tech stage at RiseUp, held at the museum itself. We told the story of the hackathon and how the idea grew into a working photo booth, in front of some of the most important people in Egyptian tech.</p>
</div>
<figure style={{ flex: "1 1 360px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/a56292ce198c918ed159b309d6be0624.jpg" alt="Standing beside the large yellow RISE UP letters in front of the museum's glass pyramid entrance" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9b4bd" }}>RiseUp, at the Grand Egyptian Museum</figcaption></figure>
</div>
</section>

<Link href="/work/grand-egyptian-museum/photo-booth" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #263a49" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9b4bd" }}>Next commission</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>The Children&#39;s Museum Photo Booth</p>
</Link>

</div>
  );
}
