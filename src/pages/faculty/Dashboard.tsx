import React, { useState } from 'react';
import { Users, ClipboardList, TrendingUp, AlertTriangle, CheckCircle, Clock, BarChart3, Zap } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { PageHeader, StatCard, ChartCard, SupportStatusBadge, Avatar } from '../../components/UI';
import { students, weeklyActivityData, faculty } from '../../data/mockData';
import { AppIcon } from '../../components/AppIcon';

const me = faculty[0]; // Dr. Ramesh Kumar

// Students assigned to this faculty mentor
const myStudents = students.slice(0, 6);

const supportCounts = {
  good: myStudents.filter(s => s.supportStatus === 'good').length,
  monitor: myStudents.filter(s => s.supportStatus === 'monitor').length,
  'needs-support': myStudents.filter(s => s.supportStatus === 'needs-support').length,
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        {payload.map((p: any) => <div key={p.name} style={{ color: p.color }}>{p.name}: {p.value}%</div>)}
      </div>
    );
  }
  return null;
};

const radarData = [
  { metric: 'Academic', value: Math.round(myStudents.reduce((a, s) => a + s.overallScore, 0) / myStudents.length) },
  { metric: 'Assignments', value: Math.round(myStudents.reduce((a, s) => a + s.assignmentCompletion, 0) / myStudents.length) },
  { metric: 'Coding', value: Math.round(myStudents.reduce((a, s) => a + s.codingActivity, 0) / myStudents.length) },
  { metric: 'Engagement', value: Math.round(myStudents.reduce((a, s) => a + s.engagementScore, 0) / myStudents.length) },
  { metric: 'XP Level', value: Math.round(myStudents.reduce((a, s) => a + (s.level / 12 * 100), 0) / myStudents.length) },
];

export default function FacultyDashboard() {
  return (
    <div className="page-content animate-fade">
      <PageHeader
        title={`Welcome back, ${me.name.split(' ').slice(-1)[0]}`}
        subtitle={`${me.designation} · ${me.department} · ${myStudents.length} students assigned`}
      />

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard title="My Students" value={myStudents.length} subtitle="Total assigned" icon={<Users size={16} />} color="primary" />
        <StatCard title="Assignments Due" value={me.assignmentsPending} subtitle="Pending review" icon={<ClipboardList size={16} />} color="warning" />
        <StatCard title="Need Support" value={supportCounts['needs-support']} subtitle="Needs attention" icon={<AlertTriangle size={16} />} color="danger" />
        <StatCard title="Doing Well" value={supportCounts.good} subtitle="On track" icon={<CheckCircle size={16} />} color="success" />
        <StatCard
          title="Avg Score"
          value={`${Math.round(myStudents.reduce((a, s) => a + s.overallScore, 0) / myStudents.length)}%`}
          subtitle="Class average"
          icon={<TrendingUp size={16} />}
          color="primary"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Weekly trend chart */}
          <ChartCard title="Weekly Student Activity Trend" subtitle="Academic, Assignments, Coding, Engagement (%)">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklyActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} domain={[60, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="academic" name="Academic" fill="#4f46e5" radius={[3, 3, 0, 0]} />
                <Bar dataKey="assignments" name="Assignments" fill="#10b981" radius={[3, 3, 0, 0]} />
                <Bar dataKey="coding" name="Coding" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                <Bar dataKey="engagement" name="Engagement" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Students at a glance */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Students at a Glance</div>
            <div className="table-container" style={{ margin: 0 }}>
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Sem</th>
                    <th>Score</th>
                    <th>Assignments</th>
                    <th>Streak</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {myStudents.map(s => (
                    <tr key={s.id}>
                      <td>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <Avatar initials={s.initials} size="sm" color={s.supportStatus === 'needs-support' ? '#ef4444' : s.supportStatus === 'monitor' ? '#f59e0b' : '#10b981'} />
                          <div>
                            <div style={{ fontWeight: 500, fontSize: 13 }}>{s.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.rollNumber}</div>
                          </div>
                        </div>
                      </td>
                      <td>{s.semester}</td>
                      <td>
                        <span style={{ fontWeight: 700, color: s.overallScore >= 75 ? '#10b981' : s.overallScore >= 60 ? '#f59e0b' : '#ef4444' }}>
                          {s.overallScore}%
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div className="progress-bar" style={{ width: 60, height: 5 }}>
                            <div className="progress-fill" style={{ width: `${s.assignmentCompletion}%`, background: s.assignmentCompletion >= 80 ? '#10b981' : '#f59e0b' }} />
                          </div>
                          <span style={{ fontSize: 12 }}>{s.assignmentCompletion}%</span>
                        </div>
                      </td>
                      <td>
                        <span style={{ color: '#f59e0b', fontWeight: 600 }}><AppIcon name="flame" /> {s.streak}</span>
                      </td>
                      <td><SupportStatusBadge status={s.supportStatus} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Radar overview */}
          <ChartCard title="Class Overview" subtitle="Average across dimensions">
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="var(--border-subtle)" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Class" dataKey="value" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Support breakdown */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Support Status Breakdown</div>
            {[
              { label: 'Good', count: supportCounts.good, color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
              { label: 'Monitor', count: supportCounts.monitor, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
              { label: 'Needs Support', count: supportCounts['needs-support'], color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
            ].map(item => (
              <div key={item.label} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                  <span style={{ color: item.color, fontWeight: 600 }}>{item.label}</span>
                  <span style={{ fontWeight: 700 }}>{item.count} students</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(item.count / myStudents.length) * 100}%`, background: item.color }} />
                </div>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Quick Actions</div>
            {[
              { icon: <ClipboardList size={15} />, label: 'Create New Assignment', color: '#4f46e5' },
              { icon: <AlertTriangle size={15} />, label: 'View At-Risk Students', color: '#ef4444' },
              { icon: <Zap size={15} />, label: 'View Class Insights', color: '#f59e0b' },
              { icon: <BarChart3 size={15} />, label: 'Download Progress Report', color: '#10b981' },
            ].map(a => (
              <button key={a.label} className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'flex-start', marginBottom: 6, gap: 10 }}>
                <span style={{ color: a.color }}>{a.icon}</span> {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
