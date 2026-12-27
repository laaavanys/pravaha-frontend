import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, ClipboardList, Code2, Trophy, Users, MessageSquare,
  Bell, User, Settings, ChevronLeft, ChevronRight, Menu, X, Sun, Moon, Search,
  LogOut, ChevronDown, Briefcase, GraduationCap, Shield, BarChart3, UserCheck,
  Lightbulb, Star
} from 'lucide-react';
import { useAuthStore, useNotificationStore } from '../store';
import type { UserRole } from '../types';
import { notifications as mockNotifications } from '../data/mockData';
import { useCommandPalette } from './CommandPalette';

const studentNav = [
  { section: 'OVERVIEW', items: [{ icon: LayoutDashboard, label: 'Dashboard', path: '/student/dashboard' }] },
  {
    section: 'LEARNING', items: [
      { icon: BookOpen, label: 'Academics', path: '/student/academics' },
      { icon: ClipboardList, label: 'Assignments', path: '/student/assignments' },
      { icon: Code2, label: 'Coding Activity', path: '/student/coding' },
    ]
  },
  {
    section: 'GROWTH', items: [
      { icon: Trophy, label: 'Gamification', path: '/student/gamification' },
      { icon: Users, label: 'Mentorship', path: '/student/mentorship' },
      { icon: Briefcase, label: 'Interview Exp.', path: '/student/interviews' },
    ]
  },
  {
    section: 'ASSISTANCE', items: [
      { icon: MessageSquare, label: 'AI Assistant', path: '/student/chatbot' },
      { icon: Bell, label: 'Notifications', path: '/student/notifications' },
    ]
  },
  {
    section: 'PROFILE', items: [
      { icon: User, label: 'My Profile', path: '/student/profile' },
      { icon: Settings, label: 'Settings', path: '/student/settings' },
    ]
  },
];

const facultyNav = [
  { section: 'OVERVIEW', items: [{ icon: LayoutDashboard, label: 'Dashboard', path: '/faculty/dashboard' }] },
  {
    section: 'STUDENTS', items: [
      { icon: GraduationCap, label: 'My Students', path: '/faculty/students' },
      { icon: ClipboardList, label: 'Assignments', path: '/faculty/assignments' },
      { icon: BarChart3, label: 'Insights', path: '/faculty/insights' },
    ]
  },
  {
    section: 'MENTORSHIP', items: [
      { icon: UserCheck, label: 'Mentorship', path: '/faculty/mentorship' },
    ]
  },
  {
    section: 'COMMUNICATION', items: [
      { icon: Bell, label: 'Notifications', path: '/faculty/notifications' },
    ]
  },
  {
    section: 'PROFILE', items: [
      { icon: User, label: 'My Profile', path: '/faculty/profile' },
      { icon: Settings, label: 'Settings', path: '/faculty/settings' },
    ]
  },
];

