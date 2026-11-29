// Behaviour for the Facade page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class FacadeLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var k = s.sun === undefined ? 1 : s.sun;
var S = [
['Low', '/media/0beb4279284f71365cd0054d45ee0992.jpg', 'The prototype with the fold drawn right back, the panel fully open to the lamp behind', '18%', 'Fully open', 'Little light outside, so the fold draws back and lets all of it in.'],
['Medium', '/media/f33975a6e705c926ea58f5b070811566.jpg', 'The prototype half open, the folded modules covering the upper part of the frame', '55%', 'Half open', 'The modules come down part of the way and break the light into soft shadows.'],
['High', '/media/dbfc1b12aac972c1291a6a70aa24fbb5.jpg', 'The prototype closed, the folded modules covering the whole frame with thin lines of light at the seams', '96%', 'Closed', 'Strong sun, so the fold covers the opening and only lets light leak through its seams.']
];
return {
suns: S.map(function (x, i) { var on = i === k; return { label: x[0], pressed: on ? 'true' : 'false', bg: on ? '#f2a93b' : 'transparent', fg: on ? '#12100d' : '#f3ead9', pick: function () { self.setState({ sun: i }); } }; }),
states: S.map(function (x, i) { return { src: x[1], alt: i === k ? x[2] : '', op: i === k ? 1 : 0 }; }),
sunW: S[k][3], sunAria: 'Sunlight ' + S[k][0].toLowerCase(), sunHead: S[k][4], sunText: S[k][5]
};
}
}
