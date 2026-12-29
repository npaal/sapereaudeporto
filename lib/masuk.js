/* Login admin: kata sandi di-hash scrypt, sesi berupa cookie bertanda tangan. */
const c = require('crypto'), S = require('./simpan');
const HARI = 86400e3, NAMA = 'sa_admin';
const hash = (s, g) => new Promise((ok, no) => c.scrypt(s, g, 64, { N: 32768, maxmem: 96 * 1024 * 1024 }, (e, k) => e ? no(e) : ok(k)));
const sama = (a, b) => a.length === b.length && c.timingSafeEqual(a, b);
const tanda = (k, isi) => c.createHmac('sha256', k).update(isi).digest('base64url');
const kunci = () => S.json('sistem/masuk.json');

function kue(req) { const m = (req.headers.cookie || '').match(new RegExp('(?:^|; )' + NAMA + '=([^;]+)')); return m ? m[1] : ''; }
async function sah(req) {
  const [exp, t] = kue(req).split('.'); if (!exp || !t || !(+exp > Date.now())) return false;
  const k = await kunci(); if (!k) return false;
  return sama(Buffer.from(t), Buffer.from(tanda(k.rahasia, exp)));
}
function pasang(res, k) { const exp = String(Date.now() + 7 * HARI); res.setHeader('Set-Cookie', `${NAMA}=${exp}.${tanda(k.rahasia, exp)}; Path=/; Max-Age=${7 * 86400}; HttpOnly; SameSite=Strict${process.env.UJI_LOKAL ? '' : '; Secure'}`); }
const lepas = res => res.setHeader('Set-Cookie', `${NAMA}=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict`);

/* Sandi pertama hanya bisa dibuat dengan kode sekali pakai (SETUP_HASH = sha256 kodenya). */
const HASH = () => process.env.SETUP_HASH || '';
const perluSandi = k => !k || (HASH() && k.dari !== HASH());
async function buatSandi(sandi, dari) {
  if (typeof sandi !== 'string' || sandi.length < 10 || sandi.length > 200) throw Object.assign(new Error('Kata sandi minimal 10 karakter.'), { kode: 400 });
  const g = c.randomBytes(16).toString('hex'), k = { garam: g, hash: (await hash(sandi, g)).toString('hex'), rahasia: c.randomBytes(32).toString('base64url'), dari };
  await S.tulis('sistem/masuk.json', JSON.stringify(k), 'application/json'); return k;
}
function kodeBenar(kode) { const h = HASH(); if (!h || typeof kode !== 'string') return false; return sama(Buffer.from(c.createHash('sha256').update(kode).digest('hex')), Buffer.from(h)); }
async function cocok(sandi, k) { return typeof sandi === 'string' && sandi.length <= 200 && sama(await hash(sandi, k.garam), Buffer.from(k.hash, 'hex')); }

/* Rem percobaan: 6 kali salah per alamat dalam 10 menit (per server). */
const salah = new Map();
const ip = r => (process.env.UJI_LOKAL ? 'lokal' : String(r.headers['x-real-ip'] || r.headers['x-forwarded-for'] || '').split(',')[0]);
const boleh = r => { const s = salah.get(ip(r)); return !s || s.n < 6 || Date.now() - s.t > 600e3; };
const catat = r => { const k = ip(r), s = salah.get(k); if (salah.size > 5000) salah.clear(); salah.set(k, s && Date.now() - s.t < 600e3 ? { n: s.n + 1, t: s.t } : { n: 1, t: Date.now() }); };
module.exports = { sah, pasang, lepas, kunci, buatSandi, kodeBenar, cocok, perluSandi, boleh, catat, HASH };
