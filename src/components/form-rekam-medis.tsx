"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dokter } from "@/lib/types";

export function FormRekamMedis({
  pasienId,
  dokter,
}: {
  pasienId: number;
  dokter: Dokter[];
}) {
  const router = useRouter();
  const [terbuka, setTerbuka] = useState(false);
  const [status, setStatus] = useState<"idle" | "kirim" | "gagal">("idle");
  const [pesan, setPesan] = useState("");

  async function kirim(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("kirim");
    setPesan("");

    try {
      const res = await fetch("/api/rekam-medis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pasien_id: pasienId,
          dokter_id: Number(data.get("dokter_id")),
          jenis: data.get("jenis"),
          keluhan: data.get("keluhan"),
          diagnosis: data.get("diagnosis"),
          tindakan: data.get("tindakan"),
          resep: data.get("resep"),
          tekanan_darah: data.get("tekanan_darah"),
          suhu: data.get("suhu"),
          nadi: data.get("nadi"),
          berat: data.get("berat"),
          tinggi: data.get("tinggi"),
        }),
      });
      const json = (await res.json()) as { ok: boolean; pesan?: string };
      if (!res.ok || !json.ok) {
        setStatus("gagal");
        setPesan(json.pesan || "Rekam medis gagal disimpan.");
        return;
      }
      form.reset();
      setStatus("idle");
      setTerbuka(false);
      router.refresh();
    } catch {
      setStatus("gagal");
      setPesan("Tidak bisa menghubungi server. Coba lagi.");
    }
  }

  if (!terbuka) {
    return (
      <button type="button" className="btn btn-solid text-sm" onClick={() => setTerbuka(true)}>
        Tambah catatan pemeriksaan
      </button>
    );
  }

  return (
    <form onSubmit={kirim} className="card p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink">Catatan pemeriksaan baru</h3>
        <button
          type="button"
          className="text-sm text-ink-3 hover:text-ink"
          onClick={() => setTerbuka(false)}
        >
          Tutup
        </button>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="dokter_id" className="mb-1 block text-sm font-medium text-ink">
            Dokter pemeriksa
          </label>
          <select id="dokter_id" name="dokter_id" required className="field" defaultValue="">
            <option value="" disabled>
              Pilih dokter
            </option>
            {dokter.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nama}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="jenis" className="mb-1 block text-sm font-medium text-ink">
            Jenis kunjungan
          </label>
          <select id="jenis" name="jenis" className="field" defaultValue="Rawat Jalan">
            <option value="Rawat Jalan">Rawat jalan</option>
            <option value="Rawat Inap">Rawat inap</option>
            <option value="IGD">IGD</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="keluhan" className="mb-1 block text-sm font-medium text-ink">
            Keluhan
          </label>
          <input id="keluhan" name="keluhan" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="diagnosis" className="mb-1 block text-sm font-medium text-ink">
            Diagnosis <span className="text-orange">*</span>
          </label>
          <input id="diagnosis" name="diagnosis" required className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="tindakan" className="mb-1 block text-sm font-medium text-ink">
            Tindakan
          </label>
          <input id="tindakan" name="tindakan" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="resep" className="mb-1 block text-sm font-medium text-ink">
            Resep
          </label>
          <input id="resep" name="resep" className="field" />
        </div>
        <div>
          <label htmlFor="tekanan_darah" className="mb-1 block text-sm font-medium text-ink">
            Tekanan darah
          </label>
          <input id="tekanan_darah" name="tekanan_darah" className="field num" placeholder="120/80" />
        </div>
        <div>
          <label htmlFor="suhu" className="mb-1 block text-sm font-medium text-ink">
            Suhu (°C)
          </label>
          <input id="suhu" name="suhu" className="field num" inputMode="decimal" placeholder="36.7" />
        </div>
        <div>
          <label htmlFor="nadi" className="mb-1 block text-sm font-medium text-ink">
            Nadi (per menit)
          </label>
          <input id="nadi" name="nadi" className="field num" inputMode="numeric" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="berat" className="mb-1 block text-sm font-medium text-ink">
              Berat (kg)
            </label>
            <input id="berat" name="berat" className="field num" inputMode="decimal" />
          </div>
          <div>
            <label htmlFor="tinggi" className="mb-1 block text-sm font-medium text-ink">
              Tinggi (cm)
            </label>
            <input id="tinggi" name="tinggi" className="field num" inputMode="decimal" />
          </div>
        </div>
      </div>

      {status === "gagal" ? (
        <p role="alert" className="mt-4 rounded-md border border-orange/40 bg-orange/8 px-3 py-2 text-sm text-orange-dark">
          {pesan}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary mt-4 text-sm" disabled={status === "kirim"}>
        {status === "kirim" ? "Menyimpan..." : "Simpan catatan"}
      </button>
    </form>
  );
}
