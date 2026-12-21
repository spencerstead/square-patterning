import { svg, names } from "./patterns.js";
export function zip(list, alpha) {
	let parts = [], dir = [], offset = 0, size = 0, enc = new TextEncoder(), u = (n) => [n & 255, n >>> 8 & 255], v = (n) => [...u(n), ...u(n >>> 16)], bytes = (a) => new Uint8Array(a);
	list.forEach((o, i) => {
		let name = enc.encode("Community-Dot-" + String(i + 1).padStart(2, "0") + "-" + names[o.f] + ".svg"), data = enc.encode(svg(o, alpha)), crc = -1;
		for (let b of data) {
			crc ^= b;
			for (let k = 0; k < 8; k++) crc = crc >>> 1 ^ (crc & 1 ? 3988292384 : 0);
		}
		let h = [
			20,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			33,
			0,
			...v(~crc),
			...v(data.length),
			...v(data.length),
			...u(name.length),
			0,
			0
		], local = bytes([
			80,
			75,
			3,
			4,
			...h,
			...name
		]), central = bytes([
			80,
			75,
			1,
			2,
			20,
			0,
			...h,
			...Array(10).fill(0),
			...v(offset),
			...name
		]);
		parts.push(local, data);
		dir.push(central);
		size += central.length;
		offset += local.length + data.length;
	});
	return new Blob([
		...parts,
		...dir,
		bytes([
			80,
			75,
			5,
			6,
			0,
			0,
			0,
			0,
			...u(list.length),
			...u(list.length),
			...v(size),
			...v(offset),
			0,
			0
		])
	], { type: "application/zip" });
}
