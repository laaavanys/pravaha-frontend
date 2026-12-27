import React from 'react';
import { AlertTriangle, CheckCircle, Info, XCircle, X } from 'lucide-react';
import { useToastStore } from '../store';
import { AppIcon } from './AppIcon';

// ===== TOAST CONTAINER =====
export function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  const icons = { success: CheckCircle, error: XCircle, warning: AlertTriangle, info: Info };
  const colors = { success: '#10b981', error: '#ef4444', warning: '#f59e0b', info: '#4f46e5' };

  return (
    <div className="toast-container">
      {toasts.map(toast => {
        const Icon = icons[toast.type];
        const color = colors[toast.type];
        return (
          <div key={toast.id} className="toast">
            <Icon size={16} style={{ color, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{toast.title}</div>
              {toast.message && <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{toast.message}</div>}
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => removeToast(toast.id)} style={{ padding: 4 }}>
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

// ===== STAT CARD =====
interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: { value: number; label: string };
  color?: 'primary' | 'success' | 'warning' | 'danger';
  progress?: number;
}

const colorMap = {
  primary: { bg: 'rgba(79,70,229,0.1)', icon: '#818cf8', text: '#4f46e5' },
  success: { bg: 'rgba(16,185,129,0.1)', icon: '#10b981', text: '#10b981' },
  warning: { bg: 'rgba(245,158,11,0.1)', icon: '#f59e0b', text: '#f59e0b' },
  danger: { bg: 'rgba(239,68,68,0.1)', icon: '#ef4444', text: '#ef4444' },
};

export function StatCard({ title, value, subtitle, icon, trend, color = 'primary', progress }: StatCardProps) {
  const c = colorMap[color];
  return (
    <div className="stat-card">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4, lineHeight: 1.2 }}>{value}</div>
          {subtitle && <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{subtitle}</div>}
        </div>
        {icon && (
          <div style={{ padding: 10, borderRadius: 10, background: c.bg, color: c.icon }}>
            {icon}
          </div>
        )}
      </div>
      {progress !== undefined && (
        <div className="progress-bar" style={{ marginTop: 8 }}>
          <div
            className={`progress-fill progress-fill-${color === 'primary' ? 'primary' : color === 'success' ? 'success' : color === 'warning' ? 'warning' : 'danger'}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      {trend && (
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontSize: 12, color: trend.value >= 0 ? '#10b981' : '#ef4444', fontWeight: 600 }}>
            {trend.value >= 0 ? '+' : ''}{trend.value}%
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{trend.label}</span>
        </div>
      )}
    </div>
  );
}

// ===== PAGE HEADER =====
export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>{actions}</div>}
    </div>
  );
}

// ===== SKELETON LOADER =====
export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div className="card" style={{ padding: 20 }}>
      <div className="skeleton" style={{ height: 16, width: '60%', marginBottom: 12 }} />
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="skeleton" style={{ height: 12, width: `${70 + Math.random() * 30}%`, marginBottom: 8 }} />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {[1,2,3,4,5].map(i => <th key={i}><div className="skeleton" style={{ height: 12, width: 60 }} /></th>)}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r}>
              {[1,2,3,4,5].map(c => <td key={c}><div className="skeleton" style={{ height: 12, width: `${40 + Math.random() * 50}%` }} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ===== EMPTY STATE =====
export function EmptyState({ icon, title, description, action }: { icon: React.ReactNode; title: string; description: string; action?: React.ReactNode }) {
  return (
    <div style={{ textAlign: 'center', padding: '48px 24px' }}>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'center', opacity: 0.4 }}>{icon}</div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>{title}</h3>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: action ? 20 : 0, maxWidth: 320, margin: '0 auto 20px' }}>{description}</p>
      {action}
    </div>
  );
}

// ===== PROGRESS RING =====
export function ProgressRing({ value, size = 80, strokeWidth = 6, color = '#4f46e5', label }: {
  value: number; size?: number; strokeWidth?: number; color?: string; label?: string;
}) {
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} className="progress-ring">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={strokeWidth} className="progress-ring-bg" />
        <circle
          cx={size / 2} cy={size / 2} r={r} strokeWidth={strokeWidth}
          stroke={color} className="progress-ring-fill xp-ring"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      {label && (
        <div style={{ position: 'absolute', textAlign: 'center' }}>
          <div style={{ fontSize: size * 0.2, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>{value}%</div>
          {label && <div style={{ fontSize: size * 0.13, color: 'var(--text-muted)' }}>{label}</div>}
        </div>
      )}
    </div>
  );
}

// ===== BADGE =====
export function Badge({ children, variant = 'neutral' }: { children: React.ReactNode; variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}

// ===== AVATAR =====
export function Avatar({ initials, name, size = 'md', color = '#4f46e5' }: {
  initials: string; name?: string; size?: 'sm' | 'md' | 'lg' | 'xl'; color?: string;
}) {
  return (
    <div
      className={`avatar avatar-${size}`}
      style={{ background: color + '22', color }}
      title={name}
    >
      {initials}
    </div>
  );
}

// ===== TABS =====
export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (t: string) => void }) {
  return (
    <div className="tabs-list">
      {tabs.map(tab => (
        <button key={tab} className={`tab-trigger ${active === tab ? 'active' : ''}`} onClick={() => onChange(tab)}>
          {tab}
        </button>
      ))}
    </div>
  );
}

// ===== MODAL =====
export function Modal({ open, onClose, title, children, footer, size = 'md' }: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode;
  footer?: React.ReactNode; size?: 'sm' | 'md' | 'lg';
}) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  if (!open) return null;
  const maxWidths = { sm: 420, md: 560, lg: 720 };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: maxWidths[size] }}>
        <div className="modal-header">
          <h3 style={{ fontSize: 16, fontWeight: 600 }}>{title}</h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose} style={{ padding: 4 }}><X size={16} /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

// ===== CHART CARD =====
export function ChartCard({ title, subtitle, children, actions }: {
  title: string; subtitle?: string; children: React.ReactNode; actions?: React.ReactNode;
}) {
  return (
    <div className="card" style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{title}</div>
          {subtitle && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{subtitle}</div>}
        </div>
        {actions}
      </div>
      {children}
    </div>
  );
}

// ===== INSIGHT CARD =====
export function InsightCard({ text, source }: { text: string; source: string }) {
  return (
    <div className="insight-card">
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <AppIcon name="sparkles" size={18} color="#818cf8" style={{ marginTop: 2 }} />
        <div>
          <p style={{ fontSize: 13.5, color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>{text}</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6, margin: '6px 0 0' }}>
            {source} — Review with your faculty or mentor before acting on this.
          </p>
        </div>
      </div>
    </div>
  );
}

// ===== SUPPORT STATUS BADGE =====
export function SupportStatusBadge({ status }: { status: 'good' | 'monitor' | 'needs-support' }) {
  const map = {
    'good': { label: 'Good', variant: 'success' as const },
    'monitor': { label: 'Monitor', variant: 'warning' as const },
    'needs-support': { label: 'Needs Support', variant: 'danger' as const },
  };
  const { label, variant } = map[status];
  return <Badge variant={variant}>{label}</Badge>;
}

// Import for useEffect used in Modal
import { useEffect } from 'react';
