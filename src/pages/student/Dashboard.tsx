import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, Code2, Trophy, Users, TrendingUp, TrendingDown,
  Clock, ChevronRight, AlertTriangle, CheckCircle, Flame, Star,
  Calendar, Zap, Target, ArrowRight
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend
} from 'recharts';
import { useAuthStore } from '../../store';
import { StatCard, ChartCard, InsightCard, ProgressRing, Badge, Avatar } from '../../components/UI';
import {
  students, assignments, semesters, badges, leaderboard,
  weeklyActivityData, semesterTrend, codingActivityData
} from '../../data/mockData';
import { AppIcon } from '../../components/AppIcon';

const student = students[0]; // Lavanya

function StreakVisualization({ streak }: { streak: number }) {
  const days = Array.from({ length: 14 }, (_, i) => ({
    active: i < streak && i < 14,
    label: ['M', 'T', 'W', 'T', 'F', 'S', 'S'][i % 7]
  }));

  return (
    <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end' }}>
      {days.map((day, i) => (
        <div key={i} style={{ flex: '1 1 0', minWidth: 0, maxWidth: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
          <div style={{
            width: '100%', height: day.active ? 28 : 12,
            borderRadius: 3,
            background: day.active
              ? `linear-gradient(180deg, #f97316, #f59e0b)`
              : 'var(--bg-surface-elevated)',
            transition: 'height 0.3s ease',
          }} />
          <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>{day.label}</span>
        </div>
      ))}
    </div>
  );
}

function ActivityHeatmap() {
  const cells = codingActivityData.github.contributions.flat();
  const maxVal = Math.max(...cells);

  return (
    <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
      <div className="activity-grid" style={{ gridTemplateColumns: `repeat(52, 10px)`, gridTemplateRows: `repeat(7, 10px)`, gap: 2 }}>
        {cells.map((val, i) => {
          const level = val === 0 ? 0 : val <= maxVal * 0.25 ? 1 : val <= maxVal * 0.5 ? 2 : val <= maxVal * 0.75 ? 3 : 4;
          return <div key={i} className={`activity-cell ${level > 0 ? `level-${level}` : ''}`} title={`${val} contributions`} />;
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 3, marginTop: 6, alignItems: 'center' }}>
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Less</span>
        {[0, 1, 2, 3, 4].map(l => (
          <div key={l} className={`activity-cell ${l > 0 ? `level-${l}` : ''}`} style={{ width: 10, height: 10 }} />
        ))}
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>More</span>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} style={{ color: p.color }}>{p.name}: {p.value}%</div>
        ))}
      </div>
    );
  }
  return null;
};

