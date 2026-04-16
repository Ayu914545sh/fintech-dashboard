import investorsData from './investors.json';

export interface Investor {
  id: string;
  name: string;
  type: 'Angel' | 'VC' | 'Corporate' | 'Institutional' | string;
  description: string;
  preferredIndustries: string[];
  totalInvestments: number;
  activeDeals: number;
}

export const mockInvestors: Investor[] = investorsData as Investor[];
