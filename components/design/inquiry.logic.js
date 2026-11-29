// Behaviour for the Inquiry page, ported from the design canvas.
import { DCLogic } from "@/lib/design-logic";

export default class InquiryLogic extends DCLogic {
renderVals() {
var self = this;
var s = this.state || {};
if (!self._f) { self._f = {}; }
var kinds = ['Product launch', 'Movie premiere', 'Promotion or activation', 'Wedding', 'Museum or exhibition', 'Corporate event', 'Garden or landscape', 'Something else'];
var needs = ['Concept and creative direction', 'Spatial design and 3D', 'Technical drawings', 'Illustration and graphics', 'Lighting design', 'Site supervision', 'Not sure yet'];
var budgets = ['Under $5,000', '$5,000 to $20,000', '$20,000 to $100,000', 'Over $100,000', 'Prefer to discuss'];
var kind = s.kind || '';
var nd = s.needs || [];
var budget = s.budget || '';
var chip = function (label, on, pick) { return { label: label, pressed: on ? 'true' : 'false', bg: on ? '#16150f' : 'transparent', fg: on ? '#ece9e2' : '#16150f', pick: pick }; };
var f = s.brief || null;
var lines = [];
if (f) {
lines.push('Project: ' + (kind || 'not chosen yet'));
if (nd.length) { lines.push('Needs: ' + nd.join(', ')); }
if (f.date) { lines.push('When: ' + f.date); }
if (f.place) { lines.push('Where: ' + f.place); }
if (f.guests) { lines.push('Guests: ' + f.guests); }
if (budget) { lines.push('Budget: ' + budget); }
if (f.name || f.company) { lines.push('From: ' + [f.name, f.company].filter(Boolean).join(', ')); }
if (f.email) { lines.push('Email: ' + f.email); }
if (f.note) { lines.push(''); lines.push(f.note); }
}
var text = f ? lines.join('\n') : 'Answer the questions and press Preview my brief. Your summary appears here.';
var subject = 'New project: ' + (kind || 'inquiry') + (f && f.date ? ', ' + f.date : '');
return {
kinds: kinds.map(function (k) { return chip(k, k === kind, function () { self.setState({ kind: k === kind ? '' : k }); }); }),
needs: needs.map(function (n) { var on = nd.indexOf(n) >= 0; return chip(n, on, function () { self.setState({ needs: on ? nd.filter(function (x) { return x !== n; }) : nd.concat([n]) }); }); }),
budgets: budgets.map(function (b) { return chip(b, b === budget, function () { self.setState({ budget: b === budget ? '' : b }); }); }),
onField: function (e) { var t = e && e.target; if (!t) { return; } var key = t.getAttribute('data-f') || t.name; if (key) { self._f[key] = t.value; } },
build: function () { var copy = {}; for (var key in self._f) { copy[key] = self._f[key]; } self.setState({ brief: copy }); },
briefTitle: f ? (kind || 'Your project') : 'Nothing yet',
briefText: text,
sendDisplay: f ? 'inline-flex' : 'none',
mailto: 'mailto:mariammghaly@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(f ? text : '')
};
}
}