const adminNav = [
  { section: 'OVERVIEW', items: [{ icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' }] },
  {
    section: 'MANAGEMENT', items: [
      { icon: Users, label: 'All Users', path: '/admin/users' },
      { icon: GraduationCap, label: 'Students', path: '/admin/students' },
      { icon: Briefcase, label: 'Faculty', path: '/admin/faculty' },
      { icon: Shield, label: 'Roles', path: '/admin/roles' },
    ]
  },
  {
    section: 'SYSTEM', items: [
      { icon: Settings, label: 'Configuration', path: '/admin/configuration' },
      { icon: Lightbulb, label: 'Analytics', path: '/admin/analytics' },
    ]
  },
];

const navByRole: Record<UserRole, typeof studentNav> = {
  student: studentNav,
  faculty: facultyNav,
  admin: adminNav,
};

function PravahaLogo({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="sidebar-logo">
      <div style={{
        width: 32, height: 32, borderRadius: 8,
        background: 'linear-gradient(135deg, #4f46e5, #06b6d4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0
      }}>
        <span style={{ color: '#fff', fontWeight: 800, fontSize: 14 }}>P</span>
      </div>
      {!collapsed && (
        <div className="sidebar-logo-text">
          <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 16, letterSpacing: '-0.3px' }}>
            PRAVAHA
          </div>
          <div style={{ color: '#475569', fontSize: 10, letterSpacing: '0.05em' }}>
            Student Platform
          </div>
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  const { user, sidebarCollapsed, mobileSidebarOpen, toggleSidebar, toggleMobileSidebar } = useAuthStore();
  const location = useLocation();
  const nav = user ? navByRole[user.role] : studentNav;
  // The mobile drawer always shows full labels, even if collapsed on desktop
  const collapsed = sidebarCollapsed && !mobileSidebarOpen;

  return (
    <>
      {/* Mobile overlay */}
      {mobileSidebarOpen && (
        <div
          className="modal-overlay"
          style={{ zIndex: 99, background: 'rgba(0,0,0,0.6)' }}
          onClick={toggleMobileSidebar}
        />
      )}

      <nav
        className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileSidebarOpen ? 'mobile-open' : ''}`}
        style={{ overflowY: 'auto' }}
      >
        <PravahaLogo collapsed={collapsed} />

        <div style={{ flex: 1, paddingBottom: 16, overflowY: 'auto' }}>
          {nav.map(section => (
            <div key={section.section}>
              {!collapsed && (
                <div className="sidebar-section-label">{section.section}</div>
              )}
              {section.items.map(item => {
                const active = location.pathname === item.path ||
                  (item.path !== '/student/dashboard' && item.path !== '/faculty/dashboard' && item.path !== '/admin/dashboard' && location.pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`sidebar-item ${active ? 'active' : ''}`}
                    onClick={() => { if (mobileSidebarOpen) toggleMobileSidebar(); }}
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon className="sidebar-icon" size={16} />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Collapse toggle (desktop only) */}
        <div
          className="sidebar-footer"
          style={{
            padding: '12px 8px', borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', justifyContent: collapsed ? 'center' : 'flex-end',
          }}
        >
          <button
            className="btn btn-ghost btn-sm"
            onClick={toggleSidebar}
            style={{ color: '#475569', padding: 6 }}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </nav>
    </>
  );
}

export function Navbar() {
  const { user, theme, toggleTheme, logout, mobileSidebarOpen, toggleMobileSidebar } = useAuthStore();
  const { unreadCount, notifications: storeNotifications, markAllAsRead } = useNotificationStore();
  const { open: openSearch } = useCommandPalette();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const displayNotifications = storeNotifications.length > 0 ? storeNotifications : mockNotifications.slice(0, 5);
  const displayUnread = storeNotifications.length > 0 ? unreadCount : mockNotifications.filter(n => !n.read).length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleColors: Record<string, string> = { student: '#4f46e5', faculty: '#0891b2', admin: '#7c3aed' };
  const roleColor = user ? roleColors[user.role] : '#4f46e5';

  const notifTypeIcon: Record<string, string> = {
    'assignment-deadline': '📋', 'assignment-evaluated': '✅', 'achievement': '🏆',
    'mentor-response': '👨‍🏫', 'announcement': '📢', 'system': '⚙️', 'mentor-request': '🤝'
  };



  return (
    <header className="navbar">
      {/* Mobile menu button */}
      <button
        className="btn btn-ghost btn-sm"
        onClick={toggleMobileSidebar}
        style={{ display: 'none', padding: 6 }}
        id="mobile-menu-btn"
      >
        {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Breadcrumb */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
        <BreadcrumbNav />
      </div>

      {/* Right actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Search */}
        <button
          className="btn btn-ghost btn-sm"
          onClick={openSearch}
          style={{ gap: 8, color: 'var(--text-muted)', fontSize: 13, padding: '6px 12px' }}
        >
          <Search size={15} />
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            Search...
            <kbd style={{
              background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-default)',
              borderRadius: 4, padding: '1px 5px', fontSize: 11, color: 'var(--text-muted)'
            }}>⌘K</kbd>
          </span>
        </button>

        {/* Theme toggle */}
        <button
          className="btn btn-ghost btn-sm"
          onClick={toggleTheme}
          style={{ padding: 6 }}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setNotifOpen(!notifOpen)}
            style={{ padding: 6, position: 'relative' }}
          >
            <Bell size={16} />
            {displayUnread > 0 && (
              <span style={{
                position: 'absolute', top: 2, right: 2, width: 14, height: 14,
                background: '#ef4444', borderRadius: '50%', fontSize: 9,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 700
              }}>{displayUnread}</span>
            )}
          </button>

          {notifOpen && (
            <div className="dropdown-menu" style={{ right: 0, left: 'auto', minWidth: 340, position: 'absolute', top: '100%', marginTop: 6 }}>
              <div style={{ padding: '8px 10px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: 13 }}>Notifications</span>
                <button className="btn btn-ghost btn-sm" style={{ fontSize: 12 }} onClick={() => { markAllAsRead(); }}>
                  Mark all read
                </button>
              </div>
              {displayNotifications.slice(0, 5).map(n => (
                <Link
                  key={n.id}
                  to={n.actionUrl || '#'}
                  className="dropdown-item"
                  onClick={() => setNotifOpen(false)}
                  style={{ alignItems: 'flex-start', padding: '8px 10px' }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{notifTypeIcon[n.type] || '🔔'}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: n.read ? 400 : 600, color: 'var(--text-primary)' }}>{n.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{n.message}</div>
                  </div>
                  {!n.read && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4f46e5', flexShrink: 0, marginTop: 6 }} />}
                </Link>
              ))}
              <Link
                to={`/${user?.role}/notifications`}
                className="dropdown-item"
                style={{ justifyContent: 'center', color: 'var(--brand-primary)', fontWeight: 500 }}
                onClick={() => setNotifOpen(false)}
              >
                View all notifications
              </Link>
            </div>
          )}
        </div>

        {/* Profile */}
        <div ref={profileRef} style={{ position: 'relative' }}>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setProfileOpen(!profileOpen)}
            style={{ gap: 8, padding: '4px 8px' }}
          >
            <div className="avatar avatar-sm" style={{ background: roleColor + '22', color: roleColor, fontSize: 12 }}>
              {user?.initials}
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                {user?.name.split(' ')[0]}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                {user?.role}
              </div>
            </div>
            <ChevronDown size={12} style={{ color: 'var(--text-muted)' }} />
          </button>

          {profileOpen && (
            <div className="dropdown-menu" style={{ right: 0, left: 'auto', position: 'absolute', top: '100%', marginTop: 6 }}>
              <div style={{ padding: '8px 10px 6px', borderBottom: '1px solid var(--border-default)', marginBottom: 4 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{user?.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user?.email}</div>
              </div>
              <Link to={`/${user?.role}/profile`} className="dropdown-item" onClick={() => setProfileOpen(false)}>
                <User size={14} /> My Profile
              </Link>
              <Link to={`/${user?.role}/settings`} className="dropdown-item" onClick={() => setProfileOpen(false)}>
                <Settings size={14} /> Settings
              </Link>
              <div style={{ borderTop: '1px solid var(--border-default)', margin: '4px 0' }} />
              <div className="dropdown-item" onClick={handleLogout} style={{ color: '#ef4444' }}>
                <LogOut size={14} /> Sign Out
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

function BreadcrumbNav() {
  const location = useLocation();


  const labelMap: Record<string, string> = {
    student: 'Student', faculty: 'Faculty', admin: 'Admin',
    dashboard: 'Dashboard', academics: 'Academics', assignments: 'Assignments',
    coding: 'Coding Activity', gamification: 'Gamification', mentorship: 'Mentorship',
    interviews: 'Interview Experiences', chatbot: 'AI Assistant', notifications: 'Notifications',
    profile: 'My Profile', settings: 'Settings', students: 'Students', insights: 'Insights',
    users: 'Users', configuration: 'Configuration', roles: 'Roles', analytics: 'Analytics',
  };

  const parts = location.pathname.split('/').filter(Boolean);

  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
      {parts.map((part, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>/</span>}
          <span style={{
            fontSize: 13,
            color: i === parts.length - 1 ? 'var(--text-primary)' : 'var(--text-muted)',
            fontWeight: i === parts.length - 1 ? 600 : 400,
            whiteSpace: 'nowrap',
          }}>
            {labelMap[part] || part}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
}
