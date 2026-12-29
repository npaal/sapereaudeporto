/* porto.sapereaudecorp.com
   1. Kalau ada HTML yang diunggah lewat admin, itu yang tampil.
   2. Kalau tidak, mengikuti sapereaudeporto.vercel.app (GitHub: npaal/sapereaudeporto). */
const S = require('../lib/simpan'), ASAL = 'https://sapereaudeporto.vercel.app/';
/* Tombol kembali ke web utama. Disisipkan di sini supaya tetap ada walau isi porto diganti. */
const BILAH = '<style>body{padding-top:52px!important}#sa-kembali{position:fixed;top:0;left:0;right:0;z-index:90;height:52px;display:flex;align-items:center;padding:0 20px;background:#1167c8;color:#fff;font:700 16px Inter,Arial,sans-serif;text-decoration:none}#sa-kembali:hover{background:#0b1117}#sa-kembali:focus-visible{outline:3px solid #fff;outline-offset:-6px}.slots-banner{top:52px!important}</style><a id="sa-kembali" href="https://sapereaudecorp.com">Kembali ke web utama</a>';
const BATAS = 200000;
/* Mengembalikan potongan dengan tombol terpasang, atau null kalau tag body belum terbaca. */
function sisip(b) {
  const m = /<body(?:\s[^>]*)?>/i.exec(b.toString('latin1', 0, BATAS)); if (!m) return null;
  const i = m.index + m[0].length; return Buffer.concat([b.subarray(0, i), Buffer.from(BILAH), b.subarray(i)]);
}
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!/^porto[.-]/.test(String(req.headers.host || ''))) { res.setHeader('Content-Security-Policy', 'sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms'); res.setHeader('X-Robots-Tag', 'noindex'); }
  try {
    const b = await S.baca('porto/index.html');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=10, stale-while-revalidate=60');
    if (b) { res.setHeader('X-Porto', 'admin'); return res.end(sisip(b) || b); }
  } catch (e) { console.error('porto', e.message); }
  try {
    const r = await fetch(ASAL); if (!r.ok) throw new Error('asal ' + r.status);
    res.setHeader('X-Porto', 'github'); res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=600');
    let awal = Buffer.alloc(0), siap = false;
    for await (const x of r.body) {
      if (siap) { res.write(x); continue; }
      awal = Buffer.concat([awal, x]); const p = sisip(awal);
      if (p || awal.length > BATAS) { res.write(p || awal); siap = true; }
    }
    if (!siap) res.write(awal); res.end();
  } catch (e) { console.error('porto asal', e.message); if (!res.headersSent) { res.statusCode = 502; res.setHeader('Cache-Control', 'no-store'); } res.end('Portofolio sedang tidak bisa dimuat. Coba lagi sebentar.'); }
};
