"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./home.logic";
import "./home.css";

/* eslint-disable @next/next/no-img-element */

// Clients and collaborators. Files are trimmed to their edges, so sizing by
// aspect ratio gives every mark about the same visual weight in the grid.
// `ink`: white-on-dark marks that stay in ink on hover instead of showing colour.
const CLIENT_LOGOS: { name: string; file: string; aspect: number; scale?: number; ink?: boolean }[] = [
  { name: "Grand Egyptian Museum", file: "gem", aspect: 1.03 },
  { name: "VOX Cinemas", file: "vox", aspect: 0.64 },
  { name: "Marvel Studios", file: "marvel", aspect: 4.32 },
  { name: "KIA", file: "kia", aspect: 4.23 },
  { name: "OPPO", file: "oppo", aspect: 4.2 },
  { name: "Instagram", file: "instagram", aspect: 1, scale: 0.75 },
  { name: "YouTube", file: "youtube", aspect: 1.42, scale: 0.8 },
  { name: "DHL", file: "dhl", aspect: 7.06 },
  { name: "The Ritz-Carlton", file: "ritz", aspect: 0.66 },
  { name: "Madaar Developments", file: "madaar", aspect: 1.79 },
  { name: "Hassan Allam", file: "hassanallam", aspect: 2.82 },
  { name: "Arkas Line", file: "arkas", aspect: 3.85 },
  { name: "Mangos24", file: "mangos24", aspect: 2.75, ink: true },
  { name: "Revolve 360", file: "revolve360", aspect: 3.97, ink: true },
  { name: "Elite Productions by Gaber", file: "elite", aspect: 1.61, ink: true },
];

const logoHeight = (l: { aspect: number; scale?: number }) =>
  Math.round(Math.min(72, (66 / Math.sqrt(l.aspect)) * (l.scale ?? 1)));
