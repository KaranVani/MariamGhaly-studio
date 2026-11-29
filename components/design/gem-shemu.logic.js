// Behaviour for the GemShemu page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class GemShemuLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var b = s.board || 0;
var st = s.stage === undefined ? 1 : s.stage;
var data = [
{ num: '01', name: 'The Nile', imgs: ['/media/dac4f18b26bf5f880d63772b4a24926b.jpg', '/media/2113a9bde0b4d58ac8c847ef0e73c039.jpg', '/media/015b058e6169a6bf91c03e5f270245c7.jpg'], alt: 'The Nile board' },
{ num: '02', name: 'Shemu, the harvest', imgs: ['/media/5684e652047f0643bd671b4d7ce8f916.jpg', '/media/0cacbf5ad8831dbaaac59985372ad434.jpg', '/media/e28f415e105ab6f279962b95239566a7.jpg'], alt: 'The Shemu harvest board' },
{ num: '03', name: 'Staple foods', imgs: ['/media/bb8f4b76cee5b4e7245f0b3a6ea0d2ec.jpg', '/media/4feeb13d13e44e432544ddc736b2ac1f.jpg', '/media/74135cccca3cf8ac6bbca37d286cb0ef.jpg'], alt: 'The staple foods board' }
];
var notes = ['The first pass: composition, lettering and where the eye should travel.', 'The final board: flat colour, a clear reading order and a "Did you know?" at the foot.', 'Printed and standing on the plaza, at a height a child can read.'];
var stages = ['sketch', 'final board', 'photo on site'];
var on = function (i) { return st === i; };
return {
boards: data.map(function (d, i) { var sel = i === b; return { num: d.num, name: d.name, pressed: sel ? 'true' : 'false', bg: sel ? '#2a2a1c' : 'transparent', fg: sel ? '#f3ead0' : '#2a2a1c', pick: function () { self.setState({ board: i }); } }; }),
boardSrc: data[b].imgs[st], boardAlt: data[b].alt + ', ' + stages[st], boardNote: notes[st],
p0: on(0) ? 'true' : 'false', p1: on(1) ? 'true' : 'false', p2: on(2) ? 'true' : 'false',
b0: on(0) ? '#2a2a1c' : 'transparent', f0: on(0) ? '#f3ead0' : '#2a2a1c',
b1: on(1) ? '#2a2a1c' : 'transparent', f1: on(1) ? '#f3ead0' : '#2a2a1c',
b2: on(2) ? '#2a2a1c' : 'transparent', f2: on(2) ? '#f3ead0' : '#2a2a1c',
setSketch: function () { self.setState({ stage: 0 }); }, setFinal: function () { self.setState({ stage: 1 }); }, setSite: function () { self.setState({ stage: 2 }); }
};
}
}
