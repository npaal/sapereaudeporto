const c = require('crypto'), S = require('../lib/simpan'), M = require('../lib/masuk'), periksa = require('../lib/periksa');
const J = (res, k, o) => { res.statusCode = k; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(o)); };
const salah = (k, p) => Object.assign(new Error(p), { kode: k });
async function badan(req, maks) {
  if (Buffer.isBuffer(req.body)) return req.body; if (typeof req.body === 'string') return Buffer.from(req.body); if (req.body && typeof req.body === 'object') return Buffer.from(JSON.stringify(req.body));
  const a = []; let n = 0; for await (const x of req) { n += x.length; if (n > maks) throw salah(413, 'File terlalu besar.'); a.push(x); } return Buffer.concat(a);
}
/* jenis file dibaca dari isinya, bukan dari namanya */
function jenis(b) {
  if (b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP') return 'webp';
  if (b[0] === 0xff && b[1] === 0xd8) return 'jpg'; if (b.slice(1, 4).toString() === 'PNG') return 'png'; if (b.slice(0, 3).toString() === 'GIF') return 'gif';
  if (b.slice(4, 8).toString() === 'ftyp') return 'mp4'; if (/^\s*(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*<svg[\s>]/i.test(b.slice(0, 600).toString())) return 'svg'; return null;
}
module.exports = async (req, res) => {
  const a = String((req.query || {}).a || 'status');
  try {
    if (req.method === 'GET') {
      if (a !== 'status') throw salah(405, 'Tidak dikenal.');
      const masuk = await M.sah(req), k = await M.kunci();
      if (!masuk) {
        const baru = M.perluSandi(k), o = { masuk: false, baru };
        if (baru) { if (!await S.baca('sistem/uji.txt')) await S.tulis('sistem/uji.txt', 'ok', 'text/plain'); o.simpanan = String(await S.baca('sistem/uji.txt')) === 'ok'; }
        return J(res, 200, o);
      }
      const riwayat = (await S.daftar('isi/riwayat/')).reverse().map(p => p.match(/(\d+)\.json$/)).filter(Boolean).map(m => +m[1]);
      return J(res, 200, { masuk: true, isi: await S.json('isi/kini.json'), riwayat, porto: await S.json('porto/info.json') });
    }
    if (req.method !== 'POST') throw salah(405, 'Tidak dikenal.');
    const asal = req.headers.origin; let h; try { h = new URL(asal).host; } catch {} if (h !== req.headers.host) throw salah(403, 'Permintaan ditolak.');
    if (a === 'masuk' || a === 'mulai') {
      if (!M.boleh(req)) throw salah(429, 'Terlalu banyak percobaan. Tunggu 10 menit.');
      const d = JSON.parse(await badan(req, 5000)), k = await M.kunci();
      if (a === 'mulai') { if (!M.perluSandi(k)) throw salah(409, 'Kata sandi sudah pernah dibuat. Silakan masuk.'); if (!M.kodeBenar(d.kode)) { M.catat(req); throw salah(403, 'Tautan pembuatan sandi tidak berlaku.'); } M.pasang(res, await M.buatSandi(d.sandi, M.HASH())); return J(res, 200, { ok: true }); }
      if (!k || M.perluSandi(k) || !await M.cocok(d.sandi, k)) { M.catat(req); throw salah(401, 'Kata sandi salah.'); }
      M.pasang(res, k); return J(res, 200, { ok: true });
    }
    if (!await M.sah(req)) throw salah(401, 'Sesi habis. Silakan masuk lagi.');
    if (a === 'keluar') { M.lepas(res); return J(res, 200, { ok: true }); }
    if (a === 'gambar') {
      const b = await badan(req, 4.2e6), t = jenis(b); if (!t) throw salah(415, 'Jenis file tidak didukung. Pakai JPG, PNG, WebP, atau GIF.');
      const p = `media/${c.createHash('sha256').update(b).digest('hex').slice(0, 32)}.${t}`;
      await S.tulis(p, b, 'application/octet-stream'); return J(res, 200, { url: '/api/media?p=' + p });
    }
    const d = JSON.parse(await badan(req, 4e6));
    if (a === 'simpan') { const isi = periksa(d.isi || {}), lama = await S.baca('isi/kini.json'); if (lama) await S.tulis(`isi/riwayat/${Date.now()}.json`, lama, 'application/json'); await S.tulis('isi/kini.json', JSON.stringify(isi), 'application/json'); const r = await S.daftar('isi/riwayat/'); for (const x of r.slice(0, -15)) await S.hapus(x); return J(res, 200, { ok: true, isi }); }
    if (a === 'versi') { const v = String(d.t); if (!/^\d{10,16}$/.test(v)) throw salah(400, 'Versi salah.'); const isi = await S.json(`isi/riwayat/${v}.json`); if (!isi) throw salah(404, 'Versi tidak ditemukan.'); return J(res, 200, { isi }); }
    if (a === 'porto') { const html = String(d.html || ''); if (!/<html[\s>]/i.test(html) || !/<\/html>/i.test(html)) throw salah(400, 'Ini bukan file HTML lengkap.'); const info = { nama: String(d.nama || 'index.html').slice(0, 120), kapan: Date.now(), ukuran: Buffer.byteLength(html) }; await S.tulis('porto/index.html', html, 'text/html'); await S.tulis('porto/info.json', JSON.stringify(info), 'application/json'); return J(res, 200, { ok: true, porto: info }); }
    if (a === 'porto-github') { await S.hapus('porto/index.html'); await S.hapus('porto/info.json'); return J(res, 200, { ok: true }); }
    if (a === 'sandi') { const k = await M.kunci(); if (!await M.cocok(d.lama, k)) throw salah(403, 'Kata sandi lama salah.'); M.pasang(res, await M.buatSandi(d.baru, k.dari)); return J(res, 200, { ok: true }); }
    throw salah(404, 'Tidak dikenal.');
  } catch (e) { if (!e.kode) console.error('admin', a, e.message); J(res, e.kode || 500, { salah: e.kode ? e.message : 'Ada gangguan di server. Coba lagi.' }); }
};
