// Helpers shared by every lecture's exercise (js/common.js in each folder).
// Number formatting, polynomials, options with one correct answer, seeded shuffles, ids.
window.WL = (function () {
  function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let x = hash(seed) || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
  function shuffle(arr, seed) { const r = rng(seed), a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function newId() { return "p" + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4); }
  function mean(a) { return a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0; }

  // A number for display: at most 2 decimals, a real minus sign, thousands separated.
  function num(x, dp) {
    dp = dp === undefined ? 2 : dp;
    const r = Math.round(x * Math.pow(10, dp)) / Math.pow(10, dp);
    const a = Math.abs(r), s = a >= 10000 ? a.toLocaleString("en-GB") : String(a);
    return (r < 0 ? "−" : "") + s;
  }
  const SUP = { 2: "²", 3: "³", 4: "⁴" };
  // Polynomial in one variable from [[coef, power], ...], e.g. [[-3,2],[18,1],[-15,0]] → "−3Q² + 18Q − 15".
  function poly(terms, v) {
    v = v || "x"; let out = "";
    for (const [c, p] of terms) {
      if (!c) continue;
      const a = Math.abs(c), sign = c < 0 ? "−" : "+";
      const body = p === 0 ? num(a) : (a === 1 ? "" : num(a)) + v + (p === 1 ? "" : (SUP[p] || "^" + p));
      out += out ? ` ${sign} ${body}` : (c < 0 ? "−" : "") + body;
    }
    return out || "0";
  }
  // Signed term for joining by hand: sgn(5) = "+ 5", sgn(-5) = "− 5".
  const sgn = (x) => (x < 0 ? "− " : "+ ") + num(Math.abs(x));

  // Options: the first entry is correct. Entries with a label already used are dropped (so a distractor that happens to
  // equal the right answer for some numbers disappears). If fewer than four remain, `filler(v)` adds nearby numbers.
  // Each option: {label, tag, correct, key}. Labels are compared without HTML tags.
  function opts(list, seed, filler) {
    const seen = new Set(), out = [];
    const plain = (l) => String(l).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    for (const o of list) { if (!o || o.label === undefined) continue; const p = plain(o.label); if (seen.has(p)) continue; seen.add(p); out.push(o); }
    if (out.length < 4 && filler && typeof list[0].v === "number") {
      const base = list[0].v, step = Math.max(1, Math.round(Math.abs(base) / 10));
      for (let k = 1; out.length < 4 && k < 30; k++) for (const v of [base + k * step, base - k * step]) {
        const label = filler(v), p = plain(label);
        if (out.length < 4 && !seen.has(p)) { seen.add(p); out.push({ v, label, tag: "other" }); }
      }
    }
    return shuffle(out.slice(0, 4).map((o, i) => Object.assign({ correct: i === 0, key: "o" + i }, o)), seed);
  }

  // Pick the number set for a phone: round 0 is the lecture example, later rounds cycle through SETS from a start
  // that depends on the phone's id.
  function pickSet(LECT, SETS, pid, round) { return round ? SETS[(hash(pid + "w") + round - 1) % SETS.length] : LECT; }

  // A small to-scale chart for the phone (SVG). spec:
  //  {x:[min,max], y:[min,max], xl, yl, curves:[{f, color, dash, from, to, label}], shade:[{top, bottom, a, b, color}],
  //   points:[{x, y, label, color}], guides:[{x, y}] (dashed lines to the axes), xticks:[], yticks:[]}
  const OX = "#7A1F2B", TAN = "#B8A98A", GREEN = "#2e9e5b", GREY = "#6B6358";
  function plot(spec) {
    const Wd = 340, Ht = 230, L = 44, R = 14, T = 14, Bm = 34, w = Wd - L - R, h = Ht - T - Bm;
    const [x0, x1] = spec.x, [y0, y1] = spec.y;
    const X = (u) => L + ((u - x0) / (x1 - x0)) * w, Y = (v) => T + h - ((v - y0) / (y1 - y0)) * h;
    const clampY = (v) => Math.max(y0 - (y1 - y0) * 0.2, Math.min(y1 + (y1 - y0) * 0.2, v));
    const path = (f, a, b) => { let p = ""; for (let k = 0; k <= 120; k++) { const u = a + (b - a) * k / 120, v = f(u); if (!isFinite(v)) continue; p += (p ? " L" : "M") + X(u).toFixed(1) + "," + Y(clampY(v)).toFixed(1); } return p; };
    let s = `<svg viewBox="0 0 ${Wd} ${Ht}" class="egraph" role="img" aria-label="graph"><defs><clipPath id="pa"><rect x="${L}" y="${T}" width="${w}" height="${h}"/></clipPath></defs>`;
    for (const sh of spec.shade || []) {
      let p = ""; for (let k = 0; k <= 80; k++) { const u = sh.a + (sh.b - sh.a) * k / 80; p += (p ? " L" : "M") + X(u).toFixed(1) + "," + Y(sh.top(u)).toFixed(1); }
      for (let k = 80; k >= 0; k--) { const u = sh.a + (sh.b - sh.a) * k / 80; p += " L" + X(u).toFixed(1) + "," + Y(sh.bottom(u)).toFixed(1); }
      s += `<path d="${p} Z" fill="${sh.color || TAN}" opacity="0.45" clip-path="url(#pa)"/>`;
      if (sh.label) s += `<text x="${X(sh.lx)}" y="${Y(sh.ly)}" font-size="11" text-anchor="middle" fill="#2B2B2B" font-weight="700">${sh.label}</text>`;
    }
    const zx = Math.max(x0, Math.min(x1, 0)), zy = Math.max(y0, Math.min(y1, 0));
    s += `<line x1="${L}" y1="${Y(zy)}" x2="${L + w}" y2="${Y(zy)}" stroke="#999"/><line x1="${X(zx)}" y1="${T}" x2="${X(zx)}" y2="${T + h}" stroke="#999"/>`;
    for (const g of spec.guides || []) s += `<polyline points="${X(g.x)},${Y(zy)} ${X(g.x)},${Y(g.y)} ${X(zx)},${Y(g.y)}" fill="none" stroke="#aaa" stroke-dasharray="3 3"/>`;
    for (const c of spec.curves || []) {
      s += `<path d="${path(c.f, c.from === undefined ? x0 : c.from, c.to === undefined ? x1 : c.to)}" fill="none" stroke="${c.color || OX}" stroke-width="2.2" ${c.dash ? 'stroke-dasharray="5 4"' : ""} clip-path="url(#pa)"/>`;
      if (c.label) s += `<text x="${X(c.lx)}" y="${Y(c.ly)}" font-size="11" fill="${c.color || OX}" font-weight="700">${c.label}</text>`;
    }
    for (const t of spec.xticks || []) s += `<text x="${X(t)}" y="${Y(zy) + 14}" font-size="10" text-anchor="middle" fill="${GREY}">${num(t)}</text>`;
    for (const t of spec.yticks || []) s += `<text x="${X(zx) - 4}" y="${Y(t) + 4}" font-size="10" text-anchor="end" fill="${GREY}">${num(t)}</text>`;
    for (const p of spec.points || []) s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="4.5" fill="${p.color || GREEN}"/>` + (p.label ? `<text x="${X(p.x) + (p.dx || 7)}" y="${Y(p.y) + (p.dy || -7)}" font-size="11" font-weight="700" fill="${p.color || GREEN}">${p.label}</text>` : "");
    s += `<text x="${L + w}" y="${Ht - 6}" font-size="11" text-anchor="end" fill="${GREY}">${spec.xl || ""}</text><text x="${L - 6}" y="${T - 2}" font-size="11" text-anchor="start" fill="${GREY}">${spec.yl || ""}</text>`;
    return s + "</svg>";
  }

  return { hash, rng, shuffle, newId, mean, num, poly, sgn, opts, pickSet, plot, OX, TAN, GREEN };
})();
