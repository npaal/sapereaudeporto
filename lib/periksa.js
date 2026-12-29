/* Hanya bentuk data yang dikenal yang boleh tersimpan. */
const s = (v, n = 300) => typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n) : '';
const tiga = (v, n = 300) => [0, 1, 2].map(i => s(Array.isArray(v) ? v[i] : '', n));
const url = v => { v = s(v, 600); try { const u = new URL(v); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : ''; } catch { return ''; } };
const gambar = v => { v = s(v, 200); return /^[a-z0-9-]{1,40}$/.test(v) || /^\/api\/media\?p=media\/[a-z0-9.-]+$/.test(v) ? v : ''; };
const angka = (v, d) => Number.isFinite(+v) && +v > 0 ? Math.min(6000, Math.round(+v)) : d;
const arr = (v, n) => Array.isArray(v) ? v.slice(0, n) : [];
const TOKOH = ['foto', 'desain', 'lukis', 'video', 'suara', 'ilus', 'tulis', 'arah', 'cahaya', 'web'];
module.exports = d => {
  const t = {}; for (const [k, v] of Object.entries(d.teks && typeof d.teks === 'object' ? d.teks : {}).slice(0, 200)) if (/^[a-z0-9_]{1,20}$/.test(k)) t[k] = tiga(v, 900);
  return {
    whatsapp: s(d.whatsapp, 30).replace(/\D/g, '').replace(/^0/, '62'), email: s(d.email, 120),
    karya: arr(d.karya, 200).map(k => ({ img: gambar(k.img), type: ['foto', 'video', 'desain'].includes(k.type) ? k.type : 'desain', w: angka(k.w, 600), h: angka(k.h, 750), link: url(k.link), t: tiga(k.t) })).filter(k => k.img),
    klien: arr(d.klien, 100).map(k => ({ nama: s(k.nama, 100), img: gambar(k.img), ket: tiga(k.ket), tampil: k.tampil !== false })).filter(k => k.nama),
    tim: arr(d.tim, 40).map(k => ({ tokoh: TOKOH.includes(k.tokoh) ? k.tokoh : 'desain', nama: s(k.nama, 100), peran: tiga(k.peran), bisa: tiga(k.bisa), tampil: k.tampil !== false })),
    sosial: arr(d.sosial, 10).map(k => ({ nama: s(k.nama, 40), teks: s(k.teks, 80), url: url(k.url) })).filter(k => k.nama && k.url),
    teks: t
  };
};
