import Image from "next/image";
import Link from "next/link";

const nav = [
  { href: "/layanan", label: "Layanan" },
  { href: "/dokter", label: "Dokter" },
  { href: "/jadwal", label: "Jadwal" },
  { href: "/daftar", label: "Pendaftaran" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="SIMRS Rekam, beranda">
          <Image
            src="/brand/logo-full-light.png"
            alt="KodeLokal"
            width={931}
            height={358}
            priority
            className="h-7 w-auto"
          />
          <span className="hidden h-5 w-px bg-line-strong sm:block" aria-hidden="true" />
          <span className="hidden text-[0.8125rem] font-medium tracking-tight text-ink-2 sm:block">
            SIMRS Rekam
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-2 transition-colors hover:text-brand-dark"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/dashboard" className="btn btn-ghost hidden text-sm sm:inline-flex">
            Masuk petugas
          </Link>
          <Link href="/daftar" className="btn btn-primary text-sm">
            Daftar berobat
          </Link>
          <details className="relative md:hidden">
            <summary className="btn btn-outline list-none px-3 text-sm" aria-label="Buka menu">
              Menu
            </summary>
            <div className="absolute right-0 top-full z-20 mt-2 w-48 rounded-lg border border-line bg-surface p-2 shadow-lg">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-md px-3 py-2 text-sm text-ink-2 hover:bg-elevated hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/dashboard"
                className="block rounded-md px-3 py-2 text-sm text-ink-2 hover:bg-elevated hover:text-ink"
              >
                Masuk petugas
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
