import { getSql, panggil } from "./db";
import {
  DEMO_DOKTER,
  DEMO_PASIEN,
  DEMO_PENDAFTARAN,
  DEMO_REKAM,
  DEMO_RINGKASAN,
} from "./demo";
import { jamSekarang } from "./format";
import type {
  Dokter,
  Pasien,
  Pendaftaran,
  RekamMedis,
  Ringkasan,
} from "./types";

async function ambil<T>(query: unknown): Promise<T[]> {
  return (await query) as T[];
}

export async function getDokter(): Promise<Dokter[]> {
  return panggil<Dokter[]>(
    async (sql) =>
      ambil<Dokter>(
        await sql`select id, nama, spesialis, str_number, poli, jadwal, jam, kuota, aktif
                  from dokter where aktif = true order by poli asc, nama asc`
      ),
    DEMO_DOKTER
  );
}

export async function getPasienList(cari = ""): Promise<Pasien[]> {
  const kata = cari.trim();
  const jalankan = async (sql: NonNullable<ReturnType<typeof getSql>>) => {
    if (kata) {
      const pola = `%${kata}%`;
      return ambil<Pasien>(
        await sql`select id, no_rm, nama, nik, jenis_kelamin, tgl_lahir, telepon, alamat, golongan_darah, alergi
                  from pasien
                  where nama ilike ${pola} or no_rm ilike ${pola} or coalesce(telepon, '') ilike ${pola}
                  order by nama asc limit 100`
      );
    }
    return ambil<Pasien>(
      await sql`select id, no_rm, nama, nik, jenis_kelamin, tgl_lahir, telepon, alamat, golongan_darah, alergi
                from pasien order by nama asc limit 100`
    );
  };
  return panggil<Pasien[]>(jalankan, DEMO_PASIEN);
}

export async function getPasien(id: number): Promise<Pasien | null> {
  return panggil<Pasien | null>(async (sql) => {
    const rows = await ambil<Pasien>(sql`select id, no_rm, nama, nik, jenis_kelamin, tgl_lahir, telepon, alamat, golongan_darah, alergi
                           from pasien where id = ${id} limit 1`);
    return rows[0] ?? null;
  }, DEMO_PASIEN.find((p) => p.id === id) ?? null);
}

export async function getRekamMedis(pasienId: number): Promise<RekamMedis[]> {
  return panggil<RekamMedis[]>(
    async (sql) =>
      ambil<RekamMedis>(
        await sql`select r.id, r.pasien_id, r.dokter_id, r.tanggal, r.jenis, r.keluhan, r.diagnosis,
                         r.tindakan, r.resep, r.tekanan_darah, r.suhu, r.nadi, r.berat, r.tinggi,
                         d.nama as nama_dokter, d.poli
                  from rekam_medis r
                  left join dokter d on d.id = r.dokter_id
                  where r.pasien_id = ${pasienId}
                  order by r.tanggal desc limit 50`
      ),
    DEMO_REKAM.filter((r) => r.pasien_id === pasienId)
  );
}

export async function getPendaftaranHariIni(): Promise<Pendaftaran[]> {
  return panggil<Pendaftaran[]>(
    async (sql) =>
      ambil<Pendaftaran>(
        await sql`select p.id, p.kode, p.pasien_id, p.dokter_id, p.tanggal, p.jam, p.jenis_layanan,
                         p.keluhan, p.status, p.ruang,
                         ps.nama as nama_pasien, ps.no_rm,
                         d.nama as nama_dokter, d.poli
                  from pendaftaran p
                  join pasien ps on ps.id = p.pasien_id
                  left join dokter d on d.id = p.dokter_id
                  where p.tanggal = current_date
                  order by p.jam asc`
      ),
    DEMO_PENDAFTARAN
  );
}

export async function getRingkasan(): Promise<Ringkasan> {
  return panggil<Ringkasan>(async (sql) => {
    const rows = await ambil<Record<string, number>>(sql`select
      (select count(*) from pasien)::int as pasien,
      (select count(*) from pendaftaran where tanggal = current_date)::int as hari_ini,
      (select count(*) from pendaftaran where status = 'Rawat Inap')::int as rawat_inap,
      (select count(*) from dokter where aktif = true)::int as dokter`);
    const r = rows[0];
    return {
      pasien: Number(r.pasien),
      hariIni: Number(r.hari_ini),
      rawatInap: Number(r.rawat_inap),
      dokter: Number(r.dokter),
    };
  }, DEMO_RINGKASAN);
}

export type InputPendaftaran = {
  nama: string;
  nik?: string;
  telepon: string;
  jenis_kelamin: string;
  tgl_lahir: string;
  alamat?: string;
  no_rm?: string;
  dokter_id: number;
  jenis_layanan: string;
  keluhan: string;
};

