import { useState } from 'react';
import { RefreshCw, CheckCircle, XCircle, Link2, AlertCircle, Code, GitBranch, Clock } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { PageHeader, StatCard, ChartCard, Tabs } from '../../components/UI';
import { codingActivityData } from '../../data/mockData';
import { useToastStore } from '../../store';

function IntegrationCard({ name, icon, connected, username, lastSynced, color, children }: {
  name: string; icon: React.ReactNode; connected: boolean; username?: string;
  lastSynced?: string; color: string; children?: React.ReactNode;
}) {
  const { addToast } = useToastStore();
  const [syncing, setSyncing] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    await new Promise(r => setTimeout(r, 1500));
    setSyncing(false);
    addToast({ type: 'success', title: `${name} synced!` });
  };

  return (
    <div className="card" style={{ padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ padding: 10, borderRadius: 10, background: color + '15', color }}>
            {icon}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{name}</div>
            {connected && username && (
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>@{username}</div>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {connected ? (
            <>
              <span className="badge badge-success"><CheckCircle size={10} /> Connected</span>
              <button
                className="btn btn-secondary btn-sm"
                onClick={handleSync}
                disabled={syncing}
              >
                <RefreshCw size={12} className={syncing ? 'animate-spin' : ''} />
                {syncing ? 'Syncing...' : 'Sync'}
              </button>
            </>
          ) : (
            <>
              <span className="badge badge-neutral"><XCircle size={10} /> Not Connected</span>
              <button className="btn btn-primary btn-sm"><Link2 size={12} /> Connect</button>
            </>
          )}
        </div>
      </div>
      {connected && lastSynced && (
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Clock size={10} /> Last synced: {new Date(lastSynced).toLocaleString('en-IN')}
        </div>
      )}
      {connected && children}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        {payload.map((p: any) => <div key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</div>)}
      </div>
    );
  }
  return null;
};

