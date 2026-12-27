import React, { useState } from 'react';
import { AlertTriangle, TrendingDown, TrendingUp, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';
import { PageHeader, StatCard, ChartCard, InsightCard, SupportStatusBadge, Avatar, Tabs } from '../../components/UI';
import { students, weeklyActivityData } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, Line, LineChart } from 'recharts';
import { AppIcon } from '../../components/AppIcon';

const myStudents = students;

const supportIndicators = myStudents.map(s => ({
  student: s,
  indicators: [
    s.overallScore < 60 && { type: 'academic', label: 'Low academic score', severity: 'high', value: s.overallScore, threshold: 60 },
    s.assignmentCompletion < 60 && { type: 'assignment', label: 'Low assignment completion', severity: 'high', value: s.assignmentCompletion, threshold: 60 },
    s.engagementScore < 50 && { type: 'engagement', label: 'Low engagement', severity: 'medium', value: s.engagementScore, threshold: 50 },
    s.streak === 0 && { type: 'streak', label: 'No active streak', severity: 'medium', value: 0, threshold: 1 },
    s.codingActivity < 40 && { type: 'coding', label: 'Low coding activity', severity: 'low', value: s.codingActivity, threshold: 40 },
  ].filter(Boolean),
})).filter(item => item.indicators.length > 0);

function InsightRow({ item }: { item: typeof supportIndicators[0] }) {
  const [expanded, setExpanded] = useState(false);
  const s = item.student;

  const severityColors = { high: '#ef4444', medium: '#f59e0b', low: '#0891b2' };

  return (
    <div className="card" style={{ padding: 16, marginBottom: 10 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', cursor: 'pointer' }} onClick={() => setExpanded(e => !e)}>
        <Avatar initials={s.initials} size="sm"
          color={s.supportStatus === 'needs-support' ? '#ef4444' : s.supportStatus === 'monitor' ? '#f59e0b' : '#10b981'} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 14 }}>{s.name} <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>· {s.rollNumber}</span></div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.indicators.length} indicator{item.indicators.length !== 1 ? 's' : ''} detected</div>
        </div>
        <SupportStatusBadge status={s.supportStatus} />
        {expanded ? <ChevronUp size={16} style={{ color: 'var(--text-muted)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-muted)' }} />}
      </div>

      {expanded && (
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(item.indicators as any[]).map((ind: any, i: number) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 12px', borderRadius: 8, background: 'var(--bg-surface-elevated)', alignItems: 'center' }}>
                <AlertTriangle size={14} style={{ color: severityColors[ind.severity as keyof typeof severityColors], flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{ind.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Current: {ind.value}% (threshold: {ind.threshold}%)</div>
                </div>
                <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 4, background: (severityColors[ind.severity as keyof typeof severityColors]) + '20', color: severityColors[ind.severity as keyof typeof severityColors], fontWeight: 600 }}>
                  {ind.severity.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10, padding: '10px 12px', borderRadius: 8, background: 'rgba(79,70,229,0.06)', border: '1px solid rgba(79,70,229,0.15)', fontSize: 12, color: 'var(--text-secondary)' }}>
            <AppIcon name="lightbulb" color="#818cf8" /> <strong>AI Suggestion:</strong> Schedule a check-in session with {s.name.split(' ')[0]} to understand blockers.
            Focus on {(item.indicators as any[])[0]?.type} improvement.
            <span style={{ color: 'var(--text-muted)', fontSize: 11, display: 'block', marginTop: 4 }}>
              <AppIcon name="warning" size={12} /> AI-generated — verify with student context before acting.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ fontWeight: 600 }}>{label}</div>
        {payload.map((p: any) => <div key={p.name} style={{ color: p.color }}>{p.name}: {p.value}%</div>)}
      </div>
    );
  }
  return null;
};

