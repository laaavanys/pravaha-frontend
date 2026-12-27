import React, { useState } from 'react';
import { Flame, Trophy, Star, Zap, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { PageHeader, StatCard, ChartCard, Tabs, ProgressRing, Avatar } from '../../components/UI';
import { badges, leaderboard, xpHistory, students } from '../../data/mockData';
import { AppIcon } from '../../components/AppIcon';

const student = students[0];

function BadgeCard({ badge }: { badge: typeof badges[0] }) {
  return (
    <div className={`badge-card ${badge.unlocked ? 'unlocked' : 'locked'}`}>
      <div style={{
        width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: badge.color + '18', color: badge.color,
      }}>
        <AppIcon name={badge.icon} size={24} />
      </div>
      <div style={{ fontWeight: 700, fontSize: 13, textAlign: 'center' }}>{badge.name}</div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.4 }}>{badge.description}</div>
      {badge.unlocked ? (
        <div style={{ fontSize: 11, color: '#10b981', marginTop: 4 }}>
          <AppIcon name="check" size={12} /> Unlocked {badge.unlockedAt ? new Date(badge.unlockedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : ''}
        </div>
      ) : (
        <>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>{badge.criteria}</div>
          <div style={{ fontSize: 11, color: '#f59e0b' }}>+{badge.xpReward} XP reward</div>
        </>
      )}
    </div>
  );
}

function LevelProgressCard() {
  const xpInLevel = student.xp % 1000;
  const xpToNext = 1000 - xpInLevel;
  const percent = Math.round(xpInLevel / 10);

  return (
    <div className="card" style={{ padding: 24 }}>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 20 }}>
        <ProgressRing value={percent} size={90} strokeWidth={6} color="#4f46e5" label="Level" />
        <div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>Current Level</div>
          <div style={{ fontSize: 36, fontWeight: 900, background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {student.level}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            {student.xp.toLocaleString()} XP total
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              ['XP in Level', xpInLevel],
              ['To Level ' + (student.level + 1), xpToNext],
              ['Leaderboard', '#' + student.leaderboardRank],
              ['Badges', badges.filter(b => b.unlocked).length + '/' + badges.length],
            ].map(([label, val]) => (
              <div key={String(label)} style={{ padding: '10px 14px', borderRadius: 8, background: 'var(--bg-surface-elevated)' }}>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{val}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ marginTop: 4 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
          <span>Level {student.level}</span>
          <span>Level {student.level + 1}</span>
        </div>
        <div className="progress-bar" style={{ height: 8 }}>
          <div className="progress-fill progress-fill-primary" style={{ width: `${percent}%` }} />
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, textAlign: 'right' }}>
          {xpInLevel} / 1000 XP
        </div>
      </div>
    </div>
  );
}

const xpChartData = [
  { week: 'Oct W1', xp: 280 }, { week: 'Oct W2', xp: 320 }, { week: 'Oct W3', xp: 410 }, { week: 'Oct W4', xp: 375 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ fontWeight: 600 }}>{label}</div>
        <div style={{ color: '#4f46e5' }}>XP: {payload[0]?.value}</div>
      </div>
    );
  }
  return null;
};

