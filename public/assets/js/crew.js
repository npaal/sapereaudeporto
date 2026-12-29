/* Orang-orang sketsa Sapere Aude: garis hitam, isi putih, digambar langsung di canvas.
   Tidak ada gambar luar. Tiap tokoh: rambut, baju, alat, dan satu aksi khas. */
(function () {
  const K = '#0b1117', W = '#fff';
  const TOKOH = [
    { id: 'foto',   hair: 'cap',    top: 'black',  prop: 'camera' },
    { id: 'desain', hair: 'curly',  top: 'stripe', prop: 'laptop', glasses: 1 },
    { id: 'lukis',  hair: 'bun',    top: 'apron',  prop: 'painting' },
    { id: 'video',  hair: 'beanie', top: 'white',  prop: 'videocam', beard: 1 },
    { id: 'suara',  hair: 'short',  top: 'black',  prop: 'boom', phones: 1 },
    { id: 'ilus',   hair: 'bob',    top: 'white',  prop: 'pencil' },
    { id: 'tulis',  hair: 'hijab',  top: 'black',  prop: 'paper' },
    { id: 'arah',   hair: 'long',   top: 'stripe', prop: 'megaphone', glasses: 1 },
    { id: 'cahaya', hair: 'mohawk', top: 'white',  prop: 'light' },
    { id: 'web',    hair: 'hijab',  top: 'white',  prop: 'tablet', glasses: 1 }
  ];
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------- alat gambar ---------- */
  let c, boil = 0, n = 0, lw = 2.6;
  const j = () => { n++; const v = Math.sin((n * 12.9898 + boil * 78.233)) * 43758.5453; return (v - Math.floor(v) - .5) * .9; };
  function shape(pts, fill, close = true, w = lw) {
    c.beginPath();
    pts.forEach((p, i) => {
      if (p.length === 2) c[i ? 'lineTo' : 'moveTo'](p[0] + j(), p[1] + j());
      else if (p.length === 4) c.quadraticCurveTo(p[0], p[1], p[2] + j(), p[3] + j());
      else c.bezierCurveTo(p[0], p[1], p[2], p[3], p[4] + j(), p[5] + j());
    });
    if (close) c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (w) { c.lineWidth = w; c.strokeStyle = K; c.stroke(); }
  }
  const line = (x1, y1, x2, y2, w = lw, col = K) => { c.beginPath(); c.moveTo(x1 + j(), y1 + j()); c.lineTo(x2 + j(), y2 + j()); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
  const oval = (x, y, rx, ry, fill, rot = 0, w = lw) => { c.beginPath(); c.ellipse(x + j() * .5, y + j() * .5, rx, ry, rot, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (w) { c.lineWidth = w; c.strokeStyle = K; c.stroke(); } };
  const dot = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = K; c.fill(); };
  function limb(a, b, d, w, fill) {
    const path = () => { c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(b[0] + j(), b[1] + j(), d[0], d[1]); };
    path(); c.lineWidth = w + lw * 1.9; c.strokeStyle = K; c.stroke();
    path(); c.lineWidth = w; c.strokeStyle = fill; c.stroke();
  }
  /* siku/lutut: dua ruas, pangkal a, ujung d */
  function sendi(a, d, l1, l2, tekuk) {
    const dx = d[0] - a[0], dy = d[1] - a[1], D = Math.min(Math.hypot(dx, dy), l1 + l2 - .5) || 1;
    const t = Math.atan2(dy, dx), k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D))));
    return [a[0] + Math.cos(t + k * tekuk) * l1, a[1] + Math.sin(t + k * tekuk) * l1];
  }
  function lengan(a, d, fill) { limb(a, sendi(a, d, 17, 17, 1), d, 5.2, fill); oval(d[0], d[1], 3.5, 3.5, W, 0, 2.2); }

  /* ---------- satu orang. titik nol = telapak kaki, menghadap kanan ---------- */
  function orang(ctx, t, o) {
    c = ctx; n = o.seed * 40; boil = o.boil;
    const { phase: p, mode, act, look = [0, 0], blink } = o;
    c.lineCap = c.lineJoin = 'round';
    const jalan = mode === 'walk', gantung = mode === 'held' || mode === 'fly';
    const sw = jalan ? Math.sin(p) : 0, up = jalan ? Math.abs(Math.cos(p)) * 2.2 : Math.sin(o.time * 2 + o.seed) * .5;
    const hip = [0, -40 - up], sh = [1.5, -67 - up], lean = jalan ? 1.5 : 0;
    const hitam = t.top === 'black', lenganW = hitam ? K : W;

    /* kaki */
    const kaki = s => {
      let f;
      if (gantung) f = [s * 6 + Math.sin(o.time * 9 + s) * 5, -4 + Math.cos(o.time * 9 + s) * 2];
      else if (jalan) { const q = Math.sin(p + (s > 0 ? 0 : Math.PI)), v = Math.cos(p + (s > 0 ? 0 : Math.PI)); f = [q * 15, -2.5 - Math.max(0, v) * 7]; }
      else f = [s * 6.5, -2.5];
      const h = [hip[0] + s * 3, hip[1]];
      const m = [f[0], f[1] - 3]; limb(h, sendi(h, m, 19.5, 19.5, -1), m, 6.4, W);
      shape([[f[0] - 4, f[1] + 2.5], [f[0] - 4, f[1] - 4, f[0] + 1, f[1] - 3], [f[0] + 9, f[1] - 2, f[0] + 9.5, f[1] + 2.5]], K, true, 1.4);
    };
    const ayun = [sh[0] + 3 - sw * 13, -41 - up - Math.abs(sw) * 3];

    /* posisi alat */
    const a = act, g = Math.sin(o.time * 6);
    const H = { depan: null, belakang: null, alat: () => {}, dibelakang: () => {} };
    const y0 = -up;
    switch (t.prop) {
      case 'camera': {
        const cx = a ? 15 : 13, cy = (a ? -87 : -57) + y0;
        H.alat = () => {
          shape([[cx - 8, cy - 5], [cx + 8, cy - 5], [cx + 8, cy + 6], [cx - 8, cy + 6]], K);
          shape([[cx - 4, cy - 5], [cx - 3, cy - 9], [cx + 3, cy - 9], [cx + 4, cy - 5]], K);
          oval(cx + 9, cy + .5, 3, 5, W);
          if (!a) line(cx - 7, cy - 5, sh[0] - 2, sh[1], 1.6);
          if (a && a.k > .35 && a.k < .55) { c.save(); c.translate(cx + 16, cy); for (let i = 0; i < 9; i++) { const r = i * .7; line(Math.cos(r) * 7, Math.sin(r) * 7, Math.cos(r) * 17, Math.sin(r) * 17, 2.4, W); } c.restore(); }
        };
        H.depan = [cx - 3, cy + 7]; H.belakang = [cx + 4, cy + 7]; break;
      }
      case 'laptop': {
        const lx = 11, ly = -52 + y0, buka = a ? Math.sin(a.k * Math.PI * 6) * 1.5 : 0;
        H.alat = () => {
          shape([[lx - 7, ly], [lx + 12, ly], [lx + 12, ly + 3], [lx - 7, ly + 3]], W, true, 2.2);
          shape([[lx + 11, ly], [lx + 18, ly - 15], [lx + 20.5, ly - 14], [lx + 14, ly + 2]], K, true, 1.6);
          if (a) for (let i = 0; i < 3; i++) { const q = (a.k * 2 + i / 3) % 1; dot(lx + 20 + q * 16, ly - 12 - q * 16 + Math.sin(q * 9 + i) * 3, 1.7 * (1 - q) + .5); }
        };
        H.belakang = [lx + 6, ly + 4]; H.depan = [lx - 1 + buka, ly - 1 + Math.abs(buka)]; break;
      }
      case 'painting': {
        const w = 40, h = 32, px = -9, py = (a ? -108 - Math.sin(a.k * Math.PI) * 6 : -58) + y0;
        H.alat = () => {
          shape([[px, py], [px + w, py - 1], [px + w, py + h], [px, py + h]], W, true, 3.4);
          c.save(); c.beginPath(); c.rect(px + 3, py + 3, w - 6, h - 6); c.clip();
          oval(px + 28, py + 10, 4, 4, W, 0, 1.8);
          shape([[px, py + h], [px + 12, py + 11], [px + 20, py + 22], [px + 27, py + 16], [px + w, py + h]], K, true, 1.2);
          c.restore();
        };
        H.depan = [px + 6, py + h]; H.belakang = [px + w - 5, py + h]; break;
      }
      case 'videocam': {
        const vx = 6, vy = -80 + y0;
        H.alat = () => {
          shape([[vx - 13, vy - 8], [vx + 11, vy - 8], [vx + 11, vy + 5], [vx - 13, vy + 5]], K);
          shape([[vx + 11, vy - 5], [vx + 20, vy - 8], [vx + 20, vy + 5], [vx + 11, vy + 2]], W);
          oval(vx - 6, vy - 13, 5, 5, W, 0, 2.2); oval(vx + 5, vy - 13, 5, 5, W, 0, 2.2);
          const q = o.time * (a ? 7 : 2); [[-6], [5]].forEach(e => line(vx + e[0], vy - 13, vx + e[0] + Math.cos(q) * 4, vy - 13 + Math.sin(q) * 4, 1.5));
        };
        H.depan = [vx + 4, vy + 8]; H.belakang = [vx + 14, vy + 8]; H.geser = -7; break;
      }
      case 'boom': {
        const k = a ? Math.sin(a.k * Math.PI) * 20 : g * 1.5, x2 = 42, y2 = -118 + k + y0;
        H.dibelakang = () => { line(-14, -72 + y0, x2, y2, 4.4); line(-14, -72 + y0, x2, y2, 1.5, W); };
        H.alat = () => { c.save(); c.translate(x2 + 3, y2 + 1); c.rotate(.5); oval(0, 0, 12, 5.5, W); for (let i = -9; i < 10; i += 3) { line(i, -5, i + 1, -8, 1.4); line(i, 5, i + 1, 8, 1.4); } c.restore(); };
        H.depan = [2, -82 + y0 + k * .3]; H.belakang = [19, -96 + y0 + k * .6]; break;
      }
      case 'pencil': {
        const r = a ? -1.1 + Math.sin(a.k * Math.PI * 4) * .35 : -.62, ox = a ? 12 : 0, oy = (a ? -52 : -55) + y0;
        H.alat = () => {
          c.save(); c.translate(ox, oy); c.rotate(a ? r + 2 : r);
          shape([[-34, -4], [22, -4], [22, 4], [-34, 4]], W); line(-34, 0, 22, 0, 1.4);
          shape([[22, -4], [34, 0], [22, 4]], W); shape([[29, -1.7], [34, 0], [29, 1.7]], K, true, 1);
          shape([[-34, -4], [-40, -4], [-40, 4], [-34, 4]], K); c.restore();
        };
        H.depan = a ? [ox, oy] : [9, -61 + y0]; H.belakang = a ? [ox + 3, oy + 8] : null; if (!a) H.alat2 = 1; break;
      }
      case 'paper': {
        const px = 10, py = -60 + y0;
        H.alat = () => {
          shape([[px - 3, py - 9], [px + 13, py - 11], [px + 15, py + 9], [px - 1, py + 11]], W);
          for (let i = 0; i < 4; i++) line(px + 1, py - 4 + i * 4, px + 11 - (i % 2) * 4, py - 5 + i * 4, 1.3);
          if (a) for (let i = 0; i < 3; i++) { const q = Math.min(1, Math.max(0, a.k * 1.4 - i * .18)); if (q <= 0 || q >= 1) continue; c.save(); c.translate(px + 6 + Math.sin(q * 7 + i * 2) * 12, py - 12 - q * 46); c.rotate(q * 5 + i); shape([[-5, -6], [5, -6], [5, 6], [-5, 6]], W, true, 1.8); c.restore(); }
        };
        H.belakang = [px + 6, py + 11]; H.depan = [px + 3 + (a ? g * 3 : 0), py + 2]; break;
      }
      case 'megaphone': {
        const mx = 17, my = (a ? -80 : -56) + y0, r = a ? -.12 : .5;
        H.alat = () => {
          c.save(); c.translate(mx, my); c.rotate(r);
          shape([[-5, -3], [3, -4], [17, -11], [17, 10], [3, 4], [-5, 3]], W); shape([[-5, -3], [3, -4], [3, 4], [-5, 3]], K); oval(17, -.5, 2.6, 10.5, K, 0, 1.6);
          if (a) for (let i = 0; i < 3; i++) { const q = (a.k * 4 + i / 3) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.arc(16, 0, 8 + q * 22, -.6, .6); c.lineWidth = 2.6; c.strokeStyle = W; c.stroke(); c.globalAlpha = 1; }
          c.restore();
        };
        H.depan = [mx - 1, my + 6]; break;
      }
      case 'light': {
        const lx = 24, ly = -104 + y0;
        H.dibelakang = () => { line(lx - 5, -14 + y0, lx - 2, ly + 14, 4.6); line(lx - 5, -14 + y0, lx - 2, ly + 14, 1.6, W); };
        H.alat = () => {
          c.save(); c.translate(lx, ly); c.rotate(.15 + (a ? Math.sin(a.k * 12) * .12 : 0));
          if (a && Math.sin(a.k * 26) > -.2) { c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(12, -10); c.lineTo(66, -26); c.lineTo(66, 40); c.lineTo(12, 12); c.fill(); }
          shape([[-7, -5], [11, -14], [13, 15], [-6, 7]], K); shape([[10, -14], [15, -14], [17, 15], [12, 15]], W); c.restore();
        };
        H.depan = [lx - 4, -52 + y0]; H.belakang = [lx - 3, -66 + y0]; break;
      }
      case 'tablet': {
        const tx = 12, ty = -58 + y0;
        H.alat = () => {
          c.save(); c.translate(tx + 3, ty); c.rotate(-.35); shape([[-9, -12], [9, -12], [9, 11], [-9, 11]], K); shape([[-6, -9], [6, -9], [6, 7], [-6, 7]], W, true, 0);
          line(-3, -5, 3, -5, 1.4); line(-3, -1, 1, -1, 1.4); shape([[-3, 2], [3, 2], [3, 5], [-3, 5]], K, true, .5); c.restore();
        };
        H.belakang = [tx + 4, ty + 11]; H.depan = [tx + 2 + (a ? g * 4 : 0), ty - 2 + (a ? Math.cos(o.time * 6) * 4 : 0)]; break;
      }
    }
    if (o.wave) { H.depan = [16 + Math.sin(o.time * 14) * 5, -104 + y0]; }

    /* urutan gambar */
    H.dibelakang();
    kaki(-1);
    lengan([sh[0] + 2, sh[1] + 2], H.belakang || [sh[0] + 2 + sw * 13, -41 - up - Math.abs(sw) * 3], lenganW);
    kaki(1);
    /* badan */
    const by = sh[1] - 3;
    shape([[-7, by + 2], [0, by - 2, 8.5, by + 2], [11, by + 14, 8.5, hip[1] + 3], [0, hip[1] + 6, -8, hip[1] + 3], [-10, by + 14, -7, by + 2]], hitam ? K : W);
    if (t.top === 'stripe') for (let i = 0; i < 4; i++) line(-7.5, by + 7 + i * 6, 8.5, by + 7 + i * 6, 2.4);
    if (t.top === 'apron') { shape([[-3, by + 9], [8, by + 9], [9.5, hip[1] + 4], [-5, hip[1] + 4]], W, true, 2); line(-3, by + 9, -5, by + 1, 1.8); line(8, by + 9, 7, by + 1, 1.8); dot(2, by + 17, 1.4); dot(5, by + 22, 1.8); }
    /* kepala */
    const hx = 2 + lean + (H.geser || 0) * .4, hy = -86 - up + (mode === 'held' ? 1 : 0);
    line(hx - 1, hy + 11, 1, by, 6); line(hx - 1, hy + 11, 1, by, 2, hitam ? K : W);
    const R = 13.5, ex = hx + 4 + look[0] * 2.2, ey = hy + 1 + look[1] * 2;
    if (t.hair === 'long') shape([[hx - 13, hy - 6], [hx - 20, hy + 14, hx - 13, hy + 23], [hx - 2, hy + 24, hx + 2, hy + 14]], K);
    if (t.hair === 'hijab') shape([[hx + 4, hy + 15], [hx + 9, hy + 27, hx - 1, hy + 28], [hx - 18, hy + 26, hx - 16, hy + 4], [hx - 15, hy - 18, hx + 3, hy - 16], [hx + 17, hy - 14, hx + 14, hy + 4], [hx + 13, hy + 13, hx + 4, hy + 15]], hitam ? W : K);
    if (t.hair === 'hijab') oval(hx + 3.5, hy + 1.5, 9.8, 11.2, W, 0, 2); else oval(hx, hy, R, R, W);
    if (t.hair !== 'hijab') { oval(hx - 6, hy + 2, 2.6, 3.4, W, 0, 1.8); }
    /* wajah */
    const kaget = mode === 'held' || mode === 'fly';
    if (blink) { line(ex - 5, ey, ex - 1.5, ey, 2); line(ex + 3.5, ey, ex + 7, ey, 2); }
    else { dot(ex - 3, ey, kaget ? 2.3 : 1.8); dot(ex + 5, ey, kaget ? 2.3 : 1.8); }
    if (t.glasses) { oval(ex - 3, ey, 4.2, 4.2, null, 0, 1.7); oval(ex + 5.2, ey, 4, 4.2, null, 0, 1.7); line(ex - 7.2, ey, hx - 6, ey - 1, 1.5); }
    line(ex - 5.5, ey - (kaget ? 7 : 5.6), ex - 1, ey - (kaget ? 7.6 : 6), 1.8); line(ex + 3, ey - (kaget ? 7.6 : 6), ex + 7, ey - (kaget ? 7 : 5.4), 1.8);
    c.beginPath(); c.moveTo(ex + 1.5, ey + 1); c.quadraticCurveTo(ex + 4, ey + 3.4, ex + 1.4, ey + 3.8); c.lineWidth = 1.5; c.strokeStyle = K; c.stroke();
    if (kaget || (a && t.prop === 'megaphone')) oval(ex + 1, ey + 8, 2.4, 2.9, K, 0, 1);
    else { c.beginPath(); c.moveTo(ex - 2.5, ey + 6.6); c.quadraticCurveTo(ex + 1.5, ey + (o.wave || a ? 11 : 9.2), ex + 5, ey + 6.2); c.lineWidth = 1.9; c.stroke(); }
    if (t.beard) shape([[hx - 6, hy + 7], [hx - 2, hy + 11, hx + 3, hy + 10.5], [hx + 9, hy + 11, hx + 11, hy + 6], [hx + 9, hy + 18, hx + 1, hy + 17], [hx - 6, hy + 16, hx - 6, hy + 7]], K, true, 1);
    /* rambut */
    switch (t.hair) {
      case 'cap': shape([[hx - 13.5, hy - 3], [hx - 13, hy - 17, hx + 1, hy - 16.5], [hx + 13, hy - 16, hx + 13, hy - 5]], K); shape([[hx + 6, hy - 7], [hx + 18, hy - 8, hx + 22, hy - 4], [hx + 14, hy - 3.4, hx + 6, hy - 3.6]], K, true, 1.6); break;
      case 'curly': for (const q of [[-12, 1], [-13, -6], [-9, -12], [-3, -15], [4, -15], [10, -11], [12, -6]]) oval(hx + q[0], hy + q[1], 4.6, 4.6, K, 0, 1); break;
      case 'bun': oval(hx - 7, hy - 17, 5.5, 5.5, K); shape([[hx - 13.5, hy + 2], [hx - 15, hy - 15, hx, hy - 15], [hx + 12, hy - 15, hx + 13, hy - 5], [hx + 2, hy - 5, hx - 4, hy - 10], [hx - 6, hy - 3, hx - 13.5, hy + 2]], K, true, 1.4); break;
      case 'beanie': shape([[hx - 13.5, hy - 4], [hx - 12, hy - 21, hx + 1, hy - 21], [hx + 13, hy - 20, hx + 13.5, hy - 5]], W); shape([[hx - 14.5, hy - 8], [hx + 14, hy - 9], [hx + 14, hy - 4], [hx - 14.5, hy - 3]], K, true, 1.4); oval(hx, hy - 22, 3.4, 3.4, K, 0, 1); break;
      case 'short': shape([[hx - 13.5, hy + 1], [hx - 16, hy - 16, hx - 1, hy - 17], [hx + 14, hy - 18, hx + 14, hy - 6], [hx + 5, hy - 8, hx + 1, hy - 7], [hx - 5, hy - 7, hx - 8, hy - 3]], K, true, 1.4); break;
      case 'bob': shape([[hx - 9, hy + 11], [hx - 19, hy + 9, hx - 16, hy - 5], [hx - 13, hy - 19, hx + 2, hy - 17], [hx + 16, hy - 15, hx + 14, hy - 3], [hx + 7, hy - 5, hx + 2, hy - 8], [hx - 6, hy - 5, hx - 6, hy + 3], [hx - 7, hy + 8, hx - 9, hy + 11]], K, true, 1.4); break;
      case 'long': shape([[hx - 14, hy + 8], [hx - 18, hy - 17, hx, hy - 17], [hx + 15, hy - 16, hx + 14, hy - 4], [hx + 5, hy - 6, hx + 2, hy - 11], [hx - 6, hy - 6, hx - 7, hy + 2]], K, true, 1.4); break;
      case 'mohawk': shape([[hx - 12, hy - 8], [hx - 16, hy - 17], [hx - 8, hy - 15], [hx - 7, hy - 25], [hx, hy - 17], [hx + 5, hy - 25], [hx + 7, hy - 15], [hx + 15, hy - 19], [hx + 11, hy - 8], [hx, hy - 15, hx - 12, hy - 8]], K, true, 1.4); break;
    }
    if (t.phones) { c.beginPath(); c.arc(hx - 1, hy - 1, 16, Math.PI * 1.02, Math.PI * 1.9); c.lineWidth = 3; c.strokeStyle = K; c.stroke(); oval(hx - 7, hy + 2, 4, 5.4, K, 0, 1.5); }
    if (H.alat2) { H.alat(); lengan([sh[0] + 1, sh[1] + 2], H.depan, lenganW); }
    else if (t.prop === 'painting' && !a) { H.alat(); lengan([sh[0] - 3, sh[1] + 2], H.depan, lenganW); }
    else { H.alat(); lengan([sh[0] + 1, sh[1] + 2], H.depan || ayun, lenganW); }
  }

  /* ---------- panggung hero: orang berjalan di atas huruf dan di lantai ---------- */
  function Panggung(host, canvas, getPijakan, opt) {
    const ctx = canvas.getContext('2d'); let w, h, dpr, S, P = [], orangs = [], mouse = [-999, -999], jalan = true, last = 0, time = 0, vis = true, held = null;
    const tahan = matchMedia('(prefers-reduced-motion:reduce)').matches;
    function ukur() {
      const r = host.getBoundingClientRect(); w = r.width; h = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr; canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      S = opt.skala(w); P = getPijakan();
      const jml = opt.jumlah(w);
      while (orangs.length < jml) { const i = orangs.length; orangs.push({ t: TOKOH[i % TOKOH.length], seed: i + 1, dir: i % 2 ? 1 : -1, phase: rnd(0, 6), mode: 'walk', sisa: rnd(2, 6), v: rnd(26, 44), blink: 0, x: 0, y: 0, pl: 0 }); }
      orangs.length = jml;
      orangs.forEach((o, i) => { const fx = w * (.05 + .9 * ((i * .618 + .08) % 1)); o.pl = i % 5 === 0 || i % 5 === 3 ? P.length - 1 : pijakDi(fx, 0); const q = P[o.pl]; o.x = Math.max(q.a + lebar(), Math.min(q.b - lebar(), fx)); o.y = q.y; if (o.mode !== 'walk') { o.mode = 'walk'; o.act = null; o.sisa = 3; } });
      if (!jalan || tahan) gambar();
    }
    const lebar = () => 9 * S;
    function pijakDi(x, y) { let best = P.length - 1; P.forEach((q, i) => { if (x >= q.a && x <= q.b && q.y >= y - 2 && q.y < P[best].y) best = i; }); return best; }
    function lompat(o, ti) { const q = P[ti]; if (!q) return; const tx = Math.max(q.a + lebar(), Math.min(q.b - lebar(), o.x + rnd(-60, 60))); o.mode = 'fly'; o.act = null; o.f = { x0: o.x, y0: o.y, x1: tx, y1: q.y, k: 0, d: .7 + Math.abs(q.y - o.y) / 900, top: Math.min(o.y, q.y) - 46 * S }; o.dir = tx >= o.x ? 1 : -1; o.pl = ti; }
    function langkah(o, dt) {
      o.blink -= dt; if (o.blink < -rnd(2, 5)) o.blink = .13;
      if (o.waveT > 0) o.waveT -= dt;
      if (o.mode === 'held') return;
      if (o.mode === 'fly') { const f = o.f; f.k += dt / f.d; const k = Math.min(1, f.k); o.x = f.x0 + (f.x1 - f.x0) * k; const c1 = 2 * f.top - (f.y0 + f.y1) / 2; o.y = (1 - k) * (1 - k) * f.y0 + 2 * (1 - k) * k * c1 + k * k * f.y1; if (k >= 1) { o.mode = 'idle'; o.sisa = .5; o.sq = .22; } return; }
      if (o.mode === 'drop') { o.vy += 1700 * dt; o.y += o.vy * dt; o.x = Math.max(12, Math.min(w - 12, o.x + (o.vx || 0) * dt)); const i = pijakDi(o.x, o.y - o.vy * dt); if (o.y >= P[i].y) { o.y = P[i].y; o.pl = i; o.mode = 'idle'; o.sisa = .7; o.sq = .3; o.waveT = .9; } return; }
      if (o.sq > 0) o.sq -= dt;
      const q = P[o.pl];
      if (o.act) { o.act.k += dt / 1.9; if (o.act.k >= 1) { o.act = null; o.mode = 'walk'; o.sisa = rnd(3, 7); } return; }
      o.sisa -= dt;
      const dekat = Math.hypot(mouse[0] - o.x, mouse[1] - (o.y - 50 * S)) < 90 * S;
      if (dekat && o.mode === 'walk' && !(o.cd > 0)) { o.mode = 'idle'; o.sisa = 1.6; o.waveT = 1.4; o.dir = mouse[0] > o.x ? 1 : -1; o.cd = 6; }
      if (o.cd > 0) o.cd -= dt;
      if (o.mode === 'idle') { if (o.sisa <= 0) { o.mode = 'walk'; o.sisa = rnd(3, 8); if (Math.random() < .4) o.dir *= -1; } return; }
      o.phase += dt * o.v / 6.2; o.x += o.dir * o.v * S * dt;
      if (o.x < q.a + lebar() || o.x > q.b - lebar()) {
        const kiri = o.x < q.a + lebar(); o.x = kiri ? q.a + lebar() : q.b - lebar();
        const tet = P.findIndex((z, i) => i !== o.pl && i < P.length - 1 && Math.abs(z.y - q.y) < 95 * S && (kiri ? Math.abs(z.b - q.a) : Math.abs(z.a - q.b)) < 70 * S);
        const r = Math.random();
        if (tet >= 0 && r < .55) { const z = P[tet]; o.mode = 'fly'; const tx = kiri ? z.b - lebar() * 1.5 : z.a + lebar() * 1.5; o.f = { x0: o.x, y0: o.y, x1: Math.max(z.a, Math.min(z.b, tx)), y1: z.y, k: 0, d: .55, top: Math.min(o.y, z.y) - 26 * S }; o.pl = tet; }
        else if (o.pl !== P.length - 1 && r < .68) lompat(o, P.length - 1);
        else o.dir *= -1;
      }
      if (o.sisa <= 0) {
        const r = Math.random();
        if (r < .5) { o.act = { k: 0 }; o.mode = 'idle'; }
        else if (r < .72) { o.mode = 'idle'; o.sisa = rnd(1, 2.4); }
        else if (P.length > 1 && r < .9) lompat(o, Math.floor(Math.random() * (P.length - 1)));
        else { o.dir *= -1; o.sisa = rnd(3, 6); }
      }
    }
    function gambar() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const b = Math.floor(time * 7);
      [...orangs].sort((a, b) => (a === held) - (b === held)).forEach(o => {
        ctx.save(); ctx.translate(o.x, o.y); const sq = o.sq > 0 ? Math.sin(o.sq * 11) * .16 : 0; ctx.scale(S * o.dir * (1 + sq), S * (1 - sq)); if (o === held) ctx.rotate(Math.sin(time * 8) * .12);
        const mx = mouse[0] - o.x, my = mouse[1] - (o.y - 86 * S), m = Math.hypot(mx, my) || 1, near = m < 420;
        orang(ctx, o.t, { seed: o.seed, boil: b + o.seed, time, phase: o.phase, mode: o === held ? 'held' : o.mode === 'drop' ? 'fly' : o.mode, act: o.act, wave: o.waveT > 0 && !o.act, blink: o.blink > 0, look: near ? [mx / m * o.dir, my / m] : [0, 0] });
        ctx.restore();
      });
    }
    function loop(ts) { requestAnimationFrame(loop); const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts; if (!vis || tahan || (!jalan && !held)) return; time += dt; orangs.forEach(o => langkah(o, dt)); gambar(); }
    const pos = e => { const r = host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const kena = p => orangs.slice().reverse().find(o => Math.abs(p[0] - o.x) < 20 * S && p[1] < o.y + 6 && p[1] > o.y - 112 * S);
    let awal = null;
    host.addEventListener('pointermove', e => { mouse = pos(e); if (held) { held.vx = (mouse[0] - held.x) * 12; held.x = mouse[0]; held.y = mouse[1] + 60 * S; } else host.style.cursor = kena(mouse) ? 'grab' : ''; });
    host.addEventListener('pointerleave', () => { if (!held) mouse = [-999, -999]; });
    host.addEventListener('pointerdown', e => { if (e.target.closest('a,button') || !jalan || tahan) return; const p = pos(e), o = kena(p); if (!o) return; e.preventDefault(); awal = [p[0], p[1], performance.now()]; held = o; o.act = null; o.mode = 'held'; host.style.cursor = 'grabbing'; try { host.setPointerCapture(e.pointerId); } catch (_) {} });
    const lepas = () => { if (!held) return; const o = held; held = null; host.style.cursor = ''; const diam = awal && Math.hypot(mouse[0] - awal[0], mouse[1] - awal[1]) < 8 && performance.now() - awal[2] < 350; o.vy = 0; o.vx = Math.max(-420, Math.min(420, o.vx || 0)); if (diam) { o.y = P[o.pl] ? P[o.pl].y : o.y; o.mode = 'idle'; o.act = { k: 0 }; o.sq = .22; } else o.mode = 'drop'; };
    host.addEventListener('pointerup', lepas); host.addEventListener('pointercancel', lepas);
    host.addEventListener('touchstart', e => { const t = e.touches[0]; if (jalan && !e.target.closest('a,button') && kena(pos(t))) e.preventDefault(); }, { passive: false });
    new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(host);
    new ResizeObserver(() => ukur()).observe(host);
    ukur(); requestAnimationFrame(loop);
    return { ukur, set jalan(v) { jalan = v; }, get orang() { return orangs; }, tahan };
  }

  /* ---------- satu tokoh berdiri (kartu tim) ---------- */
  function Potret(canvas, id, skala) {
    const t = TOKOH.find(z => z.id === id), ctx = canvas.getContext('2d'); let act = null, vis = false, time = rnd(0, 9), last = 0, bl = 1, look = [0, 0], wv = 0;
    const tahan = matchMedia('(prefers-reduced-motion:reduce)').matches;
    function gambar() {
      const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); if (!r.width) return;
      if (canvas.width !== Math.round(r.width * d) || canvas.height !== Math.round(r.height * d)) { canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d); }
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, r.width, r.height); const s = r.height / 142 * (skala || 1);
      ctx.translate(r.width / 2 - 8 * s, r.height - 8); ctx.scale(s, s);
      orang(ctx, t, { seed: TOKOH.indexOf(t) + 1, boil: Math.floor(time * 6), time, phase: 0, mode: 'idle', act, wave: wv > 0 && !act, blink: bl > 0, look });
    }
    function loop(ts) { requestAnimationFrame(loop); const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts; if (!vis || tahan || Potret.jeda) return; time += dt; bl -= dt; wv -= dt; if (bl < -3.5) bl = .13; if (act) { act.k += dt / 1.9; if (act.k >= 1) act = null; } gambar(); }
    new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) gambar(); }).observe(canvas);
    requestAnimationFrame(loop); requestAnimationFrame(gambar);
    return { aksi() { if (!act) act = { k: 0 }; }, sapa() { wv = 1.2; }, lihat(x, y) { look = [x, y]; }, gambar };
  }
  window.Crew = { Panggung, Potret, TOKOH };
})();
