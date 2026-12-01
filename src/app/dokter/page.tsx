import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getDokter } from "@/lib/data";
import { inisial } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Direktori dokter",
  description:
    "Direktori dokter SIMRS Rekam beserta spesialisasi, poli, hari praktik, dan jam layanan.",
  alternates: { canonical: "/dokter" },
};

export default async function HalamanDokter() {
  const dokter = await getDokter();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Direktori dokter SIMRS Rekam",
    itemListElement: dokter.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Physician",
        name: d.nama,
        medicalSpecialty: d.spesialis,
        worksFor: { "@type": "MedicalOrganization", name: "RS Rekam (data demo)" },
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="konten" className="flex-1">
        <div className="border-b border-line bg-surface">
          <div className="wrap py-12 lg:py-16">
            <p className="label">Direktori</p>
            <h1 className="mt-3 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.6rem]">
              Dokter dan jam praktik
            </h1>
            <p className="mt-4 max-w-[58ch] text-[1.0625rem] leading-relaxed text-ink-2">
              Pilih dokter sesuai kebutuhan, lalu daftar pada jam praktiknya.
              Nomor surat tanda registrasi dicantumkan supaya pasien bisa
              memeriksa izin praktik.
            </p>
          </div>
        </div>

        <div className="wrap py-12 lg:py-16">
          <ul className="grid gap-4 md:grid-cols-2">
            {dokter.map((d) => (
              <li key={d.id} className="card flex gap-4 p-5">
                <span
                  aria-hidden="true"
                  className="num flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line-strong bg-subtle text-sm font-medium text-brand-dark"
                >
                  {inisial(d.nama)}
                </span>
                <div className="min-w-0">
                  <h2 className="text-[0.9375rem] font-semibold text-ink">{d.nama}</h2>
                  <p className="mt-0.5 text-sm text-ink-2">{d.spesialis}</p>
                  <dl className="mt-3 space-y-1 text-xs">
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 text-ink-3">Poli</dt>
                      <dd className="text-ink-2">{d.poli}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 text-ink-3">Hari</dt>
                      <dd className="text-ink-2">{d.jadwal}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 text-ink-3">Jam</dt>
                      <dd className="num text-ink-2">{d.jam}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 text-ink-3">STR</dt>
                      <dd className="num text-ink-2">{d.str_number ?? "Belum tercatat"}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs leading-relaxed text-ink-3">
            Data demo untuk portofolio KodeLokal. Nama, nomor STR, dan jadwal di
            halaman ini bukan tenaga medis sungguhan.
          </p>
        </div>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
