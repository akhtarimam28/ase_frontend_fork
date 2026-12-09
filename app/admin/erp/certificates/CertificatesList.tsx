"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../crm/lib/api";
import { btnPrimary, card, fmtDate } from "../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../crm/components/ui";
import { Empty, Th, rowLink, td, theadRow } from "../components/ui";
import type { Certificate } from "../lib/sales";

export default function CertificatesList() {
  const router = useRouter();
  const [certs, setCerts] = useState<Certificate[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ certificates: Certificate[] }>("/certificates").then((r) => setCerts(r.certificates)).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <PageHeader
        title="Certificates"
        subtitle="Work completion (for net-metering / subsidy) and warranty certificates"
        actions={<Link href="/admin/erp/certificates/new" className={btnPrimary}>+ Certificate</Link>}
      />
      <ErrorText error={error} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead><tr className={theadRow}><Th>No.</Th><Th>Type</Th><Th>Date</Th><Th>Customer</Th><Th>System</Th><Th>Invoice</Th></tr></thead>
          <tbody>
            {certs?.map((c) => (
              <tr key={c._id} onClick={() => router.push(`/admin/erp/certificates/${c._id}`)} className={rowLink}>
                <td className={`${td} font-semibold text-foreground`}>{c.certNo}</td>
                <td className={td}>{c.type === "warranty" ? "Warranty" : "Work Completion"}</td>
                <td className={td}>{fmtDate(c.date)}</td>
                <td className={td}>{c.customer?.name ?? "—"}</td>
                <td className={td}>{c.systemKw ? `${c.systemKw} kW` : "—"}</td>
                <td className={td}>{typeof c.invoice === "object" ? c.invoice?.docNo : "—"}</td>
              </tr>
            ))}
            {certs?.length === 0 && <Empty cols={6}>No certificates yet</Empty>}
          </tbody>
        </table>
      </div>
    </>
  );
}
