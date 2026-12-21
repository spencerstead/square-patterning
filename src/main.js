import { markColor } from "./colors.js";
import { names, colors, bankSize, base, field, svg, preset } from "./patterns.js";
import { zip } from "./archive.js";
const $ = (id) => document.getElementById(id), paths = {
	heart: "M12 21 3 12C-3 4 7 0 12 7 17 0 27 4 21 12Z",
	left: "M15 5 8 12 15 19",
	right: "M9 5 16 12 9 19",
	reset: "M4 10A8 8 0 1 1 5 17M4 4V10H10",
	rotate: "M20 10A8 8 0 1 0 19 17M20 4V10H14",
	expand: "M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",
	swap: "M3 8H21L17 4M21 16H3L7 20",
	download: "M12 2V16M6 10L12 16 18 10M3 16V21H21V16",
	shuffle: "M2 6H5C11 6 13 18 18 18H22L18 14M18 22L22 18M2 18H5Q7 18 9 15M15 8Q16 6 19 6H22L18 2M18 10L22 6"
};
document.querySelectorAll("[data-i]").forEach((b) => b.insertAdjacentHTML("afterbegin", "<svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"><path d=\"" + paths[b.dataset.i] + "\"/></svg>"));
let s = preset(12), saved = [];
try {
	saved = JSON.parse(localStorage.trfields || "[]").map(o => ({shape:"square", ...o}));
} catch {}
let ranges = [
	[
		"density",
		"Density",
		36,
		108
	],
	[
		"size",
		"Mark size",
		5,
		18
	],
	[
		"bend",
		"Intensity",
		0,
		100
	],
	[
		"phase",
		"Phase",
		0,
		100
	]
];
for (let [id, label, min, max] of ranges) $("ranges").innerHTML += "<label class=line for=\"" + id + "\">" + label + "<output id=\"" + id + "Out\"></output></label><input type=range min=" + min + " max=" + max + " id=" + id + ">";
names.forEach((n) => $("family").add(new Option(n)));
function paint(c, o, width, alpha = false) {
	let { W, H, P, m } = field(o), ctx = c.getContext("2d"), scale = width / Math.max(W, H);
	c.width = Math.round(W * scale);
	c.height = Math.round(H * scale);
	ctx.scale(scale, scale);
	if (!alpha) {
		ctx.fillStyle = o.bg;
		ctx.fillRect(0, 0, W, H);
	}
	P.forEach(([x,y], i) => {
    ctx.fillStyle = markColor(o,i);
    if(o.shape === "square") ctx.fillRect(x,y,m,m);
    else {
      ctx.beginPath();
      ctx.arc(x+m/2,y+m/2,m/2,0,Math.PI*2);
      ctx.fill();
    }
  });
	return P.length;
}
function tile(o) {
	let b = document.createElement("button"), c = document.createElement("canvas");
	b.className = "tile";
	b.title = names[o.f];
	b.append(c);
	paint(c, o, 480);
	b.onclick = () => {
		s = { ...o };
		$("bank").close();
		draw();
	};
	return b;
}
colors.forEach(([bg, ink], i) => {
  const b = document.createElement("button");
  const multi = Array.isArray(ink);
  b.className = multi ? "palette multi" : "palette";
  b.style.background = bg;
  b.title = "Combo " + (i+1) + " · " + bg + " / " + [ink].flat().join(", ");
  b.setAttribute("aria-label", b.title);
  b.innerHTML = (multi ? ink : [ink]).map(color => `<i style="background:${color}"></i>`).join("");
  b.onclick = () => {
    Object.assign(s, { bg, ink });
    delete s.mix;
    draw();
  };
  $("pal").append(b);
});
$("remix").onclick = () => {
  s.mix = (s.mix || 0) + 1;
  draw();
};
let last = "", idx = () => saved.findIndex((o) => JSON.stringify(s) === JSON.stringify(o));
for(const shape of ["dot","square"]) $(shape).onclick = () => {
  s.shape = shape;
  draw();
};
function draw() {
  for(const shape of ["dot","square"]) $(shape).setAttribute("aria-pressed",String(shape===s.shape));
	$("title").textContent = names[s.f];
	$("number").textContent = "/ " + String(s.f + 1).padStart(2, "0");
	$("family").selectedIndex = s.f;
	$("ratio").selectedIndex = s.ratio;
	$("seed").value = s.seed;
	for (let [id, , min, max] of ranges) {
		let b = $(id);
		b.value = s[id];
		b.style.setProperty("--v", (s[id] - min) / (max - min) * 100 + "%");
		$(id + "Out").value = s[id] + (id === "size" ? " px" : id === "density" ? "" : "%");
	}
	const multi = Array.isArray(s.ink);
  $("inkRow").hidden = $("swap").hidden = multi;
  $("remix").hidden = !multi;
  for (let id of multi ? ["bg"] : ["bg","ink"]) {
		$(id).value = s[id];
		$(id + "Hex").value = s[id].toUpperCase();
	}
	$("stats").textContent = paint($("art"), s, 2560).toLocaleString() + (s.shape==="square"?" squares  ·  ":" dots  ·  ") + $("ratio").value.split(" ")[0];
	$("save").firstChild.style.fill = idx() < 0 ? "none" : "#202020";
	$("count").textContent = saved.length;
	const selected = colors.findIndex(([bg,ink]) =>
    bg === s.bg.toUpperCase() && String(ink) === String(s.ink).toUpperCase());
  $("combo").textContent = selected < 0 ? "Custom" : "Combo " + (selected+1);
  [...$("pal").children].forEach((b,i) => {
    b.classList.toggle("active", selected === i);
    b.setAttribute("aria-pressed", String(selected === i));
  });
  let start = Math.floor(s.f/6)*6, key = JSON.stringify([s.bg,s.ink,s.mix,s.shape,start]);
  if (last !== key) {
		last = key;
		$("strip").replaceChildren(...Array.from({ length: 6 }, (_, i) => tile({
			...preset(i + start),
			ink: s.ink, mix: s.mix, shape: s.shape,
			bg: s.bg
		})));
	}
	;
	[...$("strip").children].forEach((b, i) => b.classList.toggle("active", s.f === start + i));
}
for (let [id] of ranges) $(id).oninput = (e) => {
	s[id] = +e.target.value;
	draw();
};
for (let id of ["bg", "ink"]) {
	$(id).oninput = (e) => {
		s[id] = e.target.value.toUpperCase();
		draw();
	};
	$(id + "Hex").onchange = (e) => {
		let v = e.target.value.replace("#", "");
		if (/^[a-f0-9]{6}$/i.test(v)) s[id] = "#" + v.toUpperCase();
		draw();
	};
}
$("ratio").onchange = (e) => {
	s.ratio = e.target.selectedIndex;
	draw();
};
$("family").onchange = (e) => {
	s.f = e.target.selectedIndex;
	draw();
};
$("seed").onchange = (e) => vary(+e.target.value);
function vary(n) {
	s.seed = Math.min(999999, Math.max(1, Math.round(n)));
	s.phase = s.seed === 1 ? 42 : s.seed * 37 % 101;
	draw();
}
$("next").onclick = () => vary(s.seed + 1);
$("prev").onclick = () => vary(s.seed === 1 ? 999999 : s.seed - 1);
$("shuffle").onclick = () => vary(2 + Math.floor(Math.random() * 999997));
$("swap").onclick = () => {
	[s.bg, s.ink] = [s.ink, s.bg];
	draw();
};
$("rotate").onclick = () => {
	s.turn = (s.turn + 1) % 4;
	draw();
};
$("reset").onclick = () => {
	s = {...preset(s.f), shape:s.shape};
	draw();
};
$("expand").onclick = () => $("art").requestFullscreen();
$("save").onclick = () => {
	let i = idx();
	if (i < 0) saved.push({ ...s });
	else saved.splice(i, 1);
	try {
		localStorage.trfields = JSON.stringify(saved);
	} catch {}
	draw();
};
function all() {
	return Array.from({ length: bankSize }, (_, i) => ({
		...preset(i),
		bg: s.bg,
		ink: s.ink, mix: s.mix, shape: s.shape,
		ratio: s.ratio
	}));
}
function show(list, title) {
	$("heading").textContent = title;
	$("grid").replaceChildren();
	if (!list.length) $("grid").textContent = "Use the heart to save a composition on this device.";
	list.forEach((o, i) => {
		let box = document.createElement("div"), b = tile(o);
		b.style.width = "100%";
		box.append(b, document.createElement("br"), String(i + 1).padStart(2, "0") + "  /  " + names[o.f]);
		$("grid").append(box);
	});
	$("bank").showModal();
}
$("browse").onclick = () => show(all(), "Pattern bank");
$("saved").onclick = () => show(saved, "Saved on this device");
$("exportBtn").onclick = () => {
	$("format").options[3].disabled = !saved.length;
	if (!saved.length && $("format").selectedIndex === 3) $("format").selectedIndex = 0;
	$("exporter").showModal();
};
$("download").onclick = async () => {
	let f = $("format").selectedIndex, a = document.createElement("a"), alpha = $("clearBg").checked, blob;
	if (f === 1) {
		let c = document.createElement("canvas");
		paint(c, s, 3840, alpha);
		blob = await new Promise((r) => c.toBlob(r));
	} else blob = f ? zip(f === 2 ? all() : saved, alpha) : new Blob([svg(s, alpha)], { type: "image/svg+xml" });
	a.download = f > 1 ? "Community-Dot.zip" : "Community-Dot-" + names[s.f] + "-" + s.seed + (f ? ".png" : ".svg");
	a.href = URL.createObjectURL(blob);
	a.click();
	setTimeout(() => URL.revokeObjectURL(a.href), 3e4);
	$("exporter").close();
};
draw();