export default function CodingActivityPage() {
  const { github, codeforces, wakatime, weeklyActivity } = codingActivityData;
  const [activeTab, setActiveTab] = useState('Overview');

  const wakatimeDailyData = wakatime.dailyActivity.map(d => ({
    date: new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    hours: +(d.seconds / 3600).toFixed(1),
  }));

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="Coding Activity"
        subtitle="Activity indicators from your connected platforms"
      />

      {/* Disclaimer */}
      <div style={{
        padding: '12px 16px', borderRadius: 8, background: 'rgba(79,70,229,0.08)',
        border: '1px solid rgba(79,70,229,0.2)', marginBottom: 24,
        display: 'flex', gap: 10, alignItems: 'flex-start'
      }}>
        <AlertCircle size={16} style={{ color: '#818cf8', flexShrink: 0, marginTop: 1 }} />
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
          <strong style={{ color: 'var(--text-primary)' }}>Activity Indicators:</strong> These metrics represent activity collected from external platforms (GitHub, Codeforces, WakaTime) and are <em>not</em> direct measures of programming competence. They serve as supportive context for your growth journey.
        </p>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard title="GitHub Commits" value={github.commits} subtitle="All repositories" icon={<GitBranch size={16} />} color="primary" />
        <StatCard title="Problems Solved" value={codeforces.problemsSolved} subtitle="Codeforces" icon={<Code size={16} />} color="success" />
        <StatCard title="Coding Hours" value={`${wakatime.totalHours}h`} subtitle="WakaTime total" icon={<Clock size={16} />} color="primary" />
        <StatCard title="CF Rating" value={codeforces.rating} subtitle={codeforces.rank} icon={<Code size={16} />} color="warning" />
      </div>

      <Tabs tabs={['Overview', 'GitHub', 'Codeforces', 'WakaTime']} active={activeTab} onChange={setActiveTab} />
      <div style={{ marginTop: 20 }}>

        {activeTab === 'Overview' && (
          <div style={{ display: 'grid', gap: 16 }}>
            <ChartCard title="Weekly Activity" subtitle="Commits, problems & coding hours by day">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="commits" name="Commits" fill="#4f46e5" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="problems" name="Problems" fill="#10b981" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="hours" name="Hours" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* All integrations summary */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
              <div className="card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <div style={{ padding: 8, borderRadius: 8, background: '#0f172a' }}>
                    <GitBranch size={16} style={{ color: '#fff' }} />
                  </div>
                  <span style={{ fontWeight: 600 }}>GitHub</span>
                  <span className="badge badge-success">Connected</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[['Repos', github.repos], ['Commits', github.commits], ['Pull Requests', github.pullRequests], ['Stars', github.stars]].map(([k, v]) => (
                    <div key={String(k)}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: '#4f46e5' }}>{v}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{k}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <div style={{ padding: 8, borderRadius: 8, background: '#1e1b4b' }}>
                    <Code size={16} style={{ color: '#818cf8' }} />
                  </div>
                  <span style={{ fontWeight: 600 }}>Codeforces</span>
                  <span className="badge badge-success">Connected</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[['Rating', codeforces.rating], ['Problems', codeforces.problemsSolved], ['Contests', codeforces.contestsParticipated], ['Rank', codeforces.rank]].map(([k, v]) => (
                    <div key={String(k)}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: '#8b5cf6' }}>{v}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{k}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <div style={{ padding: 8, borderRadius: 8, background: '#422006' }}>
                    <Clock size={16} style={{ color: '#f59e0b' }} />
                  </div>
                  <span style={{ fontWeight: 600 }}>WakaTime</span>
                  <span className="badge badge-success">Connected</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[['Total Hours', wakatime.totalHours + 'h'], ['This Week', wakatime.weeklyHours + 'h'], ['Top Lang', wakatime.languages[0].name], ['Coverage', '14 days']].map(([k, v]) => (
                    <div key={String(k)}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: '#f59e0b' }}>{v}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{k}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'GitHub' && (
          <IntegrationCard name="GitHub" icon={<GitBranch size={20} />} connected={github.connected} username={github.username} lastSynced={github.lastSynced} color="#4f46e5">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, marginBottom: 20 }}>
              {[['Repositories', github.repos, '#4f46e5'], ['Total Commits', github.commits, '#4f46e5'], ['Pull Requests', github.pullRequests, '#0891b2'], ['Stars Earned', github.stars, '#f59e0b']].map(([l, v, c]) => (
                <div key={String(l)} style={{ textAlign: 'center', padding: '14px', borderRadius: 10, background: 'var(--bg-surface-elevated)' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: String(c) }}>{v}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Contribution Activity (365 days)</div>
            <div style={{ overflowX: 'auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(52, 10px)', gridTemplateRows: 'repeat(7, 10px)', gap: 2, minWidth: 600 }}>
                {github.contributions.flat().map((val, i) => {
                  const maxVal = Math.max(...github.contributions.flat());
                  const level = val === 0 ? 0 : val <= maxVal * 0.25 ? 1 : val <= maxVal * 0.5 ? 2 : val <= maxVal * 0.75 ? 3 : 4;
                  return <div key={i} className={`activity-cell ${level > 0 ? `level-${level}` : ''}`} title={`${val} contributions`} />;
                })}
              </div>
            </div>
          </IntegrationCard>
        )}

        {activeTab === 'Codeforces' && (
          <IntegrationCard name="Codeforces" icon={<Code size={20} />} connected={codeforces.connected} username={codeforces.handle} lastSynced={codeforces.lastSynced} color="#8b5cf6">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, marginBottom: 20 }}>
              {[['Current Rating', codeforces.rating, '#8b5cf6'], ['Max Rating', codeforces.maxRating, '#4f46e5'], ['Problems Solved', codeforces.problemsSolved, '#10b981'], ['Contests', codeforces.contestsParticipated, '#f59e0b']].map(([l, v, c]) => (
                <div key={String(l)} style={{ textAlign: 'center', padding: '14px', borderRadius: 10, background: 'var(--bg-surface-elevated)' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: String(c) }}>{v}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Recent Problems</div>
            <div className="table-container">
              <table>
                <thead>
                  <tr><th>Problem</th><th>Difficulty</th><th>Result</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {codeforces.recentProblems.map((p, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 500 }}>{p.name}</td>
                      <td><span style={{ fontSize: 12, padding: '2px 7px', borderRadius: 4, background: 'rgba(79,70,229,0.1)', color: '#818cf8' }}>{p.difficulty}</span></td>
                      <td><span style={{ fontSize: 12, padding: '2px 7px', borderRadius: 4, background: p.result === 'AC' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', color: p.result === 'AC' ? '#10b981' : '#ef4444' }}>{p.result}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{p.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </IntegrationCard>
        )}

        {activeTab === 'WakaTime' && (
          <IntegrationCard name="WakaTime" icon={<Clock size={20} />} connected={wakatime.connected} username={wakatime.username} lastSynced={wakatime.lastSynced} color="#f59e0b">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Daily Activity (14 days)</div>
                <ResponsiveContainer width="100%" height={150}>
                  <AreaChart data={wakatimeDailyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                    <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                    <Tooltip content={<CustomTooltip />} />
                    <defs>
                      <linearGradient id="wakGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="hours" name="Hours" stroke="#f59e0b" fill="url(#wakGrad)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Language Breakdown</div>
                {wakatime.languages.map(lang => (
                  <div key={lang.name} style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                      <span style={{ fontWeight: 500 }}>{lang.name}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{lang.percent}% · {lang.hours}h</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${lang.percent}%`, background: '#f59e0b' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </IntegrationCard>
        )}
      </div>
    </div>
  );
}
