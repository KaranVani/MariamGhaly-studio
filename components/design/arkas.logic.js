// Behaviour for the Arkas page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class ArkasLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var e = s.el || 0;
var data = [{"label": "Arkas Line", "note": "The long open side. A curved fascia carries the name, and the lounge underneath stays completely open to the aisle.", "stages": [["/media/141d128c3faac6b2154ae02407e57a7e.jpg", "Render", "Render of the Arkas side with the logo on a white wall, cafe tables and planting"], ["/media/38ecc1137e87b899bd1206b3806bfd07.jpg", "Built", "The built Arkas lounge under the route map"]]}, {"label": "Seaglory", "note": "The corner you meet first from the main aisle: a deep blue portal, a curved desk and the round emblem lit on its front.", "stages": [["/media/acb76a48a51272f7c9b35e5bbce48e0b.jpg", "Render", "Render of the Seaglory corner with a curved wall and teal reception desk"], ["/media/2f06e6a29be863e0582ce0d087d402c1.jpg", "Built", "The built Seaglory corner with blue columns, a lit desk and the pergola behind"]]}, {"label": "Finmar", "note": "The quiet side. A dark ribbed wall, the gold mark, and a row of screens for the service list.", "stages": [["/media/b726c832375f746f842fb3bf99b0a645.jpg", "Render", "Render of the Finmar elevation with a dark ribbed wall and gold logo"]]}];
var d = data[e];
return {
tabs: data.map(function (x, i) { var sel = i === e; return { label: x.label, pressed: sel ? 'true' : 'false', bg: sel ? '#0d2340' : 'transparent', fg: sel ? '#f4f7fa' : '#0d2340', pick: function () { self.setState({ el: i }); } }; }),
note: d.note,
stages: d.stages.map(function (g) { return { src: g[0], cap: g[1], alt: g[2], fit: g[3] || 'cover', bg: g[4] || 'transparent' }; })
};
}
}
