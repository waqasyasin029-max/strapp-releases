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
      if (!window.lamejs) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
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
    const parts = [str(1, '2.0.0'), bytes(2, join([flt(1, w), flt(2, h), num(3, FPS), num(4, count)]))], layers = [];
    const layout = bytes(2, join([flt(3, w), flt(4, h)])), place = bytes(3, join([flt(1, 1), flt(4, 1)])), none = new Uint8Array(0);
    for (let i = 0; i < count; i++) {
      el.currentTime = Math.min(i / FPS + 0.001, el.duration - 0.02); await once(el, 'seeked');
      g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.drawImage(el, 0, 0, w, h); g.globalCompositeOperation = 'destination-in'; g.fillStyle = mask; g.fillRect(0, 0, w, h);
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
    return { file: new Blob([await new Response(packed).arrayBuffer()]), sound: !!mp3, seconds: count / FPS, cut: el.duration > LONG + 0.1 };
  }
  return { make };
})();
