# PRD: SIMRS Rekam (rs.kodelokal.store)

## 1. Latar belakang
Rumah sakit kecil dan klinik sering mencatat pendaftaran, jadwal dokter, dan
hasil pemeriksaan di berkas terpisah. Akibatnya pasien mengulang data di setiap
loket, dokter tidak melihat riwayat terakhir, dan admin merekap manual.

SIMRS Rekam adalah aplikasi demo portofolio KodeLokal yang menunjukkan satu alur
kerja utuh: pendaftaran, pemeriksaan, keputusan rawat, dan rekap harian.

## 2. Pengguna
| Peran | Kebutuhan utama |
|---|---|
| Calon pasien | Melihat poli, dokter, jadwal, lalu mendaftar tanpa datang ke loket |
| Petugas pendaftaran | Memasukkan kunjungan, mengubah status, menempatkan pasien inap |
| Dokter | Membaca riwayat pasien dan menambah catatan pemeriksaan |
| Admin | Melihat jumlah kunjungan, pasien inap aktif, dan jadwal seluruh poli |

## 3. Ruang lingkup versi 1
### Publik (tanpa login)
- Beranda: ringkasan poli, dokter praktik hari ini, alur kunjungan.
- Layanan: daftar poli beserta spesialisasi dan dokter.
- Dokter: direktori dokter dengan jadwal, jam, dan nomor STR.
- Jadwal: matriks praktik Senin sampai Minggu.
- Pendaftaran: formulir identitas, pilihan dokter dan jenis layanan, lalu
  menerima nomor pendaftaran dan nomor rekam medis.

### Dashboard (di balik SSO, `app_role` untuk hak akses)
- Ringkasan angka harian dan antrean pendaftaran.
- Data pasien dengan pencarian nama, nomor RM, atau telepon.
- Detail pasien: identitas, tanda vital terakhir, riwayat pemeriksaan.
- Tambah catatan pemeriksaan (keluhan, diagnosis, tindakan, resep, vital).
- Pendaftaran hari ini dengan perubahan status.
- Jadwal dokter beserta kuota per hari.

## 4. Alur utama
1. Pasien membuka `/daftar`, mengisi data, memilih dokter.
2. Sistem membuat nomor rekam medis baru bila pasien belum terdaftar, lalu
   mencatat pendaftaran berstatus `Menunggu`.
3. Petugas melihat daftar di `/dashboard/pendaftaran` dan mengubah status.
4. Dokter membuka detail pasien dan menambah catatan pemeriksaan.
5. Admin memantau ringkasan di `/dashboard`.

## 5. Di luar ruang lingkup
Klaim asuransi, billing, farmasi, laboratorium, radiologi, integrasi BPJS, dan
aplikasi mobile. Semua data bersifat demo.

## 6. Kriteria selesai
- Lima halaman publik terbuka tanpa login dan responsif di mobile, tablet, desktop.
- Formulir pendaftaran menyimpan ke Neon dan mengembalikan nomor pendaftaran.
- Dashboard terlindungi; tanpa sesi diarahkan ke halaman masuk.
- `metadata`, `sitemap.xml`, `robots.txt`, JSON-LD, dan OG image tersedia.
- `npm run build` lolos.
