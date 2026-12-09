"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../../../crm/lib/api";
import { btnSecondary } from "../../../../crm/lib/constants";
import { ErrorText } from "../../../../crm/components/ui";
import type { Certificate, CompanySettings } from "../../../lib/sales";
import { Letterhead, Signature } from "../../../sales/components/Letterhead";

// DISCOM net-metering pack: application, connection agreement and commissioning report as print-ready drafts,
// filled from the project, its completion certificate and company settings. Formats follow the usual JBVNL
// rooftop-solar documents; always check against the DISCOM's current format before submitting.

type Project = {
  _id: string;
  projectNo: string;
  customer?: { name?: string; phone?: string; email?: string; address?: string; city?: string; state?: string; pincode?: string };
  capacityKW?: number;
  systemType?: string;
  installDate?: string;
  commissionedAt?: string;
  discomAppNo?: string;
  serials?: { panels?: string[]; inverter?: string; battery?: string };
};

const fmt = (iso?: string | null) => (iso ? new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "____________");
const blank = (v?: string | number | null) => (v === undefined || v === null || v === "" ? "____________________" : String(v));

function Sheet({ s, title, children }: { s: CompanySettings; title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto mb-8 w-[210mm] bg-white p-[14mm] text-[13px] leading-relaxed text-black shadow print:mb-0 print:break-after-page print:shadow-none">
      <Letterhead s={s} title={title} />
      <div className="mt-5">{children}</div>
      <p className="mt-6 text-[10px] italic text-slate-500">Draft prepared by {s.companyName}. Verify against the DISCOM&apos;s current format before submission.</p>
    </section>
  );
}

function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <table className="w-full border-collapse">
      <tbody>{rows.map(([k, v], i) => <tr key={i}><td className="w-[42%] border px-2 py-1.5 font-semibold">{k}</td><td className="border px-2 py-1.5">{v}</td></tr>)}</tbody>
    </table>
  );
}

