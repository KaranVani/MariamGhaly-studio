// Behaviour for the Barcelona page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class BarcelonaLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var e = s.el === undefined ? 2 : s.el;
var C = [
['I', 'Distortion of thought', 'Like a reflection on water, things are not always what they appear to be at first sight. A change in perspective can spark fresh ideas, so the form twists, fractures and curves to keep the light moving.', 'Explored', '/media/4ccf58437c191b88f003d0c3416ca553.png', 'A crumpled, faceted shell of clear acetate catching the light', 'One sheet of acetate, in a non-recurring water-bomb fold', '#d9dbdf'],
['II', 'Mimic and compose the landscape', 'The building as an orchestrator of movement, moulding the landscape until it seems to go on beyond its own walls. Interlaced hyperbolic forms, with sweeping wings that become the approach.', 'Explored', '/media/259fe2bf3847c1b8876c638470ddaf43.png', 'White paper model of interlaced sweeping ribbons spiralling around each other', 'Paper strips, bent and interlaced', '#2a2622'],
['III', 'A fluid mode, recurring but never the same', 'A repeated form that hides a different interior every time. It brings surprise, it can house any kind of expression, and it pays homage to the 200-metre chimney next door.', 'Selected', '/media/95494f38cc82901778c8c12b542f0e7e.png', 'White paper model of a grid of repeated tapering units, each opening to a different degree', 'Units oriented to a point of tension, unfolded, cut from paper and reassembled', '#2a2622']
];
var VW = [["/media/f86b6f4cfa65bd032df5501a111917a1.jpg", "Exploded axonometric", "Exploded axonometric drawing of the museum, its levels pulled apart vertically with the programme colour-coded"], ["/media/14573eea063c6e7e67c8953ace1db7ed.jpg", "Ground floor plan", "Ground floor plan of the museum set in landscaped public space"], ["/media/4c2773e09d41b90e4ebd70559d304a85.jpg", "Sections AA and BB", "Two long sections through the museum showing the stepped, folded roofline and the tall central hall"], ["/media/25bd4fa418edd3573bfd4c26e6e70b34.jpg", "Site, on the Mediterranean", "Aerial site drawing of the museum and the three chimneys between the city grid and the sea"]];
var lb = s.lb === undefined ? -1 : s.lb;
var z = s.z || 1;
var vGo = function (d) { var cur = (self.state || {}).lb; if (cur === undefined || cur < 0) { return; } self.setState({ lb: (cur + d + VW.length) % VW.length, z: 1 }); };
var vSet = function (nz) { nz = Math.max(1, Math.min(5, nz)); self.setState({ z: nz }); };
var vZoom = function (d) { vSet(((self.state || {}).z || 1) + d); };
var vShut = function () { if (self._kb) { document.removeEventListener('keydown', self._kb); self._kb = null; } self.setState({ lb: -1, z: 1 }); };
var vKey = function (ev) { var k = ev && ev.key; if (k === 'Escape') { vShut(); } else if (k === 'ArrowRight') { vGo(1); } else if (k === 'ArrowLeft') { vGo(-1); } else if (k === '+' || k === '=') { vZoom(0.5); } else if (k === '-') { vZoom(-0.5); } };
var vDist = function (ev) { var t = ev && ev.touches; if (!t || t.length < 2) { return 0; } var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY; return Math.sqrt(dx * dx + dy * dy); };
var vOpen = function (i) { return function () { if (!self._kb) { self._kb = vKey; document.addEventListener('keydown', self._kb); } self.setState({ lb: i, z: 1 }); }; };
var D = VW;
var c = C[e];
return {
tabs: C.map(function (x, i) { var on = i === e; return { label: 'Concept ' + x[0], pressed: on ? 'true' : 'false', bg: on ? '#2a2622' : 'transparent', fg: on ? '#f1eee8' : '#2a2622', pick: function () { self.setState({ el: i }); } }; }),
cTitle: c[1], note: c[2], cStatus: c[3] === 'Selected' ? 'Selected to develop' : 'Explored, then set aside', cColor: c[3] === 'Selected' ? '#b4573a' : '#6d665d', cImg: c[4], cAlt: c[5], cMade: c[6], cStage: c[7],
draws: D.map(function (x, i) { return { src: x[0], cap: x[1] + ' · tap to enlarge', alt: x[2], label: 'Enlarge ' + x[1], open: vOpen(i) }; }),
lbOpen: lb >= 0, lbSrc: lb >= 0 ? VW[lb][0] : VW[0][0], lbAlt: lb >= 0 ? VW[lb][2] : '', lbCap: lb >= 0 ? (VW[lb][1] + ' · ' + Math.round(z * 100) + '%') : '',
lbW: z > 1 ? (z * 100) + '%' : 'auto', lbH: 'auto', lbMaxW: z > 1 ? 'none' : '100%', lbMaxH: z > 1 ? 'none' : '100%',
lbClose: vShut, lbPrev: function () { vGo(-1); }, lbNext: function () { vGo(1); }, zIn: function () { vZoom(0.5); }, zOut: function () { vZoom(-0.5); }, lbKey: vKey,
pinchStart: function (ev) { var d = vDist(ev); if (d) { self._pd = d; self._pz = (self.state || {}).z || 1; } },
pinchMove: function (ev) { var d = vDist(ev); if (d && self._pd) { var nz = Math.max(1, Math.min(5, self._pz * d / self._pd)); if (Math.abs(nz - ((self.state || {}).z || 1)) > 0.04) { self.setState({ z: nz }); } } },
pinchEnd: function () { self._pd = 0; },
lbWheel: function (ev) { if (ev && ev.ctrlKey) { vZoom(ev.deltaY < 0 ? 0.25 : -0.25); } },
_end: 0
};
}
}
