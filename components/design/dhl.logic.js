// Behaviour for the Dhl page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class DhlLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var e = s.el || 0;
var data = [{"label": "1", "kicker": "Arrival", "note": "Arrival. The fleet is the welcome committee: vans parked in line, a step-and-repeat wall and a carpet that starts the route.", "img": ["/media/6394d342def3ca383bc1f266697e4791.jpg", "1 · Arrival", "Render of yellow DHL vans beside a red carpet leading to a branded Egypt backdrop wall"]}, {"label": "2", "kicker": "Heartbeat wall", "note": "The first wall is for the people who work here: a plane, a pulse line and a van, drawn as one continuous line.", "img": ["/media/15535ae6e8ce9da16e588c9a5922959c.jpg", "2 · Heartbeat wall", "Render of a long yellow wall with a red line drawing of a plane, a heartbeat and a van beside a red carpet"]}, {"label": "3", "kicker": "Strategy corridor", "note": "The strategy comes off the slide: one letter per panel, folded like a screen along the carpet.", "img": ["/media/95856fbc3dcb7debda611b1c3b0cd36b.jpg", "3 · The equation", "Render of tall white and yellow folded panels spelling P plus Q plus C equals G along a red carpet"]}, {"label": "4", "kicker": "Strategy corridor, reverse side", "note": "From the other side the same panels carry the couriers themselves, so the equation is never abstract.", "img": ["/media/13136d0ef9f890f9629484e4aff3bf27.jpg", "4 · The equation, other side", "Render of the folded panels with photographs of couriers set into the letters"]}, {"label": "5", "kicker": "Strategy 2030", "note": "The corridor ends at a drum. From outside it is only a curve and a logo.", "img": ["/media/113db74b34487061384b0401a5fd0c2b.jpg", "5 · The drum", "Render of a curved yellow wall with the equation and the words Accelerate sustainable growth"]}, {"label": "6", "kicker": "Entrance to the drum", "note": "One opening, cut low and wide, with the stage glowing behind it.", "img": ["/media/5debbfdeb52ade66632026fb28fdbd3d.jpg", "6 · The opening", "Render looking through an opening in the drum to a glowing stage"]}, {"label": "7", "kicker": "Excellence. Simply delivered.", "note": "Inside: a round room, a round stage, and everyone the same distance from the person speaking.", "img": ["/media/e36e94e2ec3f22295ada08ac1dfdeada.jpg", "7 · In the round", "Render from above of the circular room with stepped seating around a round stage"]}];
var n = data.length;
var d = data[e];
return {
tabs: data.map(function (x, i) { var sel = i === e; return { label: x.label, pressed: sel ? 'true' : 'false', bg: sel ? '#1b1a17' : 'transparent', fg: sel ? '#ffcc00' : '#1b1a17', pick: function () { self.setState({ el: i }); } }; }),
prev: function () { self.setState({ el: (e + n - 1) % n }); },
next: function () { self.setState({ el: (e + 1) % n }); },
count: 'Stop ' + (e + 1) + ' of ' + n,
kicker: d.kicker, note: d.note,
imgSrc: d.img[0], imgCap: d.img[1], imgAlt: d.img[2], imgFit: d.img[3] || 'cover'
};
}
}
