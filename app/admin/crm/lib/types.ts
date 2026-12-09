export type Role = "admin" | "sales";

export type User = {
  _id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  active: boolean;
};

export type Stage = "new" | "contacted" | "qualified" | "survey_scheduled" | "survey_done" | "quoted" | "followup" | "negotiation" | "won" | "lost";
export type Source = "indiamart" | "justdial" | "google_business" | "ads" | "website" | "whatsapp" | "calculator" | "call" | "referral" | "walk-in" | "franchise" | "prospect_finder" | "unknown" | "other";
export type Segment = "residential" | "commercial" | "industrial" | "resco";
export type SystemType = "ongrid" | "hybrid" | "offgrid";

export type Lead = {
  _id: string;
  leadNo: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  source: Source;
  segment: Segment;
  monthlyBill?: number;
  monthlyUnits?: number;
  roofArea?: number;
  roofType?: string;
  connectionType?: "1-phase" | "3-phase";
  requiredKW?: number;
  systemType?: SystemType;
  stage: Stage;
  lostReason?: string;
  assignedTo?: Pick<User, "_id" | "name"> | null;
  nextFollowUpAt?: string | null;
  expectedValue?: number;
  notes?: string;
  company?: string;
  requirement?: string;
  labels?: string[];
  important?: boolean;
  disposition?: Disposition | null;
  location?: { lat?: number; lng?: number; mapsUrl?: string };
  lastContactedAt?: string;
  score?: number;
  tier?: "hot" | "warm" | "cold";
  paperwork?: { key: string; done: boolean; doneAt?: string; note?: string; link?: string }[];
  createdAt: string;
  updatedAt: string;
};

export type Disposition = "interested" | "call_not_picked" | "call_tomorrow" | "call_again" | "busy" | "in_future" | "need_quotation" | "quotation_sent" | "irrelevant";

export type Reminder = { _id: string; lead?: Pick<Lead, "_id" | "name" | "phone" | "city" | "company" | "stage" | "disposition" | "requirement" | "leadNo"> | null; title: string; notes?: string; dueAt: string; priority: "low" | "normal" | "high"; done: boolean };
export type TimelineItem = { kind: "activity" | "note" | "reminder"; id: string; type?: string; text?: string; title?: string; notes?: string; at: string; by?: string; done?: boolean; priority?: string; pinned?: boolean };

export type ActivityType = "call" | "whatsapp" | "email" | "visit" | "survey" | "note" | "stage_change";

export type Activity = {
  _id: string;
  type: ActivityType;
  outcome?: string;
  notes?: string;
  completedAt?: string;
  by?: Pick<User, "_id" | "name">;
  createdAt: string;
};

export type QuoteItem = { description: string; modelNo?: string; qty: number; unitPrice: number };
export type QuoteStatus = "draft" | "sent" | "accepted" | "rejected";

export type Quotation = {
  _id: string;
  quoteNo: string;
  lead: Pick<Lead, "_id" | "name" | "leadNo" | "phone"> & Partial<Lead>;
  items: QuoteItem[];
  subtotal: number;
  discountPct: number;
  gstRate: number;
  gstAmount: number;
  total: number;
  validTill?: string;
  status: QuoteStatus;
  terms?: string;
  createdAt: string;
};

export type DashboardSummary = {
  byStage: Partial<Record<Stage, { count: number; value: number }>>;
  dueToday: number;
  overdue: number;
  wonThisMonth: { count: number; value: number };
  byRep: { _id: string | null; name: string; total: number; won: number }[];
};
