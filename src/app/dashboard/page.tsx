import Link from "next/link";
import { StatusPill } from "@/components/status-pill";
import { getPendaftaranHariIni, getRingkasan } from "@/lib/data";
import { namaHari, tanggalPanjang } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function RingkasanDashboard() {
  const [ringkasan, pendaftaran] = await Promise.all([
    getRingkasan(),
    getPendaftaranHariIni(),
  ]);

  const menunggu = pendaftaran.filter((p) => p.status === "Menunggu").length;
  const kartu = [
    { label: "Pendaftaran hari ini", nilai: ringkasan.hariIni, catatan: `${menunggu} menunggu dipanggil` },
    { label: "Pasien terdaftar", nilai: ringkasan.pasien, catatan: "Total rekam medis aktif" },
    { label: "Rawat inap aktif", nilai: ringkasan.rawatInap, catatan: "Pasien masih di ruang rawat" },
    { label: "Dokter aktif", nilai: ringkasan.dokter, catatan: "Terjadwal di seluruh poli" },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="label">Ringkasan</p>
          <h1 className="mt-2 text-2xl font-semibold text-ink">Papan hari ini</h1>
          <p className="mt-1 text-sm text-ink-2">
            {namaHari()}, {tanggalPanjang(new Date())}
          </p>
        </div>
        <Link href="/dashboard/pendaftaran" className="btn btn-outline text-sm">
          Kelola pendaftaran
        </Link>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kartu.map((k) => (
          <div key={k.label} className="card px-5 py-4">
            <dt className="label">{k.label}</dt>
            <dd className="num mt-2 text-4xl font-medium text-ink">{k.nilai}</dd>
            <p className="mt-1 text-xs text-ink-3">{k.catatan}</p>
          </div>
        ))}
      </dl>

      <section className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold text-ink">Antrean pendaftaran</h2>
          <p className="text-xs text-ink-3">Urut jam kedatangan</p>
        </div>

        {pendaftaran.length === 0 ? (
          <div className="card mt-3 px-5 py-10 text-center">
            <p className="text-sm font-medium text-ink">Belum ada pendaftaran hari ini.</p>
            <p className="mt-1 text-sm text-ink-2">
              Pendaftaran baru dari formulir publik akan muncul di sini.
            </p>
            <Link href="/daftar" className="btn btn-outline mt-5 text-sm">
              Buka formulir pendaftaran
            </Link>
          </div>
        ) : (
          <div className="card mt-3 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-elevated">
                  <th className="table-head px-4 py-3 font-normal">Kode</th>
                  <th className="table-head px-4 py-3 font-normal">Jam</th>
                  <th className="table-head px-4 py-3 font-normal">Pasien</th>
                  <th className="table-head px-4 py-3 font-normal">Poli</th>
                  <th className="table-head px-4 py-3 font-normal">Jenis</th>
                  <th className="table-head px-4 py-3 font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {pendaftaran.map((p) => (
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
                    <td className="px-4 py-3 text-sm text-ink-2">{p.poli ?? "-"}</td>
                    <td className="px-4 py-3 text-sm text-ink-2">{p.jenis_layanan}</td>
                    <td className="px-4 py-3">
                      <StatusPill status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