export default function GamificationPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [leaderboardFilter, setLeaderboardFilter] = useState('Weekly');

  const unlockedBadges = badges.filter(b => b.unlocked);
  const lockedBadges = badges.filter(b => !b.unlocked);

  const xpTypeColors: Record<string, string> = {
    assignment: '#10b981', streak: '#f59e0b', coding: '#4f46e5', academic: '#0891b2', badge: '#8b5cf6'
  };

  return (
    <div className="page-content animate-fade">
      <PageHeader title="Gamification" subtitle="Your XP, badges, streak, and leaderboard standing" />

      {/* Top KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard title="Total XP" value={student.xp.toLocaleString()} subtitle={`Level ${student.level}`} icon={<Zap size={16} />} color="primary" />
        <StatCard title="Current Streak" value={student.streak} subtitle="days in a row" icon={<Flame size={16} />} color="warning" />
        <StatCard title="Leaderboard" value={`#${student.leaderboardRank}`} subtitle="Department rank" icon={<Trophy size={16} />} color="success" />
        <StatCard title="Badges Earned" value={`${unlockedBadges.length}/${badges.length}`} subtitle="Unlocked so far" icon={<Star size={16} />} color="primary" />
      </div>

      <Tabs tabs={['Overview', 'Badges', 'XP History', 'Leaderboard']} active={activeTab} onChange={setActiveTab} />
      <div style={{ marginTop: 20 }}>

        {activeTab === 'Overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <LevelProgressCard />

              {/* Streak Card */}
              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Streak Tracking</div>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 40, fontWeight: 900, color: '#f59e0b' }}>{student.streak}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Current</div>
                  </div>
                  <div style={{ width: 1, height: 50, background: 'var(--border-default)' }} />
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 40, fontWeight: 900, color: '#94a3b8' }}>21</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Best</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="progress-bar" style={{ height: 10, marginBottom: 6 }}>
                      <div className="progress-fill" style={{ width: `${(student.streak / 14) * 100}%`, background: 'linear-gradient(90deg, #f59e0b, #f97316)' }} />
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{14 - student.streak} more days to next streak badge</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                  {Array.from({ length: 14 }, (_, i) => (
                    <div key={i} style={{
                      width: 28, height: 28, borderRadius: 6, fontSize: 10,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: i < student.streak ? 'linear-gradient(135deg, #f59e0b, #f97316)' : 'var(--bg-surface-elevated)',
                      color: i < student.streak ? '#fff' : 'var(--text-muted)',
                      fontWeight: 600,
                    }}>
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <ChartCard title="XP Earned per Week" subtitle="Your weekly XP trend">
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={xpChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                    <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                    <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="xp" name="XP" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* Recent XP Activity */}
              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Recent XP Activity</div>
                {xpHistory.slice(0, 5).map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', paddingBottom: 10, borderBottom: i < 4 ? '1px solid var(--border-subtle)' : 'none', marginBottom: i < 4 ? 10 : 0 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: xpTypeColors[item.type], flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{item.reason}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{new Date(item.date).toLocaleDateString('en-IN')}</div>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#10b981' }}>+{item.xp}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Badges' && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
                Earned Badges ({unlockedBadges.length})
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
                {unlockedBadges.map(badge => <BadgeCard key={badge.id} badge={badge} />)}
              </div>
            </div>
            {lockedBadges.length > 0 && (
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
                  Locked Badges ({lockedBadges.length})
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
                  {lockedBadges.map(badge => <BadgeCard key={badge.id} badge={badge} />)}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'XP History' && (
          <div style={{ display: 'grid', gap: 16 }}>
            <ChartCard title="XP Trend" subtitle="Cumulative XP over time">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={xpChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="xp" name="XP" stroke="#4f46e5" strokeWidth={2.5} dot={{ fill: '#4f46e5', r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <div className="table-container">
              <table>
                <thead><tr><th>Date</th><th>Activity</th><th>Type</th><th>XP Earned</th></tr></thead>
                <tbody>
                  {xpHistory.map((item, i) => (
                    <tr key={i}>
                      <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{new Date(item.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
                      <td style={{ fontWeight: 500 }}>{item.reason}</td>
                      <td>
                        <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 12, background: xpTypeColors[item.type] + '20', color: xpTypeColors[item.type] }}>
                          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                        </span>
                      </td>
                      <td style={{ fontWeight: 700, color: '#10b981' }}>+{item.xp} XP</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'Leaderboard' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                Department leaderboard — Top students by XP
              </div>
              <div className="tabs-list">
                {['Weekly', 'Monthly', 'Semester'].map(f => (
                  <button key={f} className={`tab-trigger ${leaderboardFilter === f ? 'active' : ''}`} onClick={() => setLeaderboardFilter(f)}>{f}</button>
                ))}
              </div>
            </div>

            {/* Top 3 podium */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 24 }}>
              {leaderboard.slice(0, 3).map((_entry, i) => {
                const order = [1, 0, 2][i];
                const heights = [80, 100, 65];
                const colors = ['#f59e0b', '#818cf8', '#94a3b8'];
                const podiumEntry = leaderboard[order];
                return (
                  <div key={podiumEntry.rank} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, order }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: colors[order] }}>#{podiumEntry.rank}</div>
                    <Avatar initials={podiumEntry.initials} size={order === 0 ? 'lg' : 'md'} color={colors[order]} />
                    <div style={{ fontSize: 13, fontWeight: 600, textAlign: 'center' }}>{podiumEntry.studentName.split(' ')[0]}</div>
                    <div style={{ fontSize: 12, color: '#10b981', fontWeight: 600 }}>{podiumEntry.xp.toLocaleString()} XP</div>
                    <div style={{ width: 80, height: heights[order], background: colors[order] + '20', border: `2px solid ${colors[order]}40`, borderRadius: '8px 8px 0 0', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 8 }}>
                      <span style={{ fontSize: 18, fontWeight: 900, color: colors[order] }}>#{podiumEntry.rank}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr><th>Rank</th><th>Student</th><th>Sem</th><th>XP</th><th>Streak</th><th>Badges</th><th>Level</th></tr>
                </thead>
                <tbody>
                  {leaderboard.map(entry => {
                    const isMe = entry.studentId === 's1';
                    return (
                      <tr key={entry.rank} style={{ background: isMe ? 'rgba(79,70,229,0.06)' : undefined }}>
                        <td>
                          <span style={{ fontWeight: 800, fontSize: 15, color: entry.rank <= 3 ? ['#f59e0b', '#818cf8', '#94a3b8'][entry.rank - 1] : 'var(--text-secondary)' }}>
                            #{entry.rank}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <Avatar initials={entry.initials} size="sm" color={isMe ? '#4f46e5' : '#475569'} />
                            <div>
                              <div style={{ fontWeight: isMe ? 700 : 500 }}>{entry.studentName} {isMe && <span style={{ fontSize: 11, color: '#4f46e5' }}>· You</span>}</div>
                              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{entry.department}</div>
                            </div>
                          </div>
                        </td>
                        <td>Sem {entry.semester}</td>
                        <td style={{ fontWeight: 700, color: '#4f46e5' }}>{entry.xp.toLocaleString()}</td>
                        <td><span style={{ color: '#f59e0b', fontWeight: 600 }}><AppIcon name="flame" /> {entry.streak}</span></td>
                        <td>{entry.badges}</td>
                        <td><span style={{ fontWeight: 600 }}>Lv {entry.level}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
