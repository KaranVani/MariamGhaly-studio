"use client";

import { Fragment } from "react";
import Link from "next/link";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./gem-booth.logic";
import "./gem-booth.css";

/* eslint-disable @next/next/no-img-element */
export default function GemBoothPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-gem-booth" style={{ background: "#f4ecdb", color: "#22303c", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

<header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "28px clamp(20px, 4vw, 56px)" }}>
<Link href="/" style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "1.25rem", textDecoration: "none" }}>Mariam Ghaly Studio</Link>
<nav style={{ display: "flex", gap: "32px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
<Link href="/#work" style={{ textDecoration: "none", padding: "12px 0" }}>Work</Link>
<Link href="/#studio" style={{ textDecoration: "none", padding: "12px 0" }}>Studio</Link>
<Link href="/contact" style={{ textDecoration: "none", padding: "12px 0" }}>Contact</Link>
</nav>
</header>

<div style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><Link href="/work/grand-egyptian-museum" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>Grand Egyptian Museum · All commissions</Link></div>
<section id="top" style={{ padding: "clamp(48px, 8vw, 104px) clamp(20px, 4vw, 56px) 48px", display: "flex", flexDirection: "column", gap: "28px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55616b" }}>04.2 · Illustration · Interactive · Children&#39;s Museum</p>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 40px" }}>
<h1 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2.8rem, 9vw, 8rem)", lineHeight: "0.98" }}>The Photo <span style={{ color: "#2a668f" }}>Booth</span></h1>
<button type="button" onClick={v.catPoke} onMouseEnter={v.catPoke} aria-label="The museum cat. Tap to make her blink." style={{ flex: "none", border: "0", background: "none", padding: "0", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", marginBottom: "-6px" }}><img decoding="async" src={v.catSrc} alt="" style={{ height: "clamp(150px, 20vw, 290px)", width: "auto", transformOrigin: "50% 100%", animation: v.catAnim }} /><span style={{ fontSize: "0.68rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#55616b" }}>{v.catHint}</span></button>
</div>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>Children step up to the kiosk, choose a frame drawn from ancient Egypt, and walk away with a printed souvenir of themselves inside the story.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #d4c8ae", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18.5 3.5l2 2L11 15l-3 1 1-3z" /><path d="M7 16c-2 0-3 1.5-3 4 2.5 0 4-1 4-3" /></svg>Illustration</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #d4c8ae", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #d4c8ae", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>Human-centred</span></div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#ebe1cc", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55616b" }}>Try it</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Choose a frame, then print</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Turn on the camera, pick a frame, take your photo and print it. The photo never leaves your device.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
<div role="img" aria-label="Photo booth preview with the selected frame" style={{ flex: "0 1 340px", minWidth: "240px" }}><div style={{ position: "relative", width: "100%", maxWidth: "340px", aspectRatio: "9 / 16", background: "#d8ccb4", overflow: "hidden" }}>
<svg aria-hidden="true" viewBox="0 0 90 160" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", display: v.standDisplay }}><circle cx="45" cy="74" r="13" fill="#bfb199" /><path d="M18 160c0-28 10-44 27-44s27 16 27 44z" fill="#bfb199" /></svg>
<video id="booth-cam" aria-label="Live camera preview" autoPlay={true} muted={true} playsInline={true} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", transform: "scaleX(-1)", display: v.camDisplay }}></video>
<img decoding="async" src={v.photoSrc} alt="Your photo" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", display: v.photoDisplay }} />
<img decoding="async" src={v.frameSrc} alt={v.frameAlt} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none" }} />
<div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", display: v.countDisplay, alignItems: "center", justifyContent: "center", fontFamily: "var(--font-marcellus), Georgia, serif", fontSize: "7rem", color: "#ffffff", textShadow: "0 4px 24px rgba(0, 0, 0, 0.55)" }}>{v.count}</div>
</div>
</div>
<div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<div role="group" aria-label="Choose a frame" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
{(v.frames || []).map((f: any, i_f: number) => (<Fragment key={i_f}>
<button type="button" onClick={f.pick} aria-pressed={f.pressed} style={{ minHeight: "48px", padding: "0 20px", borderRadius: "999px", border: "1px solid #22303c", background: f.bg, color: f.fg, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>{f.label}</button>
</Fragment>))}
</div>
<p aria-live="polite" style={{ margin: "0", fontSize: "1.125rem", maxWidth: "460px" }}>{v.frameNote}</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
<button type="button" onClick={v.camAction} style={{ minHeight: "52px", padding: "0 24px", borderRadius: "999px", font: "600 0.85rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", border: "0", background: "#22303c", color: "#f4ecdb" }}>{v.camLabel}</button>
<label style={{ minHeight: "52px", padding: "0 24px", borderRadius: "999px", font: "600 0.85rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", position: "relative", display: "inline-flex", alignItems: "center", border: "1px solid #22303c", background: "transparent", color: "#22303c" }}>Upload a photo<input type="file" accept="image/*" capture="user" onChange={v.onFile} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", opacity: "0", cursor: "pointer" }} /></label>
</div>
<p aria-live="polite" style={{ margin: "0", fontSize: "0.95rem", color: "#55616b", maxWidth: "460px" }}>{v.camMsg}</p>
<button type="button" onClick={v.print} style={{ alignSelf: "flex-start", minHeight: "52px", padding: "0 28px", borderRadius: "999px", border: "0", background: "#2a668f", color: "#ffffff", font: "600 0.85rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>{v.printLabel}</button>
{v.printed ? (<>
<div className="printed" style={{ alignSelf: "flex-start", width: "220px", background: "#fbf8f0", padding: "14px 14px 18px", boxShadow: "0 10px 30px rgba(34, 48, 60, 0.25)", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ position: "relative", width: "100%", aspectRatio: "9 / 16", background: "#d8ccb4", overflow: "hidden" }}><svg aria-hidden="true" viewBox="0 0 90 160" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}><circle cx="45" cy="74" r="13" fill="#bfb199" /><path d="M18 160c0-28 10-44 27-44s27 16 27 44z" fill="#bfb199" /></svg><img decoding="async" src={v.photoSrc} alt="" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", display: v.photoDisplay }} /><img decoding="async" src={v.frameSrc} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain" }} /></div>
<p style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontSize: "0.95rem", color: "#22303c" }}>Children&#39;s Museum</p>
<p style={{ margin: "0", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>Grand Egyptian Museum · Your print</p>
</div>
</>) : null}
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55616b" }}>Behind the scenes</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Drawn by hand, built in layers</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Each frame began as a pencil outline, then was inked and coloured with room left in the middle for a child.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/2ec27ac3dd794347904aa412ddfc6ae0.jpg" alt="Pencil sketch of a frame with winged figures and a sun disc" style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>1 · Pencil sketch</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/619722a46e2fe08201dc8fbfd3909aac.png" alt="The finished frame in colour: a winged sun disc above, wings at the sides and lotus below" style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>2 · Final frame</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/c0bce457f1a102a9d9f5a17de3fb91c8.jpg" alt="The kiosk with its illustrated attract screen" style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>3 · On the kiosk</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/2b7ddeb82781ca432a3e7ffc0b51b17a.jpg" alt="The printed souvenir card with stamps and a handwritten name line" style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "contain", background: "#e9e4d8" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>4 · The print</figcaption></figure>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", alignItems: "center" }}><img decoding="async" src="/media/c91a29ae64525469000e034c26fbda58.webp" alt="Time-lapse of the sky frame being drawn: a pencil outline, then the deep blue body of the sky goddess, then her stars" style={{ flex: "0 1 260px", minWidth: "180px", maxWidth: "300px", height: "auto", background: "#ffffff" }} /><p style={{ flex: "1 1 280px", margin: "0", fontSize: "1.125rem", maxWidth: "520px" }}>The sky frame, drawn. Outline first, then the blue, then every star by hand.</p></div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55616b" }}>Character design</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>The cat, from pencil to screen</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>She started as a pencil sketch on dotted paper: big eyes, a long neck, an earring. The line was cleaned up on the tablet, then painted in soft grey with gold jewellery.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/1010f8fcdf21f06256b38c81a676ad76.jpg" alt="Pencil sketch of a seated cat with large eyes on dotted sketchbook paper" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>1 · Pencil</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/8c14bc1c6aee0116ec491497b2631493.jpg" alt="Clean line drawing of the cat on a tablet, with gold accents on the collar and earring" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>2 · Line</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/dd046a615485d331df5aede322535399.jpg" alt="The finished cat: grey with a large yellow eye, a gold earring, collar and tail rings" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "contain", background: "#fbf6ea" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>3 · Colour</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55616b" }}>In motion</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-marcellus), Georgia, serif", fontWeight: "400", letterSpacing: "0.01em", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>The frames are alive</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>On the kiosk nothing sits still. The cat blinks, the boat rocks on the water and the stars turn around whoever is standing inside.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "28px 20px", alignItems: "end" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}><div style={{ height: "clamp(260px, 30vw, 420px)", display: "flex", alignItems: "flex-end", justifyContent: "center" }}><img decoding="async" src="/media/c92f19543105cdd4efeb5ffe53692149.webp" alt="The museum cat blinking, her gold jewellery catching the light" style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>The museum cat, blinking</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}><div style={{ height: "clamp(260px, 30vw, 420px)", display: "flex", alignItems: "flex-end", justifyContent: "center" }}><img decoding="async" src="/media/d704314353e627a127ce4af93b93f9d2.webp" alt="Solar boat frame: the boat rocks on the water at the foot of the frame" style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>Solar boat frame</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}><div style={{ height: "clamp(260px, 30vw, 420px)", display: "flex", alignItems: "flex-end", justifyContent: "center" }}><img decoding="async" src="/media/621209cc806682d90a21a0df5ae0b2d2.webp" alt="The sky frame: stars twinkle around the opening" style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>The sky frame</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}><div style={{ height: "clamp(260px, 30vw, 420px)", display: "flex", alignItems: "flex-end", justifyContent: "center" }}><img decoding="async" src="/media/15eea5c63b7fc73d634a602e968fbf7e.webp" alt="Papyrus stems and lotus scrolls growing up the sides of a frame" style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} /></div><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#55616b" }}>Lotus frame, growing</figcaption></figure>
</div>

</section>

<Link href="/work/grand-egyptian-museum/shemu-family-day" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #d4c8ae" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#55616b" }}>Next commission</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>Shemu: The Harvest Season</p>
</Link>

</div>
  );
}