export default function HomePage() {
  const v = useDesignLogic(Logic);
  // The 3D walkthrough only loads once a visitor asks for it.
  const [museumOpen, setMuseumOpen] = useState(false);
  return (
    <div className="pg-home" id="top" style={{ background: "#ece9e2", color: "#16150f", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

<header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "24px clamp(20px, 4vw, 56px)" }}>
<span className="home-mark-space" aria-hidden="true" />
<nav aria-label="Main" style={{ display: "flex", gap: "28px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
<Link href="/#work" style={{ textDecoration: "none", padding: "12px 0" }}>Work</Link>
<Link href="/gallery" style={{ textDecoration: "none", padding: "12px 0" }}>Gallery</Link>
<Link href="/#studio" style={{ textDecoration: "none", padding: "12px 0" }}>Studio</Link>
<Link href="/contact" style={{ textDecoration: "none", padding: "12px 0" }}>Inquire</Link>
</nav>
</header>

<section style={{ display: "flex", flexWrap: "wrap", minHeight: "min(86vh, 860px)" }}>
<div style={{ flex: "1 1 420px", background: "#16150f", color: "#ece9e2", padding: "clamp(40px, 6vw, 88px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "28px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9b3a6" }}>Spatial design studio · Cairo</p>
<h1 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2.6rem, 6.2vw, 5.6rem)", lineHeight: "0.98" }}>Spaces that make you move, look around and ask <em style={{ fontStyle: "italic", color: "#e3b08f" }}>how?</em></h1>
<p style={{ margin: "0", maxWidth: "520px", fontSize: "1.125rem", color: "#d9d4c8" }}>Launches, premieres, museums, weddings and gardens. Drawn by hand, resolved in 3D, delivered on site.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><a className="btn-anim" href="#work" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 28px", borderRadius: "999px", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", cursor: "pointer", background: "#ece9e2", color: "#16150f" }}>See the work</a><Link className="btn-anim" href="/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 28px", borderRadius: "999px", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", cursor: "pointer", border: "1px solid #ece9e2", color: "#ece9e2" }}>Start a project</Link></div>
</div>
<div className="hreel" role="img" aria-label="A changing reel of studio projects: a film premiere gate, a sliced car sculpture lit blue, a painted craft collage and a garden wedding at sunset" style={{ flex: "1.3 1 420px", position: "relative", minHeight: "420px", background: "#16150f" }}>
<img decoding="async" src="/media/9501b9a96ecbfa48fbab47e8b3c488c0.jpg" alt="" /><img decoding="async" src="/media/2ed248a752b858e0ca530e16963e1a0a.jpg" alt="" /><img decoding="async" src="/media/027273dc5642e7adb3fb632d93328366.jpg" alt="" /><img decoding="async" src="/media/9106857d9dc7dd447c8673a1dea8c34c.jpg" alt="" />
</div>
</section>

<section id="work" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "36px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>(01) · Work</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2rem, 4.6vw, 3.8rem)", lineHeight: "1.04" }}>What are you planning?</h2>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "640px" }}>Pick the kind of project and see the ones closest to yours.</p>
</div>
<div role="group" data-autocycle="off" aria-label="Filter projects by type" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
{(v.types || []).map((ty: any, i_ty: number) => (<Fragment key={i_ty}>
<button className="btn-anim" type="button" onClick={ty.pick} aria-pressed={ty.pressed} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid #16150f", font: "600 0.75rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", background: ty.bg, color: ty.fg }}>{ty.label} <span style={{ opacity: "0.6", marginLeft: "6px" }}>{ty.count}</span></button>
</Fragment>))}
</div>
<p aria-live="polite" style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>{v.shownText}</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "28px 20px" }}>
{(v.shown || []).map((pj: any) => (<Fragment key={pj.name}>
{pj.soon ? (
<div className="tile-soon" style={{ display: pj.hide ? "none" : "flex", flexDirection: "column", gap: "12px" }}>
<div role="img" aria-label={`${pj.name}, coming soon`} style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden", background: pj.soonBg, display: "flex", alignItems: "center", justifyContent: "center" }}>{pj.soonWord ? <span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "1.9rem", lineHeight: "1.1", color: "#ffffff", textAlign: "center", padding: "24px" }}>{pj.name}</span> : <img decoding="async" src={pj.soonLogo} alt="" style={pj.soonFit === "cover" ? { width: "100%", height: "100%", objectFit: "cover" } : pj.soonFit === "full" ? { width: "100%", height: "100%", objectFit: "contain" } : { width: "82%", height: "70%", objectFit: "contain", filter: pj.soonFilter }} />}</div>
<span style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#8a4b2f" }}>Coming soon</span>
</div>
) : (
<Link className="tile" href={pj.href} style={{ display: pj.hide ? "none" : "flex", flexDirection: "column", gap: "12px", textDecoration: "none" }}>
<div style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden", background: "#e2ded5" }}><img decoding="async" src={pj.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: pj.imgDisplay }} /><span className="tov" aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", boxSizing: "border-box", background: "rgba(12, 11, 8, 0.66)" }}><img decoding="async" src={pj.logo} alt="" style={{ display: pj.logoDisplay, width: "78%", height: "62%", objectFit: "contain", filter: pj.logoFilter }} /><span style={{ display: pj.wordDisplay, fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "1.7rem", lineHeight: "1.1", color: "#ffffff", textAlign: "center" }}>{pj.word}</span></span><span style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", display: pj.soonDisplay, alignItems: "center", justifyContent: "center", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#5c574c" }}>Page in progress</span></div>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "baseline" }}><span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "1.5rem", lineHeight: "1.15" }}>{pj.name}</span><span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", color: "#5c574c" }}>{pj.year}</span></div>
<span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a4b2f" }}>{pj.type}</span>
</Link>
)}
</Fragment>))}
</div>
</section>

