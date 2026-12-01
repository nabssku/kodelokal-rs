import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rs.kodelokal.store";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SIMRS Rekam KodeLokal · Sistem Informasi Rumah Sakit",
    template: "%s · SIMRS Rekam",
  },
  description:
    "Sistem informasi manajemen rumah sakit untuk pendaftaran pasien, jadwal poli, rekam medis ringkas, dan pemantauan rawat jalan serta rawat inap.",
  applicationName: "SIMRS Rekam",
  keywords: [
    "SIMRS",
    "sistem informasi rumah sakit",
    "pendaftaran pasien",
    "rekam medis elektronik",
    "jadwal poli",
    "KodeLokal",
  ],
  authors: [{ name: "KodeLokal" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "SIMRS Rekam",
    url: siteUrl,
    title: "SIMRS Rekam · Pendaftaran, rekam medis, dan jadwal poli",
    description:
      "Satu alur kerja untuk petugas pendaftaran, dokter, dan admin rumah sakit. Dibangun dengan Next.js dan PostgreSQL.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SIMRS Rekam · KodeLokal",
    description:
      "Pendaftaran pasien, jadwal poli, dan rekam medis ringkas dalam satu sistem.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fafbfd",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
