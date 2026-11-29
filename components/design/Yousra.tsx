"use client";

import { Fragment } from "react";
import Link from "next/link";
import { useDesignLogic } from "@/lib/design-logic";
import Logic from "./yousra.logic";
import "./yousra.css";

/* eslint-disable @next/next/no-img-element */
export default function YousraPage() {
  const v = useDesignLogic(Logic);
  return (
    <div className="pg-yousra" style={{ background: "#140d16", color: "#f3ede6", fontFamily: "var(--font-inter), system-ui, sans-serif", fontSize: "1rem", lineHeight: "1.6" }}>

<header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "28px clamp(20px, 4vw, 56px)" }}>
<Link href="/" style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "1.25rem", textDecoration: "none" }}>Mariam Ghaly Studio</Link>
<nav style={{ display: "flex", gap: "32px", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
<Link href="/#work" style={{ textDecoration: "none", padding: "12px 0" }}>Work</Link>
<Link href="/#studio" style={{ textDecoration: "none", padding: "12px 0" }}>Studio</Link>
<Link href="/contact" style={{ textDecoration: "none", padding: "12px 0" }}>Contact</Link>
</nav>
</header>

<section id="top" style={{ padding: "clamp(48px, 9vw, 120px) clamp(20px, 4vw, 56px) 48px", display: "flex", flexDirection: "column", gap: "28px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>01 · Pop-up Museum · Exhibition Design</p>
<img data-logo="1" src="/media/30c2dacb555e1c65c0a57f0e2a994040.png" alt="Instagram" style={{ alignSelf: "flex-start", height: "76px", width: "auto", maxWidth: "100%", filter: "brightness(0) invert(1)" }} />
<h1 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(3.2rem, 11vw, 10.5rem)", lineHeight: "0.92", letterSpacing: "-0.02em" }}>50 Years <em style={{ fontStyle: "italic", color: "#ff7aa8" }}>of</em> Yousra</h1>
<p style={{ margin: "0", maxWidth: "640px", fontSize: "1.25rem", lineHeight: "1.55", color: "#e0d6dc" }}>More than a retrospective. A living biography you walk through, where the floor plan itself is drawn from the logo of the platform that commissioned it.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
<span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #4b3850", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>
Experiential design</span>
<span style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid #4b3850", borderRadius: "999px", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3" /><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /></svg>
Human-centred journey</span>
</div>
</section>

<img src="/media/ce2f8c6dfe45fce1c2a489363b3fce05.jpg" alt="Render of the exhibition entrance with a portrait wall framed in deep blue and violet" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} />

<section style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)" }}>
<dl style={{ flex: "1 1 300px", margin: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "1px solid #3a2a3e", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Client</dt><dd style={{ margin: "6px 0 0" }}>Instagram / Meta</dd></div>
<div style={{ borderTop: "1px solid #3a2a3e", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Location</dt><dd style={{ margin: "6px 0 0" }}>El Gouna Film Festival, Egypt</dd></div>
<div style={{ borderTop: "1px solid #3a2a3e", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Year</dt><dd style={{ margin: "6px 0 0" }}>2025</dd></div>
<div style={{ borderTop: "1px solid #3a2a3e", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Curators</dt><dd style={{ margin: "6px 0 0" }}>Dr. Sara El Tonsi · Dr. Maher Dawoud</dd></div>
<div style={{ borderTop: "1px solid #3a2a3e", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Exhibition design</dt><dd style={{ margin: "6px 0 0" }}>Mariam Ghaly</dd></div>
<div style={{ borderTop: "1px solid #3a2a3e", borderBottom: "1px solid #3a2a3e", padding: "16px 0" }}><dt style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Executing architects</dt><dd style={{ margin: "6px 0 0" }}>Mariam Ghaly · Malak El Mokadem</dd></div>
</dl>
<div style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.6" }}>The exhibition marks five decades of Yousra's work, not as a museum display but as a living archive: a space to walk through her life, hear her voice, step into her roles and rediscover the cinema that shaped generations.</p>
<p style={{ margin: "0", fontSize: "1.125rem", lineHeight: "1.65", color: "#e0d6dc" }}>The brief came from Instagram, so I treated the platform as a portal instead of a sponsor. It became the thread of light that carries visitors through five sides of her: the actress, the singer, the TV icon, the goodwill ambassador and the human.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px dashed #5c4762", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b9aebb" }}>[Instagram logo]</span>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px dashed #5c4762", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b9aebb" }}>[Meta logo]</span>
<span style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: "150px", height: "64px", padding: "0 20px", border: "1px dashed #5c4762", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b9aebb" }}>[El Gouna Film Festival logo]</span>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#1c1220", display: "flex", flexWrap: "wrap", gap: "48px 64px", alignItems: "center" }}>
<div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
<div role="group" aria-label="Choose a stage of the plan" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
<button type="button" onClick={v.setSketch} aria-pressed={v.pressed0} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #f3ede6", background: v.bg0, color: v.fg0, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>1 · Sketch</button>
<button type="button" onClick={v.setRoute} aria-pressed={v.pressed1} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #f3ede6", background: v.bg1, color: v.fg1, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>2 · Route</button>
<button type="button" onClick={v.setPlan} aria-pressed={v.pressed2} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #f3ede6", background: v.bg2, color: v.fg2, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>3 · Zoning</button>
<button type="button" onClick={v.setModel} aria-pressed={v.pressed3} style={{ minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid #f3ede6", background: v.bg3, color: v.fg3, font: "600 0.8rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer" }}>4 · 3D model</button>
</div>
<div style={{ position: "relative", width: "100%", aspectRatio: "1 / 1", background: "#0b070c", overflow: "hidden" }}>
<img src="/media/7548f10518a5fe8b25da2482f916396b.jpg" alt="Hand-drawn zoning sketch of the exhibition, a rounded frame around a central circle" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", opacity: v.op0, transition: "opacity 0.8s ease" }} />
<img src="/media/e3f0f6ef4514c2ea71f7f9b79051a372.jpg" alt="Plan with the visitor route drawn as a gradient line that circles the frame and ends in a ring at the centre" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", opacity: v.op1, transition: "opacity 0.8s ease", background: "#fff" }} />
<img src="/media/84d34f447824168f53774f95a1ac9fcb.jpg" alt="Zoning plan naming each room, with the Immersive Insta Theater as a circle at the centre" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain", opacity: v.op2, transition: "opacity 0.8s ease" }} />
<div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px", padding: "32px", textAlign: "center", border: "1px dashed #5c4762", boxSizing: "border-box", background: "#0b070c", opacity: v.op3, transition: "opacity 0.8s ease" }}>
<svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#b9aebb" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z" /><path d="M12 12l8-4.500M12 12v9M12 12L4 7.5" /></svg>
<p style={{ margin: "0", fontSize: "0.8rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b9aebb" }}>[3D MODEL VIEW]</p>
<p style={{ margin: "0", maxWidth: "320px", fontSize: "0.875rem", color: "#b9aebb" }}>Export a top-down axonometric of the built model from Rhino, cropped square to match the plan.</p>
</div>
</div>
<p style={{ margin: "0", fontSize: "0.875rem", color: "#b9aebb" }}>Plays on its own, like a looping film. Pick a stage to hold it.</p>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>The big idea</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.4rem, 5.5vw, 4.6rem)", lineHeight: "1" }}>The plan <em style={{ fontStyle: "italic", color: "#ff7aa8" }}>is</em> the logo.</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#e0d6dc" }}>Seen from above, the museum takes the outline of the client's camera icon. That shape is not decoration. It is the route, drawn here in the brand's own gradient.</p>
<ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column" }}>
<li style={{ borderTop: "1px solid #3a2a3e", padding: "16px 0", display: "flex", gap: "20px" }}><span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "1.5rem", color: "#ff7aa8", minWidth: "28px" }}>a</span><span><strong>The rounded frame is the walk.</strong> Visitors circle the outer edge through the timeline, the immersive tunnel, the collage wall and the love letters.</span></li>
<li style={{ borderTop: "1px solid #3a2a3e", padding: "16px 0", display: "flex", gap: "20px" }}><span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "1.5rem", color: "#ff7aa8", minWidth: "28px" }}>b</span><span><strong>The lens is the destination.</strong> Every path bends toward the central ring, a 360° theatre playing a montage of her cinematic journey.</span></li>
<li style={{ borderTop: "1px solid #3a2a3e", borderBottom: "1px solid #3a2a3e", padding: "16px 0", display: "flex", gap: "20px" }}><span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "1.5rem", color: "#ff7aa8", minWidth: "28px" }}>c</span><span><strong>The corner rooms are the activations.</strong> Star on the Poster, Act with Yousra and the fashion room sit in the squared-off corner of the plan.</span></li>
</ol>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>The visitor journey · Eleven stops</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "1" }}>Circle the frame, arrive at the lens</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#e0d6dc" }}>Tap a zone on the plan to step into the room.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px 48px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 380px", maxWidth: "560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
<div role="group" aria-label="Floor plan. Choose a zone." style={{ position: "relative", background: "#ffffff", padding: "0", lineHeight: "0" }}>
<img src="/media/7993698749f4193248bdd97d4451872b.jpg" alt="Floor plan of the pop-up museum: a circular theatre at the centre with rooms arranged around it" style={{ width: "100%", height: "auto", display: "block" }} />
{(v.stops || []).map((stop: any, i_stop: number) => (<Fragment key={i_stop}>
<button type="button" onClick={stop.pick} aria-pressed={stop.pressed} aria-label={stop.aria} className="ypin" style={{ position: "absolute", left: stop.left, top: stop.top, transform: "translate(-50%, -50%)", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 12px 0 0", border: "0", borderRadius: "999px", background: stop.pbg, color: stop.pfg, font: "600 0.72rem var(--font-inter), system-ui, sans-serif", letterSpacing: "0.04em", lineHeight: "1.1", cursor: "pointer", zIndex: stop.z, whiteSpace: "nowrap" }}><span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "50%", background: stop.nbg, color: "#ffffff", fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "1rem" }}>{stop.num}</span><span style={{ display: stop.nameDisplay }}>{stop.name}</span></button>
</Fragment>))}
</div>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#b9aebb" }}>Tap a number on the plan</p>
</div>
<figure style={{ flex: "2 1 520px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<div style={{ width: "100%", aspectRatio: "16 / 10", background: "#0b070c" }}>
<img src={v.stopSrc} alt={v.stopAlt} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
</div>
<figcaption aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontSize: "1.75rem", lineHeight: "1.1" }}>{v.stopName}</span>
<span style={{ color: "#e0d6dc", maxWidth: "640px" }}>{v.stopNote}</span>
</figcaption>
</figure>
</div>
</section>

<section style={{ position: "relative", background: "#0b070c" }}>
<img src="/media/15aed15ef24888b4775ef82319a3b0d6.jpg" alt="Render of the circular theatre with a wraparound screen and a round seat at its centre" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} />
<div style={{ padding: "clamp(40px, 6vw, 80px) clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", gap: "24px 72px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>The centre of the lens</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "1" }}>Fifty years, in the round</h2>
</div>
<p style={{ flex: "1 1 420px", margin: "0", fontSize: "1.125rem", color: "#e0d6dc" }}>Where the camera's lens would be, the journey ends in a 360° montage room. Visitors sit at the centre while her films play on every side: the one place in the museum where you stop moving and she surrounds you.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>As built · El Gouna, 2025</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "1" }}>From render to room</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#e0d6dc" }}>The renders became walls, vitrines and fabric. These are from inside the finished museum.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/25b5b5c6a793680edc3835e743cd8045.jpg" alt="Glass entrance with a violet welcome panel and portrait" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#b9aebb" }}>The entrance, with the vision statement on glass.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/7c33d5f6ccc8a5d37e82b7bea468d017.jpg" alt="Wall covered edge to edge in a grid of portraits" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#b9aebb" }}>The collage wall: five decades of faces in one grid.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/a44b0e97caae69b2dafc5d5b5736f778.jpg" alt="Sheer white fabric panels printed with full-height portraits, under a glowing camera outline" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#b9aebb" }}>Printed fabric portraits, hung beneath the icon that shaped the plan.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/dc05f2ebb805a5e499e1ae8e7b093cc2.jpg" alt="Lit vitrine with a gold and black dress beside a large portrait and handwritten Arabic text" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#b9aebb" }}>Costume vitrines, each paired with her own handwriting.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/ed7bd59d7abbdefe201c1dea5a221116.jpg" alt="Red velvet gown embroidered in gold inside a glass case" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#b9aebb" }}>A gown from her wardrobe, lit like a relic.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/6c80e7fa5b57942967a3ebfc38cef16a.jpg" alt="Gold collar necklace displayed in a glass case" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#b9aebb" }}>Jewellery shown as museum objects.</figcaption></figure>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<h3 style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Film</h3>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/450a4b41c36db0b1730bcae7db4209c1.mp4" aria-label="Clip walking through the dark gallery past lit vitrines and the collage wall" controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b9aebb" }}>Walking the museum</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/d59ae1d7c31270315d36f0fa4742bab3.mp4" aria-label="Reel from the exhibition at the festival" controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b9aebb" }}>The exhibition reel</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><video src="/media/9ffa1f2f527560c5d28e8e024259cf98.mp4" aria-label="Short clip of the printed fabric portraits moving in the breeze" autoPlay={true} muted={true} loop={true} controls={true} playsInline={true} preload="metadata" style={{ display: "block", width: "100%", aspectRatio: "9 / 16", objectFit: "cover", background: "#000" }}></video><figcaption style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b9aebb" }}>Fabric portraits, moving</figcaption></figure>
</div>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", background: "#1c1220", display: "flex", flexDirection: "column", gap: "32px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Coming next · Interactive</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "1" }}>Walk the museum yourself</h2>
<p style={{ margin: "0", fontSize: "1.125rem", color: "#e0d6dc" }}>A 3D walkthrough in the browser. Drag to look around, tap the floor to move, and follow the glowing route from the entrance to the theatre.</p>
</div>
<div style={{ width: "100%", aspectRatio: "16 / 8", border: "1px dashed #5c4762", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px", padding: "24px", textAlign: "center" }}>
<svg aria-hidden="true" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#f3ede6" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M10 8.500l5.5 3.500L10 15.500z" /></svg>
<p style={{ margin: "0", fontSize: "0.8rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b9aebb" }}>[3D WALKTHROUGH VIEWER]</p>
<p style={{ margin: "0", maxWidth: "460px", fontSize: "0.875rem", color: "#b9aebb" }}>Needs the Rhino or Blender model exported as a web-ready file. A recorded fly-through can stand in until then.</p>
</div>
</section>

<section style={{ padding: "clamp(56px, 8vw, 112px) clamp(20px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Rooms in detail</p>
<h2 style={{ margin: "0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: "1" }}>Scent, sound, texture, light</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/fea2ca1497de8c100a74979e0c15235a.jpg" alt="Narrow mirrored hallway lined with projected film imagery" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#b9aebb" }}>"Visitors don't just watch. They inhabit her world."</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/b1004f0791bbbd51423042f5258f6214.jpg" alt="Dark room with a red gown on a mannequin and handwritten text glowing on the walls" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#b9aebb" }}>Fashion and finesse: a gown staged like a relic, with her own words on the wall.</figcaption></figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}><img src="/media/f235bdf1bc6c768e6d8db29a6a3b2186.jpg" alt="Tall translucent portrait panels standing in a darkened hall" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }} /><figcaption style={{ fontSize: "0.875rem", color: "#b9aebb" }}>The diva finale: printed fabric portraits you walk between.</figcaption></figure>
</div>
</section>

<Link href="/work/spider-man-brand-new-day-premiere" style={{ display: "block", textDecoration: "none", padding: "clamp(56px, 8vw, 96px) clamp(20px, 4vw, 56px)", borderTop: "1px solid #3a2a3e" }}>
<p style={{ margin: "0", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b9aebb" }}>Next project</p>
<p style={{ margin: "16px 0 0", fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: "300", fontSize: "clamp(2.6rem, 7vw, 6rem)", lineHeight: "1" }}>Spider-Man: Brand New Day</p>
</Link>

</div>
  );
}
