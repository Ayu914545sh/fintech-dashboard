'use client';

import { useState, useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchDeals } from '../../store/slices/dealsSlice';
import DealCard from '../../components/DealCard';
import { useDebounce } from '../../hooks/useDebounce';
import { Search, Filter, SortDesc } from 'lucide-react';
import { calculateDealScore } from '../../utils/dealScoring';

export default function DealExplorer() {
  const dispatch = useAppDispatch();
  const { data: deals, loading } = useAppSelector((state) => state.deals);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [industryFilter, setIndustryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  
  const debouncedSearch = useDebounce(searchTerm, 150);

  useEffect(() => {
    dispatch(fetchDeals({
      search: debouncedSearch,
      riskLevel: riskFilter !== 'All' ? riskFilter : undefined,
      industry: industryFilter !== 'All' ? industryFilter : undefined
    }));
  }, [dispatch, debouncedSearch, riskFilter, industryFilter]);

  const industries = useMemo(() => {
    const set = new Set<string>();
    // Simulating collecting all unique industries from the initial mock fetch
    deals.forEach(d => set.add(d.industry));
    return ['All', ...Array.from(set)];
  }, [deals]);

  const displayedDeals = useMemo(() => {
    let result = [...deals];
    
    // Apply sorting
    if (sortBy === 'roi') {
      result.sort((a, b) => b.roi - a.roi);
    } else if (sortBy === 'match') {
      // Simulate user preference from local storage or context (hardcoding generic preference for demo)
      const prefs = { targetRisk: 'Low', preferredIndustries: ['Fintech', 'Technology', 'Healthcare'] };
      result = result.map(deal => ({
        ...deal,
        matchScore: calculateDealScore(deal, prefs)
      })).sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
    }
    
    return result;
  }, [deals, sortBy]);

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Deal Explorer</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Find and filter the best investment opportunities.</p>
        </div>
      </header>

      <div className="card" style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search companies or industries..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '0.75rem 1rem 0.75rem 2.5rem', 
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              outline: 'none'
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Filter size={18} style={{ color: 'var(--text-secondary)' }} />
          <select 
            value={riskFilter} 
            onChange={(e) => setRiskFilter(e.target.value)}
            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}
          >
            <option value="All">All Risks</option>
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
          </select>
          
          <select 
            value={industryFilter} 
            onChange={(e) => setIndustryFilter(e.target.value)}
            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}
          >
            {industries.map(ind => (
              <option key={ind} value={ind}>{ind === 'All' ? 'All Industries' : ind}</option>
            ))}
          </select>
          
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)', margin: '0 0.5rem' }}></div>
          
          <SortDesc size={18} style={{ color: 'var(--text-secondary)' }} />
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'var(--bg-primary)', color: 'var(--text-primary)', outline: 'none' }}
          >
            <option value="default">Sort by Default</option>
            <option value="roi">Highest ROI</option>
            <option value="match">Best Match Score</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          Loading deals...
        </div>
      ) : deals.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          No deals found matching your criteria.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {displayedDeals.map(deal => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      )}
    </div>
  );
}
