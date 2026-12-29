// Known codes that appear inside a CIN.
// Sources: docs/requirements.md, sections 4.3 and 4.4.
// Codes with an unconfirmed meaning are left out on purpose:
//   states: CG (one published list says Chhattisgarh)
//   types:  ULL, FLC and PLN

export const STATES = {
  AN: "Andaman & Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  // CT is supported by a real company's CIN (L27106CT1999PLC013756, from Raipur) and
  // secondary sources. It is not confirmed by an official MCA code list.
  CT: "Chhattisgarh",
  DC: "Delhi",
  DD: "Daman & Diu",
  DL: "Delhi",
  DN: "Dadra & Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu & Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LD: "Lakshadweep",
  LH: "Ladakh",
  ME: "Maharashtra",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MR: "Maharashtra",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha",
  PB: "Punjab",
  PN: "Maharashtra",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TG: "Telangana",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  TZ: "Tamil Nadu",
  UP: "Uttar Pradesh",
  UR: "Uttarakhand",
  UT: "Uttarakhand",
  UW: "Uttar Pradesh",
  WB: "West Bengal",
  WR: "West Bengal",
};

export const COMPANY_TYPES = {
  FTC: "Private subsidiary of a foreign company",
  GAP: "Public guarantee and association company",
  GAT: "Private guarantee and association company",
  GOI: "Union government company",
  NPL: "Not-for-profit (Section 8) company",
  OPC: "One Person Company",
  PLC: "Public limited company",
  PTC: "Private limited company",
  SGC: "State government company",
  ULT: "Private company with unlimited liability",
};

// Cautions that must be shown together with a type's meaning.
export const TYPE_NOTES = {
  NPL: "This meaning comes from secondary sources, not from official data.",
};
