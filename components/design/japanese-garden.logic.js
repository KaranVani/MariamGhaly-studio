// Behaviour for the JapaneseGarden page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class JapaneseGardenLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var zi = s.zone || 0;
var data = [
{ name: 'Front display', note: 'The first view from the gate: blue ceramic pots, rocks and colour, with angel\u2019s trumpet as the feature.', box: ['58%', '1.8%', '30.1%', '15.6%'], src: '/media/cc224b86567f07b46ee32df5d021b55e.jpg', alt: 'Render of the entrance steps with a boulder, blue pot and flowering beds' },
{ name: 'Tea garden', note: 'Timber planks for sitting beneath the almond tree, beside the lotus pond.', box: ['15.5%', '16.7%', '30.1%', '23.9%'], src: '/media/e1bae73feee58ba22dc1d4429655ded9.jpg', alt: 'Render of the tea garden with a low water bowl, lantern and almond tree' },
{ name: 'Olive garden', note: 'The olive at the centre, with rocks used as seating, lanterns and the stone basin.', box: ['57.6%', '16.7%', '30.5%', '23.9%'], src: '/media/fcb34d0942ec35d3c3c0ca3fa56b4ab2.jpg', alt: 'Render of the olive garden with gravel, a timber bench and a stone lantern' },
{ name: 'Fencing', note: 'A green edge of bamboo and citrus in place of a wall.', box: ['79.7%', '39.8%', '10%', '30.8%'], src: '/media/f4535013d96d6aeb4fd037f672067baf.jpg', alt: 'Render of a row of citrus trees along the boundary wall' },
{ name: 'Back display', note: 'Contrasting gravels, rocks and lanterns, with a pop of colour.', box: ['34.9%', '89.7%', '30.1%', '9.1%'], src: '/media/83a22291c5a5d17f78554a0a26d47a4c.jpg', alt: 'Render of the back display' }
];
var d = data[zi];
return {
zones: data.map(function (x, i) { var sel = i === zi; return { num: String(i + 1), name: x.name, pressed: sel ? 'true' : 'false', bg: sel ? '#1e2a22' : 'transparent', fg: sel ? '#f3f1e8' : '#1e2a22', pick: function () { self.setState({ zone: i }); } }; }),
zl: d.box[0], zt: d.box[1], zw: d.box[2], zh: d.box[3], zn: String(zi + 1),
zoneNote: d.note, zoneSrc: d.src, zoneAlt: d.alt, planAlt: 'Site plan with the ' + d.name.toLowerCase() + ' highlighted'
};
}
}
