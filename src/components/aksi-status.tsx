"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const PILIHAN = ["Menunggu", "Diperiksa", "Rawat Inap", "Selesai", "Batal"];

export function AksiStatus({ id, status }: { id: number; status: string }) {
  const router = useRouter();
  const [kirim, setKirim] = useState(false);
  const [galat, setGalat] = useState("");

  async function ubah(nilai: string) {
    setKirim(true);
    setGalat("");
    try {
      const res = await fetch(`/api/pendaftaran/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nilai }),
      });
      const json = (await res.json()) as { ok: boolean; pesan?: string };
      if (!res.ok || !json.ok) {
        setGalat(json.pesan || "Status gagal diubah.");
        return;
      }
      router.refresh();
    } catch {
      setGalat("Tidak bisa menghubungi server.");
    } finally {
      setKirim(false);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={`status-${id}`} className="sr-only">
        Ubah status pendaftaran
      </label>
      <select
        id={`status-${id}`}
        className="field py-1.5 text-xs"
        value={status}
        disabled={kirim}
        onChange={(e) => ubah(e.target.value)}
      >
        {PILIHAN.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      {galat ? <span className="text-xs text-orange-dark">{galat}</span> : null}
    </div>
  );
}
