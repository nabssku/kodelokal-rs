import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  dokterPraktikHariIni,
  getDokter,
  getRingkasan,
} from "@/lib/data";
import { namaHari, tanggalPanjang } from "@/lib/format";

export const dynamic = "force-dynamic";

const ALUR = [
  {
    judul: "Pendaftaran",
    isi: "Petugas memasukkan identitas, keluhan awal, dan jenis layanan. Nomor rekam medis dibuat otomatis untuk pasien baru.",
  },
  {
    judul: "Pemeriksaan",
    isi: "Dokter membuka riwayat pasien, mencatat keluhan, diagnosis, tindakan, dan resep pada satu formulir.",
  },
  {
    judul: "Rawat jalan atau inap",
    isi: "Status kunjungan berubah sesuai hasil pemeriksaan. Pasien inap mendapat ruang dan tercatat di papan perawatan.",
  },
  {
    judul: "Rekap harian",
    isi: "Admin melihat jumlah kunjungan, pasien inap aktif, dan beban tiap poli tanpa perlu merekap ulang dari kertas.",
  },
];

export default async function Beranda() {
  const [dokter, ringkasan] = await Promise.all([getDokter(), getRingkasan()]);
  const hari = namaHari();
  const praktik = dokterPraktikHariIni(dokter, hari);

  const poli = Array.from(
    dokter.reduce((map, d) => {
      const isi = map.get(d.poli) ?? [];
      isi.push(d);
      map.set(d.poli, isi);
      return map;
    }, new Map<string, typeof dokter>())
  ).sort((a, b) => a[0].localeCompare(b[0]));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SIMRS Rekam",
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://rs.kodelokal.store",
    description:
      "Sistem informasi manajemen rumah sakit untuk pendaftaran pasien, jadwal poli, rekam medis ringkas, rawat jalan, dan rawat inap.",
    provider: {
      "@type": "Organization",
      name: "KodeLokal",
      url: "https://kodelokal.store",
    },
    offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="konten" className="flex-1">
        <section className="border-b border-line bg-surface">
          <div className="wrap grid gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="reveal lg:col-span-7">
              <p className="label">SIM rumah sakit · KodeLokal</p>
              <h1 className="mt-4 max-w-[20ch] text-[2.05rem] font-semibold leading-[1.08] text-ink sm:text-[2.75rem] lg:text-[3.4rem]">
                Pendaftaran, rekam medis, dan jadwal poli dalam satu alur.
              </h1>
              <p className="mt-5 max-w-[54ch] text-[1.0625rem] leading-relaxed text-ink-2">
                Petugas mendaftarkan kunjungan, dokter membaca riwayat pasien,
                admin memantau rawat jalan dan rawat inap. Setiap perubahan
                tercatat pada satu tempat, bukan di berkas yang berpindah tangan.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/daftar" className="btn btn-primary">
                  Daftar berobat
                </Link>
                <Link href="/jadwal" className="btn btn-outline">
                  Lihat jadwal poli
                </Link>
              </div>
              <dl className="mt-12 grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-7 sm:grid-cols-3">
                <div>
                  <dt className="label">Poli</dt>
                  <dd className="num mt-1 text-3xl font-medium text-ink">{poli.length}</dd>
                </div>
                <div>
                  <dt className="label">Dokter aktif</dt>
                  <dd className="num mt-1 text-3xl font-medium text-ink">{ringkasan.dokter}</dd>
                </div>
                <div>
                  <dt className="label">Daftar hari ini</dt>
                  <dd className="num mt-1 text-3xl font-medium text-ink">{ringkasan.hariIni}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="card overflow-hidden">
                <div className="flex items-baseline justify-between gap-4 border-b border-line bg-elevated px-5 py-4">
                  <div>
                    <p className="label">Jadwal hari ini</p>
                    <p className="mt-1 text-sm font-medium text-ink">
                      {hari}, {tanggalPanjang(new Date())}
                    </p>
                  </div>
                  <span className="num text-xs text-ink-3">{praktik.length} dokter</span>
                </div>
                {praktik.length === 0 ? (
                  <div className="px-5 py-10">
                    <p className="text-sm font-medium text-ink">
                      Tidak ada poli buka hari ini.
                    </p>
                    <p className="mt-1 text-sm text-ink-2">
                      Instalasi Gawat Darurat tetap melayani 24 jam. Jadwal poli
                      bisa dilihat pada halaman jadwal.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-line">
                    {praktik.slice(0, 6).map((d) => (
                      <li key={d.id} className="flex gap-4 px-5 py-3.5">
                        <span className="num w-[86px] shrink-0 pt-0.5 text-xs text-ink-3">
                          {d.jam.split(" - ")[0]}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-ink">{d.nama}</p>
                          <p className="mt-0.5 text-xs text-ink-2">{d.poli}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="border-t border-line bg-surface px-5 py-3">
                  <Link
                    href="/jadwal"
                    className="text-sm font-medium text-brand-dark hover:underline"
                  >
                    Jadwal lengkap pekan ini
                  </Link>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-3">
                Data demo. Nama dokter dan pasien pada situs ini bukan data
                pasien sungguhan.
              </p>
            </div>
          </div>
        </section>

        <section className="wrap py-14 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label">01 / Layanan</p>
              <h2 className="mt-3 max-w-[30ch] text-2xl font-semibold text-ink sm:text-3xl">
                Poli yang bisa dituju pasien
              </h2>
            </div>
            <Link
              href="/layanan"
              className="text-sm font-medium text-brand-dark hover:underline"
            >
              Semua layanan
            </Link>
          </div>

          <ul className="mt-9 border-t border-line">
            {poli.map(([nama, daftar], index) => (
              <li key={nama} className="border-b border-line">
                <Link
                  href="/layanan"
                  className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 px-1 py-5 transition-colors hover:bg-elevated sm:gap-6"
                >
                  <span className="num text-xs text-ink-3">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-[1.0625rem] font-medium text-ink">{nama}</span>
                    <span className="mt-1 block text-sm text-ink-2">
                      {Array.from(new Set(daftar.map((d) => d.spesialis))).join(", ")}
                    </span>
                  </span>
                  <span className="num text-xs text-ink-3">
                    {daftar.length} dokter
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-line bg-elevated">
          <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-4">
              <p className="label">02 / Alur</p>
              <h2 className="mt-3 text-2xl font-semibold text-ink sm:text-3xl">
                Satu kunjungan, empat titik catat
              </h2>
              <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-ink-2">
                Alur ini mengikuti pekerjaan nyata di rumah sakit: pendaftaran di
                depan, pemeriksaan di poli, keputusan rawat, lalu rekap.
              </p>
            </div>
            <ol className="lg:col-span-8">
              {ALUR.map((langkah, index) => (
                <li
                  key={langkah.judul}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line-strong py-6 first:border-t-0 first:pt-0 sm:grid-cols-[3.5rem_1fr]"
                >
                  <span className="num text-sm text-brand-dark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.0625rem] font-semibold text-ink">
                      {langkah.judul}
                    </h3>
                    <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-ink-2">
                      {langkah.isi}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap py-14 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label">03 / Dokter</p>
              <h2 className="mt-3 text-2xl font-semibold text-ink sm:text-3xl">
                Dokter dan jadwal praktik
              </h2>
            </div>
            <Link
              href="/dokter"
              className="text-sm font-medium text-brand-dark hover:underline"
            >
              Direktori dokter
            </Link>
          </div>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line-strong">
                  <th className="table-head py-3 pr-4 font-normal">Dokter</th>
                  <th className="table-head py-3 pr-4 font-normal">Spesialisasi</th>
                  <th className="table-head py-3 pr-4 font-normal">Hari</th>
                  <th className="table-head py-3 font-normal">Jam</th>
                </tr>
              </thead>
              <tbody>
                {dokter.map((d) => (
                  <tr key={d.id} className="border-b border-line align-top">
                    <td className="py-4 pr-4">
                      <span className="block text-sm font-medium text-ink">{d.nama}</span>
                      <span className="mt-0.5 block text-xs text-ink-3">{d.poli}</span>
                    </td>
                    <td className="py-4 pr-4 text-sm text-ink-2">{d.spesialis}</td>
                    <td className="py-4 pr-4 text-sm text-ink-2">{d.jadwal}</td>
                    <td className="num py-4 text-sm text-ink-2">{d.jam}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-navy text-white">
          <div className="wrap flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
            <div>
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#94c5eb]">
                Pendaftaran pasien
              </p>
              <h2 className="mt-3 max-w-[26ch] text-2xl font-semibold sm:text-[2rem]">
                Daftar sekarang, nomor keluar langsung.
              </h2>
              <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#c9dcec]">
                Isi identitas dan pilih poli. Petugas di loket menerima data yang
                sama, tanpa menulis ulang.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/daftar" className="btn btn-primary">
                Formulir pendaftaran
              </Link>
              <Link
                href="/dashboard"
                className="btn border border-white/30 text-white hover:bg-white/10"
              >
                Masuk petugas
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
