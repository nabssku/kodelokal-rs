import type { Dokter, Pasien, Pendaftaran, RekamMedis } from "./types";

/**
 * Data contoh. Dipakai hanya kalau DATABASE_URL belum diset atau query gagal,
 * supaya halaman publik tetap bisa dibuka saat pratinjau lokal.
 */
export const DEMO_DOKTER: Dokter[] = [
  { id: 1, nama: "dr. Anindita Prameswari, Sp.PD", spesialis: "Penyakit Dalam", str_number: "3312019876543", poli: "Poli Penyakit Dalam", jadwal: "Senin, Rabu, Jumat", jam: "08.00 - 12.00", kuota: 24, aktif: true },
  { id: 2, nama: "dr. Bagas Nurwidodo, Sp.A", spesialis: "Anak", str_number: "3312020112233", poli: "Poli Anak", jadwal: "Selasa, Kamis", jam: "09.00 - 13.00", kuota: 20, aktif: true },
  { id: 3, nama: "dr. Citra Halimah, Sp.OG", spesialis: "Obstetri dan Ginekologi", str_number: "3312039988776", poli: "Poli Kandungan", jadwal: "Senin, Kamis", jam: "13.00 - 16.00", kuota: 14, aktif: true },
  { id: 4, nama: "dr. Danu Wicaksana, Sp.JP", spesialis: "Jantung dan Pembuluh Darah", str_number: "3312045566778", poli: "Poli Jantung", jadwal: "Rabu, Jumat", jam: "08.00 - 11.00", kuota: 12, aktif: true },
  { id: 5, nama: "dr. Endah Kusumaningrum, Sp.M", spesialis: "Mata", str_number: "3312053344556", poli: "Poli Mata", jadwal: "Selasa, Jumat", jam: "10.00 - 14.00", kuota: 18, aktif: true },
  { id: 6, nama: "drg. Fajar Ramadhan", spesialis: "Kedokteran Gigi", str_number: "3312067788990", poli: "Poli Gigi", jadwal: "Senin, Selasa, Rabu", jam: "09.00 - 13.00", kuota: 16, aktif: true },
  { id: 7, nama: "dr. Gita Larasati, Sp.S", spesialis: "Saraf", str_number: "3312071122334", poli: "Poli Saraf", jadwal: "Kamis, Sabtu", jam: "09.00 - 12.00", kuota: 10, aktif: true },
  { id: 8, nama: "dr. Hendra Saputra, Sp.AN", spesialis: "Anestesi dan Perawatan Intensif", str_number: "3312084455667", poli: "Instalasi Gawat Darurat", jadwal: "Setiap hari", jam: "00.00 - 24.00", kuota: 30, aktif: true },
];

export const DEMO_PASIEN: Pasien[] = [
  { id: 1, no_rm: "RM-2026-0001", nama: "Siti Nurhaliza", nik: "3312015508910001", jenis_kelamin: "P", tgl_lahir: "1991-08-15", telepon: "0812-3456-7801", alamat: "Jl. Diponegoro 42, Kel. Mangkubumen", golongan_darah: "O", alergi: "Penisilin" },
  { id: 2, no_rm: "RM-2026-0002", nama: "Ahmad Fauzan", nik: "3312011203780002", jenis_kelamin: "L", tgl_lahir: "1978-03-12", telepon: "0813-2211-4455", alamat: "Jl. Slamet Riyadi 118, Kel. Sriwedari", golongan_darah: "A", alergi: "Tidak ada" },
  { id: 3, no_rm: "RM-2026-0003", nama: "Maria Kristina Wibowo", nik: "3312014406850003", jenis_kelamin: "P", tgl_lahir: "1985-06-04", telepon: "0857-9988-1122", alamat: "Jl. Gatot Subroto 9, Kel. Kemlayan", golongan_darah: "B", alergi: "Seafood" },
  { id: 4, no_rm: "RM-2026-0004", nama: "Rangga Adi Pratama", nik: "3312011804920004", jenis_kelamin: "L", tgl_lahir: "1992-04-18", telepon: "0812-7788-9900", alamat: "Jl. Honggowongso 27, Kel. Jayengan", golongan_darah: "O", alergi: "Debu" },
  { id: 5, no_rm: "RM-2026-0005", nama: "Nur Aisyah Rahmawati", nik: "3312015206990005", jenis_kelamin: "P", tgl_lahir: "1999-06-12", telepon: "0896-3344-5566", alamat: "Jl. Kolonel Sutarto 55, Kel. Timuran", golongan_darah: "AB", alergi: "Tidak ada" },
  { id: 6, no_rm: "RM-2026-0006", nama: "Bayu Setiawan", nik: "3312010107700006", jenis_kelamin: "L", tgl_lahir: "1970-07-01", telepon: "0811-2233-4455", alamat: "Jl. Veteran 76, Kel. Sumber", golongan_darah: "A", alergi: "Aspirin" },
  { id: 7, no_rm: "RM-2026-0007", nama: "Laras Ayuningtyas", nik: "3312012809880007", jenis_kelamin: "P", tgl_lahir: "1988-09-28", telepon: "0878-5566-7788", alamat: "Jl. Dr. Muwardi 14, Kel. Keprabon", golongan_darah: "B", alergi: "Tidak ada" },
  { id: 8, no_rm: "RM-2026-0008", nama: "Teguh Prasetyo", nik: "3312011011750008", jenis_kelamin: "L", tgl_lahir: "1975-11-10", telepon: "0821-1122-3344", alamat: "Jl. Monginsidi 31, Kel. Gilingan", golongan_darah: "O", alergi: "Sulfa" },
  { id: 9, no_rm: "RM-2026-0009", nama: "Kirana Maharani", nik: "33120109052019", jenis_kelamin: "P", tgl_lahir: "2019-05-09", telepon: "0812-9090-1122", alamat: "Jl. Wirabhakti 3, Kel. Nusukan", golongan_darah: "A", alergi: "Susu sapi" },
  { id: 10, no_rm: "RM-2026-0010", nama: "Dimas Aryo Nugroho", nik: "3312012306830010", jenis_kelamin: "L", tgl_lahir: "1983-06-23", telepon: "0856-4433-2211", alamat: "Jl. Bhayangkara 88, Kel. Kestalan", golongan_darah: "AB", alergi: "Tidak ada" },
];

