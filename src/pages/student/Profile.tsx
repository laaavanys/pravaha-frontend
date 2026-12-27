import { useState } from 'react';
import { Check, Edit2, Save, X, GitBranch, Code2, Clock, Phone, Mail, GraduationCap, MapPin } from 'lucide-react';
import { PageHeader, Avatar, ProgressRing, Badge } from '../../components/UI';
import { students, semesters, badges } from '../../data/mockData';
import { useToastStore } from '../../store';
import { AppIcon } from '../../components/AppIcon';

const student = students[0];

export default function StudentProfile() {
  const { addToast } = useToastStore();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    phone: student.phone || '',
    githubUsername: student.githubUsername || '',
    codeforcesHandle: student.codeforcesHandle || '',
    wakatimeUsername: student.wakatimeUsername || '',
    bio: 'Passionate CS student with a love for algorithms and open source.',
  });

  const overallGpa = (semesters.reduce((sum, s) => sum + (s.sgpa || 0), 0) / semesters.length).toFixed(2);
  const unlockedBadges = badges.filter(b => b.unlocked);

  const handleSave = () => {
    setEditing(false);
    addToast({ type: 'success', title: 'Profile updated', message: 'Your profile has been saved successfully.' });
  };

  const Field = ({ label, value, icon, editable, field }: { label: string; value: string; icon: React.ReactNode; editable?: boolean; field?: keyof typeof profile }) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ color: 'var(--text-muted)', width: 20, flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</div>
        {editing && editable && field ? (
          <input
            className="input"
            style={{ marginTop: 4, padding: '4px 10px', height: 32, fontSize: 13 }}
            value={profile[field]}
            onChange={e => setProfile(prev => ({ ...prev, [field!]: e.target.value }))}
          />
        ) : (
          <div style={{ fontSize: 14, fontWeight: 500, marginTop: 2 }}>{value || '—'}</div>
        )}
      </div>
    </div>
  );

  return (
    <div className="page-content animate-fade">
      <PageHeader
        title="My Profile"
        subtitle="Your academic identity and platform integrations"
        actions={
          editing ? (
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setEditing(false)}><X size={14} /> Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={handleSave}><Save size={14} /> Save Changes</button>
            </div>
          ) : (
            <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>
              <Edit2 size={14} /> Edit Profile
            </button>
          )
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20 }}>
        {/* Left card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 24, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
              <div style={{ position: 'relative' }}>
                <Avatar initials={student.initials} name={student.name} size="xl" color="#4f46e5" />
                <div style={{
                  position: 'absolute', bottom: -4, right: -4,
                  background: '#10b981', borderRadius: '50%', width: 20, height: 20,
                  border: '2px solid var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, color: '#fff', fontWeight: 700
                }}><Check size={11} strokeWidth={3} /></div>
              </div>
            </div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 3 }}>{student.name}</h2>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>{student.rollNumber}</div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Badge variant="info">Sem {student.semester}</Badge>
              <Badge variant="success">Year {student.year}</Badge>
              <Badge variant="neutral">{student.department}</Badge>
            </div>

            {editing && (
              <div style={{ marginTop: 14 }}>
                <label className="input-label">Bio</label>
                <textarea
                  className="input"
                  style={{ minHeight: 70, resize: 'vertical', fontSize: 13 }}
                  value={profile.bio}
                  onChange={e => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                />
              </div>
            )}
            {!editing && profile.bio && (
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 14, lineHeight: 1.6, textAlign: 'left' }}>
                {profile.bio}
              </p>
            )}
          </div>

          {/* Stats ring */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 16 }}>Academic Overview</div>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'center' }}>
              <ProgressRing value={student.overallScore} size={80} color="#4f46e5" label="Score" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  ['GPA', overallGpa, '#4f46e5'],
                  ['Assignment', `${student.assignmentCompletion}%`, '#10b981'],
                  ['Coding', `${student.codingActivity}%`, '#f59e0b'],
                ].map(([k, v, c]) => (
                  <div key={String(k)}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                      <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                      <span style={{ fontWeight: 600, color: String(c) }}>{v}</span>
                    </div>
                    <div className="progress-bar" style={{ height: 4 }}>
                      <div className="progress-fill" style={{ width: `${typeof v === 'string' && v.endsWith('%') ? parseInt(v) : 80}%`, background: String(c) }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Badges preview */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 12 }}>Badges ({unlockedBadges.length})</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {unlockedBadges.map(b => (
                <div key={b.id} title={b.name} style={{
                  width: 40, height: 40, borderRadius: 10, background: b.color + '15',
                  border: `1px solid ${b.color}30`, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 20, cursor: 'default'
                }}>
                  <AppIcon name={b.icon} size={18} color={b.color} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 24 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Personal Information</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
              {editing ? 'Editable fields are highlighted below.' : 'Contact your administrator to change read-only fields.'}
            </div>

            <Field label="Full Name" value={student.name} icon={<GraduationCap size={15} />} />
            <Field label="Email" value={student.email} icon={<Mail size={15} />} />
            <Field label="Department" value={student.department} icon={<MapPin size={15} />} />
            <Field label="Semester" value={`Semester ${student.semester} (Year ${student.year})`} icon={<GraduationCap size={15} />} />
            <Field label="Roll Number" value={student.rollNumber} icon={<GraduationCap size={15} />} />
            <Field label="Phone" value={profile.phone} icon={<Phone size={15} />} editable field="phone" />
          </div>

          <div className="card" style={{ padding: 24 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Platform Integrations</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
              Connect these to enable your Coding Activity dashboard and XP tracking.
            </div>

            {[
              { label: 'GitHub Username', field: 'githubUsername' as const, icon: <GitBranch size={15} />, prefix: 'github.com/', placeholder: 'your-github-username', color: '#f1f5f9' },
              { label: 'Codeforces Handle', field: 'codeforcesHandle' as const, icon: <Code2 size={15} />, prefix: 'codeforces.com/profile/', placeholder: 'your-cf-handle', color: '#818cf8' },
              { label: 'WakaTime Username', field: 'wakatimeUsername' as const, icon: <Clock size={15} />, prefix: 'wakatime.com/@', placeholder: 'your-wakatime-username', color: '#f59e0b' },
            ].map(int => (
              <div key={int.field} style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {int.icon} {int.label}
                </div>
                {editing ? (
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)', flexShrink: 0 }}>{int.prefix}</span>
                    <input
                      className="input"
                      style={{ padding: '6px 10px', height: 36, fontSize: 13 }}
                      placeholder={int.placeholder}
                      value={profile[int.field]}
                      onChange={e => setProfile(prev => ({ ...prev, [int.field]: e.target.value }))}
                    />
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{profile[int.field] || '—'}</span>
                    {profile[int.field] && (
                      <span className="badge badge-success">Connected</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 24 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Gamification Summary</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12 }}>
              {[
                { label: 'Total XP', value: student.xp.toLocaleString(), color: '#4f46e5' },
                { label: 'Current Level', value: student.level, color: '#818cf8' },
                { label: 'Current Streak', value: `${student.streak} days`, color: '#f59e0b' },
                { label: 'Dept Rank', value: `#${student.leaderboardRank}`, color: '#10b981' },
                { label: 'Badges Earned', value: `${unlockedBadges.length}/${badges.length}`, color: '#0891b2' },
                { label: 'Engagement', value: `${student.engagementScore}%`, color: '#8b5cf6' },
              ].map(s => (
                <div key={s.label} style={{ padding: '12px 14px', borderRadius: 10, background: 'var(--bg-surface-elevated)' }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
