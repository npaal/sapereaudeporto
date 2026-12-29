/* porto.sapereaudecorp.com
   1. Kalau ada HTML yang diunggah lewat admin, itu yang tampil.
   2. Kalau tidak, mengikuti sapereaudeporto.vercel.app (GitHub: npaal/sapereaudeporto). */
const S = require('../lib/simpan'), ASAL = 'https://sapereaudeporto.vercel.app/';
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!String(req.headers.host || '').startsWith('porto.')) { res.setHeader('Content-Security-Policy', 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms'); res.setHeader('X-Robots-Tag', 'noindex'); }
  try {
    const b = await S.baca('porto/index.html');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=10, stale-while-revalidate=60');
    if (b) { res.setHeader('X-Porto', 'admin'); return res.end(b); }
  } catch (e) { console.error('porto', e.message); }
  try {
    const r = await fetch(ASAL); if (!r.ok) throw new Error('asal ' + r.status);
    res.setHeader('X-Porto', 'github'); res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=600');
    for await (const x of r.body) res.write(x); res.end();
  } catch (e) { console.error('porto asal', e.message); if (!res.headersSent) { res.statusCode = 502; res.setHeader('Cache-Control', 'no-store'); } res.end('Portofolio sedang tidak bisa dimuat. Coba lagi sebentar.'); }
};
