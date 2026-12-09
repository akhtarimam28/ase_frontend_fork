"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, fmtDate } from "../../../crm/lib/constants";
import { ErrorText } from "../../../crm/components/ui";
import { SYSTEM_TYPES } from "../../lib/constants";
import type { Certificate, CompanySettings } from "../../lib/sales";
import { Letterhead, Signature, printSheet } from "../../sales/components/Letterhead";

export default function CertificateView() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [data, setData] = useState<{ certificate: Certificate; settings: CompanySettings } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ certificate: Certificate; settings: CompanySettings }>(`/certificates/${id}`).then(setData).catch((e) => setError(e.message));
  }, [id]);

  async function remove() {
    if (!confirm("Delete this certificate?")) return;
    try {
      await api(`/certificates/${id}`, { method: "DELETE" });
      router.replace("/admin/erp/certificates");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (error && !data) return <ErrorText error={error} />;
  if (!data) return <p className="text-sm text-slate-500">Loading…</p>;
  const { certificate: c, settings: s } = data;
  const warranty = c.type === "warranty";
  const system = `${c.systemKw ?? "—"} kWp ${SYSTEM_TYPES.find((t) => t.value === c.systemType)?.label ?? ""}`;
  const inv = typeof c.invoice === "object" ? c.invoice : null;

  return (
    <>
      <div className="mb-4 flex flex-wrap justify-between gap-2 print:hidden">
        <Link href="/admin/erp/certificates" className="text-sm text-blue-600">← Certificates</Link>
        <div className="flex gap-2">
          <button onClick={remove} className={`${btnSecondary} text-red-600`}>Delete</button>
          <Link href={`/admin/erp/certificates/new?id=${id}`} className={btnSecondary}>Edit</Link>
          {!warranty && <Link href={`/admin/erp/certificates/new?type=warranty${inv ? `&doc=${inv._id}` : ""}`} className={btnSecondary}>+ Warranty Cert</Link>}
          <button onClick={() => window.print()} className={btnPrimary}>Print / PDF</button>
        </div>
      </div>
      <ErrorText error={error} />
      <div className={printSheet}>
        <Letterhead s={s} title={warranty ? "Warranty Certificate" : "Work Completion Certificate"} meta={<><div className="font-semibold">{c.certNo}</div><div>Date: {fmtDate(c.date)}</div></>} />
        <div className="space-y-4 py-6 text-sm leading-7">
          {warranty ? (
            <p>
              This is to certify that the solar power system of <b>{system}</b> installed for <b>{c.customer?.name}</b>
              {c.customer?.address && <> at <b>{c.customer.address}</b></>}
              {c.commissionDate && <>, commissioned on <b>{fmtDate(c.commissionDate)}</b>,</>} is covered by the warranties listed below, subject to the terms stated.
            </p>
          ) : (
            <p>
              This is to certify that <b>{s.companyName}</b> has successfully completed the supply, installation, testing and commissioning of a
              grid-{c.systemType === "offgrid" ? "independent" : "connected"} rooftop solar power system of <b>{system}</b> for <b>{c.customer?.name}</b>
              {c.customer?.address && <> at <b>{c.customer.address}</b></>}
              {c.installDate && <>, installed on <b>{fmtDate(c.installDate)}</b></>}
              {c.commissionDate && <> and commissioned on <b>{fmtDate(c.commissionDate)}</b></>}. The system has been installed as per MNRE / DISCOM guidelines and is in working condition.
            </p>
          )}
          <div className="grid grid-cols-2 gap-x-6 text-xs">
            {c.consumerNo && <div>Consumer No: <b>{c.consumerNo}</b></div>}
            {c.discomAppNo && <div>Application No: <b>{c.discomAppNo}</b></div>}
            {inv && <div>Invoice: <b>{inv.docNo}</b>{inv.date ? ` dated ${fmtDate(inv.date)}` : ""}</div>}
            {c.customer?.phone && <div>Customer phone: <b>{c.customer.phone}</b></div>}
          </div>
        </div>

        {c.components.length > 0 && (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-y border-slate-300 bg-slate-100 font-bold uppercase text-slate-600">
                <th className="px-2 py-2">Component</th><th className="px-2 py-2">Make / Model</th><th className="px-2 py-2 text-right">Qty</th><th className="px-2 py-2">Serial Nos</th>
                {warranty && <><th className="px-2 py-2 text-right">Product Warranty</th><th className="px-2 py-2 text-right">Performance</th></>}
              </tr>
            </thead>
            <tbody>
              {c.components.map((x, n) => (
                <tr key={n} className="border-b border-slate-100 align-top">
                  <td className="px-2 py-1.5 font-semibold">{x.name}</td>
                  <td className="px-2 py-1.5">{[x.make, x.model].filter(Boolean).join(" / ")}</td>
                  <td className="px-2 py-1.5 text-right">{x.qty}</td>
                  <td className="px-2 py-1.5 break-all">{x.serials}</td>
                  {warranty && <><td className="px-2 py-1.5 text-right">{x.warrantyYears ? `${x.warrantyYears} yrs` : "—"}</td><td className="px-2 py-1.5 text-right">{x.performanceWarrantyYears ? `${x.performanceWarrantyYears} yrs` : "—"}</td></>}
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {warranty && (
          <div className="mt-6 text-xs text-slate-700">
            <p className="font-semibold">Workmanship warranty: {c.workmanshipWarrantyYears ?? 5} years from commissioning.</p>
            <p className="mt-2 font-semibold uppercase text-slate-500">Warranty does not cover</p>
            <ul className="list-disc pl-5">
              <li>Damage from natural calamities, fire, lightning beyond protection limits, theft or vandalism</li>
              <li>Tampering, relocation or repair by persons not authorised by {s.companyName}</li>
              <li>Physical damage to modules or cabling, and normal wear of consumables</li>
            </ul>
            <p className="mt-2">Manufacturer warranties are serviced through the respective OEM; {s.companyName} will coordinate claims on the customer&apos;s behalf.</p>
          </div>
        )}
        {c.notes && <p className="mt-4 whitespace-pre-wrap text-xs text-slate-700">{c.notes}</p>}

        <div className="mt-12 grid grid-cols-2 gap-10">
          <div className="text-xs"><div className="h-14" /><div className="border-t border-slate-400 pt-1">Customer signature{warranty ? "" : " (system received in working condition)"}</div></div>
          <Signature s={s} />
        </div>
      </div>
    </>
  );
}
