"use client";

import { useState } from "react";
import type { Dokter } from "@/lib/types";

type Hasil = {
  ok: boolean;
  kode?: string;
  no_rm?: string;
  pesan?: string;
  modeDemo?: boolean;
};

export function FormPendaftaran({ dokter }: { dokter: Dokter[] }) {
  const [status, setStatus] = useState<"idle" | "kirim" | "sukses" | "gagal">("idle");
  const [hasil, setHasil] = useState<Hasil | null>(null);
  const [pesanGalat, setPesanGalat] = useState("");

  async function kirim(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("kirim");
    setPesanGalat("");

    try {
      const res = await fetch("/api/pendaftaran", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: data.get("nama"),
          nik: data.get("nik"),
          telepon: data.get("telepon"),
          jenis_kelamin: data.get("jenis_kelamin"),
          tgl_lahir: data.get("tgl_lahir"),
          alamat: data.get("alamat"),
          no_rm: data.get("no_rm"),
          dokter_id: Number(data.get("dokter_id")),
          jenis_layanan: data.get("jenis_layanan"),
          keluhan: data.get("keluhan"),
        }),
      });
      const json = (await res.json()) as Hasil;
      if (!res.ok || !json.ok) {
        setStatus("gagal");
        setHasil(json);
        setPesanGalat(json.pesan || "Pendaftaran gagal diproses.");
        return;
      }
      setHasil(json);
      setStatus("sukses");
      form.reset();
    } catch {
      setStatus("gagal");
      setPesanGalat("Tidak bisa menghubungi server. Periksa koneksi lalu coba lagi.");
    }
  }

  if (status === "sukses" && hasil?.kode) {
    return (
      <div className="card p-6 sm:p-8" role="status" aria-live="polite">
        <p className="label">Pendaftaran tercatat</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-2">
          Tunjukkan nomor ini di loket pendaftaran. Petugas akan memanggil sesuai
          urutan kedatangan.
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-elevated px-4 py-3">
            <dt className="label">Nomor pendaftaran</dt>
            <dd className="num mt-1 text-lg font-medium text-ink">{hasil.kode}</dd>
          </div>
          <div className="rounded-lg border border-line bg-elevated px-4 py-3">
            <dt className="label">Nomor rekam medis</dt>
            <dd className="num mt-1 text-lg font-medium text-ink">
              {hasil.no_rm ?? "-"}
            </dd>
          </div>
        </dl>
        {hasil.modeDemo ? (
          <p className="mt-4 rounded-md border border-amber/50 bg-amber/10 px-3 py-2 text-xs text-[#7a4c00]">
            Mode pratinjau: database belum terhubung, nomor di atas hanya contoh.
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setStatus("idle");
              setHasil(null);
            }}
          >
            Daftarkan pasien lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={kirim} className="card p-6 sm:p-8" noValidate={false}>
      <fieldset className="border-0 p-0">
        <legend className="text-base font-semibold text-ink">Data pasien</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="nama" className="mb-1.5 block text-sm font-medium text-ink">
              Nama lengkap <span className="text-orange">*</span>
            </label>
            <input id="nama" name="nama" required className="field" autoComplete="name" />
          </div>
          <div>
            <label htmlFor="nik" className="mb-1.5 block text-sm font-medium text-ink">
              NIK
            </label>
            <input id="nik" name="nik" className="field num" inputMode="numeric" />
          </div>
          <div>
            <label htmlFor="no_rm" className="mb-1.5 block text-sm font-medium text-ink">
              Nomor rekam medis lama
            </label>
            <input id="no_rm" name="no_rm" className="field num" placeholder="RM-2026-0001" />
          </div>
          <div>
            <label htmlFor="tgl_lahir" className="mb-1.5 block text-sm font-medium text-ink">
              Tanggal lahir <span className="text-orange">*</span>
            </label>
            <input id="tgl_lahir" name="tgl_lahir" type="date" required className="field num" />
          </div>
          <div>
            <label htmlFor="jenis_kelamin" className="mb-1.5 block text-sm font-medium text-ink">
              Jenis kelamin
            </label>
            <select id="jenis_kelamin" name="jenis_kelamin" className="field">
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
          </div>
          <div>
            <label htmlFor="telepon" className="mb-1.5 block text-sm font-medium text-ink">
              Nomor telepon <span className="text-orange">*</span>
            </label>
            <input
              id="telepon"
              name="telepon"
              required
              className="field num"
              inputMode="tel"
              autoComplete="tel"
            />
          </div>
          <div>
            <label htmlFor="alamat" className="mb-1.5 block text-sm font-medium text-ink">
              Alamat
            </label>
            <input id="alamat" name="alamat" className="field" autoComplete="street-address" />
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-8 border-0 p-0">
        <legend className="text-base font-semibold text-ink">Kunjungan</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="jenis_layanan" className="mb-1.5 block text-sm font-medium text-ink">
              Jenis layanan
            </label>
            <select id="jenis_layanan" name="jenis_layanan" className="field">
              <option value="Rawat Jalan">Rawat jalan</option>
              <option value="Rawat Inap">Rawat inap (rujukan)</option>
              <option value="IGD">Instalasi gawat darurat</option>
            </select>
          </div>
          <div>
            <label htmlFor="dokter_id" className="mb-1.5 block text-sm font-medium text-ink">
              Dokter tujuan <span className="text-orange">*</span>
            </label>
            <select id="dokter_id" name="dokter_id" required className="field" defaultValue="">
              <option value="" disabled>
                Pilih dokter
              </option>
              {dokter.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nama} · {d.poli}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="keluhan" className="mb-1.5 block text-sm font-medium text-ink">
              Keluhan utama <span className="text-orange">*</span>
            </label>
            <textarea
              id="keluhan"
              name="keluhan"
              required
              rows={3}
              className="field resize-y"
              placeholder="Contoh: nyeri ulu hati sejak tiga hari, mual setelah makan"
            />
          </div>
        </div>
      </fieldset>

      {status === "gagal" ? (
        <p
          role="alert"
          className="mt-5 rounded-md border border-orange/40 bg-orange/8 px-3 py-2 text-sm text-orange-dark"
        >
          {pesanGalat}
        </p>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === "kirim"}
          aria-busy={status === "kirim"}
        >
          {status === "kirim" ? "Mengirim..." : "Kirim pendaftaran"}
        </button>
        <p className="text-xs leading-relaxed text-ink-3">
          Data dipakai untuk keperluan kunjungan. Kolom bertanda{" "}
          <span className="text-orange">*</span> wajib diisi.
        </p>
      </div>
    </form>
  );
}
