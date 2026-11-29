// Behaviour for the Libya page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class LibyaLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var e = s.el || 0;
var data = [{"label": "Pre-flight", "kicker": "Anticipation", "world": "World 01 · History", "light": "14%", "note": "The journey begins outdoors, in a desert of origins. Before flight there was the horizon, and reading the earth came before reading the sky.", "img": ["/media/736502c8ea7aa8ee3b95dd94ff00d4c5.jpg", "Approach", "Sketch of the approach path", "contain", "#000000"]}, {"label": "Development", "kicker": "Exploration", "world": "World 01 · History", "light": "34%", "note": "Dream before engineering, then Libya as connector: trade routes become runways, and the principles of flight become things you can put your hands on.", "img": ["/media/6f778fa427c7d14d6446a9cca48f7dac.jpg", "Routes of trade", "Sketch of the routes of trade room", "contain", "#000000"]}, {"label": "Sonic boom", "kicker": "Breakthrough", "world": "World 02 · Transformation core", "light": "100%", "note": "The pivot of the whole museum. Space compresses, sound gathers, and then the barrier breaks. Around it, a cafe and a pause to re-orient.", "img": ["/media/5c4cfca34c5344ec91c5c3bb9c378ce0.jpg", "Wind tunnel, on the way in", "Sketch of the wind tunnel", "contain", "#000000"]}, {"label": "Turbulence", "kicker": "Tension", "world": "World 03 · Future", "light": "46%", "note": "After the rupture the path narrows and dims on purpose. Progress is not smooth, and the architecture says so before it straightens out again.", "img": ["/media/86c5050093843775a9f7e8bb2d1201e3.jpg", "Low, angular, held back", "Sketch of low angular forms", "contain", "#000000"]}, {"label": "Take off", "kicker": "Ascent", "world": "World 03 · Future", "light": "88%", "note": "An academy, a dome theatre, and then the climb: a sloped walkway, light and sound building, and a sudden release into open sky.", "img": ["/media/9fd35e5d9197bc71836e72b242990acb.jpg", "The building lifts", "Concept sketch of the building lifting into a cantilever", "contain", "#000000"]}];
var n = data.length;
var d = data[e];
return {
tabs: data.map(function (x, i) { var sel = i === e; return { label: x.label, pressed: sel ? 'true' : 'false', bg: sel ? '#f2f2f2' : 'transparent', fg: sel ? '#050505' : '#f2f2f2', pick: function () { self.setState({ el: i }); } }; }),
prev: function () { self.setState({ el: (e + n - 1) % n }); },
next: function () { self.setState({ el: (e + 1) % n }); },
count: 'Phase ' + (e + 1) + ' of ' + n,
kicker: d.kicker, note: d.note,
world: d.world, light: d.light, lightLabel: 'Light level ' + d.light,
imgSrc: d.img[0], imgCap: d.img[1], imgAlt: d.img[2], imgFit: d.img[3] || 'cover'
};
}
}
