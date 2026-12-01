import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getDokter } from "@/lib/data";
import { namaHari, tanggalPanjang } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Jadwal poli",
  description:
    "Jadwal praktik dokter per hari untuk seluruh poli di SIMRS Rekam, dari Senin sampai Minggu.",
  alternates: { canonical: "/jadwal" },
};

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

export default async function HalamanJadwal() {
  const dokter = await getDokter();
  const hariIni = namaHari();
  const praktikHariIni = dokter.filter(
    (d) => d.jadwal === "Setiap hari" || d.jadwal.includes(hariIni)
  );

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="konten" className="flex-1">
        <div className="border-b border-line bg-surface">
          <div className="wrap py-12 lg:py-16">
            <p className="label">Jadwal pekan ini</p>
            <h1 className="mt-3 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.6rem]">
              Jam praktik tiap poli
            </h1>
            <p className="mt-4 max-w-[58ch] text-[1.0625rem] leading-relaxed text-ink-2">
              Hari ini {hariIni}, {tanggalPanjang(new Date())}. Ada{" "}
              {praktikHariIni.length} dokter yang membuka praktik.
            </p>
          </div>
        </div>

        <div className="wrap py-12 lg:py-16">
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between gap-4 border-b border-line bg-elevated px-5 py-3.5">
              <p className="label">Matriks jadwal</p>
              <p className="text-xs text-ink-3">Tanda ● berarti dokter praktik</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-line">
                    <th className="table-head sticky left-0 bg-surface px-5 py-3 font-normal">
                      Dokter
                    </th>
                    {HARI.map((h) => (
                      <th
                        key={h}
                        className={`table-head px-2 py-3 text-center font-normal ${
                          h === hariIni ? "text-brand-dark" : ""
                        }`}
                      >
                        {h.slice(0, 3)}
                      </th>
                    ))}
                    <th className="table-head px-4 py-3 font-normal">Jam</th>
                  </tr>
                </thead>
                <tbody>
                  {dokter.map((d) => (
                    <tr key={d.id} className="border-b border-line last:border-b-0">
                      <td className="sticky left-0 bg-surface px-5 py-4">
                        <span className="block text-sm font-medium text-ink">{d.nama}</span>
                        <span className="mt-0.5 block text-xs text-ink-3">{d.poli}</span>
                      </td>
                      {HARI.map((h) => {
                        const buka =
                          d.jadwal === "Setiap hari" || d.jadwal.includes(h);
                        return (
                          <td
                            key={h}
                            className={`px-2 py-4 text-center ${
                              h === hariIni ? "bg-elevated" : ""
                            }`}
                          >
                            {buka ? (
                              <span
                                className="inline-block h-2 w-2 rounded-full bg-brand"
                                aria-label={`Praktik hari ${h}`}
                              />
                            ) : (
                              <span className="inline-block h-2 w-2 rounded-full bg-line" aria-hidden="true" />
                            )}
                          </td>
                        );
                      })}
                      <td className="num whitespace-nowrap px-4 py-4 text-xs text-ink-2">
                        {d.jam}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-surface p-6">
              <p className="label">Buka hari ini</p>
              {praktikHariIni.length === 0 ? (
                <p className="mt-3 text-sm text-ink-2">
                  Tidak ada poli yang buka. IGD tetap melayani 24 jam.
                </p>
              ) : (
                <ul className="mt-3 space-y-2 text-sm text-ink-2">
                  {praktikHariIni.map((d) => (
                    <li key={d.id} className="flex justify-between gap-3">
                      <span>{d.poli}</span>
                      <span className="num text-xs text-ink-3">{d.jam.split(" - ")[0]}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="rounded-lg border border-line bg-elevated p-6">
              <p className="label">Sebelum datang</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                Daftar lebih dulu supaya nomor rekam medis dan poli tujuan sudah
                siap saat sampai di loket. Bawa kartu identitas untuk verifikasi
                data.
              </p>
              <Link href="/daftar" className="btn btn-primary mt-5 text-sm">
                Isi formulir pendaftaran
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
