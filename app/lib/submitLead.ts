// Website enquiry forms post here; leads land in the CRM as "new" and unassigned.
export type WebsiteLead = {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  monthlyBill?: number;
  segment?: "residential" | "commercial" | "industrial" | "resco";
  message?: string;
};

export async function submitLead(lead: WebsiteLead) {
  const res = await fetch("/api/public/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, source: "website" }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error ?? "Could not submit, please call us instead.");
  }
}

export const formText = (form: FormData, key: string) => {
  const v = form.get(key);
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
};
