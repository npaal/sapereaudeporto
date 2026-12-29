const G = require('../lib/gambar');
module.exports = async (req, res) => {
  const h = String((req.query || {}).h || ''); res.setHeader('X-Content-Type-Options', 'nosniff');
  const gagal = k => { res.statusCode = k; res.setHeader('Cache-Control', 'no-store'); res.end('Tidak ada'); };
  if (!/^[a-f0-9]{24}$/.test(h)) return gagal(404);
  try {
    const g = G.cari(await G.ambil(), h); if (!g) return gagal(404);
    let { tipe, isi } = g;
    try {
      const s = require('sharp')(isi).rotate(), m = await s.metadata(), w = m.width / m.height > 1.5 ? 1600 : 640;
      isi = await s.resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer(); tipe = 'image/webp';
    } catch (e) { console.error('sharp', e.message); }
    res.setHeader('Content-Type', tipe); res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable'); res.end(isi);
  } catch (e) { console.error('gambar', e.message); gagal(502); }
};