export type HasilPendaftaran = {
  ok: boolean;
  kode?: string;
  no_rm?: string;
  pesan?: string;
  modeDemo?: boolean;
};

export async function buatPendaftaran(
  input: InputPendaftaran
): Promise<HasilPendaftaran> {
  const sql = getSql();
  if (!sql) {
    return {
      ok: true,
      kode: "RJ-DEMO-001",
      no_rm: input.no_rm || "RM-DEMO-0001",
      pesan:
        "Database belum terhubung pada lingkungan ini, nomor pendaftaran hanya contoh.",
      modeDemo: true,
    };
  }

  try {
    let pasienId: number | null = null;
    let noRm = input.no_rm?.trim() || "";

    if (noRm) {
      const ketemu = await ambil<{ id: number }>(sql`select id from pasien where no_rm = ${noRm} limit 1`);
      if (ketemu[0]) pasienId = Number(ketemu[0].id);
    }

    if (!pasienId) {
      if (!noRm) {
        const jumlah = await ambil<{ c: number }>(sql`select count(*)::int as c from pasien`);
        const urutan = Number(jumlah[0]?.c ?? 0) + 1;
        noRm = `RM-${new Date().getFullYear()}-${String(urutan).padStart(4, "0")}`;
      }
      const baru = await ambil<{ id: number }>(sql`insert into pasien (no_rm, nama, nik, jenis_kelamin, tgl_lahir, telepon, alamat)
        values (${noRm}, ${input.nama}, ${input.nik || null}, ${input.jenis_kelamin},
                ${input.tgl_lahir || null}, ${input.telepon}, ${input.alamat || null})
        returning id`);
      pasienId = Number(baru[0].id);
    }

    const jumlahHariIni = await ambil<{ c: number }>(sql`select count(*)::int as c from pendaftaran where tanggal = current_date`);
    const urutan = Number(jumlahHariIni[0]?.c ?? 0) + 1;
    const prefix =
      input.jenis_layanan === "Rawat Inap"
        ? "RI"
        : input.jenis_layanan === "IGD"
          ? "IG"
          : "RJ";
    const sekarang = new Date();
    const kode = `${prefix}-${String(sekarang.getMonth() + 1).padStart(2, "0")}${String(
      sekarang.getDate()
    ).padStart(2, "0")}-${String(urutan).padStart(3, "0")}`;

    await sql`insert into pendaftaran (kode, pasien_id, dokter_id, tanggal, jam, jenis_layanan, keluhan, status, ruang)
      values (${kode}, ${pasienId}, ${input.dokter_id}, current_date, ${jamSekarang()},
              ${input.jenis_layanan}, ${input.keluhan}, 'Menunggu', null)`;

    return { ok: true, kode, no_rm: noRm };
  } catch (err) {
    console.error("[pendaftaran] gagal:", err instanceof Error ? err.message : err);
    return {
      ok: false,
      pesan: "Pendaftaran belum bisa disimpan. Coba lagi sebentar lagi.",
    };
  }
}

export async function ubahStatusPendaftaran(id: number, status: string) {
  return panggil<boolean>(async (sql) => {
    await sql`update pendaftaran set status = ${status} where id = ${id}`;
    return true;
  }, false);
}

export type InputRekamMedis = {
  pasien_id: number;
  dokter_id: number;
  jenis: string;
  keluhan: string;
  diagnosis: string;
  tindakan: string;
  resep: string;
  tekanan_darah: string;
  suhu: string;
  nadi: string;
  berat: string;
  tinggi: string;
};

export async function simpanRekamMedis(
  input: InputRekamMedis
): Promise<{ ok: boolean; pesan?: string }> {
  const sql = getSql();
  if (!sql) return { ok: false, pesan: "Database belum terhubung." };
  try {
    await sql`insert into rekam_medis (pasien_id, dokter_id, jenis, keluhan, diagnosis, tindakan, resep,
        tekanan_darah, suhu, nadi, berat, tinggi)
      values (${input.pasien_id}, ${input.dokter_id}, ${input.jenis}, ${input.keluhan}, ${input.diagnosis},
              ${input.tindakan}, ${input.resep}, ${input.tekanan_darah},
              ${input.suhu ? Number(input.suhu) : null}, ${input.nadi ? Number(input.nadi) : null},
              ${input.berat ? Number(input.berat) : null}, ${input.tinggi ? Number(input.tinggi) : null})`;
    return { ok: true };
  } catch (err) {
    console.error("[rekam medis] gagal:", err instanceof Error ? err.message : err);
    return { ok: false, pesan: "Rekam medis gagal disimpan." };
  }
}

export function dokterPraktikHariIni(dokter: Dokter[], hari: string): Dokter[] {
  return dokter.filter(
    (d) => d.jadwal === "Setiap hari" || d.jadwal.includes(hari)
  );
}
