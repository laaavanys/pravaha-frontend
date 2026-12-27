import React, { useState } from 'react';
import {
  Search, ThumbsUp, ChevronDown, ChevronUp, Building2, Briefcase,
  Plus, Filter, Tag, ExternalLink, Award, Clock
} from 'lucide-react';
import { PageHeader, Modal, EmptyState, Tabs } from '../../components/UI';
import { interviewExperiences } from '../../data/mockData';
import { useToastStore } from '../../store';
import type { InterviewExperience } from '../../types';
import { AppIcon, type IconName } from '../../components/AppIcon';

const difficultyConfig = {
  easy: { label: 'Easy', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
  medium: { label: 'Medium', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  hard: { label: 'Hard', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
};

const typeConfig = {
  internship: { label: 'Internship', color: '#4f46e5', bg: 'rgba(79,70,229,0.1)' },
  placement: { label: 'Campus Placement', color: '#0891b2', bg: 'rgba(8,145,178,0.1)' },
  'off-campus': { label: 'Off-Campus', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
};

const outcomeConfig = {
  selected: { label: 'Selected', color: '#10b981' },
  rejected: { label: 'Rejected', color: '#ef4444' },
  waitlisted: { label: 'Waitlisted', color: '#f59e0b' },
};

const roundTypeIcon: Record<string, IconName> = {
  coding: 'code', technical: 'wrench', hr: 'handshake', aptitude: 'brain', 'case-study': 'chart'
};

function InterviewCard({ exp, onView, onUpvote }: {
  exp: InterviewExperience;
  onView: (e: InterviewExperience) => void;
  onUpvote: (id: string) => void;
}) {
  const diff = difficultyConfig[exp.difficulty];
  const type = typeConfig[exp.type];
  const outcome = outcomeConfig[exp.outcome];

  return (
    <div className="card" style={{ padding: 20, transition: 'all 0.2s' }}>
      {/* Header */}
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 10, flexShrink: 0,
          background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-default)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20, fontWeight: 800, color: 'var(--text-primary)'
        }}>
          {exp.company.charAt(0)}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
            <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: diff.bg, color: diff.color }}>
              {diff.label}
            </span>
            <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, background: type.bg, color: type.color }}>
              {type.label}
            </span>
            <span style={{ fontSize: 12, color: outcome.color, fontWeight: 600 }}>{outcome.label}</span>
          </div>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{exp.company}</h3>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{exp.role} · {exp.year}</div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{exp.rounds.length} rounds</div>
        </div>
      </div>

      {/* Summary */}
      <p style={{
        fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12,
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
      }}>
        {exp.summary}
      </p>

      {/* Rounds preview */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        {exp.rounds.map((r, i) => (
          <span key={i} style={{
            padding: '3px 9px', borderRadius: 12, fontSize: 12,
            background: 'var(--bg-surface-elevated)', color: 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)'
          }}>
            {roundTypeIcon[r.type]} {r.name}
          </span>
        ))}
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 12 }}>
        {exp.tags.map(tag => (
          <span key={tag} style={{ fontSize: 11, padding: '1px 7px', borderRadius: 10, background: 'rgba(79,70,229,0.08)', color: '#818cf8' }}>
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          Shared by <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{exp.sharedBy}</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button
            className="btn btn-ghost btn-sm"
            style={{ gap: 5, fontSize: 13 }}
            onClick={() => onUpvote(exp.id)}
          >
            <ThumbsUp size={13} /> {exp.upvotes}
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => onView(exp)}>
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}

function ExperienceDetailModal({ exp, onClose }: { exp: InterviewExperience; onClose: () => void }) {
  const diff = difficultyConfig[exp.difficulty];
  const type = typeConfig[exp.type];
  const outcome = outcomeConfig[exp.outcome];

  return (
    <Modal open onClose={onClose} title={`${exp.company} — ${exp.role}`} size="lg"
      footer={<button className="btn btn-secondary" onClick={onClose}>Close</button>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Meta */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600, background: diff.bg, color: diff.color }}>{diff.label}</span>
          <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 12, background: type.bg, color: type.color }}>{type.label}</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: outcome.color }}>{outcome.label}</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>Year {exp.year} · Sem {exp.semester}</span>
        </div>

        {/* Summary */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>Interview Summary</div>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{exp.summary}</p>
        </div>

        {/* Rounds */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Interview Rounds</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {exp.rounds.map((round, i) => (
              <div key={i} style={{
                padding: '12px 16px', borderRadius: 10, background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-default)', display: 'flex', gap: 12
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, background: 'var(--bg-surface)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0
                }}>
                  <AppIcon name={roundTypeIcon[round.type]} size={16} color="#818cf8" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>Round {i + 1}: {round.name}</div>
                    {round.duration && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
                        <Clock size={11} /> {round.duration} min
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>{round.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div style={{ padding: '16px 18px', borderRadius: 12, background: 'rgba(79,70,229,0.06)', border: '1px solid rgba(79,70,229,0.15)' }}>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: '#818cf8' }}>Preparation Tips</div>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {exp.preparationTips.map((tip, i) => (
              <li key={i} style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{tip}</li>
            ))}
          </ul>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {exp.tags.map(tag => (
            <span key={tag} style={{ padding: '3px 10px', borderRadius: 12, fontSize: 12, background: 'rgba(79,70,229,0.1)', color: '#818cf8', border: '1px solid rgba(79,70,229,0.2)' }}>
              #{tag}
            </span>
          ))}
        </div>

        <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'right' }}>
          Shared by <strong>{exp.sharedBy}</strong>
        </div>
      </div>
    </Modal>
  );
}

function ContributeModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: () => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    company: '', role: '', year: new Date().getFullYear(), difficulty: 'medium', type: 'internship',
    outcome: 'selected', summary: '', tips: '', anonymous: false
  });

  const update = (key: string, value: string | boolean | number) => setForm(prev => ({ ...prev, [key]: value }));

  return (
    <Modal open onClose={onClose} title="Share Your Interview Experience" size="md"
      footer={
        <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between', width: '100%' }}>
          {step > 1
            ? <button className="btn btn-secondary" onClick={() => setStep(s => s - 1)}>Back</button>
            : <button className="btn btn-secondary" onClick={onClose}>Cancel</button>}
          {step < 2
            ? <button className="btn btn-primary" onClick={() => setStep(2)} disabled={!form.company || !form.role}>Next</button>
            : <button className="btn btn-primary" onClick={onSubmit} disabled={!form.summary}>Submit</button>}
        </div>
      }
    >
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {[1, 2].map(s => (
          <div key={s} style={{
            flex: 1, height: 4, borderRadius: 4,
            background: step >= s ? '#4f46e5' : 'var(--border-default)',
            transition: 'background 0.3s'
          }} />
        ))}
      </div>

      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label className="input-label">Company *</label>
              <input className="input" placeholder="e.g. Google" value={form.company} onChange={e => update('company', e.target.value)} />
            </div>
            <div>
              <label className="input-label">Role *</label>
              <input className="input" placeholder="e.g. SDE Intern" value={form.role} onChange={e => update('role', e.target.value)} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            <div>
              <label className="input-label">Year</label>
              <input className="input" type="number" value={form.year} onChange={e => update('year', +e.target.value)} />
            </div>
            <div>
              <label className="input-label">Difficulty</label>
              <select className="input" value={form.difficulty} onChange={e => update('difficulty', e.target.value)}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="input-label">Type</label>
              <select className="input" value={form.type} onChange={e => update('type', e.target.value)}>
                <option value="internship">Internship</option>
                <option value="placement">Campus Placement</option>
                <option value="off-campus">Off-Campus</option>
              </select>
            </div>
          </div>
          <div>
            <label className="input-label">Outcome</label>
            <select className="input" value={form.outcome} onChange={e => update('outcome', e.target.value)}>
              <option value="selected">Selected</option>
              <option value="rejected">Rejected</option>
              <option value="waitlisted">Waitlisted</option>
            </select>
          </div>
        </div>
      )}

      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label className="input-label">Interview Summary * (What happened? How was the experience?)</label>
            <textarea className="input" style={{ minHeight: 100, resize: 'vertical' }}
              placeholder="Describe the overall interview experience..."
              value={form.summary}
              onChange={e => update('summary', e.target.value)}
            />
          </div>
          <div>
            <label className="input-label">Preparation Tips (one per line)</label>
            <textarea className="input" style={{ minHeight: 80, resize: 'vertical' }}
              placeholder="e.g. Practice LeetCode daily&#10;Study system design&#10;Mock interviews help"
              value={form.tips}
              onChange={e => update('tips', e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input type="checkbox" id="anon" checked={form.anonymous} onChange={e => update('anonymous', e.target.checked)} style={{ width: 16, height: 16 }} />
            <label htmlFor="anon" style={{ fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer' }}>
              Post anonymously
            </label>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default function InterviewsPage() {
  const { addToast } = useToastStore();
  const [search, setSearch] = useState('');
  const [filterDiff, setFilterDiff] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [filterCompany, setFilterCompany] = useState('All');
  const [viewing, setViewing] = useState<InterviewExperience | null>(null);
  const [contributing, setContributing] = useState(false);
  const [upvoted, setUpvoted] = useState<Set<string>>(new Set());
  const [localExps, setLocalExps] = useState(interviewExperiences);
  const [activeTab, setActiveTab] = useState('All Experiences');

  const companies = ['All', ...new Set(interviewExperiences.map(e => e.company))];

  const filtered = localExps.filter(exp => {
    const matchSearch = !search || exp.company.toLowerCase().includes(search.toLowerCase()) ||
      exp.role.toLowerCase().includes(search.toLowerCase()) ||
      exp.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchDiff = filterDiff === 'All' || exp.difficulty === filterDiff.toLowerCase();
    const matchType = filterType === 'All' || exp.type === filterType.toLowerCase().replace(' ', '-');
    const matchCompany = filterCompany === 'All' || exp.company === filterCompany;
    const matchTab = activeTab === 'All Experiences' ||
      (activeTab === 'Internships' && exp.type === 'internship') ||
      (activeTab === 'Campus Placements' && exp.type === 'placement') ||
      (activeTab === 'Off-Campus' && exp.type === 'off-campus');
    return matchSearch && matchDiff && matchType && matchCompany && matchTab;
  });

  const handleUpvote = (id: string) => {
    if (upvoted.has(id)) return;
    setUpvoted(prev => new Set([...prev, id]));
    setLocalExps(prev => prev.map(e => e.id === id ? { ...e, upvotes: e.upvotes + 1 } : e));
    addToast({ type: 'success', title: 'Upvoted' });
  };

  const handleSubmitExperience = () => {
    setContributing(false);
    addToast({ type: 'success', title: 'Experience shared', message: 'Your interview experience has been submitted for review.' });
  };

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="Interview Experiences"
        subtitle="Learn from peers who cracked interviews at top companies"
        actions={
          <button className="btn btn-primary" onClick={() => setContributing(true)}>
            <Plus size={15} /> Share Experience
          </button>
        }
      />

      {/* Stats bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Total Experiences', value: localExps.length, icon: 'file' as const },
          { label: 'Companies', value: new Set(localExps.map(e => e.company)).size, icon: 'building' as const },
          { label: 'Selection Rate', value: `${Math.round((localExps.filter(e => e.outcome === 'selected').length / localExps.length) * 100)}%`, icon: 'check' as const },
          { label: 'Avg Upvotes', value: Math.round(localExps.reduce((s, e) => s + e.upvotes, 0) / localExps.length), icon: 'thumbs-up' as const },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'center' }}>
            <AppIcon name={s.icon} size={20} color="#818cf8" />
            <div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <Tabs tabs={['All Experiences', 'Internships', 'Campus Placements', 'Off-Campus']} active={activeTab} onChange={setActiveTab} />

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginTop: 16, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="input" style={{ paddingLeft: 36 }} placeholder="Search company, role, or tag..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input" style={{ width: 'auto' }} value={filterCompany} onChange={e => setFilterCompany(e.target.value)}>
          {companies.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="input" style={{ width: 'auto' }} value={filterDiff} onChange={e => setFilterDiff(e.target.value)}>
          {['All', 'Easy', 'Medium', 'Hard'].map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<Building2 size={48} />} title="No experiences found" description="Try a different search or filter. Be the first to share." />
      ) : (
        <div style={{ display: 'grid', gap: 14 }}>
          {filtered.map(exp => (
            <InterviewCard key={exp.id} exp={exp} onView={setViewing} onUpvote={handleUpvote} />
          ))}
        </div>
      )}

      {viewing && <ExperienceDetailModal exp={viewing} onClose={() => setViewing(null)} />}
      {contributing && <ContributeModal onClose={() => setContributing(false)} onSubmit={handleSubmitExperience} />}
    </div>
  );
}