export const DEMO_REKAM: RekamMedis[] = [
  { id: 1, pasien_id: 1, dokter_id: 1, tanggal: "2026-11-28T09:12:00.000Z", jenis: "Rawat Jalan", keluhan: "Nyeri ulu hati berulang, mual setelah makan", diagnosis: "Dispepsia fungsional", tindakan: "Pemeriksaan fisik, edukasi pola makan", resep: "Omeprazole 20 mg dua kali sehari, 14 hari", tekanan_darah: "120/80", suhu: "36.7", nadi: 82, berat: "58", tinggi: "158", nama_dokter: "dr. Anindita Prameswari, Sp.PD", poli: "Poli Penyakit Dalam" },
  { id: 2, pasien_id: 1, dokter_id: 1, tanggal: "2026-11-06T08:40:00.000Z", jenis: "Rawat Jalan", keluhan: "Kontrol pasca terapi dispepsia", diagnosis: "Dispepsia membaik", tindakan: "Evaluasi obat", resep: "Lanjut omeprazole 7 hari", tekanan_darah: "118/78", suhu: "36.5", nadi: 78, berat: "57", tinggi: "158", nama_dokter: "dr. Anindita Prameswari, Sp.PD", poli: "Poli Penyakit Dalam" },
  { id: 3, pasien_id: 6, dokter_id: 1, tanggal: "2026-11-30T07:20:00.000Z", jenis: "Rawat Inap", keluhan: "Sesak napas dan bengkak kedua kaki", diagnosis: "Dekompensasi jantung kongestif NYHA III", tindakan: "Furosemid IV, monitoring balans cairan", resep: "Furosemid 40 mg, spironolakton 25 mg", tekanan_darah: "138/88", suhu: "36.6", nadi: 96, berat: "84", tinggi: "168", nama_dokter: "dr. Anindita Prameswari, Sp.PD", poli: "Poli Penyakit Dalam" },
];

function hariIni(): string {
  return new Date().toISOString().slice(0, 10);
}

export const DEMO_PENDAFTARAN: Pendaftaran[] = [
  { id: 1, kode: "RJ-2601", pasien_id: 2, dokter_id: 4, tanggal: hariIni(), jam: "08.15", jenis_layanan: "Rawat Jalan", keluhan: "Kontrol tekanan darah", status: "Selesai", ruang: "Poli Jantung", nama_pasien: "Ahmad Fauzan", no_rm: "RM-2026-0002", nama_dokter: "dr. Danu Wicaksana, Sp.JP", poli: "Poli Jantung" },
  { id: 2, kode: "RJ-2605", pasien_id: 7, dokter_id: 6, tanggal: hariIni(), jam: "10.00", jenis_layanan: "Rawat Jalan", keluhan: "Nyeri gigi", status: "Menunggu", ruang: "Poli Gigi", nama_pasien: "Laras Ayuningtyas", no_rm: "RM-2026-0007", nama_dokter: "drg. Fajar Ramadhan", poli: "Poli Gigi" },
  { id: 3, kode: "RI-2601", pasien_id: 6, dokter_id: 1, tanggal: hariIni(), jam: "07.00", jenis_layanan: "Rawat Inap", keluhan: "Sesak napas", status: "Rawat Inap", ruang: "Melati 3", nama_pasien: "Bayu Setiawan", no_rm: "RM-2026-0006", nama_dokter: "dr. Anindita Prameswari, Sp.PD", poli: "Poli Penyakit Dalam" },
];

export const DEMO_RINGKASAN = {
  pasien: DEMO_PASIEN.length,
  hariIni: DEMO_PENDAFTARAN.length,
  rawatInap: 2,
  dokter: DEMO_DOKTER.length,
};
