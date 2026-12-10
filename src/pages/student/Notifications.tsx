import React, { useState } from 'react';
import { Bell, Check, CheckCheck, Filter } from 'lucide-react';
import { PageHeader, Tabs, EmptyState } from '../../components/UI';
import { notifications as mockNotifications } from '../../data/mockData';
import { useNotificationStore } from '../../store';
import type { Notification } from '../../types';

const typeIcon: Record<string, string> = {
  'assignment-deadline': '📋',
  'assignment-evaluated': '✅',
  'achievement': '🏆',
  'mentor-request': '🤝',
  'mentor-response': '👨‍🏫',
  'announcement': '📢',
  'system': '⚙️',
};

const typeLabel: Record<string, string> = {
  'assignment-deadline': 'Assignment Deadline',
  'assignment-evaluated': 'Assignment Evaluated',
  'achievement': 'Achievement',
  'mentor-request': 'Mentor Request',
  'mentor-response': 'Mentor Response',
  'announcement': 'Announcement',
  'system': 'System',
};

const typeBg: Record<string, string> = {
  'assignment-deadline': 'rgba(239,68,68,0.08)',
  'assignment-evaluated': 'rgba(16,185,129,0.08)',
  'achievement': 'rgba(245,158,11,0.08)',
  'mentor-request': 'rgba(8,145,178,0.08)',
  'mentor-response': 'rgba(8,145,178,0.08)',
  'announcement': 'rgba(79,70,229,0.08)',
  'system': 'rgba(148,163,184,0.08)',
};

function NotificationItem({ notification, onMarkRead }: { notification: Notification; onMarkRead: (id: string) => void }) {
  const icon = typeIcon[notification.type] || '🔔';
  const bg = typeBg[notification.type] || 'transparent';
  const label = typeLabel[notification.type] || 'Notification';
  const timeAgo = (() => {
    const diff = Date.now() - new Date(notification.createdAt).getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(hours / 24);
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  })();

  return (
    <div style={{
      display: 'flex', gap: 14, padding: '14px 18px',
      borderBottom: '1px solid var(--border-subtle)',
      background: notification.read ? 'transparent' : bg,
      transition: 'background 0.2s',
      cursor: 'default',
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 12, flexShrink: 0,
        background: notification.read ? 'var(--bg-surface-elevated)' : bg,
        border: `1px solid ${notification.read ? 'var(--border-default)' : 'rgba(255,255,255,0.1)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
      }}>
        {icon}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 3 }}>
          <div>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {label}
            </span>
            {!notification.read && (
              <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: '#4f46e5', marginLeft: 8, verticalAlign: 'middle' }} />
            )}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>{timeAgo}</div>
        </div>
        <div style={{ fontSize: 14, fontWeight: notification.read ? 400 : 600, marginBottom: 3 }}>{notification.title}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{notification.message}</div>
      </div>

      {!notification.read && (
        <button
          className="btn btn-ghost btn-sm"
          style={{ padding: 4, flexShrink: 0, alignSelf: 'flex-start' }}
          onClick={() => onMarkRead(notification.id)}
          title="Mark as read"
        >
          <Check size={14} />
        </button>
      )}
    </div>
  );
}

export default function NotificationsPage() {
  const { markAsRead, markAllAsRead } = useNotificationStore();
  const [localNotifications, setLocalNotifications] = useState<Notification[]>(mockNotifications);
  const [activeTab, setActiveTab] = useState('All');

  const unread = localNotifications.filter(n => !n.read);
  const tabs = ['All', 'Unread', 'Assignments', 'Achievements', 'Announcements'];

  const filtered = localNotifications.filter(n => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Unread') return !n.read;
    if (activeTab === 'Assignments') return n.type.startsWith('assignment');
    if (activeTab === 'Achievements') return n.type === 'achievement';
    if (activeTab === 'Announcements') return n.type === 'announcement' || n.type === 'system';
    return true;
  });

  const handleMarkRead = (id: string) => {
    setLocalNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    markAsRead(id);
  };

  const handleMarkAllRead = () => {
    setLocalNotifications(prev => prev.map(n => ({ ...n, read: true })));
    markAllAsRead();
  };

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="Notifications"
        subtitle={`${unread.length} unread notification${unread.length !== 1 ? 's' : ''}`}
        actions={
          unread.length > 0 ? (
            <button className="btn btn-secondary btn-sm" onClick={handleMarkAllRead}>
              <CheckCheck size={14} /> Mark all read
            </button>
          ) : undefined
        }
      />

      {/* Stats */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        {[
          { label: 'Total', value: localNotifications.length, color: '#818cf8' },
          { label: 'Unread', value: unread.length, color: '#ef4444' },
          { label: 'Assignments', value: localNotifications.filter(n => n.type.startsWith('assignment')).length, color: '#f59e0b' },
          { label: 'Achievements', value: localNotifications.filter(n => n.type === 'achievement').length, color: '#10b981' },
        ].map(s => (
          <div key={s.label} style={{
            padding: '8px 14px', borderRadius: 8, background: 'var(--bg-surface)',
            border: '1px solid var(--border-default)', display: 'flex', gap: 8, alignItems: 'center'
          }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.value}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.label}</span>
          </div>
        ))}
      </div>

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      <div className="card" style={{ padding: 0, overflow: 'hidden', marginTop: 16 }}>
        {filtered.length === 0 ? (
          <EmptyState
            icon={<Bell size={40} />}
            title={`No ${activeTab.toLowerCase()} notifications`}
            description="You're all caught up!"
          />
        ) : (
          filtered.map(notification => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onMarkRead={handleMarkRead}
            />
          ))
        )}
      </div>
    </div>
  );
}
