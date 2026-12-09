export type AmcVisit = { _id: string; due: string; done: boolean; doneAt?: string; notes?: string };
export type Amc = {
  _id: string;
  contractNo: string;
  date: string;
  customer: { name: string; phone?: string; email?: string; address?: string; state?: string; gstin?: string };
  systemKw?: number;
  systemType?: string;
  startDate: string;
  endDate: string;
  visitsPerYear: number;
  amount: number;
  gstRate: number;
  scope: string[];
  exclusions: string[];
  status: "draft" | "active" | "expired" | "cancelled";
  visits: AmcVisit[];
  notes?: string;
};

export const AMC_SCOPE = [
  "Preventive maintenance visits as per the schedule below",
  "Cleaning of solar PV modules during each visit",
  "Checking and tightening of DC/AC connections, MC4 connectors and terminations",
  "Inspection of ACDB/DCDB, MCBs, fuses and SPDs",
  "Earthing and lightning arrester resistance check",
  "Inverter health check, error log review and firmware advice",
  "Battery health check (where applicable)",
  "Generation report and recommendations after each visit",
];
export const AMC_EXCLUSIONS = [
  "Replacement parts and consumables (charged at actuals after approval)",
  "Damage due to natural calamities, theft, vandalism or tampering",
  "Manufacturer warranty claims are coordinated but governed by the manufacturer's terms",
  "Structural repairs, civil work and roof waterproofing",
  "Breakdown calls beyond the scheduled visits are charged per visit",
];
