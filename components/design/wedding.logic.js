// Behaviour for the Wedding page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class WeddingLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var e = s.el || 0;
var data = [
{ label: 'Dance floor', note: 'The pattern was drawn as one square, then scaled to the room so the starburst lands in the centre of the floor.', stages: [['/media/a6f9352cbede824d2dba425a77b1a276.jpg', 'Drawn', 'The hand-drawn tile pattern'], ['/media/80e6d72f02adbe40e04e60774b13316c.jpg', 'Rendered', 'Render of the dance floor in front of the stage'], ['/media/748d925652835795c8dd51eada5cf215.jpg', 'Built', 'The printed dance floor on the terrace']] },
{ label: 'Bar', note: 'A round bar under a floating canopy, with the monogram between two starbursts.', stages: [['/media/8c1e4912513350abdbf41b0ba6201d63.jpg', 'Rendered', 'Render of the round bar with a canopy and a painted totem at its centre'], ['/media/27dce9c8d522eb1baec70c226f6f75c9.jpg', 'Built', 'The round bar on the day with the monogram on its base']] },
{ label: 'Arches and totems', note: 'Each arch frames a totem of stacked, painted forms behind sheer curtains.', stages: [['/media/4977507f0b53fcb3438fcd0a5bb010dc.jpg', 'Rendered', 'Render of a long table in front of arches with totems'], ['/media/6390e53d60b1bac85da8009e69581592.jpg', 'Built', 'A built arch with a painted totem beside a set table']] },
{ label: 'Invitation', note: 'The fountain and the flowers were sketched first, then painted.', stages: [['/media/b6690e5c21ca00afe607bb52a67e3218.jpg', 'Sketched', 'Sketch of the invitation illustration'], ['/media/4ca4225f89828859324c8d1759e0c1e8.jpg', 'Painted', 'Final painted invitation illustration']] }
];
var VW = [["/media/b6690e5c21ca00afe607bb52a67e3218.jpg", "Invitation · Sketch", "Loose sketch of the full invitation: orchids above, handwritten names and details in the middle, a fountain between protea below"], ["/media/4ca4225f89828859324c8d1759e0c1e8.jpg", "Invitation · Final", "The painted invitation: orchids and palms, the couple's names and the date, and a fountain under a flowered arch between pink protea"], ["/media/7cc0eb000f1a5f5da719bcabc816f6ef.jpg", "Thank-you note", "Tall thank-you note with orchids, the date 10.04.26, the monogram and a handwritten Thank you"], ["/media/c9f7c72b189e73c8f041aaceda16f08b.jpg", "Printed tissue box", "Tissue box printed with the floral artwork and monogram"], ["/media/ce50ec52afc0f3c8908b72dfd854fd15.jpg", "On the table", "Place setting with a menu card and the monogram on a napkin beside wild flowers"]];
var lb = s.lb === undefined ? -1 : s.lb;
var z = s.z || 1;
var vGo = function (d) { var cur = (self.state || {}).lb; if (cur === undefined || cur < 0) { return; } self.setState({ lb: (cur + d + VW.length) % VW.length, z: 1 }); };
var vSet = function (nz) { nz = Math.max(1, Math.min(5, nz)); self.setState({ z: nz }); };
var vZoom = function (d) { vSet(((self.state || {}).z || 1) + d); };
var vShut = function () { if (self._kb) { document.removeEventListener('keydown', self._kb); self._kb = null; } self.setState({ lb: -1, z: 1 }); };
var vKey = function (ev) { var k = ev && ev.key; if (k === 'Escape') { vShut(); } else if (k === 'ArrowRight') { vGo(1); } else if (k === 'ArrowLeft') { vGo(-1); } else if (k === '+' || k === '=') { vZoom(0.5); } else if (k === '-') { vZoom(-0.5); } };
var vDist = function (ev) { var t = ev && ev.touches; if (!t || t.length < 2) { return 0; } var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY; return Math.sqrt(dx * dx + dy * dy); };
var vOpen = function (i) { return function () { if (!self._kb) { self._kb = vKey; document.addEventListener('keydown', self._kb); } self.setState({ lb: i, z: 1 }); }; };
return {
papers: VW.map(function (x, i) { return { src: x[0], cap: x[1], alt: x[2], label: 'Open ' + x[1], pos: i === 2 ? 'center top' : 'center', open: vOpen(i) }; }),
lbOpen: lb >= 0, lbSrc: lb >= 0 ? VW[lb][0] : VW[0][0], lbAlt: lb >= 0 ? VW[lb][2] : '', lbCap: lb >= 0 ? (VW[lb][1] + ' · ' + Math.round(z * 100) + '%') : '',
lbW: z > 1 ? (z * 100) + '%' : 'auto', lbH: 'auto', lbMaxW: z > 1 ? 'none' : '100%', lbMaxH: z > 1 ? 'none' : '100%',
lbClose: vShut, lbPrev: function () { vGo(-1); }, lbNext: function () { vGo(1); }, zIn: function () { vZoom(0.5); }, zOut: function () { vZoom(-0.5); }, lbKey: vKey,
pinchStart: function (ev) { var d = vDist(ev); if (d) { self._pd = d; self._pz = (self.state || {}).z || 1; } },
pinchMove: function (ev) { var d = vDist(ev); if (d && self._pd) { var nz = Math.max(1, Math.min(5, self._pz * d / self._pd)); if (Math.abs(nz - ((self.state || {}).z || 1)) > 0.04) { self.setState({ z: nz }); } } },
pinchEnd: function () { self._pd = 0; },
lbWheel: function (ev) { if (ev && ev.ctrlKey) { vZoom(ev.deltaY < 0 ? 0.25 : -0.25); } },
tabs: data.map(function (d, i) { var sel = i === e; return { label: d.label, pressed: sel ? 'true' : 'false', bg: sel ? '#22301f' : 'transparent', fg: sel ? '#f1f3ea' : '#22301f', pick: function () { self.setState({ el: i }); } }; }),
note: data[e].note,
stages: data[e].stages.map(function (g, i) { return { src: g[0], cap: (i + 1) + ' · ' + g[1], alt: g[2] }; })
};
}
}