<section id="studio" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#e2ded5", display: "flex", flexDirection: "column", gap: "32px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>(02) · Studio</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2rem, 4.6vw, 3.8rem)", lineHeight: "1.04" }}>We, as people, have the power to transform things</h2>
<p style={{ margin: "0", fontFamily: "var(--font-caveat), cursive", fontSize: "clamp(1.5rem, 2.6vw, 2rem)", lineHeight: "1.25", maxWidth: "700px" }}>&ldquo;As a creative it is hard to sum up my interests in two or three words, so I drew this instead.&rdquo;</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px 56px", alignItems: "center" }}>
<div style={{ flex: "1.5 1 440px", minWidth: "0", maxWidth: "820px" }}><svg role="group" aria-label="Hand-drawn diagram of four overlapping circles: Architecture, Art, Technology and Growing, with the skills that sit in each and in the overlaps" viewBox="0 0 720 580" style={{ width: "100%", height: "auto", overflow: "visible", fontFamily: "var(--font-caveat), 'Segoe Print', cursive", color: "#16150f" }}>
<defs><filter id="rg1" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="3" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="9" /></filter><filter id="rg2" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="11" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="9" /></filter><filter id="rg3" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="23" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="9" /></filter></defs>
<g className="vdrift vd0"><g className="vboil" role="button" tabIndex={0} aria-label="Architecture" aria-pressed={v.p_arch} onClick={v.pick_arch} onMouseEnter={v.pick_arch} onFocus={v.pick_arch} style={{ cursor: "pointer", outline: "none" }}><circle cx="250" cy="225" r="172" fill={`rgba(138,75,47, ${v.f_arch})`} stroke="#16150f" strokeWidth={v.w_arch} /><ellipse cx="253" cy="223" rx="167" ry="175" fill="none" stroke="#16150f" strokeWidth="0.9" opacity="0.55" transform="rotate(8 250 225)" /><ellipse cx="248" cy="228" rx="176" ry="168" fill="none" stroke="#16150f" strokeWidth="0.7" opacity="0.4" transform="rotate(-12 250 225)" /></g></g>
<g className="vdrift vd1"><g className="vboil" role="button" tabIndex={0} aria-label="Art" aria-pressed={v.p_art} onClick={v.pick_art} onMouseEnter={v.pick_art} onFocus={v.pick_art} style={{ cursor: "pointer", outline: "none" }}><circle cx="472" cy="200" r="160" fill={`rgba(193,146,52, ${v.f_art})`} stroke="#16150f" strokeWidth={v.w_art} /><ellipse cx="475" cy="198" rx="155" ry="163" fill="none" stroke="#16150f" strokeWidth="0.9" opacity="0.55" transform="rotate(25 472 200)" /><ellipse cx="470" cy="203" rx="164" ry="156" fill="none" stroke="#16150f" strokeWidth="0.7" opacity="0.4" transform="rotate(-3 472 200)" /></g></g>
<g className="vdrift vd2"><g className="vboil" role="button" tabIndex={0} aria-label="Technology" aria-pressed={v.p_tech} onClick={v.pick_tech} onMouseEnter={v.pick_tech} onFocus={v.pick_tech} style={{ cursor: "pointer", outline: "none" }}><circle cx="455" cy="398" r="112" fill={`rgba(47,92,138, ${v.f_tech})`} stroke="#16150f" strokeWidth={v.w_tech} /><ellipse cx="458" cy="396" rx="107" ry="115" fill="none" stroke="#16150f" strokeWidth="0.9" opacity="0.55" transform="rotate(42 455 398)" /><ellipse cx="453" cy="401" rx="116" ry="108" fill="none" stroke="#16150f" strokeWidth="0.7" opacity="0.4" transform="rotate(6 455 398)" /></g></g>
<g className="vdrift vd3"><g className="vboil" role="button" tabIndex={0} aria-label="Growing" aria-pressed={v.p_grow} onClick={v.pick_grow} onMouseEnter={v.pick_grow} onFocus={v.pick_grow} style={{ cursor: "pointer", outline: "none" }}><circle cx="268" cy="428" r="106" fill={`rgba(72,120,74, ${v.f_grow})`} stroke="#16150f" strokeWidth={v.w_grow} /><ellipse cx="271" cy="426" rx="101" ry="109" fill="none" stroke="#16150f" strokeWidth="0.9" opacity="0.55" transform="rotate(59 268 428)" /><ellipse cx="266" cy="431" rx="110" ry="102" fill="none" stroke="#16150f" strokeWidth="0.7" opacity="0.4" transform="rotate(15 268 428)" /></g></g>
<g style={{ pointerEvents: "none" }}>
<text x="118" y="84" fontSize="38" fontWeight="700" textAnchor="middle" fill="currentColor" transform="rotate(-24 118 84)">Architecture</text><text x="560" y="44" fontSize="40" fontWeight="700" textAnchor="middle" fill="currentColor" transform="rotate(-4 560 44)">Art</text><text x="628" y="440" fontSize="34" fontWeight="700" textAnchor="middle" fill="currentColor" transform="rotate(6 628 440)">Technology</text><text x="96" y="500" fontSize="36" fontWeight="700" textAnchor="middle" fill="currentColor" transform="rotate(-8 96 500)">Growing</text><text x="160" y="190" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">urban design</text><text x="178" y="238" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">environmental</text><text x="178" y="260" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">behaviour studies</text><text x="150" y="308" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">landscaping</text><text x="362" y="176" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">model making</text><text x="362" y="200" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">urban sketching</text><text x="500" y="118" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">origami</text><text x="556" y="166" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">painting</text><text x="540" y="214" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">calligraphy</text><text x="430" y="292" fontSize="24" fontWeight="700" textAnchor="middle" fill="#8a4b2f" transform="rotate(-6 430 292)">kinetic art</text><text x="486" y="378" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">Python</text><text x="500" y="408" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">Arduino</text><text x="478" y="438" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">JavaScript</text><text x="262" y="346" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor" transform="rotate(-8 262 346)">agriculture</text><text x="366" y="424" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">hydroponics</text><text x="366" y="448" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">urban farming</text><text x="228" y="440" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">planting</text><text x="232" y="472" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">caring practices</text><path d="M388 462 q10 30 2 58" fill="none" stroke="#16150f" strokeWidth="1.2" filter="url(#rg2)" /><path d="M383 512 l7 9 l8 -9" fill="none" stroke="#16150f" strokeWidth="1.2" /><text x="392" y="548" fontSize="22" fontWeight="400" textAnchor="middle" fill="currentColor">farming systems automation</text>
</g>
</svg></div>
<div aria-live="polite" style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>{v.vdKick}</p>
<p style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)", lineHeight: "1", color: v.vdColor }}>{v.vdName}</p>
<p style={{ margin: "0", fontSize: "1.125rem" }}>{v.vdText}</p>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>Where it shows up</p>
<div style={{ display: "flex", flexDirection: "column" }}>
{(v.vdLinks || []).map((vl: any, i_vl: number) => (<Fragment key={i_vl}>
<Link href={vl.href} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderTop: "1px solid #c9c4b8", textDecoration: "none", fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "1.25rem" }}><span>{vl.name}</span><span aria-hidden="true">&rarr;</span></Link>
</Fragment>))}
</div>
<div role="group" data-autocycle="off" aria-label="Choose a domain" style={{ display: "flex", flexWrap: "wrap", gap: "8px", paddingTop: "8px" }}>
{(v.vdChips || []).map((vc: any, i_vc: number) => (<Fragment key={i_vc}>
<button className="btn-anim" type="button" onClick={vc.pick} aria-pressed={vc.pressed} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "999px", border: "1px solid #16150f", background: vc.bg, color: vc.fg, font: "600 0.75rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>{vc.name}</button>
</Fragment>))}
</div>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#e2ded5", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>(04) · Clients and collaborators</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2rem, 4.6vw, 3.8rem)", lineHeight: "1.04" }}>People inspire people</h2>
</div>
<ul className="clgrid">
{CLIENT_LOGOS.map((l) => (
<li key={l.name}><img decoding="async" className={l.ink ? "clg clg-ink" : "clg"} src={`/media/logos/${l.file}.png`} alt={l.name} style={{ height: `${logoHeight(l)}px` }} /></li>
))}
</ul>
</section>

