// Behaviour for the Madaar page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class MadaarLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var e = s.el || 0;
var W = '#ffffff', D = '#191511';
var data = [
{ label: 'Gate', note: 'One long beam folds down to meet the floor. You walk under the crease.', stages: [['/media/cff57ed9bc95f34a29c9401efc1955de.jpg', 'Sketch', 'Sketch of a long folded gate with a small figure for scale', 'contain', W], ['/media/49f9c6bb3934619aae6a9fef64307f2a.jpg', 'Render', 'Render of the gate with a timber fin wall and a tree', 'cover', D], ['/media/088332b9fc2ed4044a2da574ea67fdb8.jpg', 'Built', 'The built gate at night as a line of warm light', 'cover', D]] },
{ label: 'Photo moment', note: 'The fold opens into a low landscape of niches, each one framing a project.', stages: [['/media/2157dc48efe94a7a65f1e4143acfcacd.jpg', 'Sketch', 'Sketch of the registration desk and a folded photo opportunity marked Azha', 'contain', W], ['/media/2b582c4916771b00492d7899fe57ecf7.jpg', 'Render', 'Render of the photo moment with a screen of sea and faceted mirror shards', 'cover', D], ['/media/76d201fa10af31b7a83184b61094ef18.jpg', 'Built', 'The built Azha niche with its water screen', 'cover', D]] },
{ label: 'Stage', note: 'Two folded wings hold the screen, so the signing happens inside the same geometry as the rest of the room.', stages: [['/media/3df4176842aa60de5457bf7c680277cc.jpg', 'Sketch', 'Sketch of a stage with a screen between two folded wings', 'contain', W], ['/media/f4c8c3664d5bff59a040e3888c9761c1.jpg', 'Render', 'Render of the stage glowing gold under the venue roof structure', 'cover', D], ['/media/945e9d0a80f6b1930aeac1e49c93d7b2.jpg', 'Built', 'The built stage during the dinner, edges lit, logos either side of the screen', 'cover', D]] },
{ label: 'Bar', note: 'A folded canopy over a faceted counter, with the light pattern cut into the back wall.', stages: [['/media/a4e95f106857e182e71eb49df81a9d5b.jpg', 'Sketch', 'Sketch of a bar under a folded canopy with stools', 'contain', W], ['/media/ecbc56aabbd36c30c4d3bfa49da69a1d.jpg', 'Render', 'Render of the bar with triangular light lines on the back wall', 'cover', D]] }
];
return {
tabs: data.map(function (d, i) { var sel = i === e; return { label: d.label, pressed: sel ? 'true' : 'false', bg: sel ? '#e0a93f' : 'transparent', fg: sel ? '#0f0d0b' : '#f1e6d2', pick: function () { self.setState({ el: i }); } }; }),
note: data[e].note,
stages: data[e].stages.map(function (g, i) { return { src: g[0], cap: (i + 1) + ' · ' + g[1], alt: g[2], fit: g[3], bg: g[4] }; })
};
}
}
