// Draws the pixel map and the patch table straight from the CSV files in downloads/,
// so the pages always match the files people download.
function parseCSV(text) {
  const rows = text.replace(/^\uFEFF/, "").trim().split(/\r?\n/).map(l =>
    (l.match(/("([^"]|"")*"|[^,]*)(,|$)/g) || []).map(c => c.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"')));
  const head = rows.shift();
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
async function load(el) {
  const res = await fetch(el.dataset.csv);
  if (!res.ok) throw new Error(res.status);
  return parseCSV(await res.text());
}
const row = cells => {
  const tr = document.createElement("tr");
  cells.forEach(([text, num]) => { const td = tr.insertCell(); td.textContent = text; if (num) td.className = "n"; });
  return tr;
};

const map = document.querySelector("#pixelmap");
if (map) load(map).then(rows => {
  const NS = "http://www.w3.org/2000/svg", svg = map.querySelector("svg"), out = map.querySelector(".readout");
  const colour = { A: "#2b8cb3", B: "#3f9457", C: "#7466d8", D: "#b25594", E: "#b87a2a", F: "#b87a2a" };
  const body = document.querySelector("#slices tbody");
  const make = (name, attrs, parent) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return parent.appendChild(e);
  };
  let on;
  for (const r of rows) {
    const [x, y, w, h] = ["X", "Y", "Width", "Height"].map(k => +r[k]);
    const g = make("g", { tabindex: 0, role: "button", "aria-label": `${r.Region}, ${r.Surface}` }, svg);
    make("rect", { class: "s", x, y, width: w, height: h, fill: colour[r.Region[0]] }, g);
    const short = r.Surface.replace(/^row (\d) col (\d)$/, "$1.$2").replace(" centre", "");
    make("text", { x: x + w / 2, y: y + h / 2 + 9, "text-anchor": "middle", "font-size": w < 100 ? 26 : short.length > 5 && w < 120 ? 18 : 28 }, g).textContent = short;
    const show = () => {
      if (on) on.classList.remove("on");
      (on = g).classList.add("on");
      out.replaceChildren();
      const b = document.createElement("b");
      b.textContent = `${r.Region}: ${r.Surface}`;
      out.append(b, ...[`X ${x}`, `Y ${y}`, `${w} × ${h} px`, r["Real size"]].map(t => {
        const s = document.createElement("span"); s.textContent = t; return s;
      }));
    };
    ["pointerenter", "focus", "click"].forEach(e => g.addEventListener(e, show));
    body.append(row([[r.Region], [r.Surface], [x, 1], [y, 1], [w, 1], [h, 1], [r["Real size"]]]));
  }
}).catch(() => { map.querySelector(".readout").textContent = "The map could not load. Use the template PNG or the CSV below."; });

const patch = document.querySelector("#patch");
if (patch) load(patch).then(rows => {
  const body = patch.querySelector("tbody"), bar = patch.querySelector(".filters");
  const trs = rows.map(r => {
    const tr = row([[r.Universe, 1], [`${r.Address}–${r["Last channel"]}`, 1], [r.Fixture], [r.Type], [r["Position x/y/z (m)"], 1]]);
    tr.dataset.type = r.Type;
    body.append(tr);
    return tr;
  });
  const types = ["All", ...new Set(rows.map(r => r.Type))];
  types.forEach((t, i) => {
    const n = t === "All" ? rows.length : rows.filter(r => r.Type === t).length;
    const b = document.createElement("button");
    b.type = "button"; b.textContent = `${t} (${n})`; b.setAttribute("aria-pressed", i === 0);
    b.onclick = () => {
      bar.querySelectorAll("button").forEach(o => o.setAttribute("aria-pressed", o === b));
      trs.forEach(tr => tr.hidden = t !== "All" && tr.dataset.type !== t);
    };
    bar.append(b);
  });
}).catch(() => { patch.querySelector(".filters").textContent = "The table could not load. Open the CSV patch sheet instead."; });
