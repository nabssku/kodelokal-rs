import { NextRequest, NextResponse } from "next/server";
import { buatPendaftaran } from "@/lib/data";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, pesan: "Format permintaan tidak dikenali." },
      { status: 400 }
    );
  }

  const wajib = ["nama", "telepon", "tgl_lahir", "keluhan", "jenis_layanan"];
  for (const kunci of wajib) {
    const nilai = body[kunci];
    if (typeof nilai !== "string" || nilai.trim() === "") {
      return NextResponse.json(
        { ok: false, pesan: "Data wajib belum lengkap. Periksa kembali formulir." },
        { status: 422 }
      );
    }
  }

  const dokterId = Number(body.dokter_id);
  if (!Number.isInteger(dokterId) || dokterId <= 0) {
    return NextResponse.json(
      { ok: false, pesan: "Pilih dokter tujuan lebih dulu." },
      { status: 422 }
    );
  }

  const hasil = await buatPendaftaran({
    nama: String(body.nama).trim(),
    nik: typeof body.nik === "string" ? body.nik.trim() : undefined,
    telepon: String(body.telepon).trim(),
    jenis_kelamin: body.jenis_kelamin === "P" ? "P" : "L",
    tgl_lahir: String(body.tgl_lahir),
    alamat: typeof body.alamat === "string" ? body.alamat.trim() : undefined,
    no_rm: typeof body.no_rm === "string" ? body.no_rm.trim() : undefined,
    dokter_id: dokterId,
    jenis_layanan: String(body.jenis_layanan),
    keluhan: String(body.keluhan).trim(),
  });

  return NextResponse.json(hasil, { status: hasil.ok ? 201 : 500 });
}
