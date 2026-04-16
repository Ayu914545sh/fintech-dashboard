'use client';

import { useEffect, useState } from 'react';
import { Deal } from '../../data/mockDeals';
import { dealService } from '../../services/dealService';
import DealCard from '../../components/DealCard';
import { Bookmark } from 'lucide-react';
import Link from 'next/link';

export default function MyInterests() {
  const [savedDeals, setSavedDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSaved = async () => {
      const savedStr = localStorage.getItem('myInterests');
      if (savedStr) {
        const ids: string[] = JSON.parse(savedStr);
        // In a real app we'd fetch these in bulk via API
        const allDeals = await dealService.getDeals();
        const found = allDeals.filter(d => ids.includes(d.id));
        setSavedDeals(found);
      }
      setLoading(false);
    };
    
    fetchSaved();
  }, []);

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Bookmark size={28} color="var(--accent-primary)" /> My Interests
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Track and manage the investment opportunities you've bookmarked.</p>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          Loading saved interests...
        </div>
      ) : savedDeals.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <Bookmark size={48} color="var(--border-color)" />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>No Saved Deals</h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>
            You haven't bookmarked any investment opportunities yet. Go to the Deal Explorer to find exciting prospects.
          </p>
          <Link href="/deals" style={{ 
            marginTop: '1rem', padding: '0.75rem 1.5rem', 
            background: 'var(--accent-primary)', color: '#0f1115', 
            borderRadius: 'var(--radius-md)', fontWeight: 600 
          }}>
            Explore Deals
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {savedDeals.map(deal => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      )}
    </div>
  );
}
