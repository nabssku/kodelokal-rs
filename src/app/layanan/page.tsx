import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getDokter } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Layanan dan poli",
  description:
    "Daftar poli, spesialisasi, dan dokter yang melayani di SIMRS Rekam: penyakit dalam, anak, kandungan, jantung, mata, gigi, saraf, dan IGD.",
  alternates: { canonical: "/layanan" },
};

const CATATAN: Record<string, string> = {
  "Poli Penyakit Dalam":
    "Pemeriksaan penyakit kronis dan akut pada orang dewasa: lambung, ginjal, hati, dan metabolik.",
  "Poli Anak":
    "Pemeriksaan tumbuh kembang, imunisasi, dan penyakit infeksi pada pasien usia 0 sampai 18 tahun.",
  "Poli Kandungan":
    "Pemeriksaan kehamilan, keluarga berencana, dan keluhan ginekologi.",
  "Poli Jantung":
    "Evaluasi nyeri dada, hipertensi, gagal jantung, dan pemantauan pasca rawat inap.",
  "Poli Mata":
    "Pemeriksaan refraksi, keluhan penglihatan, dan skrining mata pada pasien diabetes.",
  "Poli Gigi":
    "Pemeriksaan gigi dan mulut, penambalan, pencabutan, serta edukasi kebersihan mulut.",
  "Poli Saraf":
    "Keluhan kesemutan, nyeri kepala, gangguan tidur, dan evaluasi neurologis dasar.",
  "Instalasi Gawat Darurat":
    "Pelayanan 24 jam untuk kondisi yang perlu penanganan segera.",
};

export default async function HalamanLayanan() {
  const dokter = await getDokter();
  const poli = Array.from(
    dokter.reduce((map, d) => {
      const isi = map.get(d.poli) ?? [];
      isi.push(d);
      map.set(d.poli, isi);
      return map;
    }, new Map<string, typeof dokter>())
  ).sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="konten" className="flex-1">
        <div className="border-b border-line bg-surface">
          <div className="wrap py-12 lg:py-16">
            <p className="label">Layanan</p>
            <h1 className="mt-3 max-w-[24ch] text-[2rem] font-semibold leading-tight text-ink sm:text-[2.6rem]">
              Poli dan instalasi yang menerima pasien
            </h1>
            <p className="mt-4 max-w-[60ch] text-[1.0625rem] leading-relaxed text-ink-2">
              Setiap poli punya jadwal tetap. Pasien bisa mendaftar lebih dulu
              lewat formulir, lalu datang sesuai jam praktik dokter yang dipilih.
            </p>
          </div>
        </div>

        <div className="wrap py-12 lg:py-16">
          <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {poli.map(([nama, daftar]) => (
              <li key={nama} className="bg-surface p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-lg font-semibold text-ink">{nama}</h2>
                  <span className="num shrink-0 text-xs text-ink-3">
                    {daftar.length} dokter
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">
                  {CATATAN[nama] ??
                    "Pemeriksaan oleh dokter spesialis sesuai jadwal poli."}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-4">
                  {daftar.map((d) => (
                    <li key={d.id} className="text-sm">
                      <span className="block font-medium text-ink">{d.nama}</span>
                      <span className="num mt-0.5 block text-xs text-ink-3">
                        {d.jadwal} · {d.jam}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4 rounded-lg border border-line bg-elevated px-6 py-5">
            <p className="text-sm text-ink-2">
              Butuh pemeriksaan di luar jadwal poli? Instalasi Gawat Darurat buka
              24 jam.
            </p>
            <Link href="/daftar" className="btn btn-primary ml-auto text-sm">
              Daftar sekarang
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
