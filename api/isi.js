/* Isi web dari admin, dikirim sebagai skrip kecil yang menimpa bawaan config.js dan text.js */
const S = require('../lib/simpan');
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8'); res.setHeader('X-Content-Type-Options', 'nosniff');
  try {
    const d = await S.json('isi/kini.json');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=5, stale-while-revalidate=30');
    if (!d) return res.end('/* bawaan */');
    const { teks, ...sisa } = d, j = o => JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '');
    res.end(`Object.assign(window.SA,${j(sisa)});Object.assign(window.TEKS,${j(teks || {})});`);
  } catch (e) { console.error('isi', e.message); res.setHeader('Cache-Control', 'no-store'); res.end('/* bawaan */'); }
};
