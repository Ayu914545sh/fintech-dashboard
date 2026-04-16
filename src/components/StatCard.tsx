import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
}

export default function StatCard({ title, value, icon, trend, trendUp }: StatCardProps) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>{title}</span>
        <div style={{ color: 'var(--accent-primary)', padding: '0.5rem', background: 'rgba(74, 222, 128, 0.1)', borderRadius: '8px' }}>
          {icon}
        </div>
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 700 }}>
        {value}
      </div>
      {trend && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
          <span style={{ 
            color: trendUp ? 'var(--success)' : 'var(--danger)',
            fontWeight: 600
          }}>
            {trendUp ? '+' : '-'}{trend}
          </span>
          <span style={{ color: 'var(--text-tertiary)' }}>vs last month</span>
        </div>
      )}
    </div>
  );
}
