"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./arkas.logic";
import "./arkas.css";

/* eslint-disable @next/next/no-img-element */
export default function ArkasPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-arkas" style={{ background: "#f4f7fa", color: "#0d2340", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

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
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>12 · Exhibition booth · Promotion · 2025</p>
<img decoding="async" data-logo="1" src="/media/0eaeae40e4cf6b0c8e6d232940f3f759.png" alt="Arkas Line" style={{ alignSelf: "flex-start", height: "70px", width: "auto", maxWidth: "100%" }} />
<h1 style={{ margin: "0", fontFamily: "var(--font-dm-serif-display), Georgia, serif", fontWeight: "400", letterSpacing: "0", fontSize: "clamp(2.6rem, 8vw, 7.4rem)", lineHeight: "0.98" }}>Arkas <em style={{ color: "#1b63c6" }}>Booth</em></h1>
<p style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontStyle: "italic", fontWeight: "300", fontSize: "clamp(1.4rem, 2.6vw, 2.2rem)", lineHeight: "1.2" }}>One stand, three companies</p>
<p style={{ margin: "0", maxWidth: "680px", fontSize: "1.25rem", lineHeight: "1.55" }}>Arkas Line, Seaglory Shipping Agency Egypt and Finmar share a single footprint. Each needed its own front door. The stand gives every one of them a face, and one curve to hold them together.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #c9d5e2", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></svg>Technical</span><span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #c9d5e2", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>Experiential</span></div>
</section>

<div aria-hidden="true" style={{ overflow: "hidden", padding: "0 0 20px" }}><svg viewBox="0 0 1560 40" preserveAspectRatio="none" style={{ display: "block", width: "calc(100% + 120px)", height: "36px" }} className="wave"><path d="M0 20 q30 -18 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="#1b63c6" strokeWidth="2" /></svg></div>
<section style={{ padding: "0 clamp(20px, 4vw, 56px)" }}><img decoding="async" src="/media/4a84ffd1c970fea2c238e285f28e3629.jpg" alt="Render of the stand from the front: a curved white fascia reading Arkas Line over an open lounge with a timber-framed pergola on the right" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} /></section>

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #c9d5e2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>Arkas Line · Seaglory Shipping Agency Egypt · Finmar</dd></div>
<div style={{ borderTop: "1px solid #c9d5e2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>Exhibition</dt><dd style={{ margin: "6px 0 0" }}>Food Africa, Cairo</dd></div>
<div style={{ borderTop: "1px solid #c9d5e2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>Agency</dt><dd style={{ margin: "6px 0 0" }}>Revolve 360</dd></div>
<div style={{ borderTop: "1px solid #c9d5e2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2025</dd></div>
<div style={{ borderTop: "1px solid #c9d5e2", borderBottom: "1px solid #c9d5e2", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>My role</dt><dd style={{ margin: "6px 0 0" }}>Concept · Booth design · 3D visualisation · Site supervision</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>Three shipping companies, one island stand, open on every side. The brief could easily have become three small booths pushed together.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.6" }}>I drew one sweeping curve through the plan first, like a coastline. Everything else answers to it: the reception desks, the planters, the screen wall. Then each company takes one side of the island as its own elevation, so from any aisle you meet one clear name, and from inside you are always in the same room.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e5edf5", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>Plan</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-dm-serif-display), Georgia, serif", fontWeight: "400", letterSpacing: "0", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Sketch and plan</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>One curve runs through the plan and everything else answers to it.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/82e721de1569ebe2b00ef5bd5e700d68.jpg" alt="Hand-drawn isometric of the stand with the names Arkas, Seaglory and Finmar marked on three different sides and a ring canopy at the centre" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4f6379" }}>Sketch, with the three sides named</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/9845585a3e83d9f9afe3e24d834baf54.jpg" alt="Floor plan showing a sweeping curved partition, round cafe tables, planters and corner seating" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", background: "#ffffff" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4f6379" }}>Plan</figcaption></figure>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>Elevations</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-dm-serif-display), Georgia, serif", fontWeight: "400", letterSpacing: "0", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Three elevations</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>Choose a company to see its side of the stand.</p>
</div>
<div role="group" aria-label="Choose a company" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
{(v.tabs || []).map((tb: any, i_tb: number) => (<Fragment key={i_tb}>
<button className="btn-anim" type="button" onClick={tb.pick} aria-pressed={tb.pressed} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #0d2340", background: tb.bg, color: tb.fg, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>{tb.label}</button>
</Fragment>))}
</div>
<p aria-live="polite" style={{ margin: "0", maxWidth: "760px", fontSize: "1.25rem" }}>{v.note}</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
{(v.stages || []).map((sg: any, i_sg: number) => (<Fragment key={i_sg}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src={sg.src} alt={sg.alt} style={{ width: "100%", aspectRatio: "4 / 3", objectFit: sg.fit, background: sg.bg }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4f6379" }}>{sg.cap}</figcaption></figure>
</Fragment>))}
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 104px) clamp(20px, 4vw, 56px)", background: "#e5edf5", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "780px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>Inside</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-dm-serif-display), Georgia, serif", fontWeight: "400", letterSpacing: "0", fontSize: "clamp(2rem, 4.6vw, 3.6rem)", lineHeight: "1.04" }}>Inside the stand</h2>
<p style={{ margin: "0", fontSize: "1.125rem" }}>A back-lit wall map of the shipping routes sits behind the lounge, with a timber frame and planting facing the aisle.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/38ecc1137e87b899bd1206b3806bfd07.jpg" alt="Built stand interior: a glowing blue and white world map wall with route labels, planting and round tables in front" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4f6379" }}>The route map, built</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/8ccf936e8b38500191873ab9f8f47bc5.jpg" alt="The built stand from the aisle: a tall timber frame with a grid of white rods, planting at its base and the map wall beyond" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4f6379" }}>Timber frame and planting, from the aisle</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img decoding="async" src="/media/ff08017dd5ce369f9763d2ab8a220b3f.jpg" alt="Render of a ribbed blue-grey hospitality counter with shelves and planting behind" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#4f6379" }}>Hospitality counter, render</figcaption></figure>
</div>
</section>

<Link href="/work/dhl-ceo-facility-visit" style={{ display: "block", textDecoration: "none", padding: "clamp(48px, 7vw, 88px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #c9d5e2" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4f6379" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 6vw, 5rem)", lineHeight: "1" }}>DHL CEO Facility Visit</p>
</Link>

</div>
  );
}
