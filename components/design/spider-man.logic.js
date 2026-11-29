// Behaviour for the SpiderMan page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class SpiderManLogic extends DCLogic {
renderVals() {
var mode = (this.state && this.state.mode) || this.props.startView || 'mix';
var self = this;
var on = function (m) { return mode === m; };
return {
isMix: on('mix'), isRed: on('red'), isBlue: on('blue'),
opMix: on('mix') ? 1 : 0, opRed: on('red') ? 1 : 0, opBlue: on('blue') ? 1 : 0,
pressedMix: on('mix') ? 'true' : 'false', pressedRed: on('red') ? 'true' : 'false', pressedBlue: on('blue') ? 'true' : 'false',
bgMix: on('mix') ? '#f2efe8' : 'transparent', fgMix: on('mix') ? '#0a0c12' : '#f2efe8',
bgRed: on('red') ? '#ff4d4d' : 'transparent', fgRed: on('red') ? '#0a0c12' : '#ff6b6b',
bgBlue: on('blue') ? '#6f9bff' : 'transparent', fgBlue: on('blue') ? '#0a0c12' : '#8fb1ff',
setMix: function () { self.setState({ mode: 'mix' }); },
setRed: function () { self.setState({ mode: 'red' }); },
setBlue: function () { self.setState({ mode: 'blue' }); }
};
}
}
