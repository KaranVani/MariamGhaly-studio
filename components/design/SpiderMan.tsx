"use client";

import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./spider-man.logic";
import "./spider-man.css";

/* eslint-disable @next/next/no-img-element */
export default function SpiderManPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-spider-man" style={{ background: "#0a0c12", color: "#f2efe8", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>13 · Film Premiere · Creative Direction · Citywide Branding</p>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px" }}><img decoding="async" data-logo="1" src="/media/logos/marvel-on-dark.png" alt="Marvel Studios" style={{ height: "60px", width: "auto", maxWidth: "100%" }} /><img decoding="async" data-logo="1" src="/media/39c2cf7bcb0bef78464b20c6eb3adeec.png" alt="VOX Cinemas" style={{ height: "110px", width: "auto", maxWidth: "100%", filter: "brightness(0) invert(1)" }} /></div>
<h1 style={{ margin: "0", fontFamily: "var(--font-anton), Impact, sans-serif", fontWeight: "400", fontSize: "clamp(3.2rem, 10.5vw, 10rem)", lineHeight: "0.92", textTransform: "uppercase", letterSpacing: "0.005em" }}>Spider-Man <span style={{ color: "#ff4d4d" }}>Brand New</span> <span style={{ color: "#6f9bff" }}>Day</span></h1>
<p style={{ margin: "0", maxWidth: "640px", fontSize: "1.25rem", lineHeight: "1.55", color: "#d9d6cf" }}>A premiere designed as a city mid-transformation. From the gate on the plaza to the lanyard around a guest's neck, every touchpoint shifts between the familiar and the unstable.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
<span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #3a4054", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>
Experiential design</span>
<span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #3a4054", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>
Artistic direction</span>
</div>
</section>