<section aria-labelledby="walkthrough-title" style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#1c1220", color: "#f3ede6", display: "flex", flexDirection: "column", gap: "32px" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px 48px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Step inside a project</p>
<h2 id="walkthrough-title" style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2rem, 4.6vw, 3.8rem)", lineHeight: "1.04" }}>Walk through <em style={{ fontStyle: "italic", color: "#ff7aa5" }}>50 Years of Yousra</em></h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#e0d6dc" }}>The pop-up museum, rebuilt in 3D from the drawings. Walk the route, stand in the 360° theatre and jump between the zones.</p>
</div>
<Link className="btn-anim" href="/work/50-years-of-yousra" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 28px", borderRadius: "999px", border: "1px solid #f3ede6", color: "#f3ede6", textDecoration: "none", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase" }}>See the project</Link>
</div>
<div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", maxHeight: "82vh", background: "#000", overflow: "hidden" }}>
{museumOpen ? (
<iframe src="/yousra-museum/index.html" title="50 Years of Yousra: 3D walkthrough of the museum" allow="fullscreen; autoplay" allowFullScreen style={{ position: "absolute", inset: "0", width: "100%", height: "100%", border: "0" }} />
) : (
<button type="button" className="museum-launch" onClick={() => setMuseumOpen(true)} aria-label="Load the 3D walkthrough of 50 Years of Yousra">
<img decoding="async" src="/media/yousra-walkthrough-preview.jpg" alt="" />
<span className="museum-launch__cta">Step inside the museum</span>
</button>
)}
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#16150f", color: "#ece9e2" }}><blockquote style={{ margin: "0", maxWidth: "1000px" }}><p style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(1.8rem, 4.2vw, 3.4rem)", lineHeight: "1.12" }}>&ldquo;Any utopian world needs a little bit of chaos. Change is creativity; it is going beyond something you&#39;ve always known.&rdquo;</p><footer style={{ marginTop: "22px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9b3a6" }}>Mariam Ghaly · from the BEAM thesis, 2024</footer></blockquote></section>

