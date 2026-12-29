/* Penyimpanan. Di Vercel memakai Blob privat; saat uji lokal memakai folder .lokal */
const fs = require('fs'), path = require('path');
const lokal = process.env.UJI_LOKAL === '1' ? path.join(process.cwd(), '.lokal') : null;
const aman = p => { if (!/^[a-z0-9][a-z0-9/._-]{0,150}$/i.test(p) || p.includes('..')) throw new Error('nama file salah'); return p; };

async function tulis(p, isi, tipe) {
  aman(p);
  if (lokal) { const f = path.join(lokal, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, isi); return; }
  const { put } = require('@vercel/blob');
  await put(p, isi, { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: tipe, cacheControlMaxAge: 60 });
}
async function baca(p, segar = true) {
  aman(p);
  if (lokal) { try { return fs.readFileSync(path.join(lokal, p)); } catch { return null; } }
  const { get } = require('@vercel/blob');
  const r = await get(p, segar ? { access: 'private', useCache: false } : { access: 'private' });
  if (!r || r.statusCode !== 200) return null;
  return Buffer.from(await new Response(r.stream).arrayBuffer());
}
async function hapus(p) {
  aman(p);
  if (lokal) { try { fs.unlinkSync(path.join(lokal, p)); } catch {} return; }
  await require('@vercel/blob').del(p);
}
async function daftar(prefix) {
  if (lokal) { try { return fs.readdirSync(path.join(lokal, prefix)).map(n => prefix + n).sort(); } catch { return []; } }
  const out = []; let cursor;
  do { const r = await require('@vercel/blob').list({ prefix, cursor }); out.push(...r.blobs.map(b => b.pathname)); cursor = r.hasMore ? r.cursor : null; } while (cursor);
  return out.sort();
}
const json = async p => { const b = await baca(p); return b ? JSON.parse(b.toString('utf8')) : null; };
module.exports = { tulis, baca, hapus, daftar, json };
