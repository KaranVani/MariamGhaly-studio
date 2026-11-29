// Behaviour for the GemCrafts page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class GemCraftsLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var pi = s.poster || 0;
var si = s.step || 0;
var zp = s.zp || 0;
var zfrom = s.zfrom === undefined ? zp : s.zfrom;
var zn = s.zn || 0;
var stamps = s.stamps || [-1, -1, -1, -1, -1, -1];
var P = { c: '/media/e4366451b27f61619959c655f8644ed4.jpg', a: '/media/eaf8138fbe2be47d58121568408badc5.jpg', w: '/media/f39e2ca74a66d7170ec5b38cf8f36421.jpg', t1: '/media/d47e441d176b5b9ba394435a51f8fb0c.jpg', t2: '/media/da80a89be76bf57447145849d00f0113.jpg', h1: '/media/728a56fc10649fac5b00a88e2b5d7f8e.jpg', h2: '/media/b1fc08cb7527ee78467d5502ce17f77a.jpg', b: '/media/cf77e6d7a11419c008bf42dcb0fc7a69.jpg' };
var zpages = [
[null, P.c, 'Cover', 'Tap the cover or swipe to open.', '', 'Zine cover: My Journal at GEM Family Weekend'],
[P.a, P.w, 'All About Me · Word Hunt', 'A page about the child, and four craft words hidden in two alphabets.', 'Zine page: All About Me, with lines to fill in', 'Zine page: a word hunt in English and Arabic'],
[P.t1, P.t2, 'Family Weekend Tree', 'Tap a circle to stamp it, one for each zone.', 'Zine spread, left: the trunk of the Family Weekend Tree', 'Zine spread, right: the tree with circles for stamps'],
[P.h1, P.h2, 'Together at Home', 'Things to draw and ask the grandparents once the day is over.', 'Zine page: Together at Home', 'Zine page: activities with grandparents'],
[P.b, null, 'Back cover · Colouring', 'A khayamiya pattern to colour. Now flip it over.', 'Zine back cover: a khayamiya colouring page', ''],
[null, null, 'Unfolded', 'The whole A3 sheet opens out, painted side up.', '', '']
];
var icons = [['/media/08e5f61c1c9366a85f5b6ac47dfd8af3.png', 'Puppet'], ['/media/07a4083b144f94c665a4f6859088dacf.png', 'Drum'], ['/media/9f41c69c9586893b20c920c4008447da.png', 'Weaving'], ['/media/93e26ef9bdd27c1ce3a4c982933f41f7.png', 'Pot'], ['/media/f7cf8f491cb016718006dcb22bfc965c.png', 'Scarab'], ['/media/1dd218f105400d0397e4abc3ff877be4.png', 'Board game']];
var spots = [[58.9, 18.9, -8], [77.7, 33.0, 6], [77.2, 60.8, -5], [59.3, 79.8, 9], [39.5, 62.7, -7], [40.0, 33.0, 4]];
// A page turn lasts 1s. While it runs, the pages behind the turning leaf stay as
// they were; afterwards the leaf is removed so nothing is left stacked on top.
var zgo = function (n) { if (n < 0 || (self.state || {}).zflip) { return; } if (n > 5) { n = 0; } if (self._zt) { clearTimeout(self._zt); } self.setState({ zp: n, zfrom: zp, zn: zn + 1, zflip: true }); self._zt = setTimeout(function () { self._zt = null; self.setState({ zflip: false }); }, 1000); };
var zd = zpages[zp];
var zo = zpages[zfrom];
var book = zp < 5;
var flip = !!s.zflip && book && zfrom < 5 && Math.abs(zp - zfrom) === 1;
var fwd = zp > zfrom;
var vis = function (x) { return x ? 'visible' : 'hidden'; };
var lfSrc = flip ? (fwd ? zo[1] : zo[0]) : null;
var lbSrc = flip ? (fwd ? zd[0] : zd[1]) : null;
var oldSrc = null;
var stL = flip ? (fwd ? zo[0] : zd[0]) : zd[0];
var stR = flip ? (fwd ? zd[1] : zo[1]) : zd[1];
var posters = [["Pottery", "/media/5a5d4b067f67c39426f98ccf1ac79c02.jpg"], ["Khayamiya", "/media/c964952f1c83a817815eac5b51450551.jpg"], ["Weaving", "/media/64ac0159b43371271b7a753c2f4025aa.jpg"], ["Street Food", "/media/46a6956e3166541b1feebcb403455cd9.jpg"], ["Jewellery", "/media/a1a2e02ac0e63dcd2266725625db54b0.jpg"], ["Basketry", "/media/44d5872a9d560b3673db762d3f776d77.jpg"], ["Woodwork", "/media/7cc797ae6dd9f575df73ca600d12e20f.jpg"], ["Tahteeb", "/media/097a9722ba2ace48b922ca44edd46106.jpg"], ["Mehen", "/media/4a7b4c07e2b076187d1d3ae56352aa04.jpg"], ["Kites Making", "/media/0f107dd3e7519e969a754fcc70c8a6cb.jpg"], ["Drums", "/media/0c64ca2cb20b4db8272bf23ceb883867.jpg"], ["Papyrus Making", "/media/0394729c655615ec1453e1f5d3983482.jpg"], ["Shadow Play", "/media/9b091e8b587afa035617d56c4be00285.jpg"], ["Aragoz", "/media/395fdd7e359871c878a716400df8a2ef.jpg"], ["Sunduq el-Dunya", "/media/549b074053bbc9567846babc97c4f4a8.jpg"], ["Street Games", "/media/984f86ee6c8ee9450c4af6c116f4d787.jpg"]];
var steps = [
['Pencil', 'The statue drawn in line first, with the rays of the hall ruled behind it.', '/media/12af01968340b313a962a2a2e126cc4d.jpg', 'Pencil drawing of the colossus on white paper'],
['First wash', 'Pale washes of sand and blue set the light before any detail.', '/media/2acfc41e73102c637cd3173de6254ad1.jpg', 'The drawing with a first pale watercolour wash'],
['Painted', 'The finished watercolour, built up in layers.', '/media/bc034188275c045264e2ae8cbfb5be80.jpg', 'The finished watercolour of the colossus'],
['Scene', 'Scanned and extended to the width of the stage screen.', '/media/1472f1f89b101db4010fd35d8e54a4f6.jpg', 'The painting as a wide stage scene'],
['On stage', 'Behind the storyteller on the plaza.', '/media/ba10e6fdc4209ae40896db93681443d3.jpg', 'The scene on the stage screen with a storyteller and children on bean bags']
];
var SC = [["/media/26e4cdf75e442eceb6d48d4c400a2a84.jpg", "Painted scene of the museum's pyramid entrance with a row of figures", "Scene 1"], ["/media/3b6d17b9dc70f4537b011526bce63bf9.jpg", "Painted scene of the entrance glowing gold", "Scene 2"], ["/media/9709e19dfeda32a92dfce64c55baca65.jpg", "Painted scene of rows of ancient sandals on shelves", "Scene 3"], ["/media/30cd4b27fda7f344c23e37f04505f984.jpg", "Painted scene of hands weaving a basket", "Scene 4"], ["/media/b8cc38eebc7edfafc0af047679e26a61.jpg", "Painted scene of an archer in a chariot", "Scene 5"], ["/media/1472f1f89b101db4010fd35d8e54a4f6.jpg", "Painted scene of the colossus in the great hall", "Scene 6"], ["/media/43ae123f868017e7f784b298aff93536.jpg", "Painted scene of the pyramid entrance lit from within", "Scene 7"]];
var lb = s.lb === undefined ? -1 : s.lb;
var lbGo = function (d) { var cur = (self.state || {}).lb; if (cur === undefined || cur < 0) { return; } self.setState({ lb: (cur + d + SC.length) % SC.length }); };
var lbShut = function () { if (self._kb) { document.removeEventListener('keydown', self._kb); self._kb = null; } self.setState({ lb: -1 }); };
var lbKeyFn = function (ev) { var k = ev && ev.key; if (k === 'Escape') { lbShut(); } else if (k === 'ArrowRight') { lbGo(1); } else if (k === 'ArrowLeft') { lbGo(-1); } };
return {
scenes: SC.map(function (x, i) { return { src: x[0], alt: x[1], cap: x[2], label: 'Enlarge ' + x[2], open: function () { if (!self._kb) { self._kb = lbKeyFn; document.addEventListener('keydown', self._kb); } self.setState({ lb: i }); } }; }),
lbOpen: lb >= 0, lbSrc: lb >= 0 ? SC[lb][0] : SC[0][0], lbAlt: lb >= 0 ? SC[lb][1] : '', lbCap: lb >= 0 ? (SC[lb][2] + ' of ' + SC.length) : '',
lbClose: lbShut, lbPrev: function () { lbGo(-1); }, lbNext: function () { lbGo(1); }, lbKey: lbKeyFn,
posters: posters.map(function (x, i) { var sel = i === pi; return { name: x[0], src: x[1], pressed: sel ? 'true' : 'false', ring: sel ? '#b3262f' : 'transparent', pick: function () { self.setState({ poster: i }); } }; }),
posterSrc: posters[pi][1], posterName: posters[pi][0], posterAlt: 'Poster: ' + posters[pi][0] + ', with Arabic and English text and a watercolour illustration',
steps: steps.map(function (x, i) { var sel = i === si; return { num: String(i + 1), name: x[0], pressed: sel ? 'true' : 'false', bg: sel ? '#12393b' : 'transparent', fg: sel ? '#f7f3ea' : '#12393b', pick: function () { self.setState({ step: i }); } }; }),
bookDisplay: book ? 'block' : 'none', sheetDisplay: book ? 'none' : 'block',
sL: stL || P.c, sLalt: zd[4], sLvis: vis(stL), sR: stR || P.c, sRalt: zd[5], sRvis: vis(stR),
leafDisplay: flip ? 'block' : 'none', leafLeft: fwd ? '50%' : '0', leafOrigin: fwd ? 'left center' : 'right center',
leafAnim: flip ? ((fwd ? 'zfa' : 'zfb') + (zn % 2)) : 'none', oldAnim: flip ? ('zold' + (zn % 2)) : 'none',
lf: lfSrc || P.c, lfVis: vis(lfSrc), lb: lbSrc || P.c, lbVis: vis(lbSrc),
oldSrc: oldSrc || P.c, oldVis: vis(oldSrc), oldLeft: fwd ? '0' : '50%',
spineDisplay: (zp >= 1 && zp <= 3) ? 'block' : 'none',
zLabel: zd[2], zHint: zd[3],
treeDisplay: zp === 2 ? 'block' : 'none',
zPrevOp: zp === 0 ? '0.35' : '1',
zNextLabel: zp === 4 ? 'Flip it over' : (zp === 5 ? 'Start again' : 'Next page'),
zNext: function () { zgo(zp + 1); }, zPrev: function () { zgo(zp - 1); },
zTapR: function () { zgo(zp + 1); }, zTapL: function () { if (zp === 4) { zgo(5); } else { zgo(zp - 1); } },
zTouchStart: function (e) { try { self._zx = e.changedTouches[0].clientX; } catch (err) { self._zx = null; } },
zTouchEnd: function (e) { try { var dx = e.changedTouches[0].clientX - self._zx; if (self._zx !== null && Math.abs(dx) > 50) { zgo(dx < 0 ? zp + 1 : zp - 1); } } catch (err) {} },
circles: spots.map(function (sp, i) { var ic = stamps[i]; var on = ic >= 0; var show = on ? icons[ic] : icons[0]; return { left: (sp[0] - 6.3) + '%', top: (sp[1] - 8.85) + '%', src: show[0], rot: sp[2] + 'deg', hintDisplay: on ? 'none' : 'flex', iconDisplay: on ? 'block' : 'none', anim: on ? 'zthump' : 'none', pressed: on ? 'true' : 'false', label: on ? ('Stamp ' + (i + 1) + ': ' + show[1] + '. Tap to remove.') : ('Circle ' + (i + 1) + ': tap to stamp'), pick: function () { var next = stamps.slice(); if (on) { next[i] = -1; } else { var used = {}; next.forEach(function (v) { if (v >= 0) { used[v] = 1; } }); var k = 0; while (used[k]) { k++; } next[i] = k % icons.length; } self.setState({ stamps: next, zfrom: zp }); } }; }),
stepNote: steps[si][1], stepSrc: steps[si][2], stepAlt: steps[si][3]
};
}
}
