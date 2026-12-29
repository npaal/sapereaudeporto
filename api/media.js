const S = require('../lib/simpan');
const T = { webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', gif: 'image/gif', svg: 'image/svg+xml', mp4: 'video/mp4' };
module.exports = async (req, res) => {
  const p = String((req.query || {}).p || ''), m = p.match(/^media\/[a-z0-9-]+\.([a-z0-9]+)$/);
  res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; sandbox");
  try {
    const b = m && T[m[1]] ? await S.baca(p, false) : null;
    if (!b) { res.statusCode = 404; res.setHeader('Cache-Control', 'no-store'); return res.end('Tidak ada'); }
    res.setHeader('Content-Type', T[m[1]]); res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable'); res.end(b);
  } catch (e) { console.error('media', e.message); res.statusCode = 500; res.end('Gagal'); }
};
