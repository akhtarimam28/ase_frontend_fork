import LeadsList from "./LeadsList";

// Client-rendered behind login; see app/admin/crm/layout.tsx.
export const instant = false;

export default function LeadsPage() {
  return <LeadsList />;
}
