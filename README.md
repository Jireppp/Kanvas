# Web Canvas — Zero-UI Starter

Web Canvas adalah kanvas kosong untuk membuat berbagai jenis website: landing page, profil perusahaan, SaaS, portofolio, dan lainnya. Repo ini sudah dilengkapi skill AI untuk desain, copywriting, dan panduan kerja, jadi kamu bisa menjelaskan kebutuhanmu dengan bahasa sehari-hari dan membiarkan AI memandu prosesnya.

## Cara Mulai Vibe Coding (Untuk Pemula)

1. **Unduh project.** Clone atau download repo ini, lalu buka foldernya di AI editor seperti Cursor, Antigravity, atau Cline.
2. **Jalankan website.** Buka terminal di folder project, ketik perintah berikut. Setelah selesai, buka `http://localhost:5173` di browser untuk melihat preview kanvas kosong.

   ```bash
   npm install
   npm run dev
   ```

3. **Minta bantuan AI.** Buka chat AI dan **copy-paste salah satu prompt di bawah ini**. Kamu tidak perlu mengerti coding; AI akan memandu lewat pertanyaan sederhana.

### Prompt Cheat Sheet

**Mulai buat website dari nol**

```text
Saya ingin membuat website untuk [jelaskan ide singkat]. Mulai dengan skill brainstorming: tanyakan hal penting satu per satu dalam bahasa sederhana, maksimal 4 pertanyaan. Jangan tulis kode dulu; tunggu persetujuan saya.
```

**Ganti teks / kata-kata**

```text
Tolong perbaiki tulisan di website ini agar [jelaskan tujuan atau gaya yang diinginkan]. Gunakan skill copywriting, jangan menambahkan fakta yang belum saya berikan, dan simpan konten di src/data/.
```

**Ubah tema / warna / gaya desain**

```text
Ubah tema website ini menjadi [jelaskan warna atau suasananya]. Gunakan skill ui-ux-pro-max untuk menentukan arah desain, lalu ikuti aturan project saat menerapkannya.
```

**Rapikan tampilan HP / perbaiki error**

```text
[Tampilan website ini berantakan di HP / project ini menampilkan layar kosong atau gagal di-build.] Gunakan impeccable untuk masalah tampilan atau systematic-debugging untuk masalah error. Cari penyebabnya, perbaiki, lalu jalankan npm run build.
```

## Technical Reference

### Perintah utama

```bash
npm install      # pasang kebutuhan project
npm run dev      # jalankan preview lokal
npm run build    # cek dan buat hasil build
```

### Menambahkan komponen shadcn/ui

`shadcn/ui` sudah disiapkan. Untuk menambahkan komponen, jalankan perintah CLI berikut di terminal. Jangan jalankan perintah `init` lagi.

```bash
npx shadcn@latest add button -y
```

### Mengubah konten dan tampilan

Simpan teks, tautan, dan daftar konten di `src/data/`, bukan langsung di dalam JSX. Buat file data terpisah sesuai kebutuhan website.

| Lokasi | Yang bisa diubah |
|---|---|
| `src/data/site.ts` | Informasi umum website, navigasi, dan tautan |
| `src/data/<nama-topik>.ts` | Konten khusus seperti layanan, harga, produk, proyek, atau testimoni |
| `src/components/` | Bagian-bagian halaman dan komponen website |
| `src/App.tsx` | Susunan bagian halaman |
| `src/index.css` | Warna tema dan token tampilan |

### Struktur project

```text
.
├── .agents/
│   └── skills/             # Skill AI untuk desain, copywriting, dan alur kerja
├── AGENTS.md               # Aturan kerja AI di project ini
├── README.md
├── components.json         # Pengaturan shadcn/ui
├── index.html
├── package.json
├── vercel.json             # Konfigurasi Vercel opsional; belum tersedia di repo ini
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── components/
│   │   └── ui/              # Komponen shadcn/ui
│   ├── data/
│   │   └── site.ts
│   └── lib/
│       └── utils.ts
└── public/
    ├── favicon.svg
    ├── icons.svg
    └── images/              # Tempat menyimpan gambar milikmu
```
