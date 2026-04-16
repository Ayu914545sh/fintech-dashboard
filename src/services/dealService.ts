import { Deal, mockDeals } from '../data/mockDeals';

// Utility for simulated delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const dealService = {
  async getDeals(filters?: { search?: string; riskLevel?: string; industry?: string }): Promise<Deal[]> {
    await delay(300); // Artificial delay to simulate network
    
    let filtered = [...mockDeals];
    
    if (filters) {
      if (filters.search) {
        const query = filters.search.toLowerCase();
        filtered = filtered.filter(d => d.companyName.toLowerCase().includes(query) || d.industry.toLowerCase().includes(query));
      }
      if (filters.riskLevel) {
        filtered = filtered.filter(d => d.riskLevel === filters.riskLevel);
      }
      if (filters.industry) {
        filtered = filtered.filter(d => d.industry === filters.industry);
      }
    }
    
    return filtered;
  },

  async getDealById(id: string): Promise<Deal | undefined> {
    await delay(400);
    return mockDeals.find(d => d.id === id);
  }
};
