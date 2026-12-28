// Makes a picture ready for the app: takes the background away (around it and
// in the opening of a frame), cuts the empty edges, and puts it in the size
// and place where the app draws it.
const Cut = (() => {
  const WORK = 900;
  const draw = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  async function open(file) { const b = await createImageBitmap(file), s = Math.min(1, WORK / Math.max(b.width, b.height)), c = draw(b.width * s, b.height * s), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(b, 0, 0, c.width, c.height); return c; }

  /// Colours of the background, from [list] of pixel numbers: one, or two for a drawn checkerboard.
  function colours(d, list) {
    const found = [];
    for (const i of list) {
      const p = [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]], near = found.find((f) => Math.hypot(f.c[0] / f.n - p[0], f.c[1] / f.n - p[1], f.c[2] / f.n - p[2]) < 26);
      if (near) { near.n++; for (let k = 0; k < 3; k++) near.c[k] += p[k]; } else if (found.length < 12) found.push({ n: 1, c: [...p] });
    }
    found.sort((a, b) => b.n - a.n);
    return found.filter((f, i) => i < 3 && f.n > list.length * 0.12).map((f) => f.c.map((x) => x / f.n));
  }

  /// The background as a smooth surface: studio pictures are often lighter in the middle.
  function surface(d, w, h, bg) {
    const rows = Array.from({ length: 6 }, () => new Float64Array(9)), step = Math.max(1, Math.floor(Math.sqrt(w * h / 40000)));
    const t = (x, y) => { const a = x / w - 0.5, b = y / h - 0.5; return [1, a, b, a * a, a * b, b * b]; };
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) { const i = y * w + x; if (!bg[i]) continue; const v = t(x, y); for (let r = 0; r < 6; r++) { for (let c = 0; c < 6; c++) rows[r][c] += v[r] * v[c]; for (let k = 0; k < 3; k++) rows[r][6 + k] += v[r] * d[i * 4 + k]; } }
    for (let r = 0; r < 6; r++) rows[r][r] += 1e-3;
    for (let r = 0; r < 6; r++) { let p = r; for (let q = r; q < 6; q++) if (Math.abs(rows[q][r]) > Math.abs(rows[p][r])) p = q; [rows[r], rows[p]] = [rows[p], rows[r]]; for (let q = 0; q < 6; q++) { if (q === r) continue; const f = rows[q][r] / rows[r][r]; for (let c = r; c < 9; c++) rows[q][c] -= f * rows[r][c]; } }
    const m = [0, 1, 2].map((k) => rows.map((r, i) => r[6 + k] / r[i]));
    return (x, y) => { const v = t(x, y); return m.map((q) => q[0] + q[1] * v[1] + q[2] * v[2] + q[3] * v[3] + q[4] * v[4] + q[5] * v[5]); };
  }

  /// Everything joined to [seeds] for which [fits] says yes.
  function spread(w, h, seeds, fits, on = new Uint8Array(w * h)) {
    const q = new Int32Array(w * h); let a = 0, z = 0; const put = (i) => { if (!on[i] && fits(i)) { on[i] = 1; q[z++] = i; } };
    seeds.forEach(put);
    while (a < z) { const i = q[a++], x = i % w; if (x) put(i - 1); if (x < w - 1) put(i + 1); if (i >= w) put(i - w); if (i < w * (h - 1)) put(i + w); }
    return on;
  }

  /// [force] 10 (little) to 100 (much). Gives false when the picture has no background.
  function clear(c, force, ring) {
    const w = c.width, h = c.height, g = c.getContext('2d', { willReadFrequently: true }), im = g.getImageData(0, 0, w, h), d = im.data, n = w * h;
    const edge = []; for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x); for (let y = 1; y < h - 1; y++) edge.push(y * w, y * w + w - 1);
    const open_ = edge.filter((i) => d[i * 4 + 3] < 40).length > edge.length * 0.5, mid = []; const mx = w >> 1, my = Math.round(h * 0.52), r = Math.max(3, Math.round(Math.min(w, h) * 0.06));
    for (let y = -r; y <= r; y += 2) for (let x = -r; x <= r; x += 2) mid.push((my + y) * w + mx + x);
    const midSolid = ring && mid.filter((i) => d[i * 4 + 3] > 200).length > mid.length * 0.9;
    if (open_ && !midSolid) return false;
    const out = open_ ? [] : colours(d, edge), inn = midSolid ? colours(d, mid) : [];
    const same = out.length && inn.length && inn.every((a) => out.some((b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 90));
    if (open_ && !(inn.length === 1)) return false; // a picture in the middle, not a plain colour
    const all = [...out, ...(same || open_ ? inn : [])]; if (!all.length) return false;
    const wide = 14 + force * 0.6, dist = (i, l) => { let m = 999; for (const b of l) m = Math.min(m, Math.hypot(d[i * 4] - b[0], d[i * 4 + 1] - b[1], d[i * 4 + 2] - b[2])); return m; };
    const seeds = [...(open_ ? [] : edge), ...(same || open_ ? mid : [])];
    let bg = spread(w, h, seeds, (i) => d[i * 4 + 3] < 40 || dist(i, all) < wide);
    // Second look, against the smooth background itself.
    const flat = all.length === 1 || (out.length === 1 && Math.hypot(...out[0].map((x, k) => x - (inn[0]?.[k] ?? x))) < 90), at = flat ? surface(d, w, h, bg) : null, off = new Float32Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (at) { const b = at(x, y); off[i] = Math.hypot(d[i * 4] - b[0], d[i * 4 + 1] - b[1], d[i * 4 + 2] - b[2]); } else off[i] = dist(i, all); }
    const near = 6 + force * 0.34; bg = spread(w, h, seeds, (i) => d[i * 4 + 3] < 40 || off[i] < near);
    // Small windows in the ornaments, where the same background shows through.
    const seen = Uint8Array.from(bg), least = Math.max(40, n * 0.00025);
    for (let i = 0; i < n; i++) { if (seen[i] || off[i] > near * 0.45) continue; const part = [i]; seen[i] = 1; for (let k = 0; k < part.length; k++) { const j = part[k], x = j % w; for (const q of [x ? j - 1 : -1, x < w - 1 ? j + 1 : -1, j - w, j + w]) if (q >= 0 && q < n && !seen[q] && off[q] < near * 0.45) { seen[q] = 1; part.push(q); } } if (part.length > least) for (const j of part) bg[j] = 1; }
    const green = all[0][1] > Math.max(all[0][0], all[0][2]) + 60; // a green screen shines on the rim, and through every gap
    if (green) for (let i = 0; i < n; i++) if (!bg[i] && off[i] < near * 2.6 && d[i * 4 + 1] - Math.max(d[i * 4], d[i * 4 + 2]) > 60) bg[i] = 1;
    // The rim is half background: soft, and without its colour.
    const steps = new Uint8Array(n).fill(9); let line = []; for (let i = 0; i < n; i++) if (bg[i]) { steps[i] = 0; line.push(i); }
    for (let s = 1; s <= 3; s++) { const next = []; for (const i of line) { const x = i % w; for (const q of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (q >= 0 && q < n && steps[q] === 9) { steps[q] = s; next.push(q); } } line = next; }
    const top = near + 62;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (bg[i]) { d[i * 4 + 3] = 0; continue; } if (steps[i] === 9) continue;
      if (green) d[i * 4 + 1] = Math.min(d[i * 4 + 1], Math.max(d[i * 4], d[i * 4 + 2]) + 6);
      const a = Math.max(0.05, Math.min(1, (off[i] - near * 0.5) / (top - near * 0.5))); if (a >= 1) continue;
      const b = at ? at(x, y) : all[0]; for (let k = 0; k < 3; k++) d[i * 4 + k] = Math.max(0, Math.min(255, (d[i * 4 + k] - (1 - a) * b[k]) / a)); d[i * 4 + 3] *= a; if (green) d[i * 4 + 1] = Math.min(d[i * 4 + 1], Math.max(d[i * 4], d[i * 4 + 2]) + 6);
    }
    g.putImageData(im, 0, 0); return true;
  }

  function edges(c) { const w = c.width, h = c.height, d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data, cols = new Int32Array(w), rows = new Int32Array(h); for (let y = 0, i = 3; y < h; y++) for (let x = 0; x < w; x++, i += 4) if (d[i] > 36) { cols[x]++; rows[y]++; } const a = (l) => { let s = 0, e = l.length - 1; while (s < e && l[s] < 2) s++; while (e > s && l[e] < 2) e--; return [s, e + 1]; }; const [x0, x1] = a(cols), [y0, y1] = a(rows); return { x0, x1, y0, y1, w, h, d }; }

  /// The round opening of a frame: middle and width, or null.
  function opening(e) {
    const clear_ = (x, y) => x >= 0 && y >= 0 && x < e.w && y < e.h && e.d[(Math.round(y) * e.w + Math.round(x)) * 4 + 3] < 60;
    let x = (e.x0 + e.x1) / 2, y = (e.y0 + e.y1) / 2, best = null; const size = Math.max(e.x1 - e.x0, e.y1 - e.y0);
    for (const dy of [0, 0.05, -0.05, 0.1, -0.1, 0.15]) { if (clear_(x, y + dy * size)) { y += dy * size; best = 1; break; } } if (!best) return null;
    let rays; for (let t = 0; t < 8; t++) { rays = []; for (let a = 0; a < 72; a++) { const q = a / 72 * Math.PI * 2; let r = 0; while (r < size && clear_(x + Math.cos(q) * r, y + Math.sin(q) * r)) r++; if (r >= size || !(x + Math.cos(q) * r > 0 && x + Math.cos(q) * r < e.w - 1)) return null; rays.push(r); } let sx = 0, sy = 0; for (let a = 0; a < 36; a++) { const q = a / 72 * Math.PI * 2, k = (rays[a] - rays[a + 36]) / 2; sx += Math.cos(q) * k; sy += Math.sin(q) * k; } x += sx / 18; y += sy / 18; }
    const r = [...rays].sort((a, b) => a - b)[Math.floor(72 * 0.4)]; return r > size * 0.12 ? { x, y, r } : null;
  }

  /// [shape]: frame, round (gift), free (keeps its shape) or room (only made smaller).
  async function make(file, shape, { away = true, force = 50 } = {}) {
    const c = await open(file); let gone = false, hole = null, out;
    if (shape === 'room') { const b = await createImageBitmap(file), s = Math.min(1, 1600 / Math.max(b.width, b.height)); out = draw(b.width * s, b.height * s); const g = out.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(b, 0, 0, out.width, out.height); return { canvas: out, gone, hole }; }
    if (away) gone = clear(c, force, shape === 'frame');
    const e = edges(c), w = e.x1 - e.x0, h = e.y1 - e.y0;
    if (shape === 'frame') {
      hole = opening(e); out = draw(640, 640); const S = 640, g = out.getContext('2d'); g.imageSmoothingQuality = 'high';
      if (hole) { // the app puts the face at 50%, 52%, and 57% wide
        const X = S * 0.5, Y = S * 0.52, k = Math.min(S * 0.285 / hole.r, X / (hole.x - e.x0), (S - X) / (e.x1 - hole.x), Y / (hole.y - e.y0), (S - Y) / (e.y1 - hole.y));
        g.drawImage(c, X - hole.x * k, Y - hole.y * k, c.width * k, c.height * k);
      } else { const k = Math.min(S / w, S / h); g.drawImage(c, e.x0, e.y0, w, h, (S - w * k) / 2, (S - h * k) / 2, w * k, h * k); }
    } else if (shape === 'round') { const S = 480, k = Math.min(S * 0.96 / w, S * 0.96 / h); out = draw(S, S); const g = out.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, e.x0, e.y0, w, h, (S - w * k) / 2, (S - h * k) / 2, w * k, h * k); }
    else { out = draw(w, h); out.getContext('2d').drawImage(c, e.x0, e.y0, w, h, 0, 0, w, h); }
    return { canvas: out, gone, hole };
  }
  /// A small picture of a moment of a video: only the subject when the ground
  /// is plain, else the middle of the picture with round corners.
  /// One picture of a moving frame, on [size]. [place] from the first one keeps
  /// all of them still: {k, x, y} from [src] to the finished picture.
  function step(src, { away = true, force = 50, place, size = 320 } = {}) {
    const gone = away && clear(src, force, true); let hole = null;
    if (!place) {
      const e = edges(src), w = e.x1 - e.x0, h = e.y1 - e.y0; hole = opening(e);
      if (hole) { const X = size * 0.5, Y = size * 0.52, k = Math.min(size * 0.285 / hole.r, X / (hole.x - e.x0), (size - X) / (e.x1 - hole.x), Y / (hole.y - e.y0), (size - Y) / (e.y1 - hole.y)); place = { k, x: X - hole.x * k, y: Y - hole.y * k }; }
      else { const k = Math.min(size / w, size / h); place = { k, x: (size - w * k) / 2 - e.x0 * k, y: (size - h * k) / 2 - e.y0 * k }; }
    }
    const canvas = draw(size, size), g = canvas.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, place.x, place.y, src.width * place.k, src.height * place.k);
    return { canvas, place, gone, hole };
  }
  async function moment(shot) {
    const see = await createImageBitmap(shot), t = draw(60, 60), g0 = t.getContext('2d'); g0.drawImage(see, 0, 0, 60, 60);
    const e = g0.getImageData(0, 0, 60, 60).data, rim = []; for (let i = 0; i < 60; i++) for (const p of [i, 3540 + i, i * 60, i * 60 + 59]) rim.push([e[p * 4], e[p * 4 + 1], e[p * 4 + 2], e[p * 4 + 3]]);
    const through = rim.filter((p) => p[3] < 40).length > rim.length * 0.6, mean = [0, 1, 2].map((k) => rim.reduce((x, p) => x + p[k], 0) / rim.length), plain = rim.filter((p) => Math.hypot(p[0] - mean[0], p[1] - mean[1], p[2] - mean[2]) < 26).length > rim.length * 0.88;
    if (through || plain) { const m = await make(shot, 'round'), d = m.canvas.getContext('2d').getImageData(0, 0, 480, 480).data; let full = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) full++; const part = full / 230400; if (part > 0.08 && part < 0.85) return m.canvas; }
    const S = 480, c = draw(S, S), g = c.getContext('2d'), q = Math.min(see.width, see.height); g.imageSmoothingQuality = 'high'; g.beginPath(); g.roundRect(8, 8, S - 16, S - 16, 96); g.clip(); g.drawImage(see, (see.width - q) / 2, (see.height - q) / 2, q, q, 0, 0, S, S);
    return c;
  }
  const file = (canvas) => new Promise((ok) => canvas.toBlob((b) => b && b.type === 'image/webp' ? ok(b) : canvas.toBlob(ok, 'image/png'), 'image/webp', 0.92));
  return { make, moment, step, file };
})();
