// Behaviour for the Kia page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class KiaLogic extends DCLogic {
componentWillUnmount() { if (this.timer) { clearInterval(this.timer); } }
renderVals() {
var self = this;
var s = this.state || {};
var cur = s.f !== undefined ? s.f : (this.props.startFrame || 0);
if (cur < 0) { cur = 0; }
if (cur > 63) { cur = 63; }
var col = cur % 8;
var row = Math.floor(cur / 8);
var bars = [];
for (var i = 0; i < 40; i++) { bars.push({ delay: (i * 0.06).toFixed(2) + 's' }); }
var stop = function () { if (self.timer) { clearInterval(self.timer); self.timer = null; } };
return {
frame: cur,
pos: (col * 100 / 7).toFixed(3) + '% ' + (row * 100 / 7).toFixed(3) + '%',
bars: bars,
playLabel: s.playing ? 'Pause' : 'Play',
playPressed: s.playing ? 'true' : 'false',
scrub: function (e) { stop(); self.setState({ f: parseInt(e.target.value, 10) || 0, playing: false }); },
togglePlay: function () {
if (self.timer) { stop(); self.setState({ playing: false }); return; }
var st0 = self.state || {};
var from = (st0.f === undefined || st0.f >= 63) ? 0 : st0.f;
self.setState({ playing: true, f: from });
self.timer = setInterval(function () {
var st = self.state || {};
var n = (st.f !== undefined ? st.f : 0) + 1;
if (n >= 63) { stop(); self.setState({ f: 63, playing: false }); return; }
self.setState({ f: n });
}, 70);
}
};
}
}
