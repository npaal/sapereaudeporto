{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], el = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; };
  const tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const kode = ['id', 'en', 'ms']; let L = 0, jalan = !tenang; const ulang = [];
  const T = k => TEKS[k][L];
  const foto = v => v.startsWith('/') ? v : `assets/img/p-${v}.webp`;
  try { const s = kode.indexOf(localStorage.getItem('sa-bahasa')); if (s >= 0) L = s; } catch (_) {}

  /* ---------- isi dari config ---------- */
  const galeri = $('#galeri');
  SA.karya.forEach((k, i) => {
    const b = el('button'), m = el('img'), s = el('span'); b.type = 'button'; b.dataset.t = k.type; b.style.setProperty('--r', (i % 2 ? 3 : -3) + 'deg');
    m.src = foto(k.img); m.width = k.w; m.height = k.h; m.loading = 'lazy'; b.append(m, s); if (k.type === 'video') { const p = el('i'); p.setAttribute('aria-hidden', 'true'); b.append(p); }
    b.onclick = () => buka(i); galeri.append(b); ulang.push(() => { s.textContent = k.t[L]; m.alt = k.t[L]; });
  });
  const muncul = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ada'); muncul.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  [...galeri.children].forEach(b => muncul.observe(b));
  let saring = '';
  $$('.saring button').forEach(b => b.onclick = () => { saring = b.dataset.f; $$('.saring button').forEach(x => x.setAttribute('aria-pressed', x === b)); [...galeri.children].forEach(g => { g.hidden = saring && g.dataset.t !== saring; g.classList.remove('ada'); requestAnimationFrame(() => { muncul.unobserve(g); muncul.observe(g); }); }); });

  /* tampilan besar */
  const D = $('#besar'); let kini = 0, daftar = [];
  function isi() { const k = SA.karya[daftar[kini]]; $('#bi').src = foto(k.img); $('#bi').width = k.w; $('#bi').height = k.h; $('#bi').alt = k.t[L]; $('#bj').textContent = k.t[L]; $('#bt').textContent = T({ foto: 'f1', video: 'f2', desain: 'f3' }[k.type]); $('#bl').hidden = !k.link; $('#bl').href = k.link || '#'; }
  function buka(i) { daftar = SA.karya.map((k, n) => n).filter(n => !saring || SA.karya[n].type === saring); kini = daftar.indexOf(i); isi(); D.showModal(); }
  const geser = d => { kini = (kini + d + daftar.length) % daftar.length; isi(); };
  $('#bp').onclick = () => geser(-1); $('#bn').onclick = () => geser(1); $('#bx').onclick = () => D.close(); D.onclick = e => { if (e.target === D) D.close(); };
  D.onkeydown = e => { if (e.key === 'ArrowLeft') geser(-1); if (e.key === 'ArrowRight') geser(1); };

  /* klien */
  SA.klien.filter(k => k.tampil).forEach((k, i) => {
    const li = el('li'), b = el('button'), n = el('b'), w = el('div', 'ket'), d = el('div'), p = el('p'), m = el('img'); b.type = 'button'; n.textContent = k.nama; m.src = k.img ? foto(k.img) : ''; m.hidden = !k.img; m.loading = 'lazy'; m.width = 600; m.height = 270; m.alt = ''; w.id = 'kl' + i; b.setAttribute('aria-controls', w.id);
    const set = on => { b.setAttribute('aria-expanded', on); w.classList.toggle('buka', on); }; set(i === 0);
    b.onclick = () => { const on = b.getAttribute('aria-expanded') !== 'true'; $$('#daftar button').forEach(x => x.tutup(false)); set(on); }; b.tutup = set;
    b.append(n); d.append(p, m); w.append(d); li.append(b, w); $('#daftar').append(li); ulang.push(() => { p.textContent = k.ket[L]; });
  });

  /* layanan dan pilihan pesanan */
  const pilih = [];
  [1, 2, 3, 4, 5].forEach(n => {
    const li = el('li'), h = el('h3'), p = el('p'), b = el('button'); b.type = 'button'; li.append(h, p, b); $('#layanan').append(li);
    const l = el('label'), i = el('input'), s = el('span'); i.type = 'checkbox'; i.id = 'pl' + n; l.append(i, s); $('#pilih').append(l); pilih.push([i, 's' + n]); i.onchange = pesan;
    b.onclick = () => { pilih.forEach(q => q[0].checked = q[0] === i); pesan(); $('#pesan').scrollIntoView(); $('#nama').focus({ preventScroll: true }); };
    ulang.push(() => { h.textContent = s.textContent = T('s' + n); p.textContent = T('d' + n); b.textContent = T('s_btn'); b.setAttribute('aria-label', T('s_btn') + ': ' + T('s' + n)); });
  });

  /* tim */
  SA.tim.filter(o => o.tampil !== false).forEach(o => {
    const b = el('button'), c = el('canvas'), h = el('h3'), r = el('p', 'peran'), s = el('p'); b.type = 'button'; c.setAttribute('aria-hidden', 'true'); b.append(c, h, r, s); $('#orang').append(b);
    const p = Crew.Potret(c, o.tokoh, 1.1); b.onclick = () => p.aksi(); b.onpointerenter = () => p.sapa(); b.onpointermove = e => { const q = c.getBoundingClientRect(); p.lihat((e.clientX - q.left) / q.width * 2 - 1, (e.clientY - q.top) / q.height * 2 - .7); };
    ulang.push(() => { h.textContent = o.nama || T('t_kosong'); h.classList.toggle('kosong', !o.nama); r.textContent = o.peran[L]; s.textContent = o.bisa[L]; });
  });
  SA.sosial.forEach(s => { const li = el('li'), a = el('a'), b = el('b'); a.href = s.url; a.target = '_blank'; a.rel = 'noopener'; b.textContent = s.nama; a.append(b, ' ' + s.teks); li.append(a); $('#sosial').append(li); });

  $('#email').textContent = SA.email; $('#email').href = 'mailto:' + SA.email;

  /* pesan WhatsApp */
  function pesan() {
    const mau = pilih.filter(q => q[0].checked).map(q => T(q[1]).toLowerCase()).join(', '), v = i => $(i).value.trim();
    const t = T('m_buka') + (mau ? ' ' + mau : '') + '.' + (v('#nama') ? `\n${T('o_n')}: ${v('#nama')}` : '') + (v('#brand') ? `\n${T('o_b')}: ${v('#brand')}` : '') + (v('#cerita') ? `\n${v('#cerita')}` : '');
    if (SA.whatsapp) $$('[data-wa]').forEach(a => { a.href = `https://wa.me/${SA.whatsapp}?text=${encodeURIComponent(T('m_buka') + ' ')}`; a.target = '_blank'; a.rel = 'noopener'; }); $('#gelembung').textContent = t; $('#kirim').href = `https://wa.me/${SA.whatsapp}?text=${encodeURIComponent(t)}`; return t;
  }
  $('#form').oninput = () => { if ($('#nama').value.trim()) { $('#nama').removeAttribute('aria-invalid'); $('#err').textContent = ''; } pesan(); }; $('#form').onsubmit = e => { e.preventDefault(); $('#kirim').click(); };
  $('#kirim').onclick = e => { if (!$('#nama').value.trim()) { e.preventDefault(); $('#nama').setAttribute('aria-invalid', 'true'); $('#err').textContent = T('o_err'); $('#nama').focus(); return; } $('#err').textContent = T('o_ok'); };
  $('#salin').onclick = async () => { try { await navigator.clipboard.writeText(pesan()); $('#salin').textContent = T('o_tersalin'); setTimeout(() => $('#salin').textContent = T('o_salin'), 1600); } catch (_) { getSelection().selectAllChildren($('#gelembung')); } };

  /* ---------- panggung home ---------- */
  function pijakan() {
    const H = $('#home').getBoundingClientRect(), out = [], cv = document.createElement('canvas').getContext('2d');
    $$('.kata').forEach(k => {
      const cs = getComputedStyle(k), fs = parseFloat(cs.fontSize), ls = parseFloat(cs.letterSpacing) || 0, r = k.getBoundingClientRect(); cv.font = `800 ${fs}px Utama`;
      const m = cv.measureText('x'), asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent, base = r.top - H.top + r.height / 2 + (asc - desc) / 2; let x = r.left - H.left;
      [...k.textContent].forEach(ch => { const q = cv.measureText(ch), w = q.width + ls, y = base - (ch === 'd' ? q.actualBoundingBoxAscent : cv.measureText('x').actualBoundingBoxAscent * 1.015); const a = x + (ch === 'd' ? w * .56 : 0); if (ch === 'd') { tambah(x, x + w * .6, base - m.actualBoundingBoxAscent * 1.015); out.push({ a: a, b: x + w, y, kecil: 1 }); } else tambah(x, x + w, y); x += w; });
    });
    function tambah(a, b, y) { const z = out[out.length - 1]; if (z && !z.kecil && Math.abs(z.y - y) < 4 && a - z.b < 12) z.b = b; else out.push({ a, b, y }); }
    const ok = out.filter(q => q.b - q.a > 22).map(q => ({ a: q.a + 2, b: q.b - 2, y: q.y }));
    ok.push({ a: 0, b: H.width, y: H.height - 48 }); return ok;
  }
  let P;
  const mulai = () => { P = Crew.Panggung($('#home'), $('#panggung'), pijakan, { skala: w => w < 760 || innerHeight < 520 ? .6 : Math.min(1.02, .62 + w / 4600), jumlah: w => w < 500 ? 6 : w < 1000 ? 8 : 10 }); window.__P = P; P.jalan = jalan; };
  (document.fonts ? document.fonts.load('800 100px Utama').then(mulai, mulai) : mulai());

  /* ---------- kepala kamera: tiap tangan bergerak sendiri ---------- */
  const A = {a: {x: 37, y: 94, w: 204, h: 426, cx: 145, cy: 490}, b: {x: 201, y: 142, w: 185, h: 313, cx: 275, cy: 425}, c: {x: 406, y: 128, w: 86, h: 347, cx: 470, cy: 450}, d: {x: 472, y: 33, w: 204, h: 427, cx: 540, cy: 440}, e: {x: 550, y: 213, w: 274, h: 835, cx: 572, cy: 488}, f: {x: 14, y: 646, w: 217, h: 391, cx: 195, cy: 668}}, tubuh = $('.tubuh'), tangan = Object.keys(A).map((k, i) => { const a = A[k], m = el('img', 'arm'); m.src = `assets/img/arm-${k}.webp`; m.alt = ''; m.width = a.w; m.height = a.h; m.loading = 'lazy'; m.style.cssText = `left:${a.x / 8.6}%;top:${a.y / 12.4}%;width:${a.w / 8.6}%;transform-origin:${(a.cx - a.x) / a.w * 100}% ${(a.cy - a.y) / a.h * 100}%`; tubuh.append(m); return { m, amp: k === 'e' ? 1.3 : k === 'f' ? 3.4 : 3, f: 1.1 + i * .23, p: i * 1.7 }; });
  let dorong = 0; $('#kepala').onclick = () => { const k = $('.kilat'); k.classList.remove('on'); void k.offsetWidth; k.classList.add('on'); dorong = 1; };

  /* ---------- gerak saat digulir ---------- */
  const klien = $('#klien'), tentang = $('#tentang'), patung = $('.patung'), cat = $('.cat'); let mx = 0;
  addEventListener('pointermove', e => mx = e.clientX / innerWidth - .5, { passive: true });
  const maju = (r, a, b) => Math.max(0, Math.min(1, (innerHeight * a - r.top) / (innerHeight * (a - b) || 1)));
  function taruhCat() { const hp = innerWidth <= 760, s = tentang.getBoundingClientRect(), r = patung.getBoundingClientRect(); cat.style.top = r.top - s.top + r.height * (hp ? .515 : .49) - cat.offsetHeight / 2 + 'px'; cat.style.left = r.left - s.left + r.width * (hp ? .06 : .955) + 'px'; const pad = parseFloat(getComputedStyle(tentang).paddingTop); tentang.style.setProperty('--a', hp ? 'auto' : cat.offsetTop - pad - 26 + 'px'); tentang.style.setProperty('--b', hp ? '0' : cat.offsetHeight + 34 + 'px'); }
  function bingkai(ts) {
    requestAnimationFrame(bingkai);
    const kr = klien.getBoundingClientRect(), tr = tentang.getBoundingClientRect(); $('#kop').classList.toggle('atas', scrollY < $('#home').offsetHeight - 70 && !$('#nav').classList.contains('on'));
    if (kr.top < innerHeight && kr.bottom > 0) klien.style.setProperty('--p', tenang ? 0 : 1 - maju(kr, .85, -.15));
    if (tr.top < innerHeight && tr.bottom > 0) { cat.style.setProperty('--p', tenang ? 1 : maju(tr, .7, .12)); if (jalan) patung.style.transform = `rotate(${(mx * 3).toFixed(2)}deg)`; }
    if (jalan) { const t = ts / 1000, k = tubuh.getBoundingClientRect(); dorong *= .95; if (k.top < innerHeight && k.bottom > 0) tangan.forEach(h => h.m.style.transform = `rotate(${(Math.sin(t * h.f + h.p) * h.amp + Math.sin(t * 22 + h.p) * dorong * h.amp * 1.4).toFixed(2)}deg)`); }
  }
  requestAnimationFrame(bingkai); new ResizeObserver(taruhCat).observe(tentang); $('.patung img').addEventListener('load', taruhCat);

  /* jeda semua gerak */
  function setJalan(v) { jalan = v; document.body.classList.toggle('jalan', v); Crew.Potret.jeda = !v; if (P) P.jalan = v; $('#jeda').setAttribute('aria-pressed', !v); $('#jeda').textContent = T(v ? 'jeda' : 'main'); }
  $('#jeda').onclick = () => setJalan(!jalan); if (tenang) $('#jeda').hidden = true;

  /* tombol WhatsApp melayang: muncul setelah home, sembunyi di form dan kaki */
  const wa = $('#wa'), tutupi = new Set(); const jaga = new IntersectionObserver(es => { es.forEach(e => tutupi[e.isIntersecting ? 'add' : 'delete'](e.target)); wa.classList.toggle('on', !tutupi.size); }, { threshold: .02 }); ['#home', '#pesan', 'footer'].forEach(s => jaga.observe($(s)));

  /* menu HP */
  const nav = $('#nav'), bk = $('#buka'); const menu = v => { nav.classList.toggle('on', v); bk.setAttribute('aria-expanded', v); bk.textContent = T(v ? 'tutup' : 'menu'); document.body.style.overflow = v ? 'hidden' : ''; };
  bk.onclick = () => menu(!nav.classList.contains('on')); nav.onclick = e => { if (e.target.closest('a')) menu(false); }; addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('on')) { menu(false); bk.focus(); } }); addEventListener('resize', () => { if (innerWidth > 1000 && nav.classList.contains('on')) menu(false); });

  /* bahasa */
  function bahasa(i) { L = i; document.documentElement.lang = kode[i]; document.title = T('title'); $$('[data-k]').forEach(n => n.textContent = T(n.dataset.k)); ulang.forEach(f => f()); $$('.bahasa button').forEach((b, n) => b.setAttribute('aria-pressed', n === i)); pesan(); setJalan(jalan); $('#err').textContent = ''; if (D.open) isi(); requestAnimationFrame(taruhCat); }
  $$('.bahasa button').forEach((b, i) => b.onclick = () => { bahasa(i); try { localStorage.setItem('sa-bahasa', kode[i]); } catch (_) {} }); bahasa(L);

  /* simpan isian saat halaman diperbarui */
  const I = ['nama', 'brand', 'cerita', 'pl1', 'pl2', 'pl3', 'pl4', 'pl5'], h = window.claude && window.claude.hot;
  if (h && h.snapshot) { h.snapshot(() => ({ f: I.map(i => { const e = document.getElementById(i); return e.type === 'checkbox' ? e.checked : e.value; }) })); h.ready && h.ready(d => { if (d && d.f) { d.f.forEach((v, j) => { const e = document.getElementById(I[j]); if (e.type === 'checkbox') e.checked = v; else e.value = v; }); pesan(); } }); }
}
