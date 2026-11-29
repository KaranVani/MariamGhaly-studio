// Behaviour for the YouTube page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class YouTubeLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var i0 = s.stop || 0;
var data = [
{ name: 'Entrance gate', note: 'A black portal on a red carpet. The lining of graphic panels turns the walk in into the first shot.', r: '/media/43f6464a0ab7bb4d8c395d8eaf9e10e7.jpg', b: '/media/0fd97e5dd5ef007b65db08242d0921fa.jpg' },
{ name: 'Registration', note: 'Two low desks under a single lit sign, so the welcome reads from across the foyer.', r: '/media/aee743aa02e2c8e58948072c19ec9bd0.jpg', b: '/media/bb45fcc361335865b09dbd7ae86edc33.jpg' },
{ name: 'Tote bag wall', note: 'A red grid that stores the giveaways in plain sight, so the stock becomes the display.', r: '/media/5d197eb25c235681cac0d977fc2d6c91.jpg', b: '/media/ea59ed4775b94957564e05675dc82072.jpg' },
{ name: 'Jersey plinth', note: 'One jersey on a round red stage at the centre of the room, lit like a trophy.', r: '/media/bbd58e969731b907d28cfb67c1c6b245.jpg', b: '/media/e164f0449cdc0e88141c0d9229c3852a.jpg' },
{ name: 'The play button', note: 'The logo at the scale of a wall. From behind it glows like a frame, from the front it is the photo.', r: '/media/8f343bbe890edaa345cef802d047ed45.jpg', b: '/media/f95022e20a12548e2ff5faffec782089.jpg' },
{ name: 'Ask a YouTube expert', note: 'A quieter corner with a counter, stools and red cubes for one-to-one advice.', r: '/media/f72bc8b541c549ec7539577c13d65723.jpg', b: '/media/cc2d47d1d75a3cffdbbd5497f06555d3.jpg' },
{ name: 'The screening', note: 'Bean bags and soft seating on turf in front of the screen, closer to a living room than a conference.', r: '/media/e783e37c585bb107ca1e72e1aaf73940.jpg', b: '/media/747994d57ad393811e820efaadd1152d.jpg' }
];
var d = data[i0];
return {
stops: data.map(function (x, i) { var sel = i === i0; return { num: '0' + (i + 1), name: x.name, pressed: sel ? 'true' : 'false', bg: sel ? '#0f0f0f' : 'transparent', fg: sel ? '#ffffff' : '#0f0f0f', pick: function () { self.setState({ stop: i }); } }; }),
stopNote: d.note, renderSrc: d.r, builtSrc: d.b, renderAlt: d.name + ', render', builtAlt: d.name + ', as built'
};
}
}
