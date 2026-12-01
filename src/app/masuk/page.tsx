import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Masuk petugas",
  description:
    "Halaman masuk petugas SIMRS Rekam. Autentikasi memakai SSO KodeLokal dengan peran aplikasi.",
  robots: { index: false, follow: false },
};

export default async function HalamanMasuk({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const alasan = typeof params.alasan === "string" ? params.alasan : "";
  const ssoTerdaftar = Boolean(process.env.SSO_CLIENT_ID);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="konten" className="flex-1">
        <div className="wrap flex max-w-xl flex-col py-16 lg:py-24">
          <p className="label">Area petugas</p>
          <h1 className="mt-3 text-[2rem] font-semibold leading-tight text-ink sm:text-[2.4rem]">
            Masuk ke dashboard
          </h1>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">
            Dashboard pendaftaran, data pasien, rekam medis, dan jadwal dokter
            hanya untuk petugas yang sudah terautentikasi lewat SSO KodeLokal.
          </p>

          <div className="card mt-8 p-6">
            {ssoTerdaftar ? (
              <>
                <p className="text-sm text-ink-2">
                  Kamu akan diarahkan ke auth.kodelokal.store untuk memilih akun.
                </p>
                <a
                  href="/api/auth/login?returnTo=/dashboard"
                  className="btn btn-primary mt-5 w-full"
                >
                  Masuk dengan SSO KodeLokal
                </a>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-ink">
                  SSO: kode siap, client app belum terdaftar.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">
                  Integrasi OAuth 2.1 + PKCE sudah terpasang. Halaman ini menunggu
                  <span className="num"> SSO_CLIENT_ID </span>
                  dan <span className="num">SSO_CLIENT_SECRET</span> dari admin SSO
                  KodeLokal. Selama belum ada, dashboard bisa dibuka dengan mode
                  demo di bawah.
                </p>
                {alasan === "sso-belum-terdaftar" ? (
                  <p className="mt-4 rounded-md border border-amber/50 bg-amber/10 px-3 py-2 text-xs text-[#7a4c00]">
                    Permintaan masuk diteruskan ke halaman ini karena client SSO
                    belum terdaftar. Tidak ada kredensial yang dikarang.
                  </p>
                ) : null}
                <a href="/api/auth/demo?returnTo=/dashboard" className="btn btn-solid mt-5 w-full">
                  Masuk mode demo
                </a>
                <p className="mt-3 text-xs leading-relaxed text-ink-3">
                  Mode demo hanya aktif saat client SSO belum diisi. Begitu
                  kredensial SSO terpasang, tombol ini otomatis menolak dan
                  dashboard kembali sepenuhnya di balik SSO.
                </p>
              </>
            )}
            <Link
              href="/"
              className="mt-6 inline-block text-sm font-medium text-brand-dark hover:underline"
            >
              Kembali ke beranda
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
