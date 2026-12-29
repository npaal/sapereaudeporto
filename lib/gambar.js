/* Gambar porto yang tertanam di HTML (data:image) dipisah jadi berkas sendiri, dikecilkan, dan disimpan lama di CDN.
   Isi web portofolionya sendiri tidak diubah. */
const crypto = require('crypto'), ASAL = 'https://sapereaudeporto.vercel.app/';
const POLA = /data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)/g, MIN = 8000;
const cap = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 24);
async function ambil() { const r = await fetch(ASAL); if (!r.ok) throw new Error('asal ' + r.status); return r.text(); }
/* Banner teratas dimuat paling dulu, tidak ditunda. */
const dulukan = html => html.replace(/<img\b[^>]*>/i, t => t.replace(/\sloading="lazy"/i, '').replace(/^<img/i, '<img fetchpriority="high"'));
const pisah = html => dulukan(html.replace(POLA, (semua, t, d) => d.length < MIN ? semua : `/api/gambar?h=${cap(d)}`));
function cari(html, h) { for (const m of html.matchAll(POLA)) if (m[2].length >= MIN && cap(m[2]) === h) return { tipe: 'image/' + m[1], isi: Buffer.from(m[2], 'base64') }; return null; }
module.exports = { ambil, pisah, cari };
