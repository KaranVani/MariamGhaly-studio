// Behaviour for the Yousra page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class YousraLogic extends DCLogic {
componentDidMount() {
var self = this;
var still = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (this.props.autoPlayPlan === false || still) { return; }
this.timer = setInterval(function () {
var s = self.state || {};
if (s.held) { return; }
self.setState({ step: ((s.step || 0) + 1) % 4 });
}, 2800);
}
componentWillUnmount() {
if (this.timer) { clearInterval(this.timer); }
}
renderVals() {
var self = this;
var s = this.state || {};
var step = s.step || 0;
var cur = s.stop || 0;
var hold = function (n) { return function () { self.setState({ step: n, held: true }); }; };
var data = [
{ num: '01', name: 'Entrance', src: '/media/ce2f8c6dfe45fce1c2a489363b3fce05.jpg', alt: 'Entrance wall with a framed portrait', note: 'A single portrait and a line of script set the tone before a visitor steps inside.' },
{ num: '02', name: 'The Timeline Wall', src: '/media/d13079142818f049a9b1cd57b10ee570.jpg', alt: 'Curved wall of portraits along a pink floor', note: 'Five decades laid along the curve of the frame, so the walk itself measures time.' },
{ num: '03', name: 'Immersive Hallway', src: '/media/fea2ca1497de8c100a74979e0c15235a.jpg', alt: 'Mirrored hallway with projected imagery', note: 'A narrow passage of projection and reflection that pulls visitors forward.' },
{ num: '04', name: 'Fashion and Finesse', src: '/media/b1004f0791bbbd51423042f5258f6214.jpg', alt: 'Red gown on display in a dark room', note: 'Costume, jewellery and handwriting, lit like relics.' },
{ num: '05', name: 'Insta Activations Hall', src: '/media/9a0dc0ec997122f4edb80d0d5c2a0f50.jpg', alt: 'Booth titled Star on the Poster with a film poster and silhouette', note: 'Star on the Poster and Act with Yousra: visitors step into the frame and share it.' },
{ num: '06', name: 'Listening Room', src: '/media/33c3ce445ec2d3308436087fcb221c1d.jpg', alt: 'Screening corner with round seats facing a projection', note: 'A place to sit with her voice and her songs.' },
{ num: '07', name: 'The 360° Theatre', src: '/media/15aed15ef24888b4775ef82319a3b0d6.jpg', alt: 'Circular room with a wraparound screen', note: 'The lens of the plan. A wraparound montage of her cinematic journey.' },
{ num: '08', name: 'Love Letters from Yousra', src: '/media/80f9006e3233b262f7df3437ae5abbfe.jpg', alt: 'Glowing wall with a neon dedication above rows of round objects', note: 'A dedication in light to the people who walked beside her.' },
{ num: '09', name: 'The Diva Finale', src: '/media/f235bdf1bc6c768e6d8db29a6a3b2186.jpg', alt: 'Tall fabric portrait panels in a dark hall', note: 'Printed fabric portraits at full height, the closing image of the walk.' },
{ num: '10', name: 'Revealed Secrets', src: '/media/43cd66075d5951023f9e44974ec566f8.jpg', alt: 'Black grid wall holding small framed cards', note: 'A wall of small frames, each one opening to a story from behind the scenes.' },
{ num: '11', name: 'Exterior', src: '/media/913ab4542cf20b8b573277d1d6723485.jpg', alt: 'Long exterior wall in blue and violet with the exhibition title', note: 'One long wash of colour and a signature, visible across the festival grounds.' }
];
var stops = data.map(function (d, i) {
var on = i === cur;
var POS = [[50, 97], [71, 89], [88, 53], [83, 17], [57, 28], [25, 6], [48, 58], [5, 62], [28, 81], [10, 22], [90, 98.5]];
return { num: d.num, name: d.name, aria: d.num + ' ' + d.name, pressed: on ? 'true' : 'false', left: POS[i][0] + '%', top: POS[i][1] + '%', z: on ? 5 : 1, pbg: on ? '#140d16' : 'transparent', pfg: '#ffffff', nbg: on ? '#c0458a' : '#140d16', nameDisplay: on ? 'inline' : 'none', pick: function () { self.setState({ stop: i }); } };
});
var c = data[cur];
return {
op0: step === 0 ? 1 : 0, op1: step === 1 ? 1 : 0, op2: step === 2 ? 1 : 0, op3: step === 3 ? 1 : 0,
pressed0: step === 0 ? 'true' : 'false', pressed1: step === 1 ? 'true' : 'false', pressed2: step === 2 ? 'true' : 'false', pressed3: step === 3 ? 'true' : 'false',
bg0: step === 0 ? '#f3ede6' : 'transparent', fg0: step === 0 ? '#140d16' : '#f3ede6',
bg1: step === 1 ? '#f3ede6' : 'transparent', fg1: step === 1 ? '#140d16' : '#f3ede6',
bg2: step === 2 ? '#f3ede6' : 'transparent', fg2: step === 2 ? '#140d16' : '#f3ede6',
bg3: step === 3 ? '#f3ede6' : 'transparent', fg3: step === 3 ? '#140d16' : '#f3ede6',
setSketch: hold(0), setRoute: hold(1), setPlan: hold(2), setModel: hold(3),
stops: stops, stopSrc: c.src, stopAlt: c.alt, stopName: c.name, stopNote: c.note
};
}
}
