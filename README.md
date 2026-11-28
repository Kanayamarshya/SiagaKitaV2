# 🚨 SiagaKita — Layanan Informasi Darurat

> _"Tahu kemana saat keadaan darurat"_

---

## 📖 About SiagaKita

**SiagaKita** adalah website layanan informasi darurat yang membantu pengguna menemukan layanan penting dengan cepat, seperti nomor darurat, rumah sakit, pemadam kebakaran, kepolisian, dan fasilitas terdekat. Website ini juga menyediakan panduan pertolongan pertama serta informasi menghadapi situasi seperti banjir dan gempa, sehingga pengguna dapat mengetahui tindakan yang tepat saat keadaan darurat.

### ✨ Fitur Utama

- 🏠 **Hero Section** — Landing page dengan tagline & CTA "Jelajahi Layanan"
- 📞 **Layanan Utama** — 6 kartu layanan darurat (tombol _Hubungi langsung_ memakai link `tel:`):
  - Nomor Darurat (112)
  - Pemadam Kebakaran (113)
  - Ambulans 24 Jam (118)
  - Darurat Kepolisian (110)
  - BASARNAS (115)
  - Rumah Sakit (membuka halaman peta)
- 🏥 **Rumah Sakit Terdekat** — Halaman peta berisi 11 rumah sakit di Kota Medan, dengan peta Google Maps yang bisa difilter per rumah sakit dan tombol petunjuk arah
- 📖 **Panduan Darurat** — 10 halaman panduan keselamatan:
  - Pertolongan Pertama
  - Banjir
  - Gempa Bumi
  - Kebakaran
  - Luka Bakar
  - Luka & Pendarahan
  - Tersedak
  - Pingsan
  - Serangan Jantung
  - Cedera
- 🗂️ **Menu Panduan** — Halaman kumpulan panduan pertolongan pertama (`panduan-menu.html`)
- 📢 **Banner Safety** — Reminder keselamatan
- 💬 **Form Ulasan** — Form kritik & saran di beranda (tampilan saja, belum terhubung ke backend)
- 🧭 **Navbar Responsif** — Menu desktop + drawer mobile
- 🔍 **Search Bar** — Kolom pencarian di navbar (tampilan saja)
- 📱 **Fully Responsive** — Mobile, tablet, dan desktop friendly

### 🛠️ Tech Stack

| Teknologi | Keterangan |
|---|---|
| **HTML5** | Struktur halaman (multi-page) |
| **CSS3 Native** | Styling & layout, dipecah per komponen di folder `styles/` |
| **Bootstrap 5.3** | Utility grid & komponen dasar (via CDN) |
| **Iconify** | Icon library (via CDN, Web Component) |
| **Google Fonts** | Font **Inter** (via CDN) |
| **Google Maps Embed** | Peta rumah sakit & petunjuk arah |
| **Vanilla JavaScript** | Interaksi navbar, mobile drawer, scroll effect |

---

## 📁 Struktur Project

```
siagakita/
├── index.html                  # Beranda (hero, layanan, panduan, ulasan)
├── panduan-menu.html           # Menu kumpulan panduan
├── maps.html                   # Rumah sakit terdekat (Kota Medan)
├── pertolongan-pertama.html    # Panduan pertolongan pertama
├── banjir.html                 # Panduan banjir
├── gempa.html                  # Panduan gempa bumi
├── kebakaran-panduan.html      # Panduan kebakaran
├── luka-bakar.html             # Panduan luka bakar
├── luka-pendarahan.html        # Panduan luka & pendarahan
├── tersedak.html               # Panduan tersedak
├── pingsan.html                # Panduan pingsan
├── serangan-jantung.html       # Panduan serangan jantung
├── cedera.html                 # Panduan cedera
├── navbar.js                   # Logika navbar & mobile drawer
├── DESIGN-SYSTEM.md            # Aturan desain untuk halaman baru
├── README.md                   # Dokumentasi
├── styles/
│   ├── style.css               # Style global & komponen bersama
│   ├── navbar.css              # Navbar & drawer
│   ├── footer.css              # Footer
│   ├── panduan.css             # Halaman detail panduan
│   ├── panduan-menu.css        # Halaman menu panduan
│   └── maps.css                # Halaman peta rumah sakit
└── images/                     # Logo, hero, dan foto ilustrasi panduan
    ├── logo.png                # Logo putih (navbar & footer)
    ├── logo.webp
    ├── Hero.webp               # Background hero section
    ├── pertolongan-pertama.webp
    ├── banjir.webp
    ├── gempa.webp
    ├── kebakaran.webp
    └── ...
```

