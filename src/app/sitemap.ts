import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://rs.kodelokal.store";

export default function sitemap(): MetadataRoute.Sitemap {
  const sekarang = new Date();
  return [
    { url: `${base}/`, lastModified: sekarang, changeFrequency: "daily", priority: 1 },
    { url: `${base}/layanan`, lastModified: sekarang, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/dokter`, lastModified: sekarang, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/jadwal`, lastModified: sekarang, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/daftar`, lastModified: sekarang, changeFrequency: "monthly", priority: 0.7 },
  ];
}
