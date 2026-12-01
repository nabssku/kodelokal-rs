import Link from "next/link";
import { getPasienList } from "@/lib/data";
import { tanggalPanjang, umur } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HalamanPasien({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const cari = typeof params.q === "string" ? params.q : "";
  const daftar = await getPasienList(cari);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Data pasien</p>
          <h1 className="mt-2 text-2xl font-semibold text-ink">Rekam medis pasien</h1>
          <p className="mt-1 text-sm text-ink-2">
            {daftar.length} pasien ditampilkan{cari ? ` untuk pencarian "${cari}"` : ""}.
          </p>
        </div>
        <form method="get" className="flex w-full max-w-sm items-center gap-2">
          <label htmlFor="q" className="sr-only">
            Cari pasien
          </label>
          <input
            id="q"
            name="q"
            defaultValue={cari}
            className="field"
            placeholder="Nama, nomor RM, atau telepon"
            type="search"
          />
          <button type="submit" className="btn btn-solid shrink-0 text-sm">
            Cari
          </button>
        </form>
      </div>

      {daftar.length === 0 ? (
        <div className="card mt-6 px-5 py-12 text-center">
          <p className="text-sm font-medium text-ink">
            {cari ? "Tidak ada pasien yang cocok." : "Belum ada data pasien."}
          </p>
          <p className="mt-1 text-sm text-ink-2">
            {cari
              ? "Coba kata kunci lain atau kosongkan pencarian."
              : "Pasien akan muncul setelah pendaftaran pertama dibuat."}
          </p>
          {cari ? (
            <Link href="/dashboard/pasien" className="btn btn-outline mt-5 text-sm">
              Tampilkan semua pasien
            </Link>
          ) : null}
        </div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-elevated">
                <th className="table-head px-4 py-3 font-normal">Nomor RM</th>
                <th className="table-head px-4 py-3 font-normal">Nama</th>
                <th className="table-head px-4 py-3 font-normal">Usia</th>
                <th className="table-head px-4 py-3 font-normal">Telepon</th>
                <th className="table-head px-4 py-3 font-normal">Gol. darah</th>
                <th className="table-head px-4 py-3 font-normal">Alergi</th>
              </tr>
            </thead>
            <tbody>
              {daftar.map((p) => (
                <tr key={p.id} className="border-b border-line last:border-b-0 hover:bg-elevated">
                  <td className="num px-4 py-3 text-xs text-ink-2">{p.no_rm}</td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/dashboard/pasien/${p.id}`}
                      className="text-sm font-medium text-ink hover:text-brand-dark hover:underline"
                    >
                      {p.nama}
                    </Link>
                    <span className="mt-0.5 block text-xs text-ink-3">
                      {p.jenis_kelamin === "P" ? "Perempuan" : "Laki-laki"} · lahir {tanggalPanjang(p.tgl_lahir)}
                    </span>
                  </td>
                  <td className="num px-4 py-3 text-xs text-ink-2">{umur(p.tgl_lahir)}</td>
                  <td className="num px-4 py-3 text-xs text-ink-2">{p.telepon ?? "-"}</td>
                  <td className="num px-4 py-3 text-xs text-ink-2">{p.golongan_darah ?? "-"}</td>
                  <td className="px-4 py-3 text-xs text-ink-2">{p.alergi ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
