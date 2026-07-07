"use client";

import { QRCodeSVG } from "qrcode.react";

export default function TicketQr({ value }: { value: string }) {
  return (
    <div className="inline-flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white p-4">
      <QRCodeSVG value={value} size={140} />
      <p className="text-xs font-semibold uppercase tracking-wide text-sq-black">Scan for tickets</p>
    </div>
  );
}
