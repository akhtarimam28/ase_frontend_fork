import type { InvoiceStatus, MoveType, POStatus, PaymentMode, ProductCategory, ProjectStage } from "./types";
import type { SystemType } from "../../crm/lib/types";

type Option<T> = { value: T; label: string; color: string };

export const PROJECT_STAGES: Option<ProjectStage>[] = [
  { value: "survey", label: "Site Survey", color: "bg-surface text-foreground/80" },
  { value: "design", label: "Design", color: "bg-sky-100 text-sky-700" },
  { value: "procurement", label: "Procurement", color: "bg-indigo-100 text-indigo-700" },
  { value: "installation", label: "Installation", color: "bg-amber-100 text-amber-800" },
  { value: "net_metering", label: "Net Metering", color: "bg-orange-100 text-orange-800" },
  { value: "commissioned", label: "Commissioned", color: "bg-emerald-100 text-emerald-700" },
  { value: "closed", label: "Closed", color: "bg-slate-200 text-muted" },
];

export const PO_STATUSES: Option<POStatus>[] = [
  { value: "draft", label: "Draft", color: "bg-surface text-foreground/80" },
  { value: "ordered", label: "Ordered", color: "bg-sky-100 text-sky-700" },
  { value: "partial", label: "Partly Received", color: "bg-amber-100 text-amber-800" },
  { value: "received", label: "Received", color: "bg-emerald-100 text-emerald-700" },
  { value: "cancelled", label: "Cancelled", color: "bg-red-100 text-red-700" },
];

export const INVOICE_STATUSES: Option<InvoiceStatus>[] = [
  { value: "draft", label: "Draft", color: "bg-surface text-foreground/80" },
  { value: "issued", label: "Issued", color: "bg-sky-100 text-sky-700" },
  { value: "partially_paid", label: "Part Paid", color: "bg-amber-100 text-amber-800" },
  { value: "paid", label: "Paid", color: "bg-emerald-100 text-emerald-700" },
  { value: "void", label: "Void", color: "bg-red-100 text-red-700" },
];

export const MOVE_TYPES: Option<MoveType>[] = [
  { value: "purchase_receipt", label: "Purchase Receipt", color: "bg-emerald-100 text-emerald-700" },
  { value: "project_issue", label: "Issued to Project", color: "bg-amber-100 text-amber-800" },
  { value: "return", label: "Returned from Site", color: "bg-sky-100 text-sky-700" },
  { value: "adjustment", label: "Adjustment", color: "bg-surface text-foreground/80" },
];

export const PRODUCT_CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: "panel", label: "Solar Panel" },
  { value: "inverter", label: "Inverter" },
  { value: "battery", label: "Battery" },
  { value: "structure", label: "Structure" },
  { value: "cable", label: "Cable" },
  { value: "bos", label: "BOS / Accessories" },
  { value: "other", label: "Other" },
];

export const PAYMENT_MODES: { value: PaymentMode; label: string }[] = [
  { value: "bank", label: "Bank Transfer" },
  { value: "upi", label: "UPI" },
  { value: "cash", label: "Cash" },
  { value: "cheque", label: "Cheque" },
  { value: "loan", label: "Loan Disbursal" },
];

export const categoryLabel = (c: ProductCategory) => PRODUCT_CATEGORIES.find((x) => x.value === c)?.label ?? c;

export const SYSTEM_TYPES: { value: SystemType; label: string }[] = [
  { value: "ongrid", label: "On-grid" },
  { value: "hybrid", label: "Hybrid" },
  { value: "offgrid", label: "Off-grid" },
];
