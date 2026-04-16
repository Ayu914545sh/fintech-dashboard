'use client';

import { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchDeals } from '../store/slices/dealsSlice';
import StatCard from '../components/StatCard';
import { GrowthChart, IndustryChart } from '../components/Charts';
import { IndianRupee, Activity, Briefcase, AlertTriangle } from 'lucide-react';

export default function InvestorDashboard() {
  const dispatch = useAppDispatch();
  const { data: deals, loading } = useAppSelector((state) => state.deals);

  useEffect(() => {
    dispatch(fetchDeals());
  }, [dispatch]);

  const stats = useMemo(() => {
    if (!deals.length) return null;
    const totalRaised = deals.reduce((acc, deal) => acc + deal.raised, 0);
    const avgRoi = deals.reduce((acc, deal) => acc + deal.roi, 0) / deals.length;
    const highRisk = deals.filter(d => d.riskLevel === 'High').length;
    
    return {
      activeDeals: deals.length,
      totalRaised: `₹${(totalRaised / 1000000).toFixed(1)}M`,
      avgRoi: `${avgRoi.toFixed(1)}%`,
      highRisk
    };
  }, [deals]);

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Overview</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Track your investments, discover opportunities, and manage risk.</p>
      </header>

      {loading && !deals.length ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          Loading dashboard data...
        </div>
      ) : stats ? (
        <>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: '1.5rem',
            marginBottom: '2rem'
          }}>
            <StatCard 
              title="Active Deals" 
              value={stats.activeDeals.toString()} 
              icon={<Briefcase size={20} />} 
              trend="12" 
              trendUp={true} 
            />
            <StatCard 
              title="Total Raised in Network" 
              value={stats.totalRaised} 
              icon={<IndianRupee size={20} />} 
              trend="2.4M" 
              trendUp={true} 
            />
            <StatCard 
              title="Average Projected ROI" 
              value={stats.avgRoi} 
              icon={<Activity size={20} />} 
              trend="1.2%" 
              trendUp={true} 
            />
            <StatCard 
              title="High Risk Opportunities" 
              value={stats.highRisk.toString()} 
              icon={<AlertTriangle size={20} />} 
              trend="2" 
              trendUp={false} 
            />
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
            gap: '1.5rem'
          }}>
            <GrowthChart />
            <IndustryChart deals={deals} />
          </div>
        </>
      ) : null}
    </div>
  );
}
