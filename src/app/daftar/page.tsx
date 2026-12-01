import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FormPendaftaran } from "@/components/form-pendaftaran";
import { getDokter } from "@/lib/data";
import { namaHari, tanggalPanjang } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pendaftaran pasien",
  description:
    "Formulir pendaftaran pasien SIMRS Rekam: isi identitas, pilih poli dan dokter, lalu terima nomor pendaftaran serta nomor rekam medis.",
  alternates: { canonical: "/daftar" },
};

export default async function HalamanDaftar() {
  const dokter = await getDokter();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="konten" className="flex-1">
        <div className="border-b border-line bg-surface">
          <div className="wrap py-10 lg:py-14">
            <p className="label">Pendaftaran</p>
            <h1 className="mt-3 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.4rem]">
              Daftar berobat
            </h1>
            <p className="mt-4 max-w-[58ch] text-[1.0625rem] leading-relaxed text-ink-2">
              Isi data pasien dan pilih dokter tujuan. Nomor pendaftaran keluar
              langsung setelah formulir dikirim, lalu tunjukkan di loket.
            </p>
          </div>
        </div>

        <div className="wrap grid gap-8 py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
          <div className="lg:col-span-8">
            <FormPendaftaran dokter={dokter} />
          </div>
          <aside className="lg:col-span-4">
            <div className="card p-5">
              <p className="label">Jam loket</p>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-2">Senin sampai Jumat</dt>
                  <dd className="num text-ink">06.30 - 20.00</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-2">Sabtu</dt>
                  <dd className="num text-ink">07.00 - 14.00</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-2">Minggu dan libur</dt>
                  <dd className="num text-ink">IGD 24 jam</dd>
                </div>
              </dl>
              <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
                Hari ini {namaHari()}, {tanggalPanjang(new Date())}.
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-line bg-elevated p-5">
              <p className="label">Yang perlu dibawa</p>
              <ul className="mt-3 space-y-2 text-sm text-ink-2">
                <li>Kartu identitas asli.</li>
                <li>Kartu rekam medis lama bila pernah berobat di sini.</li>
                <li>Surat rujukan untuk pasien rawat inap.</li>
                <li>Kartu asuransi bila menggunakan penjamin.</li>
              </ul>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink-3">
              Sudah pernah berobat? Masukkan nomor rekam medis lama supaya data
              tidak terduplikasi. Nomor boleh dikosongkan untuk pasien baru.
            </p>
            <Link
              href="/layanan"
              className="mt-4 inline-block text-sm font-medium text-brand-dark hover:underline"
            >
              Lihat daftar poli dan dokter
            </Link>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