export default function StudentDashboard() {
  const { user } = useAuthStore();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = user?.name.split(' ')[0] || 'Lavanya';

  const pendingAssignments = assignments.filter(a => a.status === 'pending' || a.status === 'overdue');
  const overdueCount = assignments.filter(a => a.status === 'overdue').length;
  const unlockedBadges = badges.filter(b => b.unlocked);
  const myRank = leaderboard.find(l => l.studentId === 's1');

  const radarData = [
    { subject: 'Academic', A: 82 },
    { subject: 'Coding', A: 74 },
    { subject: 'Assignments', A: 90 },
    { subject: 'Engagement', A: 85 },
    { subject: 'Streak', A: 86 },
  ];

  return (
    <div className="page-content animate-fade">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.5px' }}>
              {greeting}, {firstName}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, margin: 0 }}>
              Here's your progress overview for this week.
              {overdueCount > 0 && (
                <span style={{ color: '#ef4444', fontWeight: 600, marginLeft: 6 }}>
                  <AppIcon name="warning" /> {overdueCount} overdue assignment{overdueCount > 1 ? 's' : ''}
                </span>
              )}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/student/coding" className="btn btn-secondary btn-sm">View Coding Activity</Link>
            <Link to="/student/assignments" className="btn btn-primary btn-sm">View Assignments</Link>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard
          title="Academic Score"
          value="82%"
          subtitle="Semester 6 · Rank #8"
          icon={<BookOpen size={18} />}
          color="primary"
          progress={82}
          trend={{ value: 2, label: 'vs last sem' }}
        />
        <StatCard
          title="Assignments"
          value="18 / 20"
          subtitle="2 pending this week"
          icon={<CheckCircle size={18} />}
          color="success"
          progress={90}
        />
        <StatCard
          title="Coding Activity"
          value="74%"
          subtitle="Activity indicator"
          icon={<Code2 size={18} />}
          color="primary"
          progress={74}
          trend={{ value: 18, label: 'this week' }}
        />
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Current Streak</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: '#f59e0b', marginTop: 4 }}>{student.streak} days</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>2 more days to the next badge</div>
            </div>
            <div style={{ padding: 10, borderRadius: 10, background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>
              <Flame size={18} />
            </div>
          </div>
          <StreakVisualization streak={student.streak} />
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 16, marginBottom: 16 }}>

        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Progress Overview */}
          <ChartCard title="Progress Overview" subtitle="Academic, coding, assignment & engagement trends">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={weeklyActivityData}>
                <defs>
                  {[['academic', '#4f46e5'], ['coding', '#0891b2'], ['assignments', '#10b981'], ['engagement', '#f59e0b']].map(([key, color]) => (
                    <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={color} stopOpacity={0.15} />
                      <stop offset="95%" stopColor={color} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} domain={[60, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="academic" name="Academic" stroke="#4f46e5" fill="url(#grad-academic)" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="coding" name="Coding" stroke="#0891b2" fill="url(#grad-coding)" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="assignments" name="Assignments" stroke="#10b981" fill="url(#grad-assignments)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Semester Trend */}
          <ChartCard title="Semester Performance" subtitle="Your academic trajectory across semesters">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={semesterTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                <XAxis dataKey="semester" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} domain={[70, 90]} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="percentage" name="Score %" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Coding Activity Heatmap */}
          <ChartCard
            title="Coding Activity — Activity Heatmap"
            subtitle="GitHub contribution-style activity (365 days)"
            actions={
              <Link to="/student/coding" className="btn btn-ghost btn-sm" style={{ fontSize: 12 }}>
                View details <ChevronRight size={12} />
              </Link>
            }
          >
            <ActivityHeatmap />
            <div style={{ marginTop: 12, display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {[
                ['repos', codingActivityData.github.repos, '#4f46e5'],
                ['commits', codingActivityData.github.commits, '#0891b2'],
                ['problems solved', codingActivityData.codeforces.problemsSolved, '#10b981'],
                ['coding hrs', Math.round(codingActivityData.wakatime.totalHours), '#f59e0b'],
              ].map(([label, val, color]) => (
                <div key={String(label)}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: color as string }}>{val}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{label}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8, fontStyle: 'italic' }}>
              <AppIcon name="info" size={12} /> Activity indicators from external platforms — not direct measures of programming competence.
            </p>
          </ChartCard>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Personal Progress Summary */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Your Learning Profile</div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <RadarChart width={220} height={180} data={radarData}>
                <PolarGrid stroke="var(--border-default)" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <Radar dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { label: 'Academic', val: 82, color: '#4f46e5' },
                { label: 'Coding', val: 74, color: '#0891b2' },
                { label: 'Assignments', val: 90, color: '#10b981' },
                { label: 'Engagement', val: 85, color: '#f59e0b' },
              ].map(({ label, val, color }) => (
                <div key={label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                    <span style={{ fontWeight: 600, color }}>{val}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${val}%`, background: color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gamification mini-card */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Gamification</div>
              <Link to="/student/gamification" className="btn btn-ghost btn-sm" style={{ fontSize: 12 }}>
                View all <ChevronRight size={12} />
              </Link>
            </div>

            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
              <ProgressRing value={Math.round((student.xp % 1000) / 10)} size={72} strokeWidth={5} color="#4f46e5" label="XP" />
              <div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{student.xp.toLocaleString()} XP</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Level {student.level} · Rank #{myRank?.rank}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>750 XP to Level {student.level + 1}</div>
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>Recent Badges</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {unlockedBadges.slice(0, 4).map(badge => (
                  <div key={badge.id} style={{
                    padding: '4px 10px', borderRadius: 20, fontSize: 12,
                    background: badge.color + '18', border: `1px solid ${badge.color}30`, color: badge.color
                  }} title={badge.description}>
                    <AppIcon name={badge.icon} size={12} /> {badge.name}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'var(--bg-surface-elevated)', borderRadius: 8 }}>
              <Flame size={16} style={{ color: '#f59e0b' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{student.streak} day streak</div>
                <div className="progress-bar" style={{ marginTop: 4 }}>
                  <div className="progress-fill" style={{ width: `${(student.streak / 14) * 100}%`, background: 'linear-gradient(90deg, #f59e0b, #f97316)' }} />
                </div>
              </div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{student.streak}/14</span>
            </div>
          </div>

          {/* Upcoming Assignments */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Upcoming Assignments</div>
              <Link to="/student/assignments" className="btn btn-ghost btn-sm" style={{ fontSize: 12 }}>
                All <ChevronRight size={12} />
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {pendingAssignments.slice(0, 3).map(a => {
                const daysLeft = Math.ceil((new Date(a.deadline).getTime() - Date.now()) / 86400000);
                const isOverdue = a.status === 'overdue' || daysLeft < 0;
                const isUrgent = daysLeft <= 3 && !isOverdue;
                return (
                  <div key={a.id} style={{
                    padding: '10px 12px', borderRadius: 8,
                    background: 'var(--bg-surface-elevated)',
                    borderLeft: `3px solid ${isOverdue ? '#ef4444' : isUrgent ? '#f59e0b' : '#4f46e5'}`,
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {a.title}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{a.subject}</div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <span style={{
                          fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 4,
                          background: isOverdue ? 'rgba(239,68,68,0.1)' : isUrgent ? 'rgba(245,158,11,0.1)' : 'rgba(79,70,229,0.1)',
                          color: isOverdue ? '#ef4444' : isUrgent ? '#f59e0b' : '#4f46e5',
                        }}>
                          {isOverdue ? 'Overdue' : `${daysLeft}d left`}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mentor Session */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Mentorship</div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
              <Avatar initials="KR" name="Dr. Kavitha Rajan" size="md" color="#4f46e5" />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Dr. Kavitha Rajan</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Machine Learning · CS Dept</div>
              </div>
            </div>
            <div style={{ padding: '10px 12px', borderRadius: 8, background: 'rgba(79,70,229,0.08)', border: '1px solid rgba(79,70,229,0.15)', display: 'flex', gap: 8, alignItems: 'center' }}>
              <Calendar size={14} style={{ color: '#818cf8', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#818cf8' }}>Next Session</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Nov 2nd, 2024 · 2:00 PM · Google Meet</div>
              </div>
            </div>
            <Link to="/student/mentorship" className="btn btn-secondary btn-sm" style={{ marginTop: 10, width: '100%', justifyContent: 'center' }}>
              View Mentorship
            </Link>
          </div>

          {/* AI Insight */}
          <div>
            <InsightCard
              text="Your coding consistency improved 18% this week — great momentum! 2 assignments are approaching their deadlines. Consider prioritizing the Compiler Design assignment which is marked overdue."
              source="PRAVAHA AI Insight"
            />
            <Link to="/student/chatbot" className="btn btn-ghost btn-sm" style={{ marginTop: 10, fontSize: 12 }}>
              Talk to AI Assistant <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .dashboard-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
