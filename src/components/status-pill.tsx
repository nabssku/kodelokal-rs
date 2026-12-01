const GAYA: Record<string, string> = {
  Menunggu: "border-amber/45 bg-amber/12 text-[#7a4c00]",
  Diperiksa: "border-brand/40 bg-brand/10 text-brand-dark",
  "Rawat Inap": "border-navy/25 bg-navy/8 text-navy",
  Selesai: "border-[#0f766e]/30 bg-[#0f766e]/10 text-[#0b5d56]",
  Batal: "border-line-strong bg-elevated text-ink-3",
};

export function StatusPill({ status }: { status: string }) {
  const gaya = GAYA[status] ?? GAYA.Batal;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${gaya}`}
    >
      {status}
    </span>
  );
}
