import { NextRequest, NextResponse } from "next/server";
import { simpanRekamMedis } from "@/lib/data";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, pesan: "Format tidak dikenali." }, { status: 400 });
  }

  const pasienId = Number(body.pasien_id);
  const dokterId = Number(body.dokter_id);
  if (!Number.isInteger(pasienId) || pasienId <= 0) {
    return NextResponse.json({ ok: false, pesan: "Pasien tidak valid." }, { status: 422 });
  }
  if (!Number.isInteger(dokterId) || dokterId <= 0) {
    return NextResponse.json({ ok: false, pesan: "Pilih dokter pemeriksa." }, { status: 422 });
  }
  if (typeof body.diagnosis !== "string" || body.diagnosis.trim() === "") {
    return NextResponse.json({ ok: false, pesan: "Diagnosis wajib diisi." }, { status: 422 });
  }

  const teks = (kunci: string) =>
    typeof body[kunci] === "string" ? (body[kunci] as string).trim() : "";

  const hasil = await simpanRekamMedis({
    pasien_id: pasienId,
    dokter_id: dokterId,
    jenis: teks("jenis") || "Rawat Jalan",
    keluhan: teks("keluhan"),
    diagnosis: teks("diagnosis"),
    tindakan: teks("tindakan"),
    resep: teks("resep"),
    tekanan_darah: teks("tekanan_darah"),
    suhu: teks("suhu"),
    nadi: teks("nadi"),
    berat: teks("berat"),
    tinggi: teks("tinggi"),
  });

  return NextResponse.json(hasil, { status: hasil.ok ? 201 : 500 });
}
