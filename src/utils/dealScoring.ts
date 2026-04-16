import { Deal } from '../data/mockDeals';

// Simple scoring algorithm that can be memoized
export function calculateDealScore(deal: Deal, userPreferences: {
  targetRisk?: string,
  preferredIndustries?: string[]
}): number {
  let score = 50; // Base score out of 100

  // Risk match (up to 20 pts)
  if (userPreferences.targetRisk && deal.riskLevel === userPreferences.targetRisk) {
    score += 20;
  } else if (deal.riskLevel === 'Low') {
    score += 10;
  }

  // Industry match (up to 15 pts)
  if (userPreferences.preferredIndustries?.includes(deal.industry)) {
    score += 15;
  }

  // ROI attractiveness (up to 15 pts)
  if (deal.roi > 15) {
    score += 15;
  } else if (deal.roi > 10) {
    score += 10;
  } else {
    score += 5;
  }

  // Safe boundaries check
  return Math.min(Math.max(score, 0), 100);
}
