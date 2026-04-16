'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { dealService } from '../../../services/dealService';
import { Deal } from '../../../data/mockDeals';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Bookmark, BookmarkCheck, ArrowLeft, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function DealDetails() {
  const params = useParams();
  const id = params.id as string;
  
  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    dealService.getDealById(id).then(d => {
      setDeal(d || null);
      setLoading(false);
      
      // Check local storage
      const savedStr = localStorage.getItem('myInterests');
      if (savedStr) {
        const savedDeals: string[] = JSON.parse(savedStr);
        if (savedDeals.includes(id)) {
          setIsSaved(true);
        }
      }
    });
  }, [id]);

  const handleSave = () => {
    const savedStr = localStorage.getItem('myInterests');
    let savedDeals: string[] = savedStr ? JSON.parse(savedStr) : [];
    
    if (isSaved) {
      savedDeals = savedDeals.filter(d => d !== id);
    } else {
      savedDeals.push(id);
    }
    
    localStorage.setItem('myInterests', JSON.stringify(savedDeals));
    setIsSaved(!isSaved);
  };

  const projectionData = [
    { year: 2025, value: deal?.raised || 0 },
    { year: 2026, value: (deal?.raised || 0) * (1 + ((deal?.roi || 0) / 100)) },
    { year: 2027, value: (deal?.raised || 0) * Math.pow(1 + ((deal?.roi || 0) / 100), 2) },
    { year: 2028, value: (deal?.raised || 0) * Math.pow(1 + ((deal?.roi || 0) / 100), 3) },
  ];

  if (loading) return <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>Loading Deal Overview...</div>;
  if (!deal) return <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--danger)' }}>Deal Not Found.</div>;

  return (
    <div className="animate-fade-in">
      <Link href="/deals" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <ArrowLeft size={16} /> Back to Explorer
      </Link>
      
      <header className="card" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{deal.companyName}</h1>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)' }}>{deal.industry}</span>
            <span className={`badge ${deal.riskLevel === 'Low' ? 'badge-success' : deal.riskLevel === 'High' ? 'badge-danger' : 'badge-warning'}`}>
              Risk: {deal.riskLevel}
            </span>
          </div>
        </div>
        <button 
          onClick={handleSave}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '0.5rem', 
            padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', 
            backgroundColor: isSaved ? 'var(--bg-tertiary)' : 'var(--accent-primary)',
            color: isSaved ? 'var(--text-primary)' : '#0f1115',
            fontWeight: 600,
            transition: 'all 0.2s'
          }}
        >
          {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
          {isSaved ? 'Saved to Interests' : 'Save Investment'}
        </button>
      </header>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
        {['overview', 'financials', 'projections'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '1rem 1.5rem',
              textTransform: 'capitalize',
              fontWeight: 500,
              color: activeTab === tab ? 'var(--accent-primary)' : 'var(--text-secondary)',
              borderBottom: activeTab === tab ? '2px solid var(--accent-primary)' : '2px solid transparent',
              transition: 'all 0.2s'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="card" style={{ minHeight: '300px' }}>
        {activeTab === 'overview' && (
          <div className="animate-fade-in">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>About the Company</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '800px' }}>
              {deal.description} This company is positioned to disrupt the {deal.industry} market by developing robust, scalable solutions.
              With a primary focus on market expansion, they are targeting major milestones in the next 18 months.
            </p>
          </div>
        )}

        {activeTab === 'financials' && (
          <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Funding Goal</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>₹{(deal.fundingGoal / 1000000).toFixed(1)}M</p>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Amount Raised</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--success)' }}>₹{(deal.raised / 1000000).toFixed(1)}M</p>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Projected IRR (ROI)</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-primary)' }}>{deal.roi}%</p>
            </div>
            {/* Simple progress bar */}
            <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Funding Progress</span>
                <span style={{ fontWeight: 600 }}>{Math.round((deal.raised / deal.fundingGoal) * 100)}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${(deal.raised / deal.fundingGoal) * 100}%`, height: '100%', backgroundColor: 'var(--accent-primary)' }}></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projections' && (
          <div className="animate-fade-in" style={{ height: '400px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={20} color="var(--accent-primary)" /> Valuation Growth (Projected)
            </h3>
            <ResponsiveContainer width="100%" height="80%">
              <LineChart data={projectionData} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--text-secondary)" tick={{fontSize: 12}} />
                <YAxis stroke="var(--text-secondary)" tick={{fontSize: 12}} tickFormatter={(value) => `₹${(value/1000000).toFixed(1)}M`} />
                <Tooltip 
                  formatter={(value: number) => [`₹${(value/1000000).toFixed(2)}M`, 'Estimated Value']}
                  contentStyle={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="value" stroke="var(--accent-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--bg-primary)' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
