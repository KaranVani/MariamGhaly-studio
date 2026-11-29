// Behaviour for the GemBooth page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class GemBoothLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var cur = s.frame || 0;
var findEl = function (id) { var el = document.getElementById(id); if (el) { return el; } var all = document.querySelectorAll('*'); for (var q = 0; q < all.length; q++) { if (all[q].shadowRoot) { var f = all[q].shadowRoot.getElementById(id); if (f) { return f; } } } return null; };
var stopCam = function () { if (self._st) { self._st.getTracks().forEach(function (t) { t.stop(); }); self._st = null; } };
var startCam = function () {
if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { self.setState({ camMsg: 'This browser will not open the camera here. Use Upload a photo instead.' }); return; }
navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false }).then(function (st) {
self._st = st; self.setState({ cam: true, photo: null, printed: false, camMsg: 'Camera on. Step into the frame.' });
setTimeout(function () { var v = findEl('booth-cam'); if (v) { v.srcObject = st; var pr = v.play(); if (pr && pr.catch) { pr.catch(function () {}); } } }, 50);
}).catch(function () { self.setState({ camMsg: 'The camera is blocked in this preview. Use Upload a photo (on a phone it opens the camera). On the live site the camera opens directly.' }); });
};
var capture = function () {
var v = findEl('booth-cam'); if (!v || !v.videoWidth) { self.setState({ count: 0, camMsg: 'The camera is not ready yet. Try again in a moment.' }); return; }
var W = 540, H = 960, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var cx = cv.getContext('2d');
var sc = Math.max(W / v.videoWidth, H / v.videoHeight), dw = v.videoWidth * sc, dh = v.videoHeight * sc;
cx.translate(W, 0); cx.scale(-1, 1); cx.drawImage(v, (W - dw) / 2, (H - dh) / 2, dw, dh);
var url = cv.toDataURL('image/jpeg', 0.86); stopCam();
self.setState({ photo: url, cam: false, count: 0, printed: false, camMsg: 'Got it. Print it, or take another.' });
};
var snap = function () { self.setState({ count: 3 }); setTimeout(function () { self.setState({ count: 2 }); }, 800); setTimeout(function () { self.setState({ count: 1 }); }, 1600); setTimeout(capture, 2400); };
var data = [
{ label: 'Wings of Ra', src: '/media/619722a46e2fe08201dc8fbfd3909aac.png', alt: 'Frame with a winged sun disc, side wings and lotus', note: 'A winged sun disc spreads over your head, with lotus at your feet.' },
{ label: 'The sky', src: '/media/da1302e68bd4a6ddbaca488578959374.png', alt: 'Frame formed by a star-covered figure arching overhead', note: 'The sky goddess arches over you, her body covered in stars.' },
{ label: 'Little explorers', src: '/media/e0d06c1aa6c64ae4cacd7c59b3f68f62.png', alt: 'Frame with two child explorers on columns', note: 'Two young explorers hold up the frame, with the pyramids below.' },
{ label: 'Solar boat', src: '/media/cd7fa8cb134a518ceecd69024f7daafd.png', alt: 'Frame with a woven band above and a boat below', note: 'A boat waits at the bottom of the frame to carry you down the Nile.' }
];
var c = data[cur];
var catOn = !!s.catOn; var catN = s.catN || 0;
return {
catSrc: catOn ? '/media/c92f19543105cdd4efeb5ffe53692149.webp' : '/media/d7a4447f7e11980d76d71acd02ab047f.png',
catAnim: catOn ? ((catN % 2 ? 'catHopA' : 'catHopB') + ' .7s ease-out') : 'none',
catHint: catOn ? 'Meow' : 'Tap the cat',
catPoke: function () { if (self.state && self.state.catOn) { return; } var n = ((self.state || {}).catN || 0) + 1; self.setState({ catOn: true, catN: n }); setTimeout(function () { self.setState({ catOn: false }); }, 2840); },
frames: data.map(function (d, i) { var on = i === cur; return { label: d.label, pressed: on ? 'true' : 'false', bg: on ? '#22303c' : 'transparent', fg: on ? '#f4ecdb' : '#22303c', pick: function () { self.setState({ frame: i }); } }; }),
frameSrc: c.src, frameAlt: c.alt, frameNote: c.note,
printed: !!s.printed,
standDisplay: (s.cam || s.photo) ? 'none' : 'block', camDisplay: s.cam ? 'block' : 'none',
photoSrc: s.photo || c.src, photoDisplay: (s.photo && !s.cam) ? 'block' : 'none',
count: s.count || '', countDisplay: s.count ? 'flex' : 'none',
camLabel: s.cam ? 'Take photo' : (s.photo ? 'Retake' : 'Start camera'),
camAction: function () { if (s.count) { return; } if (s.cam) { snap(); } else { startCam(); } },
camMsg: s.camMsg || 'Your browser will ask for permission to use the camera.',
onFile: function (e) { var f = e && e.target && e.target.files && e.target.files[0]; if (!f) { return; } var rd = new FileReader(); rd.onload = function () { stopCam(); self.setState({ photo: rd.result, cam: false, printed: false, camMsg: 'Photo added. Pick a frame and print.' }); }; rd.readAsDataURL(f); },
printLabel: s.printed ? 'Print again' : 'Print my photo',
print: function () { self.setState({ printed: false }); setTimeout(function () { self.setState({ printed: true }); }, 60); }
};
}
}
