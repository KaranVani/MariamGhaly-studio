"use client";

import { Fragment } from "react";
import Link from "next/link";
import HomeMark from "@/components/HomeMark";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./inquiry.logic";
import "./inquiry.css";

/* eslint-disable @next/next/no-img-element */
export default function InquiryPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-inquiry" id="top" style={{ background: "#ece9e2", color: "#16150f", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

<header className="site-header" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "24px clamp(20px, 4vw, 56px)" }}>
<HomeMark />
<nav aria-label="Main" style={{ display: "flex", gap: "28px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
<Link href="/#work" style={{ textDecoration: "none", padding: "12px 0" }}>Work</Link>
<Link href="/gallery" style={{ textDecoration: "none", padding: "12px 0" }}>Gallery</Link>
<Link href="/#studio" style={{ textDecoration: "none", padding: "12px 0" }}>Studio</Link>
<Link href="/contact" style={{ textDecoration: "none", padding: "12px 0", borderBottom: "1px solid #16150f" }}>Inquire</Link>
</nav>
</header>

<section style={{ padding: "clamp(40px, 7vw, 96px) clamp(20px, 4vw, 56px) 40px", display: "flex", flexDirection: "column", gap: "20px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>Start a project</p>
<h1 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2.6rem, 8vw, 7rem)", lineHeight: "0.95" }}>Let&#39;s create a space <em style={{ fontStyle: "italic", color: "#8a4b2f" }}>with a story.</em></h1>
<p style={{ margin: "0", maxWidth: "620px", fontSize: "1.125rem" }}>Five short questions. Answer what you know and skip what you don&#39;t. At the end you get a clear brief to send, so the first reply can already be useful.</p>
</section>

<section style={{ padding: "0 clamp(20px, 4vw, 56px) clamp(56px, 8vw, 112px)", display: "flex", flexWrap: "wrap", gap: "48px 72px", alignItems: "flex-start" }}>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "36px" }}>
<fieldset style={{ margin: "0", padding: "28px 0 0", border: "0", borderTop: "1px solid #c9c4b8", display: "flex", flexDirection: "column", gap: "16px" }}>
<legend style={{ padding: "0", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>01</span><span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", letterSpacing: "-0.01em", fontWeight: "400", fontSize: "1.6rem" }}>What are you planning?</span></legend>
<div role="group" data-autocycle="off" aria-label="Kind of project" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
{(v.kinds || []).map((k: any, i_k: number) => (<Fragment key={i_k}>
<button className="btn-anim" type="button" onClick={k.pick} aria-pressed={k.pressed} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid #16150f", font: "600 0.75rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", background: k.bg, color: k.fg }}>{k.label}</button>
</Fragment>))}
</div>
</fieldset>
<fieldset style={{ margin: "0", padding: "28px 0 0", border: "0", borderTop: "1px solid #c9c4b8", display: "flex", flexDirection: "column", gap: "16px" }}>
<legend style={{ padding: "0", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>02</span><span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", letterSpacing: "-0.01em", fontWeight: "400", fontSize: "1.6rem" }}>What do you need from the studio?</span></legend>
<p style={{ margin: "0", color: "#5c574c" }}>Choose as many as apply.</p>
<div role="group" data-autocycle="off" aria-label="Services needed" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
{(v.needs || []).map((nd: any, i_nd: number) => (<Fragment key={i_nd}>
<button className="btn-anim" type="button" onClick={nd.pick} aria-pressed={nd.pressed} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid #16150f", font: "600 0.75rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", background: nd.bg, color: nd.fg }}>{nd.label}</button>
</Fragment>))}
</div>
</fieldset>
<fieldset style={{ margin: "0", padding: "28px 0 0", border: "0", borderTop: "1px solid #c9c4b8", display: "flex", flexDirection: "column", gap: "16px" }}>
<legend style={{ padding: "0", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>03</span><span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", letterSpacing: "-0.01em", fontWeight: "400", fontSize: "1.6rem" }}>When and where?</span></legend>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
<label style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1 1 240px", minWidth: "0" }}><span style={{ fontSize: "0.8rem", fontWeight: "600" }}>Date or month</span><input type="text" name="date" data-f="date" placeholder="e.g. March 2027" onChange={v.onField} style={{ width: "100%", boxSizing: "border-box", minHeight: "52px", padding: "12px 14px", border: "1px solid #16150f", borderRadius: "0", background: "#f6f4ee", color: "#16150f", fontSize: "1rem" }} /></label>
<label style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1 1 240px", minWidth: "0" }}><span style={{ fontSize: "0.8rem", fontWeight: "600" }}>City or venue</span><input type="text" name="place" data-f="place" placeholder="e.g. Cairo, hotel ballroom" onChange={v.onField} style={{ width: "100%", boxSizing: "border-box", minHeight: "52px", padding: "12px 14px", border: "1px solid #16150f", borderRadius: "0", background: "#f6f4ee", color: "#16150f", fontSize: "1rem" }} /></label>
<label style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1 1 240px", minWidth: "0" }}><span style={{ fontSize: "0.8rem", fontWeight: "600" }}>Guests or visitors</span><input type="text" name="guests" data-f="guests" placeholder="e.g. 300" onChange={v.onField} style={{ width: "100%", boxSizing: "border-box", minHeight: "52px", padding: "12px 14px", border: "1px solid #16150f", borderRadius: "0", background: "#f6f4ee", color: "#16150f", fontSize: "1rem" }} /></label>
</div>
</fieldset>
<fieldset style={{ margin: "0", padding: "28px 0 0", border: "0", borderTop: "1px solid #c9c4b8", display: "flex", flexDirection: "column", gap: "16px" }}>
<legend style={{ padding: "0", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>04</span><span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", letterSpacing: "-0.01em", fontWeight: "400", fontSize: "1.6rem" }}>Budget for design and build</span></legend>
<p style={{ margin: "0", color: "#5c574c" }}>Optional. A range is enough to shape the first ideas.</p>
<div role="group" data-autocycle="off" aria-label="Budget range" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
{(v.budgets || []).map((bg: any, i_bg: number) => (<Fragment key={i_bg}>
<button className="btn-anim" type="button" onClick={bg.pick} aria-pressed={bg.pressed} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid #16150f", font: "600 0.75rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", background: bg.bg, color: bg.fg }}>{bg.label}</button>
</Fragment>))}
</div>
</fieldset>
<fieldset style={{ margin: "0", padding: "28px 0 0", border: "0", borderTop: "1px solid #c9c4b8", display: "flex", flexDirection: "column", gap: "16px" }}>
<legend style={{ padding: "0", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>05</span><span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", letterSpacing: "-0.01em", fontWeight: "400", fontSize: "1.6rem" }}>About you</span></legend>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
<label style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1 1 240px", minWidth: "0" }}><span style={{ fontSize: "0.8rem", fontWeight: "600" }}>Your name</span><input type="text" name="name" data-f="name" autoComplete="name" placeholder="" onChange={v.onField} style={{ width: "100%", boxSizing: "border-box", minHeight: "52px", padding: "12px 14px", border: "1px solid #16150f", borderRadius: "0", background: "#f6f4ee", color: "#16150f", fontSize: "1rem" }} /></label>
<label style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1 1 240px", minWidth: "0" }}><span style={{ fontSize: "0.8rem", fontWeight: "600" }}>Company or agency</span><input type="text" name="company" data-f="company" autoComplete="organization" placeholder="" onChange={v.onField} style={{ width: "100%", boxSizing: "border-box", minHeight: "52px", padding: "12px 14px", border: "1px solid #16150f", borderRadius: "0", background: "#f6f4ee", color: "#16150f", fontSize: "1rem" }} /></label>
<label style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1 1 240px", minWidth: "0" }}><span style={{ fontSize: "0.8rem", fontWeight: "600" }}>Email</span><input type="email" name="email" data-f="email" autoComplete="email" placeholder="" onChange={v.onField} style={{ width: "100%", boxSizing: "border-box", minHeight: "52px", padding: "12px 14px", border: "1px solid #16150f", borderRadius: "0", background: "#f6f4ee", color: "#16150f", fontSize: "1rem" }} /></label>
</div>
<label style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontSize: "0.8rem", fontWeight: "600" }}>Anything else I should know</span><textarea name="note" data-f="note" rows={4} onChange={v.onField} style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", border: "1px solid #16150f", borderRadius: "0", background: "#f6f4ee", color: "#16150f", fontSize: "1rem", minHeight: "120px", resize: "vertical" }}></textarea></label>
</fieldset>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}><button className="btn-anim" type="button" onClick={v.build} style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 28px", borderRadius: "999px", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", cursor: "pointer", border: "0", background: "#16150f", color: "#ece9e2" }}>Preview my brief</button><span style={{ color: "#5c574c", fontSize: "0.9rem" }}>Nothing is sent until you press send.</span></div>
</div>
<aside aria-live="polite" style={{ flex: "1 1 320px", minWidth: "0", position: "sticky", top: "24px", background: "#e2ded5", padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#5c574c" }}>Your brief</p>
<p style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", letterSpacing: "-0.01em", fontWeight: "400", fontSize: "1.6rem", lineHeight: "1.2" }}>{v.briefTitle}</p>
<pre style={{ margin: "0", whiteSpace: "pre-wrap", font: "inherit", fontSize: "0.95rem" }}>{v.briefText}</pre>
<a className="btn-anim" href={v.mailto} style={{ alignItems: "center", minHeight: "52px", padding: "0 28px", borderRadius: "999px", font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", cursor: "pointer", alignSelf: "flex-start", background: "#8a4b2f", color: "#ffffff", display: v.sendDisplay }}>Send by email</a>
</aside>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#16150f", color: "#ece9e2", display: "flex", flexDirection: "column", gap: "36px" }}>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", letterSpacing: "-0.01em", fontSize: "clamp(2rem, 4.6vw, 3.8rem)", lineHeight: "1.04" }}>What happens next</h2>
<ol style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "28px 24px" }}>
<li style={{ borderTop: "1px solid #3a382f", paddingTop: "18px", display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.18em", color: "#b9b3a6" }}>01</span><strong style={{ fontFamily: "var(--font-fraunces), Georgia, serif", letterSpacing: "-0.01em", fontWeight: "400", fontSize: "1.5rem" }}>A reply</strong><span style={{ color: "#d9d4c8" }}>I read every brief myself and reply personally.</span></li>
<li style={{ borderTop: "1px solid #3a382f", paddingTop: "18px", display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.18em", color: "#b9b3a6" }}>02</span><strong style={{ fontFamily: "var(--font-fraunces), Georgia, serif", letterSpacing: "-0.01em", fontWeight: "400", fontSize: "1.5rem" }}>A call</strong><span style={{ color: "#d9d4c8" }}>Thirty minutes to understand the occasion, the audience and the space.</span></li>
<li style={{ borderTop: "1px solid #3a382f", paddingTop: "18px", display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontSize: "0.72rem", letterSpacing: "0.18em", color: "#b9b3a6" }}>03</span><strong style={{ fontFamily: "var(--font-fraunces), Georgia, serif", letterSpacing: "-0.01em", fontWeight: "400", fontSize: "1.5rem" }}>A proposal</strong><span style={{ color: "#d9d4c8" }}>Scope, timeline and fee, with first directions sketched by hand.</span></li>
</ol>
<p style={{ margin: "0", color: "#d9d4c8" }}>Prefer to write directly? <a href="mailto:mariammghaly@gmail.com" style={{ color: "#ece9e2" }}>mariammghaly@gmail.com</a> · Instagram <a href="https://www.instagram.com/mariamghalys/" target="_blank" rel="noopener noreferrer" style={{ color: "#ece9e2" }}>@mariamghalys</a></p>
</section>

<footer style={{ padding: "32px clamp(20px, 4vw, 56px)", borderTop: "1px solid #c9c4b8", display: "flex", flexWrap: "wrap", gap: "12px 32px", justifyContent: "space-between", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#5c574c" }}>
<span>Mariam Ghaly Studio · Cairo</span><a href="mailto:mariammghaly@gmail.com" style={{ padding: "8px 0" }}>mariammghaly@gmail.com</a><a href="https://www.instagram.com/mariamghalys/" target="_blank" rel="noopener noreferrer" style={{ padding: "8px 0" }}>@mariamghalys</a>
</footer>
</div>
  );
}
