import { NextRequest, NextResponse } from "next/server";
import { ubahStatusPendaftaran } from "@/lib/data";

const STATUS_VALID = ["Menunggu", "Diperiksa", "Rawat Inap", "Selesai", "Batal"];

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const nomor = Number(id);
  if (!Number.isInteger(nomor) || nomor <= 0) {
    return NextResponse.json({ ok: false, pesan: "ID tidak valid." }, { status: 400 });
  }

  let body: { status?: string };
  try {
    body = (await request.json()) as { status?: string };
  } catch {
    return NextResponse.json({ ok: false, pesan: "Format tidak dikenali." }, { status: 400 });
  }

  const status = body.status ?? "";
  if (!STATUS_VALID.includes(status)) {
    return NextResponse.json({ ok: false, pesan: "Status tidak dikenal." }, { status: 422 });
  }

  const berhasil = await ubahStatusPendaftaran(nomor, status);
  return NextResponse.json(
    { ok: berhasil, pesan: berhasil ? undefined : "Status gagal diubah." },
    { status: berhasil ? 200 : 500 }
  );
}
