import type { Lead, SystemType, User } from "../../crm/lib/types";

export type ProductCategory = "panel" | "inverter" | "battery" | "structure" | "cable" | "bos" | "other";

export type Product = {
  _id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  brand?: string;
  modelNo?: string;
  unit: string;
  hsn?: string;
  gstRate: number;
  purchasePrice: number;
  salePrice: number;
  reorderLevel: number;
  wattage?: number;
  capacityKw?: number;
  capacityAh?: number;
  voltage?: number;
  warrantyYears?: number;
  performanceWarrantyYears?: number;
  datasheets?: string[];
  active: boolean;
  onHand: number;
};

export type Warehouse = { _id: string; name: string; address?: string };

export type MoveType = "purchase_receipt" | "project_issue" | "adjustment" | "return";

export type StockMove = {
  _id: string;
  product: Pick<Product, "_id" | "sku" | "name" | "unit"> | string;
  warehouse: Pick<Warehouse, "_id" | "name">;
  qty: number;
  type: MoveType;
  purchaseOrder?: { _id: string; poNo: string } | null;
  project?: { _id: string; projectNo: string } | null;
  note?: string;
  by?: Pick<User, "_id" | "name">;
  createdAt: string;
};

export type Vendor = {
  _id: string;
  name: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  gstin?: string;
  address?: string;
  active: boolean;
};

export type POStatus = "draft" | "ordered" | "partial" | "received" | "cancelled";

export type POItem = {
  _id: string;
  product: Pick<Product, "_id" | "sku" | "name" | "unit">;
  qty: number;
  unitPrice: number;
  receivedQty: number;
};

export type PurchaseOrder = {
  _id: string;
  poNo: string;
  vendor: Vendor;
  warehouse: Pick<Warehouse, "_id" | "name">;
  items: POItem[];
  gstRate: number;
  subtotal: number;
  gstAmount: number;
  total: number;
  status: POStatus;
  expectedAt?: string;
  notes?: string;
  createdAt: string;
};

export type ProjectStage = "survey" | "design" | "procurement" | "installation" | "net_metering" | "commissioned" | "closed";

export type Project = {
  _id: string;
  projectNo: string;
  lead: Pick<Lead, "_id" | "leadNo" | "name">;
  quotation?: { _id: string; quoteNo: string; total: number; status: string } | null;
  customer: { name?: string; phone?: string; email?: string; address?: string; city?: string; state?: string; pincode?: string };
  capacityKW?: number;
  systemType?: SystemType;
  contractValue?: number;
  stage: ProjectStage;
  stageHistory: { stage: ProjectStage; at: string; by?: Pick<User, "_id" | "name"> }[];
  assignedTo?: Pick<User, "_id" | "name"> | null;
  installDate?: string | null;
  commissionedAt?: string | null;
  discomAppNo?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type InvoiceStatus = "draft" | "issued" | "partially_paid" | "paid" | "void";
export type InvoiceItem = { description: string; hsn?: string; qty: number; unitPrice: number };

export type Invoice = {
  _id: string;
  invoiceNo: string;
  project?: { _id: string; projectNo: string; capacityKW?: number } | null;
  customer: { name?: string; phone?: string; email?: string; address?: string; gstin?: string };
  items: InvoiceItem[];
  subtotal: number;
  discountPct: number;
  gstRate: number;
  gstAmount: number;
  total: number;
  amountPaid: number;
  status: InvoiceStatus;
  issuedAt?: string;
  dueDate?: string | null;
  notes?: string;
  createdAt: string;
};

export type PaymentMode = "cash" | "upi" | "bank" | "cheque" | "loan";

export type Payment = {
  _id: string;
  invoice?: { _id: string; invoiceNo: string; customer?: { name?: string } } | string | null;
  doc?: { _id: string; docNo: string; customer?: { name?: string } } | null;
  receiptNo?: string;
  amount: number;
  mode: PaymentMode;
  reference?: string;
  receivedAt: string;
  notes?: string;
  by?: Pick<User, "_id" | "name">;
};

export type ErpSummary = {
  projectsByStage: Partial<Record<ProjectStage, { count: number; kw: number }>>;
  receivable: { amount: number; count: number };
  overdue: { amount: number; count: number };
  collectedThisMonth: number;
  openPOs: { count: number; value: number };
  stockValue: number;
  lowStock: number;
};
