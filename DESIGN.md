# DESIGN: SIMRS Rekam

Arah desain ditetapkan sebelum membangun, mengikuti antislop v4.0.1 mode during.

## Identitas
Rumah sakit yang tertib, bukan rumah sakit yang ramai. Tampilan mengambil bahasa
visual catatan medis: garis tipis, angka tabular, label kecil huruf besar, dan
banyak ruang kosong supaya data mudah dibaca cepat.

Kata kunci: tenang, presisi, administratif, tanpa dekorasi berlebihan.

## Palet
| Peran | Nilai | Alasan |
|---|---|---|
| Kanvas | `#fafbfd` | Latar terang, mengurangi kelelahan saat membaca tabel panjang |
| Permukaan | `#ffffff` | Kartu dan tabel |
| Elevasi | `#f5f9fd` | Header tabel dan panel sekunder |
| Teks utama | `#102a43` | Kontras 13:1 di atas kanvas |
| Teks sekunder | `#486581` | Meta, keterangan, tetap di atas 4.5:1 |
| Aksen utama | `#3592d4` | Tautan, penanda hari aktif |
| Struktur | `#143a59` | Rail dashboard dan pita CTA |
| Aksi | `#ea6c1f` | Hanya untuk tombol utama dan penanda wajib |
| Peringatan | `#f5a623` | Status menunggu |

Warna diambil dari BRAND.md KodeLokal. Hijau status selesai memakai `#0f766e`
karena palet brand tidak punya warna sukses; dipakai hanya untuk label status.

## Tipografi
- Plus Jakarta Sans untuk teks dan judul, bobot 400 sampai 700.
- JetBrains Mono untuk nomor rekam medis, jam, kode pendaftaran, dan angka
  statistik. Angka selalu tabular supaya kolom sejajar.
- Judul memakai `text-wrap: balance`, paragraf `text-wrap: pretty`.
- Skala: 12, 13, 14, 15, 17, 24, 32, 54 px.

## Tata letak
- Lebar konten maksimum 74rem dengan gutter 20 px di mobile dan 32 px di desktop.
- Beranda memakai grid 12 kolom: 7 kolom teks, 5 kolom papan jadwal.
- Daftar layanan berupa baris bernomor, bukan kartu ikon, karena isinya daftar
  poli yang lebih mudah dipindai sebagai tabel.
- Dashboard memakai rail gelap 15rem di desktop dan bar horizontal di mobile.

## Elemen khas
- Nomor urut bagian `01 / Layanan` dengan huruf mono dan huruf besar.
- Garis pemisah tipis sebagai pembentuk struktur, bukan bayangan.
- Kartu pasien menampilkan nomor RM sebagai elemen terbesar setelah nama.
- Hari ini selalu ditandai, baik di papan jadwal maupun matriks mingguan.

## Yang sengaja tidak dipakai
- Hero gradien dengan kartu mengambang.
- Ikon emoji sebagai pengganti ilustrasi.
- Statistik karangan, testimoni fiktif, dan logo mitra palsu.
- Toggle tema gelap, karena hanya tema terang yang dirancang penuh.

## Status dan keadaan
- Setiap daftar punya keadaan kosong dengan penjelasan dan tindakan lanjutan.
- Formulir punya keadaan mengirim, gagal dengan pesan, dan berhasil dengan nomor.
- Tautan navigasi hanya menuju halaman yang benar-benar ada.
- Fokus keyboard terlihat pada semua elemen interaktif.

## Aksesibilitas
- Kontras teks minimal 4.5:1, teks besar minimal 3:1.
- Label formulir eksplisit, bukan placeholder saja.
- Status tidak hanya dibedakan warna, tetapi juga teks.
- Animasi masuk dimatikan saat `prefers-reduced-motion`.