export default function FacultyInsights() {
  const [activeTab, setActiveTab] = useState('Support Alerts');

  const avgScore = Math.round(myStudents.reduce((a, s) => a + s.overallScore, 0) / myStudents.length);
  const avgEngagement = Math.round(myStudents.reduce((a, s) => a + s.engagementScore, 0) / myStudents.length);

  const scoreDistribution = [
    { range: '90–100', count: myStudents.filter(s => s.overallScore >= 90).length },
    { range: '75–89', count: myStudents.filter(s => s.overallScore >= 75 && s.overallScore < 90).length },
    { range: '60–74', count: myStudents.filter(s => s.overallScore >= 60 && s.overallScore < 75).length },
    { range: 'Below 60', count: myStudents.filter(s => s.overallScore < 60).length },
  ];

  const aiInsights = [
    { text: `${myStudents.filter(s => s.supportStatus === 'needs-support').length} students are below the support threshold. Immediate outreach may be beneficial.`, source: 'PRAVAHA AI · Pattern Analysis' },
    { text: `Students with GitHub connections show 23% higher coding activity scores on average compared to those without.`, source: 'PRAVAHA AI · Correlation Analysis' },
    { text: `Assignment completion drops by ~18% in the 3rd and 7th weeks of the semester — consider sending reminders proactively.`, source: 'PRAVAHA AI · Historical Trend' },
    { text: `Students with mentor sessions in the last 30 days have 15% higher engagement scores than those without.`, source: 'PRAVAHA AI · Mentorship Impact' },
  ];

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="Student Insights"
        subtitle="AI-powered support indicators and class-level analytics"
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 24 }}>
        <StatCard title="Avg Score" value={`${avgScore}%`} icon={<TrendingUp size={16} />} color="primary" />
        <StatCard title="Avg Engagement" value={`${avgEngagement}%`} icon={<TrendingUp size={16} />} color="primary" />
        <StatCard title="Alert Students" value={supportIndicators.length} icon={<AlertTriangle size={16} />} color="danger" />
        <StatCard title="AI Insights" value={aiInsights.length} icon={<Lightbulb size={16} />} color="primary" />
      </div>

      <Tabs tabs={['Support Alerts', 'AI Insights', 'Class Analytics']} active={activeTab} onChange={setActiveTab} />
      <div style={{ marginTop: 20 }}>

        {activeTab === 'Support Alerts' && (
          <div>
            {supportIndicators.length === 0 ? (
              <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                No students are currently flagged.
              </div>
            ) : (
              <>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>
                  {supportIndicators.length} student{supportIndicators.length !== 1 ? 's' : ''} flagged with one or more support indicators. Click to expand details.
                </div>
                {supportIndicators.map((item, i) => <InsightRow key={i} item={item} />)}
              </>
            )}
          </div>
        )}

        {activeTab === 'AI Insights' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ padding: '12px 14px', borderRadius: 8, background: 'rgba(79,70,229,0.08)', border: '1px solid rgba(79,70,229,0.2)', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>
              <AppIcon name="warning" color="#f59e0b" /> <strong>Disclaimer:</strong> These insights are AI-generated based on platform activity data. They are not definitive diagnoses. Please use your professional judgment and direct student interaction before making decisions.
            </div>
            {aiInsights.map((insight, i) => (
              <InsightCard key={i} text={insight.text} source={insight.source} />
            ))}
          </div>
        )}

        {activeTab === 'Class Analytics' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <ChartCard title="Score Distribution" subtitle="Number of students per score range">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={scoreDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="range" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" name="Students" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Weekly Activity Trend" subtitle="Avg across academic, assignments, coding, engagement">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={weeklyActivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="academic" name="Academic" stroke="#4f46e5" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="assignments" name="Assignments" stroke="#10b981" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="coding" name="Coding" stroke="#f59e0b" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="engagement" name="Engagement" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Per-student engagement vs score scatter-like view */}
            <div className="card" style={{ padding: 20, gridColumn: '1 / -1' }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Individual Student Snapshot</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
                {myStudents.map(s => (
                  <div key={s.id} style={{ padding: '12px', borderRadius: 10, background: 'var(--bg-surface-elevated)', border: `1px solid ${s.supportStatus === 'needs-support' ? 'rgba(239,68,68,0.3)' : s.supportStatus === 'monitor' ? 'rgba(245,158,11,0.2)' : 'var(--border-subtle)'}` }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                      <Avatar initials={s.initials} size="sm" color={s.supportStatus === 'needs-support' ? '#ef4444' : s.supportStatus === 'monitor' ? '#f59e0b' : '#10b981'} />
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{s.name.split(' ')[0]}</div>
                    </div>
                    {[
                      { label: 'Score', value: s.overallScore },
                      { label: 'Assign.', value: s.assignmentCompletion },
                      { label: 'Engage.', value: s.engagementScore },
                    ].map(m => (
                      <div key={m.label} style={{ marginBottom: 5 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>
                          <span>{m.label}</span><span>{m.value}%</span>
                        </div>
                        <div className="progress-bar" style={{ height: 3 }}>
                          <div className="progress-fill" style={{ width: `${m.value}%`, background: m.value >= 75 ? '#10b981' : m.value >= 60 ? '#f59e0b' : '#ef4444' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
