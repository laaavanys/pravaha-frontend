import React, { useState } from 'react';
import { BookOpen, TrendingUp, Award, Calendar } from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, Radar
} from 'recharts';
import { PageHeader, StatCard, ChartCard, Tabs, Badge } from '../../components/UI';
import { semesters, semesterTrend, examResults } from '../../data/mockData';
import { AppIcon } from '../../components/AppIcon';

const gradeColors: Record<string, string> = {
  'O': '#10b981', 'A+': '#10b981', 'A': '#4f46e5',
  'B+': '#0891b2', 'B': '#f59e0b', 'C': '#f97316', 'F': '#ef4444'
};

export default function AcademicsPage() {
  const [selectedSem, setSelectedSem] = useState('6');
  const [activeTab, setActiveTab] = useState('Overview');

  const currentSemData = semesters.find(s => s.number === parseInt(selectedSem)) || semesters[semesters.length - 1];

  const subjectRadarData = currentSemData.subjects.map(s => ({
    subject: s.name.length > 12 ? s.name.substring(0, 12) + '…' : s.name,
    score: s.marks || 0,
    max: s.maxMarks,
  }));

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

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="Academic Performance"
        subtitle="Your complete academic history and subject-wise analysis"
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <label style={{ fontSize: 13, color: 'var(--text-muted)' }}>Semester:</label>
            <select
              className="input"
              style={{ width: 'auto', padding: '6px 12px' }}
              value={selectedSem}
              onChange={e => setSelectedSem(e.target.value)}
            >
              {semesters.map(s => <option key={s.number} value={s.number}>Semester {s.number}</option>)}
            </select>
          </div>
        }
      />

      {/* Overview KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard title="Overall Percentage" value={`${currentSemData.percentage}%`} subtitle="Current semester" icon={<BookOpen size={18} />} color="primary" progress={currentSemData.percentage} />
        <StatCard title="SGPA" value={currentSemData.sgpa?.toFixed(1) || 'N/A'} subtitle="Semester GPA" icon={<Award size={18} />} color="success" />
        <StatCard title="Subjects" value={currentSemData.subjects.length} subtitle="This semester" icon={<Calendar size={18} />} color="primary" />
        <StatCard
          title="Avg Attendance"
          value={`${Math.round(currentSemData.subjects.reduce((a, s) => a + (s.attendance || 0), 0) / currentSemData.subjects.length)}%`}
          subtitle="Across subjects"
          icon={<TrendingUp size={18} />}
          color="success"
        />
      </div>

      <Tabs tabs={['Overview', 'Subjects', 'Exam History', 'Attendance']} active={activeTab} onChange={setActiveTab} />
      <div style={{ marginTop: 20 }}>

        {activeTab === 'Overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <ChartCard title="Semester Performance Trend" subtitle="Percentage across all semesters">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={semesterTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="semester" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} domain={[70, 90]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="percentage" name="Score %" stroke="#4f46e5" strokeWidth={2.5} dot={{ fill: '#4f46e5', r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Subject Performance" subtitle={`Semester ${selectedSem} subject comparison`}>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={subjectRadarData}>
                  <PolarGrid stroke="var(--border-default)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: 'var(--text-muted)' }} />
                  <Radar dataKey="score" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.15} strokeWidth={2} name="Marks" />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Exam Results History" subtitle="Performance across all exams">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={examResults}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="examName" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} domain={[70, 90]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="percentage" name="Score %" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Attendance Overview" subtitle="Subject-wise attendance rates">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={currentSemData.subjects.map(s => ({ name: s.code, attendance: s.attendance || 0 }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="attendance" name="Attendance %" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}

        {activeTab === 'Subjects' && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Code</th>
                  <th>Credits</th>
                  <th>Marks</th>
                  <th>Grade</th>
                  <th>Attendance</th>
                  <th>Performance</th>
                </tr>
              </thead>
              <tbody>
                {currentSemData.subjects.map(subject => (
                  <tr key={subject.id}>
                    <td style={{ fontWeight: 500 }}>{subject.name}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{subject.code}</td>
                    <td>{subject.credits}</td>
                    <td style={{ fontWeight: 600 }}>{subject.marks ?? 'N/A'} / {subject.maxMarks}</td>
                    <td>
                      {subject.grade && (
                        <span style={{
                          padding: '2px 8px', borderRadius: 4, fontSize: 12, fontWeight: 700,
                          background: (gradeColors[subject.grade] || '#94a3b8') + '20',
                          color: gradeColors[subject.grade] || '#94a3b8',
                        }}>
                          {subject.grade}
                        </span>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: (subject.attendance || 0) >= 75 ? '#10b981' : '#ef4444' }}>
                          {subject.attendance}%
                        </span>
                        {(subject.attendance || 0) < 75 && (
                          <span style={{ fontSize: 11, color: '#ef4444' }}><AppIcon name="warning" size={12} /> Low</span>
                        )}
                      </div>
                    </td>
                    <td style={{ width: 100 }}>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{
                          width: `${(subject.marks || 0) / subject.maxMarks * 100}%`,
                          background: (subject.marks || 0) >= 80 ? '#10b981' : (subject.marks || 0) >= 65 ? '#4f46e5' : '#f59e0b'
                        }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Exam History' && (
          <div className="table-container">
            <table>
              <thead>
                <tr><th>Exam</th><th>Semester</th><th>Date</th><th>Percentage</th><th>Performance</th></tr>
              </thead>
              <tbody>
                {examResults.map(exam => (
                  <tr key={exam.id}>
                    <td style={{ fontWeight: 500 }}>{exam.examName}</td>
                    <td>Sem {exam.semester}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{new Date(exam.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                    <td>
                      <span style={{ fontSize: 16, fontWeight: 700, color: exam.percentage >= 80 ? '#10b981' : exam.percentage >= 65 ? '#4f46e5' : '#f59e0b' }}>
                        {exam.percentage}%
                      </span>
                    </td>
                    <td style={{ width: 180 }}>
                      <div className="progress-bar" style={{ height: 8 }}>
                        <div className="progress-fill" style={{
                          width: `${exam.percentage}%`,
                          background: exam.percentage >= 80 ? '#10b981' : exam.percentage >= 65 ? '#4f46e5' : '#f59e0b'
                        }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Attendance' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
            {currentSemData.subjects.map(subject => {
              const att = subject.attendance || 0;
              const ok = att >= 75;
              return (
                <div key={subject.id} className="stat-card">
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{subject.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>{subject.code}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: ok ? '#10b981' : '#ef4444' }}>{att}%</div>
                    <div>
                      <div className={`badge badge-${ok ? 'success' : 'danger'}`}>{ok ? 'Good' : 'Low'}</div>
                      {!ok && <div style={{ fontSize: 11, color: '#ef4444', marginTop: 4 }}>Below 75% threshold</div>}
                    </div>
                  </div>
                  <div className="progress-bar" style={{ marginTop: 10 }}>
                    <div className="progress-fill" style={{ width: `${att}%`, background: ok ? '#10b981' : '#ef4444' }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
