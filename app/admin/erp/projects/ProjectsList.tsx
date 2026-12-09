"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../crm/lib/api";
import { card, fmtDate, inputCls, inr } from "../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../crm/components/ui";
import { PROJECT_STAGES } from "../lib/constants";
import type { Project } from "../lib/types";
import { Badge, Empty, Th, rowLink, td, theadRow } from "../components/ui";

export default function ProjectsList() {
  const router = useRouter();
  const params = useSearchParams();
  const stage = params.get("stage") ?? "";
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ projects: Project[] }>(`/projects${stage ? `?stage=${stage}` : ""}`)
      .then((r) => setProjects(r.projects))
      .catch((e) => setError(e.message));
  }, [stage]);

  return (
    <>
      <PageHeader
        title="Projects"
        subtitle="Won leads become projects — use “Create Project” on a won lead in the CRM"
        actions={
          <select value={stage} onChange={(e) => router.replace(`/admin/erp/projects${e.target.value ? `?stage=${e.target.value}` : ""}`)} className={`${inputCls} w-auto`}>
            <option value="">All stages</option>
            {PROJECT_STAGES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        }
      />
      <ErrorText error={error} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead>
            <tr className={theadRow}>
              <Th>Project</Th><Th>Customer</Th><Th>Capacity</Th><Th right>Value</Th><Th>Stage</Th><Th>Owner</Th><Th>Updated</Th>
            </tr>
          </thead>
          <tbody>
            {projects?.map((p) => (
              <tr key={p._id} onClick={() => router.push(`/admin/erp/projects/${p._id}`)} className={rowLink}>
                <td className={`${td} font-semibold text-foreground`}>{p.projectNo}</td>
                <td className={td}>{p.customer?.name} <span className="text-xs text-muted/70">{p.customer?.city}</span></td>
                <td className={td}>{p.capacityKW ? `${p.capacityKW} kW` : "—"} <span className="text-xs capitalize text-muted/70">{p.systemType}</span></td>
                <td className={`${td} text-right tabular-nums`}>{inr(p.contractValue)}</td>
                <td className={td}><Badge value={p.stage} options={PROJECT_STAGES} /></td>
                <td className={td}>{p.assignedTo?.name ?? "—"}</td>
                <td className={td}>{fmtDate(p.updatedAt)}</td>
              </tr>
            ))}
            {projects?.length === 0 && <Empty cols={7}>No projects</Empty>}
          </tbody>
        </table>
      </div>
    </>
  );
}