export default function NetMeteringPack() {
  const { id } = useParams<{ id: string }>();
  const [p, setP] = useState<Project | null>(null);
  const [s, setS] = useState<CompanySettings | null>(null);
  const [cert, setCert] = useState<Certificate | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      api<{ project: Project }>(`/projects/${id}`),
      api<{ settings: CompanySettings }>("/settings"),
      api<{ certificates: Certificate[] }>("/certificates?type=completion").catch(() => ({ certificates: [] as Certificate[] })),
    ])
      .then(([a, b, c]) => {
        setP(a.project);
        setS(b.settings);
        setCert(c.certificates.find((x) => (typeof x.project === "object" ? x.project?._id : x.project) === id) ?? null);
      })
      .catch((e) => setError((e as Error).message));
  }, [id]);

  if (!p || !s) return <><ErrorText error={error} />{!error && <p className="text-sm text-muted">Loading…</p>}</>;
  const c = p.customer ?? {};
  const address = [c.address, c.city, c.state, c.pincode].filter(Boolean).join(", ");
  const kw = p.capacityKW ?? cert?.systemKw;
  const comps = cert?.components?.length
    ? cert.components
    : [
        { name: "Solar PV Module", qty: p.serials?.panels?.length, serials: p.serials?.panels?.join(", ") },
        { name: "Inverter", qty: p.serials?.inverter ? 1 : undefined, serials: p.serials?.inverter },
        ...(p.serials?.battery ? [{ name: "Battery", qty: 1, serials: p.serials.battery }] : []),
      ];
  const consumerNo = cert?.consumerNo;
  const appNo = p.discomAppNo || cert?.discomAppNo;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 print:hidden">
        <Link href={`/admin/erp/projects/${id}`} className="text-sm text-brand-red">← Project {p.projectNo}</Link>
        <div className="flex gap-2">
          {!cert && <Link href="/admin/erp/certificates" className={btnSecondary}>Add completion certificate (fills serials &amp; consumer no.)</Link>}
          <button className={btnSecondary} onClick={() => window.print()}>Print / PDF (3 pages)</button>
        </div>
      </div>

      <Sheet s={s} title="Application for Net Metering">
        <p>To,<br />The Executive Engineer (Electrical Supply Division),<br />Jharkhand Bijli Vitran Nigam Ltd. (JBVNL), ____________________</p>
        <p className="mt-3"><b>Subject:</b> Application for grid connectivity and net metering of a {kw ?? "___"} kWp grid-connected rooftop solar PV system.</p>
        <p className="mt-3">I/We request grid connectivity and installation of a bi-directional (net) meter for the rooftop solar system installed at my/our premises. The details are given below:</p>
        <div className="mt-3">
          <Rows rows={[
            ["Name of consumer", blank(c.name)],
            ["Consumer / account no.", blank(consumerNo)],
            ["Address of premises", blank(address)],
            ["Mobile / email", blank([c.phone, c.email].filter(Boolean).join(" / "))],
            ["Sanctioned load / contract demand", blank()],
            ["Connection type / category", blank()],
            ["Solar system capacity (kWp)", blank(kw)],
            ["System type", blank(p.systemType)],
            ["Inverter make & serial", blank(comps.find((x) => /inverter/i.test(x.name ?? ""))?.serials)],
            ["Date of installation", fmt(p.installDate ?? cert?.installDate)],
            ["Installer (vendor)", `${s.companyName}${s.gstin ? `, GSTIN ${s.gstin}` : ""}`],
            ["Portal application no. (if any)", blank(appNo)],
          ]} />
        </div>
        <p className="mt-3">Enclosures: copy of latest electricity bill, ID proof, ownership / NOC document, site photographs, single-line diagram, equipment data sheets and test certificates.</p>
        <div className="mt-10 flex justify-between"><div>Date: ____________<br />Place: ____________</div><div className="text-right">______________________<br />Signature of consumer<br />{c.name}</div></div>
      </Sheet>

      <Sheet s={s} title="Net Metering Connection Agreement (Draft)">
        <p>This agreement is made on ____________ between <b>{blank(c.name)}</b>, consumer no. {blank(consumerNo)}, residing at {blank(address)} (the &quot;Eligible Consumer&quot;), and Jharkhand Bijli Vitran Nigam Ltd. (the &quot;Distribution Licensee&quot;), for connecting a {kw ?? "___"} kWp rooftop solar PV system to the licensee&apos;s network under the applicable JSERC net-metering regulations.</p>
        <ol className="ml-5 mt-3 list-decimal space-y-1.5">
          <li>The consumer shall install, operate and maintain the system as per CEA (Technical Standards for Connectivity) Regulations and the licensee&apos;s technical requirements, including anti-islanding protection.</li>
          <li>The licensee shall install a bi-directional energy meter; energy exported and imported shall be settled as per the prevailing JSERC regulations and tariff orders.</li>
          <li>The consumer shall not make any change to the system capacity or connection without written approval of the licensee.</li>
          <li>The licensee may disconnect the system in case of safety issues, emergencies or non-compliance, after notice where possible.</li>
          <li>The consumer shall allow the licensee&apos;s authorised officers access to the meter and system for inspection and reading.</li>
          <li>The agreement remains in force for 25 years or the life of the system unless terminated as per the regulations.</li>
        </ol>
        <div className="mt-14 grid grid-cols-2 gap-10">
          <div>______________________<br />Eligible Consumer<br />{c.name}</div>
          <div className="text-right">______________________<br />For Distribution Licensee (JBVNL)<br />Name &amp; designation</div>
        </div>
        <div className="mt-8">Witnesses: 1. ____________________ 2. ____________________</div>
      </Sheet>

      <Sheet s={s} title="Installation & Commissioning Report">
        <Rows rows={[
          ["Project no.", p.projectNo],
          ["Consumer", `${blank(c.name)} · consumer no. ${blank(consumerNo)}`],
          ["Site address", blank(address)],
          ["System capacity / type", `${blank(kw)} kWp · ${blank(p.systemType)}`],
          ["Installation date", fmt(p.installDate ?? cert?.installDate)],
          ["Commissioning date", fmt(p.commissionedAt ?? cert?.commissionDate)],
        ]} />
        <h3 className="mt-5 font-bold">Equipment installed</h3>
        <table className="mt-1 w-full border-collapse">
          <thead><tr className="bg-slate-100"><th className="border px-2 py-1 text-left">Component</th><th className="border px-2 py-1 text-left">Make / model</th><th className="border px-2 py-1">Qty</th><th className="border px-2 py-1 text-left">Serial numbers</th></tr></thead>
          <tbody>
            {comps.map((x, i) => (
              <tr key={i}>
                <td className="border px-2 py-1">{x.name}</td>
                <td className="border px-2 py-1">{"make" in x ? [x.make, x.model].filter(Boolean).join(" ") || "—" : "—"}</td>
                <td className="border px-2 py-1 text-center">{x.qty ?? "—"}</td>
                <td className="border px-2 py-1 text-[11px]">{x.serials || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 className="mt-5 font-bold">Checks carried out</h3>
        <table className="mt-1 w-full border-collapse">
          <tbody>
            {["Module mounting structure fixed and aligned", "DC & AC cabling, conduits and MC4 connectors", "DCDB / ACDB with MCB, fuse and SPD", "Earthing resistance (Ω): ________", "Lightning arrester installed and earthed", "Anti-islanding protection verified", "Inverter grid synchronisation and settings", "Generation observed at commissioning (kW): ________"].map((t) => (
              <tr key={t}><td className="border px-2 py-1">{t}</td><td className="w-24 border px-2 py-1 text-center">☐ OK</td></tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4">Certified that the above system has been installed as per applicable standards and is ready for net-meter installation and synchronisation with the grid.</p>
        <div className="mt-10 flex items-end justify-between">
          <div>______________________<br />Consumer signature</div>
          <Signature s={s} label="Installer — Authorised Signatory" />
        </div>
      </Sheet>
    </>
  );
}
