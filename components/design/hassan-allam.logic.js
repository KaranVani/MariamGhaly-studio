// Behaviour for the HassanAllam page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class HassanAllamLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
var m = s.mode || 0;
var V = [
['Arrival', '/media/50496f1f9f844f967342f602aa44a0e1.jpg', 'Render of the stand from the front with the screen wall and lounge', '/media/2f36c4034dc69875dab0f81d6c54074f.jpg', 'The built stand from the aisle with the screen wall live'],
['The glass room', '/media/a286dc8d9897cee1b7115ae7fea94e74.jpg', 'Render of the corner glass meeting room with planting', '/media/ca6d16471aaeda56d4d4aee7f863e7ef.jpg', 'The built glass meeting room with cactus planting'],
['Timber screen and cafe', '/media/47852075f99cb51ece003b6e3863294e.jpg', 'Render of the timber slat screen with cafe tables and a world map wall', '/media/1e301fdc25da9603de673620b679bb4c.jpg', 'The built timber slat screen with the lounge behind it'],
['Reception portal', '/media/5d523c18cea314eaa88f4ed0400e871c.jpg', 'Render of the reception desk under the tall portal', '/media/30cecceaf8c5947309e84af3c626c38b.jpg', 'The built portal with the lit emblem and reception desk']
];
return {
modes: ['Drawn', 'Built'].map(function (l, i) { var on = i === m; return { label: l, pressed: on ? 'true' : 'false', bg: on ? '#23211d' : 'transparent', fg: on ? '#efebe4' : '#23211d', pick: function () { self.setState({ mode: i }); } }; }),
modeNote: m === 0 ? 'Showing the renders' : 'Showing photographs from the hall',
views: V.map(function (v) { return { src: m === 0 ? v[1] : v[3], alt: m === 0 ? v[2] : v[4], cap: v[0] + (m === 0 ? ' · render' : ' · built') }; })
};
}
}
