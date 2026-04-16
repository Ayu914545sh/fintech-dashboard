import dealsData from './deals.json';

export interface Deal {
  id: string;
  companyName: string;
  industry: string;
  description: string;
  roi: number; // Percentage
  riskLevel: 'Low' | 'Medium' | 'High' | string;
  fundingGoal: number;
  raised: number;
  matchScore?: number; // Calculated on frontend
}

export const mockDeals: Deal[] = dealsData as Deal[];
