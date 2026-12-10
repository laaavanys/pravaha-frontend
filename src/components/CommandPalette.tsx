import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, BookOpen, Code2, Users, Briefcase, LayoutDashboard, X } from 'lucide-react';

interface CommandPaletteContextType {
  open: () => void;
  close: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextType>({ open: () => {}, close: () => {} });

export function useCommandPalette() {
  return useContext(CommandPaletteContext);
}

const searchItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/student/dashboard', category: 'Navigation' },
  { icon: BookOpen, label: 'Academics', path: '/student/academics', category: 'Navigation' },
  { icon: Code2, label: 'Coding Activity', path: '/student/coding', category: 'Navigation' },
  { icon: Users, label: 'Mentorship', path: '/student/mentorship', category: 'Navigation' },
  { icon: Briefcase, label: 'Interview Experiences', path: '/student/interviews', category: 'Navigation' },
  { icon: Search, label: 'Assignment: BST Implementation', path: '/student/assignments', category: 'Assignments' },
  { icon: Search, label: 'Assignment: REST API Design', path: '/student/assignments', category: 'Assignments' },
  { icon: Search, label: 'Mentor: Dr. Kavitha Rajan', path: '/student/mentorship', category: 'Mentors' },
  { icon: Search, label: 'Interview: Google SWE Intern', path: '/student/interviews', category: 'Interviews' },
  { icon: Search, label: 'Interview: Microsoft SDE Intern', path: '/student/interviews', category: 'Interviews' },
];

export function CommandPaletteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => { setIsOpen(false); setQuery(''); }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(v => !v);
      }
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [close]);

  const filtered = query
    ? searchItems.filter(item =>
        item.label.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      )
    : searchItems;

  const grouped = filtered.reduce<Record<string, typeof searchItems>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const handleSelect = (path: string) => {
    navigate(path);
    close();
  };

  return (
    <CommandPaletteContext.Provider value={{ open, close }}>
      {children}
      {isOpen && (
        <div className="command-palette" onClick={close}>
          <div className="command-box" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 16px' }}>
              <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              <input
                className="command-input"
                style={{ paddingLeft: 10 }}
                placeholder="Search pages, assignments, mentors..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                autoFocus
              />
              <button onClick={close} className="btn btn-ghost btn-sm" style={{ padding: 4 }}>
                <X size={14} />
              </button>
            </div>
            <div className="command-results">
              {Object.entries(grouped).map(([cat, items]) => (
                <div key={cat}>
                  <div style={{ padding: '6px 12px 2px', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {cat}
                  </div>
                  {items.map((item, i) => (
                    <div
                      key={i}
                      className="command-item"
                      onClick={() => handleSelect(item.path)}
                    >
                      <item.icon size={15} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              ))}
              {filtered.length === 0 && (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
                  No results for "{query}"
                </div>
              )}
            </div>
            <div style={{ padding: '8px 16px', borderTop: '1px solid var(--border-default)', display: 'flex', gap: 12 }}>
              {[['↵', 'Select'], ['Esc', 'Close'], ['↑↓', 'Navigate']].map(([k, v]) => (
                <span key={k} style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', gap: 4 }}>
                  <kbd style={{ background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-default)', borderRadius: 3, padding: '1px 5px', fontSize: 11 }}>{k}</kbd>
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </CommandPaletteContext.Provider>
  );
}