### 📐 Struktur Section (Beranda)

```
┌─────────────────────────────────────┐
│  NAVBAR (Fixed)                     │  Logo · Nav · Search · Burger
├─────────────────────────────────────┤
│  HERO (#beranda)                    │  Background image + CTA
├─────────────────────────────────────┤
│  LAYANAN (#layanan)                 │  6 kartu layanan darurat
├─────────────────────────────────────┤
│  PANDUAN (#panduan)                 │  3 kartu panduan
├─────────────────────────────────────┤
│  BANNER SAFETY                      │  Reminder keselamatan
├─────────────────────────────────────┤
│  ULASAN (#ulasan)                   │  Form kritik & saran
├─────────────────────────────────────┤
│  FOOTER (#tentang)                  │  Jelajahi · Panduan · Kontak Darurat
└─────────────────────────────────────┘
```

---

## 🌐 Buka Project di URL

Project ini sudah di-deploy dan bisa langsung diakses tanpa setup apapun:

🔗 **Live Demo:** [https://siagakita-xi.vercel.app/](https://siagakita-xi.vercel.app/)

---

## 🚀 Cara Clone & Menjalankan Secara Lokal

### 1️⃣ Clone Repository

```bash
git clone https://github.com/iniawanbukan/siagakita.git
```

### 2️⃣ Masuk ke Folder Project

```bash
cd siagakita
```

### 3️⃣ Buka Project

Cukup **double-click** file `index.html`, atau buka melalui browser:

```
file:///path/to/siagakita/index.html
```

✅ **Tidak perlu install apapun** — project langsung bisa dijalankan karena hanya menggunakan HTML, CSS, dan JavaScript native (semua dependency di-load via CDN, jadi butuh koneksi internet).

---

## 🎨 Palet Warna

| Warna | Hex | Penggunaan |
|---|---|---|
| Maroon | `#8F0000` | Primary brand color, navbar & footer |
| Maroon Deep | `#6B0000` | Hover state & aksen gelap |
| Navy | `#0D1D54` | Judul & teks penekanan |
| Cream | `#F2ECDD` | Card background |
| Cream Border | `#E8DFCC` | Card border |

> Aturan lengkap desain (container, gutter, tinggi navbar, dll.) ada di [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md).

---

## 📱 Responsive Breakpoints

| Breakpoint | Lebar | Layout |
|---|---|---|
| Mobile | `< 576px` | 1 kolom, drawer menu, gutter 16px |
| Tablet | `≥ 576px` | 2 kolom |
| Desktop | `≥ 768px` | 3 kolom, navbar tampil, gutter 48px |
| Large Desktop | `≥ 992px` | Navbar desktop penuh (container maks. 1280px) |

---

## 👨‍💻 Credit

Project ini dibuat dan dikembangkan oleh:

- **Developer** — Kanaya
- **Icons** — [Iconify](https://iconify.design/)
- **Framework** — [Bootstrap 5](https://getbootstrap.com/)
- **Deployment** — [Vercel](https://vercel.com/)
- **Font** — [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)

---

## 📄 Lisensi

© 2026 **SIAGA KITA**. All rights reserved.
