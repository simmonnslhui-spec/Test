export interface InsurancePlan {
  id: string;
  name: string;
  type: string;
}

export const insurancePlans: InsurancePlan[] = [
  { id: "metlife", name: "MetLife", type: "PPO" },
  { id: "delta-dental", name: "Delta Dental", type: "PPO" },
  { id: "united-healthcare", name: "United Healthcare", type: "PPO" },
  { id: "bcbs", name: "Blue Cross Blue Shield", type: "PPO" },
  { id: "aetna", name: "Aetna", type: "PPO" },
  { id: "cigna", name: "Cigna", type: "PPO" },
  { id: "humana", name: "Humana", type: "PPO" },
  { id: "guardian", name: "Guardian", type: "PPO" },
  { id: "principal", name: "Principal", type: "PPO" },
  { id: "sun-life", name: "Sun Life", type: "PPO" },
  { id: "ameritas", name: "Ameritas", type: "PPO" },
  { id: "lincoln", name: "Lincoln Financial", type: "PPO" },
  { id: "geha", name: "GEHA", type: "PPO" },
  { id: "united-concordia", name: "United Concordia", type: "PPO" },
  { id: "careington", name: "Careington", type: "Discount" },
  { id: "maryland-healthy", name: "Maryland Healthy Smiles", type: "State" },
  { id: "carecredit", name: "CareCredit", type: "Financing" },
  { id: "sunbit", name: "Sunbit", type: "Financing" },
  { id: "lendingclub", name: "LendingClub", type: "Financing" },
  { id: "self-pay", name: "Self-Pay / No Insurance", type: "Self-Pay" },
];
