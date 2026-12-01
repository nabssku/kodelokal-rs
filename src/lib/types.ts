export type Dokter = {
  id: number;
  nama: string;
  spesialis: string;
  str_number: string | null;
  poli: string;
  jadwal: string;
  jam: string;
  kuota: number;
  aktif: boolean;
};

export type Pasien = {
  id: number;
  no_rm: string;
  nama: string;
  nik: string | null;
  jenis_kelamin: string;
  tgl_lahir: string | null;
  telepon: string | null;
  alamat: string | null;
  golongan_darah: string | null;
  alergi: string | null;
};

export type RekamMedis = {
  id: number;
  pasien_id: number;
  dokter_id: number | null;
  tanggal: string;
  jenis: string;
  keluhan: string | null;
  diagnosis: string | null;
  tindakan: string | null;
  resep: string | null;
  tekanan_darah: string | null;
  suhu: string | null;
  nadi: number | null;
  berat: string | null;
  tinggi: string | null;
  nama_dokter: string | null;
  poli: string | null;
};

export type Pendaftaran = {
  id: number;
  kode: string;
  pasien_id: number;
  dokter_id: number | null;
  tanggal: string;
  jam: string;
  jenis_layanan: string;
  keluhan: string | null;
  status: string;
  ruang: string | null;
  nama_pasien: string;
  no_rm: string;
  nama_dokter: string | null;
  poli: string | null;
};

export type Ringkasan = {
  pasien: number;
  hariIni: number;
  rawatInap: number;
  dokter: number;
};
