# DESIGN.md: N1tyHalal

## Identity & Design Read
- Product: N1tyHalal, aplikasi belajar mengaji pribadi dari nol (Web/PWA dan Android APK).
- Audience: Pemula mandiri yang belum hafal huruf Hijaiyah dan ingin belajar bertahap dengan tenang di HP maupun laptop.
- Visual Language: Mushaf dan buku Iqro modern yang hangat, rapi, dan fokus pada kejelasan huruf Arab serta harakat.
- Dial: `ENERGY 2 / RHYTHM 2 / MOTION 1`

## Decision Log (R-31)
- **Light Surface (`#FAF7F2`)**: Warna kertas mushaf hangat mengurangi silau saat latihan baca cukup lama dibanding putih polos.
- **Dark Surface (`#121614`)**: Slate hijau-hangat nyaman dipakai mengaji malam tanpa kontras ekstrem hitam pekat.
- **Primary Emerald (`#0F766E` / `#2DD4BF`)**: Identitas visual akrab dengan literatur Islam dan lolos kontras WCAG AA di kedua tema.
- **Single Accent Amber (`#B45309` / `#FBBF24`)**: Dipakai terbatas untuk streak harian, status perlu diulang, dan sorotan harakat/tajwid.
- **Typography (`Scheherazade New` + `Plus Jakarta Sans`)**: `Scheherazade New` buatan SIL menjaga harakat tidak bertabrakan dengan badan huruf; `Plus Jakarta Sans` menjaga teks Indonesia mudah dipindai di layar kecil.
- **Identity Motif**: Garis bingkai tipis ganda (double-hairline) pada kartu utama sesi belajar untuk mengacu pada halaman Iqro/mushaf tanpa ornamen berlebihan.
- **Logo Monogram (`BrandLogo.tsx`)**: SVG geometris huruf Alif dengan hamzah (`أ`) di dalam persegi sudut membulat emerald agar tajam di semua ukuran tanpa gambar stok.
- **Radius & Shadow**: Kartu `14px` datar berbatas `1px` untuk ketenangan visual; bayangan halus hanya pada flashcard materi aktif dan modal dialog agar elevasi bermakna.
- **Motion (`MOTION 1`)**: Transisi hover/aktif halus dan indikator status audio tanpa animasi loop dekoratif; menghormati `prefers-reduced-motion: reduce`.
- **Layout & Navigation**: Rail kiri pada layar desktop (`>= 1024px`), header ringkas plus navigasi bawah 4 tab pada mobile/tablet (`< 1024px`) dengan ruang aman bawah (`safe-area-inset-bottom`) agar tombol terakhir tidak tertutup.
