// All locality copy, keyed "district/locality". A locality with copy here is indexed and in the sitemap.

import { RANCHI } from "./ranchi";
import { EAST_SINGHBHUM } from "./east-singhbhum";
import { SARAIKELA, BOKARO } from "./saraikela-bokaro";
import { DHANBAD, HAZARIBAGH } from "./dhanbad-hazaribagh";
import { RAMGARH, DEOGHAR, GIRIDIH, DUMKA, KODERMA, CHATRA } from "./north-jharkhand";
import { PALAMU, GARHWA, LATEHAR, GODDA, SAHIBGANJ, PAKUR, JAMTARA, GUMLA, LOHARDAGA, KHUNTI, SIMDEGA, WEST_SINGHBHUM } from "./rest-jharkhand";

export const ALL_LOCALITY_CONTENT: Record<string, string[]> = {
  ...RANCHI, ...EAST_SINGHBHUM, ...SARAIKELA, ...BOKARO, ...DHANBAD, ...HAZARIBAGH,
  ...RAMGARH, ...DEOGHAR, ...GIRIDIH, ...DUMKA, ...KODERMA, ...CHATRA,
  ...PALAMU, ...GARHWA, ...LATEHAR, ...GODDA, ...SAHIBGANJ, ...PAKUR, ...JAMTARA,
  ...GUMLA, ...LOHARDAGA, ...KHUNTI, ...SIMDEGA, ...WEST_SINGHBHUM,
};
