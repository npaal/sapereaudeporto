/* PENGATURAN KLIEN. Ganti di sini saja. */
window.SA = {
  /* Nomor WhatsApp, format internasional tanpa tanda plus. Contoh: '6281234567890'.
     Selama kosong, tombol WhatsApp mengarah ke form pesan. Setelah diisi, tombol langsung membuka chat. */
  whatsapp: '',
  email: 'sapereaude.std@gmail.com',

  /* type: foto | video | desain. link: post aslinya di Instagram. */
  karya: [
    { img: 'buruh', type: 'desain', w: 703, h: 880, link: 'https://www.instagram.com/sapereaude.studio/p/DXx28rmD3F7/', t: ['Hari Buruh, 1 Mei 2026', 'Labour Day, 1 May 2026', 'Hari Pekerja, 1 Mei 2026'] },
    { img: 'simbah', type: 'video', w: 488, h: 868, link: 'https://www.instagram.com/sapereaude.studio/reel/CTwuwFwheKE/', t: ['Di balik layar Dapoer Simbah', 'Behind the scenes, Dapoer Simbah', 'Di sebalik tabir Dapoer Simbah'] },
    { img: 'posters', type: 'desain', w: 1230, h: 880, link: 'https://www.instagram.com/sapereaude.studio/p/C-9Jbq6S1V-/', t: ['Seri kolase untuk dinding', 'A collage series for walls', 'Siri kolaj untuk dinding'] },
    { img: 'jacket', type: 'foto', w: 614, h: 768, link: 'https://www.instagram.com/sapereaude.studio/p/CURDCYyvBYq/', t: ['Jaket sapere aude', 'The sapere aude jacket', 'Jaket sapere aude'] },
    { img: 'tennis', type: 'desain', w: 609, h: 764, link: 'https://www.instagram.com/sapereaude.studio/p/C93lsYuSei1/', t: ['Tennis Katanya', 'Tennis Katanya', 'Tennis Katanya'] },
    { img: 'active', type: 'video', w: 249, h: 442, link: 'https://www.instagram.com/sapereaude.studio/reel/CdZyUMBldPL/', t: ['Activewear muslimah', 'Modest activewear', 'Pakaian sukan muslimah'] },
    { img: 'bust', type: 'desain', w: 614, h: 614, link: 'https://www.instagram.com/sapereaude.studio/p/CeKusiyPAdH/', t: ['Patung bermata biru', 'The blue blindfold', 'Patung berikat mata biru'] },
    { img: 'flame', type: 'foto', w: 1148, h: 1196, link: 'https://www.instagram.com/sapereaude.studio/p/C_Ewqlnyeio/', t: ['Penari dan api', 'Dancer and fire', 'Penari dan api'] },
    { img: 'kartini', type: 'desain', w: 614, h: 768, link: 'https://www.instagram.com/sapereaude.studio/p/DXYGlS4jxGI/', t: ['Hari Kartini', 'Kartini Day', 'Hari Kartini'] },
    { img: 'permata', type: 'video', w: 488, h: 868, link: 'https://www.instagram.com/sapereaude.studio/reel/CTw9_tvBY5V/', t: ['Pemotretan Permata Timur', 'Permata Timur shoot', 'Penggambaran Permata Timur'] },
    { img: 'head', type: 'desain', w: 614, h: 614, link: 'https://www.instagram.com/sapereaude.studio/p/C_HqFQMSMGa/', t: ['Kolase kepala terbuka', 'Open-headed collage', 'Kolaj kepala terbuka'] },
    { img: 'malaysia', type: 'desain', w: 614, h: 768, link: 'https://www.instagram.com/sapereaude.studio/p/DdVOii8JgCy/', t: ['Hari Malaysia 2026', 'Malaysia Day 2026', 'Hari Malaysia 2026'] },
    { img: 'run', type: 'video', w: 488, h: 868, link: 'https://www.instagram.com/sapereaude.studio/reel/CUhlu35FIsc/', t: ["Petualangan Livin' bersama Jatim Squad", "Petualangan Livin' with Jatim Squad", "Petualangan Livin' bersama Jatim Squad"] },
    { img: 'rose', type: 'desain', w: 609, h: 768, link: 'https://www.instagram.com/sapereaude.studio/p/CefkktrvVFP/', t: ['Studi kolase merah biru', 'Red and blue collage study', 'Kajian kolaj merah biru'] },
    { img: 'tote', type: 'desain', w: 609, h: 768, link: 'https://www.instagram.com/sapereaude.studio/p/CekSELAPHju/', t: ['Tas kanvas sapere aude', 'The sapere aude tote', 'Beg kanvas sapere aude'] },
    { img: 'odeen', type: 'desain', w: 614, h: 409, link: 'https://www.instagram.com/sapereaude.studio/p/Ce5Fmt0vM9q/', t: ['Desain kaus Odeen', 'Odeen jersey design', 'Reka bentuk baju Odeen'] }
  ],

  /* Nama yang tampil di post Instagram Sapere Aude. tampil:false untuk menyembunyikan. */
  klien: [
    { nama: 'Museum 10 Nopember', img: 'museum', ket: ['Konten hologram', 'Hologram content', 'Kandungan hologram'], tampil: true },
    { nama: 'Vokasi UNESA', img: 'unesa', ket: ['Kelas praktisi', 'Practitioner class', 'Kelas pengamal'], tampil: true },
    { nama: 'OneCare', img: 'onecare', ket: ['Foto dan video', 'Photo and video', 'Foto dan video'], tampil: true },
    { nama: 'Suro Rockers', img: 'rock', ket: ['Video komunitas', 'Community film', 'Video komuniti'], tampil: true },
    { nama: 'Dapoer Simbah', img: 'simbah', ket: ['Konten UMKM', 'Small business content', 'Kandungan PKS'], tampil: true },
    { nama: 'Permata Timur', img: 'permata', ket: ['Pemotretan produk', 'Product shoot', 'Penggambaran produk'], tampil: true },
    { nama: 'Jatim Squad', img: 'run', ket: ['Video acara', 'Event film', 'Video acara'], tampil: true }
  ],

  /* nama kosong = kartu bertuliskan "Nama menyusul". tokoh: lihat daftar di crew.js */
  tim: [
    { tokoh: 'arah',   nama: 'Ryan Dimas', peran: ['Desainer, dosen praktisi', 'Designer, practitioner lecturer', 'Pereka, pensyarah pengamal'], bisa: ['Arah kreatif, foto makanan, desain menu', 'Creative direction, food photography, menu design', 'Arah kreatif, fotografi makanan, reka bentuk menu'] },
    { tokoh: 'desain', nama: '', peran: ['Desainer grafis', 'Graphic designer', 'Pereka grafik'], bisa: ['Logo, identitas, poster, kolase', 'Logos, identity, posters, collage', 'Logo, identiti, poster, kolaj'] },
    { tokoh: 'foto',   nama: '', peran: ['Fotografer', 'Photographer', 'Jurugambar'], bisa: ['Produk, makanan, potret', 'Product, food, portrait', 'Produk, makanan, potret'] },
    { tokoh: 'video',  nama: '', peran: ['Videografer', 'Videographer', 'Juruvideo'], bisa: ['Reels, liputan acara, di balik layar', 'Reels, event coverage, behind the scenes', 'Reels, liputan acara, sebalik tabir'] },
    { tokoh: 'ilus',   nama: '', peran: ['Motion dan ilustrasi', 'Motion and illustration', 'Motion dan ilustrasi'], bisa: ['Animasi 2D, storyboard, hologram', '2D animation, storyboards, holograms', 'Animasi 2D, papan cerita, hologram'] },
    { tokoh: 'tulis',  nama: '', peran: ['Penulis', 'Writer', 'Penulis'], bisa: ['Naskah, caption, nama brand', 'Scripts, captions, brand names', 'Skrip, kapsyen, nama jenama'] },
    { tokoh: 'web',    nama: '', peran: ['Desainer web', 'Web designer', 'Pereka web'], bisa: ['UI, UX, halaman interaktif', 'UI, UX, interactive pages', 'UI, UX, halaman interaktif'] }
  ],

  sosial: [
    { nama: 'Instagram', teks: '@sapereaude.studio', url: 'https://www.instagram.com/sapereaude.studio/' },
    { nama: 'Threads', teks: '@sapereaude.studio', url: 'https://www.threads.com/@sapereaude.studio' },
    { nama: 'YouTube', teks: 'Sapere Aude Studio', url: 'https://www.youtube.com/channel/UCH64mpfzwN2CLuZLpoc2ddA' }
  ]
};
