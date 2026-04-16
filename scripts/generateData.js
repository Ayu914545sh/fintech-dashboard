const fs = require('fs');
const path = require('path');

// Industries
const industries = ['Fintech', 'Green Energy', 'Healthcare', 'Technology', 'Agriculture', 'Logistics', 'Education', 'Cybersecurity', 'Biotech', 'Real Estate', 'E-commerce', 'AI/ML', 'SpaceTech'];

// Risk Levels
const riskLevels = ['Low', 'Medium', 'High'];

// Helper to get random item
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Helper to get random number
const getRandNum = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate Deals (60 items)
const deals = [];
for (let i = 1; i <= 60; i++) {
  const fundingGoal = getRandNum(1, 50) * 1000000;
  const raisedPercent = getRandNum(10, 95);
  deals.push({
    id: `deal-${i}`,
    companyName: `Company Alpha ${i}`,
    industry: getRandom(industries),
    description: `A fast-growing startup in the ${getRandom(industries)} space, offering cutting-edge solutions to modernize traditional workflows.`,
    roi: getRandNum(5, 30) + (Math.random() > 0.5 ? 0.5 : 0),
    riskLevel: getRandom(riskLevels),
    fundingGoal: fundingGoal,
    raised: Math.floor(fundingGoal * (raisedPercent / 100))
  });
}

// Generate Investors (15 items)
const investorTypes = ['Angel', 'VC', 'Corporate', 'Institutional'];
const investors = [];
for (let i = 1; i <= 15; i++) {
  investors.push({
    id: `inv-${i}`,
    name: `Investor Group ${i}`,
    type: getRandom(investorTypes),
    description: `Leading ${getRandom(investorTypes)} investor with deep expertise in scaling early-stage companies.`,
    preferredIndustries: [getRandom(industries), getRandom(industries)],
    totalInvestments: getRandNum(10, 100),
    activeDeals: getRandNum(2, 10)
  });
}

fs.writeFileSync(path.join(__dirname, '../src/data/deals.json'), JSON.stringify(deals, null, 2));
fs.writeFileSync(path.join(__dirname, '../src/data/investors.json'), JSON.stringify(investors, null, 2));

console.log('Successfully generated JSON data files in src/data!');
