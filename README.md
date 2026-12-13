# SEMESTA

**Setara bergerak, bersama berdampak**

SEMESTA adalah kampanye **Muhammad Haikal Azra Tsanie** sebagai calon Ketua PPI Turki periode 2027–2028.

🗳️ Pemungutan suara: **1–2 Januari 2027**

🌐 Website: https://semestaturkiye.web.app/ · https://auraamrah.github.io/semesta-website/

📷 Instagram: [@01.semestaturkiye](https://www.instagram.com/01.semestaturkiye)

## Tentang Azra

Azra adalah mahasiswa tahun ketiga Fakultas Ilahiyat, Ankara University, dan penerima beasiswa Türkiye Diyanet Vakfı sejak 2022. Ia aktif di berbagai kegiatan pelajar Indonesia maupun internasional, karena baginya setiap diaspora mengemban tanggung jawab moral untuk menjadi representasi yang baik bagi negaranya. Minatnya meliputi peradaban Islam, politik, dan kewirausahaan, dan ia menguasai bahasa Indonesia, Melayu, Inggris, Turki, serta Arab.

Jejak pengabdiannya antara lain:

- Ketua PPI Ankara (2024–2025), dengan [LPJ BPH PPI Ankara 2024–2025](https://semestaturkiye.web.app/dokumen/lpj-bph-ppi-ankara-2024-2025.pdf) Kabinet Aksara Kita
- Wakil Direktur PPI Radio Türkiye (2024–2025)
- Ketua Pelaksana dan Koordinator "Kajian Inspiratif" bersama Ustadz Hanan Attaki, Ankara (2024)
- Anggota Tim Pers PPI Turki (2023–2024)
- Anggota Divisi Hubungan Luar Negeri MUSDAV GENÇ (2025–2026)
- Anggota Dewan Pengurus Mavi Kubbe Uluslararası Öğrenciler Derneği (2026–kini)

## Filosofi SEMESTA

Semesta adalah gambaran ruang luas yang menaungi berbagai unsur, masing-masing dengan karakter, potensi, dan perannya sendiri. Setiap unsur memiliki keunikan dan kelebihannya, tetapi semuanya saling terhubung, saling menjaga, dan saling melengkapi, hingga menciptakan dampak yang lebih besar dan menyeluruh. Begitulah SEMESTA memandang PPI Turki: ruang yang **menaungi, memberdayakan, dan merawat** setiap pelajar dalam satu kesatuan.

## Visi

PPI Turki sebagai inkubator pelajar Indonesia yang relevan, egaliter, independen, dan berdaya guna.

## Tiga pilar gagasan

Gagasan SEMESTA berpijak pada asas kepemimpinan Ki Hadjar Dewantara:

1. **Ing Ngarso Sung Tulodho:** kelembagaan, kemandirian, dan teladan.
2. **Ing Madya Mangun Karso:** menumbuhkan keberanian dan mengembalikan marwah gerakan pelajar.
3. **Tut Wuri Handayani:** budaya organisasi yang humanis dan promosi potensi pelajar.

## Program unggulan

- **SEMESTA Community Hub** · _Satu Ekosistem, Beragam Potensi_. Jaringan komunitas minat dan bakat lintas wilayah Turki.
- **SEMESTA School of Diplomacy** · _Build Confidence, Connect Beyond Borders_. Inkubasi kapasitas diplomasi dan komunikasi internasional.
- **Academic Sharing Network**. Forum berbagi pengalaman akademik lintas jenjang dan universitas.
- **Student Research Forum**. Forum presentasi dan diskusi hasil penelitian mahasiswa Indonesia.

Gagasan lengkapnya dapat dibaca di website.

---

## Tentang website

Satu halaman bertema semesta malam, mengikuti moodboard SEMESTA (palet Malam, Cahaya, Nila, Magenta, dan Senja; huruf Plus Jakarta Sans dan Instrument Serif).

| Section | Isi |
| --- | --- |
| Beranda | Planet 3D dan hitung mundur menuju pemungutan suara; Bumi besar mengecil dan berpindah ke section Filosofi saat digulir |
| Filosofi | Banyak cahaya, satu semesta |
| Mengapa | Keresahan bersama dan tiga pilar Menaungi, Memberdayakan, Merawat yang terbuka ke bawah saat diketuk |
| Gagasan | Diagram orbit 3D hubungan PPI Turki dengan Komunitas, Wilayah, KBRI, dan Eksternal; ketuk PPI Turki untuk tiga pilar gagasan |
| Visi & Misi | Visi dan tiga misi |
| Program Unggulan | Empat program unggulan |
| Tentang Azra | Potret, slideshow "Momen dalam perjalanan", jejak pengabdian (dengan LPJ PPI Ankara), prestasi |
| Ikut bergerak | Tanya lewat Instagram, bagikan ke WhatsApp dan aplikasi lain (poster ikut terlampir di HP), info hak pilih |

### Teknologi

- HTML, CSS, dan JavaScript tanpa build step. Seluruh gaya dan skrip ada di `index.html`.
- [Three.js](https://threejs.org/) 0.170 dimuat dari jsDelivr lewat import map, untuk latar bintang, planet, dan diagram orbit. Tekstur planet dibuat dengan kode, tanpa file gambar.
- Web Share API untuk membagikan poster beserta pesan dari HP, dengan cadangan tautan `wa.me` dan tombol aplikasi lain.
- Menghormati pengaturan `prefers-reduced-motion`.

### Menjalankan secara lokal

Halaman memakai ES module dan `fetch`, jadi buka lewat server lokal, bukan langsung dari file:

```bash
npx serve .
# atau
python -m http.server 8000
```

Lalu buka `http://localhost:8000` (atau alamat yang ditampilkan `serve`).

### Deploy

```bash
firebase deploy        # Firebase Hosting, project "semestaturkiye"
```

GitHub Pages ikut ter-update setelah `git push` ke branch yang dipakai Pages.

### Struktur

```
index.html                  halaman utama (HTML, CSS, JS)
images/                     potret, foto kegiatan (jejak/), poster, ikon tab (favicon)
dokumen/                    LPJ BPH PPI Ankara 2024–2025 (PDF)
Semesta Moodboard/          moodboard dan panduan gaya
logo-semesta.jpeg           logo sumber ikon tab
_cadangan-sebelum-foto/     cadangan versi lama, termasuk index.html.sebelum-semesta-3d
css/, js/                   gaya dan skrip versi lama (tidak dipakai index.html baru)
firebase.json, .firebaserc  konfigurasi Firebase Hosting
```

### Model 3D dari Meshy (opsional)

Planet di diagram orbit bisa diganti model `.glb`. Isi path file di objek `MESHY_MODELS` di bagian skrip `index.html`, misalnya `'KBRI': 'models/kbri.glb'`, lalu taruh filenya di folder tersebut.

---

With love, Tothemoon Team 2026 | Madebybanana