<section style={{ padding: "clamp(64px, 10vw, 140px) clamp(20px, 4vw, 56px)", background: "#16150f", color: "#ece9e2", display: "flex", flexDirection: "column", gap: "28px", alignItems: "flex-start" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2.4rem, 6vw, 5rem)", lineHeight: "1" }}>Have a date, a space or just an idea?</h2>
<p style={{ margin: "0", fontSize: "1.125rem", maxWidth: "520px", color: "#d9d4c8" }}>Tell me what you are planning. Five short questions, and you get a brief you can send.</p>
<Link className="btn-anim" href="/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 28px", borderRadius: "999px", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", cursor: "pointer", background: "#ece9e2", color: "#16150f" }}>Start a project</Link>
</section>

<footer style={{ padding: "32px clamp(20px, 4vw, 56px)", borderTop: "1px solid #c9c4b8", display: "flex", flexWrap: "wrap", gap: "12px 32px", justifyContent: "space-between", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#5c574c" }}>
<span>Mariam Ghaly Studio · Cairo</span><a href="mailto:mariammghaly@gmail.com" style={{ padding: "8px 0" }}>mariammghaly@gmail.com</a><a href="https://www.instagram.com/mariamghalys/" target="_blank" rel="noopener noreferrer" style={{ padding: "8px 0" }}>@mariamghalys</a>
</footer>
</div>
  );
}
