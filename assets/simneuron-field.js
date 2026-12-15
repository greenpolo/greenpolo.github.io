// src/rng.ts
function e(e) {
	let t = e >>> 0 || 0x9e3779b9, n = () => {
		t = t + 0x6d2b79f5 | 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	}, r = n;
	return r.range = (e, t) => e + (t - e) * n(), r.normal = () => {
		let e = Math.max(n(), 1e-12);
		return Math.sqrt(-2 * Math.log(e)) * Math.cos(6.283185307179586 * n());
	}, r.lognormal = (e, t) => e * Math.exp(t * r.normal()), r.chance = (e) => n() < e, r.poisson = (e) => {
		let t = Math.exp(-e), r = 0, i = n();
		for (; i > t && r < 64;) r++, i *= n();
		return r;
	}, r;
}
// src/tissue/specimen.ts
var t = (e = 0, t = 0, n = 0) => ({
	x: e,
	y: t,
	z: n
}), n = (e, n, r = 1) => t(e.x + r * n.x, e.y + r * n.y, e.z + r * n.z), r = (e, t) => n(e, t, -1), i = (e) => Math.sqrt(e.x * e.x + e.y * e.y + e.z * e.z), a = (e, t) => i(r(e, t)), o = (e, t, i) => n(e, r(t, e), i), s = (e) => n(t(), e, 1 / (i(e) || 1)), c = (e) => Math.min(1, Math.max(0, e)), l = (e) => s(t(e.normal(), e.normal(), e.normal()));
function u(e, t) {
	let r = l(t);
	return s(n(r, e, -(r.x * e.x + r.y * e.y + r.z * e.z)));
}
var d = /* @__PURE__ */ function(e) {
	return e[e.D1 = 0] = "D1", e[e.D2 = 1] = "D2", e[e.ChAT = 2] = "ChAT", e[e.PV = 3] = "PV", e[e.DA = 4] = "DA", e[e.PSD = 5] = "PSD", e[e.Protein = 6] = "Protein", e[e.Contact = 7] = "Contact", e[e.Plastic = 8] = "Plastic", e[e.SST = 9] = "SST", e;
}({}), f = /* @__PURE__ */ function(e) {
	return e[e.Shaft = 0] = "Shaft", e[e.Body = 1] = "Body", e[e.Spine = 2] = "Spine", e[e.Axon = 3] = "Axon", e[e.Granule = 4] = "Granule", e[e.NewSpine = 5] = "NewSpine", e[e.Vesicle = 6] = "Vesicle", e[e.Nucleus = 7] = "Nucleus", e;
}({}), p = (e) => e < 760 ? Math.max(2.25, Math.min(3, e / 162)) : Math.min(6.4, Math.max(2.9, e / 377));
function m(e, t, n, r, i, o, s, c, l = 0, u = 0, d = 0) {
	e.push(t.x, t.y, t.z, r, n.x, n.y, n.z, i, o, s, c, l, u, d, (l === 0 || l === 3) && c > 0 ? a(t, n) : 0, 0);
}
function h(e, t, n, r, i, a, o = 4, s = 0, c = 0) {
	m(e, t, t, n, n, r, i, a, o, s, c);
}
var g = class {
	pos;
	label;
	seed;
	radius;
	branches = [];
	p = { step: 2 };
	rods = [];
	rng;
	target;
	trailing;
	distal;
	pull = t();
	tension = t();
	moving = !1;
	movable = !1;
	constructor(t, n, r, i) {
		this.pos = t, this.label = n, this.seed = r, this.radius = i, this.target = this.trailing = this.distal = t, this.rng = e(r);
	}
	plasticSites() {
		if (this.label >= 2) return;
		let t = e(this.seed * 277 + 91);
		for (let e of this.branches) if (!e.axon) for (let r = 1; r < e.nodes.length; r++) {
			let i = e.nodes[r];
			if (i.s < 30 || !t.chance(.2)) continue;
			let a = o(e.nodes[r - 1].p, i.p, t()), c = n(a, s(n(u(i.dir, t), i.dir, t.range(-.65, .65))), i.rad + t.range(1.37, 4.53)), l = t.range(.28, .69), d = .16 + t() ** 1.4 * 2.83, f = t.chance(.75) ? 8 : 6;
			m(this.rods, a, c, .16, .12, f, .84, i.s, 2, 0, d), m(this.rods, a, c, l, l, f, 1.31, i.s, 5, 0, d);
		}
	}
	world(e) {
		let t = c((e.s - 6) / 134);
		return n(e.p, o(o(this.pos, this.trailing, t), o(this.trailing, n(this.distal, this.pull), t), t));
	}
	carry(e) {
		if (!this.moving) return;
		let t = (t, n, r) => o(t, n, Math.min(1 - Math.exp(-e / r), e * 440 / (a(t, n) || 1)));
		this.pos = t(this.pos, this.target, .084), this.trailing = t(this.trailing, this.pos, .081), this.distal = t(this.distal, this.trailing, .147), a(this.distal, this.target) + a(this.pos, this.target) + a(this.trailing, this.target) < .018 && (this.pos = this.trailing = this.distal = this.target, this.moving = !1);
	}
};
function _(e, r, i) {
	let a = [];
	for (let o = 0; o < e * r / 1480; o++) {
		let o = t(i.range(-80, e + 80), i.range(-80, r + 80), i.range(-145, 145)), c = l(i);
		for (let e = 0; e < 97; e++) {
			c = s(n(c, l(i), .48));
			let e = n(o, c, i.range(3, 5));
			m(a, o, e, .17, .17, 4, i.range(.14, .44), 0, 3), i.chance(.43) && h(a, e, i.range(.22, .51), 4, i.range(.14, .34), 0), o = e;
		}
	}
	return a;
}
function v(e, t, n, r, i, a) {
	let o = new Uint16Array(e, t + r[0], n), s = new Int8Array(e, t + i[0], 3 * n), c = a ? new Uint8Array(e, t + a[0], n) : void 0, l = {
		n,
		parent: new Int32Array(n),
		pos: new Float32Array(3 * n),
		rad: new Float32Array(n),
		s: new Float32Array(n)
	};
	for (let e = 0; e < n; e++) {
		let t = o[e] ? e - o[e] : -1;
		l.parent[e] = t;
		let n = s[3 * e] / 8, r = s[3 * e + 1] / 8, i = s[3 * e + 2] / 8;
		t < 0 ? (l.pos.set([
			n,
			r,
			i
		], 3 * e), l.s[e] = Math.hypot(n, r, i)) : (l.pos[3 * e] = l.pos[3 * t] + n, l.pos[3 * e + 1] = l.pos[3 * t + 1] + r, l.pos[3 * e + 2] = l.pos[3 * t + 2] + i, l.s[e] = l.s[t] + Math.hypot(n, r, i)), l.rad[e] = c ? c[e] / 64 : .16;
	}
	return l;
}
function y(e, t, n, r, i) {
	let a = new DataView(e, t + n[0], 4 * r), o = i ? new Uint16Array(e, t + i[0], r) : void 0, s = [];
	for (let e = 0; e < r; e++) s.push({
		node: a.getUint16(4 * e, !0),
		type: a.getUint8(4 * e + 2),
		partner: a.getUint8(4 * e + 3),
		mate: o ? o[e] : 0
	});
	return s;
}
function b(e) {
	let n = new DataView(e, 0, 8);
	if (String.fromCharCode(...new Uint8Array(e, 0, 4)) !== "SNC1") throw Error("Not a circuit file");
	let r = n.getUint32(4, !0), i = JSON.parse(new TextDecoder().decode(new Uint8Array(e, 8, r))), a = 8 + r;
	return {
		templates: i.templates.map((t) => ({
			...v(e, a, t.n, t.parent, t.delta, t.rad),
			name: t.name,
			nmo: t.nmo,
			kind: t.kind,
			soma: t.soma,
			licence: t.licence
		})),
		cells: i.cells.map((n, r) => ({
			index: r,
			type: n.type,
			template: n.template,
			pos: t(n.pos[0], n.pos[1], n.pos[2]),
			quat: n.quat,
			axon: v(e, a, n.axon_n, n.axon[0], n.axon[1]),
			inputs: y(e, a, n.inputs, n.n_in),
			outputs: y(e, a, n.outputs, n.n_out, n.mates)
		})),
		nuclei: i.nuclei ? new Int16Array(e, a + i.nuclei[0], i.nuclei[1] / 2) : /* @__PURE__ */ new Int16Array(),
		report: i.report,
		credits: i.credits,
		licence: i.licence
	};
}
async function x(e) {
	let t = await fetch(e);
	if (!t.ok || !t.body) throw Error("Circuit unavailable: " + t.status);
	let n = new Uint8Array(await t.arrayBuffer());
	return b(n[0] === 31 && n[1] === 139 ? await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : n.buffer);
}
function S(e) {
	let [t, n, r, i] = e;
	return [
		1 - 2 * (r * r + i * i),
		2 * (n * r - i * t),
		2 * (n * i + r * t),
		2 * (n * r + i * t),
		1 - 2 * (n * n + i * i),
		2 * (r * i - n * t),
		2 * (n * i - r * t),
		2 * (r * i + n * t),
		1 - 2 * (n * n + r * r)
	];
}
// src/tissue/anchor.ts
var C = {
	0: d.D1,
	1: d.D2,
	2: d.ChAT,
	3: d.PV,
	9: d.SST
}, w = (e) => e === d.D1 || e === d.D2;
function T(e, n) {
	let r = Array(e.n);
	for (let i = 0; i < e.n; i++) {
		let a = e.pos[3 * i], o = e.pos[3 * i + 1], s = e.pos[3 * i + 2];
		r[i] = n ? t(n[0] * a + n[1] * o + n[2] * s, n[3] * a + n[4] * o + n[5] * s, n[6] * a + n[7] * o + n[8] * s) : t(a, o, s);
	}
	return r;
}
function E(e, t, n, i = (e) => 0) {
	let a = new Uint16Array(e.n);
	for (let t = 0; t < e.n; t++) e.parent[t] >= 0 && a[e.parent[t]]++;
	let o = [], c = Array(e.n), l = Array(e.n);
	for (let u = 0; u < e.n; u++) {
		let d = e.parent[u], f = s(d < 0 ? t[u] : r(t[u], t[d])), p = {
			p: t[u],
			s: e.s[u],
			rad: e.rad[u] + i(e.s[u]),
			dir: f
		};
		if (l[u] = p, d < 0 || a[d] > 1) {
			let t = {
				s0: d < 0 ? 0 : e.s[d],
				nodes: d < 0 ? [p] : [l[d], p],
				axon: n,
				terminal: !1
			};
			o.push(t), c[u] = t;
		} else c[u] = c[d], c[u].nodes.push(p);
		a[u] || (c[u].terminal = !0);
	}
	return {
		branches: o,
		at: l
	};
}
var D = (e) => (t) => e * .28 * Math.exp(-Math.max(0, t - e * .72) * .33);
function O(e, t, n, r, i) {
	for (let a of t) {
		let t = n.range(.56, 1.06);
		for (let o = 1; o < a.nodes.length; o++) {
			let s = a.nodes[o - 1], l = a.nodes[o];
			t = .66 * t + .34 * n.range(.32, 1.31);
			let u = r === f.Axon ? 1 : (1.04 - .17 * c(l.s / 210)) * c((l.s - e.radius * .45) / 5);
			m(e.rods, s.p, l.p, s.rad, l.rad, e.label, t * i * u, l.s, r);
		}
	}
}
function ee(e, t, n, r = 1) {
	for (let i of t) for (let t = 1; t < i.nodes.length; t++) {
		let a = i.nodes[t - 1], o = i.nodes[t], s = r * c((o.s - e.radius - 18) / 28) * (.82 + .18 * Math.sin(.11 * o.s + t)), l = Math.hypot(o.p.x - a.p.x, o.p.y - a.p.y, o.p.z - a.p.z), u = n.poisson(s * l);
		for (let t = 0; t < u; t++) k(e, a, o, n);
	}
}
function k(e, t, r, i, a) {
	let c = o(t.p, r.p, i()), l = s(n(u(r.dir, i), r.dir, i.range(-.5, .5))), p = n(c, l, t.rad + i.range(.42, 1.67)), h = i.range(.18, .41), g = i.chance(.12) ? d.Protein : e.label, _ = i(), v = a ?? (i.chance(.2) ? -i() - .01 : 0);
	m(e.rods, c, p, .12, .095, e.label, .84, r.s, f.Spine, _, v), m(e.rods, c, p, h, h, g, i.range(.64, 1.1), r.s, f.NewSpine, _, v), i.chance(.78) && m(e.rods, c, n(p, l, .45 * h), 0, Math.min(.24, i.lognormal(.13, .25)), d.PSD, Math.min(1.6, i.lognormal(.55, .5)), r.s, f.NewSpine, _, v);
}
function A(e, t, n) {
	for (let r of t) for (let t = 1; t < r.nodes.length; t++) {
		let i = r.nodes[t];
		i.s < e.radius + 10 || !n.chance(.1) || h(e.rods, i.p, Math.min(i.rad * n.range(1.08, 1.48), i.rad + .28), e.label, n.range(.23, .52), i.s);
	}
}
function j(e, i, a, o) {
	if (!i) {
		let r = o ? s(o) : l(a);
		return n(t(), r, e.radius * .92);
	}
	let c = o ? s(n(r(o, i.p), u(i.dir, a), .15)) : u(i.dir, a);
	return n(i.p, c, i.rad + .2);
}
function te(r, i, a, o = !0) {
	let s = C[i.type], c = 1e3 + i.index * 37, l = new g(n(i.pos, a), s, c, r.soma);
	l.record = i, l.template = r;
	let u = e(c * 13 + 5), p = E(r, T(r, S(i.quat)), !1, D(r.soma));
	l.dend = p.at;
	let m = e(c * 41).range(.61, 1.13) * (s === d.ChAT ? .33 : w(s) ? 1 : .72);
	h(l.rods, t(), l.radius, s, 1, 0, f.Body, u() * 60), O(l, p.branches, u, f.Shaft, s === d.ChAT ? .54 : 1), w(s) ? ee(l, p.branches, u) : A(l, p.branches, u), l.branches.push(...p.branches);
	let _ = T(i.axon);
	for (let e = 0; e < i.axon.n; e++) i.axon.rad[e] = s === d.ChAT ? .2 : w(s) && i.axon.s[e] < 40 ? .34 : .23;
	let v = E(i.axon, _, !0);
	l.axonAt = v.at, l.branches.push(...v.branches), O(l, v.branches, u, f.Axon, w(s) ? .75 : .54);
	let y = Math.min(1, 700 / Math.max(1, i.outputs.length));
	for (let e of i.outputs) {
		let t = v.at[e.node];
		t && u.chance(y) && h(l.rods, t.p, u.range(.32, .55), s, u.range(.49, .73), t.s, f.Axon);
	}
	let b = w(s) ? .06 : .03;
	for (let e of v.branches) for (let t = 1; t < e.nodes.length; t += 1) {
		if (!u.chance(b)) continue;
		let n = e.nodes[t];
		h(l.rods, n.p, u.range(.3, .48), s, u.range(.35, .6), n.s, f.Axon);
	}
	for (let e = 9; e < l.rods.length; e += 16) l.rods[e] *= m;
	return o && l.plasticSites(), l;
}
function ne(t, r, i) {
	let a = e(t.seed * 7 + 3);
	for (let e of r) {
		if (e.partner !== 255 && i(e.partner) || e.type === 2) continue;
		let r = e.node === 65535 ? void 0 : t.dend[e.node], o = r ? n(r.p, u(r.dir, a), r.rad + .05) : j(t, r, a);
		h(t.rods, o, Math.min(.28, a.lognormal(.16, .25)), d.Contact, Math.min(1.6, a.lognormal(.5, .5)), r?.s ?? 0);
	}
}
function re(e, r, i, a, o = !0) {
	let s = e.cells[0].pos, c = r === "band" ? t(.819 * i - s.x, .32 * a - s.y) : r === "phone" ? t(i / 2 - 22, a / 2 - 32) : t(i / 2 - 17, a / 2 + 14), l = r === "band" ? 40 : r === "phone" ? 76 : 110, u = /* @__PURE__ */ new Map(), d = [];
	for (let t of e.cells) {
		let r = n(t.pos, c);
		if (Math.hypot(Math.max(0, -r.x, r.x - i), Math.max(0, -r.y, r.y - a)) > l) continue;
		let s = te(e.templates[t.template], t, c, o);
		u.set(t.index, s), d.push(s);
	}
	return {
		cells: d,
		byIndex: u,
		origin: c
	};
}
// src/tissue/palette.ts
var M = [
	.328,
	.698,
	.95,
	.328,
	.698,
	.95,
	.44,
	.356,
	.157,
	.44,
	.356,
	.157,
	.3,
	.243,
	.107,
	.201,
	.8,
	.449,
	.328,
	.698,
	.95,
	.201,
	.8,
	.449,
	.201,
	.8,
	.449,
	.44,
	.356,
	.157
], N = [
	1.6,
	1.6,
	1.6,
	1.6,
	1.6,
	0,
	1.6,
	0,
	0,
	1.6
], ie = [
	.345,
	.735,
	1,
	1,
	.81,
	.357,
	.251,
	1,
	.562,
	0,
	0,
	0
], P = [
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	0,
	1,
	0,
	1,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	0,
	0,
	1,
	0,
	0,
	1,
	0,
	0
], F = [
	.95,
	0,
	0,
	0,
	.95,
	0,
	0,
	0,
	0,
	.44,
	0,
	0,
	0,
	.44,
	0,
	0,
	0,
	.3,
	0,
	0,
	0,
	0,
	.8,
	0,
	.95,
	0,
	0,
	0,
	0,
	0,
	.8,
	0,
	0,
	0,
	.8,
	0,
	0,
	.44,
	0,
	0
], I = [
	623,
	623,
	520,
	520,
	520,
	461,
	623,
	693,
	461,
	520
], L = [
	.66,
	.035,
	.1,
	.3,
	.7,
	.64,
	.56,
	.51,
	1,
	1,
	.54,
	.75
], R = [
	.7,
	.74,
	1.1,
	.9
], ae = [
	2.3,
	2.6,
	3
], oe = [
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	.5,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0
], z = (e) => `rgb(${[
	0,
	1,
	2
].map((t) => Math.round(255 * Math.min(1, Math.max(0, e(t))))).join(",")})`, B = [
	.984,
	.979,
	.96
], V = Array.from({ length: 10 }, (e, t) => {
	let n = P.slice(4 * t, 4 * t + 4).indexOf(1);
	return z((e) => L[3 * n + e] * (1 - Math.exp(-R[n] * 2.1)));
}), se = Array.from({ length: 10 }, (e, t) => z((e) => B[e] * Math.exp(-M[3 * t + e] * 1.27)));
function ce(e) {
	let t = document.createElement("canvas"), n = document.createElement("canvas"), r = t.getContext("2d"), i = n.getContext("2d");
	if (!r || !i) return;
	e.prepend(t);
	let a = e.classList.contains("ground--band"), o, s = () => {
		let s = e.clientWidth, c = e.clientHeight, l = s < 760, u = p(s), d = getComputedStyle(document.documentElement).colorScheme === "dark" ? V : se;
		document.querySelector(".scalebar")?.style.setProperty("--bar", u * 25 + "px"), t.width = n.width = s, t.height = n.height = c;
		let m = o ? re(o, a ? "band" : l ? "phone" : s < 1e3 ? "tablet" : "desktop", s / u, c / u, !1).cells : [];
		r.clearRect(0, 0, s, c);
		for (let [e, t, a] of [
			[
				1.6,
				3,
				.84
			],
			[
				.8,
				1.6,
				.39
			],
			[
				0,
				.8,
				.18
			]
		]) {
			let o = Math.max(.58, u * a);
			i.clearRect(0, 0, s, c), i.lineCap = "round";
			for (let n of m) {
				let r = n.rods;
				for (let a = 0; a < r.length; a += 16) {
					let o = Math.abs(r[a + 2] + n.pos.z) / 40;
					if (o < e || o >= t || r[a + 13] > 0) continue;
					let l = r[a + 11], p = l === f.Axon, m = u * (n.pos.x + r[a + 4]), h = u * (n.pos.y + r[a + 5]), g = u * (r[a + 7] + 6);
					if (m < -g || m > s + g || h < -g || h > c + g) continue;
					let _ = d[r[a + 8]];
					i.strokeStyle = _, i.fillStyle = _;
					let v = p ? .45 : l === f.Spine ? .4 : 1;
					if (i.globalAlpha = Math.min(1, r[a + 9] * Math.exp(-.5 * o * o) * v), i.beginPath(), l === f.Shaft || l === f.Spine || p && r[a + 14] > 0) i.moveTo(u * (n.pos.x + r[a]), u * (n.pos.y + r[a + 1])), i.lineTo(m, h), i.lineWidth = Math.max(.6, u * (r[a + 3] + r[a + 7])), i.stroke();
					else {
						let e = r[a + 7] * u;
						i.ellipse(m, h, e, l === f.Body ? .83 * e : e, r[a + 12], 0, Math.PI * 2), i.fill();
					}
				}
			}
			r.globalAlpha = .93, r.filter = `blur(${o}px)`, r.drawImage(n, 0, 0);
		}
		let h = document.querySelector(l ? ".who" : ".about")?.getBoundingClientRect();
		(h || a) && (r.globalCompositeOperation = "destination-out", r.filter = "blur(39px)", r.globalAlpha = .97, h ? r.fillRect(h.x - 39, h.y - e.getBoundingClientRect().top - 18, h.width + 78, (document.querySelector(".about")?.getBoundingClientRect().bottom ?? c) - h.y + 42) : r.fillRect(0, 0, .6 * s, c)), r.globalCompositeOperation = "destination-out", r.filter = "blur(12px)", r.globalAlpha = .79, r.fillRect(0, -12, s, 73), r.fillRect(0, c - 40, s, 55), e.classList.add("is-ready", "is-still");
	};
	new ResizeObserver(s).observe(e), document.addEventListener("nb-theme", s), x(new URL(
		/* @vite-ignore */
		"simneuron-circuit.bin",
		import.meta.url
	).href).then((e) => {
		o = e, s();
	}).catch(() => {});
}
// src/tissue/objective.vert?raw
var le = "#version 300 es\r\nprecision highp float;\r\n// Idealised optical section stack. Project the 3D cables once with a continuous axial\r\n// sensitivity window instead of scattering light from every plane across the image.\r\nlayout(location=0) in vec4 a;\r\nlayout(location=1) in vec4 b;\r\nlayout(location=2) in vec4 detail;\r\nlayout(location=3) in vec4 clock;\r\nuniform vec2 origin, lag, tail;\r\nuniform float z, focus, scale, time, dose, age, hover, zoom, transmission, inspect, bright, widthZ, mip;\r\nuniform vec3 point;\r\nuniform vec2 size;\r\nuniform vec4 stain[10];\r\nuniform float response[10], emission[10], density[8];\r\nflat out vec4 line, profile, blur;\r\nflat out vec4 colour;\r\nflat out float cluster;\r\nconst vec2 corners[4]=vec2[](vec2(0,-1),vec2(0,1),vec2(1,-1),vec2(1,1));\r\nvoid hide(){gl_Position=vec4(2,2,2,1);}\r\nvoid main(){\r\n  float s=detail.z, kind=detail.w, phase=clock.x, life=clock.y;\r\n  int label=int(detail.x);\r\n  float zMid=.5*(a.z+b.z)+z;\r\n  float dz=abs(zMid-focus);\r\n  float width=widthZ;\r\n  // Fluorescence is a maximum-intensity projection of a stack of thin optical sections: everything\r\n  // inside the stack is seen at its in-focus sharpness; the stack's ends roll off. Brightfield sums.\r\n  float h=mip>.5?dz/(.75*width):dz/width;\r\n  // Past here a cable is too dim (and, summed, too blurred) to see; a soma still shows a little further out.\r\n  if(h>(mip>.5?(kind==1.?2.2:2.):(kind==1.?2.95:2.6))){hide();return;}\r\n  float weight=mip>.5?exp(-.5*h*h*h*h):exp(-.5*h*h);\r\n  float f=zoom>0.?exp(zoom*3.35):1.;\r\n  float k=scale*f;\r\n  float s0=.155*emission[label]/520.;\r\n  float sigma=(s0+(mip>.5?.04:.18)*h*h)*k;\r\n  float growth=1.;\r\n  if(life<0.) growth=smoothstep(.02,.24,abs(fract(phase+time*(.004-.009*life))-.5));\r\n  if(life>0.) growth=smoothstep(max(.01,life-.5),life+.12,dose*1.15);\r\n  if(growth<.01){hide();return;}\r\n  vec3 p=a.xyz, q=mix(p,b.xyz,growth);\r\n  float factor=1.;\r\n  if(kind==5.||kind==2.) {\r\n    float swell=1.+.12*dose;\r\n    q=p+(q-p)*swell;\r\n    factor=1.+.115*dose;\r\n  }\r\n  if(kind==5.)p=q;\r\n  // Each endpoint follows its own cable distance; shared forks stay welded.\r\n  float t=clamp((s-6.)/134.,0.,1.);\r\n  vec2 pos=mix(mix(origin,lag,t),mix(lag,tail,t),t);\r\n  float t0=clamp((s-clock.z-6.)/134.,0.,1.);\r\n  vec2 start=mix(mix(origin,lag,t0),mix(lag,tail,t0),t0);\r\n  // Telecentric: lateral position does not depend on depth.\r\n  vec2 A=(p.xy+start)*scale;\r\n  vec2 B=(q.xy+pos)*scale;\r\n  if(zoom>0.){\r\n    vec2 pivot=scale*point.xy;\r\n    vec2 centre=mix(pivot,.5*size,smoothstep(0.,.51,zoom));\r\n    A=centre+(A-pivot)*f;\r\n    B=centre+(B-pivot)*f;\r\n  }\r\n  float rA=a.w*k*factor, rB=b.w*k*factor;\r\n  float reach=(kind==1.?1.4:1.)*max(rA,rB)+2.55*max(sigma,.6)+.5;\r\n  vec2 dir=B-A;dir=dot(dir,dir)<.0001?vec2(1,0):normalize(dir);\r\n  vec2 uv=corners[gl_VertexID];\r\n  vec2 screen=mix(A,B,uv.x)+reach*((uv.x*2.-1.)*dir+uv.y*vec2(dir.y,-dir.x));\r\n  gl_Position=vec4(screen/size*2.-1.,0,1);\r\n  line=vec4(A,B);\r\n  profile=vec4(rA,rB,sigma,k);\r\n  // Calcium indicators are kept out of the nucleus (a large one in MSNs); a plain FP would fill it, and\r\n  // a Golgi deposit fills the whole soma.\r\n  blur=vec4(growth,bright>.5?0.:response[label]>0.?.9:.17,kind,phase);\r\n  float delay=kind==3.?s*.001:s*.00048;\r\n  float dt=age-delay;\r\n  float flash=dt<=0.?0.:exp(-dt*2.65)*(1.-exp(-dt*29.));\r\n  // Which channel (fluorophore or chromogen) this label lands in.\r\n  vec4 dye=stain[label];\r\n  if(life>0.)dye=mix(dye,stain[8],.56);\r\n  if(kind==0.&&s>14.)dye=mix(dye,stain[8],.12*dose*smoothstep(14.,40.,s));\r\n  // A tagged synaptic cluster (PSD-95, gephyrin) is smaller than the resolution: drawn as a point.\r\n  cluster=(label==5||label==7)&&(kind==5.||a.xyz==b.xyz)?1.:0.;\r\n  // In a maximum projection a soma's brightest section holds the same label per volume as a dendrite.\r\n  float amount=mip>.5&&kind==1.?density[0]:density[int(kind)];\r\n  // Calcium: indicator-labelled cells brighten when they fire, in their own colour.\r\n  colour=weight*transmission*amount*dye*(detail.y+.17*hover+flash*response[label]);\r\n}\r\n", ue = "#version 300 es\r\nprecision highp float;\r\n// Label projected through the depth window. Integrate along each cable segment so\r\n// shared endpoints have the same brightness as the middle of a branch.\r\nflat in vec4 line, profile, blur;\r\nflat in vec4 colour;\r\nflat in float cluster;\r\nuniform float mip;\r\nout vec4 result;\r\n// One optical section holds at most ~2.2 um of label along z: a smooth minimum against that depth.\r\nfloat section(float v,float k){float T=2.2*k,q=v/T;return v/pow(1.+q*q*q,1./3.);}\r\nfloat hash(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));h+=dot(h,h.yzx+19.19);return fract((h.x+h.y)*h.z);}\r\n// Standard normal CDF (logistic fit, |error| < 2e-4).\r\nfloat Phi(float x){return 1./(1.+exp(-1.5976*x-.07056*x*x*x));}\r\n// A uniform disc of radius r (unit density) seen through a Gaussian blur s: a soft edge while sharp,\r\n// an energy-matched Gaussian once the blur exceeds the disc. Integral pi r^2 either way.\r\nfloat disc(float rho,float r,float s){\r\n  float edge=Phi((r-rho)/s)*r*r/(r*r+s*s);\r\n  float g=s*s+.25*r*r;\r\n  return mix(edge,r*r/(2.*g)*exp(-rho*rho/(2.*g)),smoothstep(.45,1.1,s/max(r,.001)));\r\n}\r\nvoid main(){\r\n  vec2 P=gl_FragCoord.xy;\r\n  float k=profile.w, kind=blur.z, sigma=profile.z;\r\n  vec2 d=P-line.xy, axis=line.zw-line.xy;\r\n  float len2=dot(axis,axis), len=sqrt(len2);\r\n  float value;\r\n  if(kind==1.){\r\n    // Continuous chord through an irregular soma, minus an eccentric nucleus.\r\n    // Broaden the silhouette at depth without onion rings from z quadrature.\r\n    float R=profile.x, seed=blur.w;\r\n    float theta=atan(d.y,d.x);\r\n    float rho=length(d)*(1.+.109*cos(2.*theta+seed)+.07*cos(3.*theta-seed)+.039*sin(5.*theta+seed));\r\n    vec2 u=d/R;\r\n    float rhoN=length(d+.13*R*vec2(cos(seed),sin(seed)));\r\n    float grain=.72+.36*hash(floor(u*11.+seed))+.2*hash(floor(u*26.+seed));\r\n    float chord=2.*R*sqrt(max(.08,1.-.92*rho*rho/(R*R)));\r\n    if(mip>.5){\r\n      // The brightest optical section through a soma holds only a section's depth of label (~2.2 um),\r\n      // so a soma is no brighter per pixel than its proximal dendrites; caps above and below the\r\n      // (indicator-free) nucleus keep its centre partly filled.\r\n      value=section(chord,k)*disc(rho,R,sigma)*(1.-.5*blur.y*disc(rhoN,.74*R,sigma));\r\n    }else{\r\n      float cyto=chord*disc(rho,R,sigma);\r\n      float core=1.48*R*sqrt(max(.08,1.-1.68*rhoN*rhoN/(R*R)))*disc(rhoN,.74*R,sigma);\r\n      value=max(0.,cyto-blur.y*core);\r\n    }\r\n    value*=mix(grain,1.,smoothstep(.06,.2,sigma/R));\r\n  }else if(cluster>.5){\r\n    // A synaptic tag cluster (a PSD ~0.3 um across) is below the resolution, so its image is the\r\n    // PSF, widened a little by the cluster's own size; its brightness is its fluorophore count.\r\n    vec2 c=kind==5.?line.zw:line.xy;\r\n    float r=max(profile.x,profile.y);\r\n    float s2=max(sigma*sigma+.25*r*r,.32);\r\n    vec2 e=P-c;\r\n    value=.5*k*r*r*exp(-.5*dot(e,e)/s2)/(2.*s2);\r\n  }else if(len<1e-3||kind==5.){\r\n    // Bead (bouton, punctum, spine head): a sphere, projected and blurred.\r\n    vec2 c=kind==5.?line.zw:line.xy;\r\n    float r=max(profile.x,profile.y);\r\n    float s=sigma;\r\n    // A sphere's column is a dome: flat core, soft shoulder, normalised to the sphere's volume.\r\n    float core=.5*r;\r\n    float s2=max(s*s+.09*r*r,.32), sh=sqrt(s2);\r\n    float x=max(0.,length(P-c)-core)/sh;\r\n    value=4./3.*r*r*r*exp(-.5*x*x)/(core*core+2.*s2+2.5066283*core*sh);\r\n  }else{\r\n    // Cable: a cylinder's chord profile (flat core, soft shoulders) blurred across, an erf along, so\r\n    // collinear segments sum to a seamless line.\r\n    float along=dot(d,axis)/len;\r\n    float t=clamp(along/len,0.,1.);\r\n    float r=mix(profile.x,profile.y,t)*blur.x;\r\n    float across=abs(d.x*axis.y-d.y*axis.x)/len;\r\n    if(mip>.5){\r\n      // Maximum projection: segments meet by taking the larger value, so each is a capsule (distance\r\n      // to the segment) with the cable's peak profile, and joints stay seamless without summing.\r\n      float dist=length(d-axis*t);\r\n      float core=.42*r;\r\n      float s=sqrt(max(sigma*sigma+.0784*r*r,.32));\r\n      float x=max(0.,dist-core)/s;\r\n      result=colour*section(3.14159265*r*r*exp(-.5*x*x)/(2.*core+2.5066283*s),k)/k;\r\n      return;\r\n    }\r\n    float core=.42*r;\r\n    float s=sqrt(max(sigma*sigma+.0784*r*r,.32));\r\n    float x=max(0.,across-core)/s;\r\n    float shape=exp(-.5*x*x)/(2.*core+2.5066283*s);\r\n    value=3.14159265*r*r*shape*(Phi(along/s)-Phi((along-len)/s));\r\n  }\r\n  // Column density of each channel's label, in micrometres.\r\n  result=colour*value/k;\r\n}\r\n", H = "#version 300 es\r\nprecision highp float;\r\nlayout(location=0) in vec4 a;\r\nlayout(location=1) in vec4 b;\r\nlayout(location=2) in vec4 detail;\r\nlayout(location=3) in vec4 clock;\r\nuniform vec2 size, tilt;\r\nuniform float time, dose, age, hover;\r\nuniform float nanoScale, zoom, transmission;\r\nuniform vec4 dyes[10];\r\nuniform float response[10];\r\nflat out vec4 line;\r\nflat out vec4 profile;\r\nflat out vec4 colour;\r\nflat out vec3 optics;\r\nconst vec2 corners[4]=vec2[](vec2(0,-1),vec2(0,1),vec2(1,-1),vec2(1,1));\r\nvoid main(){\r\n  float s=detail.z, kind=detail.w, phase=clock.x, life=clock.y;\r\n  float growth=1.;\r\n  if(life<0.) growth=smoothstep(.02,.24,abs(fract(phase+time*(.004-.009*life))-.5));\r\n  if(life>0.) growth=smoothstep(max(.01,life-.5),life+.12,dose*1.15);\r\n  if(growth<.01){gl_Position=vec4(2,2,2,1);return;}\r\n  vec3 p=a.xyz, q=mix(p,b.xyz,growth);\r\n  float factor=1.;\r\n  if(kind==5.||kind==2.) {\r\n    float swell=1.+.12*dose;\r\n    q=p+(q-p)*swell;\r\n    factor=1.+.115*dose;\r\n  }\r\n  if(kind==5.)p=q;\r\n  // The cleft reconstruction: its own sharp, near-isotropic rendering, tilted by the pointer.\r\n  float dz=abs(.5*(p.z+q.z));\r\n  float k=nanoScale*exp(-2.35*(1.-zoom));\r\n  vec2 A=.5*size+k*(p.xy+tilt*p.z*2.4);\r\n  vec2 B=.5*size+k*(q.xy+tilt*q.z*2.4);\r\n  float blur=min((.028+.012*dz*dz)*k,10.);\r\n  float sigma=sqrt(.225+blur*blur);\r\n  float R=max(a.w,b.w)*k+sigma*2.65+1.;\r\n  vec2 dir=B-A;dir=dot(dir,dir)<.0001?vec2(1,0):normalize(dir);\r\n  vec2 uv=corners[gl_VertexID];\r\n  vec2 screen=mix(A,B,uv.x)+R*((uv.x*2.-1.)*dir+uv.y*vec2(dir.y,-dir.x));\r\n  gl_Position=vec4(screen/size*2.-1.,0,1);\r\n  line=vec4(A,B);\r\n  profile=vec4(a.w*k*factor,b.w*k*factor,sigma,growth);\r\n  float attenuation=1./(1.+dz*dz*.049);\r\n  float delay=kind==3.?s*.001:s*.00048;\r\n  float dt=age-delay;\r\n  float flash=dt<=0.?0.:exp(-dt*2.65)*(1.-exp(-dt*29.));\r\n  int label=int(detail.x);\r\n  vec4 dye=dyes[label];\r\n  if(life>0.)dye=mix(dye,dyes[8],.56);\r\n  if(kind==0.&&s>14.)dye=mix(dye,dyes[8],.12*dose*smoothstep(14.,40.,s));\r\n  // Calcium: indicator-labelled cells brighten when they fire, in their own colour.\r\n  colour=transmission*attenuation*dye*(detail.y+.17*hover+flash*response[label]);\r\n  optics=vec3(kind,phase,flash);\r\n}\r\n", de = "#version 300 es\r\nprecision highp float;\r\nflat in vec4 line,profile;\r\nflat in vec4 colour;\r\nflat in vec3 optics;\r\nuniform vec2 size;\r\nout vec4 result;\r\nfloat hash(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));h+=dot(h,h.yzx+19.19);return fract((h.x+h.y)*h.z);}\r\nvoid main(){\r\n  vec2 d=gl_FragCoord.xy-line.xy;\r\n  vec2 axis=line.zw-line.xy;\r\n  float along=clamp(dot(d,axis)/max(.001,dot(axis,axis)),0.,1.);\r\n  float r=mix(profile.x,profile.y,along)*profile.w, sd=profile.z;\r\n  float h=length(d-axis*along);\r\n  float gain=1.;\r\n  if(optics.x==1.){\r\n    vec2 u=d/max(r,.001);\r\n    float seed=optics.y;\r\n    float theta=atan(u.y,u.x);\r\n    h*=1.+.109*cos(2.*theta+seed)+.07*cos(3.*theta-seed)+.039*sin(5.*theta+seed);\r\n    float grain=hash(floor(u*11.+seed));\r\n    float nucleus=length(u+.18*vec2(cos(seed),sin(seed)));\r\n    float cut=smoothstep(.33-sd*.025,.56+sd*.021,nucleus);\r\n    float granules=hash(floor(u*26.+seed));\r\n    gain=(.18+.75*cut+.24*grain+.22*granules)*(.9+.1*sin(13.*u.y+4.*sin(u.x*6.)+seed));\r\n    gain+=.23*exp(-120.*(nucleus-.47)*(nucleus-.47));\r\n    gain=mix(gain,.8,smoothstep(.8,8.,sd));\r\n  }\r\n  float width=sqrt(r*r*.49+sd*sd);\r\n  float power=min(1.,r/width);\r\n  float x=max(0.,h-r*.46)/(sd+r*.31);\r\n  float psf=exp(-.5*x*x);\r\n  if(optics.x==1.)psf=1.-smoothstep(r*.68-sd,r*1.01+sd*1.6,h);\r\n  if(optics.x==6.)psf+=3.5*exp(-.5*pow(abs(h-r)/(sd+r*.045),2.));\r\n  result=colour*gain*psf*pow(power,.86);\r\n}\r\n", fe = "#version 300 es\r\nprecision highp float;\r\n// Optical stack display: fluorescence in false colour, or transmitted light through a\r\n// Golgi-Cox impregnation. Photon noise is evaluated before the LUT.\r\nuniform sampler2D image;\r\nuniform vec2 size, pixels;\r\nuniform vec4 clearZone;\r\nuniform float light, zoom, compact, inspect, frame, exposure, halo, haloLod, photons;\r\nuniform vec3 channels[4];\r\nuniform vec4 gains;\r\nin vec2 uv;\r\nout vec4 outColor;\r\nfloat hash(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));h+=dot(h,h.yzx+19.19);return fract((h.x+h.y)*h.z);}\r\nvec3 hash3(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}\r\nfloat noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}\r\nvoid main(){\r\n  vec2 xy=vec2(uv.x,1.-uv.y)*size;\r\n  vec2 d=abs(xy-clearZone.xy)-clearZone.zw;\r\n  float blank=smoothstep(-32.,mix(88.,131.,smoothstep(930.,1290.,size.x)),length(max(d,0.))+min(max(d.x,d.y),0.));\r\n  float nav=smoothstep(34.,mix(122.,95.,compact),xy.y);\r\n  float foot=smoothstep(17.,90.,size.y-xy.y);\r\n  float transit=mix(.126+.874*blank,1.,inspect)*(.12+.88*nav)*(.34+.66*foot);\r\n  transit=mix(transit,1.,smoothstep(0.,.6,zoom));\r\n  ivec2 px=ivec2(gl_FragCoord.x,pixels.y-gl_FragCoord.y);\r\n  vec2 at=(vec2(px)+.5)/vec2(textureSize(image,0));\r\n  // Four channels: jRGECO1a, GCaMP6f, PSD-95 tag, gephyrin tag (or DAB, Fast Blue, Fast Red).\r\n  vec4 sharp=texelFetch(image,px,0);\r\n  vec4 scattered=.55*textureLod(image,at,haloLod)+.45*textureLod(image,at,haloLod+1.6);\r\n  vec4 signal=(sharp+halo*scattered)*exposure;\r\n  float mottling=noise(xy*.006)*.56+noise(xy*.024)*.27+noise(xy*.073)*.17;\r\n  float field=length(uv-.5);\r\n  // Photon statistics: shot noise on everything the pixel collects, plus ~1.5 e- read noise.\r\n  vec4 g=vec4(0);\r\n  for(int i=0;i<2;i++)g+=vec4(hash3(gl_FragCoord.xy+vec2(frame*17.31+float(i)*3.17,frame*7.73-float(i)*11.9)),\r\n    hash(gl_FragCoord.yx*1.37+vec2(frame*5.1+float(i)*9.7,float(i)*2.3)));\r\n  g=(g-1.)*2.44949;\r\n  if(light<.5){\r\n    // Autofluorescence (strongest in the blue band) and the camera offset, then a soft-knee LUT.\r\n    // Each channel gets its own LUT (soft knee, then its hue), and the channels are merged by screen\r\n    // blending, as an imaging package composites them: a saturated channel keeps its own colour.\r\n    vec3 auto=vec3(.024,.042,.077)+vec3(.032,.052,.083)*mottling;\r\n    vec4 electrons=(signal+.03+.05*vec4(.3,.5,1.,.2)*mottling)*photons;\r\n    vec4 counted=signal+sqrt(electrons+2.25)/photons*g;\r\n    vec4 y=1.-exp(-max(counted,0.)*gains*1.56);\r\n    vec3 keep=(1.-y.x*channels[0])*(1.-y.y*channels[1])*(1.-y.z*channels[2])*(1.-y.w*channels[3]);\r\n    vec3 rgb=auto+(1.-auto)*(1.-keep)*transit;\r\n    outColor=vec4(rgb-field*field*.034,1.);\r\n  }else{\r\n    vec3 slide=vec3(.984,.979,.96)-vec3(.049,.067,.036)*mottling;\r\n    // Beer-Lambert through the deposit's optical density (and the cleft's chromogens).\r\n    vec3 od=signal.x*channels[0]+signal.y*channels[1]+signal.z*channels[2]+signal.w*channels[3];\r\n    vec3 rgb=slide*mix(vec3(1),exp(-od*1.53),transit);\r\n    rgb+=sqrt(rgb*photons+2.25)/photons*g.xyz;\r\n    outColor=vec4(rgb-field*field*.034,1.);\r\n  }\r\n}\r\n", pe = [
	.86,
	.13,
	1.85,
	1.76,
	1.44,
	1.32,
	1,
	.078
], me = {
	dark: .96,
	light: .72
}, he = {
	dark: 540,
	light: 16e3
}, ge = [...ae, ...ie.slice(3)], U = "#version 300 es\nout vec2 uv;\nvoid main(){uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(2.*uv-1.,0,1);}";
function W(e, t, n) {
	let r = e.createProgram();
	for (let [i, a] of [[e.VERTEX_SHADER, t], [e.FRAGMENT_SHADER, n]]) {
		let t = e.createShader(i);
		e.shaderSource(t, a), e.compileShader(t), e.attachShader(r, t), e.deleteShader(t);
	}
	if (e.linkProgram(r), !e.getProgramParameter(r, e.LINK_STATUS)) throw Error((e.getAttachedShaders(r) || []).map((t) => e.getShaderInfoLog(t)).join(" ") + e.getProgramInfoLog(r));
	let i = {};
	for (let t = 0; t < e.getProgramParameter(r, e.ACTIVE_UNIFORMS); t++) {
		let n = e.getActiveUniform(r, t).name.replace("[0]", "");
		i[n] = e.getUniformLocation(r, n);
	}
	return {
		p: r,
		u: i
	};
}
var _e = class {
	gl;
	scale;
	cleft;
	zoom = 0;
	release = 0;
	get depthWidth() {
		return 40 + -23 * this.inspection;
	}
	get nanoScale() {
		let { width: e, height: t } = this.gl.canvas;
		return Math.min(e / 48, t / 45) / this.ratio;
	}
	open(e) {
		this.cleft = e, this.release = 0, this.load(e.static, void 0, "nanoStatic"), e.static = [], this.load([], void 0, "nanoStream");
	}
	close() {
		if (this.cleft) {
			for (let e of this.entries.filter((e) => e.role.startsWith("nano"))) this.unload(e);
			this.cleft = void 0, this.zoom = 0;
		}
	}
	objective;
	nano;
	camera;
	target;
	float;
	frame = 0;
	entries = [];
	timer;
	keep;
	pending = [];
	gpu = [];
	js = [];
	tilt = t();
	focus = 0;
	inspection = 0;
	light = !1;
	zone = [
		0,
		0,
		0,
		0
	];
	ratio = 1;
	constructor(e, t, n) {
		this.gl = e, this.scale = t, this.timer = n ? e.getExtension("EXT_disjoint_timer_query_webgl2") : null, this.keep = n, this.objective = W(e, le, ue), this.nano = W(e, H, de), this.camera = W(e, U, fe), this.float = !!(e.getExtension("EXT_color_buffer_float") || e.getExtension("EXT_color_buffer_half_float"));
	}
	allocate(e, t) {
		let n = this.gl;
		this.target && (n.deleteTexture(this.target.tex), n.deleteFramebuffer(this.target.fbo));
		let r = n.createTexture(), i = n.createFramebuffer();
		if (this.target = {
			tex: r,
			fbo: i
		}, n.bindTexture(n.TEXTURE_2D, r), n.texStorage2D(n.TEXTURE_2D, Math.floor(Math.log2(Math.max(e, t))) + 1, this.float ? n.RGBA16F : n.RGBA8, e, t), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR_MIPMAP_LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), n.bindFramebuffer(n.FRAMEBUFFER, i), n.framebufferTexture2D(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, r, 0), this.float && n.checkFramebufferStatus(n.FRAMEBUFFER) !== n.FRAMEBUFFER_COMPLETE) return this.float = !1, this.allocate(e, t);
		n.bindFramebuffer(n.FRAMEBUFFER, null);
	}
	resize(e, t, n = !1) {
		let r = this.gl;
		if (this.ratio = Math.min(devicePixelRatio, 1.75, Math.sqrt(26e5 / (e * t))), r.canvas.width = Math.round(e * this.ratio), r.canvas.height = Math.round(t * this.ratio), this.allocate(r.canvas.width, r.canvas.height), !n) {
			for (let e of this.entries) r.deleteBuffer(e.buffer), r.deleteVertexArray(e.vao);
			this.entries = [];
		}
	}
	load(e, t, n = t ? "cell" : "static") {
		let r = this.gl, i = r.createVertexArray(), a = r.createBuffer();
		if (r.bindVertexArray(i), r.bindBuffer(r.ARRAY_BUFFER, a), t && !t.movable && n === "cell") {
			let n = this.scale * this.ratio, i = -16 - t.pos.x, a = -16 - t.pos.y, o = r.canvas.width / n + 16 - t.pos.x, s = r.canvas.width / this.ratio < 760 ? 180 / this.scale : 0, c = r.canvas.height / n + 16 + s - t.pos.y, l = 0;
			for (let t = 0; t < e.length; t += 16) if (!(e[t] < i && e[t + 4] < i || e[t] > o && e[t + 4] > o || e[t + 1] < a && e[t + 5] < a || e[t + 1] > c && e[t + 5] > c)) {
				if (l !== t) for (let n = 0; n < 16; n++) e[l + n] = e[t + n];
				l += 16;
			}
			e.length = l;
		}
		let o = new Float32Array(e);
		r.bufferData(r.ARRAY_BUFFER, o, r.STATIC_DRAW);
		for (let e = 0; e < 4; e++) r.enableVertexAttribArray(e), r.vertexAttribPointer(e, 4, r.FLOAT, !1, 64, e * 16), r.vertexAttribDivisor(e, 1);
		let s = {
			vao: i,
			buffer: a,
			n: e.length / 16,
			c: t,
			role: n
		};
		return this.keep && (s.data = o), this.entries.push(s), s;
	}
	update(e, t) {
		let n = this.gl;
		n.bindBuffer(n.ARRAY_BUFFER, e.buffer), n.bufferData(n.ARRAY_BUFFER, new Float32Array(t), n.DYNAMIC_DRAW), e.n = t.length / 16, this.keep && (e.data = new Float32Array(t));
	}
	unload(e) {
		let t = this.entries.indexOf(e);
		t < 0 || (this.entries.splice(t, 1), this.gl.deleteBuffer(e.buffer), this.gl.deleteVertexArray(e.vao));
	}
	dump() {
		let e = [];
		for (let n of this.entries) {
			if (!n.data || n.role.startsWith("nano")) continue;
			let r = n.c?.pos || t();
			for (let t = 0; t < n.data.length; t += 16) {
				let i = n.data.subarray(t, t + 16);
				e.push(i[0] + r.x, i[1] + r.y, i[2] + r.z, i[3], i[4] + r.x, i[5] + r.y, i[6] + r.z, i[7], i[8], i[9], i[11], i[13], i[12]);
			}
		}
		return e;
	}
	readout(e, t, n, r) {
		let i = this.gl, a = new Float32Array(n * r * 4);
		return i.bindFramebuffer(i.FRAMEBUFFER, this.target.fbo), i.readPixels(e, t, n, r, i.RGBA, i.FLOAT, a), i.bindFramebuffer(i.FRAMEBUFFER, null), Array.from(a);
	}
	project(e) {
		return t(e.x * this.scale, e.y * this.scale, e.z);
	}
	ray(e, n) {
		return t(e.x / this.scale, e.y / this.scale, n);
	}
	stream(e, t) {
		if (e.n = t.length / 16, !e.n) return;
		let n = this.gl;
		n.bindBuffer(n.ARRAY_BUFFER, e.buffer), n.bufferData(n.ARRAY_BUFFER, new Float32Array(t), n.STREAM_DRAW);
	}
	render(e, n, r, i, a) {
		let o = this.gl, { width: s, height: c } = o.canvas, l = this.timer;
		if (l) {
			if (o.getParameter(l.GPU_DISJOINT_EXT)) {
				for (let e of this.pending) o.deleteQuery(e);
				this.pending = [];
			}
			for (; this.pending.length && o.getQueryParameter(this.pending[0], o.QUERY_RESULT_AVAILABLE);) {
				let e = this.pending.shift();
				this.gpu.push(o.getQueryParameter(e, o.QUERY_RESULT) * 1e-6), o.deleteQuery(e);
			}
			let e = o.createQuery();
			o.beginQuery(l.TIME_ELAPSED_EXT, e), this.pending.push(e);
		}
		let u = this.cleft, d = Math.min(1, Math.max(0, (this.zoom - .39) / .43)), f = u?.link.joint || t(), p = this.light ? "light" : "dark", m = this.float ? 1 : 1 / 8, h = me[p], g = this.scale * this.ratio;
		o.enable(o.BLEND);
		let _ = !this.light;
		o.blendEquation(_ ? o.MAX : o.FUNC_ADD), o.blendFunc(o.ONE, o.ONE), o.clearColor(0, 0, 0, 0);
		let { p: v, u: y } = this.objective;
		o.useProgram(v), o.uniform2f(y.size, s, c), o.uniform1f(y.focus, this.focus), o.uniform1f(y.scale, g), o.uniform1f(y.time, e), o.uniform1f(y.dose, n), o.uniform1f(y.inspect, this.inspection), o.uniform1f(y.widthZ, this.depthWidth), o.uniform1f(y.bright, +this.light), o.uniform1f(y.mip, +_), o.uniform4fv(y.stain, this.light ? oe : P), o.uniform1fv(y.response, N), o.uniform1fv(y.emission, I), o.uniform1fv(y.density, pe), o.uniform3f(y.point, f.x, f.y, f.z), o.uniform1f(y.zoom, this.zoom), o.uniform1f(y.transmission, (1 - d) * m);
		let b = this.entries.filter((e) => !e.role.startsWith("nano"));
		if (u && d > 0) {
			for (let e of this.entries) if (e.role === "nanoStream") {
				let t = [];
				u.draw(t, this.release), this.stream(e, t);
			}
		}
		for (let e of b) e.role === "extra" && this.stream(e, r);
		if (o.bindFramebuffer(o.FRAMEBUFFER, this.target.fbo), o.viewport(0, 0, s, c), o.clear(o.COLOR_BUFFER_BIT), d < 1) for (let e of b) {
			if (!e.n) continue;
			let t = e.c;
			o.bindVertexArray(e.vao), o.uniform2f(y.origin, t?.pos.x || 0, t?.pos.y || 0), o.uniform1f(y.z, t?.pos.z || 0), o.uniform2f(y.lag, t?.trailing.x || 0, t?.trailing.y || 0), o.uniform2f(y.tail, t ? t.distal.x + t.pull.x : 0, t ? t.distal.y + t.pull.y : 0), o.uniform1f(y.age, t ? i(t) : 99), o.uniform1f(y.hover, t && t === a ? 1 : 0), o.drawArraysInstanced(o.TRIANGLE_STRIP, 0, 4, e.n);
		}
		if (o.activeTexture(o.TEXTURE0), u && d > 0) {
			let t = this.nano;
			o.useProgram(t.p), o.blendEquation(o.MAX), o.uniform2f(t.u.size, s, c), o.uniform2f(t.u.tilt, this.tilt.x, this.tilt.y), o.uniform1f(t.u.time, e), o.uniform1f(t.u.dose, n), o.uniform4fv(t.u.dyes, this.light ? F : P), o.uniform1fv(t.u.response, N), o.uniform1f(t.u.zoom, this.zoom), o.uniform1f(t.u.nanoScale, this.nanoScale * this.ratio), o.uniform1f(t.u.transmission, d * m / h), o.uniform1f(t.u.age, 99), o.uniform1f(t.u.hover, 0), o.bindFramebuffer(o.FRAMEBUFFER, this.target.fbo), o.viewport(0, 0, s, c);
			for (let e of this.entries) e.role.startsWith("nano") && e.n && (o.bindVertexArray(e.vao), o.drawArraysInstanced(o.TRIANGLE_STRIP, 0, 4, e.n));
			o.blendEquation(o.FUNC_ADD);
		}
		o.disable(o.BLEND), o.bindVertexArray(null), o.bindFramebuffer(o.FRAMEBUFFER, null), o.viewport(0, 0, s, c), o.bindTexture(o.TEXTURE_2D, this.target.tex), o.generateMipmap(o.TEXTURE_2D);
		let x = this.camera;
		o.useProgram(x.p), o.uniform1f(x.u.light, +this.light), o.uniform1f(x.u.zoom, this.zoom), o.uniform1f(x.u.inspect, this.inspection), o.uniform2f(x.u.size, s / this.ratio, c / this.ratio), o.uniform2f(x.u.pixels, s, c), o.uniform4fv(x.u.clearZone, this.zone), o.uniform1f(x.u.compact, +(s / this.ratio < 760)), o.uniform1f(x.u.frame, this.frame = (this.frame + 1) % 997), o.uniform1f(x.u.exposure, h / m), o.uniform1f(x.u.halo, this.light ? 0 : .09 + .16 * d), o.uniform1f(x.u.haloLod, Math.log2(Math.max(2, 3.2 * g))), o.uniform1f(x.u.photons, he[p]), o.uniform3fv(x.u.channels, this.light ? ge : L), o.uniform4fv(x.u.gains, R), o.drawArrays(o.TRIANGLES, 0, 3), l && o.endQuery(l.TIME_ELAPSED_EXT);
	}
}, G = {
	RS: {
		a: .02,
		b: .2,
		c: -65,
		d: 8,
		inhibitory: !1
	},
	IB: {
		a: .02,
		b: .2,
		c: -55,
		d: 4,
		inhibitory: !1
	},
	CH: {
		a: .02,
		b: .2,
		c: -50,
		d: 2,
		inhibitory: !1
	},
	FS: {
		a: .1,
		b: .2,
		c: -65,
		d: 2,
		inhibitory: !0
	},
	LTS: {
		a: .02,
		b: .25,
		c: -65,
		d: 2,
		inhibitory: !0
	},
	SPN: {
		a: .02,
		b: .2,
		c: -65,
		d: 8,
		inhibitory: !0
	}
}, K = .5, q = 30, J = 2, Y = 0, ve = -75, ye = 3, be = 6, xe = .5, Se = 800, Ce = .3, we = .3, Te = 1.25, Ee = .45, De = 1, Oe = 8, ke = .5, Ae = .5, je = 500, Me = 2, Ne = .01, Pe = .001, Fe = 1e-5, Ie = 256, Le = 48, Re = 20, ze = Math.exp(-.5 / ye), Be = Math.exp(-.5 / be), Ve = K / 2, He = ke * 1e6 / je, Ue = Ae * 1e6 / je, We = class {
	cell;
	type;
	v = 0;
	u = 0;
	vRest = 0;
	uRest = 0;
	gE = 0;
	gI = 0;
	awake = !1;
	refractory = -1e400;
	spikes = [];
	mark = 0;
	pair = 0;
	counted = !1;
	decided = !1;
	release = !1;
	constructor(e, t) {
		this.cell = e, this.type = t, this.setType(t);
	}
	setType(e) {
		this.type = e;
		let t = 5 - e.b;
		this.vRest = (-t - Math.sqrt(Math.max(0, t * t - 22.4))) / .08, this.uRest = e.b * this.vRest, this.v = this.vRest, this.u = this.uRest;
	}
}, Ge = class {
	cells = [];
	synapses = [];
	time = 0;
	model = 0;
	busy = !1;
	cascade = {
		spikes: 0,
		start: 0,
		end: 0,
		count: 0
	};
	rng;
	neurons = /* @__PURE__ */ new Map();
	awake = [];
	heap = [];
	pool = [];
	carry = 0;
	stamp = 0;
	constructor(t = 1) {
		this.rng = e(t ^ 0x5bd1e995);
	}
	add(e) {
		this.cells.includes(e) || this.cells.push(e), this.neuron(e);
	}
	remove(e) {
		let t = this.cells.indexOf(e);
		t >= 0 && this.cells.splice(t, 1);
		for (let t = this.synapses.length - 1; t >= 0; t--) {
			let n = this.synapses[t];
			(n.pre === e || n.post === e) && this.synapses.splice(t, 1);
		}
		let n = this.neurons.get(e);
		if (!n) return;
		this.neurons.delete(e);
		let r = this.awake.indexOf(n);
		r >= 0 && this.awake.splice(r, 1);
		let i = this.heap.filter((e) => e.target !== n);
		if (i.length !== this.heap.length) {
			this.heap.length = 0;
			for (let e of i) this.push(e);
		}
	}
	connect(e) {
		let t = {
			...e,
			born: this.time,
			x: 1,
			used: -1e400,
			released: -1e400
		};
		return this.neuron(t.pre), this.neuron(t.post), this.synapses.push(t), t;
	}
	disconnect(e) {
		let t = this.synapses.indexOf(e);
		t >= 0 && this.synapses.splice(t, 1);
	}
	setType(e, t) {
		let n = this.neuron(e);
		n.setType(G[t]), n.gE = n.gI = 0;
	}
	typeOf(e) {
		let t = this.neuron(e).type;
		return Object.keys(G).find((e) => G[e] === t) ?? "RS";
	}
	fire(e, t = 1) {
		let n = this.neuron(e);
		this.begin();
		for (let e = 0; e < t; e++) {
			let t = Math.max(this.model + e * Oe, n.refractory);
			e === 0 && t <= this.model ? this.spike(n, this.model, this.time) : this.schedule(t, n, 0, !1, !0, null);
		}
	}
	step(e) {
		let t = this.time;
		if (this.time += e, !this.awake.length && !this.heap.length) {
			this.carry = 0, this.busy && this.end();
			return;
		}
		let n = this.busy || this.heap.length ? 1 / 30 : 1;
		n < 1 && !this.busy && this.begin(), this.carry += e * 1e3 * n;
		let r = Math.floor(this.carry / K);
		this.carry -= r * K, r = Math.min(r, n < 1 ? Ie : Le);
		let i = this.model, a = !1;
		for (let e = 0; e < r; e++) {
			let e = this.model;
			for (; this.heap.length && this.heap[0].t <= e + Ve;) {
				let r = this.pop(), a = Math.min(this.time, t + (e - i) / (1e3 * n));
				r.force ? e >= r.target.refractory ? this.spike(r.target, e, a) : this.schedule(r.target.refractory, r.target, 0, !1, !0, null) : (r.inhibitory ? r.target.gI += r.g : r.target.gE += r.g, r.from && (r.from.released = a), this.wake(r.target)), this.pool.push(r);
			}
			let r = e + K;
			this.model = r;
			let o = Math.min(this.time, t + (r - i) / (1e3 * n));
			a = !1;
			for (let t = this.awake.length - 1; t >= 0; t--) {
				let n = this.awake[t], i = n.type;
				if (e < n.refractory) n.v = i.c;
				else {
					let e = n.gE * (Y - n.v) + n.gI * (ve - n.v), t = n.v;
					t += Ve * (.04 * t * t + 5 * t + 140 - n.u + e), t < q && (t += Ve * (.04 * t * t + 5 * t + 140 - n.u + e)), n.v = t;
				}
				n.gE *= ze, n.gI *= Be, n.v >= q ? (this.spike(n, r, o), a = !0) : (n.u += K * i.a * (i.b * n.v - n.u), n.v > n.vRest + Me || n.gE > Ne || n.gI > Ne || r < n.refractory ? a = !0 : Math.abs(n.v - n.vRest) < Pe && Math.abs(n.u - n.uRest) < Pe && n.gE + n.gI < Fe && (n.v = n.vRest, n.u = n.uRest, n.gE = n.gI = 0, n.awake = !1, this.awake[t] = this.awake[this.awake.length - 1], this.awake.pop()));
			}
		}
		r === 0 && (a = this.busy), this.busy && !a && !this.heap.length ? this.end() : !this.busy && (a || this.heap.length) && this.begin();
	}
	spikes(e) {
		let t = this.neurons.get(e);
		if (!t || !t.spikes.length) return Ke;
		let n = t.spikes;
		for (; n.length && n[0] < this.time - Re;) n.shift();
		return n;
	}
	arrival(e, t, n) {
		return Math.max(0, t) / (n ? He : Ue);
	}
	lastRelease(e) {
		return e.released ?? -1e400;
	}
	neuron(e) {
		let t = this.neurons.get(e);
		return t || (t = new We(e, G.RS), this.neurons.set(e, t)), t;
	}
	wake(e) {
		e.awake || (e.awake = !0, this.awake.push(e));
	}
	begin() {
		this.busy || (this.busy = !0, this.carry = 0, this.cascade.spikes = 0, this.cascade.start = this.time, this.cascade.end = NaN);
	}
	end() {
		this.busy = !1, this.cascade.end = this.time, this.cascade.count++;
	}
	spike(e, t, n) {
		let r = e.type;
		for (e.v = r.c, e.u += r.d, e.refractory = t + J, e.spikes.push(n); e.spikes[0] < n - Re;) e.spikes.shift();
		if (this.wake(e), this.begin(), this.cascade.spikes++, this.cascade.spikes >= 48) for (let e of this.awake) e.gI += De;
		this.propagate(e, t);
	}
	propagate(e, t) {
		let n = e.cell, r = this.synapses, i = ++this.stamp;
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			if (t.pre !== n || !(t.strength > 0)) continue;
			let a = this.neuron(t.post);
			a.mark !== i && (a.mark = i, a.pair = 0, a.counted = !1, a.decided = !1), a.pair += t.strength;
		}
		let a = 0;
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			if (t.pre !== n || !(t.strength > 0)) continue;
			let i = this.neuron(t.post);
			i.counted || (i.counted = !0, i.pair = Math.min(1, i.pair / Ee), a += i.pair);
		}
		if (a === 0) return;
		let o = this.cascade.spikes, s = Math.min(1, Math.max(0, (48 - o) / 24));
		if (s <= 0) return;
		let c = e.type.inhibitory, l = (c ? 1 : Te / Math.max(1, a)) * s, u = this.rng(), d = 0, f = o === 1 ? r.find((e) => e.pre === n && e.evoked && e.strength > 0)?.post : void 0, p = n.branches, m = n.p.step;
		for (let e = 0; e < r.length; e++) {
			let i = r[e];
			if (i.pre !== n || !(i.strength > 0)) continue;
			let o = this.neuron(i.post);
			if (!o.decided) {
				o.decided = !0;
				let e = f ? i.post === f ? s : Math.min(1, .25 * s * o.pair / Math.max(1, a - 1)) : Math.min(1, l * o.pair), t = d;
				d += e, o.release = e >= 1 || Math.ceil(d - u) > Math.ceil(t - u);
			}
			if (!o.release) continue;
			let h = p[i.preBranch];
			if (!h) continue;
			i.x = 1 - (1 - i.x) * Math.exp(-(t - i.used) / Se);
			let g = xe * i.x;
			i.x -= g, i.used = t;
			let _ = (c ? we : Ce) * Math.min(1, i.strength) * (g / xe), v = this.arrival(n, i.cableLength ?? h.s0 + i.preNode * m, !0) * 1e3 / 30;
			this.schedule(t + v, o, _, c, !1, i);
		}
	}
	schedule(e, t, n, r, i, a) {
		let o = this.pool.pop() ?? {
			t: 0,
			target: t,
			g: 0,
			inhibitory: !1,
			force: !1,
			from: null
		};
		o.t = e, o.target = t, o.g = n, o.inhibitory = r, o.force = i, o.from = a, this.push(o);
	}
	push(e) {
		let t = this.heap, n = t.length;
		for (t.push(e); n > 0;) {
			let r = n - 1 >> 1;
			if (t[r].t <= e.t) break;
			t[n] = t[r], n = r;
		}
		t[n] = e;
	}
	pop() {
		let e = this.heap, t = e[0], n = e.pop();
		if (e.length) {
			let t = 0;
			for (;;) {
				let r = 2 * t + 1;
				if (r >= e.length) break;
				let i = r + 1, a = i < e.length && e[i].t < e[r].t ? i : r;
				if (e[a].t >= n.t) break;
				e[t] = e[a], t = a;
			}
			e[t] = n;
		}
		return t;
	}
}, Ke = [], qe = (e, t, n) => ((Math.floor(e / 3) + 2048) * 4096 + Math.floor(t / 3) + 2048) * 4096 + Math.floor(n / 3) + 2048, Je = {
	"0-0": [
		"nac",
		.988,
		3,
		2,
		1
	],
	"0-1": [
		"nac",
		.52,
		3,
		2,
		1
	],
	"1-0": [
		"nac",
		.78,
		4,
		2,
		1
	],
	"1-1": [
		"nac",
		1,
		4,
		2,
		1
	],
	"3-0": [
		"proximal",
		.5,
		5,
		2,
		1
	],
	"3-1": [
		"proximal",
		.5,
		5,
		2,
		.9
	],
	"2-0": [
		null,
		.5,
		10,
		15,
		.1
	],
	"2-1": [
		null,
		.5,
		10,
		10,
		.1
	],
	"9-0": [
		"distal",
		1,
		15,
		3,
		.3
	],
	"9-1": [
		"distal",
		1,
		15,
		3,
		.3
	]
}, X = [
	0,
	10,
	25,
	50,
	100,
	150,
	400
], Ye = [
	1.06,
	.92,
	.7,
	.6,
	.53,
	.49,
	.46
];
function Xe(e) {
	for (let n = 1; n < X.length; n++) if (e <= X[n]) return o(t(Ye[n - 1]), t(Ye[n]), (e - X[n - 1]) / (X[n] - X[n - 1])).x;
	return .46;
}
var Ze = s(t(.36, .5, .79)), Qe = 24, $e = 170, et = 300, tt = 2300, nt = class extends g {
	plan = [];
	at = [];
	spines = [];
	marks = [];
	kids = [];
	clock = 0;
	end = 0;
	done = !1;
	type;
	locked = !1;
	ghosts = 0;
	emitted = /* @__PURE__ */ new Set();
	scanned = 0;
	order = [];
	pairs = /* @__PURE__ */ new Map();
	seen = /* @__PURE__ */ new Set();
	random;
	constructor(t, n, r, i, o) {
		let s = e(r);
		super(t, n === 0 ? d.D1 : d.D2, r, s.range(6, 7.4)), this.type = n, this.movable = !0, this.random = e(r * 31 + 7), this.dendrites(s, i), this.axon(s);
		let l = this.plan.map(() => []);
		this.plan.forEach((e, t) => e.parent >= 0 && l[e.parent].push(t)), this.kids = l, this.end = Math.max(...this.plan.map((e) => e.t));
		for (let e = 1; e < this.plan.length; e++) {
			let t = this.plan[e], n = t.parent;
			if (n < 0) continue;
			let r = a(t.p, this.plan[n].p);
			if (t.axon) s.chance(o.outPerUm * r) && this.marks.push({
				node: e,
				t: t.t + .2,
				bouton: !0
			});
			else {
				let i = +c((t.s - this.radius - 18) / 28);
				for (let a = s.poisson(i * r); a > 0; a--) this.spines.push({
					a: n,
					b: e,
					t: t.t + s.range(1.2, 3.4),
					seed: s() * 1e6
				});
				s.chance(o.inPerUm * r) && this.marks.push({
					node: e,
					t: t.t + s.range(2, 5),
					bouton: !1
				});
			}
		}
		this.order = this.plan.map((e, t) => t).sort((e, t) => this.plan[e].t - this.plan[t].t), this.sectionize();
	}
	add(e, t, n, r, i) {
		return this.plan.push({
			p: e,
			parent: t,
			s: n,
			rad: i ? n < 40 ? .34 : .23 : Xe(Math.max(0, n - this.radius)) * (.9 + .2 * this.rng()),
			t: r,
			axon: i
		}), this.plan.length - 1;
	}
	dendrites(e, a) {
		let o = this.radius, c = e.normal() * 16 + 148, d = [];
		for (; d.length < 520;) {
			let r = n(t(), l(e), 170 * Math.cbrt(e()));
			e() < .3 + .7 * a(r) && d.push(r);
		}
		let f = d.map(() => !0), p = e() < .12 ? 3 : e() < .43 ? 4 : e() < .79 ? 5 : 6, m = [];
		for (let n = 0; n < p; n++) {
			let n = t(1), r = -1e400;
			for (let t = 0; t < 24; t++) {
				let t = l(e), i = m.reduce((e, n) => Math.max(e, t.x * n.x + t.y * n.y + t.z * n.z), -1);
				-i > r && (r = -i, n = t);
			}
			m.push(n);
		}
		let h = [
			.9,
			.65,
			.4,
			.2,
			.05
		], g = /* @__PURE__ */ new Map(), _ = (e) => {
			let t = [], n = Math.floor(e.x / 7), r = Math.floor(e.y / 7), i = Math.floor(e.z / 7);
			for (let e = -1; e <= 1; e++) for (let a = -1; a <= 1; a++) for (let o = -1; o <= 1; o++) {
				let s = g.get(((n + e + 512) * 1024 + r + a + 512) * 1024 + i + o + 512);
				s && t.push(...s);
			}
			return t;
		}, v = (e) => {
			let t = this.plan[e].p, n = ((Math.floor(t.x / 7) + 512) * 1024 + Math.floor(t.y / 7) + 512) * 1024 + Math.floor(t.z / 7) + 512, r = g.get(n);
			r || g.set(n, r = []), r.push(e);
		}, y = (t, n, r, i) => {
			let a = r < h.length && e() < h[r];
			return {
				i: t,
				d: n,
				order: r,
				left: a ? Math.max(4, r === 0 ? e.lognormal(9, .35) : e.lognormal(15, .55)) : Math.min(170, Math.max(20, e.lognormal(78, .38))),
				fork: a,
				speed: e.range(.62, 1),
				wait: i,
				own: [t]
			};
		}, b = m.map((r) => y(this.add(n(t(), r, o * .85), -1, o * .85, .35, !1), r, 0, e.range(0, .5))), x = 2 / 26;
		for (let a = 0, o = .35; b.length && a < 4e3; a++, o += x) {
			let a = [];
			for (let p of b) {
				if (p.wait > 0) {
					p.wait -= x, a.push(p);
					continue;
				}
				if (e() > p.speed) {
					a.push(p);
					continue;
				}
				let m = this.plan[p.i], h = t();
				for (let e = 0; e < d.length; e++) {
					if (!f[e]) continue;
					let t = r(d[e], m.p), a = i(t);
					a < 7 ? f[e] = !1 : a < 32 && (h = n(h, t, 1 / a));
				}
				let g = t();
				for (let e of _(m.p)) {
					if (p.own.includes(e)) continue;
					let t = r(m.p, this.plan[e].p), a = i(t);
					a > .01 && a < 7 && (g = n(g, t, (1 - a / 7) / a));
				}
				let b = s(m.p), S = s(n(n(n(n(p.d, l(e), .25), b, .035), s(h), i(h) > 0 ? .05 : 0), g, .13)), C = n(m.p, S, 2);
				if (p.i = this.add(C, p.i, m.s + 2, o, !1), v(p.i), p.own.push(p.i), p.own.length > 8 && p.own.shift(), p.d = S, p.left -= 2, i(C) > c) continue;
				if (p.left > 0) {
					a.push(p);
					continue;
				}
				if (!p.fork) continue;
				let w = (e.normal() * 6 + 34) * Math.PI / 180, T = e.range(.35, .65), E = u(S, e);
				for (let r of [w * 2 * T, -w * 2 * (1 - T)]) S = s(n(n(t(), p.d, Math.cos(r)), E, Math.sin(r))), a.push(y(p.i, S, p.order + 1, e.range(.15, .4)));
			}
			b = a;
		}
	}
	axon(e) {
		let a = this.radius, o = Math.sqrt(.01), c = (t) => u(t, e), l = 0, d = (t, n, r = !1) => ({
			i: t,
			d: n,
			main: r,
			next: this.plan[t].s + Math.max(6, -Math.log(1 - e()) * Qe),
			F: Math.max(90, e.normal() * 35 + $e),
			end: this.plan[t].s + et * e.range(.6, 1),
			speed: r ? 1 : e.range(.55, .9)
		}), f = s(n(Ze, t(e.normal(), e.normal(), e.normal()), .3)), p = [d(this.add(n(t(), f, a * .9), -1, a * .9, .9, !0), f, !0)];
		for (let a = 0, u = .9; p.length && a < 6e3; a++, u += .045454545454545456) {
			let a = [];
			for (let f of p) {
				if (e() > f.speed) {
					a.push(f);
					continue;
				}
				let p = this.plan[f.i], m = i(p.p), h = f.d;
				f.main ? h = s(n(n(h, c(h), o * .45), r(Ze, h), .02)) : (h = n(h, c(h), o), m > .72 * f.F && (h = n(h, p.p, -.015 / m * (m / f.F))), h = s(h));
				let g = n(p.p, h, 2), _ = p.s + 2;
				if (f.i = this.add(g, f.i, _, u, !0), f.d = h, l += 2, f.main) {
					if (_ > 700) continue;
					if (_ < 190 && e() < 2 / 36) {
						let e = 70 * Math.PI / 180;
						a.push(d(f.i, s(n(n(t(), h, Math.cos(e)), c(h), Math.sin(e)))));
					}
					a.push(f);
				} else if (!(_ > f.end || i(g) > f.F || l > tt * 1.6)) {
					if (_ >= f.next && l < tt) {
						let r = (30 + e.normal() * 6) * Math.PI / 180, i = c(h);
						for (let e of [1, -1]) a.push(d(f.i, s(n(n(t(), h, Math.cos(r)), i, e * Math.sin(r)))));
					} else a.push(f);
				}
			}
			p = a;
		}
	}
	fresh() {
		let e = [];
		for (; this.scanned < this.order.length && this.plan[this.order[this.scanned]].t <= this.clock;) e.push(this.order[this.scanned++]);
		return e;
	}
	rescan() {
		this.scanned = 0;
		for (let [e, t] of this.pairs) t.connected || this.pairs.delete(e);
		this.seen.clear();
	}
	touch(e, t, r, i, s, c) {
		let l = this.plan[e];
		if (l.parent < 0) return [];
		let u = n(this.plan[l.parent].p, this.pos), d = n(l.p, this.pos), f = l.axon ? t : r, p = [], m = Math.max(1, Math.round(a(u, d)));
		for (let t = 0; t <= m; t++) {
			let n = o(u, d, t / m), r = qe(n.x, n.y, n.z), a = f.get(r);
			if (a) for (let t = 0; t < a.length; t += 3) {
				let o = i[a[t]], u = a[t] + ":" + r + ":" + +l.axon;
				if (this.seen.has(u)) continue;
				this.seen.add(u);
				let d = s(o, a[t + 1], !l.axon);
				if (!d) continue;
				let f = this.at[e], m = l.axon ? {
					pre: this,
					post: o,
					preNode: f,
					postNode: d,
					s: a[t + 2],
					at: n
				} : {
					pre: o,
					post: this,
					preNode: d,
					postNode: f,
					s: l.s,
					at: n
				}, h = l.axon ? this.type : c(o), g = l.axon ? c(o) : this.type;
				p.push(...this.prune(m, h + "-" + g, (l.axon ? "o" : "i") + a[t]));
			}
		}
		return p;
	}
	prune(e, t, n) {
		let r = Je[t];
		if (!r) return [];
		let i = this.random, a = this.pairs.get(n);
		a || this.pairs.set(n, a = {
			rule: r,
			u: i(),
			keep: i() < r[4],
			m: 0,
			accepted: [],
			connected: !1
		});
		let [o, s, c, l] = r, u = e.s, d = o === "nac" ? 1.3 * u : u, f = o === "distal" || o === "nac" ? 1 - Math.exp(-((.4 * d / 60) ** 2)) : o === "proximal" ? Math.exp(-((.5 * d / 60) ** 2)) : 1;
		return i() > f || i() > s || (a.m++, i() > Math.min(1, 2 * c / ((1 + Math.exp(-(a.m - c) / 5)) * a.m))) ? [] : (a.accepted.push(e), a.connected ? [e] : !a.keep || 1 / (1 + Math.exp(-8 / l * (a.accepted.length - l))) < a.u ? [] : (a.connected = !0, a.accepted));
	}
	draw() {
		let i = [], a = this.clock, l = this.plan, p = c((a - .05) / .6);
		h(i, t(), this.radius * (.35 + .65 * p), this.label, p, 0, f.Body, this.seed % 60);
		let g = 0;
		for (let e = 0; e < l.length; e++) {
			let t = l[e];
			if (t.parent < 0) continue;
			let n = l[t.parent];
			if (n.t > a) continue;
			let r = t.t <= a ? 1 : c((a - n.t) / Math.max(.001, t.t - n.t)), s = r >= 1 ? t.p : o(n.p, t.p, r);
			m(i, n.p, s, n.rad, t.rad, this.label, t.axon ? .75 : 1, t.s, t.axon ? f.Axon : f.Shaft), (r < 1 || !this.kids[e].length && a - t.t < .5) && g++ < 160 && h(i, s, t.axon ? .5 : .85, d.Protein, .9, t.s, t.axon ? f.Axon : f.Granule);
		}
		for (let t of this.spines) {
			if (t.t > a) continue;
			let n = e(t.seed), o = l[t.a], u = l[t.b], d = (e) => ({
				p: e.p,
				s: e.s,
				rad: e.rad,
				dir: s(r(u.p, o.p))
			}), f = this.rods;
			if (this.rods = i, k(this, d(o), d(u), n, 0), this.rods = f, a - t.t < .6) {
				let e = c((a - t.t) / .6);
				for (let t = i.length - 32; t < i.length; t += 16) i[t + 4] = i[t] + (i[t + 4] - i[t]) * e, i[t + 5] = i[t + 1] + (i[t + 5] - i[t + 1]) * e, i[t + 6] = i[t + 2] + (i[t + 6] - i[t + 2]) * e;
			}
		}
		let _ = e(this.seed * 5 + 1);
		for (let e of this.marks) {
			let t = l[e.node], o = e.bouton ? _.range(.32, .55) : _.range(.26, .4), p = e.bouton ? t.p : n(t.p, u(s(r(t.p, l[t.parent].p)), _), t.rad + .2);
			e.t > a || h(i, p, o * c((a - e.t) / .5 + .2), e.bouton ? this.label : d.Contact, e.bouton ? .76 : .42, t.s, e.bouton ? f.Axon : f.Granule);
		}
		return a > this.end + 3.6 && (this.done = !0), i;
	}
	appeared(e, t = 26) {
		let n = [];
		return this.marks.forEach((r, i) => {
			if (this.emitted.has(i) || r.t > this.clock) return;
			let a = this.at[r.node];
			!a || Math.abs(this.pos.z + a.p.z - e) > t || (this.emitted.add(i), n.push({
				node: a,
				bouton: r.bouton
			}));
		}), n;
	}
	sectionize() {
		let e = this.plan.length, t = {
			n: e,
			pos: new Float32Array(3 * e),
			parent: new Int32Array(e),
			rad: new Float32Array(e),
			s: new Float32Array(e)
		};
		this.plan.forEach((e, n) => {
			t.pos.set([
				e.p.x,
				e.p.y,
				e.p.z
			], 3 * n), t.parent[n] = e.parent, t.rad[n] = e.rad, t.s[n] = e.s;
		});
		let { branches: n, at: r } = E(t, this.plan.map((e) => e.p), !1), i = new Map(r.map((e, t) => [e, t]));
		for (let e of n) e.axon = this.plan[i.get(e.nodes.at(-1))].axon;
		this.branches = n, this.at = r;
	}
}, rt = (e) => ({
	p: t(),
	s: 0,
	rad: e.radius,
	dir: t(1)
});
function it(t, i) {
	let a = [];
	for (let o of t) {
		let t = e(o.seed * 3 + 11);
		for (let e of o.record.outputs) {
			let s = e.partner === 255 ? void 0 : i.get(e.partner), c = o.axonAt[e.node];
			if (!s || !c) continue;
			let l = e.mate === 65535 ? void 0 : s.dend[e.mate], u = n(o.pos, c.p), p = n(j(s, l, t, r(u, s.pos)), r(s.pos, o.pos));
			h(o.rods, p, t.range(.32, .42), d.Contact, 1, c.s + .6, f.Axon), a.push({
				a: o,
				b: s,
				pre: c,
				post: l ?? rt(s),
				i: 0,
				j: e.node,
				k: 0,
				l: e.mate,
				joint: u,
				reach: 1
			});
		}
		let c = o.record.outputs.filter((e) => e.partner === 255 && o.axonAt[e.node] && Math.abs(o.pos.z + o.axonAt[e.node].p.z) < 26), u = Math.max(1, Math.floor(c.length / 5));
		for (let e = 0; e < c.length; e += u) {
			let i = c[e], u = o.axonAt[i.node], p = n(o.pos, u.p), m = new g(n(p, l(t), 9), C[i.type] ?? d.D1, o.seed * 97 + e, 6.5), _ = r(m.pos, p);
			h(o.rods, n(u.p, s(_), .55), t.range(.3, .4), d.Contact, .9, u.s + .6, f.Axon), a.push({
				a: o,
				b: m,
				pre: u,
				post: {
					p: r(p, m.pos),
					s: 40,
					rad: .6,
					dir: s(_)
				},
				i: 0,
				j: i.node,
				k: 0,
				l: 0,
				joint: p,
				reach: 1
			});
		}
	}
	return a;
}
var at = {
	[d.D1]: "SPN",
	[d.D2]: "SPN",
	[d.PV]: "FS",
	[d.SST]: "LTS",
	[d.ChAT]: "RS"
}, ot = {
	[d.D1]: 0,
	[d.D2]: 1,
	[d.ChAT]: 2,
	[d.PV]: 3,
	[d.SST]: 9
}, st = class {
	cells;
	scope;
	rates;
	cap;
	net = new Ge(731);
	links = [];
	shoots = [];
	seeds = [];
	entries = /* @__PURE__ */ new Map();
	random = e(703);
	rest;
	extending = !1;
	growing = !1;
	dwell = 0;
	scan = 0;
	carried = /* @__PURE__ */ new Map();
	dendHash = /* @__PURE__ */ new Map();
	axonHash = /* @__PURE__ */ new Map();
	planted = 0;
	constructor(e, t, r, i, s = 4) {
		this.cells = e, this.scope = t, this.rates = i, this.cap = s;
		for (let t of e) {
			this.net.add(t), this.net.setType(t, at[t.label]);
			for (let e of t.branches) !e.terminal || e.axon || this.random() > .16 || this.sprout(t, e.nodes.at(-1), !1);
		}
		this.links = r;
		for (let e of r) this.connect(e);
		e.forEach((e, t) => {
			let r = (r, i, s) => {
				for (let c = 0; c < i.length; c++) {
					let l = s[c];
					if (l < 0 || !i[c] || !i[l]) continue;
					let u = n(e.pos, i[l].p), d = n(e.pos, i[c].p), f = Math.max(1, Math.round(a(u, d))), p = -1;
					for (let e = 0; e <= f; e++) {
						let n = o(u, d, e / f), a = qe(n.x, n.y, n.z);
						if (a === p) continue;
						p = a;
						let s = r.get(a);
						s || r.set(a, s = []), s.push(t, c, i[c].s);
					}
				}
			};
			r(this.dendHash, e.dend, e.template.parent), r(this.axonHash, e.axonAt, e.record.axon.parent);
		});
	}
	connect(e) {
		e.syn = this.net.connect({
			pre: e.a,
			post: e.b,
			preBranch: 0,
			preNode: 0,
			postBranch: 0,
			postNode: 0,
			cableLength: e.pre.s,
			strength: 1,
			evoked: e.seeded
		});
	}
	field(e) {
		let t = 0;
		for (let n = -2; n <= 2; n++) for (let r = -2; r <= 2; r++) for (let i = -2; i <= 2; i++) t += (this.axonHash.get(qe(e.x + 3 * n, e.y + 3 * r, e.z + 3 * i))?.length ?? 0) / 3;
		return 1 - Math.exp(-t / 14);
	}
	plant(e) {
		let t = new nt(e, this.planted++ % 2, 9001 + this.planted * 7919, (t) => this.field(n(e, t)), this.rates);
		for (this.seeds.push(t), this.entries.set(t, this.scope.load([], t, "cell")), this.net.add(t), this.net.setType(t, "SPN"); this.seeds.length > this.cap;) this.remove(this.seeds[0]);
		return t;
	}
	remove(e) {
		this.seeds.splice(this.seeds.indexOf(e), 1), this.scope.unload(this.entries.get(e)), this.entries.delete(e), this.net.remove(e), this.links = this.links.filter((t) => t.a !== e && t.b !== e), this.shoots = this.shoots.filter((t) => t.cell !== e);
	}
	sprout(e, t, n, r) {
		let i = this.random;
		this.shoots.push({
			cell: e,
			base: t,
			path: [{
				p: t.p,
				head: t.p,
				size: 0
			}],
			dir: r || t.dir,
			length: 0,
			budget: n ? i.range(16, 62) : i.range(4, 26),
			rate: n ? i.range(6, 15) : i.range(.055, .39),
			life: n ? 8 : i.range(12, 145),
			cue: n,
			retreat: !1
		});
	}
	moved(e, t) {
		this.carried.set(e, t);
	}
	fire(e) {
		this.net.fire(e);
	}
	age = (e) => this.net.time - (this.net.spikes(e).at(-1) ?? -100);
	get all() {
		return [...this.cells, ...this.seeds];
	}
	attention(e, t) {
		if (!t || !this.rest || a(t, this.rest) > 15) {
			this.dwell = 0, this.rest = t;
			return;
		}
		if (this.dwell += e, this.scan -= e, this.dwell < .38 || this.scan > 0 || (this.scan = .68, this.shoots.filter((e) => e.cue && !e.retreat).length >= 11)) return;
		let n = 1e400, i, o, c;
		for (let e of [...this.cells, ...this.seeds.filter((e) => e.done)]) if (!e.moving) {
			for (let l of e.branches) if (!l.axon) for (let u = 1; u < l.nodes.length; u += 3) {
				let d = l.nodes[u];
				if (d.s < 24) continue;
				let f = e.world(d), p = this.scope.ray(t, f.z), m = a(f, p);
				if (m > 72 || m < 5) continue;
				let h = m + .53 * Math.abs(f.z - this.scope.focus) + this.random() * 9;
				h >= n || this.shoots.some((t) => t.cell === e && a(t.base.p, d.p) < 15) || (n = h, i = e, o = d, c = s(r(p, f)));
			}
		}
		i && o && this.sprout(i, o, !0, c);
	}
	grow(e, t, i, u) {
		this.extending = !1, this.attention(e, u);
		let d = this.random;
		for (let f = this.shoots.length - 1; f >= 0; f--) {
			let p = this.shoots[f], { cell: g, path: _, base: v } = p, y = g.world(v), b = r(y, v.p), x = n(_.at(-1).p, b), S = u && this.dwell > .36 ? this.scope.ray(u, x.z) : void 0, C = S ? a(x, S) : 1e400, T = c(1 - C / 72) * c(this.dwell - .35) / (1 + (x.z - this.scope.focus) ** 2 / 1500);
			p.life -= e, T > .1 && (p.life = Math.max(p.life, 7)), p.life < 0 && (p.retreat = !0);
			let E = p.retreat ? -(p.cue ? 3 : .46) : C < 2.1 ? 0 : (p.rate + T * 7) * (1 + t * .63);
			if (p.cue && E > 0 && p.length < p.budget && (this.extending = !0), p.length = Math.min(p.budget, p.length + e * E), p.length < 0) {
				this.shoots.splice(f, 1), p.cue || this.sprout(g, v, !1);
				continue;
			}
			for (; _.length <= Math.ceil(p.length / 1.35);) {
				let e = _.at(-1).p;
				S && T > 0 && (p.dir = s(o(p.dir, s(r(S, n(b, e))), .42 * T))), p.dir = s(n(p.dir, l(d), .11));
				let t = n(e, p.dir, 1.35);
				_.push({
					p: t,
					head: n(t, l(d), d.range(.83, 2.21)),
					size: d.range(.17, .42)
				});
			}
			let D = g.label, O = y;
			for (let e = 1; e < _.length && e - 1 < p.length / 1.35; e++) {
				let t = c(p.length / 1.35 - e + 1), r = _[e], a = o(O, n(b, r.p), t);
				m(i, O, a, .3, .24, g.label, .92, 0);
				let s = c((p.length - e * 1.35) / 3);
				if (s > 0 && w(g.label) && e % 2 == 0) {
					let e = o(a, n(b, r.head), s);
					m(i, a, e, .12, .12, g.label, .73, 0), h(i, e, r.size * s, D, .88, 0);
				}
				O = a;
			}
			p.length > .1 && h(i, O, p.cue ? .7 : .3, D, .95, 0);
		}
	}
	seedlings(e) {
		this.growing = !1;
		let t = this.cells, n = (e) => ot[e.label], r = (e, t, n) => {
			let r = e;
			return n ? r.axonAt[t] : t === 65535 ? rt(e) : r.dend[t];
		};
		for (let i of this.seeds) if (i.locked && i.ghosts < 4 && this.ghost(i), !i.done) {
			if (this.growing = !0, i.clock += e, !i.moving) {
				let e = [];
				for (let a of i.fresh()) e.push(...i.touch(a, this.dendHash, this.axonHash, t, r, n));
				for (let t of e) {
					let e = {
						a: t.pre,
						b: t.post,
						pre: t.preNode,
						post: t.postNode,
						i: 0,
						j: Math.round(t.preNode.s),
						k: 0,
						l: Math.round(t.postNode.s),
						joint: t.at,
						recruited: !0,
						seeded: !0,
						reach: 0
					};
					for (let e of this.links) e.syn && e.seeded && (e.syn.evoked = !1);
					this.links.unshift(e), i.locked = !0, i.movable = !1;
				}
			}
			this.scope.update(this.entries.get(i), i.draw()), i.done && (i.locked = !0, i.movable = !1);
		}
	}
	ghost(e) {
		let t = this.random;
		for (let i of e.appeared(this.scope.focus)) {
			if (e.ghosts >= 4 || t() > .4) continue;
			e.ghosts++;
			let a = n(e.pos, i.node.p), o = new g(n(a, l(t), 9), t() < .5 ? d.D1 : d.D2, e.seed * 131 + e.ghosts, 6.5), c = s(r(o.pos, a)), u = {
				p: r(a, o.pos),
				s: 60,
				rad: i.bouton ? .6 : .25,
				dir: c
			};
			this.links.push(i.bouton ? {
				a: e,
				b: o,
				pre: i.node,
				post: u,
				i: 0,
				j: Math.round(i.node.s),
				k: 0,
				l: 0,
				joint: a,
				recruited: !0,
				seeded: !0,
				reach: 0
			} : {
				a: o,
				b: e,
				pre: u,
				post: i.node,
				i: 0,
				j: 0,
				k: 0,
				l: Math.round(i.node.s),
				joint: a,
				recruited: !0,
				seeded: !0,
				reach: 0
			});
		}
	}
	step(e, t, r, i) {
		let s = [];
		for (let t of this.seeds) t.carry(e);
		for (let [e, t] of this.carried) e.moving || (e instanceof nt && a(e.pos, t) > 1 && e.rescan(), this.carried.delete(e));
		this.seedlings(e), this.grow(e, t, s, r);
		let c = this.net.time;
		for (let t of this.links) {
			if (!t.seeded) continue;
			t.reach = Math.min(1, t.reach + e * 1.25), t.reach === 1 && !t.syn && this.connect(t);
			let r = t.syn ? c - this.net.lastRelease(t.syn) : 1e400, l = r < 0 ? 0 : Math.exp(-r * 2.4), u = t.reach * (1 + 1.4 * l) * (i === t.a || i === t.b ? 1.2 : 1), p = n(t.a.pos, t.pre.p), m = o(p, n(t.b.pos, t.post.p), Math.min(.5, (t.post.rad + .3) / (a(p, n(t.b.pos, t.post.p)) || 1)));
			h(s, p, .62 * t.reach, t.a.label, .9 * u, 0, f.Axon), h(s, m, .4 * t.reach, d.Contact, .95 * u, 0, f.Axon);
		}
		return this.net.step(e), s;
	}
};
// src/noise.ts
function ct(e, t) {
	let n = Math.imul(e | 0, 0x9e3779b1) ^ Math.imul((t | 0) + 0x632be5ab, 0x85ebca6b);
	return n ^= n >>> 15, n = Math.imul(n, 739982445), n ^= n >>> 12, n = Math.imul(n, 695872825), n ^= n >>> 15, (n >>> 0) / 4294967296;
}
function lt(e, t, n) {
	let r = Math.floor(e), i = Math.floor(t), a = e - r, o = t - i, s = a * a * (3 - 2 * a), c = o * o * (3 - 2 * o), l = (e, t) => ct(e * 7919 + t, n), u = l(r, i) * (1 - s) + l(r + 1, i) * s, d = l(r, i + 1) * (1 - s) + l(r + 1, i + 1) * s;
	return (u * (1 - c) + d * c) * 2 - 1;
}
// src/tissue/cleft.ts
var { sin: Z, cos: ut, abs: dt } = Math, Q = (e) => c(e) ** 2 * (3 - 2 * c(e)), ft = [
	-9,
	1.1,
	9.8
];
function $(e, t, n) {
	let r = e * e + .78 * t * t;
	return -.14 * e + .57 * Z(.21 * e + .09 * t) + .42 * Z(.24 * t + .4) + n * (1.48 + .0038 * r + .021 * Math.max(0, Math.sqrt(r) - 14) ** 2);
}
var pt = class {
	link;
	static = [];
	rng;
	packets = [];
	pre;
	post;
	constructor(r) {
		this.link = r;
		let i = this.rng = e(r.a.seed * 311 + r.b.seed * 7 + r.j);
		this.pre = r.a.label, this.post = r.b.label;
		let o = this.static;
		for (let e of [-1, 1]) {
			let r = e === -1 ? this.pre : this.post;
			for (let a = 0; a < 11200; a++) {
				let s = i.range(-43, 43), c = i.range(-19, 19), l = $(s, c, e);
				if (e === -1 && dt(c) < 2.4 && ft.some((e) => dt(e - s) < 2.2)) continue;
				let u = t(s, l + i.normal() * .158, c), f = .41 + .43 * lt(s * .35, c * .3, r + 3) + .3 * i();
				h(o, u, i.range(.12, .32), r, f, 0), a % 3 == 0 && m(o, u, n(u, t(i.normal() * .11, .47 * e, i.normal() * .11)), .1, .085, r, .39, 0), a % 14 == 0 && h(o, u, i.range(.16, .4), d.Protein, .74, 0), e === 1 && s * s + c * c < 256 && a % 3 == 0 && h(o, t(s, l + i.range(.65, 2.33), c), i.range(.13, .38), i.chance(.74) ? r : d.PSD, i.range(.37, .98), 0);
			}
			for (let n = 0; n < 7100; n++) {
				let n = i.range(-55, 55), a = i.range(-22, 22), s = $(n, a, e) + e * i.range(.5, 50), c = lt(n * .21, s * .13, r);
				h(o, t(n, s, a), i.range(.12, .72), r, Math.max(.05, i.range(.09, .26) + c * .14), 0);
			}
			for (let a = 0; a < (e === 1 ? 85 : 36); a++) {
				let a = i.range(-36, 36), s = i.range(-15, 15), c = t(a, $(a, s, e) + e * i.range(1, 9), s), l = i.range(-.31, .31);
				for (let a = 0; a < 80; a++) {
					l = .91 * l + i.normal() * .113;
					let a = n(c, t(l - .12, .49 * e, i.normal() * .3));
					m(o, c, a, .074, .08, r, i.range(.21, .47), 0), c = a, i.chance(.18) && h(o, c, .16, d.Protein, .44, 0);
				}
			}
		}
		let s = [];
		for (let e = 0; e < 700; e++) {
			let e = i.range(-36, 36), n = i.range(-12, 12), r = t(e, $(e, n, -1) - i.range(2.6, 27), n);
			ft.some((e) => a(r, t(e, $(e, 0, -1) - 4, 0)) < 5) || s.some((e) => a(r, e) < 4.65) || (s.push(r), this.vesicle(o, r, i.range(1.68, 2.45), i.range(.5, .99)));
		}
		for (let e = 0; e < 65; e++) {
			let e = i.range(-15, 15), r = i.range(-5, 5), a = t(e, $(e, r, 1), r);
			for (let e of [-1, 1]) {
				let r = n(a, t(.12 * e, .42)), s = n(a, t(.25 * e, -.58));
				m(o, r, s, .11, .16, d.Protein, i.range(.57, .98), 0), h(o, s, .19, d.PSD, .87, 0);
			}
		}
		for (let e of ft) {
			let r = [];
			for (let a = 0; a < 71; a++) {
				let a = n(t(e, $(e, 0, -1), 0), l(i), .21 * i()), o = e + i.normal() * 3, s = i.normal() * 1.72;
				r.push({
					p: a,
					to: t(o, $(o, s, 1) - .42, s),
					start: i.range(0, .37),
					speed: i.range(.71, 1.75),
					seed: i() * 13
				});
			}
			this.packets.push(r);
		}
	}
	vesicle(e, t, r, i) {
		let a = this.rng;
		h(e, t, r, this.pre, .18 * i, 0, f.Vesicle);
		for (let o = 0; o < 39; o++) {
			let s = l(a);
			h(e, n(t, s, r), a.range(.09, .23), o % 9 == 1 ? d.Protein : this.pre, i * a.range(.46, .98), 0), o % 2 == 0 && h(e, n(t, s, r * a() * .77), .102, d.PSD, .49 * i, 0);
		}
	}
	draw(e, r) {
		for (let i = 0; i < ft.length; i++) {
			let a = ft[i], s = $(a, 0, -1), l = r - i * .73, u = Q((l - .1) / .81), f = Q((l - .96) / .34), p = Q((l - 1.29) / 1.16), g = 2.04, _ = t(a, s - g - 2.92 * (1 - u), 0);
			for (let n = -2; n <= 2; n++) {
				let r = n * .81, i = Math.sqrt(g * g - r * r), s = Math.PI - Math.asin(.79 * f * i / g), c;
				for (let l = 0; l <= 52; l++) {
					let u = (l / 26 - 1) * s, f = o(t(_.x + Z(u) * i, _.y - ut(u) * i, r), t(a + (l / 26 - 1) * 2.25, $(a + (l / 26 - 1) * 2.25, r, -1), r), p);
					if (c) {
						let t = .74 + .23 * Z(l * 13 + n * 41) + .07 * ut(l * 3 + n);
						m(e, c, f, .132, .14, this.pre, (.98 - .09 * dt(n)) * t, 0), l % 4 == 0 && h(e, f, .164, l % 13 == 0 ? d.Protein : this.pre, t, 0);
					}
					c = f;
				}
				for (let c of [-1, 1]) {
					let l = a + c * 2.33, u = a + c * f * i * .79, d = t(l, $(l, r, -1), r), h = t(u, $(u, r, -1) - f * (1 - p) * .72, r), g = d;
					for (let t = 1; t <= 8; t++) {
						let r = o(d, h, t / 8);
						r.y += .093 * Z(t * 23 + n * 7) * Z(Math.PI * t / 8), m(e, g, r, .146, .14, this.pre, .61 + .23 * ut(t * 3 + n), 0), g = r;
					}
					f > 0 && p < 1 && m(e, h, t(u, _.y - Math.cos(s) * i, r), .14, .14, this.pre, 1 - p, 0);
				}
			}
			for (let r of this.packets[i]) {
				let i = c((l - 1.07 - r.start) * r.speed), a = n(_, t(Z(7 * r.seed + l) * 1.23, ut(r.seed * 31 + l) * 1.15, Z(r.seed * 11))), s = i < .22 ? o(a, r.p, Q(i / .22)) : o(r.p, r.to, Q((i - .22) / .78)), u = .33 * Math.sin(Math.PI * i);
				s.x += u * Z(l * 15 + r.seed), s.y += u * ut(l * 17 + r.seed * 3);
				let p = (.77 + .52 * f) * (1 - Q((l - 2.02 - r.start) / .81));
				p > 0 && h(e, s, .104 + .023 * i, d.Contact, p, 0);
			}
			let v = Q((l - 1.36) / .56) * (1 - Q((l - 2.14) / 1.2));
			if (v > 0) for (let n = 0; n < 38; n++) {
				let r = a + 4.1 * Z(n * 13.23), i = 2 * Z(n * 19);
				h(e, t(r, $(r, i, 1) + .5 + Math.abs(Z(n * 3.78)) * 1.1, i), .24, d.Contact, v, 0);
			}
		}
	}
};
// src/tissue/index.ts
function mt(i) {
	let s = document.createElement("canvas"), c = s.getContext("webgl2", {
		alpha: !1,
		antialias: !1,
		depth: !1,
		stencil: !1,
		powerPreference: "low-power"
	});
	if (!c) return ce(i);
	let l = new URLSearchParams(location.search).has("measure"), u;
	try {
		u = new _e(c, 2, l);
	} catch (e) {
		return console.warn("Objective unavailable", e), ce(i);
	}
	i.append(s);
	let d = matchMedia("(prefers-reduced-motion: reduce)"), f = i.classList.contains("ground--band"), m, h = 0, g = 0, v = 0, y = 0, b = Number(document.documentElement.dataset.dose || 0), S = t(), C, w, T, E = {
		inPerUm: .1,
		outPerUm: .02
	}, D, O = /* @__PURE__ */ new Map(), ee = document.querySelector(".scalebar"), k = document.querySelector(".lead"), A = !1, j = 0;
	function te(e, n) {
		let r = e.parentElement, i = document.createElement("label");
		i.className = "fine-focus", i.innerHTML = "<span>Focus</span><input type=\"range\" min=\"-60\" max=\"85\" value=\"0\" aria-label=\"Focal depth\"><output>0 µm</output>";
		let a = i.querySelector("input"), o = i.querySelector("output");
		r.append(i), e.setAttribute("aria-pressed", "false"), e.setAttribute("aria-label", "25 micrometres · Explore tissue"), e.title = "Explore tissue";
		let s = () => {
			j = a.valueAsNumber, o.textContent = (j > 0 ? "+" : "") + j + " µm", a.setAttribute("aria-valuetext", j + " micrometres"), Y();
		};
		a.oninput = s;
		let c = () => {
			q || d.matches || u.cleft || (A = !A, document.documentElement.classList.toggle("exploring", A), n.inert = A, e.setAttribute("aria-pressed", String(A)), e.title = A ? "Return to profile" : "Explore tissue", e.setAttribute("aria-label", "25 micrometres · " + e.title), A ? (a.focus({ preventScroll: !0 }), S = t()) : (e.focus({ preventScroll: !0 }), a.value = "0"), s());
		}, l = 0, f = 0;
		e.addEventListener("click", (e) => {
			e.detail === 0 ? c() : (clearTimeout(l), f++, l = window.setTimeout(() => {
				f === 1 && c(), f = 0;
			}, 420));
		}), window.addEventListener("keydown", (e) => {
			!q && !u.cleft && e.key === "Escape" && A && c();
		}), d.addEventListener("change", () => {
			d.matches && A && (a.value = "0", s(), e.title = "Explore tissue", e.setAttribute("aria-pressed", "false"), e.setAttribute("aria-label", "25 micrometres · Explore tissue"), A = !1, n.inert = !1, document.documentElement.classList.remove("exploring"), j = u.focus = u.inspection = 0);
		});
	}
	ee && k && !f && te(ee, k);
	let M = /* @__PURE__ */ new Map(), N = document.createElement("dialog");
	N.className = "objective", N.setAttribute("aria-label", "Synaptic cleft"), N.innerHTML = "<div><span>Synaptic cleft</span><button type=\"button\" autofocus aria-label=\"Return to tissue\">×</button></div>\n    <div><span class=\"nano-scale\"><i></i>50 nm</span><button type=\"button\" class=\"replay\">Replay release</button></div>";
	let ie = N.querySelector(".replay");
	document.body.append(N);
	let P = !1, F = !1, I = 0, L = -1, R = () => {
		P = !1, Y();
	};
	N.querySelector("button").onclick = R, N.oncancel = (e) => {
		e.preventDefault(), R();
	}, N.onpointermove = (e) => {
		e.pointerType === "mouse" && (S = t((e.clientX / h - .5) * .44, (e.clientY / g - .5) * .44), Y());
	}, N.onpointerup = (e) => {
		if (e.target.closest("button")) return;
		let t = performance.now();
		L > 0 && t - L < 450 && u.cleft ? (m.fire(u.cleft.link.a), F = !0, u.release = -.16, L = -1, Y()) : L = t;
	}, ie.onclick = () => {
		F && (u.release = 0, U = performance.now(), Y());
	};
	function ae(e) {
		let n = document.createElement("button");
		return n.className = "junction", n.type = "button", n.setAttribute("aria-label", "Magnify this synapse"), n.onclick = () => {
			!u.cleft && e.syn && (u.open(new pt(e)), P = !0, I = 0, S = t(), C = void 0, F = Number.isFinite(m.net.lastRelease(e.syn)), L = -1, N.style.setProperty("--nm", u.nanoScale * 5 + "px"), document.body.classList.add("close-focus"), N.showModal(), Y());
		}, i.insertAdjacentElement("afterend", n), M.set(e, n), n;
	}
	function oe() {
		R(), document.body.classList.remove("close-focus"), u.close(), I = 0, N.close();
		for (let e of M.values()) e.remove();
		M.clear();
	}
	function z() {
		if (q) return;
		let t = i.getBoundingClientRect(), n = t.width < 760, r = document.querySelector(n ? ".who" : ".about")?.getBoundingClientRect();
		if (r) {
			let e = (document.querySelector(".about")?.getBoundingClientRect().bottom || r.bottom) - t.top, n = r.top - t.top;
			u.zone = [
				r.x + r.width / 2 - t.left,
				(n + e) / 2,
				r.width / 2,
				(e - n) / 2
			];
		} else u.zone = [
			0,
			t.height * .56,
			t.width * .58,
			t.height * .38
		];
		if (h === t.width && g === t.height) return;
		if (h === t.width && n && g && Math.abs(g - t.height) < 180) {
			g = t.height, u.resize(h, g, !0);
			return;
		}
		(u.cleft || M.size) && oe(), h = t.width, g = t.height, u.scale = p(h), u.resize(h, g), u.load([], void 0, "extra"), ee?.style.setProperty("--bar", u.scale * 25 + "px");
		let a = h / u.scale, o = g / u.scale, s = e(776), c = [], l = [];
		D = void 0, w = void 0;
		for (let e of O.values()) e.remove();
		if (O.clear(), T) {
			let e = re(T, f ? "band" : n ? "phone" : h < 1e3 ? "tablet" : "desktop", a, o, !f);
			c.push(...e.cells), f || (l = it(c, e.byIndex));
			for (let t of c) ne(t, t.record.inputs, (t) => e.byIndex.has(t)), u.load(t.rods, t), t.rods = [], f || le(t);
			let t = T.report;
			E = {
				inPerUm: t["SPN inputs per um dendrite"] ?? .1,
				outPerUm: t["SPN outputs per um axon"] ?? .02
			};
		}
		u.load(_(a, o, s)), m = new st(c, u, l, E, n ? 2 : 4);
	}
	let B = (e) => {
		let n = i.getBoundingClientRect();
		return t(e.clientX - n.x, e.clientY - n.y);
	}, V, se = 0;
	function le(e) {
		let t = document.createElement("div");
		t.className = "soma", t.style.cssText = `position:absolute;top:0;left:0;pointer-events:auto;touch-action:none;border-radius:50%;cursor:${e.movable ? "grab" : "pointer"};user-select:none;width:${Math.max(44, e.radius * u.scale * 2.35)}px;aspect-ratio:1`, t.onpointerenter = () => {
			w = e, Y();
		}, t.onpointerleave = () => {
			w = void 0, Y();
		}, t.onpointerdown = (n) => {
			D || n.button !== 0 || d.matches || (n.preventDefault(), t.setPointerCapture(n.pointerId), e.movable && (t.style.cursor = "grabbing"), D = {
				c: e,
				id: n.pointerId,
				from: e.pos,
				start: B(n),
				offset: r(e.pos, u.ray(B(n), e.pos.z)),
				changed: !1
			}, C = void 0, Y());
		}, t.onpointermove = (t) => {
			if (!D || D.id !== t.pointerId || !e.movable || !D.changed && a(B(t), D.start) < 4) return;
			D.changed = !0;
			let r = B(t);
			r.x = Math.max(19, Math.min(h - 19, r.x)), r.y = Math.max(22, Math.min(g - 22, r.y)), e.target = n(u.ray(r, e.pos.z), D.offset), e.moving = !0;
		}, t.onlostpointercapture = t.onpointercancel = t.onpointerup = (n) => {
			if (D && D.id === n.pointerId) {
				if (t.style.cursor = e.movable ? "grab" : "pointer", D.changed) m.moved(e, D.from), V = void 0;
				else if (n.type === "pointerup") {
					let t = performance.now();
					V === e && t - se < 410 ? (m.fire(e), V = void 0, ge = t + 3500) : (V = e, se = t);
				}
				D = void 0, Y();
			}
		}, i.append(t), O.set(e, t);
	}
	let ue, H = 0, de = (e) => !f && !q && !d.matches && !u.cleft && !!T && e.isPrimary && e.button === 0 && !e.target.closest("a,button,input,label,select,textarea,summary,dialog,nav,header,footer,.about,.lead,.who,.soma,.junction,[contenteditable]");
	function fe(e) {
		let t = u.focus + (Math.random() - .5) * 10, n = m.plant(u.ray(e, t));
		return le(n), ge = performance.now() + 1500, Y(), n;
	}
	window.addEventListener("pointerdown", (e) => {
		ue = de(e) ? {
			...B(e),
			t: performance.now(),
			id: e.pointerId
		} : void 0;
	}), window.addEventListener("pointerup", (e) => {
		let t = ue;
		if (ue = void 0, !t || t.id !== e.pointerId || !de(e)) return;
		let n = B(e);
		Math.hypot(n.x - t.x, n.y - t.y) > 8 || performance.now() - t.t > 650 || String(getSelection() || "").length || (H ? (clearTimeout(H), H = 0) : H = window.setTimeout(() => {
			H = 0, fe(n);
		}, 300));
	});
	let pe = !1, me = () => {
		pe || (pe = !0, i.classList.add("is-ready"));
	};
	x(new URL(
		/* @vite-ignore */
		"simneuron-circuit.bin",
		import.meta.url
	).href).then((e) => {
		T = e, h = 0, z(), J(0), me(), Y();
	}).catch((e) => {
		console.warn("Circuit unavailable", e), me();
	}), setTimeout(me, 2500);
	function he() {
		u.light = !(document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches);
	}
	let ge = 0, U = 0, W = 0, G = 0, K = !0, q = !1;
	function J(e) {
		if (q) return;
		let n = performance.now();
		if (v += e, y += (b - y) * (1 - Math.exp(-e * .95)), u.inspection += (Number(A) - u.inspection) * (1 - Math.exp(-e * 5.7)), u.focus += (j - u.focus) * (1 - Math.exp(-e * 7)), u.tilt = o(u.tilt, S, 1 - Math.exp(-e * 3.5)), u.cleft) {
			I = Math.min(1, Math.max(0, I + (P ? 1 : -1) * e * .95)), u.zoom = I * I * (3 - 2 * I), !P && I < .42 && document.body.classList.remove("close-focus"), !P && !I && (u.close(), N.close(), S = t()), F && I === 1 && (u.release = Math.min(6, u.release + e));
			let n = F ? "Replay release" : matchMedia("(pointer:coarse)").matches ? "Double-tap tissue to fire" : "Double-click tissue to fire";
			ie.textContent !== n && (ie.textContent = n), ie.disabled = !F;
		}
		let r = m.step(e, y, C, w);
		for (let [e, t] of M) m.links.includes(e) || (t.remove(), M.delete(e));
		let i = 1.35 * u.depthWidth, a, s = -1e400;
		for (let e of m.links) {
			if (!e.syn) continue;
			let t = m.net.lastRelease(e.syn), n = u.project(e.joint);
			if (!e.recruited && m.net.time - t > 9 || d.matches || n.x < 23 || n.x > h - 23 || n.y < 74 || n.y > g - 57 || Math.abs(n.z - u.focus) > 1.55 * u.depthWidth || !A && (h < 760 && (n.y > u.zone[1] - u.zone[3] - 22 || n.x < h * .43 && n.y > 92) || Math.abs(n.x - u.zone[0]) < u.zone[2] + 22 && Math.abs(n.y - u.zone[1]) < u.zone[3] + 22) || m.all.some((e) => {
				if (Math.abs(e.pos.z - u.focus) > i) return !1;
				let t = u.project(e.pos);
				return Math.hypot(t.x - n.x, t.y - n.y) < 36;
			})) continue;
			let r = +!!e.recruited + Math.exp((Math.max(e.syn.born, t) - m.net.time) / 8) - .001 * Math.abs(n.z - u.focus);
			r > s && (s = r, a = e);
		}
		u.cleft && (a = u.cleft.link), a && !M.has(a) && ae(a);
		for (let [e, t] of M) {
			if (t.hidden = e !== a, t.style.display = t.hidden ? "none" : "", t.hidden) continue;
			let n = u.project(e.joint);
			t.style.transform = `translate(${n.x}px,${n.y}px) translate(-50%,-50%)`;
		}
		u.render(v, y, r, m.age, w);
		for (let [e, t] of O) {
			if (e instanceof nt && !m.seeds.includes(e)) {
				t.remove(), O.delete(e);
				continue;
			}
			e.movable !== (t.style.cursor === "grab" || t.style.cursor === "grabbing") && !D && (t.style.cursor = e.movable ? "grab" : "pointer");
			let n = u.project(e.pos);
			t.style.transform = `translate(${n.x}px,${n.y}px) translate(-50%,-50%)`, t.style.display = d.matches || Math.abs(n.z - u.focus) > i ? "none" : "block";
		}
		l && u.js.push(performance.now() - n);
	}
	function Y() {
		clearTimeout(G), q || W || document.hidden || !K || d.matches || (W = requestAnimationFrame(ve));
	}
	function ve(e) {
		if (W = 0, q || !K || d.matches || document.hidden) return;
		let t = u.cleft && (!P || I < 1 || F && u.release < 5.2) || Math.abs(j - u.focus) > .12 || Math.abs(+A - u.inspection) > .01 || D || e < ge || m.seeds.some((e) => e.moving) || m.net.busy || m.links.some((e) => !e.syn), n = C && m.extending || m.growing, r = t ? 15 : !u.cleft && n || Math.abs(b - y) > .03 || a(S, u.tilt) > .001 ? 32 : 138;
		e - U >= r && (J(Math.min(.18, (e - U) / 1e3)), U = e), (f || u.cleft) && r > 50 ? U = e : r > 50 ? G = window.setTimeout(Y, Math.max(1, U + r - performance.now() - 8)) : Y();
	}
	s.addEventListener("webglcontextlost", () => {
		q = !0, oe(), s.remove();
		for (let e of O.values()) e.remove();
		document.documentElement.classList.remove("exploring"), k && (k.inert = !1), ce(i);
	}), document.addEventListener("nb-theme", () => {
		he(), J(0);
	}), window.addEventListener("pointermove", (e) => {
		if (u.cleft || e.pointerType !== "mouse" || D || d.matches || f) return;
		let t = B(e);
		C = e.target.closest("a,button,.about,header,footer") ? void 0 : t, Y();
	}), document.documentElement.addEventListener("pointerleave", () => {
		C = void 0, S = t();
	}), document.addEventListener("visibilitychange", () => {
		U = performance.now(), Y();
	}), d.addEventListener("change", () => {
		d.matches && (oe(), D = void 0, w = void 0, S = u.tilt = t()), C = void 0, J(0), Y();
	}), new IntersectionObserver(([e]) => {
		K = e.isIntersecting, Y();
	}).observe(i), new ResizeObserver(() => {
		z(), J(0);
	}).observe(i), document.fonts.ready.then(() => {
		z(), J(0);
	}), he(), z(), J(0), Y(), Object.assign(window, { NB_GROUND: {
		dose: (e) => {
			b = e, Y();
		},
		somas: () => m.all.map((e) => u.project(e.pos)),
		plant: (e, n) => {
			let r = fe(t(e, n));
			return () => ({
				clock: r.clock,
				done: r.done,
				locked: r.locked,
				links: m.links.filter((e) => e.a === r || e.b === r).length
			});
		},
		fire: (e) => m.fire(m.all[e]),
		circuit: () => T?.report,
		scope: l ? u : void 0,
		focus: l ? (e) => {
			j = u.focus = e, Y();
		} : void 0,
		get tissue() {
			return l ? m : void 0;
		}
	} });
}
var ht = document.getElementById("ground");
ht && mt(ht);
