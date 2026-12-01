import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DashboardNav } from "@/components/dashboard-nav";
import { SESSION_COOKIE_NAME, decryptSessionCookie } from "@/lib/session";
import { inisial } from "@/lib/format";

export const metadata: Metadata = {
  title: "Dashboard petugas",
  robots: { index: false, follow: false },
};

export default async function LayoutDashboard({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookie = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  const session = await decryptSessionCookie(cookie);

  if (!session?.user) {
    redirect("/masuk");
  }

  const user = session.user;

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="bg-navy text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-4 lg:px-5 lg:py-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Kembali ke situs publik">
            <Image
              src="/brand/logo-full-dark.png"
              alt="KodeLokal"
              width={931}
              height={358}
              className="h-6 w-auto"
            />
          </Link>
          <span className="rounded border border-white/25 px-1.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-wider text-[#a8c2d8]">
            SIMRS
          </span>
        </div>
        <div className="border-t border-white/10 px-2 py-3 lg:flex-1 lg:px-3">
          <DashboardNav />
        </div>
        <div className="hidden border-t border-white/10 px-4 py-4 lg:block">
          <p className="truncate text-sm font-medium text-white">{user.name}</p>
          <p className="mt-0.5 truncate text-xs text-[#a8c2d8]">{user.email}</p>
          <p className="mt-2 inline-flex rounded-full border border-white/20 px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-wider text-[#94c5eb]">
            {user.app_role === "admin" ? "Admin" : "Petugas"}
          </p>
          <div className="mt-3 flex gap-3 text-xs">
            <Link href="/dashboard" className="text-[#a8c2d8] hover:text-white">
              Situs publik
            </Link>
            <a href="/api/auth/logout" className="text-[#a8c2d8] hover:text-white">
              Keluar
            </a>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex items-center justify-between gap-4 border-b border-line bg-surface px-4 py-3 lg:hidden">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink">{user.name}</p>
            <p className="truncate text-xs text-ink-3">{user.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="num flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-subtle text-xs font-medium text-brand-dark"
            >
              {inisial(user.name)}
            </span>
            <a href="/api/auth/logout" className="text-sm text-ink-2 hover:text-brand-dark">
              Keluar
            </a>
          </div>
        </header>
        <main id="konten" className="px-4 py-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
