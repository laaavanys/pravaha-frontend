import React from 'react';
import { Users, GraduationCap, AlertTriangle, TrendingUp, Activity, BarChart3, Shield } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';
import { PageHeader, StatCard, ChartCard, SupportStatusBadge, Avatar } from '../../components/UI';
import { adminStats, students, faculty } from '../../data/mockData';

const supportCounts = {
  good: students.filter(s => s.supportStatus === 'good').length,
  monitor: students.filter(s => s.supportStatus === 'monitor').length,
  'needs-support': students.filter(s => s.supportStatus === 'needs-support').length,
};

const pieData = [
  { name: 'Doing Well', value: supportCounts.good, color: '#10b981' },
  { name: 'Monitor', value: supportCounts.monitor, color: '#f59e0b' },
  { name: 'Needs Support', value: supportCounts['needs-support'], color: '#ef4444' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ fontWeight: 600 }}>{label}</div>
        {payload.map((p: any) => <div key={p.name} style={{ color: p.color }}>{p.name}: {p.value}{typeof p.value === 'number' && p.value <= 100 ? '%' : ''}</div>)}
      </div>
    );
  }
  return null;
};

export default function AdminDashboard() {
  const atRiskStudents = students.filter(s => s.supportStatus === 'needs-support');

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="Admin Dashboard"
        subtitle="Institution-wide overview · PRAVAHA Platform"
      />

      {/* Top KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard title="Total Students" value={adminStats.totalStudents} icon={<GraduationCap size={16} />} color="primary" />
        <StatCard title="Total Faculty" value={adminStats.totalFaculty} icon={<Users size={16} />} color="primary" />
        <StatCard title="Active Students" value={adminStats.activeStudents} subtitle="This month" icon={<Activity size={16} />} color="success" />
        <StatCard title="Avg Academic" value={`${adminStats.averageAcademic}%`} icon={<TrendingUp size={16} />} color="primary" />
        <StatCard title="Assignment Completion" value={`${adminStats.assignmentCompletion}%`} icon={<BarChart3 size={16} />} color="warning" />
        <StatCard title="Need Support" value={adminStats.studentsNeedingSupport} subtitle="Flagged" icon={<AlertTriangle size={16} />} color="danger" />
      </div>

      {/* At-risk alert */}
      {atRiskStudents.length > 0 && (
        <div style={{ padding: '14px 18px', borderRadius: 10, background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.2)', marginBottom: 24 }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: '#ef4444', marginBottom: 10 }}>
            <AlertTriangle size={14} style={{ display: 'inline', marginRight: 6 }} />
            {atRiskStudents.length} Students Flagged — Needs Support
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {atRiskStudents.map(s => (
              <div key={s.id} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '6px 12px', borderRadius: 8, background: 'rgba(239,68,68,0.1)' }}>
                <Avatar initials={s.initials} size="sm" color="#ef4444" />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Score: {s.overallScore}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Department Performance */}
        <ChartCard title="Department Performance" subtitle="Avg score and assignment completion by department">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={adminStats.departmentPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
              <YAxis domain={[60, 90]} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avgScore" name="Avg Score" fill="#4f46e5" radius={[3, 3, 0, 0]} />
              <Bar dataKey="completion" name="Completion" fill="#10b981" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Support Status Pie */}
        <ChartCard title="Student Support Distribution" subtitle="Overall platform health">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Legend formatter={(value, entry: any) => <span style={{ fontSize: 12 }}>{value}: {entry.payload.value}</span>} />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Semester performance */}
        <ChartCard title="Semester-wise Average Score" subtitle="Across all students">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={adminStats.semesterPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="semester" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              <YAxis domain={[65, 85]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="avgScore" name="Avg Score" stroke="#4f46e5" strokeWidth={2.5} dot={{ fill: '#4f46e5', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Engagement Trend */}
        <ChartCard title="Monthly Engagement Trend" subtitle="Platform-wide engagement score">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={adminStats.engagementTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              <YAxis domain={[60, 90]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="engagement" name="Engagement" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: '#8b5cf6', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Top Faculty */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Faculty Overview</div>
          {faculty.map(f => (
            <div key={f.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <Avatar initials={f.initials} size="sm" color="#0891b2" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{f.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{f.designation} · {f.subjects.join(', ')}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{f.studentsCount}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>students</div>
              </div>
            </div>
          ))}
        </div>

        {/* Platform Quick Stats */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Platform Quick Stats</div>
          {[
            { label: 'Avg Assignment Completion', value: `${adminStats.assignmentCompletion}%`, color: '#10b981' },
            { label: 'Coding Activity Rate', value: `${adminStats.codingActivity}%`, color: '#f59e0b' },
            { label: 'Students Needing Attention', value: adminStats.studentsNeedingSupport, color: '#ef4444' },
            { label: 'Departments', value: adminStats.departmentPerformance.length, color: '#818cf8' },
            { label: 'Active This Month', value: adminStats.activeStudents, color: '#10b981' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 13 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
              <span style={{ fontWeight: 700, color: item.color }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
