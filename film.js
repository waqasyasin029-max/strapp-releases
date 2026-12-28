// Turns a video of this computer into an SVGA animation for the app: one
// picture for every frame, soft at the top and bottom, and its sound.
const Film = (() => {
  const enc = new TextEncoder();
  const join = (l) => { const o = new Uint8Array(l.reduce((a, b) => a + b.length, 0)); let i = 0; for (const b of l) { o.set(b, i); i += b.length; } return o; };
  const v = (n) => { const o = []; while (n > 127) { o.push((n & 127) | 128); n = Math.floor(n / 128); } o.push(n); return Uint8Array.from(o); };
  const num = (f, n) => join([v(f << 3), v(n)]);
  const flt = (f, x) => join([v((f << 3) | 5), new Uint8Array(new Float32Array([x]).buffer)]);
  const bytes = (f, b) => join([v((f << 3) | 2), v(b.length), b]);
  const str = (f, s) => bytes(f, enc.encode(s));
  const once = (el, ev) => new Promise((ok, no) => { el.addEventListener(ev, ok, { once: true }); el.addEventListener('error', () => no(new Error('This video could not be opened')), { once: true }); });
  const FPS = 15, WIDE = 750, LONG = 8;

  async function sound(file, seconds) {
    try {
      const ctx = new AudioContext({ sampleRate: 44100 }), a = await ctx.decodeAudioData(await file.arrayBuffer()); ctx.close();
      if (!window.lamejs) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js'; s.integrity = 'sha384-xuasJXVcyv3hZq0eYpelEkBC8l4yufatZXDsKuyCU2rqfhDCb+ftuE/mSfZAteiK'; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = no; document.head.append(s); });
      const n = Math.min(a.length, Math.round(seconds * a.sampleRate)), pcm = new Int16Array(n), ch = [...Array(a.numberOfChannels).keys()].map((c) => a.getChannelData(c)), tail = a.sampleRate * 0.5;
      for (let i = 0; i < n; i++) { let x = 0; for (const c of ch) x += c[i]; x = x / ch.length * Math.min(1, (n - i) / tail); pcm[i] = Math.max(-1, Math.min(1, x)) * 32767; }
      const mp3 = new lamejs.Mp3Encoder(1, a.sampleRate, 96), out = [];
      for (let i = 0; i < n; i += 1152) { const b = mp3.encodeBuffer(pcm.subarray(i, i + 1152)); if (b.length) out.push(new Uint8Array(b)); }
      const b = mp3.flush(); if (b.length) out.push(new Uint8Array(b));
      return join(out);
    } catch (_) { return null; } // no sound in it
  }

  async function make(file, say) {
    const el = document.createElement('video'); el.muted = true; el.preload = 'auto'; el.src = URL.createObjectURL(file);
    await once(el, 'loadeddata');
    const seconds = Math.min(el.duration, LONG), count = Math.max(2, Math.floor(seconds * FPS)), w = Math.min(WIDE, el.videoWidth), h = Math.round(w * el.videoHeight / el.videoWidth);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    const mask = g.createLinearGradient(0, 0, 0, h); [[0, 0], [0.09, 0.2], [0.22, 0.85], [0.3, 1], [0.95, 1], [1, 0]].forEach(([p, a]) => mask.addColorStop(p, `rgba(0,0,0,${a})`));
    const shots = [], wanted = [0.3, 0.45, 0.6, 0.72, 0.85].map((p) => Math.min(count - 1, Math.round(p * count))), parts = [str(1, '2.0.0'), bytes(2, join([flt(1, w), flt(2, h), num(3, FPS), num(4, count)]))], layers = [];
    const layout = bytes(2, join([flt(3, w), flt(4, h)])), place = bytes(3, join([flt(1, 1), flt(4, 1)])), none = new Uint8Array(0);
    for (let i = 0; i < count; i++) {
      el.currentTime = Math.min(i / FPS + 0.001, el.duration - 0.02); await once(el, 'seeked');
      g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.drawImage(el, 0, 0, w, h); if (wanted.includes(i)) shots.push(await new Promise((ok) => c.toBlob(ok, 'image/png'))); g.globalCompositeOperation = 'destination-in'; g.fillStyle = mask; g.fillRect(0, 0, w, h);
      const b = await new Promise((ok) => c.toBlob(ok, 'image/webp', 0.72));
      if (b.type !== 'image/webp') throw new Error('Please open the dashboard in Chrome to add a video');
      const k = 'f' + String(i).padStart(3, '0'), alpha = Math.min(1, (i + 1) / 6, (count - i) / 8);
      parts.push(bytes(3, join([str(1, k), bytes(2, new Uint8Array(await b.arrayBuffer()))])));
      const frames = []; for (let f = 0; f < count; f++) frames.push(bytes(2, f === i ? join([flt(1, alpha), layout, place]) : none));
      layers.push(bytes(4, join([str(1, k), ...frames])));
      say(Math.round((i + 1) / count * 90));
    }
    const mp3 = await sound(file, count / FPS);
    if (mp3) { parts.push(bytes(3, join([str(1, 'sound'), bytes(2, mp3)]))); layers.push(bytes(5, join([str(1, 'sound'), num(3, count), num(5, Math.round(count / FPS * 1000))]))); }
    URL.revokeObjectURL(el.src);
    const packed = new Blob([join([...parts, ...layers])]).stream().pipeThrough(new CompressionStream('deflate'));
    say(100);
    return { file: new Blob([await new Response(packed).arrayBuffer()]), sound: !!mp3, shots, seconds: count / FPS, cut: el.duration > LONG + 0.1 };
  }
  /// Pictures out of an SVGA file: a few of its moments, drawn as the app draws them.
  const inflate = async (file) => { try { return new Uint8Array(await new Response(file.stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()); } catch (_) { throw new Error('This is not an SVGA 2 file'); } };
  const pack = async (parts) => new Blob([await new Response(new Blob([join(parts)]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()]);
  const text = new TextDecoder();
  function* fields(b) { let i = 0; const v = () => { let r = 0, m = 1, c; do { c = b[i++]; r += (c & 127) * m; m *= 128; } while (c > 127); return r; }; while (i < b.length) { const k = v(), f = k >>> 3, w = k & 7; if (w === 0) yield [f, v()]; else if (w === 5) { yield [f, new DataView(b.buffer, b.byteOffset + i, 4).getFloat32(0, true)]; i += 4; } else if (w === 1) { i += 8; } else if (w === 2) { const n = v(); yield [f, b.subarray(i, i + n)]; i += n; } else return; } }
  const place_ = (o) => { if (!o[3]) return [1, 0, 0, 1, 0, 0]; const t = Object.fromEntries(fields(o[3])); return [1, 2, 3, 4, 5, 6].map((k) => t[k] ?? 0); };

  /// Opens an SVGA file: its size and speed, and a way to draw any moment.
  async function read(file) {
    const raw = await inflate(file), pics = {}, layers = [], opened = {}; let W = 0, H = 0, count = 1, fps = 20, drawn = false;
    for (const [f, b] of fields(raw)) {
      if (f === 2) for (const [k, x] of fields(b)) { if (k === 1) W = x; if (k === 2) H = x; if (k === 3) fps = x; if (k === 4) count = x; }
      if (f === 3) { let k = '', d = null; for (const [a, x] of fields(b)) a === 1 ? k = text.decode(x) : d = x; pics[k] = d; }
      if (f === 4) { const l = { k: '', f: [] }; for (const [a, x] of fields(b)) { if (a === 1) l.k = text.decode(x); if (a === 2) l.f.push(x); if (a === 3) drawn = true; } layers.push(l); }
    }
    if (!(W > 0) || !(H > 0) || !layers.length) throw new Error('This is not an SVGA 2 file');
    if (layers.some((l) => !pics[l.k])) drawn = true; // shapes or masks, which the app does not draw
    const shot = async (at, most) => {
      const big = Math.min(1, most / Math.max(W, H)), c = document.createElement('canvas'); c.width = Math.round(W * big); c.height = Math.round(H * big); const g = c.getContext('2d', { willReadFrequently: true });
      for (const l of layers) {
        const o = l.f[at] && Object.fromEntries(fields(l.f[at])); if (!o || !(o[1] > 0) || !pics[l.k]) continue;
        const box = Object.fromEntries(o[2] ? fields(o[2]) : []);
        try { opened[l.k] ??= await createImageBitmap(new Blob([pics[l.k]])); } catch (_) { continue; }
        g.setTransform(big, 0, 0, big, 0, 0); g.transform(...place_(o)); g.globalAlpha = Math.min(1, o[1]); g.drawImage(opened[l.k], box[1] ?? 0, box[2] ?? 0, box[3] ?? 0, box[4] ?? 0);
      }
      return c;
    };
    return { raw, W, H, count, fps, drawn, shot };
  }

  /// Pictures out of an SVGA file: a few of its moments.
  async function shots(file) {
    const a = await read(file), out = [];
    for (const p of [0.3, 0.45, 0.6, 0.72, 0.85]) { const c = await a.shot(Math.min(a.count - 1, Math.round(p * a.count)), 900); out.push(await new Promise((ok) => c.toBlob(ok, 'image/png'))); }
    return out;
  }

  /// The same SVGA with everything moved and scaled: x' = k x + dx.
  function moved(raw, k, dx, dy, S) {
    const parts = [];
    for (const [f, b] of fields(raw)) {
      if (f === 1 || f === 3) parts.push(bytes(f, b));
      if (f === 2) { let fps = 20, n = 1; for (const [a, x] of fields(b)) { if (a === 3) fps = x; if (a === 4) n = x; } parts.push(bytes(2, join([flt(1, S), flt(2, S), num(3, fps), num(4, n)]))); }
      if (f === 4) {
        const l = [];
        for (const [a, x] of fields(b)) {
          if (a !== 2) { l.push(bytes(a, x)); continue; }
          const list = [...fields(x)], o = Object.fromEntries(list), t = place_(o), q = [];
          for (const [p, y] of list) if (p !== 3) q.push(p === 1 ? flt(1, y) : bytes(p, y));
          if (o[1] > 0) q.push(bytes(3, join([flt(1, t[0] * k), flt(2, t[1] * k), flt(3, t[2] * k), flt(4, t[3] * k), flt(5, t[4] * k + dx), flt(6, t[5] * k + dy)])));
          l.push(bytes(2, join(q)));
        }
        parts.push(bytes(4, join(l)));
      }
    }
    return parts;
  }

  /// A moving frame for a face, from an SVGA file or a video.
  async function frame(file, { away, force }, say) {
    const video = file.type.startsWith('video/'), S = 320; let grab, count, fps, a, el;
    if (video) {
      el = document.createElement('video'); el.muted = true; el.preload = 'auto'; el.src = URL.createObjectURL(file); await once(el, 'loadeddata');
      fps = 12; count = Math.max(2, Math.min(36, Math.floor(el.duration * fps))); const s = Math.min(1, 460 / Math.max(el.videoWidth, el.videoHeight));
      grab = async (i) => { el.currentTime = Math.min(i / fps + 0.001, el.duration - 0.02); await once(el, 'seeked'); const c = document.createElement('canvas'); c.width = Math.round(el.videoWidth * s); c.height = Math.round(el.videoHeight * s); c.getContext('2d', { willReadFrequently: true }).drawImage(el, 0, 0, c.width, c.height); return c; };
    } else { a = await read(file); count = a.count; fps = a.fps; grab = (i) => a.shot(i, 460); }
    const mid = Math.floor(count / 2), src = await grab(mid), wide = src.width, first = Cut.step(src, { away, force, size: S }), place = first.place;
    if (!video && !first.gone) { // already see-through: only its size and place change
      const u = wide / a.W, k = place.k * u * 2, show = await pack(moved(a.raw, k, place.x * 2, place.y * 2, S * 2)), frames = [];
      for (let i = 0; i < count; i += Math.max(1, Math.round(count / 24))) frames.push(Cut.step(await a.shot(i, 460), { away: false, place, size: S }).canvas);
      return { canvas: first.canvas, show, frames, every: 1000 * count / fps / frames.length, gone: false, hole: first.hole, drawn: a.drawn };
    }
    const skip = video ? 1 : Math.max(1, Math.ceil(count / 36)), list = []; for (let i = 0; i < count; i += skip) list.push(i);
    const speed = Math.max(1, Math.round(fps / skip)), parts = [str(1, '2.0.0'), bytes(2, join([flt(1, S), flt(2, S), num(3, speed), num(4, list.length)]))], layers = [], frames = [];
    const layout = bytes(2, join([flt(3, S), flt(4, S)])), still = bytes(3, join([flt(1, 1), flt(4, 1)])), none = new Uint8Array(0);
    for (const [n, i] of list.entries()) {
      const c = Cut.step(await grab(i), { away, force, place, size: S }).canvas, b = await new Promise((ok) => c.toBlob(ok, 'image/webp', 0.85)), key = 'f' + String(n).padStart(3, '0');
      if (b.type !== 'image/webp') throw new Error('Please open the dashboard in Chrome to add this');
      frames.push(c); parts.push(bytes(3, join([str(1, key), bytes(2, new Uint8Array(await b.arrayBuffer()))])));
      layers.push(bytes(4, join([str(1, key), ...list.map((_, f) => bytes(2, f === n ? join([flt(1, 1), layout, still]) : none))]))); say(Math.round((n + 1) / list.length * 100));
    }
    if (el) URL.revokeObjectURL(el.src);
    return { canvas: first.canvas, show: await pack([...parts, ...layers]), frames, every: 1000 / speed, gone: first.gone, hole: first.hole, drawn: false, cut: video && el.duration > 3.1 };
  }
  return { make, shots, frame };
})();
