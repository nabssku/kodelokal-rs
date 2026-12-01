import Link from "next/link";
import { notFound } from "next/navigation";
import { FormRekamMedis } from "@/components/form-rekam-medis";
import { getDokter, getPasien, getRekamMedis } from "@/lib/data";
import { tanggalJam, tanggalPanjang, umur } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function DetailPasien({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const nomor = Number(id);
  if (!Number.isInteger(nomor) || nomor <= 0) notFound();

  const [pasien, rekam, dokter] = await Promise.all([
    getPasien(nomor),
    getRekamMedis(nomor),
    getDokter(),
  ]);

  if (!pasien) notFound();

  const terakhir = rekam[0];

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/dashboard/pasien" className="text-sm text-ink-3 hover:text-brand-dark">
        Kembali ke data pasien
      </Link>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Rekam medis</p>
          <h1 className="mt-2 text-2xl font-semibold text-ink">{pasien.nama}</h1>
          <p className="num mt-1 text-sm text-ink-2">
            {pasien.no_rm} · {umur(pasien.tgl_lahir)} ·{" "}
            {pasien.jenis_kelamin === "P" ? "Perempuan" : "Laki-laki"}
          </p>
        </div>
        <FormRekamMedis pasienId={pasien.id} dokter={dokter} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="text-lg font-semibold text-ink">Riwayat pemeriksaan</h2>
          {rekam.length === 0 ? (
            <div className="card mt-3 px-5 py-10 text-center">
              <p className="text-sm font-medium text-ink">Belum ada catatan pemeriksaan.</p>
              <p className="mt-1 text-sm text-ink-2">
                Catatan pertama bisa ditambahkan lewat tombol di atas.
              </p>
            </div>
          ) : (
            <ol className="mt-3 space-y-4">
              {rekam.map((r) => (
                <li key={r.id} className="card p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-ink">{r.diagnosis ?? "Tanpa diagnosis"}</p>
                      <p className="mt-0.5 text-xs text-ink-3">
                        {r.nama_dokter ?? "Dokter tidak tercatat"} · {r.poli ?? r.jenis}
                      </p>
                    </div>
                    <span className="num text-xs text-ink-3">{tanggalJam(r.tanggal)}</span>
                  </div>

                  <dl className="mt-4 grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="label">Keluhan</dt>
                      <dd className="mt-1 text-ink-2">{r.keluhan || "-"}</dd>
                    </div>
                    <div>
                      <dt className="label">Tindakan</dt>
                      <dd className="mt-1 text-ink-2">{r.tindakan || "-"}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="label">Resep</dt>
                      <dd className="mt-1 text-ink-2">{r.resep || "-"}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-3 text-xs">
                    <span className="text-ink-3">
                      Tekanan darah <span className="num text-ink-2">{r.tekanan_darah ?? "-"}</span>
                    </span>
                    <span className="text-ink-3">
                      Suhu <span className="num text-ink-2">{r.suhu ?? "-"}</span>
                    </span>
                    <span className="text-ink-3">
                      Nadi <span className="num text-ink-2">{r.nadi ?? "-"}</span>
                    </span>
                    <span className="text-ink-3">
                      BB <span className="num text-ink-2">{r.berat ?? "-"}</span>
                    </span>
                    <span className="text-ink-3">
                      TB <span className="num text-ink-2">{r.tinggi ?? "-"}</span>
                    </span>
                    <span className="text-ink-3">
                      Jenis <span className="text-ink-2">{r.jenis}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>

        <aside className="lg:col-span-4">
          <div className="card p-5">
            <p className="label">Identitas</p>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-ink-3">Nomor rekam medis</dt>
                <dd className="num text-ink">{pasien.no_rm}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-3">NIK</dt>
                <dd className="num text-ink">{pasien.nik ?? "-"}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-3">Tanggal lahir</dt>
                <dd className="text-ink">{tanggalPanjang(pasien.tgl_lahir)}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-3">Telepon</dt>
                <dd className="num text-ink">{pasien.telepon ?? "-"}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-3">Alamat</dt>
                <dd className="text-ink">{pasien.alamat ?? "-"}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-3">Golongan darah</dt>
                <dd className="text-ink">{pasien.golongan_darah ?? "-"}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-3">Alergi</dt>
                <dd className="text-ink">{pasien.alergi ?? "-"}</dd>
              </div>
            </dl>
          </div>

          <div className="card mt-4 p-5">
            <p className="label">Tanda vital terakhir</p>
            {terakhir ? (
              <dl className="mt-3 grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-xs text-ink-3">Tekanan darah</dt>
                  <dd className="num text-lg text-ink">{terakhir.tekanan_darah ?? "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-3">Suhu</dt>
                  <dd className="num text-lg text-ink">{terakhir.suhu ?? "-"} °C</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-3">Nadi</dt>
                  <dd className="num text-lg text-ink">{terakhir.nadi ?? "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-3">Berat</dt>
                  <dd className="num text-lg text-ink">{terakhir.berat ?? "-"} kg</dd>
                </div>
              </dl>
            ) : (
              <p className="mt-3 text-sm text-ink-2">Belum ada pengukuran tercatat.</p>
            )}
            {terakhir ? (
              <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
                Diukur {tanggalJam(terakhir.tanggal)}
              </p>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}
