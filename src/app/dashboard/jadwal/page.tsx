import { getDokter } from "@/lib/data";
import { namaHari } from "@/lib/format";

export const dynamic = "force-dynamic";

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

export default async function JadwalDashboard() {
  const dokter = await getDokter();
  const hariIni = namaHari();

  return (
    <div className="mx-auto max-w-6xl">
      <p className="label">Jadwal</p>
      <h1 className="mt-2 text-2xl font-semibold text-ink">Jadwal dokter</h1>
      <p className="mt-1 text-sm text-ink-2">
        Kuota adalah jumlah pasien maksimum per hari praktik. Hari ini {hariIni}.
      </p>

      <div className="card mt-6 overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-elevated">
              <th className="table-head px-4 py-3 font-normal">Dokter</th>
              <th className="table-head px-4 py-3 font-normal">Spesialisasi</th>
              <th className="table-head px-4 py-3 font-normal">Poli</th>
              <th className="table-head px-4 py-3 font-normal">Hari</th>
              <th className="table-head px-4 py-3 font-normal">Jam</th>
              <th className="table-head px-4 py-3 font-normal">Kuota</th>
            </tr>
          </thead>
          <tbody>
            {dokter.map((d) => {
              const praktik = d.jadwal === "Setiap hari" || d.jadwal.includes(hariIni);
              return (
                <tr key={d.id} className="border-b border-line last:border-b-0">
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium text-ink">{d.nama}</span>
                    {praktik ? (
                      <span className="ml-2 inline-flex rounded-full bg-brand/10 px-2 py-0.5 text-[0.625rem] font-medium text-brand-dark">
                        praktik hari ini
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-sm text-ink-2">{d.spesialis}</td>
                  <td className="px-4 py-3 text-sm text-ink-2">{d.poli}</td>
                  <td className="px-4 py-3 text-sm text-ink-2">{d.jadwal}</td>
                  <td className="num px-4 py-3 text-xs text-ink-2">{d.jam}</td>
                  <td className="num px-4 py-3 text-xs text-ink-2">{d.kuota}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-7">
        {HARI.map((h) => {
          const jumlah = dokter.filter(
            (d) => d.jadwal === "Setiap hari" || d.jadwal.includes(h)
          ).length;
          return (
            <div
              key={h}
              className={`rounded-lg border px-3 py-3 ${
                h === hariIni ? "border-brand/40 bg-brand/8" : "border-line bg-surface"
              }`}
            >
              <p className="text-xs text-ink-3">{h}</p>
              <p className="num mt-1 text-xl font-medium text-ink">{jumlah}</p>
              <p className="text-[0.6875rem] text-ink-3">dokter</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