<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "4px" }}><img decoding="async" src="/media/9501b9a96ecbfa48fbab47e8b3c488c0.jpg" alt="The built entrance gate: red and black spider legs arching over a red carpet outside the cinema" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><img decoding="async" src="/media/4aa6180b51e3fbed56d9aac8b41f14dc.jpg" alt="The double exposure wall on the plaza in daylight, red and blue artwork overlapping along a red carpet" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><img decoding="async" src="/media/e3e2b54ec2dff547c347684aaf1bc680.jpg" alt="The curved media wall with an inverted skyline, seen from the red carpet" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /></div><p style={{ margin: "0", padding: "12px clamp(20px, 4vw, 56px) 0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>Premiere night, as built</p>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #262b3a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>VOX Cinemas</dd></div>
<div style={{ borderTop: "1px solid #262b3a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Agency</dt><dd style={{ margin: "6px 0 0" }}>Mangos24</dd></div>
<div style={{ borderTop: "1px solid #262b3a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Production house</dt><dd style={{ margin: "6px 0 0" }}>Elite by Gaber</dd></div>
<div style={{ borderTop: "1px solid #262b3a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Venue</dt><dd style={{ margin: "6px 0 0" }}>VOX Cinemas plaza, City Centre Almaza, Cairo</dd></div>
<div style={{ borderTop: "1px solid #262b3a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Partners</dt><dd style={{ margin: "6px 0 0" }}>BMW · Vodafone RED</dd></div>
<div style={{ borderTop: "1px solid #262b3a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2026</dd></div>
<div style={{ borderTop: "1px solid #262b3a", borderBottom: "1px solid #262b3a", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Design concept · Creative direction · Citywide branding · Implementation supervision</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>The design direction translates the film's central tension into a full sensory environment: Spider-Man's powers destabilising, his identity forgotten. Rooted in the comics' street-level grit, every touchpoint moves between the known and the unstable.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.65", color: "#d9d6cf" }}>Newspaper clippings and red string. Broken architecture and hidden messages. Familiar emblems that glitch and transform. I carried the idea from the first sketch through renders, construction drawings and print files, then on to site, supervising the build with the agency and the production house.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", background: "#ffffff" }}><img decoding="async" src="/media/8ce06aac3264290db046956c49e85baf.svg" alt="VOX Cinemas" style={{ height: "46px", width: "auto" }} /></span>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px solid #4a5168" }}><img decoding="async" src="/media/logos/mangos24.png" alt="Mangos24" style={{ height: "27px", width: "auto", maxWidth: "120px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></span>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px solid #4a5168" }}><img decoding="async" src="/media/logos/elite.png" alt="Elite Productions by Gaber" style={{ height: "35px", width: "auto", maxWidth: "120px", objectFit: "contain", filter: "brightness(0) invert(1)" }} /></span>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#10131c", display: "flex", flexDirection: "column", gap: "56px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>The concept in one sentence</p>
<blockquote style={{ margin: "0", maxWidth: "1100px", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontStyle: "italic", fontSize: "clamp(1.8rem, 4.4vw, 3.6rem)", lineHeight: "1.12" }}>"Spider-Man's powers are evolving beyond his control, and so is his world."</blockquote>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "32px" }}>
<div style={{ borderTop: "2px solid #ff4d4d", paddingTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
<span style={{ fontFamily: "var(--font-anton), Impact, sans-serif", fontSize: "2rem", color: "#ff4d4d" }}>I</span>
<h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>Transformation and mutation</h3>
<p style={{ margin: "0", color: "#c9c6bf" }}>Evolving powers, unstable identity. Surfaces glitch, emblems morph, nothing holds still.</p>
</div>
<div style={{ borderTop: "2px solid #f2efe8", paddingTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
<span style={{ fontFamily: "var(--font-anton), Impact, sans-serif", fontSize: "2rem" }}>II</span>
<h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>Street-level origin</h3>
<p style={{ margin: "0", color: "#c9c6bf" }}>Back to the comics, the city and the myth. Newsprint, brick, fire escapes and red string.</p>
</div>
<div style={{ borderTop: "2px solid #6f9bff", paddingTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
<span style={{ fontFamily: "var(--font-anton), Impact, sans-serif", fontSize: "2rem", color: "#6f9bff" }}>III</span>
<h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>Duality and hidden truth</h3>
<p style={{ margin: "0", color: "#c9c6bf" }}>Red against blue, memory against forgetting. The wall below is where this pillar became physical.</p>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "36px" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Signature idea · The plaza wall</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-anton), Impact, sans-serif", fontWeight: "400", fontSize: "clamp(2.4rem, 6vw, 5rem)", lineHeight: "0.95", textTransform: "uppercase" }}>The double exposure wall</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#d9d6cf" }}>One printed wall, two stories. A red design and a blue design overlap on the same surface, and each colour of light or lens reveals a different message. This is the approved artwork. Try it.</p>
</div>
<div role="group" aria-label="Choose how to view the mural" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
<button className="btn-anim" type="button" onClick={v.setMix} aria-pressed={v.pressedMix} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #f2efe8", background: v.bgMix, color: v.fgMix, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>Naked eye</button>
<button className="btn-anim" type="button" onClick={v.setRed} aria-pressed={v.pressedRed} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #ff4d4d", background: v.bgRed, color: v.fgRed, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>Red lens</button>
<button className="btn-anim" type="button" onClick={v.setBlue} aria-pressed={v.pressedBlue} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #6f9bff", background: v.bgBlue, color: v.fgBlue, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>Blue lens</button>
</div>
</div>

<div style={{ position: "relative", width: "100%", aspectRatio: "15413 / 5315", background: "#05060a", overflow: "hidden" }}>
<img decoding="async" src="/media/057fa7c62521c68e8c1768ebe8c6b3fd.jpg" alt="The mural seen without a lens: red and blue artwork overlapping" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", opacity: v.opMix, transition: "opacity 0.6s ease" }} />
<img decoding="async" src="/media/9f526a31e7902ef8a4b392f90211f876.jpg" alt="The mural seen through the red lens" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", opacity: v.opRed, transition: "opacity 0.6s ease" }} />
<img decoding="async" src="/media/e544415509f78d662f53986aa11609ef.jpg" alt="The mural seen through the blue lens" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", opacity: v.opBlue, transition: "opacity 0.6s ease" }} />
</div>

<div aria-live="polite" style={{ minHeight: "72px" }}>
{v.isMix ? (<>
<p style={{ margin: "0", maxWidth: "820px", fontSize: "1.125rem" }}><strong>Naked eye.</strong> Without a lens the two prints merge into one abstract composition. Casual viewers see a mural. Lens holders see a message.</p>
</>) : null}
{v.isRed ? (<>
<p style={{ margin: "0", maxWidth: "820px", fontSize: "1.125rem" }}><strong style={{ color: "#ff4d4d" }}>Red lens.</strong> Peter's side of the story: sacrifice, responsibility, identity. The heroic quotes surface and the rest falls away.</p>
</>) : null}
{v.isBlue ? (<>
<p style={{ margin: "0", maxWidth: "820px", fontSize: "1.125rem" }}><strong style={{ color: "#6f9bff" }}>Blue lens.</strong> The other side of the transformation: control, mutation, power beyond limits. The darker, conflicted lines take over.</p>
</>) : null}
</div>

<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}><figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/d44bbb2295a238c2a98194915712d7ac.jpg" alt="Render of the double exposure wall on the plaza" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>1 · Rendered</figcaption></figure><figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/4aa6180b51e3fbed56d9aac8b41f14dc.jpg" alt="The printed wall installed along the red carpet in daylight" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>2 · Built, in daylight</figcaption></figure><figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/60935b12c64258a149c93d2f5a8f1b62.jpg" alt="The same wall at dusk under red stage light, with the red web layer glowing" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>3 · Built, under red light</figcaption></figure></div>
<p style={{ margin: "0", maxWidth: "820px", color: "#d9d6cf" }}>On the night, the event lighting did the lens's work. As the red wash came up, the wall changed in front of the crowd.</p>
<div style={{ background: "#10131c", padding: "32px", display: "flex", flexWrap: "wrap", gap: "24px 40px", alignItems: "flex-start" }}>
<img decoding="async" src="/media/091937952e15e5c8a30edfc01b1bc64c.jpg" alt="The die-cut viewfinder with one blue and one red lens" style={{ width: "180px", height: "180px", objectFit: "cover" }} />
<div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "14px" }}><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>How it works</h3>
<ol style={{ margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px", color: "#d9d6cf" }}>
<li>Two designs are printed on one surface, one in red ink and one in blue.</li>
<li>Every guest is handed a die-cut viewfinder shaped like the mask's eyes.</li>
<li>Each coloured filter cancels one layer and reveals the other.</li>
<li>The wall rewards the people who look closer, a hidden message system the films are known for.</li>
</ol></div>
</div>

</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#10131c", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Behind the scenes · The gate in four stages</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-anton), Impact, sans-serif", fontWeight: "400", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "0.95", textTransform: "uppercase" }}>It started as a drawing</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#d9d6cf" }}>Every structure went through the same four steps: a hand sketch, a render the client could approve, a dimensioned drawing the workshop could build from, and the real thing on site. This is the gate, 5 metres wide.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/85a5e4590fba61c9587d7ea19c851873.jpg" alt="Red and blue colour sketch of a gate formed by spider legs" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>1 · Sketch</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/a6ab911016c335dd75d5035a18056496.jpg" alt="Render of the red and black gate with a figure standing in the opening" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>2 · Render</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/b3bf59b6a3c5073c41dc7ddfebe970c4.jpg" alt="Construction drawing of the gate with dimensions, drawn as light lines on black" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "contain", background: "#000" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>3 · Construction drawing</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/9501b9a96ecbfa48fbab47e8b3c488c0.jpg" alt="The finished gate on the red carpet outside the cinema" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>4 · Built</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>The plaza, as built</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-anton), Impact, sans-serif", fontWeight: "400", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "0.95", textTransform: "uppercase" }}>From the street into his world</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#d9d6cf" }}>An open mall plaza, surveyed in daylight, drawn to scale and rebuilt as a red-carpet route.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/eb331e95aff04044b9f53c44f746ef8b.jpg" alt="The empty plaza seen from above in daylight, with palms and planters" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>Before · Site survey</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/6082564c82deefdcd5bc8bb160c571e4.jpg" alt="Plan of the plaza with the event layout overlaid, drawn as light lines on black" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", background: "#000" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>The layout, drawn to scale</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/dcd02dcad93562cb553432fc5d8e3a6e.jpg" alt="Bird's-eye render of the plaza with red carpet, seating and car display" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>The plan, rendered</figcaption></figure>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "32px 20px" }}>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/4851562f802aba2333bcb9598f6ff70a.jpg" alt="Render of the entrance tunnel lined with screens showing a red and blue web" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ff6b6b" }}>01 · Render</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>Transformation tunnel</h3><p style={{ margin: "0", color: "#c9c6bf" }}>Screens on both walls and a web of light: the passage from the mall into the premiere.</p></article>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/e3e2b54ec2dff547c347684aaf1bc680.jpg" alt="The curved media wall on the red carpet" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ff6b6b" }}>02 · Built</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>Media wall</h3><p style={{ margin: "0", color: "#c9c6bf" }}>A curved backdrop with the skyline hung upside down, and a spider emblem printed into the carpet.</p></article>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/f72d6985c91aafbd786b89373ccab32a.jpg" alt="A car displayed on a black platform in front of a curved screen" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ff6b6b" }}>03 · Built</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>Partner car platform</h3><p style={{ margin: "0", color: "#c9c6bf" }}>The partner vehicle on its own stage, tied into the plaza by the same carpet and graphics.</p></article>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/77ab6cf1daa1236eb199fdbe07b493bf.jpg" alt="Render of the 360 booth with a cut-out skyline around a round platform" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ff6b6b" }}>04 · Render</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>360° skyline booth</h3><p style={{ margin: "0", color: "#c9c6bf" }}>A laser-cut skyline rises around the guest as the camera orbits.</p></article>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/95612b7b900ba3b593500e03b4004032.jpg" alt="A small room painted red with white webs on the walls" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ff6b6b" }}>05 · Built</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>The red web booth</h3><p style={{ margin: "0", color: "#c9c6bf" }}>A fully red room with hand-drawn webs and a glowing ceiling light for the photo moment.</p></article>
<article style={{ display: "flex", flexDirection: "column", gap: "12px" }}><img decoding="async" src="/media/c9759e5f63f253b8fac78303050b52de.jpg" alt="The cinema sign wrapped in white web" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ff6b6b" }}>06 · Built</p><h3 style={{ margin: "0", fontSize: "1.125rem", fontWeight: "600" }}>The building, caught in a web</h3><p style={{ margin: "0", color: "#c9c6bf" }}>Web spun across the facade and the cinema sign, so the takeover starts before the carpet does.</p></article>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#10131c", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>The first proposal · Citywide</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-anton), Impact, sans-serif", fontWeight: "400", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "0.95", textTransform: "uppercase" }}>The city remembers first</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#d9d6cf" }}>The original pitch reached well beyond the plaza, onto streets, skies and malls across Cairo.</p>
</div>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/50b9b0661785a1ed8e686d671a39230c.jpg" alt="Drone show spelling the film title in red and blue lights above a crowd" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#a9adba" }}>Proposed: a drone show in four formations, ending on the film title.</figcaption></figure>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/fd45213bc27eede4e1d1352165f2cd1f.jpg" alt="Street stunt with a figure bursting through cracked pavement in front of a Cairo bus" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#a9adba" }}>Proposed: city stunts and anamorphic murals where footfall is highest.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/b8fc5b36d174d712f6555abb665d55c9.jpg" alt="Mall atrium with a figure resting in a web hammock strung between balconies" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#a9adba" }}>Proposed: webs strung across the mall atrium.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/813ad7fff7512bba4de48a282dd1dc37.jpg" alt="Newspaper stand stocked with themed front pages" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#a9adba" }}>Proposed: newspaper stands with collectible front pages.</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#10131c", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>On the night · Film</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-anton), Impact, sans-serif", fontWeight: "400", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "0.95", textTransform: "uppercase" }}>The plaza, in motion</h2>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "flex-start" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px", flex: "3 1 480px", minWidth: "0" }}><video src="/media/844bbf76b40437413f00a0dd7f82dc6f.mp4" autoPlay={true} muted={true} loop={true} playsInline={true} poster="/media/posters/844bbf76b40437413f00a0dd7f82dc6f.jpg" aria-label="Clip from the 360 booth, the camera orbiting a guest inside the cut-out skyline" controls={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>The 360° skyline booth</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px", flex: "1 1 220px", minWidth: "0", maxWidth: "340px" }}><video src="/media/d141de71acd1e9922bedbc581ff5cc46.mp4" autoPlay={true} muted={true} loop={true} playsInline={true} poster="/media/posters/d141de71acd1e9922bedbc581ff5cc46.jpg" aria-label="Vertical reel from premiere night" controls={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#a9adba" }}>Premiere night reel</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Guest collectibles · All zones</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-anton), Impact, sans-serif", fontWeight: "400", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "0.95", textTransform: "uppercase" }}>Every guest leaves with artefacts</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
<img decoding="async" src="/media/1b43e26922f6d75ed01e2dd2b8d03ad6.jpg" alt="Red collector's box opened to show its contents" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} />
<img decoding="async" src="/media/b75eef2fe4d9ce784744fb72dc5f4a45.jpg" alt="Sealed invitation styled as a confidential case file" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} />
<img decoding="async" src="/media/6b310be556b3a6b5c0bf461376cb6c79.jpg" alt="Front and back of the premiere ticket" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} />
<img decoding="async" src="/media/8f6311e183c12cf3b8f4f8021c9ab1d4.jpg" alt="A pile of the printed lanyards produced for the premiere" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} />
</div>
<p style={{ margin: "0", fontSize: "0.875rem", color: "#a9adba" }}>Invitations, tickets, lanyards, wristbands, stickers and the filter lens itself: each one a small design moment.</p>
</section>

<Link href="/work/kia-ev-launch-reveal" style={{ display: "block", textDecoration: "none", padding: "clamp(56px, 8vw, 96px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #262b3a" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a9adba" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.6rem, 7vw, 6rem)", lineHeight: "1" }}>KIA EV Launch</p>
</Link>

</div>
  );
}
