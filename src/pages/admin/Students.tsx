import React, { useState } from 'react';
import { Search, Eye, Download, Filter, TrendingUp, TrendingDown } from 'lucide-react';
import { PageHeader, StatCard, SupportStatusBadge, Avatar, Modal, Tabs } from '../../components/UI';
import { students, semesters } from '../../data/mockData';

function StudentDetailModal({ student, onClose }: { student: typeof students[0]; onClose: () => void }) {
  return (
    <Modal open onClose={onClose} title={`${student.name} — Full Profile`} size="lg"
      footer={<button className="btn btn-secondary" onClick={onClose}>Close</button>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', gap: 16, padding: '14px 16px', borderRadius: 10, background: 'var(--bg-surface-elevated)' }}>
          <Avatar initials={student.initials} size="lg"
            color={student.supportStatus === 'needs-support' ? '#ef4444' : student.supportStatus === 'monitor' ? '#f59e0b' : '#10b981'} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{student.name}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{student.rollNumber} · {student.email}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{student.department} · Sem {student.semester} · Year {student.year}</div>
            <div style={{ marginTop: 6 }}><SupportStatusBadge status={student.supportStatus} /></div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            ['Overall Score', `${student.overallScore}%`, '#4f46e5'],
            ['Assignment Completion', `${student.assignmentCompletion}%`, '#10b981'],
            ['Coding Activity', `${student.codingActivity}%`, '#f59e0b'],
            ['Engagement', `${student.engagementScore}%`, '#8b5cf6'],
            ['XP', student.xp.toLocaleString(), '#818cf8'],
            ['Dept Rank', `#${student.leaderboardRank}`, '#10b981'],
          ].map(([label, val, color]) => (
            <div key={String(label)} style={{ padding: '12px', borderRadius: 10, background: 'var(--bg-surface-elevated)', textAlign: 'center' }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: String(color) }}>{val}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{label}</div>
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>Platform Integrations</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {student.githubUsername && <span className="badge badge-success">GitHub: @{student.githubUsername}</span>}
            {student.codeforcesHandle && <span className="badge badge-info">CF: @{student.codeforcesHandle}</span>}
            {student.wakatimeUsername && <span className="badge badge-neutral">WakaTime: @{student.wakatimeUsername}</span>}
            {!student.githubUsername && !student.codeforcesHandle && <span className="badge badge-neutral">No integrations</span>}
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default function AdminStudents() {
  const [search, setSearch] = useState('');
  const [_filterStatus, _setFilterStatus] = useState('All');
  const [filterDept, setFilterDept] = useState('All');
  const [filterSem, setFilterSem] = useState('All');
  const [sortBy, setSortBy] = useState<'score' | 'engagement' | 'name' | 'xp'>('score');
  const [viewing, setViewing] = useState<typeof students[0] | null>(null);
  const [activeTab, setActiveTab] = useState('All Students');

  const departments = ['All', ...new Set(students.map(s => s.department))];
  const sems = ['All', ...new Set(students.map(s => String(s.semester)))];

  const filtered = students
    .filter(s => {
      const matchSearch = !search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.rollNumber.includes(search) ||
        s.email.includes(search.toLowerCase());
      const matchDept = filterDept === 'All' || s.department === filterDept;
      const matchSem = filterSem === 'All' || String(s.semester) === filterSem;
      const matchTab = activeTab === 'All Students' ||
        (activeTab === 'Needs Support' && s.supportStatus === 'needs-support') ||
        (activeTab === 'Monitor' && s.supportStatus === 'monitor') ||
        (activeTab === 'Doing Well' && s.supportStatus === 'good');
      return matchSearch && matchDept && matchSem && matchTab;
    })
    .sort((a, b) => {
      if (sortBy === 'score') return b.overallScore - a.overallScore;
      if (sortBy === 'engagement') return b.engagementScore - a.engagementScore;
      if (sortBy === 'xp') return b.xp - a.xp;
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="All Students"
        subtitle={`${students.length} students enrolled across ${new Set(students.map(s => s.department)).size} departments`}
        actions={
          <button className="btn btn-secondary btn-sm"><Download size={14} /> Export CSV</button>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 20 }}>
        <StatCard title="Total" value={students.length} icon={<Filter size={16} />} color="primary" />
        <StatCard title="Need Support" value={students.filter(s => s.supportStatus === 'needs-support').length} icon={<TrendingDown size={16} />} color="danger" />
        <StatCard title="Monitor" value={students.filter(s => s.supportStatus === 'monitor').length} icon={<TrendingDown size={16} />} color="warning" />
        <StatCard title="Doing Well" value={students.filter(s => s.supportStatus === 'good').length} icon={<TrendingUp size={16} />} color="success" />
      </div>

      <Tabs
        tabs={['All Students', 'Needs Support', 'Monitor', 'Doing Well']}
        active={activeTab}
        onChange={setActiveTab}
      />

      <div style={{ display: 'flex', gap: 10, marginTop: 16, marginBottom: 16, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="input" style={{ paddingLeft: 36 }} placeholder="Search name, roll, or email..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input" style={{ width: 'auto' }} value={filterDept} onChange={e => setFilterDept(e.target.value)}>
          {departments.map(d => <option key={d}>{d}</option>)}
        </select>
        <select className="input" style={{ width: 'auto' }} value={filterSem} onChange={e => setFilterSem(e.target.value)}>
          {sems.map(s => <option key={s}>Sem {s}</option>)}
        </select>
        <select className="input" style={{ width: 'auto' }} value={sortBy} onChange={e => setSortBy(e.target.value as any)}>
          <option value="score">Sort: Score</option>
          <option value="engagement">Sort: Engagement</option>
          <option value="xp">Sort: XP</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Student</th><th>Dept</th><th>Sem</th><th>Score</th><th>Assignments</th>
              <th>Coding</th><th>XP</th><th>Status</th><th>View</th>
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
                <td style={{ fontSize: 13 }}>{s.department.split(' ')[0]}</td>
                <td>{s.semester}</td>
                <td>
                  <span style={{ fontWeight: 700, color: s.overallScore >= 75 ? '#10b981' : s.overallScore >= 60 ? '#f59e0b' : '#ef4444' }}>
                    {s.overallScore}%
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                    <div className="progress-bar" style={{ width: 45, height: 4 }}>
                      <div className="progress-fill" style={{ width: `${s.assignmentCompletion}%`, background: s.assignmentCompletion >= 80 ? '#10b981' : '#f59e0b' }} />
                    </div>
                    <span style={{ fontSize: 12 }}>{s.assignmentCompletion}%</span>
                  </div>
                </td>
                <td style={{ fontSize: 13 }}>{s.codingActivity}%</td>
                <td style={{ fontWeight: 600, color: '#818cf8', fontSize: 13 }}>{s.xp.toLocaleString()}</td>
                <td><SupportStatusBadge status={s.supportStatus} /></td>
                <td>
                  <button className="btn btn-secondary btn-sm" onClick={() => setViewing(s)}>
                    <Eye size={13} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
        Showing {filtered.length} of {students.length} students
      </div>

      {viewing && <StudentDetailModal student={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
}
