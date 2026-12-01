# SIMRS Rekam

Sistem informasi manajemen rumah sakit untuk portofolio KodeLokal.
Live: https://rs.kodelokal.store

## Fitur
- Halaman publik: beranda, layanan, direktori dokter, jadwal mingguan, formulir pendaftaran.
- Pendaftaran pasien menyimpan data ke Neon Postgres dan mengembalikan nomor pendaftaran serta nomor rekam medis.
- Dashboard petugas: ringkasan harian, antrean pendaftaran, data pasien, detail rekam medis, tambah catatan pemeriksaan, jadwal dokter.
- Dashboard di balik SSO KodeLokal (OAuth 2.1 + PKCE, cookie sesi JWE A256GCM).
- SEO: metadata per halaman, `sitemap.ts`, `robots.ts`, JSON-LD WebApplication dan ItemList dokter, OG/Twitter image.

## Stack
- Next.js 16.4.6 (App Router), React 19, TypeScript.
- Tailwind CSS 4.
- Neon Postgres lewat `@neondatabase/serverless`.
- `jose` untuk sesi dan verifikasi id_token SSO.

## Menjalankan lokal
```bash
npm install
cp .env.example .env.local   # isi DATABASE_URL dan SESSION_SECRET
npm run dev
```
Tanpa `DATABASE_URL`, halaman publik tetap terbuka memakai data contoh di
`src/lib/demo.ts` dan formulir mengembalikan nomor demo.

## Struktur
```
src/app            halaman publik, dashboard, route API
src/app/api/auth   login, callback, session, logout, demo SSO
src/lib/sso.ts     klien OIDC (dari sso-kit)
src/lib/session.ts cookie sesi terenkripsi
src/lib/data.ts    query Neon + fallback data contoh
src/proxy.ts       proteksi /dashboard dan /admin
```

## Basis data
Tabel: `dokter`, `pasien`, `rekam_medis`, `pendaftaran`, `users`.
Skema dan data demo sudah diterapkan pada database `rs` di project Neon
`kodelokal-portfolio`. Untuk database baru, jalankan ulang SQL pada riwayat
migrasi proyek ini (lihat STATUS.md).

## Keamanan
- `DATABASE_URL`, `SSO_CLIENT_SECRET`, dan `SESSION_SECRET` hanya di env Vercel
  atau `.env.local`, tidak pernah di repo.
- Area `/dashboard` dan `/admin` diproteksi `src/proxy.ts`; peran admin memakai
  `app_role` dari SSO, bukan `global_role`.
- Mode demo hanya aktif bila `SSO_CLIENT_ID` kosong. Setelah client SSO terdaftar,
  route demo menolak permintaan.

## Status SSO
Kode integrasi siap. Client SSO untuk `rs.kodelokal.store` belum didaftarkan di
auth.kodelokal.store, jadi `SSO_CLIENT_ID` dan `SSO_CLIENT_SECRET` belum diisi.
Tombol Masuk tetap ada dan mengarah ke halaman penjelasan, bukan kredensial palsu.

## Data
Seluruh nama pasien, dokter, nomor STR, dan catatan medis adalah data demo.
Bukan pasien atau tenaga medis sungguhan.
