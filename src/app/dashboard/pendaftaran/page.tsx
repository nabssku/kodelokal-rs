import Link from "next/link";
import { AksiStatus } from "@/components/aksi-status";
import { getPendaftaranHariIni } from "@/lib/data";
import { namaHari, tanggalPanjang } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HalamanPendaftaran() {
  const daftar = await getPendaftaranHariIni();
  const hitung = (status: string) => daftar.filter((p) => p.status === status).length;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="label">Pendaftaran</p>
          <h1 className="mt-2 text-2xl font-semibold text-ink">Kunjungan hari ini</h1>
          <p className="mt-1 text-sm text-ink-2">
            {namaHari()}, {tanggalPanjang(new Date())} · {daftar.length} kunjungan tercatat
          </p>
        </div>
        <Link href="/daftar" className="btn btn-outline text-sm">
          Pendaftaran baru
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {["Menunggu", "Diperiksa", "Rawat Inap", "Selesai", "Batal"].map((s) => (
          <span
            key={s}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-2"
          >
            {s}
            <span className="num font-medium text-ink">{hitung(s)}</span>
          </span>
        ))}
      </div>

      {daftar.length === 0 ? (
        <div className="card mt-6 px-5 py-12 text-center">
          <p className="text-sm font-medium text-ink">Belum ada pendaftaran hari ini.</p>
          <p className="mt-1 text-sm text-ink-2">
            Kunjungan yang masuk lewat formulir publik atau loket akan tampil di
            sini beserta status penanganannya.
          </p>
          <Link href="/daftar" className="btn btn-primary mt-5 text-sm">
            Buat pendaftaran
          </Link>
        </div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-elevated">
                <th className="table-head px-4 py-3 font-normal">Kode</th>
                <th className="table-head px-4 py-3 font-normal">Jam</th>
                <th className="table-head px-4 py-3 font-normal">Pasien</th>
                <th className="table-head px-4 py-3 font-normal">Dokter</th>
                <th className="table-head px-4 py-3 font-normal">Layanan</th>
                <th className="table-head px-4 py-3 font-normal">Ruang</th>
                <th className="table-head px-4 py-3 font-normal">Status</th>
              </tr>
            </thead>
            <tbody>
              {daftar.map((p) => (
                <tr key={p.id} className="border-b border-line last:border-b-0">
                  <td className="num px-4 py-3 text-xs text-ink-2">{p.kode}</td>
                  <td className="num px-4 py-3 text-xs text-ink-2">{p.jam}</td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/dashboard/pasien/${p.pasien_id}`}
                      className="text-sm font-medium text-ink hover:text-brand-dark hover:underline"
                    >
                      {p.nama_pasien}
                    </Link>
                    <span className="num mt-0.5 block text-xs text-ink-3">{p.no_rm}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-ink-2">
                    {p.nama_dokter ?? "-"}
                    {p.poli ? <span className="mt-0.5 block text-xs text-ink-3">{p.poli}</span> : null}
                  </td>
                  <td className="px-4 py-3 text-sm text-ink-2">{p.jenis_layanan}</td>
                  <td className="px-4 py-3 text-sm text-ink-2">{p.ruang ?? "-"}</td>
                  <td className="px-4 py-3">
                    <AksiStatus id={p.id} status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-6 rounded-lg border border-line bg-elevated px-5 py-4 text-sm text-ink-2">
        <p className="font-medium text-ink">Catatan rawat inap</p>
        <p className="mt-1 leading-relaxed">
          Pasien dengan status rawat inap tetap muncul di papan ini sampai status
          diubah menjadi selesai. Ruang perawatan diisi manual oleh petugas loket.
        </p>
      </div>
    </div>
  );
}
