import type { CompanySettings } from "../../lib/sales";

// Company header, bank block and signature shared by every printable sales document.
export function Letterhead({ s, title, meta }: { s: CompanySettings; title: string; meta?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#0a1e3f] pb-4">
      <div className="flex items-start gap-3">
        {s.logoUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.logoUrl} alt="" className="h-14 w-auto" />
        )}
        <div>
          <div className="font-display text-2xl font-bold uppercase leading-tight text-[#0a1e3f]">{s.companyName}</div>
          {s.tagline && <div className="text-xs text-slate-500">{s.tagline}</div>}
          {s.address && <div className="mt-1 max-w-sm whitespace-pre-line text-xs text-slate-600">{s.address}</div>}
          <div className="text-xs text-slate-600">
            {[s.phone, s.email, s.website].filter(Boolean).join(" · ")}
          </div>
          {(s.gstin || s.pan) && (
            <div className="text-xs font-semibold text-slate-700">
              {s.gstin && <>GSTIN: {s.gstin}</>}
              {s.gstin && s.pan && " · "}
              {s.pan && <>PAN: {s.pan}</>}
              {s.state && <> · State: {s.state}{s.stateCode ? ` (${s.stateCode})` : ""}</>}
            </div>
          )}
        </div>
      </div>
      <div className="text-right text-sm">
        <div className="text-lg font-bold uppercase tracking-wide text-[#0a1e3f]">{title}</div>
        {meta}
      </div>
    </div>
  );
}

export function BankBlock({ s }: { s: CompanySettings }) {
  const b = s.bank;
  if (!b?.accountNo && !b?.upi) return null;
  return (
    <div className="text-xs">
      <div className="mb-1 font-semibold uppercase text-slate-500">Bank Details</div>
      {b.accountName && <div>A/c Name: {b.accountName}</div>}
      {b.name && <div>Bank: {b.name}{b.branch ? `, ${b.branch}` : ""}</div>}
      {b.accountNo && <div>A/c No: {b.accountNo}</div>}
      {b.ifsc && <div>IFSC: {b.ifsc}</div>}
      {b.upi && <div>UPI: {b.upi}</div>}
    </div>
  );
}

export function Signature({ s, label = "Authorised Signatory" }: { s: CompanySettings; label?: string }) {
  return (
    <div className="text-right text-xs">
      <div className="font-semibold">For {s.companyName}</div>
      <div className="flex h-14 items-end justify-end">
        {s.signatureUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.signatureUrl} alt="" className="h-12 w-auto" />
        )}
      </div>
      <div className="border-t border-slate-400 pt-1">{s.signatory ? `${s.signatory} · ` : ""}{label}</div>
    </div>
  );
}

export const printSheet = "mx-auto max-w-[210mm] rounded-xl border border-slate-200 bg-white p-8 shadow-sm print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none";
