export type Size = 'XS' | 'Small' | 'Medium' | 'Large' | 'XL';
export interface EstimateInput {
  size: Size; colors: string[]; location: string; age: string; skin: string;
  professional: boolean; coverup: boolean; state: string;
}
export interface WhyFactor { name: string; reason: string; source: string; learnMore: string; points: number; impact: string }
export interface Estimate {
  perSessionCost: number; totalCostLow: number; totalCostHigh: number;
  sessionsLow: number; sessionsHigh: number;
  timelineMonthsLow: number; timelineMonthsHigh: number;
  reliabilityStars: number; reliabilityLabel: string; reliabilityReason: string;
  whyFactors: WhyFactor[]; complexity: string;
}
export function calculateEstimate(input: EstimateInput): Estimate;
