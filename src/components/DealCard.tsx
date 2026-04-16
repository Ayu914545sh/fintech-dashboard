import Link from 'next/link';
import { Deal } from '../data/mockDeals';

export default function DealCard({ deal }: { deal: Deal }) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'badge-success';
      case 'High': return 'badge-danger';
      default: return 'badge-warning';
    }
  };

  return (
    <Link href={`/deals/${deal.id}`}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{deal.companyName}</h3>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{deal.industry}</span>
          </div>
          {deal.matchScore && (
            <div className="badge badge-success" style={{ fontSize: '0.7rem' }}>
              Match: {deal.matchScore}%
            </div>
          )}
        </div>
        
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem', flex: 1 }}>
          {deal.description}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Target ROI</p>
            <p style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{deal.roi}%</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Risk Level</p>
            <span className={`badge ${getRiskColor(deal.riskLevel)}`}>{deal.riskLevel}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
