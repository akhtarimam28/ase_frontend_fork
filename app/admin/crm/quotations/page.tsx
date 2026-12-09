import QuotationsList from "./QuotationsList";

// Client-rendered behind login; see app/admin/crm/layout.tsx.
export const instant = false;

export default function QuotationsPage() {
  return <QuotationsList />;
}
