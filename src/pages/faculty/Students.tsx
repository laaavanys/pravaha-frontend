import { useState } from 'react';
import { Search, Eye, TrendingUp, TrendingDown, Code2, GitBranch, Star, Users } from 'lucide-react';
import { PageHeader, StatCard, SupportStatusBadge, Avatar, Modal, Tabs } from '../../components/UI';
import { students, semesters } from '../../data/mockData';
import { AppIcon } from '../../components/AppIcon';

const myStudents = students;

function StudentDetailModal({ student, onClose }: { student: typeof students[0]; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = ['Overview', 'Academics', 'Coding', 'Gamification'];

  return (
    <Modal open onClose={onClose} title={`${student.name} — Student Profile`} size="lg"
      footer={<button className="btn btn-secondary" onClick={onClose}>Close</button>}
    >
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 20, padding: '14px 16px', borderRadius: 10, background: 'var(--bg-surface-elevated)' }}>
        <Avatar initials={student.initials} size="lg"
          color={student.supportStatus === 'needs-support' ? '#ef4444' : student.supportStatus === 'monitor' ? '#f59e0b' : '#10b981'} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 700 }}>{student.name}</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{student.rollNumber} · {student.department} · Sem {student.semester}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{student.email}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <SupportStatusBadge status={student.supportStatus} />
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Engagement: {student.engagementScore}%</div>
        </div>
      </div>

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
      <div style={{ marginTop: 16 }}>
        {activeTab === 'Overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { label: 'Overall Score', value: `${student.overallScore}%`, color: '#4f46e5' },
              { label: 'Assignment Completion', value: `${student.assignmentCompletion}%`, color: '#10b981' },
              { label: 'Coding Activity', value: `${student.codingActivity}%`, color: '#f59e0b' },
              { label: 'Current Streak', value: `${student.streak} days`, color: '#f59e0b' },
              { label: 'XP', value: student.xp.toLocaleString(), color: '#818cf8' },
              { label: 'Leaderboard Rank', value: `#${student.leaderboardRank}`, color: '#10b981' },
            ].map(item => (
              <div key={item.label} style={{ padding: '12px 16px', borderRadius: 10, background: 'var(--bg-surface-elevated)' }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{item.label}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: item.color, marginTop: 4 }}>{item.value}</div>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Academics' && (
          <div>
            {semesters.map(sem => (
              <div key={sem.id} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
                  <span>Semester {sem.number}</span>
                  <span style={{ color: '#4f46e5' }}>{sem.sgpa} SGPA · {sem.percentage}%</span>
                </div>
                {sem.subjects.map(sub => (
                  <div key={sub.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 13 }}>
                    <span>{sub.name}</span>
                    <span style={{ fontWeight: 600 }}>{sub.marks}/{sub.maxMarks} ({sub.grade})</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Coding' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {student.githubUsername && (
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 14px', borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
                <GitBranch size={18} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>GitHub</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>@{student.githubUsername}</div>
                </div>
                <span className="badge badge-success" style={{ marginLeft: 'auto' }}>Connected</span>
              </div>
            )}
            {student.codeforcesHandle && (
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 14px', borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
                <Code2 size={18} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Codeforces</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>@{student.codeforcesHandle}</div>
                </div>
                <span className="badge badge-success" style={{ marginLeft: 'auto' }}>Connected</span>
              </div>
            )}
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Coding Activity Score: <strong style={{ color: '#f59e0b' }}>{student.codingActivity}%</strong>
            </div>
          </div>
        )}
        {activeTab === 'Gamification' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { label: 'Level', value: student.level, icon: 'zap' as const, color: '#818cf8' },
              { label: 'XP', value: student.xp.toLocaleString(), icon: 'target' as const, color: '#4f46e5' },
              { label: 'Streak', value: `${student.streak} days`, icon: 'flame' as const, color: '#f59e0b' },
              { label: 'Dept Rank', value: `#${student.leaderboardRank}`, icon: 'trophy' as const, color: '#10b981' },
            ].map(item => (
              <div key={item.label} style={{ padding: '16px', borderRadius: 10, background: 'var(--bg-surface-elevated)', textAlign: 'center' }}>
                <AppIcon name={item.icon} size={22} color={item.color} />
                <div style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>{item.value}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}

export default function FacultyStudents() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterSem, setFilterSem] = useState('All');
  const [sortBy, setSortBy] = useState<'score' | 'engagement' | 'name'>('score');
  const [viewing, setViewing] = useState<typeof students[0] | null>(null);

  const semesters = ['All', ...new Set(myStudents.map(s => String(s.semester)))];

  const filtered = myStudents
    .filter(s => {
      const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNumber.includes(search);
      const matchStatus = filterStatus === 'All' || s.supportStatus === filterStatus.toLowerCase().replace(' ', '-');
      const matchSem = filterSem === 'All' || String(s.semester) === filterSem;
      return matchSearch && matchStatus && matchSem;
    })
    .sort((a, b) => {
      if (sortBy === 'score') return b.overallScore - a.overallScore;
      if (sortBy === 'engagement') return b.engagementScore - a.engagementScore;
      return a.name.localeCompare(b.name);
    });

  const needSupport = myStudents.filter(s => s.supportStatus === 'needs-support');

  return (
    <div className="page-content animate-fade">
      <PageHeader title="My Students" subtitle={`${myStudents.length} students assigned · ${needSupport.length} need attention`} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 24 }}>
        <StatCard title="Total Students" value={myStudents.length} icon={<Users size={16} />} color="primary" />
        <StatCard title="Avg Score" value={`${Math.round(myStudents.reduce((a, s) => a + s.overallScore, 0) / myStudents.length)}%`} icon={<TrendingUp size={16} />} color="primary" />
        <StatCard title="Need Support" value={needSupport.length} icon={<TrendingDown size={16} />} color="danger" />
        <StatCard title="Monitor" value={myStudents.filter(s => s.supportStatus === 'monitor').length} icon={<Code2 size={16} />} color="warning" />
        <StatCard title="Doing Well" value={myStudents.filter(s => s.supportStatus === 'good').length} icon={<Star size={16} />} color="success" />
      </div>

      {/* At-risk alert */}
      {needSupport.length > 0 && (
        <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', marginBottom: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 13, color: '#ef4444', marginBottom: 6 }}><AppIcon name="warning" /> Students Needing Immediate Attention</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {needSupport.map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', cursor: 'pointer' }}
                onClick={() => setViewing(s)}>
                <Avatar initials={s.initials} size="sm" color="#ef4444" />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Score: {s.overallScore}% · Assignments: {s.assignmentCompletion}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="input" style={{ paddingLeft: 36 }} placeholder="Search name or roll number..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input" style={{ width: 'auto' }} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          {['All', 'Good', 'Monitor', 'Needs Support'].map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="input" style={{ width: 'auto' }} value={filterSem} onChange={e => setFilterSem(e.target.value)}>
          {semesters.map(s => <option key={s}>Sem {s === 'All' ? 'All' : s}</option>)}
        </select>
        <select className="input" style={{ width: 'auto' }} value={sortBy} onChange={e => setSortBy(e.target.value as any)}>
          <option value="score">Sort: Score</option>
          <option value="engagement">Sort: Engagement</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Sem</th>
              <th>Overall Score</th>
              <th>Assignments</th>
              <th>Coding</th>
              <th>Engagement</th>
              <th>Streak</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id}>
                <td>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <Avatar initials={s.initials} size="sm"
                      color={s.supportStatus === 'needs-support' ? '#ef4444' : s.supportStatus === 'monitor' ? '#f59e0b' : '#10b981'} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.rollNumber}</div>
                    </div>
                  </div>
                </td>
                <td>Sem {s.semester}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, color: s.overallScore >= 75 ? '#10b981' : s.overallScore >= 60 ? '#f59e0b' : '#ef4444' }}>
                      {s.overallScore}%
                    </span>
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <div className="progress-bar" style={{ width: 50, height: 5 }}>
                      <div className="progress-fill" style={{ width: `${s.assignmentCompletion}%`, background: s.assignmentCompletion >= 80 ? '#10b981' : '#f59e0b' }} />
                    </div>
                    <span style={{ fontSize: 12 }}>{s.assignmentCompletion}%</span>
                  </div>
                </td>
                <td><span style={{ fontSize: 13 }}>{s.codingActivity}%</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <div className="progress-bar" style={{ width: 50, height: 5 }}>
                      <div className="progress-fill" style={{ width: `${s.engagementScore}%`, background: '#818cf8' }} />
                    </div>
                    <span style={{ fontSize: 12 }}>{s.engagementScore}%</span>
                  </div>
                </td>
                <td><span style={{ color: '#f59e0b', fontWeight: 600 }}><AppIcon name="flame" /> {s.streak}</span></td>
                <td><SupportStatusBadge status={s.supportStatus} /></td>
                <td>
                  <button className="btn btn-secondary btn-sm" onClick={() => setViewing(s)}>
                    <Eye size={13} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewing && <StudentDetailModal student={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
