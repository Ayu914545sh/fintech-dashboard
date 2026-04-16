'use client';

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/StatCard';
import { Users, Filter, BarChart2, Target } from 'lucide-react';

export default function CorporateDashboard() {
  const corporateStats = {
    totalFunding: '₹124.5M',
    totalInvestors: 1845,
    conversionRate: '12.4%',
    activeCampaigns: 8
  };

  const fundingTrends = [
    { month: 'Jan', amount: 15 },
    { month: 'Feb', amount: 18 },
    { month: 'Mar', amount: 25 },
    { month: 'Apr', amount: 22 },
    { month: 'May', amount: 35 },
    { month: 'Jun', amount: 45 },
  ];

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Corporate Analytics</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Monitor your fundraising campaigns and investor engagement.</p>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <StatCard 
          title="Total Funding Raised" 
          value={corporateStats.totalFunding} 
          icon={<BarChart2 size={20} />} 
          trend="14.5M" 
          trendUp={true} 
        />
        <StatCard 
          title="Active Investors" 
          value={corporateStats.totalInvestors.toString()} 
          icon={<Users size={20} />} 
          trend="124" 
          trendUp={true} 
        />
        <StatCard 
          title="Conversion Rate" 
          value={corporateStats.conversionRate} 
          icon={<Filter size={20} />} 
          trend="2.1%" 
          trendUp={true} 
        />
        <StatCard 
          title="Active Campaigns" 
          value={corporateStats.activeCampaigns.toString()} 
          icon={<Target size={20} />} 
          trend="1" 
          trendUp={true} 
        />
      </div>

      <div className="card" style={{ height: '400px' }}>
        <h3 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Funding Timeline (Millions INR)</h3>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={fundingTrends} margin={{ top: 10, right: 30, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <XAxis dataKey="month" stroke="var(--text-secondary)" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
            <YAxis stroke="var(--text-secondary)" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
            <Tooltip 
              cursor={{ fill: 'var(--bg-tertiary)' }}
              contentStyle={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
              itemStyle={{ color: 'var(--accent-primary)' }}
            />
            <Bar dataKey="amount" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
