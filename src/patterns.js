import { community } from "./community.js";
import { colors, markColor } from "./colors.js";
const names = [
	"Current",
	"Hourglass",
	"Orbit",
	"Pleat",
	"Cascade",
	"Aperture",
	"Relay",
	"Vortex",
	"Rise",
	"Lens",
	"Echo",
	"Summit", "Dialogue", "Gathering", "Exchange", "Neighbors", "Chorus", "Kinship"
];
export const bankSize = names.length * 6;
const base = {
  shape: "dot",
	f: 0,
	seed: 1,
	ratio: 0,
	size: 12,
	density: 68,
	bend: 70,
	phase: 42,
	turn: 0,
	bg: colors[0][0],
	ink: colors[0][1]
};
function field(s) {
	let [a, b] = [
		[16, 9],
		[1, 1],
		[4, 5],
		[9, 16],
		[3, 1]
	][s.ratio], W = Math.round(1600 * a / Math.max(a, b)), H = Math.round(W * b / a), [w, h] = s.turn % 2 ? [H, W] : [W, H], d = 1600 / s.density, m = s.size, k = s.bend / 100, p = s.phase / 100 * 6.283, z = s.seed - 1, r = (i) => {
		let t = Math.sin(z * 113.13 + i * 67.9) * 43758;
		return t - Math.floor(t);
	}, q = z ? r(1) : .5, l = z ? r(2) : .5, P = [], { sin, cos, PI, abs, pow } = Math, T = 2 * PI;
	let bins = new Map(), step = m * 1.14;
	function put(x, y) {
		[x, y] = [
			[x, y],
			[W - y, x],
			[W - x, H - y],
			[y, H - x]
		][s.turn];
		if (x < 0 || y < 0 || x > W || y > H) return;
		let u = Math.floor(x / step), v = Math.floor(y / step);
		for (let i = u - 1; i <= u + 1; i++) for (let j = v - 1; j <= v + 1; j++) {
			let o = bins.get(i * 5e3 + j);
			if (o && abs(x - o[0]) < step && abs(y - o[1]) < step) return;
		}
		bins.set(u * 5e3 + v, [x, y]);
		P.push([+(x - m / 2).toFixed(2), +(y - m / 2).toFixed(2)]);
	}
	let F = s.f;
  if (F >= 12) community({ w,h,d,m,k,p,q,l,F,put }); else
	if ([
		2,
		5,
		7,
		10
	].includes(F)) {
		let R = Math.min(w, h), cx = w * (.5 + (q - .5) * .56), cy = h * (.5 + (l - .5) * .45), N = Math.round(1.85 * R / d);
		for (let i = 0; i < N; i++) {
			let t = i / N, rad = R * (.13 + 1.85 * t + k * .075 * sin(19 * t + p) * .95), n = Math.max(8, Math.floor(T * rad / d));
			for (let j = 0; j < n; j++) {
				let A = T * j / n, B = A + p + q * 3, rr = rad;
				if (F === 2) {
					if (cos(B * 2 + 3 * t) < -.64) continue;
					rr *= 1 + .12 * k * sin(3 * B);
				}
				if (F === 5) {
					if (sin(B * (4 + Math.floor(l * 5)) + t * 9 * k) < -.15) continue;
				}
				if (F === 7) {
					let u = (j / n * (3 + Math.floor(q * 4)) + t * 2 * k + p / T) % 1;
					if (u > .56) continue;
					A -= t * 2 * k;
				}
				if (F === 10) {
					rr *= 1 + k * .21 * sin(4 * B + 5 * t);
					if (i % 12 > 8) continue;
				}
				put(cx + rr * cos(A), cy + rr * sin(A));
			}
		}
	} else if (F === 1 || F === 6) {
		let n = F === 1 ? 2 : Math.min(3 + Math.floor(q * 3), Math.max(2, Math.floor(w / d / 7))), gap = w / n, mid = h * (.5 + .23 * sin(p - 2.639) + (l - .5) * .36);
		for (let j = 0; j < n; j++) for (let sign of [-1, 1]) for (let i = sign === 1 ? 0 : 1; i < 160; i++) {
			let t = i * d / h, y = mid + sign * h * (t * .74 + k * .28 * (1 - Math.exp(-t * 5))), cols = Math.max(1, Math.floor(gap / d * ((F === 1 ? .21 : .18) + (.32 + q * .28) * t * 2)));
			if (y < 0 || y > h) break;
			for (let c = 0; c < cols; c++) put((j + (F === 1 ? .36 + j * .28 : .5)) * gap + (c - (cols - 1) / 2) * d + (F === 6 ? gap * .28 * sin(p + j + y / h * 5) : 0), y);
		}
	} else {
		for (let i = 0; i <= w / d + 1; i++) {
			let x = i * d, X = x / w, A = X * T * (.68 + .56 * q) + p + T * l - PI, wave = sin(A), u = cos(A), v = 2 * abs((A / PI % 2 + 2) % 2 - 1) - 1;
			for (let j = -Math.ceil(h / d * 2); j <= Math.ceil(h / d * 2); j++) {
				let t = j * d / h, Y = .5 + t;
				if (F === 0) {
					if (abs(t) > .34) continue;
					Y = .5 + k * .395 * wave + t * (1 + .58 * u * k) + k * .041 * sin(8 * t + 2 * A);
				}
				if (F === 3) {
					Y += k * (.33 * v + .052 * sin(10 * t + 2 * A));
					if ((j + 600) % 14 > 9) continue;
				}
				if (F === 4) {
					Y += k * (X - .5 + .17 * sin(A * 2 + 4 * t));
					if ((j + 600) % 18 > 11) continue;
				}
				if (F === 8) {
					Y += k * (.45 * wave + .073 * sin(7 * t + p));
					if (abs(t) > .42 || abs(t) < .12) continue;
				}
				if (F === 9) {
					Y += k * .13 * sin(t * 6 + p) * cos(A);
					if (abs(t) > .55) continue;
				}
				if (F === 11) {
					Y += k * (.42 * v + .064 * sin(9 * t + p));
					if (abs(t) > .29) continue;
				}
				put(x, Y * h);
			}
		}
	}
	return {
		W,
		H,
		P,
		m
	};
}
function svg(s, alpha = false) {
  const { W, H, P, m } = field(s);
  const multi = Array.isArray(s.ink);
  const background = alpha ? "" : `<path fill="${s.bg}" d="M0 0H${W}V${H}H0Z"/>`;
  const marks = P.map(([x,y], i) => {
    const fill = multi ? ` fill="${markColor(s,i)}"` : "";
    if (s.shape !== "square") return `<circle cx="${+(x+m/2).toFixed(2)}" cy="${+(y+m/2).toFixed(2)}" r="${m/2}"${fill}/>`;
    return `<rect x="${x}" y="${y}" width="${m}" height="${m}"${fill}/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${background}${multi ? "<g>" : `<g fill="${s.ink}">`}${marks}</g></svg>`;
}
function preset(i) {
	let j = Math.floor(i / names.length), f = i % names.length;
	return {
		...base,
		f,
		seed: j ? j * 79 + f : 1,
		phase: [
			42,
			14,
			72,
			52,
			90,
			27
		][j],
		turn: [
			0,
			1,
			0,
			2,
			3,
			0
		][j],
		bend: [
			70,
			50,
			89,
			44,
			66,
			82
		][j],
		density: [
			68,
			76,
			57,
			86,
			60,
			79
		][j],
		size: f >= 12 ? [17,15,18,14,18,16][j] : [
			12,
			10,
			14,
			9,
			13,
			10
		][j]
	};
}
export { names, colors, base, field, svg, preset };
