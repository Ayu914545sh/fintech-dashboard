import { Investor, mockInvestors } from '../data/mockInvestors';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const investorService = {
  async getInvestors(filters?: { search?: string; type?: string }): Promise<Investor[]> {
    await delay(300); // Artificial delay to simulate network latency
    
    let filtered = [...mockInvestors];
    
    if (filters) {
      if (filters.search) {
        const query = filters.search.toLowerCase();
        filtered = filtered.filter(i => 
          i.name.toLowerCase().includes(query) || 
          i.description.toLowerCase().includes(query)
        );
      }
      if (filters.type) {
        filtered = filtered.filter(i => i.type === filters.type);
      }
    }
    
    return filtered;
  },

  async getInvestorById(id: string): Promise<Investor | undefined> {
    await delay(300);
    return mockInvestors.find(i => i.id === id);
  }
};
